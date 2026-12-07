// ----- Réglages -----
const DOSSIER_DRAPEAUX = "les drapeaux"; // nom exact de votre dossier
const NB_QUESTIONS_MAX = 10;

// ----- État de la partie -----
const etat = { nom: "", niveau: "facile", score: 0, numero: 0, nbQuestions: 10, vus: [], question: null };

// ----- Éléments de la page -----
const ecrans = {
  accueil: document.getElementById("ecran-accueil"),
  question: document.getElementById("ecran-question"),
  resultat: document.getElementById("ecran-resultat"),
};
const boutonsChoix = document.querySelectorAll(".choix");
const message = document.getElementById("message");
const btnSuivant = document.getElementById("btn-suivant");

// Affiche un seul écran à la fois
function afficherEcran(nom) {
  Object.values(ecrans).forEach((e) => (e.hidden = true));
  ecrans[nom].hidden = false;
}

function afficherQuestion() {
  etat.question = genererQuestion(PAYS, etat.vus, etat.niveau);
  etat.vus.push(etat.question.bonne.code);
  etat.numero++;

  document.getElementById(
    "numero-question"
  ).textContent = `Question ${etat.numero}/${etat.nbQuestions}`;
  document.getElementById("drapeau").src = encodeURI(
    `${DOSSIER_DRAPEAUX}/${etat.question.bonne.image}`
  );

  boutonsChoix.forEach((bouton, i) => {
    bouton.textContent = etat.question.choix[i].nom;
    bouton.dataset.code = etat.question.choix[i].code;
    bouton.disabled = false;
  });
  message.textContent = "";
  message.className = "";
  btnSuivant.hidden = true;
}

function repondre(bouton) {
  boutonsChoix.forEach((b) => (b.disabled = true));
  if (bouton.dataset.code === etat.question.bonne.code) {
    etat.score++;
    message.textContent = "Correct !";
    message.className = "correct";
  } else {
    message.textContent = `Faux. C'était : ${etat.question.bonne.nom}`;
    message.className = "faux";
  }
  btnSuivant.hidden = false;
}

function terminerPartie() {
  enregistrerScore(etat.nom, etat.score, etat.niveau);
  document.getElementById(
    "score-final"
  ).textContent = `Score : ${etat.score}/${etat.nbQuestions} (niveau ${etat.niveau})`;
  afficherEcran("resultat");
}

function nouvellePartie() {
  etat.score = 0;
  etat.numero = 0;
  etat.vus = [];
  // Nombre de questions : 10 au maximum, moins si le niveau a peu de drapeaux
  etat.nbQuestions = Math.min(NB_QUESTIONS_MAX, paysDuNiveau(PAYS, etat.niveau).length);
  afficherQuestion();
  afficherEcran("question");
}

// ----- Les clics -----
document.getElementById("btn-commencer").addEventListener("click", () => {
  const nom = document.getElementById("nom").value.trim();
  if (nom === "") {
    document.getElementById("erreur-nom").textContent = "Entrez votre nom.";
    return;
  }
  document.getElementById("erreur-nom").textContent = "";
  etat.nom = nom;
  etat.niveau = document.getElementById("niveau").value;
  nouvellePartie();
});

boutonsChoix.forEach((bouton) =>
  bouton.addEventListener("click", () => repondre(bouton))
);

btnSuivant.addEventListener("click", () => {
  if (etat.numero >= etat.nbQuestions) {
    terminerPartie();
  } else {
    afficherQuestion();
  }
});

document
  .getElementById("btn-rejouer")
  .addEventListener("click", nouvellePartie);
document
  .getElementById("btn-menu")
  .addEventListener("click", () => afficherEcran("accueil"));