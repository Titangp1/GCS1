/* =========================================================
   GCS1 — DONNÉES DU SITE
   C'est le SEUL fichier à modifier pour mettre à jour le site.
   Toutes les pages se remplissent automatiquement à partir d'ici.
   ========================================================= */

/* --- Événement ---------------------------------------------
   date  : format "2027-03-15T18:00" pour activer le compte à rebours.
           Laisse null tant qu'elle n'est pas fixée.
   image : grande image de l'accueil.
*/
const EVENEMENT = {
  nom: "GCS1",
  edition: "Première édition",
  slogan: "Le club de sports de combat de la classe × BDE",
  accroche: "Quatre combats, deux ceintures",
  date: null,                         // ex : "2027-03-15T18:00"
  lieu: "Salle de sport du bâtiment",
  entree: "Gratuite pour les élèves",
  image: "photos/gcs1-hero.webp",
};

/* --- Disciplines -------------------------------------------
   id : utilisé dans les combattants et les combats ci-dessous.
*/
const DISCIPLINES = [
  {
    id: "boxe",
    nom: "Boxe anglaise",
    accroche: "Le noble art",
    description: "Uniquement les poings, au-dessus de la ceinture. Jeu de jambes, esquives et précision.",
    regles: ["Coups de poing uniquement", "Au-dessus de la ceinture, pas derrière la tête", "Gants de 14 à 16 oz et casque", "Victoire par arrêt de l'arbitre ou décision"],
    duree: "3 × 2 min",
  },
  {
    id: "striking",
    nom: "Striking",
    accroche: "Pieds-poings",
    description: "Coups de poing et coups de pied, debout uniquement. Pas d'amenées au sol.",
    regles: ["Poings et pieds autorisés", "Pas de coudes ni de genoux", "Pas de saisie ni d'amenée au sol", "Victoire par arrêt de l'arbitre ou décision"],
    duree: "3 × 2 min",
  },
  {
    id: "muay-thai",
    nom: "Muay thaï",
    accroche: "L'art des 8 membres",
    description: "Poings, pieds, genoux et clinch. La boxe thaïlandaise, version encadrée et adaptée.",
    regles: ["Poings, pieds et genoux au corps", "Clinch autorisé, limité par l'arbitre", "Coudes interdits", "Protège-tibias obligatoires"],
    duree: "3 × 2 min",
  },
  {
    id: "grappling",
    nom: "Grappling",
    accroche: "Le combat au sol",
    description: "Projections, contrôles et soumissions. Aucune frappe : on gagne par clé, étranglement ou aux points.",
    regles: ["Pas de frappes", "Soumissions autorisées : clés de bras, étranglements", "Clés de cervicales et de genou interdites", "Victoire par soumission ou aux points"],
    duree: "2 × 3 min",
  },
];

/* --- Combattants -------------------------------------------
   id         : identifiant unique, sans accent ni espace
   discipline : "boxe", "striking", "muay-thai", "grappling" (ou "")
   categorie  : catégorie de poids (ex : "-71 kg")
   photo      : chemin vers l'image, "" = silhouette
   record     : "victoires-défaites-nuls"
   instagram  : pseudo sans @, "" = pas de bouton Suivre
*/
const COMBATTANTS = [
  { id: "edis",    prenom: "Edis",    nom: "", surnom: "", discipline: "", categorie: "-61 kg", taille: "1m70", poids: "", record: "0-0-0", allonge: "", age: "", garde: "", instagram: "edisbsp", photo: "photos/edis.webp" },
  { id: "raphael", prenom: "Raphaël", nom: "", surnom: "", discipline: "", categorie: "-61 kg", taille: "1m74", poids: "", record: "0-0-0", allonge: "", age: "", garde: "", instagram: "raph.bw", photo: "photos/raphael.webp" },
  { id: "cody",    prenom: "Cody",    nom: "", surnom: "", discipline: "", categorie: "-71 kg", taille: "1m70", poids: "", record: "0-0-0", allonge: "", age: "", garde: "", instagram: "cody.shz", photo: "photos/cody.webp" },
  { id: "maxence", prenom: "Maxence", nom: "", surnom: "", discipline: "", categorie: "-80 kg", taille: "1m88", poids: "", record: "0-0-0", allonge: "", age: "", garde: "", instagram: "mx.lyon", photo: "photos/maxence.webp" },
  { id: "chaine",  prenom: "Chaïne",  nom: "", surnom: "", discipline: "", categorie: "-71 kg", taille: "1m80", poids: "", record: "0-0-0", allonge: "", age: "", garde: "", instagram: "chaine_ghouaibi", photo: "photos/chaine.webp" },
  { id: "alexis",  prenom: "Alexis",  nom: "", surnom: "", discipline: "", categorie: "-80 kg", taille: "1m80", poids: "", record: "0-0-0", allonge: "", age: "", garde: "", instagram: "", photo: "photos/alexis.webp" },
  { id: "nolan",   prenom: "Nolan",   nom: "", surnom: "", discipline: "", categorie: "-64 kg", taille: "1m80", poids: "", record: "0-0-0", allonge: "", age: "", garde: "", instagram: "nono_chlcn", photo: "photos/nolan.webp" },
  { id: "noah",    prenom: "Noah",    nom: "", surnom: "", discipline: "", categorie: "-85 kg", taille: "1m78", poids: "", record: "0-0-0", allonge: "", age: "", garde: "", instagram: "noah.vilt", photo: "photos/noah.webp" },
];

/* --- Galerie d'entraînement (page profil) -----------------
   Une liste par combattant (clé = id du combattant).
   Range les fichiers dans galerie/<id>/ (ex : galerie/cody/sparring.mp4).
   type    : "photo" ou "video"
   src     : chemin du fichier (.webp / .jpg pour les photos, .mp4 pour les vidéos)
   poster  : image d'aperçu d'une vidéo (facultatif)
   legende : petit texte sous la photo ou la vidéo (facultatif)
   date    : texte libre, ex : "12 déc." (facultatif)
   Exemple :
     cody: [
       { type: "photo", src: "galerie/cody/sac.webp", legende: "Travail au sac", date: "12 déc." },
       { type: "video", src: "galerie/cody/sparring.mp4", poster: "galerie/cody/sparring.jpg", legende: "Sparring muay thaï" },
     ],
*/
const GALERIE = {
  edis: [],
  raphael: [],
  cody: [
    { type: "video", src: "galerie/cody/edit-cody.mp4", poster: "galerie/cody/edit-cody.jpg", legende: "Entraînement aux paos" },
  ],
  maxence: [],
  chaine: [],
  alexis: [],
  nolan: [],
  noah: [],
};

/* --- Fight card --------------------------------------------
   rouge / bleu : id d'un combattant, null = à définir
   discipline   : "boxe", "striking", "muay-thai", "grappling" ou "" (à confirmer)
                  Plusieurs disciplines : ["grappling", "muay-thai"]
   format       : texte du format, ex : "2 × 2 min + 2 × 2 min" (sinon la durée de la discipline)
   ceinture     : true = combat pour le titre
   affiche      : image de l'affiche du combat (facultatif)
   videos       : vidéos "Trashtalk" (facultatif) : { combattant, src, poster, citation }
                  Une photo à la place : { combattant, type: "photo", src, citation }
                  Vidéo filmée à l'horizontale : ajoute paysage: true (affichée en entier)
   Les 2 premiers combats = "Main card", les autres = "Préliminaires".
*/
const FIGHT_CARD = [
  { titre: "Main event",    discipline: ["grappling", "muay-thai"], format: "2 × 2 min + 2 × 2 min", categorie: "-61 kg",       ceinture: true,  rouge: "edis", bleu: "raphael", affiche: "photos/affiche-edis-raphael.webp",
    videos: [
      { combattant: "raphael", src: "videos/trashtalk-raphael-1.mp4", poster: "videos/trashtalk-raphael-1.jpg", citation: "Je t'attends mon couz1" },
      { combattant: "raphael", src: "videos/trashtalk-raphael-2.mp4", poster: "videos/trashtalk-raphael-2.jpg", citation: "Je le prendions le manager là, j'ai le sang chaud" },
      { combattant: "edis", type: "photo", src: "photos/trashtalk-edis-1.webp", citation: "Bonne nuit Raphaël" },
      { combattant: "edis", src: "videos/trashtalk-edis-1.mp4", poster: "videos/trashtalk-edis-1.jpg", citation: "C'est donc ça votre combattant…" },
      { combattant: "edis", src: "videos/trashtalk-edis-2.mp4", poster: "videos/trashtalk-edis-2.jpg", paysage: true, citation: "" },
    ] },
  { titre: "Co-main event", discipline: ["grappling", "muay-thai"], format: "2 × 2 min + 2 × 2 min", categorie: "Poids légers", ceinture: true,  rouge: "cody", bleu: "maxence", affiche: "photos/affiche-cody-maxence.webp" },
  { titre: "Combat 3",      discipline: ["striking", "grappling"],  format: "2 × 2 min + 2 × 2 min", categorie: "Poids libre",  ceinture: false, rouge: "nolan",  bleu: "chaine", affiche: "" },
  { titre: "Combat 4",      discipline: ["muay-thai", "boxe"],      format: "2 × 2 min + 2 × 2 min", categorie: "Poids libre",  ceinture: false, rouge: "alexis", bleu: "noah",   affiche: "" },
];

/* --- Actualités (accueil) ----------------------------------
   image : "" = visuel graphique automatique
*/
const ACTUS = [
  { categorie: "Annonces",    titre: "Quatre combats, deux ceintures à GCS1", texte: "Edis vs Raphaël et Cody vs Maxence pour les deux premières ceintures du club, plus Nolan vs Chaïne et Alexis vs Noah.", date: "Cette semaine", lien: "evenement.html#fightcard", image: "photos/gcs1-two-title-fights.webp" },
  { categorie: "Title fight", titre: "Edis vs Raphaël, le main event", texte: "", date: "Cette semaine", lien: "evenement.html#fightcard", image: "photos/affiche-edis-raphael.webp" },
  { categorie: "Title fight", titre: "Cody vs Maxence chez les poids légers", texte: "", date: "Cette semaine", lien: "evenement.html#fightcard", image: "photos/affiche-cody-maxence.webp" },
  { categorie: "Combattants", titre: "Les 8 combattants de la première édition", texte: "", date: "Cette semaine", lien: "combattants.html", image: "" },
  { categorie: "Disciplines", titre: "Boxe anglaise, striking, muay thaï, grappling : les règles", texte: "", date: "Cette semaine", lien: "disciplines.html", image: "" },
  { categorie: "Le club",     titre: "Rendez-vous dans la salle de sport du bâtiment", texte: "", date: "Bientôt", lien: "club.html#entrainements", image: "" },
];

/* --- Entraînements (page Le club) -------------------------- */
const ENTRAINEMENTS = [
  { jour: "Lundi",    horaire: "À définir", discipline: "boxe",      contenu: "Boxe anglaise : garde, déplacements, enchaînements" },
  { jour: "Mardi",    horaire: "À définir", discipline: "striking",  contenu: "Pieds-poings & distance" },
  { jour: "Mercredi", horaire: "À définir", discipline: "grappling", contenu: "Projections, contrôles & soumissions" },
  { jour: "Vendredi", horaire: "À définir", discipline: "muay-thai", contenu: "Clinch, genoux & sparring encadré" },
];

/* --- Tableau du tournoi (page Classement) ------------------
   Un tableau à élimination directe : quarts → demies → finale.
   Quarts : mets l'id des combattants dans rouge / bleu (null = à définir).
   vainqueur : id du combattant qui gagne (null tant que le combat n'a pas eu lieu).
   Les demies, la finale et la petite finale se remplissent toutes seules
   avec les vainqueurs (ou les perdants pour la petite finale).
   cote : "gauche" ou "droite" (côté du tableau).
*/
const TABLEAU = {
  titre: "Tournoi GCS1",
  sousTitre: "Huit combattants, trois tours, un seul vainqueur.",
  cotes: { gauche: "Côté rouge", droite: "Côté bleu" },
  matchs: [
    { id: "M1", tour: "quart", cote: "gauche", rouge: "edis", bleu: "raphael", vainqueur: null },
    { id: "M2", tour: "quart", cote: "gauche", rouge: "cody", bleu: "maxence", vainqueur: null },
    { id: "M3", tour: "quart", cote: "droite", rouge: "nolan", bleu: "chaine", vainqueur: null },
    { id: "M4", tour: "quart", cote: "droite", rouge: "alexis", bleu: "noah", vainqueur: null },
    { id: "M5", tour: "demi",  cote: "gauche", de: ["M1", "M2"], vainqueur: null },
    { id: "M6", tour: "demi",  cote: "droite", de: ["M3", "M4"], vainqueur: null },
    { id: "M7", tour: "finale",                de: ["M5", "M6"], vainqueur: null },
    { id: "M8", tour: "bronze",                de: ["M5", "M6"], perdants: true, vainqueur: null },
  ],
};
