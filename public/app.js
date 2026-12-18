// ─── Classes Tailwind communes à toutes les IA ───────────────────────────
const COMMUN = {
  page: "min-h-screen",
  nav: "sticky top-0 z-10 flex flex-wrap justify-center gap-2 border-b-4 px-4 py-3 backdrop-blur",
  onglet: "cursor-pointer rounded border-[3px] px-4 py-2 font-bold transition",
  entete: "mb-10 text-center",
  titre: "my-2 text-6xl leading-[.9] font-bold sm:text-8xl",
  slogan: "mt-3 inline-block px-6 py-2 font-bold",
  carte: "relative mt-10 px-6 pt-8 pb-6 first:mt-0",
  etiquette: "absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-0.5 text-sm font-bold",
  champ: "min-h-32 w-full resize-y p-3 focus:outline-3 focus:outline-offset-2",
  cadre: "mt-4 flex gap-6 px-4 pt-1 pb-2",
  radio: "size-5",
  bouton: "mt-5 w-full cursor-pointer py-3 text-2xl font-bold transition disabled:cursor-wait disabled:opacity-60",
  reponse: "text-lg leading-relaxed break-words whitespace-pre-wrap",
  pied: "mt-12 text-center font-bold",
  etat: "mt-6 px-4 py-2 text-center font-bold",
}

// ─── Thème et textes de chaque IA ────────────────────────────────────────
const IAS = {
  classique: {
    textes: {
      embleme: "💬", sousTitre: "Assistant du support", slogan: "Posez votre question sur CampusDesk.",
      libelle: "Votre question", bouton: "Envoyer", requete: "Question", reponse: "Réponse",
      pied: "CampusDesk · Support", attente: "Recherche de la réponse…",
    },
    classes: {
      page: "font-sans text-slate-800 bg-slate-100 dark:text-slate-200 dark:bg-slate-900",
      nav: "bg-white/90 border-slate-300 dark:bg-slate-950/90 dark:border-slate-700",
      onglet: "rounded-lg border-slate-300 text-slate-600 hover:border-slate-500 hover:text-slate-900 dark:border-slate-600 dark:text-slate-300 dark:hover:border-slate-400 dark:hover:text-white",
      ongletActif: "rounded-lg border-blue-600 bg-blue-600 text-white",
      entete: "text-slate-900 dark:text-white",
      titre: "",
      casse: "",
      slogan: "rounded-lg bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-300",
      carte: "rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800",
      etiquette: "rounded-md bg-blue-600 text-white",
      champ: "rounded-lg border border-slate-300 bg-white focus:outline-blue-600 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100",
      cadre: "rounded-lg border border-slate-300 dark:border-slate-600",
      radio: "accent-blue-600",
      bouton: "rounded-lg bg-blue-600 text-white hover:bg-blue-700",
      reponse: "",
      pied: "text-slate-500 dark:text-slate-400",
      etat: "rounded-lg bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-300",
      erreur: "rounded-lg bg-red-600 text-white",
    },
  },
  sovietique: {
    textes: {
      embleme: "☭", sousTitre: "Commissariat du Peuple à l’Assistance", slogan: "Prolétaires de tous les campus, unissez-vous !",
      libelle: "Ta question, camarade", bouton: "Envoyer au Soviet", requete: "★ Requête au Comité ★", reponse: "★ Communiqué officiel ★",
      pied: "★ Le plan quinquennal du support ★", attente: "Le Comité délibère, camarade…",
    },
    classes: {
      page: "font-[Oswald,Impact,'Arial_Narrow',sans-serif] text-stone-950 bg-[repeating-conic-gradient(from_0deg_at_50%_0,var(--color-red-700)_0_6deg,var(--color-red-900)_6deg_12deg)] bg-fixed dark:text-amber-100 dark:bg-[repeating-conic-gradient(from_0deg_at_50%_0,var(--color-red-950)_0_6deg,var(--color-stone-950)_6deg_12deg)]",
      nav: "bg-stone-950/90 border-yellow-400",
      onglet: "uppercase tracking-wider border-amber-100/80 text-amber-100 hover:border-yellow-400 hover:text-yellow-400",
      ongletActif: "uppercase tracking-wider border-yellow-400 bg-yellow-400 text-stone-950",
      entete: "text-yellow-400 drop-shadow-[.25rem_.25rem_0_#0c0a09]",
      titre: "uppercase tracking-wide",
      casse: "uppercase tracking-[.2em]",
      slogan: "uppercase tracking-widest bg-stone-950 text-yellow-400",
      carte: "border-[5px] border-stone-950 bg-amber-100 shadow-[.7rem_.7rem_0_#0c0a09] dark:border-yellow-400 dark:bg-stone-900 dark:shadow-[.7rem_.7rem_0_#7f1d1d]",
      etiquette: "uppercase tracking-widest border-[3px] border-stone-950 bg-red-700 text-yellow-400 dark:border-yellow-400",
      champ: "font-mono border-[3px] border-stone-950 bg-amber-50 focus:outline-red-700 dark:border-yellow-400 dark:bg-stone-950 dark:text-amber-100",
      cadre: "border-[3px] border-stone-950 dark:border-yellow-400",
      radio: "accent-red-700",
      bouton: "uppercase tracking-widest border-4 border-stone-950 bg-red-700 text-yellow-400 shadow-[.35rem_.35rem_0_#0c0a09] hover:-translate-0.5 active:translate-1 active:shadow-none dark:border-yellow-400 dark:shadow-[.35rem_.35rem_0_#7f1d1d]",
      reponse: "font-mono",
      pied: "uppercase tracking-[.3em] text-yellow-400 drop-shadow-[.15rem_.15rem_0_#0c0a09]",
      etat: "uppercase tracking-wider bg-stone-950 text-yellow-400",
      erreur: "uppercase tracking-wider border-[3px] border-stone-950 bg-yellow-400 text-red-900 dark:border-yellow-400",
    },
  },
  chat: {
    textes: {
      embleme: "🐱", sousTitre: "Service client félin", slogan: "Miaou. Ne pas déranger pendant la sieste.",
      libelle: "Ta question, humain", bouton: "Miaouler", requete: "🐾 Demande de croquettes 🐾", reponse: "🐾 Le chat a parlé 🐾",
      pied: "🐾 Support assuré entre deux siestes 🐾", attente: "Le chat s’étire… rrrrr…",
    },
    classes: {
      page: "font-['Comic_Sans_MS','Chalkboard_SE',cursive] text-stone-700 bg-[repeating-conic-gradient(from_0deg_at_50%_0,var(--color-pink-200)_0_8deg,var(--color-pink-100)_8deg_16deg)] bg-fixed dark:text-pink-100 dark:bg-[repeating-conic-gradient(from_0deg_at_50%_0,var(--color-pink-950)_0_8deg,var(--color-stone-900)_8deg_16deg)]",
      nav: "bg-pink-300/90 border-pink-500 dark:bg-pink-950/90 dark:border-pink-400",
      onglet: "rounded-full border-white text-white hover:bg-white/30",
      ongletActif: "rounded-full border-white bg-white text-pink-500 dark:bg-pink-300 dark:border-pink-300 dark:text-pink-950",
      entete: "text-stone-700 dark:text-pink-100",
      titre: "",
      casse: "",
      slogan: "rounded-full bg-pink-400 text-white",
      carte: "rounded-3xl border-4 border-stone-700 bg-orange-50 shadow-[.5rem_.5rem_0_#44403c] dark:border-pink-300 dark:bg-stone-800 dark:shadow-[.5rem_.5rem_0_#f9a8d4]",
      etiquette: "rounded-full border-[3px] border-stone-700 bg-pink-400 text-white dark:border-pink-300",
      champ: "rounded-2xl border-[3px] border-stone-700 bg-white focus:outline-pink-400 dark:border-pink-300 dark:bg-stone-900 dark:text-pink-50",
      cadre: "rounded-2xl border-[3px] border-stone-700 dark:border-pink-300",
      radio: "accent-pink-500",
      bouton: "rounded-full border-4 border-stone-700 bg-pink-400 text-white shadow-[.35rem_.35rem_0_#44403c] hover:-translate-0.5 active:translate-1 active:shadow-none dark:border-pink-300 dark:shadow-[.35rem_.35rem_0_#f9a8d4]",
      reponse: "",
      pied: "text-stone-700 dark:text-pink-100",
      etat: "rounded-full bg-stone-700 text-white dark:bg-pink-300 dark:text-stone-900",
      erreur: "rounded-full border-[3px] border-stone-700 bg-pink-400 text-white dark:border-pink-300",
    },
  },
  binaire: {
    textes: {
      embleme: "01", sousTitre: "Terminal CampusDesk v1.0", slogan: "01001000 01101001 — Hello, World",
      libelle: "> input", bouton: "Exécuter", requete: "stdin", reponse: "stdout",
      pied: "// 0 bug connu (ou presque)", attente: "Calcul en cours… 0101…",
    },
    classes: {
      page: "font-mono text-green-400 bg-black bg-[repeating-linear-gradient(0deg,#000_0_2px,#031a0b_2px_4px)]",
      nav: "bg-black/90 border-green-400",
      onglet: "border-green-400/50 text-green-400 hover:border-green-400",
      ongletActif: "border-green-400 bg-green-400 text-black",
      entete: "text-green-400 drop-shadow-[0_0_.75rem_#4ade80]",
      titre: "",
      casse: "",
      slogan: "border-2 border-green-400 text-green-400",
      carte: "border-2 border-green-400 bg-black shadow-[0_0_1.2rem_rgb(74_222_128/.35)]",
      etiquette: "border-2 border-green-400 bg-black text-green-400",
      champ: "border-2 border-green-400 bg-black text-green-400 caret-green-400 focus:outline-green-400",
      cadre: "border-2 border-green-400",
      radio: "accent-green-400",
      bouton: "border-2 border-green-400 bg-green-400 text-black hover:bg-green-300",
      reponse: "break-all",
      pied: "text-green-400/70",
      etat: "border-2 border-green-400 text-green-400",
      erreur: "border-2 border-red-500 text-red-500",
    },
  },
  modo: {
    textes: {
      embleme: "🛡️", sousTitre: "#support · serveur CampusDesk", slogan: "Lisez le #règlement avant de poster.",
      libelle: "Envoyer un message dans #support", bouton: "Envoyer", requete: "#support", reponse: "Modo CampusDesk 🛡️",
      pied: "Ne pingez pas les admins, merci.", attente: "Modo CampusDesk est en train d’écrire…",
    },
    classes: {
      page: "font-['Segoe_UI','Helvetica_Neue',Arial,sans-serif] text-zinc-100 bg-[#313338]",
      nav: "bg-[#1e1f22]/95 border-[#5865f2]",
      onglet: "rounded-md border-transparent text-zinc-300 hover:bg-white/10",
      ongletActif: "rounded-md border-[#5865f2] bg-[#5865f2] text-white",
      entete: "text-white",
      titre: "",
      casse: "",
      slogan: "rounded-md bg-[#1e1f22] text-zinc-300",
      carte: "rounded-lg bg-[#2b2d31]",
      etiquette: "rounded-md bg-[#5865f2] text-white",
      champ: "rounded-lg bg-[#383a40] text-zinc-100 focus:outline-[#5865f2]",
      cadre: "rounded-lg border border-zinc-600",
      radio: "accent-[#5865f2]",
      bouton: "rounded-md bg-[#5865f2] text-white hover:bg-[#4752c4]",
      reponse: "border-l-4 border-[#5865f2] pl-4",
      pied: "text-zinc-400",
      etat: "rounded-md bg-[#1e1f22] text-zinc-300",
      erreur: "rounded-md bg-[#da373c] text-white",
    },
  },
  pirate: {
    textes: {
      embleme: "🏴‍☠️", sousTitre: "Le navire du support", slogan: "Arrr ! Qui cherche trouve, moussaillon.",
      libelle: "Ta question, moussaillon", bouton: "À l’abordage !", requete: "⚓ Message en bouteille ⚓", reponse: "🦜 Parole de capitaine 🦜",
      pied: "☠ Le trésor, c’est la documentation ☠", attente: "Le capitaine consulte la carte…",
    },
    classes: {
      page: "font-[Georgia,'Times_New_Roman',serif] text-amber-950 bg-[repeating-linear-gradient(170deg,var(--color-sky-700)_0_18px,var(--color-sky-800)_18px_36px)] bg-fixed dark:text-amber-100 dark:bg-[repeating-linear-gradient(170deg,var(--color-slate-900)_0_18px,var(--color-slate-950)_18px_36px)]",
      nav: "bg-amber-950/90 border-amber-500",
      onglet: "border-amber-200/70 text-amber-100 hover:border-amber-400 hover:text-amber-400",
      ongletActif: "border-amber-400 bg-amber-400 text-amber-950",
      entete: "text-amber-100 drop-shadow-[.2rem_.2rem_0_#451a03]",
      titre: "italic",
      casse: "italic",
      slogan: "bg-amber-950 text-amber-300 italic",
      carte: "border-4 border-amber-900 bg-amber-100 shadow-[.6rem_.6rem_0_#451a03] dark:border-amber-500 dark:bg-stone-900 dark:shadow-[.6rem_.6rem_0_#000]",
      etiquette: "border-[3px] border-amber-900 bg-amber-950 text-amber-300 italic dark:border-amber-500",
      champ: "border-[3px] border-amber-900 bg-amber-50 focus:outline-amber-700 dark:border-amber-500 dark:bg-stone-950 dark:text-amber-100",
      cadre: "border-[3px] border-amber-900 dark:border-amber-500",
      radio: "accent-amber-800",
      bouton: "border-4 border-amber-950 bg-amber-800 text-amber-100 shadow-[.35rem_.35rem_0_#451a03] hover:-translate-0.5 active:translate-1 active:shadow-none dark:border-amber-500 dark:shadow-[.35rem_.35rem_0_#000]",
      reponse: "",
      pied: "text-amber-100 drop-shadow-[.15rem_.15rem_0_#451a03]",
      etat: "bg-amber-950 text-amber-300",
      erreur: "border-[3px] border-amber-950 bg-red-800 text-amber-100",
    },
  },
  cromagnon: {
    textes: {
      embleme: "🦴", sousTitre: "Caverne du support", slogan: "Ougah ! Toi demander, Ougah répondre.",
      libelle: "Toi poser question", bouton: "Taper avec massue", requete: "🔥 Gribouillis sur pierre 🔥", reponse: "🦣 Ougah parler 🦣",
      pied: "🪨 Support depuis 40 000 ans 🪨", attente: "Ougah frotter silex… faire feu…",
    },
    classes: {
      page: "font-['Papyrus','Trebuchet_MS',fantasy] text-stone-900 bg-[radial-gradient(circle_at_50%_0,var(--color-orange-300),var(--color-amber-700)_70%)] bg-fixed dark:text-orange-100 dark:bg-[radial-gradient(circle_at_50%_0,var(--color-orange-900),var(--color-stone-950)_70%)]",
      nav: "bg-stone-800/90 border-orange-500",
      onglet: "rounded-[40%_60%_55%_45%] border-stone-300/70 text-stone-100 hover:border-orange-400 hover:text-orange-300",
      ongletActif: "rounded-[40%_60%_55%_45%] border-orange-500 bg-orange-500 text-stone-900",
      entete: "text-stone-900 drop-shadow-[.15rem_.15rem_0_#fdba74] dark:text-orange-200 dark:drop-shadow-[.15rem_.15rem_0_#000]",
      titre: "uppercase tracking-widest",
      casse: "uppercase",
      slogan: "rounded-[30%_70%_60%_40%] bg-stone-800 text-orange-300",
      carte: "rounded-[2rem_3rem_2.5rem_3.5rem] border-[6px] border-stone-700 bg-stone-300 shadow-[.6rem_.6rem_0_#44403c] dark:border-stone-500 dark:bg-stone-800 dark:shadow-[.6rem_.6rem_0_#000]",
      etiquette: "rounded-[40%_60%_55%_45%] border-[3px] border-stone-700 bg-orange-600 text-stone-50 uppercase dark:border-stone-500",
      champ: "rounded-2xl border-[3px] border-stone-700 bg-stone-100 focus:outline-orange-600 dark:border-stone-500 dark:bg-stone-900 dark:text-orange-50",
      cadre: "rounded-2xl border-[3px] border-stone-700 dark:border-stone-500",
      radio: "accent-orange-600",
      bouton: "rounded-[2rem_1rem_2.5rem_1.5rem] border-4 border-stone-800 bg-orange-600 text-stone-50 uppercase shadow-[.35rem_.35rem_0_#292524] hover:-translate-0.5 active:translate-1 active:shadow-none dark:border-stone-500 dark:shadow-[.35rem_.35rem_0_#000]",
      reponse: "",
      pied: "text-stone-900 dark:text-orange-200",
      etat: "rounded-full bg-stone-800 text-orange-300",
      erreur: "rounded-full border-[3px] border-stone-800 bg-red-700 text-stone-50",
    },
  },
}

const DELAI_MAX = 600_000

const $ = (id) => document.getElementById(id)
const formulaire = $("formulaire")
const champ = $("question")
const bouton = $("envoyer")
const etat = $("etat")

let iaActive = "sovietique"

// Remplace les classes de thème d'un élément, en gardant ses classes de mise en page
function appliquer(el, role, ia) {
  el.dataset.base ??= el.className
  el.className = [el.dataset.base, COMMUN[role], IAS[ia].classes[role]].filter(Boolean).join(" ")
}

function afficherEtat(texte, erreur = false, chargement = false) {
  etat.replaceChildren()
  if (chargement) {
    const roue = document.createElement("span")
    roue.className = "mr-2 inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent align-[-2px]"
    roue.setAttribute("aria-hidden", "true")
    etat.append(roue)
  }
  etat.append(texte)
  const c = IAS[iaActive].classes
  etat.className = texte ? `${COMMUN.etat} ${erreur ? c.erreur : c.etat}` : "hidden"
}

// Texte affiché pendant l'attente, selon l'étape annoncée par le serveur
function texteEtape(e, suivi) {
  switch (e.etape) {
    case "recherche": return "🔎 Recherche dans la documentation…"
    case "passages": return `📄 ${e.passages.length} passages trouvés (${e.passages.map((p) => p.id).join(", ")}) · envoi au modèle…`
    case "attente": return `⏳ ${IAS[iaActive].textes.attente}`
    case "reflexion": return `🧠 L’IA réfléchit… (${suivi.reflexion.length} caractères)`
    case "redaction": return `✍️ Rédaction de la réponse… (${suivi.redaction.length} caractères)`
    default: return IAS[iaActive].textes.attente
  }
}

// Lit le flux du serveur ligne par ligne (une ligne JSON = une étape)
async function* lireEtapes(res) {
  const lecteur = res.body.pipeThrough(new TextDecoderStream()).getReader()
  let tampon = ""
  for (;;) {
    const { value, done } = await lecteur.read()
    if (done) break
    tampon += value
    const lignes = tampon.split("\n")
    tampon = lignes.pop()
    for (const ligne of lignes) if (ligne.trim()) yield JSON.parse(ligne)
  }
  if (tampon.trim()) yield JSON.parse(tampon)
}

// ─── Fil de la conversation ──────────────────────────────────────────────
// Chaque échange (question + réponse) est une copie du modèle <template id="modele-echange">
function creerEchange(question) {
  const echange = $("modele-echange").content.firstElementChild.cloneNode(true)
  echange.querySelector(".question").textContent = question
  for (const el of echange.querySelectorAll("[data-role]")) appliquer(el, el.dataset.role, iaActive)
  majEtiquettes(echange)
  $("fil").append(echange)
  return echange
}

function majEtiquettes(racine = document) {
  const t = IAS[iaActive].textes
  for (const el of racine.querySelectorAll(".etiquette-requete")) el.textContent = t.requete
  for (const el of racine.querySelectorAll(".etiquette-reponse")) el.textContent = t.reponse
}

function afficherReflexion(echange, reflexion) {
  echange.querySelector(".reflexion-texte").textContent = reflexion
  echange.querySelector(".bloc-reflexion").classList.toggle("hidden", !reflexion)
  if (reflexion) echange.querySelector(".carte-reponse").classList.remove("hidden")
}

function afficherReponse(echange, donnees) {
  const { reponse = "", passages = [], citations, dureeMs, reflexion = "" } = donnees
  echange.querySelector(".carte-reponse").classList.remove("hidden")
  echange.querySelector(".reponse").textContent = texteBrut(reponse) // textContent : aucun HTML interprété
  afficherReflexion(echange, reflexion)

  echange.querySelector(".details-passages").classList.toggle("hidden", !passages.length)
  echange.querySelector(".passages").replaceChildren(...passages.map((p) => {
    const li = document.createElement("li")
    const entete = document.createElement("strong")
    entete.textContent = `${p.score.toFixed(3)} · [${p.id}] ${p.titre}`
    li.append(entete, document.createElement("br"), p.texte)
    return li
  }))

  let note = ""
  if (citations) {
    note = citations.valides.length
      ? `Sources citées : ${citations.valides.join(", ")}`
      : "Aucune source citée."
    if (citations.inconnues.length) {
      note += ` ⚠️ Identifiants inconnus (non envoyés au modèle) : ${citations.inconnues.join(", ")}`
    }
  }
  echange.querySelector(".citations").textContent = note
  echange.querySelector(".duree").textContent = dureeMs ? `Durée : ${(dureeMs / 1000).toFixed(1)} s · un bon score ou une citation ne garantit pas une réponse correcte.` : ""
}

// ─── Conversation active ─────────────────────────────────────────────────
let conversationActive = null // null = nouvelle conversation

function majFormulaire() {
  champ.placeholder = conversationActive ? "Répondre à l’IA…" : ""
  $("nouvelle-conversation").classList.toggle("hidden", !conversationActive)
}

function nouvelleConversation() {
  if (bouton.disabled) return
  conversationActive = null
  $("fil").replaceChildren()
  champ.value = ""
  afficherEtat("")
  majFormulaire()
  marquerConversationActive()
  champ.focus()
}

// Reprend une conversation de l'historique : affiche tous ses échanges, on peut ensuite y répondre
function reprendre(conversation) {
  if (bouton.disabled) return
  const dernier = conversation.echanges.at(-1)
  choisirIA(dernier.ia)
  const radio = formulaire.querySelector(`input[name="prompt"][value="${dernier.prompt}"]`)
  if (radio) radio.checked = true
  conversationActive = conversation.id
  $("fil").replaceChildren()
  for (const e of conversation.echanges) afficherReponse(creerEchange(e.question), e)
  champ.value = ""
  majFormulaire()
  marquerConversationActive()
  $("fil").lastElementChild?.scrollIntoView({ block: "start" })
  if (matchMedia("(max-width: 767px)").matches) ouvrirHistorique(false)
}

// ─── Dark mode (Binaire et Modo Discord sont sombres de toute façon) ─────
const boutonTheme = $("theme")
let sombre = localStorage.getItem("sombre")
  ? localStorage.getItem("sombre") === "1"
  : matchMedia("(prefers-color-scheme: dark)").matches

function appliquerTheme() {
  document.documentElement.classList.toggle("dark", sombre)
  boutonTheme.textContent = sombre ? "☀️" : "🌙"
  boutonTheme.setAttribute("aria-label", sombre ? "Passer en mode clair" : "Passer en mode sombre")
  boutonTheme.className = `${COMMUN.onglet} ${IAS[iaActive].classes.onglet}`
  // Collé à gauche de la barre sur très grand écran, en premier sur mobile
  $("ouvrir-historique").className = `${boutonTheme.className} xl:absolute xl:left-4`
}

boutonTheme.addEventListener("click", () => {
  sombre = !sombre
  localStorage.setItem("sombre", sombre ? "1" : "0")
  appliquerTheme()
})

// Change le thème ; le fil de la conversation est gardé (et restylé)
function choisirIA(ia) {
  if (!IAS[ia]) ia = "sovietique"
  iaActive = ia
  const { textes: t, classes: c } = IAS[ia]

  for (const el of document.querySelectorAll("[data-role]")) {
    if (el.dataset.role !== "onglet") appliquer(el, el.dataset.role, ia)
  }
  for (const b of document.querySelectorAll("#ias button[data-ia]")) {
    const actif = b.dataset.ia === ia
    b.setAttribute("aria-pressed", actif)
    b.className = `${COMMUN.onglet} ${actif ? c.ongletActif : c.onglet}`
  }

  $("embleme").textContent = t.embleme
  $("sous-titre").textContent = t.sousTitre
  $("slogan").textContent = t.slogan
  $("libelle").textContent = t.libelle
  $("etiquette-formulaire").textContent = t.requete
  $("pied").textContent = t.pied
  bouton.textContent = t.bouton
  majEtiquettes()

  afficherEtat("")
  localStorage.setItem("ia", ia)
  appliquerTheme()
}

// Retire la mise en forme Markdown pour afficher du texte propre
function texteBrut(md = "") {
  return String(md)
    .replace(/\*\*(.+?)\*\*|__(.+?)__/g, "$1$2")
    .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1$2")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[-*]\s+/gm, "• ")
    .trim()
}

async function envoyerQuestion(e) {
  e.preventDefault()
  const question = champ.value.trim()
  if (!question) return afficherEtat("Saisissez une question.", true)

  bouton.disabled = true
  const echange = creerEchange(question)
  echange.scrollIntoView({ behavior: "smooth", block: "start" })
  const suivi = { reflexion: "", redaction: "", texte: IAS[iaActive].textes.attente }
  const debut = Date.now()
  const majEtat = () => afficherEtat(`${suivi.texte} · ${Math.floor((Date.now() - debut) / 1000)} s`, false, true)
  majEtat()
  const minuteur = setInterval(majEtat, 1000)

  try {
    const res = await fetch("/api/question", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question,
        conversation: conversationActive,
        prompt: formulaire.elements.prompt.value,
        ia: iaActive,
        reflexion: $("reflexion").checked,
      }),
      signal: AbortSignal.timeout(DELAI_MAX),
    })
    if (!res.ok) {
      const donnees = await res.json().catch(() => ({}))
      throw new Error(donnees.erreur || `Erreur ${res.status}`)
    }
    let fin
    for await (const e of lireEtapes(res)) {
      if (e.etape === "erreur") throw new Error(e.erreur)
      if (e.etape === "fin") { fin = e; break }
      if (e.etape === "reflexion") {
        // La réflexion s'affiche en direct dans le bloc dépliable
        suivi.reflexion += e.delta
        afficherReflexion(echange, suivi.reflexion)
      }
      if (e.etape === "redaction") suivi.redaction += e.delta
      suivi.texte = texteEtape(e, suivi)
      majEtat()
    }
    if (!fin) throw new Error("La connexion a été interrompue.")
    afficherReponse(echange, fin)
    conversationActive = fin.conversation
    champ.value = ""
    majFormulaire()
    if (historiqueOuvert) chargerHistorique()
    clearInterval(minuteur)
    afficherEtat("")
  } catch (err) {
    echange.remove() // la question reste dans le champ pour réessayer
    const message = err.name === "TimeoutError"
      ? `La réponse a pris plus de ${DELAI_MAX / 1000} secondes.`
      : err.message || "Une erreur est survenue."
    afficherEtat(`${message} Vous pouvez réessayer.`, true)
  } finally {
    clearInterval(minuteur)
    bouton.disabled = false
  }
}

// ─── Historique des conversations (panneau de gauche) ────────────────────
const panneau = $("historique")
let historiqueOuvert = localStorage.getItem("historique") === "true"

function ouvrirHistorique(ouvert) {
  historiqueOuvert = ouvert
  localStorage.setItem("historique", String(ouvert))
  panneau.classList.toggle("-translate-x-full", !ouvert)
  panneau.inert = !ouvert
  $("ouvrir-historique").setAttribute("aria-expanded", ouvert)
  if (ouvert) chargerHistorique()
}

function marquerConversationActive() {
  for (const b of document.querySelectorAll("#liste-historique button[data-conversation]")) {
    const actif = b.dataset.conversation === conversationActive
    b.classList.toggle("border-blue-500", actif)
    b.classList.toggle("bg-blue-50", actif)
    b.classList.toggle("dark:bg-slate-800", actif)
    b.setAttribute("aria-current", actif)
  }
}

async function chargerHistorique() {
  const liste = $("liste-historique")
  try {
    const res = await fetch("/api/historique")
    if (!res.ok) throw new Error()
    const conversations = await res.json()
    if (!conversations.length) {
      const vide = document.createElement("li")
      vide.className = "p-2 text-sm opacity-70"
      vide.textContent = "Aucune conversation pour l’instant."
      return liste.replaceChildren(vide)
    }
    liste.replaceChildren(...conversations.map((c) => {
      const li = document.createElement("li")
      const b = document.createElement("button")
      b.type = "button"
      b.dataset.conversation = c.id
      b.className = "w-full cursor-pointer rounded-lg border border-slate-200 p-2 text-left text-sm hover:border-blue-500 hover:bg-blue-50 dark:border-slate-700 dark:hover:bg-slate-800"
      const dernier = c.echanges.at(-1)
      const n = c.echanges.length
      const meta = document.createElement("span")
      meta.className = "block text-xs opacity-70"
      meta.textContent = `${new Date(dernier.date).toLocaleString("fr-FR")} · ${dernier.ia} · ${n} message${n > 1 ? "s" : ""}`
      const titre = document.createElement("span")
      titre.className = "line-clamp-2 font-bold"
      titre.textContent = c.echanges[0].question
      b.append(meta, titre)
      b.addEventListener("click", () => reprendre(c))
      li.append(b)
      return li
    }))
    marquerConversationActive()
  } catch {
    const err = document.createElement("li")
    err.className = "p-2 text-sm text-red-600"
    err.textContent = "Impossible de charger l’historique."
    liste.replaceChildren(err)
  }
}

$("ouvrir-historique").addEventListener("click", () => ouvrirHistorique(!historiqueOuvert))
$("fermer-historique").addEventListener("click", () => ouvrirHistorique(false))
$("nouvelle-conversation").addEventListener("click", nouvelleConversation)
$("nouvelle-conversation-panneau").addEventListener("click", nouvelleConversation)

$("ias").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-ia]")
  if (b && !bouton.disabled) choisirIA(b.dataset.ia)
})
// Entrée envoie, Maj+Entrée va à la ligne
champ.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
    e.preventDefault()
    formulaire.requestSubmit()
  }
})
formulaire.addEventListener("submit", envoyerQuestion)
choisirIA(localStorage.getItem("ia"))
majFormulaire()
ouvrirHistorique(historiqueOuvert)
