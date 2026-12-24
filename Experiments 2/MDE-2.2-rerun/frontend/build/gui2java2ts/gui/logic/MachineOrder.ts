/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The orders in which the UI lists machines. Each method returns a new list. JSweet-safe.
 * @class
 */
export class MachineOrder {
    /**
     * By the stored position in line order (I-14).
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
                while((position < /* size */(<number>sorted.length) && /* get */sorted[position].getLineIndex() < machine.getLineIndex())) {{
                    position++;
                }};
                /* add */sorted.splice(position, 0, machine);
            }
        }
        return sorted;
    }

    /**
     * By the position in the machine configuration.
     * @param {MonitoringMachine[]} machines
     * @return {MonitoringMachine[]}
     */
    public static async inRegistrationOrder(machines: Array<MonitoringMachine>): Promise<Array<MonitoringMachine>> {
        const sorted: Array<MonitoringMachine> = <any>([]);
        if (machines == null){
            return sorted;
        }
        for(let index = 0; index < machines.length; index++) {
            let machine = machines[index];
            {
                let position: number = 0;
                while((position < /* size */(<number>sorted.length) && /* get */sorted[position].getRegistrationIndex() < machine.getRegistrationIndex())) {{
                    position++;
                }};
                /* add */sorted.splice(position, 0, machine);
            }
        }
        return sorted;
    }

    /**
     * The machine at a position in line order (I-14), or null if no machine holds that position.
     * @param {MonitoringMachine[]} machines
     * @param {number} linePosition
     * @return {MonitoringMachine}
     */
    public static async atLinePosition(machines: Array<MonitoringMachine>, linePosition: number): Promise<MonitoringMachine> {
        if (machines == null){
            return null;
        }
        for(let index = 0; index < machines.length; index++) {
            let machine = machines[index];
            {
                if (machine.getLineIndex() === linePosition){
                    return machine;
                }
            }
        }
        return null;
    }

    /**
     * The first {@link UiConstants#PREVIEW_COUNT} machines in registration order.
     * @param {MonitoringMachine[]} machines
     * @return {MonitoringMachine[]}
     */
    public static async preview(machines: Array<MonitoringMachine>): Promise<Array<MonitoringMachine>> {
        const registered: Array<MonitoringMachine> = (await GemListUtil.toArraySync(await MachineOrder.inRegistrationOrder(machines)));
        const first: Array<MonitoringMachine> = <any>([]);
        for(let i: number = 0; i < /* size */(<number>registered.length) && i < UiConstants.PREVIEW_COUNT; i++) {{
            /* add */(first.push(/* get */registered[i])>0);
        };}
        return first;
    }
}
MachineOrder["__class"] = "gui.logic.MachineOrder";




import { UiConstants } from './UiConstants';

