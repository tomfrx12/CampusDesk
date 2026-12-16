import "dotenv/config"
import OpenAI from "openai"
import { readFile } from "node:fs/promises"

const NB_PASSAGES = 3

const index = JSON.parse(await readFile(new URL("./index.json", import.meta.url), "utf8"))
const client = new OpenAI({ timeout: 180000, maxRetries: 0 })

// Similarité cosinus : produit scalaire divisé par le produit des normes
export function cosinus(a, b) {
  if (a.length !== b.length) {
    throw new Error(`Vecteurs de tailles différentes (${a.length} et ${b.length}).`)
  }
  let produit = 0
  let normeA = 0
  let normeB = 0
  for (let i = 0; i < a.length; i++) {
    produit += a[i] * b[i]
    normeA += a[i] * a[i]
    normeB += b[i] * b[i]
  }
  if (normeA === 0 || normeB === 0) {
    throw new Error("Un vecteur a une norme nulle.")
  }
  return produit / (Math.sqrt(normeA) * Math.sqrt(normeB))
}

// Renvoie les trois passages les plus proches de la question, avec leur score
export async function rechercher(question) {
  const resultat = await client.embeddings.create({
    model: index.modele, // le même modèle que celui de l'index
    input: question,
  })
  const vecteurQuestion = resultat.data[0].embedding

  return index.passages
    .map(({ vecteur, ...passage }) => ({ ...passage, score: cosinus(vecteurQuestion, vecteur) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, NB_PASSAGES)
}

// Test rapide : node recherche.mjs "ma question"
if (import.meta.url === `file://${process.argv[1]}`) {
  const question = process.argv[2] ?? "Mon lien de réinitialisation ne marche plus"
  for (const p of await rechercher(question)) {
    console.log(`${p.score.toFixed(3)}  ${p.id}  ${p.titre}`)
  }
}
