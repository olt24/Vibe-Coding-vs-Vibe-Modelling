/* (c) https://github.com/MontiCore/monticore */
import { Route } from "@angular/router";
import { routes as routesTOP } from "AppGemRoutingTOP";

export const routes: Route[] = [
  // DTPS opens on the monitoring overview (GEN-1)
  {
    path: "",
    pathMatch: "full",
    redirectTo: "gui/monitoring/MonitoringOverview"
  },
  ...routesTOP
]
