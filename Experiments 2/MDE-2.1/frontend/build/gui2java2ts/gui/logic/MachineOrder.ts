/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Line order for the browser (SRS Table 1.2, Interpretation I-14): the six machines of the
 * table first, any further ones in registration order. The backend's MachineRegistry holds
 * the same list; a test keeps the two in step.
 * @class
 */
export class MachineOrder {
    static LINE_ORDER: string[]; public static LINE_ORDER_$LI$(): string[] { if (MachineOrder.LINE_ORDER == null) { MachineOrder.LINE_ORDER = ["SortingLine01", "VacuumGripper01", "ConveyorBelt01", "VacuumGripper02", "MultiProcessing01", "HighBay01"]; }  return MachineOrder.LINE_ORDER; }

    /**
     * A new list of the machines in line order; the given list is not changed.
     * @param {MonitoringMachine[]} machines
     * @return {MonitoringMachine[]}
     */
    public static async inLineOrder(machines: Array<MonitoringMachine>): Promise<Array<MonitoringMachine>> {
        const sorted: Array<MonitoringMachine> = <any>([]);
        if (machines == null){
            return sorted;
        }
        for(let index = 0; index < machines.length; index++) {
            let machine = machines[index];
            {
                let position: number = 0;
                while((position < /* size */(<number>sorted.length) && !MachineOrder.comesBefore(machine, /* get */sorted[position]))) {{
                    position++;
                }};
                /* add */sorted.splice(position, 0, machine);
            }
        }
        return sorted;
    }

    /**
     * The first machines in registration order, the order of the machine configuration (SRS
     * Table 3.2); fewer if there are not that many. The given list is not changed.
     * @param {MonitoringMachine[]} machines
     * @param {number} count
     * @return {MonitoringMachine[]}
     */
    public static async firstRegistered(machines: Array<MonitoringMachine>, count: number): Promise<Array<MonitoringMachine>> {
        const sorted: Array<MonitoringMachine> = <any>([]);
        if (machines == null){
            return sorted;
        }
        for(let index = 0; index < machines.length; index++) {
            let machine = machines[index];
            {
                let position: number = 0;
                while((position < /* size */(<number>sorted.length) && /* get */sorted[position].getRegistrationOrder() < machine.getRegistrationOrder())) {{
                    position++;
                }};
                /* add */sorted.splice(position, 0, machine);
            }
        }
        const first: Array<MonitoringMachine> = <any>([]);
        for(let i: number = 0; i < /* size */(<number>sorted.length) && i < count; i++) {{
            /* add */(first.push(/* get */sorted[i])>0);
        };}
        return first;
    }

    /**
     * The machine with this MQTT topic: a list of none or one, as a view iterates over it.
     * @param {MonitoringMachine[]} machines
     * @param {string} topic
     * @return {MonitoringMachine[]}
     */
    public static async withTopic(machines: Array<MonitoringMachine>, topic: string): Promise<Array<MonitoringMachine>> {
        const chosen: Array<MonitoringMachine> = <any>([]);
        if (machines == null){
            return chosen;
        }
        for(let index = 0; index < machines.length; index++) {
            let machine = machines[index];
            {
                if (machine.getMqttTopic() === topic){
                    /* add */(chosen.push(machine)>0);
                }
            }
        }
        return chosen;
    }

    /**
     * The machine ID at a position of the line, 0 to 5, in the order of SRS Table 1.2.
     * @param {number} position
     * @return {string}
     */
    public static lineId(position: number): string {
        return MachineOrder.LINE_ORDER_$LI$()[position];
    }

    /**
     * The machine with this machine ID: a list of none or one.
     * @param {MonitoringMachine[]} machines
     * @param {string} machineId
     * @return {MonitoringMachine[]}
     */
    public static async withMachineId(machines: Array<MonitoringMachine>, machineId: string): Promise<Array<MonitoringMachine>> {
        const chosen: Array<MonitoringMachine> = <any>([]);
        if (machines == null){
            return chosen;
        }
        for(let index = 0; index < machines.length; index++) {
            let machine = machines[index];
            {
                if (MachineOrder.machineIdOf(machine) === machineId){
                    /* add */(chosen.push(machine)>0);
                }
            }
        }
        return chosen;
    }

    /**
     * Whether both lists hold the same machine objects in the same order.
     * @param {MonitoringMachine[]} first
     * @param {MonitoringMachine[]} second
     * @return {boolean}
     */
    public static async sameMachines(first: Array<MonitoringMachine>, second: Array<MonitoringMachine>): Promise<boolean> {
        if (/* size */(<number>first.length) !== /* size */(<number>second.length)){
            return false;
        }
        for(let i: number = 0; i < /* size */(<number>first.length); i++) {{
            if (/* get */first[i] !== /* get */second[i]){
                return false;
            }
        };}
        return true;
    }

    /*private*/ static comesBefore(machine: MonitoringMachine, other: MonitoringMachine): boolean {
        const index: number = MachineOrder.lineIndex(machine);
        const otherIndex: number = MachineOrder.lineIndex(other);
        if (index !== otherIndex){
            return index < otherIndex;
        }
        return machine.getRegistrationOrder() < other.getRegistrationOrder();
    }

    /**
     * The machine ID: the last segment of the topic.
     * @param {MonitoringMachine} machine
     * @return {string}
     * @private
     */
    /*private*/ static machineIdOf(machine: MonitoringMachine): string {
        const topic: string = machine.getMqttTopic();
        return topic.substring(topic.lastIndexOf("/") + 1);
    }

    /**
     * The position of the machine ID in the line; behind all six if unknown.
     * @param {MonitoringMachine} machine
     * @return {number}
     * @private
     */
    /*private*/ static lineIndex(machine: MonitoringMachine): number {
        const machineId: string = MachineOrder.machineIdOf(machine);
        for(let i: number = 0; i < MachineOrder.LINE_ORDER_$LI$().length; i++) {{
            if (MachineOrder.LINE_ORDER_$LI$()[i] === machineId){
                return i;
            }
        };}
        return MachineOrder.LINE_ORDER_$LI$().length;
    }
}
MachineOrder["__class"] = "gui.logic.MachineOrder";



