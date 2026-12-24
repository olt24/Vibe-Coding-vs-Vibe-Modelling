/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';

export class SimulationServiceErrorCollector {
    static instance: SimulationServiceErrorCollector = null;

    observers: IUMLPList<SimulationServiceErrorObserver>;

    public static init() {
        SimulationServiceErrorCollector.instance = new SimulationServiceErrorCollector();
    }

    public static initMe(errorCollector: SimulationServiceErrorCollector) {
        SimulationServiceErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SimulationServiceErrorCollector {
        if (SimulationServiceErrorCollector.instance == null){
            SimulationServiceErrorCollector.init();
        }
        return SimulationServiceErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SimulationServiceErrorObserver) {
        await SimulationServiceErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SimulationServiceErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SimulationServiceErrorObserver): Promise<boolean> {
        return await SimulationServiceErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SimulationServiceErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SimulationServiceErrorObserver): Promise<boolean> {
        return await SimulationServiceErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SimulationServiceErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SimulationServiceErrorCollector["__class"] = "dtps.SimulationServiceErrorCollector";




import { SimulationServiceErrorObserver } from 'dtps/SimulationServiceErrorObserver';

