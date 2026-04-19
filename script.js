function analizar() {
  let edad = document.getElementById("edad").value;
  let peso = document.getElementById("peso").value;
  let altura = document.getElementById("altura").value;
  let actividad = document.getElementById("actividad").value;
  let alimentacion = document.getElementById("alimentacion").value.toLowerCase();

  let resultado = document.getElementById("resultado");

  if (!edad || !peso || !altura || !actividad) {
    resultado.innerText = "Completa todos los campos";
    return;
  }

  // 🔹 Calcular IMC
  let alturaM = altura / 100;
  let imc = peso / (alturaM * alturaM);

  let estado = "";

  if (imc < 18.5) estado = "Bajo peso";
  else if (imc < 25) estado = "Peso normal";
  else if (imc < 30) estado = "Sobrepeso";
  else estado = "Obesidad";

  // 🔹 Análisis simple de alimentación
  let recomendacion = "";

  if (alimentacion.includes("comida chatarra") || alimentacion.includes("dulces")) {
    recomendacion += "Reduce comida chatarra y azúcar. ";
  }

  if (!alimentacion.includes("verdura")) {
    recomendacion += "Incluye más verduras. ";
  }

  if (!alimentacion.includes("proteina")) {
    recomendacion += "Agrega proteínas (pollo, huevo, pescado). ";
  }

  // 🔹 Actividad
  if (actividad === "sedentario") {
    recomendacion += "Realiza más actividad física. ";
  }

  if (recomendacion === "") {
    recomendacion = "Tu alimentación parece bastante equilibrada 👍";
  }

  resultado.innerText =
    "IMC: " + imc.toFixed(2) + " (" + estado + ") \n" +
    "Recomendación: " + recomendacion;
}