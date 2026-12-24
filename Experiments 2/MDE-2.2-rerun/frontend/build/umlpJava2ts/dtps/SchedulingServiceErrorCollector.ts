/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';

export class SchedulingServiceErrorCollector {
    static instance: SchedulingServiceErrorCollector = null;

    observers: IUMLPList<SchedulingServiceErrorObserver>;

    public static init() {
        SchedulingServiceErrorCollector.instance = new SchedulingServiceErrorCollector();
    }

    public static initMe(errorCollector: SchedulingServiceErrorCollector) {
        SchedulingServiceErrorCollector.instance = errorCollector;
    }

    public static getInstance(): SchedulingServiceErrorCollector {
        if (SchedulingServiceErrorCollector.instance == null){
            SchedulingServiceErrorCollector.init();
        }
        return SchedulingServiceErrorCollector.instance;
    }

    public static async addErrorObserver(observer: SchedulingServiceErrorObserver) {
        await SchedulingServiceErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: SchedulingServiceErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: SchedulingServiceErrorObserver): Promise<boolean> {
        return await SchedulingServiceErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: SchedulingServiceErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: SchedulingServiceErrorObserver): Promise<boolean> {
        return await SchedulingServiceErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: SchedulingServiceErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
SchedulingServiceErrorCollector["__class"] = "dtps.SchedulingServiceErrorCollector";




import { SchedulingServiceErrorObserver } from 'dtps/SchedulingServiceErrorObserver';

