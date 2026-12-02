// ============================================================
// LES DONNÉES : ne modifiez pas ce tableau
// ============================================================
const produits = [
  { id: 1, nom: "Clavier", categorie: "peripherique", prix: 45, stock: 12, promo: false, image: "images/clavier.svg" },
  { id: 2, nom: "Souris", categorie: "peripherique", prix: 20, stock: 0, promo: true, image: "images/souris.svg" },
  { id: 3, nom: "Écran 24 pouces", categorie: "ecran", prix: 150, stock: 5, promo: false, image: "images/ecran.svg" },
  { id: 4, nom: "Casque audio", categorie: "audio", prix: 60, stock: 8, promo: true, image: "images/casque.svg" },
  { id: 5, nom: "Webcam", categorie: "peripherique", prix: 35, stock: 0, promo: false, image: "images/webcam.svg" },
  { id: 6, nom: "Enceinte", categorie: "audio", prix: 40, stock: 15, promo: false, image: "images/enceinte.svg" }
];

// ============================================================
// L'AFFICHAGE : ne modifiez pas ce bloc
// Il construit la page à partir du tableau produits.
// ============================================================
const catalogue = document.getElementById("catalogue");
for (let i = 0; i < produits.length; i++) {
  const p = produits[i];
  catalogue.innerHTML += `
    <article class="produit" data-id="${p.id}">
      <img src="${p.image}" alt="${p.nom}">
      <h2 class="nom">${p.nom}</h2>
      <p>Prix : <span class="prix">${p.prix}</span> euros</p>
      <p class="stock">${p.stock > 0 ? "En stock" : "Rupture"}</p>
    </article>`;
}

// ============================================================
// VOTRE CODE : écrivez à partir d'ici
// ============================================================

// Question 1


// Question 2


// Question 3


// Question 4


// Question 5


// Question 6


// Question 7


// Question 8
