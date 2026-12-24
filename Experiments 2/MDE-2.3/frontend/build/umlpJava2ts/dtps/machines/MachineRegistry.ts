/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { UMLPArrayList } from '@umlp/commonj2ts';
import { IUMLPList } from '@umlp/commonj2ts';
import { Random } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Registers the monitored machines of the configuration and finds them again.
 * @class
 */
export class MachineRegistry {
    /**
     * The last maintenance of a machine that has had none (SRS Table 3.1).
     */
    public static NEVER_MAINTAINED: string = "Never";

    /**
     * The due date of a machine with no coming maintenance.
     */
    public static MAINTENANCE_DUE_UNKNOWN: string = "Unknown";

    static MIN_TEMPERATURE: number = 43.0;

    static MAX_TEMPERATURE: number = 65.0;

    static MIN_RPM: number = 100;

    static MAX_RPM: number = 140;

    static KNOWN_TYPES: Array<string>; public static KNOWN_TYPES_$LI$(): Array<string> { if (MachineRegistry.KNOWN_TYPES == null) { MachineRegistry.KNOWN_TYPES = Set.of<any>("SortingLine", "VacuumGripper", "ConveyorBelt", "MultiProcessingwithOven", "HighBay"); }  return MachineRegistry.KNOWN_TYPES; }

    static LOG: Logger; public static LOG_$LI$(): Logger { if (MachineRegistry.LOG == null) { MachineRegistry.LOG = LoggerFactory.getLogger(MachineRegistry); }  return MachineRegistry.LOG; }

    constructor() {
    }

    /**
     * Registers one machine per configured instance, in file order, unless machines exist already.
     * @param {MachineConfig} config
     * @param {Random} random
     */
    public static async registerIfAbsent(config: MachineConfig, random: Random) {
        if (!(await DtpsManager.getMonitoringMachineList()).isEmpty()){
            return;
        }
        const instances: IUMLPList<MachineRegistry.Instance> = <any>(new UMLPArrayList());
        for await(let type of (await config.types())) {
                        {
                if (!/* contains */((MachineRegistry.KNOWN_TYPES_$LI$()).indexOf(<any>(type.type())) >= 0)){
                    MachineRegistry.LOG_$LI$().warn("Skipping unknown machine type \'{}\' with instances {}", type.type(), type.instances());
                    continue;
                }
                type.instances().forEach(((instances,type) => {
                    return async (suffix) => await instances.add((() => { let __o : any = new MachineRegistry.Instance(type, suffix); __o.__delegate = new MachineRegistry.Instance(type, suffix); return __o; })())
                })(instances,type));
            }
        }
        const linePositions: number[] = await MachineLine.linePositions(Array.from(((await GemListUtil.toArraySync(instances))).map((instance) => MachineLine.machineId(instance.suffix()))));
        for(let i: number = 0; i < instances.size(); i++) {{
            const instance: MachineRegistry.Instance = await instances.get(i);
            const type: string = instance.type().type();
            const registration: MachineRegistry.Registration = (() => { let __o : any = new MachineRegistry.Registration(type, MachineConfig.displayName(type, MachineLine.machineId(instance.suffix())), config.baseTopic() + instance.suffix(), MachineRegistry.drawTemperature(random), MachineRegistry.MIN_RPM + random.nextInt(MachineRegistry.MAX_RPM - MachineRegistry.MIN_RPM + 1), instance.type().co2PerEvent(), instance.type().electricityKwhPerEvent(), i, linePositions[i]); __o.__delegate = new MachineRegistry.Registration(type, MachineConfig.displayName(type, MachineLine.machineId(instance.suffix())), config.baseTopic() + instance.suffix(), MachineRegistry.drawTemperature(random), MachineRegistry.MIN_RPM + random.nextInt(MachineRegistry.MAX_RPM - MachineRegistry.MIN_RPM + 1), instance.type().co2PerEvent(), instance.type().electricityKwhPerEvent(), i, linePositions[i]); return __o; })();
            /* orElseThrow */((v, getError) => { if (v == null) throw getError(); return v; })((await MachineRegistry.create(registration)),((registration) => {
                return () => Object.defineProperty(new Error("Could not register " + registration.displayName()), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.IllegalStateException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] })
            })(registration));
            MachineRegistry.LOG_$LI$().info("Registered {} on topic \'{}\'", registration.displayName(), registration.topic());
        };}
        MachineRegistry.LOG_$LI$().info("Registered {} monitored machines", instances.size());
    }

    /**
     * All machines in line order.
     * @return {IUMLPList}
     */
    public static async inLineOrder(): Promise<IUMLPList<MonitoringMachine>> {
        return Array.from(Array.from(((await GemListUtil.toArraySync((await DtpsManager.getMonitoringMachineList())))).map((arg0) => { return MonitoringMachine.cast(arg0) })).sort(Comparator<any>((instance$MonitoringMachine) => { return instance$MonitoringMachine.getLineIndex() })));
    }

    /**
     * The machine a schedule key stands for, if the key is known and its machine is registered.
     * @param {string} scheduleKey
     * @return {Optional}
     */
    public static async findByScheduleKey(scheduleKey: string): Promise<(MonitoringMachine | null)> {
        return /* flatMap */(await ((await MachineLine.stationOfScheduleKey(scheduleKey)) != null ? (async (station) => ((__stream) => __stream.length > 0 ? __stream[0] : null)(((await GemListUtil.toArraySync((await MachineRegistry.inLineOrder())))).filter((machine) => MachineLine.machineId(machine.getMqttTopic()) === station.machineId())))((await MachineLine.stationOfScheduleKey(scheduleKey))) : null));
    }

    static drawTemperature(random: Random): number {
        const drawn: number = MachineRegistry.MIN_TEMPERATURE + random.nextDouble() * (MachineRegistry.MAX_TEMPERATURE - MachineRegistry.MIN_TEMPERATURE);
        return Math.round(drawn * 100) / 100.0;
    }

    static async create(r: MachineRegistry.Registration): Promise<any> {
        return (r.type())case "SortingLine":
case "VacuumGripper":
case "ConveyorBelt":
case "MultiProcessingwithOven":
case "HighBay":
default:
;
                            }
                        }
                        MachineRegistry["__class"] = "dtps.machines.MachineRegistry";


                        export namespace MachineRegistry {

                            /**
                             * The values every machine gets, whatever its type.
                             * @class
                             */
                            export class Registration {
                                public __parent: any;
                                __type: string;

                                __displayName: string;

                                __topic: string;

                                __temperature: number;

                                __rpm: number;

                                __co2PerEvent: number;

                                __electricityKwhPerEvent: number;

                                __registrationIndex: number;

                                __lineIndex: number;

                                constructor(__parent: any) {
                                    this.__parent = __parent;
                                    if (this.__type === undefined) { this.__type = null; }
                                    if (this.__displayName === undefined) { this.__displayName = null; }
                                    if (this.__topic === undefined) { this.__topic = null; }
                                    if (this.__temperature === undefined) { this.__temperature = 0; }
                                    if (this.__rpm === undefined) { this.__rpm = 0; }
                                    if (this.__co2PerEvent === undefined) { this.__co2PerEvent = 0; }
                                    if (this.__electricityKwhPerEvent === undefined) { this.__electricityKwhPerEvent = 0; }
                                    if (this.__registrationIndex === undefined) { this.__registrationIndex = 0; }
                                    if (this.__lineIndex === undefined) { this.__lineIndex = 0; }
                                }
                            }
                            Registration["__class"] = "dtps.machines.MachineRegistry.Registration";


                            export class Instance {
                                public __parent: any;
                                __type: MachineConfig.MachineType;

                                __suffix: string;

                                constructor(__parent: any) {
                                    this.__parent = __parent;
                                    if (this.__type === undefined) { this.__type = null; }
                                    if (this.__suffix === undefined) { this.__suffix = null; }
                                }
                            }
                            Instance["__class"] = "dtps.machines.MachineRegistry.Instance";

                        }




import { MachineLine } from 'dtps/machines/MachineLine';


import { MachineConfig } from 'dtps/machines/MachineConfig';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';


import { DtpsManager } from 'dtps/DtpsManager';

