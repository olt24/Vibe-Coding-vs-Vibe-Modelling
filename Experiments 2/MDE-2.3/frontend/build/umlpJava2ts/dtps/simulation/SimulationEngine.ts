/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { UMLPArrayList } from '@umlp/commonj2ts';
import { IUMLPList } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

/**
 * @param {Clock} clock the clock of the timestamps in the action logs
 * @param {RunParameters} parameters
 * @param {*} observer
 * @class
 */
export class SimulationEngine {
    static LOG: Logger; public static LOG_$LI$(): Logger { if (SimulationEngine.LOG == null) { SimulationEngine.LOG = LoggerFactory.getLogger(SimulationEngine); }  return SimulationEngine.LOG; }

    /*private*/ parameters: RunParameters;

    /*private*/ observer: SimulationObserver;

    /*private*/ clock: Clock;

    /*private*/ stopSignal: CountDownLatch;

    /*private*/ endSignal: CountDownLatch;

    /*private*/ started: IUMLPList<SimulationEngine.Slot>;

    /*private*/ running: PriorityQueue<SimulationEngine.Slot>;

    /*private*/ startNanos: number;

    /*private*/ __result: RunResult;

    /*private*/ failureReason: string;

    /*private*/ launched: boolean;

    public constructor(parameters?: any, observer?: any, clock?: any) {
        if (((parameters != null && parameters instanceof <any>RunParameters) || parameters === null) && ((observer != null && (observer.constructor != null && observer.constructor["__interfaces"] != null && observer.constructor["__interfaces"].indexOf("dtps.simulation.SimulationObserver") >= 0)) || observer === null) && ((clock != null && clock instanceof <any>Clock) || clock === null)) {
            let __args = arguments;
            if (this.parameters === undefined) { this.parameters = null; } 
            if (this.observer === undefined) { this.observer = null; } 
            if (this.clock === undefined) { this.clock = null; } 
            if (this.startNanos === undefined) { this.startNanos = 0; } 
            if (this.__result === undefined) { this.__result = null; } 
            if (this.launched === undefined) { this.launched = false; } 
            this.stopSignal = new CountDownLatch(1);
            this.endSignal = new CountDownLatch(1);
            this.started = <any>(new UMLPArrayList());
            this.running = <any>(new PriorityQueue<any>(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0, arg1) =>  (funcInst['compare'] ? funcInst['compare'] : funcInst) .call(funcInst, arg0, arg1)})(Comparator<SimulationEngine.Slot>((slot) => slot.run.dueMs())<any>((slot) => slot.run.type())))));
            this.failureReason = "";
            this.parameters = parameters;
            this.observer = observer;
            this.clock = clock;
            this.__result = (() => { let __o : any = new RunResult(RunStatus.RUNNING, "", 0, parameters.slots().size(), 0, 0); __o.__delegate = new RunResult(RunStatus.RUNNING, "", 0, parameters.slots().size(), 0, 0); return __o; })();
        } else if (((parameters != null && parameters instanceof <any>RunParameters) || parameters === null) && ((observer != null && (observer.constructor != null && observer.constructor["__interfaces"] != null && observer.constructor["__interfaces"].indexOf("dtps.simulation.SimulationObserver") >= 0)) || observer === null) && clock === undefined) {
            let __args = arguments;
            {
                let __args = arguments;
                let clock: any = Clock.systemDefaultZone();
                if (this.parameters === undefined) { this.parameters = null; } 
                if (this.observer === undefined) { this.observer = null; } 
                if (this.clock === undefined) { this.clock = null; } 
                if (this.startNanos === undefined) { this.startNanos = 0; } 
                if (this.__result === undefined) { this.__result = null; } 
                if (this.launched === undefined) { this.launched = false; } 
                this.stopSignal = new CountDownLatch(1);
                this.endSignal = new CountDownLatch(1);
                this.started = <any>(new UMLPArrayList());
                this.running = <any>(new PriorityQueue<any>(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0, arg1) =>  (funcInst['compare'] ? funcInst['compare'] : funcInst) .call(funcInst, arg0, arg1)})(Comparator<SimulationEngine.Slot>((slot) => slot.run.dueMs())<any>((slot) => slot.run.type())))));
                this.failureReason = "";
                this.parameters = parameters;
                this.observer = observer;
                this.clock = clock;
                this.__result = (() => { let __o : any = new RunResult(RunStatus.RUNNING, "", 0, parameters.slots().size(), 0, 0); __o.__delegate = new RunResult(RunStatus.RUNNING, "", 0, parameters.slots().size(), 0, 0); return __o; })();
            }
        } else throw new Error('invalid overload');
    }

    /**
     * Starts the run; it can be started once.
     */
    public start() {
        if (this.launched){
            throw Object.defineProperty(new Error("The run has been started already"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        this.launched = true;
        this.startNanos = /* nanoTime */(Date.now() * 1000000);
        const thread: Thread = new Thread(() => { return this.execute() }, "simulation-run");
        thread.setDaemon(true);
        thread.start();
    }

    /**
     * Asks the run to stop (MOD-7); without effect on a run that has ended.
     */
    public stop() {
        this.stopSignal.countDown();
    }

    /**
     * @return {boolean} whether the run has ended within the time given
     * @param {Duration} timeout
     */
    public awaitEnd(timeout: Duration): boolean {
        return this.endSignal.await(timeout.toNanos(), TimeUnit.NANOSECONDS);
    }

    /**
     * The results of the run as they are now.
     * @return {RunResult}
     */
    public result(): RunResult {
        const now: RunResult = this.__result;
        if (now.status() !== RunStatus.RUNNING || this.startNanos === 0){
            return now;
        }
        return (() => { let __o : any = new RunResult(now.status(), now.failureReason(), now.totalConsumption(), now.countMachines(), now.avgConsumption(), (n => n<0?Math.ceil(n):Math.floor(n))((/* nanoTime */(Date.now() * 1000000) - this.startNanos) / 1000000000)); __o.__delegate = new RunResult(now.status(), now.failureReason(), now.totalConsumption(), now.countMachines(), now.avgConsumption(), (n => n<0?Math.ceil(n):Math.floor(n))((/* nanoTime */(Date.now() * 1000000) - this.startNanos) / 1000000000)); return __o; })();
    }

    async execute() {
        try {
            await this.simulate();
        } catch(__e) {
            if(__e != null && (__e["__classes"] && __e["__classes"].indexOf("java.lang.InterruptedException") >= 0)) {
                const e: Error = <Error>__e;
                Thread.currentThread().interrupt();
                await this.end("Interrupted");

            }
            if(__e != null && (__e["__classes"] && __e["__classes"].indexOf("java.lang.Throwable") >= 0) || __e != null && __e instanceof <any>Error) {
                const e: Error = <Error>__e;
                SimulationEngine.LOG_$LI$().error("A simulation run failed unexpectedly", e);
                await this.end("Internal error");

            }
        } finally {
            this.endSignal.countDown();
        }
    }

    async simulate() {
        if (this.parameters.fullRun()){
            await this.startSlot((await this.parameters.slots().get(0)), 0);
        } else {
            for await(let type of (await this.parameters.slots())) {
                                {
                    await this.startSlot(type, 0);
                }
            }
        }
        while((!this.running.isEmpty())) {{
            if (this.stopSignal.getCount() === 0){
                await this.stopSlots();
                break;
            }
            const due: number = this.startNanos + (n => n<0?Math.ceil(n):Math.floor(n))(this.running.peek().run.dueMs() * 1000000 / this.parameters.speed());
            const wait: number = due - /* nanoTime */(Date.now() * 1000000);
            if (wait > 0){
                this.stopSignal.await(wait, TimeUnit.NANOSECONDS);
                continue;
            }
            const slot: SimulationEngine.Slot = this.running.poll();
            await slot.run.fire();
            await this.measure(slot);
            await this.observer.resultChanged(slot.run.type(), slot.result);
            await this.settle(slot);
        }};
        await this.end(this.failureReason);
    }

    async startSlot(type: SlotType, plantMs: number) {
        const slot: SimulationEngine.Slot = new SimulationEngine.Slot(new SlotRun(type, this.parameters, this.observer, this.clock), /* nanoTime */(Date.now() * 1000000));
        await this.started.add(slot);
        await this.observer.slotStarted(type, slot.result);
        await slot.run.begin(plantMs);
        await this.measure(slot);
        await this.settle(slot);
    }

    /**
     * Queues a slot that still runs; ends one that does not, and in a full run starts the next.
     * @param {SimulationEngine.Slot} slot
     * @private
     */
    async settle(slot: SimulationEngine.Slot) {
        if (slot.run.running()){
            this.running.add(slot);
            return;
        }
        await this.observer.slotEnded(slot.run.type(), slot.result);
        const failed: boolean = !/* isEmpty */(slot.run.failureReason().length === 0);
        if (failed && /* isEmpty */(this.failureReason.length === 0)){
            this.failureReason = slot.run.failureReason();
        }
        if (this.parameters.fullRun() && !failed && this.started.size() < this.parameters.slots().size()){
            await this.startSlot((await this.parameters.slots().get(this.started.size())), slot.run.dueMs());
        }
    }

    async stopSlots() {
        const stopped: IUMLPList<SimulationEngine.Slot> = <any>(new UMLPArrayList(this.running));
        stopped.sort(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0, arg1) =>  (funcInst['compare'] ? funcInst['compare'] : funcInst) .call(funcInst, arg0, arg1)})(Comparator<any, any>((slot) => slot.run.type()))));
        this.running.clear();
        for(let i: number = 0; i < stopped.size(); i++) {{
            const slot: SimulationEngine.Slot = await stopped.get(i);
            await slot.run.stop(i === stopped.size() - 1);
            await this.measure(slot);
            await this.observer.resultChanged(slot.run.type(), slot.result);
            await this.observer.slotEnded(slot.run.type(), slot.result);
        };}
        this.failureReason = SlotRun.STOP_LINE;
    }

    async measure(slot: SimulationEngine.Slot) {
        slot.result = slot.run.result((n => n<0?Math.ceil(n):Math.floor(n))((/* nanoTime */(Date.now() * 1000000) - slot.startNanos) / 1000000));
        const total: number = await this.totalConsumption();
        const machines: number = this.parameters.slots().size();
        this.__result = (() => { let __o : any = new RunResult(RunStatus.RUNNING, "", total, machines, (n => n<0?Math.ceil(n):Math.floor(n))(total / machines), 0); __o.__delegate = new RunResult(RunStatus.RUNNING, "", total, machines, (n => n<0?Math.ceil(n):Math.floor(n))(total / machines), 0); return __o; })();
    }

    async totalConsumption(): Promise<number> {
        let total: number = 0;
        for await(let slot of (await this.started)) {
                        {
                total += slot.result.consumption();
            }
        }
        return total;
    }

    async end(reason: string) {
        if (this.__result.status() !== RunStatus.RUNNING){
            return;
        }
        const total: number = await this.totalConsumption();
        const machines: number = this.started.size();
        const seconds: number = Math.max(1, (n => n<0?Math.ceil(n):Math.floor(n))((/* nanoTime */(Date.now() * 1000000) - this.startNanos) / 1000000000));
        this.__result = (() => { let __o : any = new RunResult(/* isEmpty */(reason.length === 0) ? RunStatus.FINISHED : RunStatus.FAILED, reason, total, machines, machines === 0 ? 0 : (n => n<0?Math.ceil(n):Math.floor(n))(total / machines), seconds); __o.__delegate = new RunResult(/* isEmpty */(reason.length === 0) ? RunStatus.FINISHED : RunStatus.FAILED, reason, total, machines, machines === 0 ? 0 : (n => n<0?Math.ceil(n):Math.floor(n))(total / machines), seconds); return __o; })();
        this.observer.runEnded(this.__result);
    }
}
SimulationEngine["__class"] = "dtps.simulation.SimulationEngine";


export namespace SimulationEngine {

    export class Slot {
        run: SlotRun;

        startNanos: number;

        result: SlotResult;

        constructor(run: SlotRun, startNanos: number) {
            if (this.run === undefined) { this.run = null; }
            if (this.startNanos === undefined) { this.startNanos = 0; }
            if (this.result === undefined) { this.result = null; }
            this.run = run;
            this.startNanos = startNanos;
            this.result = run.result(0);
        }
    }
    Slot["__class"] = "dtps.simulation.SimulationEngine.Slot";

}




import { SlotType } from 'dtps/simulation/SlotType';


import { RunStatus } from 'dtps/simulation/RunStatus';


import { RunResult } from 'dtps/simulation/RunResult';


import { SimulationObserver } from 'dtps/simulation/SimulationObserver';


import { RunParameters } from 'dtps/simulation/RunParameters';


import { SlotResult } from 'dtps/simulation/SlotResult';


import { SlotRun } from 'dtps/simulation/SlotRun';

