const input = document.getElementById("myinput");
const btnAjouter = document.getElementById("myBtn1");
const btnChoisir = document.getElementById("myBtn2");
const list = document.getElementById("myList");

const modal = document.getElementById("modal");
const nomChoisiDiv = document.getElementById("nomChoisi");
const btnClose = document.getElementById("btnClose");

let noms = [];

// Ajouter un nom
btnAjouter.addEventListener("click", () => {
  const nom = input.value.trim();
  if (nom !== "" && !noms.includes(nom)) {
    noms.push(nom);

    const li = document.createElement("li");
    li.textContent = nom;
    list.appendChild(li);

    input.value = "";
  }
});

// Choisir un nom aléatoire
btnChoisir.addEventListener("click", () => {
  if (noms.length === 0) {
    alert("La liste est vide !");
    return;
  }

  const index = Math.floor(Math.random() * noms.length);
  const nomChoisi = noms[index];

  // Afficher dans la popup en deux lignes, nom centré
  document.getElementById("texteChoisi").textContent = "Le nom choisi est :";
  nomChoisiDiv.textContent = nomChoisi;

  modal.style.display = "block";
});

// Bouton “Close” dans la popup
btnClose.addEventListener("click", () => {
  const nomChoisi = nomChoisiDiv.textContent;

  // Retirer du tableau
  noms = noms.filter(n => n !== nomChoisi);

  // Retirer de la liste visible
  const liElements = list.getElementsByTagName("li");
  for (let li of liElements) {
    if (li.textContent === nomChoisi) {
      list.removeChild(li);
      break;
    }
  }

  modal.style.display = "none";
});