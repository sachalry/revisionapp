/* =========================================================
   Portail — liste de tous mes sites de révision par cours.
   Pour ajouter un cours : ajoute un objet dans COURSES ci-dessous
   (titre, matière, description, url de l'artefact, icône, couleur).
   ========================================================= */

const COURSES = [
  {
    title: "Mécanique du point",
    subject: "Physique — S1",
    description: "Cinématique (cartésien/polaire), dynamique, énergie, oscillateurs, ondes. Cours, formulaire, flashcards, quiz et exercices corrigés (TD1 à TD7).",
    url: "./meca/",
    icon: "⚛️",
    color: "#6fd4ff",
    stats: ["6 chapitres", "35 flashcards", "30 questions", "16 exercices"]
  },
  {
    title: "Maths",
    subject: "Maths - S1",
    description: "Logique, Ensembles, Dénombrement, Probabilités, Suites, Fonctions usuelles, Primitives & Intégrales",
    url: "./maths/",
    icon: "📐",
    color: "#7c9eff",
    stats: ["7"]
  },
  {
    title: "Trigo - Fiche technique",
    subject: "Maths",
    description: "Infos utiles sur les fonctions cosinus, sinus, tangeante et arctangeante",
    url: "./maths/trigo/",
    icon: "📐",
    color: "#7c9eff",
    stats: ["tres utile"]
  }
];

function render(){
  const grid = document.getElementById("grid");
  grid.innerHTML = COURSES.map(c => `
    <a class="course-card" style="--card-accent:${c.color}" href="${c.url}" target="_blank" rel="noopener">
      <div class="course-icon">${c.icon}</div>
      <div class="course-subject">${c.subject}</div>
      <h3>${c.title}</h3>
      <p class="course-desc">${c.description}</p>
      <div class="course-stats">${(c.stats||[]).map(s=>`<span>${s}</span>`).join("")}</div>
      <div class="course-open">Ouvrir la révision →</div>
    </a>
  `).join("");
  document.getElementById("count").textContent = COURSES.length + (COURSES.length>1 ? " cours disponibles" : " cours disponible");
}
render();
