/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { UMLPArrayList } from '@umlp/commonj2ts';
import { IUMLPList } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { TimeUnit } from 'java/util/concurrent/TimeUnit';

/**
 * Brings the progress of one run into its domain objects. The thread of the run only fills a picture in
 * memory and so never waits for domain writes; {@link #publish(long)} copies that picture on the domain
 * writer (PLAN.md "Publishing run progress").
 * @class
 */
export class RunPublisher implements SimulationObserver {
    /**
     * Pause between two writes of the action log of a running slot; PER-5 allows 5 s.
     */
    static LOG_PAUSE_NANOS: number; public static LOG_PAUSE_NANOS_$LI$(): number { if (RunPublisher.LOG_PAUSE_NANOS == null) { RunPublisher.LOG_PAUSE_NANOS = TimeUnit["_$wrappers"][TimeUnit.SECONDS].toNanos(1); }  return RunPublisher.LOG_PAUSE_NANOS; }

    /*private*/ simulation: Simulation;

    /*private*/ slots: IUMLPList<RunPublisher.Slot>;

    /*private*/ publishSoon: (p1: RunPublisher) => void;

    /*private*/ __engine: SimulationEngine;

    /*private*/ end: RunResult;

    /*private*/ __complete: boolean;

    async constructor(simulation: Simulation, slotTypes: IUMLPList<SlotType>, publishSoon: (p1: RunPublisher) => void) {
        if (this.simulation === undefined) { this.simulation = null; }
        this.slots = <any>(new UMLPArrayList());
        if (this.publishSoon === undefined) { this.publishSoon = null; }
        if (this.__engine === undefined) { this.__engine = null; }
        if (this.end === undefined) { this.end = null; }
        if (this.__complete === undefined) { this.__complete = false; }
        this.simulation = simulation;
        this.publishSoon = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(publishSoon));
        for(let i: number = 0; i < slotTypes.size(); i++) {{
            await this.slots.add(new RunPublisher.Slot(await slotTypes.get(i), await simulation.getSlots(i)));
        };}
    }

    attach(engine: SimulationEngine) {
        this.__engine = engine;
    }

    engine(): SimulationEngine {
        return this.__engine;
    }

    /**
     * Whether the final picture of the ended run has been written.
     * @return {boolean}
     */
    complete(): boolean {
        return this.__complete;
    }

    /**
     * 
     * @param {SlotType} type
     * @param {SlotResult} result
     */
    public async slotStarted(type: SlotType, result: SlotResult) {
        {
            const slot: RunPublisher.Slot = await this.slot(type);
            slot.running = true;
            slot.result = result;
            slot.logUrgent = true;
        };
        (target => (typeof target === 'function') ? target(this) : (<any>target).accept(this))(this.publishSoon);
    }

    /**
     * 
     * @param {SlotType} type
     * @param {ProcessState} state
     * @param {SlotInternals} internals
     */
    public async stateEntered(type: SlotType, state: ProcessState, internals: SlotInternals) {
        const slot: RunPublisher.Slot = await this.slot(type);
        slot.state = state;
        slot.internals = internals;
    }

    /**
     * 
     * @param {SlotType} type
     * @param {string} line
     * @param {ActionLog} log
     */
    public async logged(type: SlotType, line: string, log: ActionLog) {
        const slot: RunPublisher.Slot = await this.slot(type);
        slot.log = log;
        slot.logLines++;
    }

    /**
     * 
     * @param {SlotType} type
     * @param {SlotResult} result
     */
    public async resultChanged(type: SlotType, result: SlotResult) {
        await this.slot(type).result = result;
    }

    /**
     * 
     * @param {SlotType} type
     * @param {SlotResult} result
     */
    public async slotEnded(type: SlotType, result: SlotResult) {
        {
            const slot: RunPublisher.Slot = await this.slot(type);
            slot.running = false;
            slot.result = result;
            slot.logUrgent = true;
        };
        (target => (typeof target === 'function') ? target(this) : (<any>target).accept(this))(this.publishSoon);
    }

    /**
     * 
     * @param {RunResult} result
     */
    public runEnded(result: RunResult) {
        {
            this.end = result;
        };
        (target => (typeof target === 'function') ? target(this) : (<any>target).accept(this))(this.publishSoon);
    }

    /**
     * Writes what differs from the domain objects: the slots first and the state of the run last, so that
     * whoever sees an ended run sees its final slots. Runs on the domain writer.
     * 
     * @param {number} nowNanos the time of this write, as of {@link System#nanoTime()}
     */
    async publish(nowNanos: number) {
        if (this.__complete){
            return;
        }
        const copies: IUMLPList<RunPublisher.Copy> = <any>(new UMLPArrayList());
        let ended: RunResult;
        {
            ended = this.end;
            for await(let slot of (await this.slots)) {
                                {
                    const logDue: boolean = slot.logLines > slot.logLinesWritten && (slot.logUrgent || ended != null || nowNanos - slot.logWrittenNanos >= RunPublisher.LOG_PAUSE_NANOS_$LI$());
                    let text: string = null;
                    if (logDue){
                        text = slot.log.text();
                        slot.logWrittenNanos = nowNanos;
                    }
                    slot.logUrgent = false;
                    await copies.add((() => { let __o : any = new RunPublisher.Copy(slot, slot.state, slot.running, slot.internals, slot.result, text, slot.logLines); __o.__delegate = new RunPublisher.Copy(slot, slot.state, slot.running, slot.internals, slot.result, text, slot.logLines); return __o; })());
                }
            }
        };
        copies.forEach((copy) => { return RunPublisher.write(copy) });
        if (ended != null){
            await this.writeTotals(ended);
            if (!(this.simulation.getFailureReason() === ended.failureReason())){
                await this.simulation.setFailureReason$java_lang_String(ended.failureReason());
            }
            await this.simulation.setState$dtps_SimulationState(ended.status() === RunStatus.FINISHED ? SimulationState.FINISHED : SimulationState.FAILED);
            this.__complete = true;
        } else {
            const now: RunResult = this.__engine.result();
            if (now.status() === RunStatus.RUNNING){
                await this.writeTotals(now);
            }
        }
    }

    static async write(copy: RunPublisher.Copy) {
        const target: SimMachine = copy.slot().target;
        if (copy.result() != null){
            if (!await target.getResultGem().isPresent()){
                await target.setResult$dtps_SimMachineResult((await RunObjects.createResult(SlotType["_$wrappers"][copy.slot().type].machineName(), copy.result())));
            } else {
                await RunObjects.writeResult((await target.getResult()), copy.result());
            }
        }
        if (copy.internals() != null){
            await RunObjects.writeInternals(target, copy.internals());
        }
        if (copy.log() != null){
            await RunObjects.writeLog(target, copy.log());
            copy.slot().logLinesWritten = copy.logLines();
        }
        await RunObjects.writeState(target, copy.state(), copy.running());
    }

    async writeTotals(result: RunResult) {
        if (this.simulation.getTotalConsumption() !== result.totalConsumption()){
            await this.simulation.setTotalConsumption$java_lang_Long(result.totalConsumption());
        }
        if (this.simulation.getAvgConsumption() !== result.avgConsumption()){
            await this.simulation.setAvgConsumption$java_lang_Long(result.avgConsumption());
        }
        if (this.simulation.getCountMachines() !== result.countMachines()){
            await this.simulation.setCountMachines$java_lang_Integer(result.countMachines());
        }
        if (this.simulation.getDuration() !== result.durationSec()){
            await this.simulation.setDuration$java_lang_Long(result.durationSec());
        }
    }

    async slot(type: SlotType): Promise<RunPublisher.Slot> {
        for await(let slot of (await this.slots)) {
                        {
                if (slot.type === type){
                    return slot;
                }
            }
        }
        throw Object.defineProperty(new Error("The run has no slot " + SlotType["_$wrappers"][type].slotKey()), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
    }
}
RunPublisher["__class"] = "dtps.runs.RunPublisher";
RunPublisher["__interfaces"] = ["dtps.simulation.SimulationObserver"];



export namespace RunPublisher {

    /**
     * What is known about one slot.
     * @class
     */
    export class Slot {
        type: SlotType;

        target: SimMachine;

        state: ProcessState;

        running: boolean;

        internals: SlotInternals;

        result: SlotResult;

        log: ActionLog;

        logLines: number;

        logLinesWritten: number;

        logUrgent: boolean;

        logWrittenNanos: number;

        constructor(type: SlotType, target: SimMachine) {
            if (this.type === undefined) { this.type = null; }
            if (this.target === undefined) { this.target = null; }
            this.state = ProcessState.INIT;
            if (this.running === undefined) { this.running = false; }
            if (this.internals === undefined) { this.internals = null; }
            if (this.result === undefined) { this.result = null; }
            if (this.log === undefined) { this.log = null; }
            if (this.logLines === undefined) { this.logLines = 0; }
            if (this.logLinesWritten === undefined) { this.logLinesWritten = 0; }
            if (this.logUrgent === undefined) { this.logUrgent = false; }
            this.logWrittenNanos = /* nanoTime */(Date.now() * 1000000) - RunPublisher.LOG_PAUSE_NANOS_$LI$();
            this.type = type;
            this.target = target;
        }
    }
    Slot["__class"] = "dtps.runs.RunPublisher.Slot";


    /**
     * A copy of the picture of one slot, taken for one write.
     * @class
     */
    export class Copy {
        public __parent: any;
        __slot: RunPublisher.Slot;

        __state: ProcessState;

        __running: boolean;

        __internals: SlotInternals;

        __result: SlotResult;

        __log: string;

        __logLines: number;

        constructor(__parent: any) {
            this.__parent = __parent;
            if (this.__slot === undefined) { this.__slot = null; }
            if (this.__state === undefined) { this.__state = null; }
            if (this.__running === undefined) { this.__running = false; }
            if (this.__internals === undefined) { this.__internals = null; }
            if (this.__result === undefined) { this.__result = null; }
            if (this.__log === undefined) { this.__log = null; }
            if (this.__logLines === undefined) { this.__logLines = 0; }
        }
    }
    Copy["__class"] = "dtps.runs.RunPublisher.Copy";

}




import { RunObjects } from 'dtps/runs/RunObjects';


import { SlotType } from 'dtps/simulation/SlotType';


import { SlotResult } from 'dtps/simulation/SlotResult';


import { SlotInternals } from 'dtps/simulation/SlotInternals';


import { SimulationObserver } from 'dtps/simulation/SimulationObserver';


import { SimulationEngine } from 'dtps/simulation/SimulationEngine';


import { RunStatus } from 'dtps/simulation/RunStatus';


import { RunResult } from 'dtps/simulation/RunResult';


import { ProcessState } from 'dtps/simulation/ProcessState';


import { ActionLog } from 'dtps/simulation/ActionLog';


import { SimulationState } from 'dtps/SimulationState';


import { Simulation } from 'dtps/Simulation';


import { SimMachine } from 'dtps/SimMachine';

