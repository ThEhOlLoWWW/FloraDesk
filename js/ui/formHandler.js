import { getInventory, setInventory } from "../state/inventoryState.js";
import { renderPlants } from "./plantRenderer.js";
import { renderDashboard } from "./dashboardRenderer.js";

export const plantGrid = document.getElementById("plants-grid");
export const plantForm = document.getElementById("plant-form");
export const inputPlantName = document.getElementById("plant-name");
export const errorPlantName = document.getElementById("name-error");
export const inputPlantCategory = document.getElementById("plant-category");
export const errorPlantCategory = document.getElementById("category-error");
export const inputPlantExposition = document.getElementById("plant-exposure");
export const errorPlantExposition = document.getElementById("exposure-error");
export const inputPlantQuantity = document.getElementById("plant-quantity");
export const errorPlantQuantity = document.getElementById("quantity-error");
export const inputPlantPrice = document.getElementById("plant-price");
export const errorPlantPrice = document.getElementById("price-error");
export const inputPlantImage = document.getElementById("plant-image");
export const errorPlantImage = document.getElementById("image-error");
export const inputPlantScientificName =
  document.getElementById("plant-scientific");

const nameRegex = /\S/;
const categoryRegex = /\S/;
const expositionRegex = /\S/;
const quantityRegex = /^\d+$/;
const priceRegex = /^\d+(\.\d+)?$/;
const imageRegex = /^https?:\/\/\S+$/i;

export function showFieldError(inputElement, errorElement, message) {
  errorElement.textContent = message;
  errorElement.classList.remove("hidden");
  inputElement.setAttribute("aria-invalid", "true");
}

export function clearFieldError(inputElement, errorElement) {
  errorElement.classList.add("hidden");
  errorElement.textContent = "";
  inputElement.setAttribute("aria-invalid", "false");
}

let editingPlantId = null;

plantForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(plantForm);

  const plantName = formData.get("name");
  const isNameValid = nameRegex.test(plantName);
  if (!isNameValid) {
    showFieldError(inputPlantName, errorPlantName, "Invalid Name");
    return;
  }

  const plantCategory = formData.get("category");
  const isCategoryValid = categoryRegex.test(plantCategory);
  if (!isCategoryValid) {
    showFieldError(inputPlantCategory, errorPlantCategory, "Invalid Category");
    return;
  }

  const plantExposition = formData.get("exposition");
  const isExpositionValid = expositionRegex.test(plantExposition);
  if (!isExpositionValid) {
    showFieldError(
      inputPlantExposition,
      errorPlantExposition,
      "Invalid Exposition",
    );
    return;
  }

  const plantQuantityValue = formData.get("quantity");
  const isQuantityValid = quantityRegex.test(plantQuantityValue);
  if (!isQuantityValid) {
    showFieldError(inputPlantQuantity, errorPlantQuantity, "Invalid Quantity");
    return;
  }
  const plantQuantity = Number(plantQuantityValue);

  const plantPriceValue = formData.get("price");
  const isPriceValid =
    priceRegex.test(plantPriceValue) && Number(plantPriceValue) > 0;
  if (!isPriceValid) {
    showFieldError(inputPlantPrice, errorPlantPrice, "Invalid Price");
    return;
  }
  const plantPrice = Number(plantPriceValue);

  const plantImage = formData.get("image");
  const isImageValid = plantImage === "" || imageRegex.test(plantImage);
  if (!isImageValid) {
    showFieldError(inputPlantImage, errorPlantImage, "Invalid Image URL");
    return;
  }

  const plantScientificName = formData.get("scientificName");

  const currentInventory = getInventory();
  if (editingPlantId === null) {
    const plantId = crypto.randomUUID();

    const newPlant = {
      id: plantId,
      name: plantName,
      scientificName: plantScientificName,
      category: plantCategory,
      exposition: plantExposition,
      watering: "Modéré",
      quantity: plantQuantity,
      price: plantPrice,
      image: plantImage,
    };

    currentInventory.push(newPlant);
  } else {
    const plantToEdit = currentInventory.find(
      (plant) => plant.id === editingPlantId,
    );

    if (!plantToEdit) return;

    Object.assign(plantToEdit, {
      name: plantName,
      scientificName: plantScientificName,
      category: plantCategory,
      exposition: plantExposition,
      price: plantPrice,
      quantity: plantQuantity,
      image: plantImage,
    });

    editingPlantId = null;
  }

  setInventory(currentInventory);
  renderDashboard(currentInventory);
  renderPlants(currentInventory);
  plantForm.reset();
});

inputPlantName.addEventListener("input", () => {
  const isNameValid = nameRegex.test(inputPlantName.value);
  if (!isNameValid) {
    showFieldError(inputPlantName, errorPlantName, "Invalid Name");
  } else {
    clearFieldError(inputPlantName, errorPlantName);
  }
});

inputPlantCategory.addEventListener("change", () => {
  const isCategoryValid = categoryRegex.test(inputPlantCategory.value);
  if (!isCategoryValid) {
    showFieldError(inputPlantCategory, errorPlantCategory, "Invalid Category");
  } else {
    clearFieldError(inputPlantCategory, errorPlantCategory);
  }
});

inputPlantExposition.addEventListener("change", () => {
  const isExpositionValid = expositionRegex.test(inputPlantExposition.value);
  if (!isExpositionValid) {
    showFieldError(
      inputPlantExposition,
      errorPlantExposition,
      "Invalid Exposition",
    );
  } else {
    clearFieldError(inputPlantExposition, errorPlantExposition);
  }
});

inputPlantQuantity.addEventListener("input", () => {
  const isQuantityValid = quantityRegex.test(inputPlantQuantity.value);
  if (!isQuantityValid) {
    showFieldError(inputPlantQuantity, errorPlantQuantity, "Invalid Quantity");
  } else {
    clearFieldError(inputPlantQuantity, errorPlantQuantity);
  }
});

inputPlantPrice.addEventListener("input", () => {
  const isPriceValid =
    priceRegex.test(inputPlantPrice.value) && Number(inputPlantPrice.value) > 0;
  if (!isPriceValid) {
    showFieldError(inputPlantPrice, errorPlantPrice, "Invalid Price");
  } else {
    clearFieldError(inputPlantPrice, errorPlantPrice);
  }
});

inputPlantImage.addEventListener("input", () => {
  const isImageValid =
    inputPlantImage.value === "" || imageRegex.test(inputPlantImage.value);
  if (!isImageValid) {
    showFieldError(inputPlantImage, errorPlantImage, "Invalid Image URL");
  } else {
    clearFieldError(inputPlantImage, errorPlantImage);
  }
});

plantGrid.addEventListener("click", (event) => {
  const editButton = event.target.closest("button[data-plant-id]");
  if (!editButton) return;
  const plantId = editButton.dataset.plantId;
  const plant = getInventory().find((item) => item.id === plantId);
  editingPlantId = plant ? plant.id : null;

  if (!plant) return;

  inputPlantName.value = plant.name;
  inputPlantScientificName.value = plant.scientificName;
  inputPlantCategory.value = plant.category;
  inputPlantExposition.value = plant.exposition;
  inputPlantQuantity.value = plant.quantity;
  inputPlantPrice.value = plant.price;
  inputPlantImage.value = plant.image;
});

plantGrid.addEventListener("click", (event) => {
  const deleteButton = event.target.closest("button[data-delete-plant-id]");
  if (!deleteButton) return;
  const plantId = deleteButton.dataset.deletePlantId;
  const plant = getInventory().find((item) => item.id === plantId);
  if (!plant) return;

  const userConfirmed = confirm("Delete this item permanently?");
  if (!userConfirmed) {
    return;
  }
  const updatedInventory = getInventory().filter(
    (plant) => plant.id !== plantId,
  );
  setInventory(updatedInventory);
  renderDashboard(updatedInventory);
  renderPlants(updatedInventory);
});
