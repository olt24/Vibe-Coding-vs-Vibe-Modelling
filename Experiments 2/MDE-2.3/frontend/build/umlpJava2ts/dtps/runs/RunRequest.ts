/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { UMLPArrayList } from '@umlp/commonj2ts';
import { IUMLPList } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { SlotType_$WRAPPER } from '../simulation/SlotType';

/**
 * The parameters of a new run as the user states them (SRS Table 3.3): chances in percent and the recovery
 * time in seconds.
 * 
 * @param {string} machineKeys  comma-separated slot keys of a partial run; ignored for a full run
 * @param {string} packageOrder the name of a {@link BatchOrder}
 * @param {number} randomSeed   0 for a new random seed
 * @param {string} simulationName
 * @param {number} simulationSpeed
 * @param {boolean} allMachines
 * @param {number} errorChancePercent
 * @param {number} nonRecoverableErrorChancePercent
 * @param {number} maxRetriesPerPackage
 * @param {number} errorRecoveryTimeSec
 * @param {number} redPackagesCount
 * @param {number} bluePackagesCount
 * @param {boolean} verboseLog
 * @class
 */
export class RunRequest {
    /*private*/ __simulationName: string;

    /*private*/ __simulationSpeed: number;

    /*private*/ __allMachines: boolean;

    /*private*/ __machineKeys: string;

    /*private*/ __errorChancePercent: number;

    /*private*/ __nonRecoverableErrorChancePercent: number;

    /*private*/ __maxRetriesPerPackage: number;

    /*private*/ __errorRecoveryTimeSec: number;

    /*private*/ __redPackagesCount: number;

    /*private*/ __bluePackagesCount: number;

    /*private*/ __packageOrder: string;

    /*private*/ __randomSeed: number;

    /*private*/ __verboseLog: boolean;

    static MILLIS_PER_SECOND: number = 1000;

    /**
     * Why no run can be created from these parameters, if so. Any speed from 1 is accepted, also one outside
     * the presets of the form (interpretation I-23).
     * @return {Optional}
     */
    public async problem(): Promise<(string | null)> {
        if (this.__simulationName == null || (this.__simulationName.trim().length === 0)){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("The name is blank");
        }
        if (this.__simulationSpeed < 1){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("The speed modifier is below 1");
        }
        if (RunRequest.isNoPercentage(this.__errorChancePercent)){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("The error chance is not within 0 to 100 %");
        }
        if (RunRequest.isNoPercentage(this.__nonRecoverableErrorChancePercent)){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("The non-recoverable share is not within 0 to 100 %");
        }
        if (this.__maxRetriesPerPackage < 0 || this.__errorRecoveryTimeSec < 0){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("Retries and recovery time must not be negative");
        }
        if (this.__redPackagesCount < 0 || this.__bluePackagesCount < 0){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("Workpiece counts must not be negative");
        }
        if (this.__redPackagesCount > DtpsConstants.MAX_WORKPIECES_PER_COLOUR || this.__bluePackagesCount > DtpsConstants.MAX_WORKPIECES_PER_COLOUR){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("More than " + DtpsConstants.MAX_WORKPIECES_PER_COLOUR + " workpieces of a colour");
        }
        if (this.__redPackagesCount === 0 && this.__bluePackagesCount === 0){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("There is no workpiece");
        }
        if ((this.order() == null)){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("Unknown package order \'" + this.__packageOrder + "\'");
        }
        if (this.__randomSeed < 0){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("The seed is negative");
        }
        if (!this.__allMachines){
            for await(let key of (await await this.keys())) {
                                {
                    if ((SlotType_$WRAPPER.ofSlotKey(key) == null)){
                        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("Unknown machine \'" + key + "\'");
                    }
                }
            }
            if ((await this.keys()).isEmpty()){
                return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })("A partial run has no machine");
            }
        }
        return null;
    }

    /**
     * The slots of the run in line order.
     * @return {IUMLPList}
     */
    public async slots(): Promise<IUMLPList<SlotType>> {
        if (this.__allMachines){
            return RunParameters.allSlots();
        }
        const keys: IUMLPList<string> = await this.keys();
        const slots: IUMLPList<SlotType> = <any>(new UMLPArrayList());
        {
            let array = /* Enum.values */function() { let result: SlotType[] = []; for(let val in SlotType) { if (!isNaN(<any>val)) { result.push(parseInt(val,10)); } } return result; }();
            for(let index = 0; index < array.length; index++) {
                let type = array[index];
                {
                    if (await keys.contains(SlotType["_$wrappers"][type].slotKey())){
                        await slots.add(type);
                    }
                }
            }
        }
        return slots;
    }

    /**
     * The machine keys as a run stores them (interpretation I-22).
     * @return {string}
     */
    public async storedMachineKeys(): Promise<string> {
        if (this.__allMachines){
            return "";
        }
        const keys: IUMLPList<string> = <any>(new UMLPArrayList());
        for await(let type of (await await this.slots())) {
                        {
                await keys.add(SlotType["_$wrappers"][type].slotKey());
            }
        }
        return StringHelper.join(",", keys);
    }

    public errorChance(): number {
        return this.__errorChancePercent / 100.0;
    }

    public nonRecoverableChance(): number {
        return this.__nonRecoverableErrorChancePercent / 100.0;
    }

    public errorRecoveryTimeMs(): number {
        return this.__errorRecoveryTimeSec * RunRequest.MILLIS_PER_SECOND;
    }

    /**
     * What the engine executes. Only for a request without {@link #problem()}.
     * @param {number} seed
     * @return {RunParameters}
     */
    public async parameters(seed: number): Promise<RunParameters> {
        return (() => { let __o : any = new RunParameters(this.__simulationSpeed, this.__allMachines, await this.slots(), this.errorChance(), this.nonRecoverableChance(), this.__maxRetriesPerPackage, this.errorRecoveryTimeMs(), this.__redPackagesCount, this.__bluePackagesCount, /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })(this.order()), seed, this.__verboseLog); __o.__delegate = new RunParameters(this.__simulationSpeed, this.__allMachines, await this.slots(), this.errorChance(), this.nonRecoverableChance(), this.__maxRetriesPerPackage, this.errorRecoveryTimeMs(), this.__redPackagesCount, this.__bluePackagesCount, /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })(this.order()), seed, this.__verboseLog); return __o; })();
    }

    /*private*/ order(): (BatchOrder | null) {
        {
            let array = /* Enum.values */function() { let result: BatchOrder[] = []; for(let val in BatchOrder) { if (!isNaN(<any>val)) { result.push(parseInt(val,10)); } } return result; }();
            for(let index = 0; index < array.length; index++) {
                let order = array[index];
                {
                    if (/* Enum.name */BatchOrder[order] === this.__packageOrder){
                        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(order);
                    }
                }
            }
        }
        return null;
    }

    /*private*/ async keys(): Promise<IUMLPList<string>> {
        const keys: IUMLPList<string> = <any>(new UMLPArrayList());
        if (this.__machineKeys != null){
            {
                let array = StringHelper.split(this.__machineKeys, ",");
                for(let index = 0; index < array.length; index++) {
                    let part = array[index];
                    {
                        if (!(part.trim().length === 0)){
                            await keys.add(part.trim());
                        }
                    }
                }
            }
        }
        return keys;
    }

    /*private*/ static isNoPercentage(value: number): boolean {
        return value < 0 || value > 100;
    }

    constructor() {
        if (this.__simulationName === undefined) { this.__simulationName = null; }
        if (this.__simulationSpeed === undefined) { this.__simulationSpeed = 0; }
        if (this.__allMachines === undefined) { this.__allMachines = false; }
        if (this.__machineKeys === undefined) { this.__machineKeys = null; }
        if (this.__errorChancePercent === undefined) { this.__errorChancePercent = 0; }
        if (this.__nonRecoverableErrorChancePercent === undefined) { this.__nonRecoverableErrorChancePercent = 0; }
        if (this.__maxRetriesPerPackage === undefined) { this.__maxRetriesPerPackage = 0; }
        if (this.__errorRecoveryTimeSec === undefined) { this.__errorRecoveryTimeSec = 0; }
        if (this.__redPackagesCount === undefined) { this.__redPackagesCount = 0; }
        if (this.__bluePackagesCount === undefined) { this.__bluePackagesCount = 0; }
        if (this.__packageOrder === undefined) { this.__packageOrder = null; }
        if (this.__randomSeed === undefined) { this.__randomSeed = 0; }
        if (this.__verboseLog === undefined) { this.__verboseLog = false; }
    }
}
RunRequest["__class"] = "dtps.runs.RunRequest";




import { SlotType } from 'dtps/simulation/SlotType';


import { RunParameters } from 'dtps/simulation/RunParameters';


import { BatchOrder } from 'dtps/simulation/BatchOrder';


import { DtpsConstants } from 'dtps/DtpsConstants';

