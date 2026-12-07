// ----- Réglages -----
const DOSSIER_DRAPEAUX = "les drapeaux"; // nom exact de votre dossier
const NB_QUESTIONS = Math.min(10, PAYS.length);

// ----- État de la partie -----
const etat = { nom: "", score: 0, numero: 0, vus: [], question: null };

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
  etat.question = genererQuestion(PAYS, etat.vus);
  etat.vus.push(etat.question.bonne.code);
  etat.numero++;

  document.getElementById(
    "numero-question"
  ).textContent = `Question ${etat.numero}/${NB_QUESTIONS}`;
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
  enregistrerScore(etat.nom, etat.score);
  document.getElementById(
    "score-final"
  ).textContent = `Score : ${etat.score}/${NB_QUESTIONS}`;
  afficherEcran("resultat");
}

function nouvellePartie() {
  etat.score = 0;
  etat.numero = 0;
  etat.vus = [];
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
  nouvellePartie();
});

boutonsChoix.forEach((bouton) =>
  bouton.addEventListener("click", () => repondre(bouton))
);

btnSuivant.addEventListener("click", () => {
  if (etat.numero >= NB_QUESTIONS) {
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
