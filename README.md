# 🚀 Tech Motivation Generator

Ein interaktives Web-Projekt, das zufällige Motivationssprüche für Entwickler anzeigt und die Hintergrundfarbe dynamisch ändert.

## 🎯 Über das Projekt
Dieses Projekt wurde entwickelt, um grundlegende Konzepte der Webentwicklung zu vertiefen. Es demonstriert die Interaktion zwischen **HTML**, **CSS** und **JavaScript**. Bei jedem Klick auf den Button wird nicht nur ein neuer Spruch geladen, sondern auch das Farbschema der gesamten Seite zufällig angepasst.

🔗 **Live Demo:** [Hier klicken] (Hier kannst du später den Link einfügen, wenn du GitHub Pages aktivierst)

## 🛠 Technologien
* **HTML5:** Struktur der Anwendung.
* **CSS3:** Styling, Flexbox für das Layout und `transition` für weiche Farbübergänge.
* **JavaScript (ES6+):** Logik für den Zufallsgenerator und DOM-Manipulation.

## ✨ Funktionen
* **Zufallsgenerator:** Wählt zufällig ein Zitat aus einem Array aus.
* **Dynamisches Design:** Ändert die Hintergrundfarbe (`background-color`) des `body` und die Textfarbe des Buttons bei jedem Klick.
* **DOM-Manipulation:** Gezielter Zugriff auf HTML-Elemente via `document.getElementById`.
* **Smooth Transitions:** Weiche Übergänge der Farben für eine bessere User Experience (UX).

## 💻 Code-Beispiel (Snippet)
Ein kleiner Einblick in die Logik:

```javascript
function changeQuote() {
    // Zufälligen Index berechnen
    const randomIndex = Math.floor(Math.random() * quotes.length);
    
    // Text und Farben aktualisieren
    quoteText.innerText = quotes[randomIndex];
    document.body.style.backgroundColor = colors[randomColorIndex];
}
