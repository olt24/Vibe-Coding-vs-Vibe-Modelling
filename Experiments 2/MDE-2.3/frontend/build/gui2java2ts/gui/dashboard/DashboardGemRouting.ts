
import { Route } from "@angular/router";
  import { Dashboard } from "gui/dashboard/Dashboard";


export const routes: Route[] = [
  {
    path: "",
    pathMatch: "full",
    redirectTo: "dashboard/Dashboard"
  },
  {
    path: "dashboard/Dashboard",
    component: Dashboard
  },
]
