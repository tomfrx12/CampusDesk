import "dotenv/config"
import express from "express"
import OpenAI from "openai"
import { readFile, writeFile } from "node:fs/promises"
import { PERSONNALITES, construirePrompt } from "./prompts.mjs"

const PORT = process.env.PORT || 3000
const MAX_LONGUEUR = 1000
const PASSAGES_UTILISES = ["AUTH-01", "AUTH-02"]

const corpus = JSON.parse(await readFile(new URL("./corpus.json", import.meta.url), "utf8"))

// Chaque question et sa réponse sont ajoutées à historique.json
const HISTORIQUE = new URL("./historique.json", import.meta.url)
async function enregistrer(entree) {
  const historique = JSON.parse(await readFile(HISTORIQUE, "utf8").catch(() => "[]"))
  historique.push({ date: new Date().toISOString(), ...entree })
  await writeFile(HISTORIQUE, JSON.stringify(historique, null, 2) + "\n")
}
const passages = corpus.filter((p) => PASSAGES_UTILISES.includes(p.id))
const contexte = passages
  .map((p) => `[${p.id}] ${p.texte}`)
  .join("\n\n")

const client = new OpenAI({ timeout: 180000, maxRetries: 0 })

async function interroger(question, ia, variante) {
  const resultat = await client.responses.create({
    model: process.env.OPENAI_MODEL,
    instructions: construirePrompt(ia, variante),
    reasoning: { effort: "none" }, // sans réflexion : réponse en quelques secondes sur CPU
    input: `Passages :\n${contexte}\n\nQuestion : ${question}`,
  })
  const texte = resultat.output_text.trim()
  const transformer = PERSONNALITES[ia].transformer
  return transformer ? transformer(texte) : texte
}

const app = express()
app.use(express.json({ limit: "10kb" }))
app.use(express.static(new URL("./public", import.meta.url).pathname))

app.post("/api/question", async (req, res) => {
  const brute = req.body?.question
  if (typeof brute !== "string") {
    return res.status(400).json({ erreur: "La question doit être du texte." })
  }
  const question = brute.trim()
  if (question.length === 0) {
    return res.status(400).json({ erreur: "La question est vide." })
  }
  if (question.length > MAX_LONGUEUR) {
    return res.status(400).json({ erreur: `La question dépasse ${MAX_LONGUEUR} caractères.` })
  }

  const variante = req.body?.prompt === "A" ? "A" : "B"
  const ia = Object.hasOwn(PERSONNALITES, req.body?.ia) ? req.body.ia : "sovietique"
  try {
    const reponse = await interroger(question, ia, variante)
    await enregistrer({ ia, prompt: variante, question, reponse })
    res.json({ reponse, sources: PASSAGES_UTILISES })
  } catch (err) {
    console.error(err)
    const delai = err instanceof OpenAI.APIConnectionTimeoutError
    res.status(delai ? 504 : 502).json({
      erreur: delai ? "Le modèle a mis trop de temps à répondre." : "Le modèle est indisponible.",
    })
  }
})

// Corps JSON invalide → 400 aussi
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed" || err.type === "entity.too.large") {
    return res.status(400).json({ erreur: "Requête invalide." })
  }
  next(err)
})

app.listen(PORT, () => console.log(`CampusDesk sur http://localhost:${PORT}`))
