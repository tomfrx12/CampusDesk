import "dotenv/config"
import OpenAI from "openai"
import { readFile, writeFile } from "node:fs/promises"

const MODELE_EMBEDDINGS = process.env.OPENAI_EMBEDDING_MODEL ?? "qwen3-embedding:0.6b"

const client = new OpenAI({ timeout: 600000, maxRetries: 0 })

const corpus = JSON.parse(await readFile(new URL("./corpus.json", import.meta.url), "utf8"))

const passages = []
for (const passage of corpus) {
  const resultat = await client.embeddings.create({
    model: MODELE_EMBEDDINGS,
    input: `${passage.titre}\n${passage.texte}`
  })
  const vecteur = resultat.data[0].embedding
  passages.push({ ...passage, vecteur })
  console.log(`${passage.id} : ${vecteur.length} dimensions`)
}

const index = { modele: MODELE_EMBEDDINGS, passages }
await writeFile(new URL("./index.json", import.meta.url), JSON.stringify(index, null, 2))
console.log(`index.json écrit (${passages.length} passages)`)
