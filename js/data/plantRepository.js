export async function getPlantsData(url = "./plants.json") {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`error: ${response.status} ${response.statusText}`);
    }
    const plantsData = await response.json();
    return plantsData.plants;
  } catch (error) {
    console.error("Failed to retrieve plant data:", error);
    throw error;
  }
}
