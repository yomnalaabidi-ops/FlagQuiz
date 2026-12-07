// Enregistre une partie (nom, score, niveau, date) dans le navigateur
function enregistrerScore(nom, score, niveau) {
  const parties = JSON.parse(localStorage.getItem("parties") || "[]");
  parties.push({
    nom,
    score,
    niveau,
    date: new Date().toLocaleString("fr-FR"),
  });
  localStorage.setItem("parties", JSON.stringify(parties));
}

// Retourne les meilleurs scores (pour le classement, incrément 2)
function meilleursScores(limite = 10) {
  const parties = JSON.parse(localStorage.getItem("parties") || "[]");
  return parties.sort((a, b) => b.score - a.score).slice(0, limite);
}
