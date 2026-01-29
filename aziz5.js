const quoteText = document.getElementById("quote-text");
const btnGenerate = document.getElementById("btn-generate");
const quotes = [
  "Programmieren ist wie Zaubern, nur logischer.",
  "Jede Fehlermeldung ist eine Chance zu lernen.",
  "Ein guter Code ist wie ein Witz: Wenn man ihn erklären muss, ist er schlecht.",
  "Disziplin ist wichtiger als Motivation.",
  "Der Server läuft, das Leben ist gut!",
  "Ich teste nicht immer, aber wenn ich es tue, tue ich es in der Produktion. (Scherz!)",
];
const colors = [
  "#1abc9c",
  "#2ecc71",
  "#3498db",
  "#9b59db",
  "#34495e",
  "#e67e22",
  "#e74c3c",
  "#2c3e50",
];

// 3. ADIM: Fonksiyon (İş yapan makine)
function changeQuote() {
  // 0 ile Listenin uzunluğu arasında rastgele bir sayı üret
  // Math.random() 0 ile 1 arası sayı verir. Uzunlukla çarparız.
  // Math.floor() ise sayıyı aşağı yuvarlar (Tam sayı yapar).
  const randomQuoteIndex = Math.floor(Math.random() * quotes.length);
  quoteText.innerText = quotes[randomQuoteIndex];

  const randomColorIndex = Math.floor(Math.random() * colors.length);
  document.body.style.backgroundColor = colors[randomColorIndex];

  btnGenerate.style.background = "white";
  btnGenerate.style.color = colors[randomColorIndex];
}

// 4. ADIM: Olay Dinleyici (Event Listener)
// Butona 'click' (tıklama) olayı ekliyoruz. Tıklanınca fonksiyon çalışsın.
btnGenerate.addEventListener("click", changeQuote);
