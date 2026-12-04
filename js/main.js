import { renderPlants } from "./ui/plantRenderer.js";
import { getPlantsData } from "./data/plantRepository.js";
import { plantForm } from "./ui/formHandler.js";
import { setInventory } from "./state/inventoryState.js";
import { renderDashboard } from "./ui/dashboardRenderer.js";
import { renderFilteredInventory } from "./features/filters.js";
import { getWeatherByCity } from "./api/weatherApi.js";
import "./ui/weatherRenderer.js";

const plants = await getPlantsData();
window.plants = plants;
setInventory(plants);
renderDashboard(plants);
renderPlants(plants);
