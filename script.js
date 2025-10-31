const questions = [
  { question: "¿Qué propiedad cambia el color del texto?", options: ["font-color", "color", "text-color", "fill"], answer: "color" },
  { question: "¿Qué propiedad define el color de fondo?", options: ["background-color", "color-background", "bg", "back-color"], answer: "background-color" },
  { question: "¿Qué propiedad controla el tamaño del texto?", options: ["font-size", "text-size", "font-weight", "size"], answer: "font-size" },
  { question: "¿Qué propiedad cambia el tipo de letra?", options: ["font-family", "font-style", "font-type", "text-font"], answer: "font-family" },
  { question: "¿Qué propiedad alinea el texto horizontalmente?", options: ["text-align", "align", "align-items", "justify-content"], answer: "text-align" },
  { question: "¿Qué propiedad da espacio interno a un elemento?", options: ["padding", "margin", "gap", "spacing"], answer: "padding" },
  { question: "¿Qué propiedad da espacio externo a un elemento?", options: ["margin", "padding", "gap", "offset"], answer: "margin" },
  { question: "¿Qué propiedad define el borde de un elemento?", options: ["border", "outline", "stroke", "edge"], answer: "border" },
  { question: "¿Qué propiedad controla la sombra de un elemento?", options: ["box-shadow", "shadow", "text-shadow", "outline"], answer: "box-shadow" },
  { question: "¿Qué propiedad controla la transparencia de un elemento?", options: ["opacity", "alpha", "visibility", "filter"], answer: "opacity" },
  { question: "¿Qué propiedad controla la visibilidad de un elemento?", options: ["display", "visibility", "opacity", "hidden"], answer: "visibility" },
  { question: "¿Qué valor de display muestra los elementos en línea?", options: ["block", "inline", "flex", "grid"], answer: "inline" },
  { question: "¿Qué valor de display organiza elementos en contenedor flexible?", options: ["block", "inline", "flex", "table"], answer: "flex" },
  { question: "¿Qué propiedad define el ancho de un elemento?", options: ["width", "max-width", "size", "length"], answer: "width" },
  { question: "¿Qué propiedad define la altura de un elemento?", options: ["height", "min-height", "size", "length"], answer: "height" },
  { question: "¿Qué propiedad define la posición de un elemento?", options: ["position", "display", "float", "align"], answer: "position" },
  { question: "¿Qué valor de position fija el elemento aunque se haga scroll?", options: ["absolute", "relative", "fixed", "sticky"], answer: "fixed" },
  { question: "¿Qué propiedad redondea las esquinas de un elemento?", options: ["border-radius", "corner", "round-edge", "radius"], answer: "border-radius" },
  { question: "¿Qué propiedad controla la distancia entre letras?", options: ["letter-spacing", "word-spacing", "text-indent", "line-height"], answer: "letter-spacing" },
  { question: "¿Qué propiedad controla la altura de las líneas de texto?", options: ["line-height", "height", "font-size", "spacing"], answer: "line-height" },
  { question: "¿Qué propiedad cambia el estilo de letra (cursiva, normal)?", options: ["font-style", "font-family", "text-transform", "font-weight"], answer: "font-style" },
  { question: "¿Qué propiedad pone el texto en mayúsculas, minúsculas o capitalizadas?", options: ["text-transform", "text-align", "font-variant", "font-style"], answer: "text-transform" },
  { question: "¿Qué propiedad controla el grosor del texto?", options: ["font-weight", "font-size", "bold", "text-thickness"], answer: "font-weight" },
  { question: "¿Qué propiedad controla el espaciado entre palabras?", options: ["word-spacing", "letter-spacing", "line-height", "text-indent"], answer: "word-spacing" },
  { question: "¿Qué propiedad establece una imagen de fondo?", options: ["background-image", "background", "img-src", "background-file"], answer: "background-image" },
  { question: "¿Qué propiedad define la forma de ajustar una imagen de fondo?", options: ["background-size", "background-repeat", "background-position", "background-clip"], answer: "background-size" },
  { question: "¿Qué propiedad controla si el fondo se repite?", options: ["background-repeat", "background-loop", "repeat-bg", "tile"], answer: "background-repeat" },
  { question: "¿Qué propiedad controla la alineación vertical del texto?", options: ["vertical-align", "text-align", "align-items", "justify-content"], answer: "vertical-align" },
  { question: "¿Qué propiedad establece el orden de apilamiento de los elementos?", options: ["z-index", "stack-order", "index", "order"], answer: "z-index" }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const progressEl = document.getElementById("progress");
const resultContainer = document.getElementById("result-container");
const scoreEl = document.getElementById("score");
const feedbackEl = document.getElementById("feedback");
const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = `${currentQuestion + 1}. ${q.question}`;
  optionsEl.innerHTML = "";

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.classList.add("option");
    btn.onclick = () => selectAnswer(btn, q.answer);
    optionsEl.appendChild(btn);
  });

  nextBtn.disabled = true;
  updateProgress();
}

function updateProgress() {
  const progressPercent = ((currentQuestion) / questions.length) * 100;
  progressEl.style.width = `${progressPercent}%`;
}

function selectAnswer(button, correctAnswer) {
  const options = document.querySelectorAll(".option");
  options.forEach(opt => {
    opt.disabled = true;
    if (opt.textContent === correctAnswer) {
      opt.classList.add("correct");
    }
  });

  if (button.textContent === correctAnswer) {
    score++;
  } else {
    button.classList.add("incorrect");
  }

  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz-container").classList.add("hidden");
  resultContainer.classList.remove("hidden");
  progressEl.style.width = "100%";
  scoreEl.textContent = `Tu puntaje: ${score} de ${questions.length}`;
  const percent = (score / questions.length) * 100;

  if (percent >= 90) feedbackEl.textContent = "🌟 ¡Excelente! Dominas CSS como un profesional.";
  else if (percent >= 70) feedbackEl.textContent = "👍 Buen trabajo, vas por muy buen camino.";
  else feedbackEl.textContent = "💪 Sigue practicando, mejorarás con más repaso.";
}

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  resultContainer.classList.add("hidden");
  document.getElementById("quiz-container").classList.remove("hidden");
  loadQuestion();
});

loadQuestion();
