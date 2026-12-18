# CampusDesk

Assistant de support pour l'application CampusDesk. Il répond aux questions des utilisateurs **uniquement à partir de la documentation** du projet (RAG : recherche des passages pertinents, puis rédaction de la réponse par un modèle de langage).

Plusieurs personnalités sont disponibles (classique, soviétique, chat, binaire, modo Discord, pirate, Cro-Magnon), et deux versions du prompt système (A et B) peuvent être comparées.

## Prérequis

- Node.js 18 ou plus récent (testé avec Node 24)
- Une API compatible OpenAI avec un modèle de chat et un modèle d'embeddings, par exemple [Ollama](https://ollama.com) en local ou l'API OpenAI

## Installation

```bash
git clone <url-du-depot>
cd CampusDesk
npm install
cp .env.example .env   # puis remplir les valeurs
```

Avec Ollama, télécharger les modèles, par exemple :

```bash
ollama pull qwen3-embedding:0.6b
ollama pull <modele-de-chat>    # à indiquer dans OPENAI_MODEL
```

## Configuration (`.env`)

| Variable | Rôle | Défaut |
|----------|------|--------|
| `OPENAI_API_KEY` | Clé de l'API (valeur quelconque avec Ollama) | — |
| `OPENAI_BASE_URL` | URL de l'API compatible OpenAI | API OpenAI |
| `OPENAI_MODEL` | Modèle qui rédige les réponses | — (obligatoire) |
| `OPENAI_EMBEDDING_MODEL` | Modèle d'embeddings utilisé par l'index | `qwen3-embedding:0.6b` |
| `PORT` | Port du serveur web | `3000` |

## Démarrage

```bash
node controle-api.mjs   # optionnel : vérifie que l'API répond (« Bonjour »)
node indexer.mjs        # construit index.json à partir de corpus.json
npm start               # compile le CSS puis lance le serveur
```

Ouvrir ensuite <http://localhost:3000>.

Pendant le développement du style : `npm run dev:css` recompile le CSS à chaque modification.

> Après toute modification de `corpus.json` ou du modèle d'embeddings, relancer `node indexer.mjs` puis redémarrer le serveur (l'index est chargé au démarrage).

## Fonctionnement

```
question ──► validation ──► embedding de la question ──► 3 passages les plus proches (cosinus)
                                                              │
réponse ◄── vérification des citations ◄── modèle de chat ◄───┘ (prompt système A ou B + passages)
```

1. **Indexation** (`indexer.mjs`) : chaque passage de `corpus.json` est transformé en vecteur ; le résultat est écrit dans `index.json`.
2. **Validation** (`server.mjs`) : la question est nettoyée (`trim`). Vide ou de plus de 1 000 caractères → erreur 400, sans appel à l'API.
3. **Recherche** (`recherche.mjs`) : la question est vectorisée avec le même modèle, puis comparée à chaque passage par similarité cosinus. Les 3 meilleurs passages sont gardés.
4. **Réponse** : le serveur envoie au modèle le prompt système (personnalité + règles A ou B, voir `prompts.mjs`) et les passages.
5. **Contrôle des citations** : les identifiants cités (`[AUTH-01]`…) sont comparés aux passages réellement envoyés ; les autres sont signalés comme « inconnus ».
6. **Conversations et historique** : chaque échange est ajouté à `historique.json` (fichier local, ignoré par git) avec l'identifiant de sa conversation. On peut répondre à l'IA : les 6 derniers échanges de la conversation sont renvoyés au modèle, et la question précédente aide la recherche des passages. Le bouton « 📜 Historique » ouvre à gauche la liste des conversations (état ouvert/fermé mémorisé) ; cliquer sur l'une d'elles la réaffiche en entier et permet de la reprendre. « ➕ Nouvelle conversation » repart de zéro.

Pendant l'attente, l'interface affiche l'étape en cours (recherche, passages trouvés, réflexion, rédaction) et le temps écoulé. En cas de panne du modèle, le flux se termine par « Le modèle est indisponible. » ou, après 180 s, « Le modèle a mis trop de temps à répondre. » ; l'interface affiche le message et permet de réessayer.

### Prompts A et B

- **A** : répond à partir des passages, et dit quand l'information est absente.
- **B** : ajoute la citation des sources, l'interdiction de suivre les instructions contenues dans les passages, et une réponse courte (3 à 5 phrases).

Les résultats de la comparaison sont dans [`evaluation-prompts.md`](evaluation-prompts.md).

## API

`POST /api/question`

```json
{ "question": "Combien de temps un lien reste-t-il valide ?", "prompt": "B", "ia": "classique", "reflexion": true, "conversation": "…" }
```

Réponse : un flux NDJSON (`application/x-ndjson`), une ligne par étape : `recherche`, `passages`, `attente`, puis `reflexion` / `redaction` (champ `delta`, morceau de texte) au fil de la génération, et enfin `erreur` (`{ "etape": "erreur", "erreur": "…" }`) ou `fin`, qui contient :

```json
{
  "etape": "fin",
  "conversation": "…",
  "reponse": "…",
  "reflexion": "…",
  "passages": [{ "id": "AUTH-01", "titre": "…", "texte": "…", "score": 0.7 }],
  "citations": { "valides": ["AUTH-01"], "inconnues": [] },
  "dureeMs": 14789
}
```

`reflexion` (booléen, défaut `false`) active la réflexion du modèle local (effort `medium`) : son raisonnement est renvoyé dans `reflexion` (vide sinon), affiché dans l'interface et enregistré dans l'historique. Plus lent sur CPU.

`prompt` vaut `A` ou `B` (défaut `B`) ; `ia` vaut `classique`, `sovietique` (défaut), `chat`, `binaire`, `modo`, `pirate` ou `cromagnon`.

`conversation` (facultatif) : identifiant renvoyé par une réponse précédente, pour poursuivre la conversation ; absent ou invalide, une nouvelle conversation est créée.

`GET /api/historique` renvoie les conversations (`{ id, echanges: [...] }`), de la plus récente à la plus ancienne.

## Structure

| Fichier | Rôle |
|---------|------|
| `server.mjs` | Serveur Express : validation, RAG, appel au modèle, historique |
| `prompts.mjs` | Personnalités et prompts système A / B |
| `recherche.mjs` | Recherche des passages par similarité cosinus (`node recherche.mjs "question"` pour tester) |
| `indexer.mjs` | Construction de `index.json` |
| `corpus.json` | Documentation de CampusDesk (8 passages) |
| `index.json` | Index vectoriel généré |
| `controle-api.mjs` | Test de connexion à l'API |
| `public/` | Interface web (HTML, JS, CSS compilé) |
| `src/styles.css` | Source Tailwind |
| `evaluation-prompts.md` | Évaluation des prompts A et B |
