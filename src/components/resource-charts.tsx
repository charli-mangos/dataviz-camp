import { ResourceCostChart } from "@/components/resource-cost-chart";
import { ResourceKindChart } from "@/components/resource-kind-chart";
import { getResourceKindLabels, getResources } from "@/lib/campus";
import { resourceCostData, resourceKindData } from "@/lib/chart-data";

/**
 * Los dos gráficos de la biblioteca (Diseño 5.3.4 y 5.3.5): por tipo y por
 * coste.
 *
 * Cuentan la biblioteca entera, no la lista filtrada: son el retrato del
 * material del campus y así no cambian de forma al tocar un filtro
 * (Diseño 5.1.2). La entradilla de cada uno lo dice.
 *
 * Una columna hasta 1024 px y dos a partir de ahí, con el SVG topado a 480 px:
 * así el texto del gráfico no se infla en escritorio ni se encoge en tablet.
 */
export function ResourceCharts() {
  const resources = getResources();

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <ResourceKindChart
        data={resourceKindData(resources)}
        labels={getResourceKindLabels()}
        total={resources.length}
      />

      <ResourceCostChart
        data={resourceCostData(resources)}
        total={resources.length}
      />
    </div>
  );
}
