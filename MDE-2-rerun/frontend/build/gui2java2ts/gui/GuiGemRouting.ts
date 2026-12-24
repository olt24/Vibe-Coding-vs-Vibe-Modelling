
import { Route } from "@angular/router";
  import { Monitoring } from "gui/Monitoring";
  import { PackageTracking } from "gui/PackageTracking";
  import { RunCompare } from "gui/RunCompare";
  import { RunList } from "gui/RunList";
  import { RunView } from "gui/RunView";
  import { Simulation } from "gui/Simulation";


export const routes: Route[] = [
  {
    path: "",
    pathMatch: "full",
    redirectTo: "Monitoring"
  },
  {
    path: "Monitoring",
    component: Monitoring
  },
  {
    path: "PackageTracking",
    component: PackageTracking
  },
  {
    path: "RunCompare",
    component: RunCompare
  },
  {
    path: "RunList",
    component: RunList
  },
  {
    path: "RunView/:gui_RunView_run_RoutingId",
    component: RunView
  },
  {
    path: "Simulation",
    component: Simulation
  },
]
