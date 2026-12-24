/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GemListUtil } from '@umlp/commonj2ts';

import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

export class AppRouter {
    public static navigateToGuiDashboardDashboard(router:Router){
        router.navigate(["gui/dashboard/Dashboard"]);
    }

    public static navigateToGuiMonitoringMachineFlow(router:Router){
        router.navigate(["gui/monitoring/MachineFlow"]);
    }

    public static navigateToGuiMonitoringMonitoringOverview(router:Router){
        router.navigate(["gui/monitoring/MonitoringOverview"]);
    }

    public static navigateToGuiSchedulingSchedulingOverview(router:Router){
        router.navigate(["gui/scheduling/SchedulingOverview"]);
    }

    public static navigateToGuiSchedulingTimePlanning(router:Router){
        router.navigate(["gui/scheduling/TimePlanning"]);
    }

    public static navigateToGuiSimulationSimulationComparison(router:Router){
        router.navigate(["gui/simulation/SimulationComparison"]);
    }

    public static navigateToGuiSimulationSimulationOverview(router:Router){
        router.navigate(["gui/simulation/SimulationOverview"]);
    }
}
AppRouter["__class"] = "app.AppRouter";



