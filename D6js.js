console.log(document)

/* ESERCIZIO 1
         Scrivi una funzione per cambiare il titolo della pagina in qualcos'altro
      */
const changeTitle = () => {
  const title = document.querySelector("h1")
  title.textContent = "Nuovo titolo della pagina"
}
changeTitle()
/* ESERCIZIO 2
         Scrivi una funzione per aggiungere al titolo della pagina una classe "myHeading"
      */
const addClassHeading = () => {
  const title = document.querySelector("h1")
  title.classList.add("myHeading")
}
addClassHeading()
/* ESERCIZIO 3
         Scrivi una funzione che cambi il testo dei p figli di un div
        */

const changePcontent = () => {
  const textP = document.querySelector("div p")
  textP.textContent = "The new text P"
}
changePcontent()

/* ESERCIZIO 4
         Scrivi una funzione che cambi la proprietà href di ogni link (tranne quello nel footer) con il valore https://www.google.com
        */

const changeUrls = function () {
  const links = document.querySelectorAll("a:not(footer a)")
  links.forEach((link) => {
    link.href = "https://www.google.com"
  })
}
changeUrls()

/* ESERCIZIO 5
         Scrivi una funzione che aggiunga un nuovo elemento lista alla seconda lista non ordinata
      */

const addToTheSecond = function () {
  const secondList = document.getElementById("secondList")
  const newLi = document.createElement("li")
  newLi.textContent = "4th"
  secondList.appendChild(newLi)
}
addToTheSecond()

/* ESERCIZIO 6
         Scrivi una funzione che aggiunga un paragrafo al primo div
      */

const addParagraph = function () {
  const firstDiv = document.querySelector("body > div")
  const newParagraph = document.createElement("p")
  newParagraph.textContent = "Questo è un nuovo paragrafo"
  firstDiv.appendChild(newParagraph)
}

addParagraph()
/* ESERCIZIO 7
         Scrivi una funzione che faccia scomparire la prima lista non ordinata
      */

const hideFirstUl = () => {
  const listHidden = document.getElementById("firstList")
  listHidden.style.display = "none"
}
hideFirstUl()
/* ESERCIZIO 8
         Scrivi una funzione che renda verde il background di ogni lista non ordinata
        */

const paintItGreen = () => {
  const changeColorList = document.querySelectorAll("ul")
  changeColorList.forEach((ul) => {
    ul.style.backgroundColor = "green"
  })
}
paintItGreen()
/* ESERCIZIO 9
         Scrivi una funzione che rimuova l'ultima lettera dall'h1 ogni volta che l'utente lo clicca
        */

const makeItClickable = () => {
  const title = document.querySelector("h1")
  title.addEventListener("click", function () {
    title.textContent = title.textContent.slice(0, -1)
  })
}
makeItClickable()

/* ESERCIZIO 10
         Crea una funzione che, al click sul footer, riveli l'URL del link interno come contenuto di un alert()
        */

const revealFooterLink = () => {
  const footer = document.querySelector("footer")
  const footerLink = footer.querySelector("a")

  footer.addEventListener("click", function () {
    alert(footerLink.href)
  })
}
revealFooterLink()

/* ESERCIZIO 11
         Crea una funzione che crei una tabella nell'elemento con id "tableArea".
         La tabella avrà 5 elementi e questa struttura: immagine, nome prodotto, quantità, prezzo
      */

const generateTable = function () {
  const tableArea = document.getElementById("tableArea")

  const table = document.createElement("table")
  table.border = "1"

  const headerRow = document.createElement("tr")
  headerRow.innerHTML = `
    <th>Immagine</th>
    <th>Nome prodotto</th>
    <th>Quantità</th>
    <th>Prezzo</th>
  `
  table.appendChild(headerRow)

  for (let i = 1; i <= 5; i++) {
    const row = document.createElement("tr")
    row.innerHTML = `
      <td><img src="https://via.placeholder.com/50" alt="prodotto ${i}"></td>
      <td>Prodotto ${i}</td>
      <td>${i * 2}</td>
      <td>€${i * 10}</td>
    `
    table.appendChild(row)
  }

  tableArea.innerHTML = ""
  tableArea.appendChild(table)
}
generateTable()

/* ESERCIZIO 12
         Crea una funzione che aggiunga una riga alla tabella precedentemente creata e fornisca i dati necessari come parametri
      */

const addRow = function (imgSrc, productName, quantity, price) {
  const table = document.querySelector("#tableArea table")
  if (!table) return

  const row = document.createElement("tr")
  row.innerHTML = `
    <td><img src="${imgSrc}" alt="${productName}" width="50"></td>
    <td>${productName}</td>
    <td>${quantity}</td>
    <td>${price}</td>
  `
  table.appendChild(row)
}

addRow()

/* ESERCIZIO 14
        Crea una funzione che nasconda le immagini della tabella quando eseguita
      */

const hideAllImages = function () {
  const images = document.querySelectorAll("#tableArea img")
  images.forEach((img) => {
    img.style.display = "none"
  })
}
hideAllImages()

/* EXTRA ESERCIZIO 15
        Crea una funzione che cambi il colore del h2 con id "changeMyColor" con un colore random ad ogni click ricevuto
      */

const changeColorWithRandom = function () {
  const h2 = document.getElementById("changeMyColor")

  h2.addEventListener("click", function () {
    const randomColor =
      "#" +
      Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0")
    h2.style.color = randomColor
  })
}
changeColorWithRandom()
