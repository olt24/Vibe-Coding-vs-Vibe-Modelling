
import { Route } from "@angular/router";

export const routes: Route[] = [
  {
    path: "",
    pathMatch: "full",
    redirectTo: "gui"
  },
  {
    path: "gui",
    loadChildren: () => import("./gui/dashboard/DashboardGemRouting").then(m => m.routes)
  },
  {
    path: "gui",
    loadChildren: () => import("./gui/scheduling/SchedulingGemRouting").then(m => m.routes)
  },
  {
    path: "gui",
    loadChildren: () => import("./gui/monitoring/MonitoringGemRouting").then(m => m.routes)
  },
  {
    path: "gui",
    loadChildren: () => import("./gui/simulation/SimulationGemRouting").then(m => m.routes)
  },
];