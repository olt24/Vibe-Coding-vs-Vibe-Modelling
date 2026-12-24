
import { Route } from "@angular/router";
  import { MachineFlow } from "gui/monitoring/MachineFlow";
  import { MonitoringOverview } from "gui/monitoring/MonitoringOverview";


export const routes: Route[] = [
  {
    path: "",
    pathMatch: "full",
    redirectTo: "monitoring/MachineFlow"
  },
  {
    path: "monitoring/MachineFlow",
    component: MachineFlow
  },
  {
    path: "monitoring/MonitoringOverview",
    component: MonitoringOverview
  },
]
