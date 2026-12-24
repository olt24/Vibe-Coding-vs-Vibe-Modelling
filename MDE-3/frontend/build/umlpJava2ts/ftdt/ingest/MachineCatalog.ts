/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';

/**
 * Machine catalog of the production line (SRS Table 1.2) with the signals that
 * Table 3.1 uses per machine type. Pure Java, no framework types.
 * @class
 */
export class MachineCatalog {
    static __static_initialized: boolean = false;
    static __static_initialize() { if (!MachineCatalog.__static_initialized) { MachineCatalog.__static_initialized = true; MachineCatalog.__static_initializer_0(); } }

    static TYPE_BY_MACHINE: Map<string, MachineType>; public static TYPE_BY_MACHINE_$LI$(): Map<string, MachineType> { MachineCatalog.__static_initialize(); if (MachineCatalog.TYPE_BY_MACHINE == null) { MachineCatalog.TYPE_BY_MACHINE = Map.of<any, any>("SortingLine01", MachineCatalog.MachineType.SORTING_LINE, "VacuumGripper02", MachineCatalog.MachineType.VACUUM_GRIPPER, "ConveyorBelt01", MachineCatalog.MachineType.CONVEYOR_BELT, "VacuumGripper01", MachineCatalog.MachineType.VACUUM_GRIPPER, "MultiProcessing01", MachineCatalog.MachineType.MULTI_PROCESSING, "HighBay01", MachineCatalog.MachineType.HIGH_BAY); }  return MachineCatalog.TYPE_BY_MACHINE; }

    static SIGNALS: Map<MachineType, Array<string>>; public static SIGNALS_$LI$(): Map<MachineType, Array<string>> { MachineCatalog.__static_initialize(); if (MachineCatalog.SIGNALS == null) { MachineCatalog.SIGNALS = <any>({}); }  return MachineCatalog.SIGNALS; }

    static  __static_initializer_0() {
        /* put */MachineCatalog.SIGNALS_$LI$().set(MachineCatalog.MachineType.SORTING_LINE, MachineCatalog.signals("isExecuting", "sortingLineActMotorConveyor", "command", "sortingLineActRedEjector", "sortingLineActBlueEjector", "sortingLineActWhiteEjector"));
        /* put */MachineCatalog.SIGNALS_$LI$().set(MachineCatalog.MachineType.VACUUM_GRIPPER, MachineCatalog.signals("isExecuting", "vacuumSensRotEncoderCounter", "vacuumSensVerticalEncoderCounter", "vacuumSensArmEncoderCounter"));
        /* put */MachineCatalog.SIGNALS_$LI$().set(MachineCatalog.MachineType.CONVEYOR_BELT, MachineCatalog.signals("isExecuting", "conveyorActForward"));
        /* put */MachineCatalog.SIGNALS_$LI$().set(MachineCatalog.MachineType.MULTI_PROCESSING, MachineCatalog.signals("isExecuting", "multiProcessingSensVacuumGripperAtOven", "multiProcessingSensVacuumGripperAtTurntable", "multiProcessingActGripperToOven", "multiProcessingActGripperToTurntable", "multiProcessingSensTurntablePosVacuum", "multiProcessingSensTurntablePosBelt", "multiProcessingSensTurntablePosSaw", "multiProcessingSensOven", "multiProcessingOvenLight", "multiProcessingCompressor"));
        /* put */MachineCatalog.SIGNALS_$LI$().set(MachineCatalog.MachineType.HIGH_BAY, MachineCatalog.signals("isExecuting", "highbayActCantileverForward", "highbayActCantileverBackward", "highbayActUp", "highbayActDown", "highbayActConveyorForward", "highbayActConveyorBackward", "highbaySensHorizontalEncoderCounter", "highbaySensVerticalEncoderCounter"));
    }

    constructor() {
    }

    static signals(...names: string[]): Array<string> {
        return /* unmodifiableSet */Array.from(/* asList */new UMLPArrayList([names])).slice(0);
    }

    /**
     * The six machine names in process order (SRS Table 1.2).
     * @return {IUMLPList}
     */
    public static machines(): IUMLPList<string> {
        return SimConstants.MACHINES_$LI$();
    }

    /**
     * The type of a machine, empty if the name is not one of the six machines.
     * @param {string} machineName
     * @return {Optional}
     */
    public static typeOf(machineName: string): (MachineType | null) {
        return /* get */MachineCatalog.TYPE_BY_MACHINE_$LI$().get(machineName);
    }

    /**
     * The signal names of SRS Table 3.1 for a machine type.
     * @param {MachineCatalog.MachineType} type
     * @return {string[]}
     */
    public static signalsOf(type: MachineCatalog.MachineType): Array<string> {
        return /* get */MachineCatalog.SIGNALS_$LI$().get(type);
    }

    /**
     * Whether the signal is in Table 3.1 for the machine's type; false for unknown machines.
     * @param {string} machineName
     * @param {string} signal
     * @return {boolean}
     */
    public static isAllowedSignal(machineName: string, signal: string): boolean {
        const type: (MachineType | null) = MachineCatalog.typeOf(machineName);
        return (type != null) && /* contains */((/* get */MachineCatalog.SIGNALS_$LI$().get(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(type))).indexOf(<any>(signal)) >= 0);
    }
}
MachineCatalog["__class"] = "ftdt.ingest.MachineCatalog";


export namespace MachineCatalog {

    /**
     * Machine types of SRS Table 1.2.
     * @enum
     * @property {MachineCatalog.MachineType} SORTING_LINE
     * @property {MachineCatalog.MachineType} VACUUM_GRIPPER
     * @property {MachineCatalog.MachineType} CONVEYOR_BELT
     * @property {MachineCatalog.MachineType} MULTI_PROCESSING
     * @property {MachineCatalog.MachineType} HIGH_BAY
     * @class
     */
    export enum MachineType {
        SORTING_LINE, VACUUM_GRIPPER, CONVEYOR_BELT, MULTI_PROCESSING, HIGH_BAY
    }
}




MachineCatalog.__static_initialize();

import { SimConstants } from 'ftdt/sim/SimConstants';

