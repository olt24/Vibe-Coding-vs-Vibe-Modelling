/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { UMLPArrayList } from '@umlp/commonj2ts';
import { IUMLPList } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The production line of SRS Table 1.2.
 * @class
 */
export class MachineLine {
    /**
     * In line order.
     */
    public static STATIONS: IUMLPList<MachineLine.Station>; public static STATIONS_$LI$(): IUMLPList<MachineLine.Station> { if (MachineLine.STATIONS == null) { MachineLine.STATIONS = List.of<any>((() => { let __o : any = new MachineLine.Station("SortingLine01", "sortingLine", "sortingLine"); __o.__delegate = new MachineLine.Station("SortingLine01", "sortingLine", "sortingLine"); return __o; })(), (() => { let __o : any = new MachineLine.Station("VacuumGripper01", "vacuumGripper1", "vacuumGripper-1"); __o.__delegate = new MachineLine.Station("VacuumGripper01", "vacuumGripper1", "vacuumGripper-1"); return __o; })(), (() => { let __o : any = new MachineLine.Station("ConveyorBelt01", "conveyorBelt", "conveyorBelt"); __o.__delegate = new MachineLine.Station("ConveyorBelt01", "conveyorBelt", "conveyorBelt"); return __o; })(), (() => { let __o : any = new MachineLine.Station("VacuumGripper02", "vacuumGripper2", "vacuumGripper-2"); __o.__delegate = new MachineLine.Station("VacuumGripper02", "vacuumGripper2", "vacuumGripper-2"); return __o; })(), (() => { let __o : any = new MachineLine.Station("MultiProcessing01", "multiProcessing", "multiProcessing"); __o.__delegate = new MachineLine.Station("MultiProcessing01", "multiProcessing", "multiProcessing"); return __o; })(), (() => { let __o : any = new MachineLine.Station("HighBay01", "highBay", "highBay"); __o.__delegate = new MachineLine.Station("HighBay01", "highBay", "highBay"); return __o; })()); }  return MachineLine.STATIONS; }

    constructor() {
    }

    /**
     * The machine ID is the last segment of a machine's topic.
     * @param {string} topic
     * @return {string}
     */
    public static machineId(topic: string): string {
        return topic.substring(topic.lastIndexOf('/') + 1);
    }

    public static async stationOfScheduleKey(scheduleKey: string): Promise<(Station | null)> {
        return ((__stream) => __stream.length > 0 ? __stream[0] : null)(((await GemListUtil.toArraySync(MachineLine.STATIONS_$LI$()))).filter((station) => station.scheduleKey() === scheduleKey));
    }

    /**
     * Positions in line order: the machines of the line first, in line order, then all others in
     * registration order.
     * 
     * @param {IUMLPList} machineIds machine IDs in registration order
     * @return {int[]} for each of them its position, counted from 0
     */
    public static async linePositions(machineIds: IUMLPList<string>): Promise<number[]> {
        const order: IUMLPList<number> = <any>(new UMLPArrayList());
        for(let i: number = 0; i < machineIds.size(); i++) {{
            await order.add(i);
        };}
        order.sort(<any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0, arg1) =>  (funcInst['compare'] ? funcInst['compare'] : funcInst) .call(funcInst, arg0, arg1)})(Comparator<any>(async (i) => await MachineLine.rank((await machineIds.get(i)))))));
        const positions: number[] = (s => { let a=[]; while(s-->0) a.push(0); return a; })(machineIds.size());
        for(let position: number = 0; position < order.size(); position++) {{
            positions[await order.get(position)] = position;
        };}
        return positions;
    }

    static async rank(machineId: string): Promise<number> {
        for(let i: number = 0; i < MachineLine.STATIONS_$LI$().size(); i++) {{
            if ((await MachineLine.STATIONS_$LI$().get(i)).machineId() === machineId){
                return i;
            }
        };}
        return MachineLine.STATIONS_$LI$().size();
    }
}
MachineLine["__class"] = "dtps.machines.MachineLine";


export namespace MachineLine {

    /**
     * One machine of the line with the keys that identify it in schedules and run configurations.
     * @param {string} machineId
     * @param {string} scheduleKey
     * @param {string} slotKey
     * @class
     */
    export class Station {
        public __parent: any;
        __machineId: string;

        __scheduleKey: string;

        __slotKey: string;

        constructor(__parent: any) {
            this.__parent = __parent;
            if (this.__machineId === undefined) { this.__machineId = null; }
            if (this.__scheduleKey === undefined) { this.__scheduleKey = null; }
            if (this.__slotKey === undefined) { this.__slotKey = null; }
        }
    }
    Station["__class"] = "dtps.machines.MachineLine.Station";

}



