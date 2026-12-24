
import { Route } from "@angular/router";
  import { SchedulingOverview } from "gui/scheduling/SchedulingOverview";
  import { TimePlanning } from "gui/scheduling/TimePlanning";


export const routes: Route[] = [
  {
    path: "",
    pathMatch: "full",
    redirectTo: "scheduling/SchedulingOverview"
  },
  {
    path: "scheduling/SchedulingOverview",
    component: SchedulingOverview
  },
  {
    path: "scheduling/TimePlanning",
    component: TimePlanning
  },
]
