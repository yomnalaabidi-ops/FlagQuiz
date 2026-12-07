// Mélange un tableau (sans modifier l'original)
function melanger(tableau) {
  const copie = [...tableau];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

// Ordre des niveaux : un niveau inclut les drapeaux des niveaux plus faciles
const ORDRE_NIVEAU = { facile: 1, moyen: 2, difficile: 3 };

// Pays pouvant être posés comme question pour un niveau donné
// facile = drapeaux faciles ; moyen = faciles + moyens ; difficile = tous
function paysDuNiveau(pays, niveau) {
  return pays.filter(p => ORDRE_NIVEAU[p.niveau] <= ORDRE_NIVEAU[niveau]);
}

// Retourne le pays à trouver et 4 choix distincts dont un correct
// (la bonne réponse vient du niveau choisi, les mauvais choix de tous les pays)
function genererQuestion(pays, dejaVus = [], niveau = "difficile") {
  const candidats = paysDuNiveau(pays, niveau).filter(p => !dejaVus.includes(p.code));
  const bonne = candidats[Math.floor(Math.random() * candidats.length)];
  const autres = melanger(pays.filter(p => p.code !== bonne.code)).slice(0, 3);
  const choix = melanger([...autres, bonne]);
  return { bonne, choix };
}