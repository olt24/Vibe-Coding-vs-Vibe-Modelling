/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GemListUtil } from '@umlp/commonj2ts';

import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

export class AppRouter {
    public static navigateToGuiMonitoring(router:Router){
        router.navigate(["gui/Monitoring"]);
    }

    public static navigateToGuiPackageTracking(router:Router){
        router.navigate(["gui/PackageTracking"]);
    }

    public static navigateToGuiRunCompare(router:Router){
        router.navigate(["gui/RunCompare"]);
    }

    public static navigateToGuiRunList(router:Router){
        router.navigate(["gui/RunList"]);
    }

    public static navigateToGuiRunView(val_0: number, router:Router){
        router.navigate(["gui/RunView/" + val_0]);
    }

    public static navigateToGuiSimulation(router:Router){
        router.navigate(["gui/Simulation"]);
    }

    public static navigateToGuiSimulationFromSuggestion(val_0: number, router:Router){
        router.navigate(["gui/SimulationFromSuggestion/" + val_0]);
    }
}
AppRouter["__class"] = "app.AppRouter";



