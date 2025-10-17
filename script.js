const btnVolverInicio = document.getElementById("btn-volver-inicio");

// Muestra u oculta el botón al hacer scroll
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    btnVolverInicio.style.display = "block";
  } else {
    btnVolverInicio.style.display = "none";
  }
});

// Al hacer clic, desplázate suavemente al inicio
btnVolverInicio.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Lógica para cargar las reflexiones diarias
document.addEventListener('DOMContentLoaded', (event) => {
  fetch(
      "https://script.google.com/macros/s/AKfycbwWq6UQpP7m-knmSQyqO8yL0g792C2zcPn2jGSJNYD23OqiacJldb-DAQtwtsjH7MvOBg/exec"
    )
    .then((response) => response.text())
    .then((data) => {
      var lines = data.split("\n");
      var reflexionContainer = document.getElementById("reflexion-container");
      reflexionContainer.innerHTML = "";
      if (lines.length > 0) {
        for (var i = 0; i < lines.length; i++) {
          var lineDiv = document.createElement("div");
          lineDiv.textContent = lines[i];
          if (i === 0) {
            lineDiv.className = "line-1";
          } else if (i === 1) {
            lineDiv.className = "line-2";
          } else if (i === 2) {
            lineDiv.className = "line-3";
          } else if (i === 3) {
            lineDiv.className = "line-4";
          } else if (i === 4) {
            lineDiv.className = "line-5";
          } else if (i === 5) {
            lineDiv.className = "line-6";
          } else if (i === 6) {
            lineDiv.className = "line-7";
          } else if (i === 7) {
            lineDiv.className = "line-8";
          } else {
            lineDiv.className = "line";
          }
          reflexionContainer.appendChild(lineDiv);
        }
      } else {
        reflexionContainer.textContent = data;
      }
    })
    .catch(error => {
      console.error('Error al cargar la reflexión:', error);
      document.getElementById("reflexion-container").innerHTML = "<p>No se pudo cargar la reflexión. Inténtelo de nuevo más tarde.</p>";
    });
});