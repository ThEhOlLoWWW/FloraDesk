export function renderDashboard(plants) {
  const kpiRefs = document.getElementById("kpi-refs");
  const kpiQuantity = document.getElementById("kpi-qty");
  const kpiValue = document.getElementById("kpi-value");
  const kpiCritical = document.getElementById("kpi-critical");

  const totalRefs = plants.length;
  const totalQuantity = plants.reduce((acc, plant) => acc + plant.quantity, 0);
  const totalValue = plants.reduce(
    (acc, plant) => acc + plant.quantity * plant.price,
    0,
  );
  const criticalPlants = plants.filter((plant) => plant.quantity <= 5);

  kpiRefs.textContent = totalRefs;
  kpiQuantity.textContent = totalQuantity;
  kpiValue.textContent = totalValue;
  kpiCritical.textContent = criticalPlants.length;
}
