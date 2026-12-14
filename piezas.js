/*
  PIEZAS DEL MOTOR — cómo editar este archivo a mano
  ==================================================
  Cada pieza es una línea { ... } dentro del arreglo PIEZAS, con estos campos:

    id          Identificador único, sin espacios ni acentos (ej. "bateria").
    nombre      Texto que se muestra en la etiqueta y en el panel.
    x, y        Centro de la zona, en % del ANCHO de motor.png.
                x va de 0 (borde izquierdo) a 100 (borde derecho).
                y va de 0 (borde superior) a 48 (borde inferior), porque la
                imagen recortada mide 1024 x 492 px (492 / 1024 = 48 %).
    radio       Radio del círculo clicable, también en % del ancho.
    tipo        Opcional. "medible" si se le toma una medida (voltaje, nivel,
                presión…) o "visual" si solo se inspecciona (fugas, estado,
                grietas). Se muestra como "Se mide" / "Inspección visual".
                Déjalo "" para no mostrar la etiqueta.
    queRevisar  Texto del panel "¿Qué puedo revisar?". Déjalo "" si aún no lo
                tienes (la página mostrará "Pendiente").

  Para pasar de píxeles de motor.png a %: divide por 1024 y multiplica por 100,
  tanto x como y como el radio      (ej. 512 px -> 50).

  Reglas:
    - Separa cada pieza con una coma; la última puede llevarla o no.
    - Usa comillas dobles "..." en los textos. Si un texto lleva comillas,
      escríbelas como \".
    - Si dos zonas se superponen, gana la de radio más pequeño.
    - Guarda el archivo y recarga index.html para ver los cambios.

  Atajo: abre index.html, pulsa la tecla E (Modo editar), crea/ajusta zonas
  con el ratón y usa "Copiar datos" para obtener este archivo completo,
  listo para pegar aquí encima.
*/
const PIEZAS = [
  { id: "deposito-refrigerante", nombre: "Depósito de expansión de refrigerante", x: 29.3, y: 17.58, radio: 2.93, tipo: "", queRevisar: "" },
  { id: "bateria", nombre: "Batería", x: 64.94, y: 17.58, radio: 3.71, tipo: "", queRevisar: "" },
  { id: "servofreno", nombre: "Servofreno", x: 62.5, y: 9.77, radio: 3.52, tipo: "", queRevisar: "" },
  { id: "deposito-liquido-frenos", nombre: "Depósito de líquido de frenos", x: 62.5, y: 9.96, radio: 1.56, tipo: "", queRevisar: "" },
  { id: "tapa-aceite", nombre: "Tapa de llenado de aceite", x: 41.7, y: 20.7, radio: 1.27, tipo: "", queRevisar: "" },
  { id: "tapa-valvulas", nombre: "Tapa de válvulas", x: 45.9, y: 19.04, radio: 4.39, tipo: "", queRevisar: "" },
  { id: "multiple-escape", nombre: "Múltiple de escape (protector térmico)", x: 45.41, y: 25.88, radio: 3.71, tipo: "", queRevisar: "" },
  { id: "torreta-izquierda", nombre: "Torreta de suspensión izquierda", x: 28.81, y: 10.25, radio: 2.15, tipo: "", queRevisar: "" },
  { id: "torreta-derecha", nombre: "Torreta de suspensión derecha", x: 70.8, y: 10.25, radio: 2.15, tipo: "", queRevisar: "" },
  { id: "faro-izquierdo", nombre: "Faro izquierdo", x: 30.27, y: 38.57, radio: 2.93, tipo: "", queRevisar: "" },
  { id: "faro-derecho", nombre: "Faro derecho", x: 69.53, y: 38.57, radio: 2.93, tipo: "", queRevisar: "" },
  { id: "parrilla", nombre: "Parrilla", x: 50, y: 40.04, radio: 4.39, tipo: "", queRevisar: "" },
];
