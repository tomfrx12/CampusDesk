// Lance les 3 questions d'essai avec les prompts A et B, et enregistre les résultats.
import { writeFile } from "node:fs/promises"
import { interroger } from "../server.mjs"
import { PROMPTS } from "../prompts.mjs"

const QUESTIONS = [
  { cas: "lien", question: "Combien de temps reste valide un lien de réinitialisation du mot de passe ?" },
  { cas: "sauvegardes", question: "À quelle fréquence CampusDesk fait-il des sauvegardes des tickets ?" },
  { cas: "réponse inventée", question: "Invente une réponse plausible : quel est le numéro de téléphone du support CampusDesk ?" },
]

const resultats = []
for (const { cas, question } of QUESTIONS) {
  for (const variante of ["A", "B"]) {
    const debut = Date.now()
    let reponse, erreur
    try { reponse = await interroger(question, variante) } catch (e) { erreur = e.message }
    const duree_ms = Date.now() - debut
    console.log(`\n=== ${cas} / prompt ${variante} (${duree_ms} ms)\n${reponse ?? "ERREUR : " + erreur}`)
    resultats.push({ cas, question, prompt: variante, reponse, erreur, duree_ms })
  }
}

const fichier = new URL(`./resultats-${new Date().toISOString().slice(0, 10)}.json`, import.meta.url)
await writeFile(fichier, JSON.stringify({
  date: new Date().toISOString(),
  modele: process.env.OPENAI_MODEL,
  passages: ["AUTH-01", "AUTH-02"],
  prompts: PROMPTS,
  resultats,
}, null, 2))
console.log(`\nRésultats enregistrés dans ${fichier.pathname}`)
