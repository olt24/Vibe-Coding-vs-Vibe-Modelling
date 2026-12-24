/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { RunActions } from 'dtps/RunActions';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { IUMLPList } from '@umlp/commonj2ts';
import { Random } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

/**
 * @param {*} writer runs the writes that cannot wait for the next regular one; normally the {@link DomainWriter}
 * @param {Clock} clock  gives start times and the timestamps of the action logs
 * @param {Random} seeds  draws the seeds of runs that configure none
 * @class
 * @extends RunActions
 */
export class SimulationRuns extends RunActions {
    /**
     * Pause between two regular writes of the progress of the executing runs.
     */
    public static PUBLISH_PAUSE_MILLIS: number = 200;

    static START_TIME: DateTimeFormatter; public static START_TIME_$LI$(): DateTimeFormatter { if (SimulationRuns.START_TIME == null) { SimulationRuns.START_TIME = DateTimeFormatter.ofPattern("yyyy-MM-dd\'T\'HH:mm:ss.SSS"); }  return SimulationRuns.START_TIME; }

    static END_WAIT: Duration; public static END_WAIT_$LI$(): Duration { if (SimulationRuns.END_WAIT == null) { SimulationRuns.END_WAIT = Duration.ofSeconds(1); }  return SimulationRuns.END_WAIT; }

    static LOG: Logger; public static LOG_$LI$(): Logger { if (SimulationRuns.LOG == null) { SimulationRuns.LOG = LoggerFactory.getLogger(SimulationRuns); }  return SimulationRuns.LOG; }

    /*private*/ writer: Executor;

    /*private*/ clock: Clock;

    /*private*/ seeds: Random;

    /**
     * The runs whose end has not been written yet, by the identifier of the run.
     */
    /*private*/ active: Map<number, RunPublisher>;

    public constructor(writer: Executor, clock: Clock, seeds: Random) {
        super();
        if (this.writer === undefined) { this.writer = null; }
        if (this.clock === undefined) { this.clock = null; }
        if (this.seeds === undefined) { this.seeds = null; }
        this.active = <any>(new Map());
        this.writer = writer;
        this.clock = clock;
        this.seeds = seeds;
    }

    /**
     * 
     * @param {StartSimulation} parameters
     * @return {boolean}
     */
    public async startRun(parameters: StartSimulation): Promise<boolean> {
        return ((await this.start((() => { let __o : any = new RunRequest(parameters.getSimulationName(), parameters.getSimulationSpeed(), parameters.isAllMachines(), parameters.getMachineKeys(), parameters.getErrorChancePercent(), parameters.getNonRecoverableErrorChancePercent(), parameters.getMaxRetriesPerPackage(), parameters.getErrorRecoveryTimeSec(), parameters.getRedPackagesCount(), parameters.getBluePackagesCount(), parameters.getPackageOrder(), parameters.getRandomSeed(), parameters.isVerboseLog()); __o.__delegate = new RunRequest(parameters.getSimulationName(), parameters.getSimulationSpeed(), parameters.isAllMachines(), parameters.getMachineKeys(), parameters.getErrorChancePercent(), parameters.getNonRecoverableErrorChancePercent(), parameters.getMaxRetriesPerPackage(), parameters.getErrorRecoveryTimeSec(), parameters.getRedPackagesCount(), parameters.getBluePackagesCount(), parameters.getPackageOrder(), parameters.getRandomSeed(), parameters.isVerboseLog()); return __o; })())) != null);
    }

    /**
     * 
     * @param {number} simulationGemId
     * @return {boolean}
     */
    public async stopRun(simulationGemId: number): Promise<boolean> {
        {
            return (/* map */((await DtpsManager.simulationOpt(simulationGemId)) != null ? ((simulation) => { return this.stop(simulation) })((await DtpsManager.simulationOpt(simulationGemId))) : null) != null ? /* map */((await DtpsManager.simulationOpt(simulationGemId)) != null ? ((simulation) => { return this.stop(simulation) })((await DtpsManager.simulationOpt(simulationGemId))) : null) : false);
        };
    }

    /**
     * 
     * @param {number} simulationGemId
     * @return {boolean}
     */
    public async restartRun(simulationGemId: number): Promise<boolean> {
        {
            return (/* map */(await ((await DtpsManager.simulationOpt(simulationGemId)) != null ? (async (run) => ((await this.restart(run)) != null))((await DtpsManager.simulationOpt(simulationGemId))) : null)) != null ? /* map */(await ((await DtpsManager.simulationOpt(simulationGemId)) != null ? (async (run) => ((await this.restart(run)) != null))((await DtpsManager.simulationOpt(simulationGemId))) : null)) : false);
        };
    }

    /**
     * @return {Optional} the new run, executing already; empty if the parameters are refused
     * @param {RunRequest} request
     */
    public async start(request: RunRequest): Promise<(Simulation | null)> {
        {
            const problem: (string | null) = await request.problem();
            if ((problem != null)){
                SimulationRuns.LOG_$LI$().warn("No run started: {}", ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(problem));
                return null;
            }
            const seed: number = request.randomSeed() !== 0 ? request.randomSeed() : 1 + this.seeds.nextInt(2147483647);
            const simulation: Simulation = await RunObjects.create(request, seed, ((() => { 
  const now = new Date(); 
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds(), now.getMilliseconds())); 
})())
.format(SimulationRuns.START_TIME_$LI$()));
            const publisher: RunPublisher = new RunPublisher(simulation, await request.slots(), (changed) => this.writer.execute(async () => await this.publish(changed)));
            const engine: SimulationEngine = new SimulationEngine(await request.parameters(seed), publisher, this.clock);
            publisher.attach(engine);
            /* put */this.active.set(simulation.getGemId(), publisher);
            engine.start();
            SimulationRuns.LOG_$LI$().info("Started run {} \'{}\' with seed {}", simulation.getSimulationId(), simulation.getName(), seed);
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simulation);
        };
    }

    /**
     * @return {boolean} whether the run was executing and is now asked to stop (MOD-7)
     * @param {Simulation} simulation
     */
    public stop(simulation: Simulation): boolean {
        {
            const publisher: RunPublisher = /* get */this.active.get(simulation.getGemId());
            if (publisher == null || publisher.engine().result().status() !== RunStatus.RUNNING){
                SimulationRuns.LOG_$LI$().warn("Run {} not stopped: it has ended", simulation.getSimulationId());
                return false;
            }
            publisher.engine().stop();
            SimulationRuns.LOG_$LI$().info("Stopping run {}", simulation.getSimulationId());
            return true;
        };
    }

    /**
     * @return {Optional} a new run with the name, parameters and seed of an ended one; empty if that one still runs
     * @param {Simulation} simulation
     */
    public async restart(simulation: Simulation): Promise<(Simulation | null)> {
        {
            if (simulation.getState() === SimulationState.RUNNING){
                SimulationRuns.LOG_$LI$().warn("Run {} not restarted: it is running", simulation.getSimulationId());
                return null;
            }
            return await this.start((await SimulationRuns.requestOf(simulation)));
        };
    }

    /**
     * Writes the progress of all executing runs.
     */
    public publishAll() {
        {
            new UMLPArrayList(/* values */this.active.values()).forEach((publisher) => { return this.publish(publisher) });
        };
    }

    /**
     * Whether the end of some run is still to be written.
     * @return {boolean}
     */
    public hasActiveRuns(): boolean {
        {
            return !/* isEmpty */(this.active.size === 0);
        };
    }

    /**
     * Stops all executing runs, for the shutdown of the backend.
     */
    public async close() {
        let executing: IUMLPList<RunPublisher>;
        {
            executing = <any>(new UMLPArrayList(/* values */this.active.values()));
        };
        executing.forEach((publisher) => publisher.engine().stop());
        try {
            for await(let publisher of (await executing)) {
                                {
                    publisher.engine().awaitEnd(SimulationRuns.END_WAIT_$LI$());
                }
            }
        } catch(e) {
            Thread.currentThread().interrupt();
        }
    }

    /*private*/ async publish(publisher: RunPublisher) {
        {
            await publisher.publish(/* nanoTime */(Date.now() * 1000000));
            if (publisher.complete()){
                /* remove */(a => { let index = a.indexOf(publisher); if(index>=0) { a.splice(index, 1); return true; } else { return false; }})(/* values */this.active.values());
            }
        };
    }

    /*private*/ static async requestOf(simulation: Simulation): Promise<RunRequest> {
        const config: 
    }
    SimulationRuns["__class"] = "dtps.runs.SimulationRuns";




import { RunObjects } from 'dtps/runs/RunObjects';


import { RunRequest } from 'dtps/runs/RunRequest';


import { RunPublisher } from 'dtps/runs/RunPublisher';


import { SimulationEngine } from 'dtps/simulation/SimulationEngine';


import { RunStatus } from 'dtps/simulation/RunStatus';


import { StartSimulation } from 'dtps/commands/StartSimulation';


import { SimulationState } from 'dtps/SimulationState';


import { Simulation } from 'dtps/Simulation';


import { DtpsManager } from 'dtps/DtpsManager';


import { DomainWriter } from 'dtps/DomainWriter';

