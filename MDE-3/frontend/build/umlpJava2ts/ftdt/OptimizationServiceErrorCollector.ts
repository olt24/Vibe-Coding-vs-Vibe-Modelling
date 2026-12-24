/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class OptimizationServiceErrorCollector {
    static instance: OptimizationServiceErrorCollector = null;

    observers: IUMLPList<OptimizationServiceErrorObserver>;

    public static init() {
        OptimizationServiceErrorCollector.instance = new OptimizationServiceErrorCollector();
    }

    public static initMe(errorCollector: OptimizationServiceErrorCollector) {
        OptimizationServiceErrorCollector.instance = errorCollector;
    }

    public static getInstance(): OptimizationServiceErrorCollector {
        if (OptimizationServiceErrorCollector.instance == null){
            OptimizationServiceErrorCollector.init();
        }
        return OptimizationServiceErrorCollector.instance;
    }

    public static async addErrorObserver(observer: OptimizationServiceErrorObserver) {
        await OptimizationServiceErrorCollector.getInstance()._addErrorObserver(observer);
    }

    async _addErrorObserver(observer: OptimizationServiceErrorObserver) {
        await this.observers.add(observer);
    }

    public async containsErrorObserver(observer: OptimizationServiceErrorObserver): Promise<boolean> {
        return await OptimizationServiceErrorCollector.getInstance()._containsErrorObserver(observer);
    }

    async _containsErrorObserver(observer: OptimizationServiceErrorObserver): Promise<boolean> {
        return await this.observers.contains(observer);
    }

    public static async removeErrorObserver(observer: OptimizationServiceErrorObserver): Promise<boolean> {
        return await OptimizationServiceErrorCollector.getInstance()._removeErrorObserver(observer);
    }

    async _removeErrorObserver(observer: OptimizationServiceErrorObserver): Promise<boolean> {
        return await this.observers.removeElement(observer);
    }

    public static reportLastRequestIdInvalid(o: OptimizationService) {
        OptimizationServiceErrorCollector.getInstance()._reportLastRequestIdInvalid(o);
    }

    _reportLastRequestIdInvalid(o: OptimizationService) {
        const msg: string = this._buildLastRequestIdInvalidMsg(o);
        Log.warn(msg);
        this.observers.forEach(((msg) => {
            return (obs) => obs.notifyLastRequestIdInvalid(o, msg)
        })(msg));
    }

    _buildLastRequestIdInvalidMsg(o: OptimizationService): string {
        return "LastRequestId attribute of OptimizationService with gemId " + o.getGemId() + " is invalid!";
    }

    constructor() {
        this.observers = <any>(new UMLPArrayList());
    }
}
OptimizationServiceErrorCollector["__class"] = "ftdt.OptimizationServiceErrorCollector";




import { OptimizationService } from 'ftdt/OptimizationService';


import { OptimizationServiceErrorObserver } from 'ftdt/OptimizationServiceErrorObserver';

