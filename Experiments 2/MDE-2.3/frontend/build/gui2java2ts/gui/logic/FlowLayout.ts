/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Which machine stands where on the machine flow (MON-4). Machines are told apart by their ID of SRS
 * Table 1.2, not by line index, which shifts when a machine of the line is not configured. Plain Java
 * that JSweet can transpile, testable on the JVM.
 * @class
 */
export class FlowLayout {
    public static SORTING_LINE: string = "SortingLine01";

    public static FIRST_GRIPPER: string = "VacuumGripper01";

    public static CONVEYOR_BELT: string = "ConveyorBelt01";

    public static SECOND_GRIPPER: string = "VacuumGripper02";

    public static MULTI_PROCESSING: string = "MultiProcessing01";

    public static HIGH_BAY: string = "HighBay01";

    /**
     * The machine with the ID, as a list of none or one, to iterate over in a view.
     * @param {MonitoringMachine[]} machines
     * @param {string} machineId
     * @return {MonitoringMachine[]}
     */
    public static async withMachineId(machines: Array<MonitoringMachine>, machineId: string): Promise<Array<MonitoringMachine>> {
        const found: Array<MonitoringMachine> = <any>([]);
        if (machines == null){
            return found;
        }
        for(let index = 0; index < machines.length; index++) {
            let machine = machines[index];
            {
                if (FlowLayout.machineId(machine.getMqttTopic()) === machineId){
                    /* add */(found.push(machine)>0);
                }
            }
        }
        return found;
    }

    /**
     * The machine ID is the last segment of a machine's topic.
     * @param {string} topic
     * @return {string}
     */
    public static machineId(topic: string): string {
        return topic.substring(topic.lastIndexOf("/") + 1);
    }
}
FlowLayout["__class"] = "gui.logic.FlowLayout";



