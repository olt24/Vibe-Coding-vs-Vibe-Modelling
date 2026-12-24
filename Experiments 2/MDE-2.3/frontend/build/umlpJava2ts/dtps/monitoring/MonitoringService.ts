/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { TimeUnit } from 'java/util/concurrent/TimeUnit';

/**
 * Keeps the monitored machines and global metrics in step with the line: events change the
 * {@link MonitoringModel}, and the writer copies it into the domain objects.
 * @class
 */
export class MonitoringService {
    static FLUSH_PAUSE_MILLIS: number = 200;

    static STATUS_PAUSE_MILLIS: number = 10000;

    static LOG: Logger; public static LOG_$LI$(): Logger { if (MonitoringService.LOG == null) { MonitoringService.LOG = LoggerFactory.getLogger(MonitoringService); }  return MonitoringService.LOG; }

    /*private*/ model: MonitoringModel;

    /*private*/ machines: Map<string, MonitoringMachine>;

    /*private*/ globalStats: GlobalStats;

    /*private*/ writer: Executor;

    /*private*/ clock: Clock;

    constructor(model: MonitoringModel, machines: Map<string, MonitoringMachine>, globalStats: GlobalStats, writer: Executor, clock: Clock) {
        if (this.model === undefined) { this.model = null; }
        if (this.machines === undefined) { this.machines = null; }
        if (this.globalStats === undefined) { this.globalStats = null; }
        if (this.writer === undefined) { this.writer = null; }
        if (this.clock === undefined) { this.clock = null; }
        this.model = model;
        this.machines = machines;
        this.globalStats = globalStats;
        this.writer = writer;
        this.clock = clock;
    }

    /**
     * For the registered machines. Counters and totals start at 0.
     * 
     * @param {*} writer runs every change of domain objects; normally the {@link DomainWriter}
     * @param {Clock} clock  gives today's date for the health score
     * @return {MonitoringService}
     */
    public static async create(writer: Executor, clock: Clock): Promise<MonitoringService> {
        const machines: Map<string, MonitoringMachine> = <any>(new Map());
        (await MachineRegistry.inLineOrder()).forEach(((machines) => {
            return (machine) => /* put */machines.set(machine.getMqttTopic(), machine)
        })(machines));
        const model: MonitoringModel = new MonitoringModel(Array.from((Array.from(/* values */machines.values())).map((machine) => (() => { let __o : any = new MonitoringModel.MachineDefinition(machine.getMqttTopic(), machine.getName(), machine.getDisplayName(), machine.getCo2PerEvent(), machine.getElectricityKwhPerEvent()); __o.__delegate = new MonitoringModel.MachineDefinition(machine.getMqttTopic(), machine.getName(), machine.getDisplayName(), machine.getCo2PerEvent(), machine.getElectricityKwhPerEvent()); return __o; })())));
        return new MonitoringService(model, machines, await (await DtpsManager.getGlobalStatsList()).get(0), writer, clock);
    }

    public machineTopics(): Array<string> {
        return Set.copyOf<any>(/* keySet */[...this.machines.keys()]);
    }

    /**
     * Writes the buffered changes and logs the status line regularly.
     * @param {DomainWriter} domainWriter
     * @param {() => number} queueLength
     */
    public start(domainWriter: DomainWriter, queueLength: any) {
        domainWriter.repeat(MonitoringService.FLUSH_PAUSE_MILLIS, () => { return this.flush() });
        domainWriter.repeat(MonitoringService.STATUS_PAUSE_MILLIS, () => this.logStatus((target => (typeof target === 'function') ? target() : (<any>target).getAsInt())(queueLength)));
    }

    /**
     * Applies an accepted event. A change of state is written at once, everything else with the next flush.
     * @param {SignalEvent} event
     */
    public async accept(event: SignalEvent) {
        /* ifPresent */(v => { if (v != null) ((change) => {
            MonitoringService.LOG_$LI$().info("{}: {} -> {}", this.model.definition(change.topic()).displayName(), change.from(), change.to());
            this.writer.execute(async () => await this.writeState(change));
        })(v); })(this.model.apply(event, /* nanoTime */(Date.now() * 1000000)));
    }

    /**
     * To be called after maintenance dates have been changed.
     */
    public recomputeHealthScore() {
        this.writer.execute(() => { return this.updateHealthScore() });
    }

    /**
     * Copies changed attributes and totals into the domain objects. Runs on the writer.
     */
    public async flush() {
        if (!this.model.takeChanged()){
            return;
        }
        (await this.model.machines()).forEach(async (view) => await MonitoringService.writeAttributes(/* get */this.machines.get(view.topic()), view.attributes()));
        const totals: MonitoringModel.Totals = this.model.totals();
        if (this.globalStats.getTotalCo2Emissions() !== totals.co2Grams()){
            await this.globalStats.setTotalCo2Emissions$java_lang_Double(totals.co2Grams());
        }
        if (this.globalStats.getTotalEnergyConsumption() !== totals.energyKwh()){
            await this.globalStats.setTotalEnergyConsumption$java_lang_Double(totals.energyKwh());
        }
    }

    logStatus(queueLength: number) {
        /* ifPresent */(v => { if (v != null) ((status) => MonitoringService.LOG_$LI$().info("{}", MonitoringService.statusLine(status, queueLength)))(v); })(this.model.takeStatus());
    }

    static statusLine(status: MonitoringModel.Status, queueLength: number): string {
        const accepted: string = <any>(Array.from((Array.from(/* entrySet */([...status.accepted().entries()]))).map((entry) => /* getKey */entry[0] + "=" + /* getValue */entry[1])).join(", "));
        return StringHelper.format(string.ROOT, "Status: accepted %s; CO2 %.2f g; energy %.2f kWh; queue %d; longest delay %d ms", accepted, status.totals().co2Grams(), status.totals().energyKwh(), queueLength, TimeUnit["_$wrappers"][TimeUnit.NANOSECONDS].toMillis(status.longestDelayNanos()));
    }

    /*private*/ async writeState(change: MonitoringModel.StateChange) {
        const machine: MonitoringMachine = /* get */this.machines.get(change.topic());
        if (machine.getState() !== change.to()){
            await machine.setState$dtps_MachineState(change.to());
        }
        await this.updateHealthScore();
        this.model.recordDelay(/* nanoTime */(Date.now() * 1000000) - change.arrivalNanos());
    }

    /*private*/ async updateHealthScore() {
        const maintenance: IUMLPList<HealthScore.Maintenance> = Array.from((Array.from(/* values */this.machines.values())).map((machine) => (() => { let __o : any = new HealthScore.Maintenance(machine.getLastMaintenance(), machine.getMaintenanceDue(), machine.getState() === MachineState.ERROR); __o.__delegate = new HealthScore.Maintenance(machine.getLastMaintenance(), machine.getMaintenanceDue(), machine.getState() === MachineState.ERROR); return __o; })()));
        const score: number = await HealthScore.of(maintenance, ((() => { 
  const now = new Date(); 
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds(), now.getMilliseconds())); 
})())
);
        if (this.globalStats.getHealthScore() !== score){
            await this.globalStats.setHealthScore$java_lang_Integer(score);
        }
    }

    /**
     * Sets only what differs, so that clients are told about changes only.
     * @param {MonitoringMachine} machine
     * @param {Map<>} values
     * @private
     */
    /*private*/ static async writeAttributes(machine: MonitoringMachine, values: Map<string, any>) {
        values.forEach(async (attribute, value) => {
            if (machine != null && machine instanceof <any>MonitoringSortingLine){
                await MonitoringService.write$dtps_MonitoringSortingLine$java_lang_String$boolean(sorting, attribute, <boolean>value);
            } else if (machine != null && machine instanceof <any>MonitoringVacuumGripper){
                await MonitoringService.write$dtps_MonitoringVacuumGripper$java_lang_String$java_lang_Object(gripper, attribute, value);
            } else if (machine != null && machine instanceof <any>MonitoringConveyorBelt){
                await MonitoringService.write$dtps_MonitoringConveyorBelt$java_lang_String$boolean(belt, attribute, <boolean>value);
            } else if (machine != null && machine instanceof <any>MonitoringMultiProcessing){
                await MonitoringService.write$dtps_MonitoringMultiProcessing$java_lang_String$boolean(processing, attribute, <boolean>value);
            } else if (machine != null && machine instanceof <any>MonitoringHighBay){
                await MonitoringService.write$dtps_MonitoringHighBay$java_lang_String$boolean(highBay, attribute, <boolean>value);
            }
        });
    }

    public static async write$dtps_MonitoringSortingLine$java_lang_String$boolean(m: MonitoringSortingLine, attribute: string, v: boolean) {
        switch((attribute)) {
        case "conveyorRunning":
            case "compressorRunning":
                case "actRedEjector":
                    default:
                        }
                    }

                    public static async write(m?: any, attribute?: any, v?: any) {
                        if (((m != null && m instanceof <any>MonitoringSortingLine) || m === null) && ((typeof attribute === 'string') || attribute === null) && ((typeof v === 'boolean') || v === null)) {
                            return <any>await MonitoringService.write$dtps_MonitoringSortingLine$java_lang_String$boolean(m, attribute, v);
                        } else if (((m != null && m instanceof <any>MonitoringConveyorBelt) || m === null) && ((typeof attribute === 'string') || attribute === null) && ((typeof v === 'boolean') || v === null)) {
                            return <any>await MonitoringService.write$dtps_MonitoringConveyorBelt$java_lang_String$boolean(m, attribute, v);
                        } else if (((m != null && m instanceof <any>MonitoringMultiProcessing) || m === null) && ((typeof attribute === 'string') || attribute === null) && ((typeof v === 'boolean') || v === null)) {
                            return <any>await MonitoringService.write$dtps_MonitoringMultiProcessing$java_lang_String$boolean(m, attribute, v);
                        } else if (((m != null && m instanceof <any>MonitoringHighBay) || m === null) && ((typeof attribute === 'string') || attribute === null) && ((typeof v === 'boolean') || v === null)) {
                            return <any>await MonitoringService.write$dtps_MonitoringHighBay$java_lang_String$boolean(m, attribute, v);
                        } else if (((m != null && m instanceof <any>MonitoringVacuumGripper) || m === null) && ((typeof attribute === 'string') || attribute === null) && ((v != null) || v === null)) {
                            return <any>await MonitoringService.write$dtps_MonitoringVacuumGripper$java_lang_String$java_lang_Object(m, attribute, v);
                        } else throw new Error('invalid overload');
                    }

                    /*private*/ static async write$dtps_MonitoringVacuumGripper$java_lang_String$java_lang_Object(m: MonitoringVacuumGripper, attribute: string, value: any) {
                        switch((attribute)) {
                        case "rotation":
                            case "height":
                                case "forward":
                                    case "actVerticalUp":
                                        case "actVerticalDown":
                                            case "actRotRight":
                                                case "actRotLeft":
                                                    case "actArmOut":
                                                        case "actArmIn":
                                                            case "compressorOn":
                                                                case "valve":
                                                                    default:
                                                                        }
                                                                    }

                                                                    /*private*/ static async write$dtps_MonitoringConveyorBelt$java_lang_String$boolean(m: MonitoringConveyorBelt, attribute: string, v: boolean) {
                                                                        switch((attribute)) {
                                                                        case "forward":
                                                                            case "conveyorRunning":
                                                                                default:
                                                                                    }
                                                                                }

                                                                                /*private*/ static async write$dtps_MonitoringMultiProcessing$java_lang_String$boolean(m: MonitoringMultiProcessing, attribute: string, v: boolean) {
                                                                                    switch((attribute)) {
                                                                                    case "conveyorRunning":
                                                                                        case "actOvenInward":
                                                                                            case "sensOven":
                                                                                                case "ovenLight":
                                                                                                    case "actGripperToOven":
                                                                                                        case "sensTurntablePosVacuum":
                                                                                                            case "actRotClockwise":
                                                                                                                case "sensTurntablePosSaw":
                                                                                                                    case "actSaw":
                                                                                                                        case "conveyorForward":
                                                                                                                            case "compressor":
                                                                                                                                default:
                                                                                                                                    }
                                                                                                                                }

                                                                                                                                /*private*/ static async write$dtps_MonitoringHighBay$java_lang_String$boolean(m: MonitoringHighBay, attribute: string, v: boolean) {
                                                                                                                                    switch((attribute)) {
                                                                                                                                    case "actDown":
                                                                                                                                        case "actUp":
                                                                                                                                            case "actCantileverForward":
                                                                                                                                                case "actCantileverBackward":
                                                                                                                                                    default:
                                                                                                                                                        }
                                                                                                                                                    }

                                                                                                                                                    /*private*/ static unknown(machine: MonitoringMachine, attribute: string): Error {
                                                                                                                                                        return Object.defineProperty(new Error("No attribute " + attribute + " on " + machine.getDisplayName()), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
                                                                                                                                                    }
                                                                                                                                                }
                                                                                                                                                MonitoringService["__class"] = "dtps.monitoring.MonitoringService";




import { HealthScore } from 'dtps/monitoring/HealthScore';


import { MonitoringModel } from 'dtps/monitoring/MonitoringModel';


import { MachineRegistry } from 'dtps/machines/MachineRegistry';


import { SignalEvent } from 'dtps/ingest/SignalEvent';


import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';


import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MonitoringHighBay } from 'dtps/MonitoringHighBay';


import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';


import { MachineState } from 'dtps/MachineState';


import { GlobalStats } from 'dtps/GlobalStats';


import { DtpsManager } from 'dtps/DtpsManager';


import { DomainWriter } from 'dtps/DomainWriter';

