export function createPlantCard(plant) {
  const plantCard = document.createElement("div");
  plantCard.className = "plant-card";
  plantCard.id = `plant-${plant.id}`;

  const plantName = document.createElement("h3");
  plantName.className = "plant-card__name";
  plantName.textContent = plant.name;

  const plantScientificName = document.createElement("p");
  plantScientificName.className = "plant-card__scientific";
  plantScientificName.textContent = plant.scientificName;

  const plantImage = document.createElement("img");
  plantImage.className = "plant-card__image";
  plantImage.src = plant.image;
  plantImage.alt = plant.name;

  const plantCategory = document.createElement("p");
  plantCategory.className = "plant-card__category";
  plantCategory.textContent = plant.category;

  const plantQuantity = document.createElement("p");
  plantQuantity.className = "plant-card__quantity";
  plantQuantity.textContent = plant.quantity;

  const plantPrice = document.createElement("p");
  plantPrice.textContent = `${plant.price} DH`;
  plantPrice.className = "plant-card__price";

  const plantExposition = document.createElement("p");
  plantExposition.className = "plant-card__exposition";
  plantExposition.textContent = plant.exposition;

  const plantWatering = document.createElement("p");
  plantWatering.textContent = plant.watering;
  plantWatering.className = "plant-card__watering";

  const editButton = document.createElement("button");
  editButton.textContent = "Modifier";
  editButton.type = "button";
  editButton.dataset.plantId = plant.id;

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.type = "button";
  deleteButton.dataset.deletePlantId = plant.id;

  plantCard.append(
    plantImage,
    plantName,
    plantScientificName,
    plantCategory,
    plantExposition,
    plantWatering,
    plantQuantity,
    plantPrice,
    editButton,
    deleteButton,
  );

  if (plant.quantity <= 5) {
    const plantBadge = document.createElement("span");
    plantBadge.className = "plant-card__badge";
    plantBadge.textContent = "Stock critique";
    plantCard.appendChild(plantBadge);
  }

  return plantCard;
}

export function renderPlants(plants) {
  const plantsGrid = document.getElementById("plants-grid");
  const emptyState = document.getElementById("empty-state");
  plantsGrid.replaceChildren();
  if (plants.length === 0) {
    emptyState.hidden = false;
  } else {
    emptyState.hidden = true;
    for (const plant of plants) {
      const plantCard = createPlantCard(plant);
      plantsGrid.appendChild(plantCard);
    }
  }
}
