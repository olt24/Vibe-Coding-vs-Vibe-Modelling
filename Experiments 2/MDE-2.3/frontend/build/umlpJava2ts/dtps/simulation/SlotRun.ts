/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { Random } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Workpiece.Colour } from 'dtps/simulation/Workpiece/Colour';

/**
 * One slot of a run working through its batch (MOD-4 to MOD-6). It knows only plant time and always waits
 * for exactly one event, the end of a transition or of a recovery, which is due at {@link #dueMs()}. Used
 * by the thread of the run only.
 * @class
 */
export class SlotRun {
    static STOP_LINE: string = "Stopped by user";

    static RECOVERABLE: IUMLPList<string>; public static RECOVERABLE_$LI$(): IUMLPList<string> { if (SlotRun.RECOVERABLE == null) { SlotRun.RECOVERABLE = List.of<any>("Recalibration needed", "Overheated"); }  return SlotRun.RECOVERABLE; }

    static NON_RECOVERABLE: IUMLPList<string>; public static NON_RECOVERABLE_$LI$(): IUMLPList<string> { if (SlotRun.NON_RECOVERABLE == null) { SlotRun.NON_RECOVERABLE = List.of<any>("Component broke down, maintenance required", "Not enough power"); }  return SlotRun.NON_RECOVERABLE; }

    static RED_MULTI_PROCESSING_MS: number = 500;

    static BLUE_HIGH_BAY_MS: number = 400;

    /*private*/ __type: SlotType;

    /*private*/ parameters: RunParameters;

    /*private*/ batch: IUMLPList<Workpiece>;

    /*private*/ random: Random;

    /*private*/ log: ActionLog;

    /*private*/ observer: SimulationObserver;

    /*private*/ internals: SlotInternals;

    /*private*/ state: ProcessState;

    /*private*/ __running: boolean;

    /*private*/ stopped: boolean;

    /*private*/ __failureReason: string;

    /*private*/ __dueMs: number;

    /*private*/ workpiece: number;

    /*private*/ step: number;

    /*private*/ workpieceErrors: number;

    /*private*/ toolSwapped: boolean;

    /*private*/ surchargeLogged: boolean;

    /*private*/ recovering: boolean;

    /*private*/ roll: SlotRun.Roll;

    /*private*/ processed: number;

    /*private*/ errors: number;

    /*private*/ executed: number;

    /*private*/ downtimeMs: number;

    /*private*/ simulatedMs: number;

    async constructor(type: SlotType, parameters: RunParameters, observer: SimulationObserver, clock: Clock) {
        if (this.__type === undefined) { this.__type = null; }
        if (this.parameters === undefined) { this.parameters = null; }
        if (this.batch === undefined) { this.batch = null; }
        if (this.random === undefined) { this.random = null; }
        if (this.log === undefined) { this.log = null; }
        if (this.observer === undefined) { this.observer = null; }
        this.internals = new SlotInternals();
        this.state = ProcessState.INIT;
        if (this.__running === undefined) { this.__running = false; }
        if (this.stopped === undefined) { this.stopped = false; }
        if (this.__failureReason === undefined) { this.__failureReason = null; }
        if (this.__dueMs === undefined) { this.__dueMs = 0; }
        if (this.workpiece === undefined) { this.workpiece = 0; }
        if (this.step === undefined) { this.step = 0; }
        if (this.workpieceErrors === undefined) { this.workpieceErrors = 0; }
        if (this.toolSwapped === undefined) { this.toolSwapped = false; }
        if (this.surchargeLogged === undefined) { this.surchargeLogged = false; }
        if (this.recovering === undefined) { this.recovering = false; }
        if (this.roll === undefined) { this.roll = null; }
        if (this.processed === undefined) { this.processed = 0; }
        if (this.errors === undefined) { this.errors = 0; }
        if (this.executed === undefined) { this.executed = 0; }
        if (this.downtimeMs === undefined) { this.downtimeMs = 0; }
        if (this.simulatedMs === undefined) { this.simulatedMs = 0; }
        this.__type = type;
        this.parameters = parameters;
        this.observer = observer;
        this.log = new ActionLog(clock);
        this.batch = await Workpiece.batch(parameters.redPackagesCount(), parameters.bluePackagesCount(), parameters.packageOrder(), parameters.seed());
        this.random = new Random(parameters.seed() ^ (-7046029254386353131 * (/* Enum.ordinal */SlotType[SlotType[type]] + 1)));
    }

    type(): SlotType {
        return this.__type;
    }

    running(): boolean {
        return this.__running;
    }

    /**
     * Empty unless the slot has failed permanently.
     * @return {string}
     */
    failureReason(): string {
        return this.__failureReason == null ? "" : this.__failureReason;
    }

    /**
     * The plant time since the start of the run at which the next event happens.
     * @return {number}
     */
    dueMs(): number {
        return this.__dueMs;
    }

    async begin(plantMs: number) {
        this.__running = true;
        this.__dueMs = plantMs;
        if (this.batch.isEmpty()){
            await this.finish();
        } else {
            await this.beginWorkpiece();
            await this.beginTransition();
        }
    }

    /**
     * The event due at {@link #dueMs()} happens.
     */
    async fire() {
        if (this.recovering){
            await this.endRecovery();
        } else {
            await this.endTransition();
        }
    }

    /**
     * Ends the slot because the run is stopped (MOD-7); what is under way does not count.
     * @param {boolean} logStop
     */
    async stop(logStop: boolean) {
        this.stopped = true;
        this.__running = false;
        await this.enter(ProcessState.ERROR);
        await this.write("Slot ended: " + this.processedText());
        if (logStop){
            await this.write(SlotRun.STOP_LINE);
        }
    }

    result(realMs: number): SlotResult {
        const millisPerWh: number = DtpsConstants.IDLE_MILLIS_PER_WH;
        const consumption: number = (n => n<0?Math.ceil(n):Math.floor(n))((this.executed * DtpsConstants.ENERGY_PER_TRANSITION * millisPerWh + this.downtimeMs + (n => n<0?Math.ceil(n):Math.floor(n))(millisPerWh / 2)) / millisPerWh);
        const throughput: number = this.processed === 0 ? 0 : this.processed / ((this.simulatedMs + this.downtimeMs) / 3600000.0);
        const durationSec: number = this.__running || this.stopped ? 0 : Math.max(1, (n => n<0?Math.ceil(n):Math.floor(n))(realMs / 1000));
        return (() => { let __o : any = new SlotResult(this.processed, this.errors, this.downtimeMs, this.simulatedMs, realMs, durationSec, consumption, throughput); __o.__delegate = new SlotResult(this.processed, this.errors, this.downtimeMs, this.simulatedMs, realMs, durationSec, consumption, throughput); return __o; })();
    }

    async beginWorkpiece() {
        this.step = 0;
        this.workpieceErrors = 0;
        this.toolSwapped = false;
        this.surchargeLogged = false;
        if (this.parameters.verboseLog()){
            await this.write("Started " + await this.workpieceText());
        }
    }

    /**
     * Draws the outcome of the next transition. This happens when it begins, because only a successful one
     * takes the extra time (interpretation I-1); nothing counts before it ends.
     * @private
     */
    async beginTransition() {
        const transition: Transition = await SlotType["_$wrappers"][this.__type].transitions().get(this.step);
        let error: string = null;
        let recoverable: boolean = false;
        if (this.random.nextDouble() < this.parameters.errorChance()){
            recoverable = !(this.random.nextDouble() < this.parameters.nonRecoverableChance());
            error = await (recoverable ? SlotRun.RECOVERABLE_$LI$() : SlotRun.NON_RECOVERABLE_$LI$()).get(this.random.nextInt(2));
        }
        const extra: number = error == null ? await this.extraMs() : 0;
        this.roll = (() => { let __o : any = new SlotRun.Roll(transition.durationMs() + extra, extra, error, recoverable); __o.__delegate = new SlotRun.Roll(transition.durationMs() + extra, extra, error, recoverable); return __o; })();
        this.__dueMs += this.roll.durationMs();
    }

    async extraMs(): Promise<number> {
        const colour: Workpiece.Colour = (await this.batch.get(this.workpiece)).colour();
        if (this.__type === SlotType.SORTING_LINE){
            const colourChange: boolean = this.workpiece === 0 || (await this.batch.get(this.workpiece - 1)).colour() !== colour;
            return this.step === 0 && colourChange && !this.toolSwapped ? DtpsConstants.TOOL_SWAP_MS : 0;
        }
        if (this.__type === SlotType.MULTI_PROCESSING && colour === Workpiece.Colour.RED){
            return SlotRun.RED_MULTI_PROCESSING_MS;
        }
        if (this.__type === SlotType.HIGH_BAY && colour === Workpiece.Colour.BLUE){
            return SlotRun.BLUE_HIGH_BAY_MS;
        }
        return 0;
    }

    async endTransition() {
        this.executed++;
        this.simulatedMs += this.roll.durationMs();
        if (this.roll.error() != null){
            await this.error();
            return;
        }
        const transition: Transition = await SlotType["_$wrappers"][this.__type].transitions().get(this.step);
        (target => (typeof target === 'function') ? target(this.internals) : (<any>target).accept(this.internals))(transition.effect());
        await this.logExtraTime();
        await this.enter(transition.state());
        this.step++;
        if (this.step === SlotType["_$wrappers"][this.__type].transitions().size()){
            this.processed++;
            this.workpiece++;
            if (this.workpiece === this.batch.size()){
                await this.finish();
                return;
            }
            await this.beginWorkpiece();
        }
        await this.beginTransition();
    }

    async logExtraTime() {
        if (this.roll.extraMs() === 0){
            return;
        }
        if (this.__type === SlotType.SORTING_LINE){
            this.toolSwapped = true;
            await this.write("Tool swap for " + await this.workpieceText() + " (+" + this.roll.extraMs() + " ms)");
        } else if (!this.surchargeLogged){
            this.surchargeLogged = true;
            await this.write("Colour surcharge for " + await this.workpieceText() + " (+" + this.roll.extraMs() + " ms per transition)");
        }
    }

    async error() {
        await this.enter(ProcessState.ERROR);
        if (!this.roll.recoverable()){
            await this.fail(this.roll.error());
            return;
        }
        this.errors++;
        this.workpieceErrors++;
        await this.write("Error on " + await this.workpieceText() + ": " + this.roll.error());
        this.recovering = true;
        this.__dueMs += this.parameters.errorRecoveryTimeMs();
    }

    async endRecovery() {
        this.recovering = false;
        this.downtimeMs += this.parameters.errorRecoveryTimeMs();
        if (this.workpieceErrors > this.parameters.maxRetriesPerPackage()){
            await this.fail(this.roll.error());
            return;
        }
        await this.write("Retrying " + await this.workpieceText() + ", retry " + this.workpieceErrors + " of " + this.parameters.maxRetriesPerPackage());
        this.step = 0;
        await this.beginTransition();
    }

    async fail(message: string) {
        this.__running = false;
        this.__failureReason = SlotType["_$wrappers"][this.__type].machineName() + ": " + message;
        await this.write("Fatal error: " + message);
        await this.write("Slot failed: " + this.processedText());
    }

    async finish() {
        this.__running = false;
        await this.write("Slot finished: " + this.processedText());
    }

    async enter(entered: ProcessState) {
        this.state = entered;
        await this.observer.stateEntered(this.__type, this.state, this.internals.copy());
        if (this.parameters.verboseLog()){
            await this.write("State " + this.state);
        }
    }

    async workpieceText(): Promise<string> {
        const current: Workpiece = await this.batch.get(this.workpiece);
        return "workpiece " + current.number() + " (" + /* toLowerCase *//* Enum.name */Workpiece.Colour[current.colour()].toLowerCase() + ")";
    }

    processedText(): string {
        return this.processed + " of " + this.batch.size() + " workpieces processed";
    }

    async write(message: string) {
        await this.observer.logged(this.__type, this.log.add(message), this.log);
    }
}
SlotRun["__class"] = "dtps.simulation.SlotRun";


export namespace SlotRun {

    /**
     * What was drawn for the transition under way. A successful one has no message.
     * @class
     */
    export class Roll {
        public __parent: any;
        __durationMs: number;

        __extraMs: number;

        __error: string;

        __recoverable: boolean;

        constructor(__parent: any) {
            this.__parent = __parent;
            if (this.__durationMs === undefined) { this.__durationMs = 0; }
            if (this.__extraMs === undefined) { this.__extraMs = 0; }
            if (this.__error === undefined) { this.__error = null; }
            if (this.__recoverable === undefined) { this.__recoverable = false; }
        }
    }
    Roll["__class"] = "dtps.simulation.SlotRun.Roll";

}




import { Transition } from 'dtps/simulation/Transition';


import { SlotResult } from 'dtps/simulation/SlotResult';


import { ProcessState } from 'dtps/simulation/ProcessState';


import { SlotInternals } from 'dtps/simulation/SlotInternals';


import { SimulationObserver } from 'dtps/simulation/SimulationObserver';


import { ActionLog } from 'dtps/simulation/ActionLog';


import { Workpiece } from 'dtps/simulation/Workpiece';


import { RunParameters } from 'dtps/simulation/RunParameters';


import { SlotType } from 'dtps/simulation/SlotType';


import { DtpsConstants } from 'dtps/DtpsConstants';

