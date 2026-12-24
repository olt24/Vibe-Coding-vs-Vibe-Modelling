
import { Route } from "@angular/router";
  import { SimulationComparison } from "gui/simulation/SimulationComparison";
  import { SimulationOverview } from "gui/simulation/SimulationOverview";


export const routes: Route[] = [
  {
    path: "",
    pathMatch: "full",
    redirectTo: "simulation/SimulationComparison"
  },
  {
    path: "simulation/SimulationComparison",
    component: SimulationComparison
  },
  {
    path: "simulation/SimulationOverview",
    component: SimulationOverview
  },
]
