/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

/**
 * The six machines of the line (SRS Table 1.2) and the MQTT signals of each machine type
 * (SRS Table 3.1).
 * @class
 */
export class MachineCatalog {
    static __static_initialized: boolean = false;
    static __static_initialize() { if (!MachineCatalog.__static_initialized) { MachineCatalog.__static_initialized = true; MachineCatalog.__static_initializer_0(); } }

    /**
     * Machine name to type, in process order.
     */
    static MACHINES: Map<string, MachineType>; public static MACHINES_$LI$(): Map<string, MachineType> { MachineCatalog.__static_initialize(); if (MachineCatalog.MACHINES == null) { MachineCatalog.MACHINES = <any>(new Map()); }  return MachineCatalog.MACHINES; }

    static SIGNALS: Map<MachineType, Array<string>>; public static SIGNALS_$LI$(): Map<MachineType, Array<string>> { MachineCatalog.__static_initialize(); if (MachineCatalog.SIGNALS == null) { MachineCatalog.SIGNALS = <any>({}); }  return MachineCatalog.SIGNALS; }

    static  __static_initializer_0() {
        /* put */MachineCatalog.MACHINES_$LI$().set("SortingLine01", MachineCatalog.MachineType.SortingLine);
        /* put */MachineCatalog.MACHINES_$LI$().set("VacuumGripper02", MachineCatalog.MachineType.VacuumGripper);
        /* put */MachineCatalog.MACHINES_$LI$().set("ConveyorBelt01", MachineCatalog.MachineType.ConveyorBelt);
        /* put */MachineCatalog.MACHINES_$LI$().set("VacuumGripper01", MachineCatalog.MachineType.VacuumGripper);
        /* put */MachineCatalog.MACHINES_$LI$().set("MultiProcessing01", MachineCatalog.MachineType.MultiProcessing);
        /* put */MachineCatalog.MACHINES_$LI$().set("HighBay01", MachineCatalog.MachineType.HighBay);
        MachineCatalog.signals(MachineCatalog.MachineType.SortingLine, "isExecuting", "sortingLineActMotorConveyor", "command", "sortingLineActRedEjector", "sortingLineActBlueEjector", "sortingLineActWhiteEjector");
        MachineCatalog.signals(MachineCatalog.MachineType.VacuumGripper, "isExecuting", "vacuumSensRotEncoderCounter", "vacuumSensVerticalEncoderCounter", "vacuumSensArmEncoderCounter");
        MachineCatalog.signals(MachineCatalog.MachineType.ConveyorBelt, "isExecuting", "conveyorActForward");
        MachineCatalog.signals(MachineCatalog.MachineType.MultiProcessing, "isExecuting", "multiProcessingSensVacuumGripperAtOven", "multiProcessingSensVacuumGripperAtTurntable", "multiProcessingActGripperToOven", "multiProcessingActGripperToTurntable", "multiProcessingSensTurntablePosVacuum", "multiProcessingSensTurntablePosBelt", "multiProcessingSensTurntablePosSaw", "multiProcessingSensOven", "multiProcessingOvenLight", "multiProcessingCompressor");
        MachineCatalog.signals(MachineCatalog.MachineType.HighBay, "isExecuting", "highbayActCantileverForward", "highbayActCantileverBackward", "highbayActUp", "highbayActDown", "highbayActConveyorForward", "highbayActConveyorBackward", "highbaySensHorizontalEncoderCounter", "highbaySensVerticalEncoderCounter");
    }

    static NAMES: IUMLPList<string>; public static NAMES_$LI$(): IUMLPList<string> { MachineCatalog.__static_initialize(); if (MachineCatalog.NAMES == null) { MachineCatalog.NAMES = List.copyOf<any>(/* keySet */[...MachineCatalog.MACHINES_$LI$().keys()]); }  return MachineCatalog.NAMES; }

    constructor() {
    }

    static signals(type: MachineCatalog.MachineType, ...names: string[]) {
        /* put */MachineCatalog.SIGNALS_$LI$().set(type, /* unmodifiableSet */Array.from(List.of<any>(names)).slice(0));
    }

    /**
     * The machine names in process order.
     * @return {IUMLPList}
     */
    public static machineNames(): IUMLPList<string> {
        return MachineCatalog.NAMES_$LI$();
    }

    /**
     * The type of a machine, empty if the name is not in Table 1.2.
     * @param {string} machineName
     * @return {Optional}
     */
    public static typeOf(machineName: string): (MachineType | null) {
        return /* get */MachineCatalog.MACHINES_$LI$().get(machineName);
    }

    /**
     * The signal names that Table 3.1 lists for a machine type.
     * @param {MachineCatalog.MachineType} type
     * @return {string[]}
     */
    public static signalsOf(type: MachineCatalog.MachineType): Array<string> {
        return /* get */MachineCatalog.SIGNALS_$LI$().get(type);
    }
}
MachineCatalog["__class"] = "ftdt.ingest.MachineCatalog";


export namespace MachineCatalog {

    export enum MachineType {
        SortingLine, VacuumGripper, ConveyorBelt, MultiProcessing, HighBay
    }
}




MachineCatalog.__static_initialize();
