import { getInventory } from "../state/inventoryState.js";
import { renderPlants } from "../ui/plantRenderer.js";

const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("filter-category");
const sortSelect = document.getElementById("sort");

export function renderFilteredInventory() {
  let displayedPlants = [...getInventory()];
  const searchTerm = searchInput.value.toLowerCase().trim();
  if (searchTerm !== "") {
    displayedPlants = displayedPlants.filter(
      (plant) =>
        plant.name.toLowerCase().includes(searchTerm) ||
        plant.scientificName.toLowerCase().includes(searchTerm),
    );
  }

  const selectedCategory = categoryFilter.value;
  if (selectedCategory !== "") {
    displayedPlants = displayedPlants.filter(
      (plant) => selectedCategory === plant.category,
    );
  }

  const sortOption = sortSelect.value;
  switch (sortOption) {
    case "name-asc":
      displayedPlants.sort((a, b) => a.name.localeCompare(b.name));
      break;

    case "name-desc":
      displayedPlants.sort((a, b) => b.name.localeCompare(a.name));
      break;

    case "price-asc":
      displayedPlants.sort((a, b) => a.price - b.price);
      break;

    case "price-desc":
      displayedPlants.sort((a, b) => b.price - a.price);
      break;

    case "qty-asc":
      displayedPlants.sort((a, b) => a.quantity - b.quantity);
      break;

    case "qty-desc":
      displayedPlants.sort((a, b) => b.quantity - a.quantity);
      break;

    default:
      break;
  }
  renderPlants(displayedPlants);
}
searchInput.addEventListener("input", renderFilteredInventory);
categoryFilter.addEventListener("change", renderFilteredInventory);
sortSelect.addEventListener("change", renderFilteredInventory);
