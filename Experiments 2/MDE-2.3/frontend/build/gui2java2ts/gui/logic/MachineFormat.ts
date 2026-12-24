/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MachineState } from 'dtps/MachineState';
import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';
import { MonitoringHighBay } from 'dtps/MonitoringHighBay';
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';
import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';
import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * How monitored machines are ordered and read out (MON-2, MON-3, interpretation I-15). Plain Java that
 * JSweet can transpile, testable on the JVM.
 * @class
 */
export class MachineFormat {
    public static async inLineOrder(machines: Array<MonitoringMachine>): Promise<Array<MonitoringMachine>> {
        const ordered: Array<MonitoringMachine> = <any>([]);
        if (machines == null){
            return ordered;
        }
        for(let index = 0; index < machines.length; index++) {
            let machine = machines[index];
            {
                let position: number = 0;
                while((position < /* size */(<number>ordered.length) && /* get */ordered[position].getLineIndex() < machine.getLineIndex())) {{
                    position++;
                }};
                /* add */ordered.splice(position, 0, machine);
            }
        }
        return ordered;
    }

    /**
     * The machine with the identifier, as a list of none or one, to iterate over in a view.
     * @param {MonitoringMachine[]} machines
     * @param {number} gemId
     * @return {MonitoringMachine[]}
     */
    public static async withId(machines: Array<MonitoringMachine>, gemId: number): Promise<Array<MonitoringMachine>> {
        const found: Array<MonitoringMachine> = <any>([]);
        if (machines == null || gemId == null){
            return found;
        }
        const id: number = gemId;
        for(let index = 0; index < machines.length; index++) {
            let machine = machines[index];
            {
                if (machine.getGemId() === id){
                    /* add */(found.push(machine)>0);
                }
            }
        }
        return found;
    }

    public static stateName(machine: MonitoringMachine): string {
        const state: MachineState = machine.getState();
        if (state === MachineState.RUNNING){
            return "RUNNING";
        }
        if (state === MachineState.UNINITIALIZED_IDLE){
            return "UNINITIALIZED_IDLE";
        }
        if (state === MachineState.INITIALIZED_IDLE){
            return "INITIALIZED_IDLE";
        }
        if (state === MachineState.UNINITIALIZED_ACTIVE){
            return "UNINITIALIZED_ACTIVE";
        }
        if (state === MachineState.INITIALIZED_ACTIVE){
            return "INITIALIZED_ACTIVE";
        }
        if (state === MachineState.ERROR){
            return "ERROR";
        }
        return "STOPPED";
    }

    /**
     * The labels of the detail rows below the state: the common ones and those of the machine type.
     * @param {MonitoringMachine} machine
     * @return {string[]}
     */
    public static async labels(machine: MonitoringMachine): Promise<Array<string>> {
        const labels: Array<string> = <any>([]);
        /* add */(labels.push("Display name")>0);
        /* add */(labels.push("Temperature")>0);
        /* add */(labels.push("RPM")>0);
        /* add */(labels.push("Last maintenance")>0);
        /* add */(labels.push("Maintenance due")>0);
        if (machine != null && machine instanceof <any>MonitoringSortingLine){
            /* add */(labels.push("Conveyor running")>0);
            /* add */(labels.push("Compressor running")>0);
            /* add */(labels.push("Red ejector")>0);
        } else if (machine != null && machine instanceof <any>MonitoringVacuumGripper){
            /* add */(labels.push("Vertical axis")>0);
            /* add */(labels.push("Rotation axis")>0);
            /* add */(labels.push("Arm axis")>0);
            /* add */(labels.push("Compressor")>0);
            /* add */(labels.push("Valve")>0);
            /* add */(labels.push("Rotation")>0);
            /* add */(labels.push("Height")>0);
            /* add */(labels.push("Forward")>0);
        } else if (machine != null && machine instanceof <any>MonitoringConveyorBelt){
            /* add */(labels.push("Conveyor direction")>0);
            /* add */(labels.push("Conveyor running")>0);
        } else if (machine != null && machine instanceof <any>MonitoringMultiProcessing){
            /* add */(labels.push("Conveyor running")>0);
            /* add */(labels.push("Oven inward")>0);
            /* add */(labels.push("Oven sensor")>0);
            /* add */(labels.push("Oven light")>0);
            /* add */(labels.push("Gripper to oven")>0);
            /* add */(labels.push("Turntable at vacuum position")>0);
            /* add */(labels.push("Rotating clockwise")>0);
            /* add */(labels.push("Turntable at saw position")>0);
            /* add */(labels.push("Saw")>0);
            /* add */(labels.push("Conveyor forward")>0);
            /* add */(labels.push("Compressor")>0);
        } else if (machine != null && machine instanceof <any>MonitoringHighBay){
            /* add */(labels.push("Moving down")>0);
            /* add */(labels.push("Moving up")>0);
            /* add */(labels.push("Cantilever forward")>0);
            /* add */(labels.push("Cantilever backward")>0);
        }
        return labels;
    }

    /**
     * The readable value of a row, an empty text for a label the machine does not have.
     * @param {MonitoringMachine} machine
     * @param {string} label
     * @return {string}
     */
    public static value(machine: MonitoringMachine, label: string): string {
        if (label === ("Display name")){
            return machine.getDisplayName();
        }
        if (label === ("Temperature")){
            return MachineFormat.twoDecimals(machine.getTemperature()) + " \u00b0C";
        }
        if (label === ("RPM")){
            return "" + machine.getRpm();
        }
        if (label === ("Last maintenance")){
            return machine.getLastMaintenance();
        }
        if (label === ("Maintenance due")){
            return machine.getMaintenanceDue();
        }
        if (machine != null && machine instanceof <any>MonitoringSortingLine){
            return MachineFormat.sortingLine(<MonitoringSortingLine>machine, label);
        }
        if (machine != null && machine instanceof <any>MonitoringVacuumGripper){
            return MachineFormat.gripper(<MonitoringVacuumGripper>machine, label);
        }
        if (machine != null && machine instanceof <any>MonitoringConveyorBelt){
            return MachineFormat.belt(<MonitoringConveyorBelt>machine, label);
        }
        if (machine != null && machine instanceof <any>MonitoringMultiProcessing){
            return MachineFormat.multiProcessing(<MonitoringMultiProcessing>machine, label);
        }
        if (machine != null && machine instanceof <any>MonitoringHighBay){
            return MachineFormat.highBay(<MonitoringHighBay>machine, label);
        }
        return "";
    }

    /**
     * A number with two decimals, built from whole hundredths.
     * @param {number} number
     * @return {string}
     */
    public static twoDecimals(number: number): string {
        const hundredths: number = Math.round(Math.abs(number) * 100);
        let digits: string = "" + hundredths;
        while((digits.length < 3)) {{
            digits = "0" + digits;
        }};
        const sign: string = number < 0 && hundredths > 0 ? "-" : "";
        return sign + digits.substring(0, digits.length - 2) + "." + digits.substring(digits.length - 2);
    }

    /*private*/ static sortingLine(m: MonitoringSortingLine, label: string): string {
        if (label === ("Conveyor running")){
            return MachineFormat.yesNo(m.isConveyorRunning());
        }
        if (label === ("Compressor running")){
            return MachineFormat.yesNo(m.isCompressorRunning());
        }
        if (label === ("Red ejector")){
            return MachineFormat.yesNo(m.isActRedEjector());
        }
        return "";
    }

    /*private*/ static gripper(m: MonitoringVacuumGripper, label: string): string {
        if (label === ("Vertical axis")){
            return MachineFormat.axis(m.isActVerticalUp(), "up", m.isActVerticalDown(), "down");
        }
        if (label === ("Rotation axis")){
            return MachineFormat.axis(m.isActRotRight(), "right", m.isActRotLeft(), "left");
        }
        if (label === ("Arm axis")){
            return MachineFormat.axis(m.isActArmOut(), "out", m.isActArmIn(), "in");
        }
        if (label === ("Compressor")){
            return MachineFormat.yesNo(m.isCompressorOn());
        }
        if (label === ("Valve")){
            return MachineFormat.yesNo(m.isValve());
        }
        if (label === ("Rotation")){
            return MachineFormat.twoDecimals(m.getRotation()) + "\u00b0";
        }
        if (label === ("Height")){
            return m.getHeight() + " mm";
        }
        if (label === ("Forward")){
            return m.getForward() + " mm";
        }
        return "";
    }

    /*private*/ static belt(m: MonitoringConveyorBelt, label: string): string {
        if (label === ("Conveyor direction")){
            return m.isForward() ? "forward" : "backward";
        }
        if (label === ("Conveyor running")){
            return MachineFormat.yesNo(m.isConveyorRunning());
        }
        return "";
    }

    /*private*/ static multiProcessing(m: MonitoringMultiProcessing, label: string): string {
        if (label === ("Conveyor running")){
            return MachineFormat.yesNo(m.isConveyorRunning());
        }
        if (label === ("Oven inward")){
            return MachineFormat.yesNo(m.isActOvenInward());
        }
        if (label === ("Oven sensor")){
            return MachineFormat.yesNo(m.isSensOven());
        }
        if (label === ("Oven light")){
            return MachineFormat.yesNo(m.isOvenLight());
        }
        if (label === ("Gripper to oven")){
            return MachineFormat.yesNo(m.isActGripperToOven());
        }
        if (label === ("Turntable at vacuum position")){
            return MachineFormat.yesNo(m.isSensTurntablePosVacuum());
        }
        if (label === ("Rotating clockwise")){
            return MachineFormat.yesNo(m.isActRotClockwise());
        }
        if (label === ("Turntable at saw position")){
            return MachineFormat.yesNo(m.isSensTurntablePosSaw());
        }
        if (label === ("Saw")){
            return MachineFormat.yesNo(m.isActSaw());
        }
        if (label === ("Conveyor forward")){
            return MachineFormat.yesNo(m.isConveyorForward());
        }
        if (label === ("Compressor")){
            return MachineFormat.yesNo(m.isCompressor());
        }
        return "";
    }

    /*private*/ static highBay(m: MonitoringHighBay, label: string): string {
        if (label === ("Moving down")){
            return MachineFormat.yesNo(m.isActDown());
        }
        if (label === ("Moving up")){
            return MachineFormat.yesNo(m.isActUp());
        }
        if (label === ("Cantilever forward")){
            return MachineFormat.yesNo(m.isActCantileverForward());
        }
        if (label === ("Cantilever backward")){
            return MachineFormat.yesNo(m.isActCantileverBackward());
        }
        return "";
    }

    /*private*/ static axis(first: boolean, firstName: string, second: boolean, secondName: string): string {
        if (first){
            return firstName;
        }
        return second ? secondName : "none";
    }

    /*private*/ static yesNo(value: boolean): string {
        return value ? "yes" : "no";
    }
}
MachineFormat["__class"] = "gui.logic.MachineFormat";



