// js/ui/plantRenderer.js

const CRITICAL_STOCK_LIMIT = 5;

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">' +
      '<rect width="400" height="300" fill="#133126"/>' +
      '<text x="200" y="150" font-size="72" text-anchor="middle" dominant-baseline="middle">🌱</text>' +
      "</svg>",
  );

function createPlantCard(plant) {
  const card = document.createElement("article");
  card.id = `plant-${plant.id}`;
  card.className = "plant-card panel";

  const image = document.createElement("img");
  image.alt = `Photo de ${plant.name}`;
  image.loading = "lazy";

  if (typeof plant.image === "string" && plant.image.trim() !== "") {
    image.src = plant.image;
    image.addEventListener(
      "error",
      () => {
        image.src = FALLBACK_IMAGE;
      },
      { once: true },
    );
  } else {
    image.src = FALLBACK_IMAGE;
  }

  const name = document.createElement("h3");
  name.className = "plant-card__name";
  name.textContent = plant.name;

  const scientificName = document.createElement("p");
  scientificName.className = "plant-card__scientific kpi__label";

  const scientificText = document.createElement("em");
  scientificText.textContent = plant.scientificName;
  scientificName.append(scientificText);

  const category = document.createElement("p");
  category.textContent = `Catégorie : ${plant.category}`;

  const exposition = document.createElement("p");
  exposition.textContent = `Exposition : ${plant.exposition}`;

  const quantity = document.createElement("p");
  quantity.textContent = `Quantité : ${plant.quantity}`;

  const price = document.createElement("p");
  price.textContent = `Prix : ${Number(plant.price).toFixed(2)} DH`;

  card.append(image);

  if (plant.quantity <= CRITICAL_STOCK_LIMIT) {
    const badge = document.createElement("span");
    badge.className = "plant-card__badge";
    badge.textContent = "Stock critique";
    card.append(badge);
  }

  card.append(name, scientificName, category, exposition, quantity, price);

  return card;
}

export function renderPlants(plants) {
  const grid = document.getElementById("plants-grid");

  if (!grid) {
    console.error("renderPlants: element #plants-grid not found.");
    return;
  }

  if (!Array.isArray(plants)) {
    console.error("renderPlants: expected an array of plants.");
    return;
  }

  grid.replaceChildren();

  const fragment = document.createDocumentFragment();

  for (const plant of plants) {
    fragment.append(createPlantCard(plant));
  }

  grid.append(fragment);
}
