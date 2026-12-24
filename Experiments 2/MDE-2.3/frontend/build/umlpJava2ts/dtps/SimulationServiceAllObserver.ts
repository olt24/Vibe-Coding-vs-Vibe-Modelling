/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimulationServiceAllObserver implements SimulationServiceObserver {
    /* Default method injected from dtps.SimulationServiceObserver */
    notifyBuild(simulationService: SimulationService) {
    }
    /* Default method injected from dtps.SimulationServiceObserver */
    maybeNotifyBuild(simulationService: SimulationService, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(simulationService);
        }
    }
    /*private*/ consumer: (p1: void) => void;

    public constructor(consumer: (p1: void) => void) {
        if (this.consumer === undefined) { this.consumer = null; }
        this.consumer = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(consumer));
    }

    /**
     * 
     * @return {NotificationScope}
     */
    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }
}
SimulationServiceAllObserver["__class"] = "dtps.SimulationServiceAllObserver";
SimulationServiceAllObserver["__interfaces"] = ["dtps.SimulationServiceObserver"];





import { SimulationService } from 'dtps/SimulationService';


import { SimulationServiceObserver } from 'dtps/SimulationServiceObserver';

