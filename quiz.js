// Mélange un tableau (sans modifier l'original)
function melanger(tableau) {
    const copie = [...tableau];
    for (let i = copie.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copie[i], copie[j]] = [copie[j], copie[i]];
    }
    return copie;
  }
  
  // Retourne le pays à trouver et 4 choix distincts dont un correct
  function genererQuestion(pays, dejaVus = []) {
    const candidats = pays.filter(p => !dejaVus.includes(p.code));
    const bonne = candidats[Math.floor(Math.random() * candidats.length)];
    const autres = melanger(pays.filter(p => p.code !== bonne.code)).slice(0, 3);
    const choix = melanger([...autres, bonne]);
    return { bonne, choix };
  }