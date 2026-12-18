import "dotenv/config"
import express from "express"
import OpenAI from "openai"
import { readFile, writeFile } from "node:fs/promises"
import { PERSONNALITES, construirePrompt } from "./prompts.mjs"
import { rechercher } from "./recherche.mjs"

const PORT = process.env.PORT || 3000
const MAX_LONGUEUR = 1000

// Chaque question et sa réponse sont ajoutées à historique.json
const HISTORIQUE = new URL("./historique.json", import.meta.url)
async function enregistrer(entree) {
  const historique = JSON.parse(await readFile(HISTORIQUE, "utf8").catch(() => "[]"))
  historique.push({ date: new Date().toISOString(), ...entree })
  await writeFile(HISTORIQUE, JSON.stringify(historique, null, 2) + "\n")
}
const client = new OpenAI({ timeout: 600000, maxRetries: 0 })

// Texte de la réflexion du modèle : éléments « reasoning » de la réponse
// (contenu ou résumé selon le serveur), ou balises <think> laissées dans le texte.
function extraireReflexion(resultat) {
  const morceaux = []
  for (const item of resultat.output ?? []) {
    if (item.type !== "reasoning") continue
    for (const partie of [...(item.content ?? []), ...(item.summary ?? [])]) {
      if (partie.text) morceaux.push(partie.text)
    }
  }
  const brut = (resultat.output ?? [])
    .filter((item) => item.type === "message")
    .flatMap((item) => item.content ?? [])
    .filter((partie) => partie.type === "output_text")
    .map((partie) => partie.text)
    .join("")
  const texte = brut.replace(/<think>([\s\S]*?)<\/think>/g, (_, r) => {
    morceaux.push(r)
    return ""
  })
  return { reflexion: morceaux.join("\n\n").trim(), texte: texte.trim() }
}

// signaler() transmet au navigateur l'étape en cours (recherche, réflexion, rédaction…)
async function interroger(question, ia, variante, reflechir, signaler) {
  signaler({ etape: "recherche" })
  const passages = await rechercher(question)
  const resume = passages.map(({ id, titre, texte, score }) => ({ id, titre, texte, score }))
  signaler({ etape: "passages", passages: resume })
  const contexte = passages.map((p) => `[${p.id}] ${p.texte}`).join("\n\n")
  signaler({ etape: "attente" })
  const flux = await client.responses.create({
    stream: true,
    model: process.env.OPENAI_MODEL,
    instructions: construirePrompt(ia, variante),
    // Sans réflexion : réponse en quelques secondes sur CPU ; avec : plus lent, raisonnement visible
    reasoning: { effort: reflechir ? "medium" : "none" },
    input: `Passages :\n${contexte}\n\nQuestion : ${question}`,
  })
  let resultat
  for await (const ev of flux) {
    if (ev.type === "response.reasoning_text.delta" || ev.type === "response.reasoning_summary_text.delta") {
      signaler({ etape: "reflexion", delta: ev.delta })
    } else if (ev.type === "response.output_text.delta") {
      signaler({ etape: "redaction", delta: ev.delta })
    } else if (ev.type === "response.completed") {
      resultat = ev.response
    } else if (ev.type === "response.failed" || ev.type === "error") {
      throw new Error(`Échec du modèle : ${JSON.stringify(ev)}`)
    }
  }
  if (!resultat) throw new Error("Réponse du modèle incomplète.")
  const { reflexion, texte } = extraireReflexion(resultat)
  const transformer = PERSONNALITES[ia].transformer
  return {
    reponse: transformer ? transformer(texte) : texte,
    reflexion,
    passages: resume,
    citations: verifierCitations(texte, passages),
  }
}

// Identifiants [XXX-00] cités dans la réponse (avant transformation),
// séparés entre ceux qui ont bien été envoyés au modèle et les autres.
// Une citation valide ne prouve pas que la réponse est juste.
function verifierCitations(texte, passages) {
  const envoyes = new Set(passages.map((p) => p.id))
  const cites = [...new Set([...texte.matchAll(/\[([A-Z]+-\d+)\]/g)].map((m) => m[1]))]
  return {
    valides: cites.filter((id) => envoyes.has(id)),
    inconnues: cites.filter((id) => !envoyes.has(id)),
  }
}

const app = express()
app.use(express.json({ limit: "10kb" }))
// no-cache : le navigateur revérifie les fichiers à chaque visite (pas d'ancien app.js gardé en cache)
app.use(express.static(new URL("./public", import.meta.url).pathname, {
  setHeaders: (res) => res.set("Cache-Control", "no-cache"),
}))

// Historique des échanges, du plus récent au plus ancien
app.get("/api/historique", async (req, res) => {
  const historique = JSON.parse(await readFile(HISTORIQUE, "utf8").catch(() => "[]"))
  res.json(historique.reverse())
})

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
  const reflechir = req.body?.reflexion === true
  const ia = Object.hasOwn(PERSONNALITES, req.body?.ia) ? req.body.ia : "sovietique"
  // Réponse en flux : une ligne JSON par étape, la dernière est « fin » ou « erreur »
  res.type("application/x-ndjson").set("Cache-Control", "no-cache")
  const signaler = (evenement) => res.write(JSON.stringify(evenement) + "\n")
  try {
    const debut = performance.now()
    const { reponse, reflexion, passages, citations } = await interroger(question, ia, variante, reflechir, signaler)
    const dureeMs = Math.round(performance.now() - debut)
    await enregistrer({ ia, prompt: variante, question, reflexion, reponse, passages, citations, dureeMs })
    signaler({ etape: "fin", reponse, reflexion, passages, citations, dureeMs })
  } catch (err) {
    console.error(err)
    const delai = err instanceof OpenAI.APIConnectionTimeoutError
    signaler({
      etape: "erreur",
      erreur: delai ? "Le modèle a mis trop de temps à répondre." : "Le modèle est indisponible.",
    })
  } finally {
    res.end()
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
