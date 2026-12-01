import { renderPlants } from "./ui/plantRenderer.js";
import { getPlantsData } from "./data/plantRepository.js";

const plants = await getPlantsData();
renderPlants(plants);
