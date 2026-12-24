/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { UMLPArrayList } from '@umlp/commonj2ts';
import { IUMLPList } from '@umlp/commonj2ts';

/**
 * What a run is executed with.
 * 
 * @param {number} speed                 plant time divided by this is real time, at least 1
 * @param {boolean} fullRun               all six slots one after another; otherwise the slots work in parallel
 * @param {IUMLPList} slots                 the slots of the run, kept in line order
 * @param {number} errorChance           probability of an error per transition, 0 to 1
 * @param {number} nonRecoverableChance  probability that an error is non-recoverable, 0 to 1
 * @param {number} maxRetriesPerPackage  recoverable errors a workpiece may have without failing the slot
 * @param {number} errorRecoveryTimeMs   plant time of a recovery
 * @param {number} redPackagesCount      red workpieces
 * @param {number} bluePackagesCount     blue workpieces
 * @param {BatchOrder} packageOrder          order of the workpieces
 * @param {number} seed                  all random draws of the run derive from it
 * @param {boolean} verboseLog            also log each workpiece started and each state entered
 * @class
 */
export class RunParameters {
    /*private*/ __speed: number;

    /*private*/ __fullRun: boolean;

    /*private*/ __slots: IUMLPList<SlotType>;

    /*private*/ __errorChance: number;

    /*private*/ __nonRecoverableChance: number;

    /*private*/ __maxRetriesPerPackage: number;

    /*private*/ __errorRecoveryTimeMs: number;

    /*private*/ __redPackagesCount: number;

    /*private*/ __bluePackagesCount: number;

    /*private*/ __packageOrder: BatchOrder;

    /*private*/ __seed: number;

    /*private*/ __verboseLog: boolean;

    public async constructor(speed: number, fullRun: boolean, slots: IUMLPList<SlotType>, errorChance: number, nonRecoverableChance: number, maxRetriesPerPackage: number, errorRecoveryTimeMs: number, redPackagesCount: number, bluePackagesCount: number, packageOrder: BatchOrder, seed: number, verboseLog: boolean) {
        if (this.__speed === undefined) { this.__speed = 0; }
        if (this.__fullRun === undefined) { this.__fullRun = false; }
        if (this.__slots === undefined) { this.__slots = null; }
        if (this.__errorChance === undefined) { this.__errorChance = 0; }
        if (this.__nonRecoverableChance === undefined) { this.__nonRecoverableChance = 0; }
        if (this.__maxRetriesPerPackage === undefined) { this.__maxRetriesPerPackage = 0; }
        if (this.__errorRecoveryTimeMs === undefined) { this.__errorRecoveryTimeMs = 0; }
        if (this.__redPackagesCount === undefined) { this.__redPackagesCount = 0; }
        if (this.__bluePackagesCount === undefined) { this.__bluePackagesCount = 0; }
        if (this.__packageOrder === undefined) { this.__packageOrder = null; }
        if (this.__seed === undefined) { this.__seed = 0; }
        if (this.__verboseLog === undefined) { this.__verboseLog = false; }
        const selected: IUMLPList<SlotType> = <any>(new UMLPArrayList());
        {
            let array = /* Enum.values */function() { let result: SlotType[] = []; for(let val in SlotType) { if (!isNaN(<any>val)) { result.push(parseInt(val,10)); } } return result; }();
            for(let index = 0; index < array.length; index++) {
                let type = array[index];
                {
                    if (await slots.contains(type)){
                        await selected.add(type);
                    }
                }
            }
        }
        slots = /* unmodifiableList */new UMLPArrayList(selected);
        if (speed < 1){
            throw Object.defineProperty(new Error("The speed modifier must be at least 1"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        if (slots.isEmpty()){
            throw Object.defineProperty(new Error("A run needs at least one slot"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        if (fullRun && !await slots.equals(RunParameters.allSlots())){
            throw Object.defineProperty(new Error("A full run has all slots"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
    }

    public static allSlots(): IUMLPList<SlotType> {
        return /* asList */new UMLPArrayList([/* Enum.values */function() { let result: SlotType[] = []; for(let val in SlotType) { if (!isNaN(<any>val)) { result.push(parseInt(val,10)); } } return result; }()]);
    }
}
RunParameters["__class"] = "dtps.simulation.RunParameters";




import { BatchOrder } from 'dtps/simulation/BatchOrder';


import { SlotType } from 'dtps/simulation/SlotType';

