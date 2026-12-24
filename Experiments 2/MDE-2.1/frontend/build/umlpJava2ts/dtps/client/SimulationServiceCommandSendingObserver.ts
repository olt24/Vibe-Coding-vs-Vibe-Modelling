/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimulationServiceCommandSendingObserver implements SimulationServiceObserver {
    /* Default method injected from dtps.SimulationServiceObserver */
    notifyBuild(simulationService: SimulationService) {
    }
    /* Default method injected from dtps.SimulationServiceObserver */
    maybeNotifyBuild(simulationService: SimulationService, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(simulationService);
        }
    }
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    constructor() {
    }
}
SimulationServiceCommandSendingObserver["__class"] = "dtps.client.SimulationServiceCommandSendingObserver";
SimulationServiceCommandSendingObserver["__interfaces"] = ["dtps.SimulationServiceObserver"];





import { SimulationService } from 'dtps/SimulationService';


import { SimulationServiceObserver } from 'dtps/SimulationServiceObserver';

