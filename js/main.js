import { renderPlants } from "./ui/plantRenderer.js";
import { getPlantsData } from "./data/plantRepository.js";
import { plantForm } from "./ui/formHandler.js";
import { setInventory } from "./state/inventoryState.js";

const plants = await getPlantsData();
setInventory(plants);
renderPlants(plants);
