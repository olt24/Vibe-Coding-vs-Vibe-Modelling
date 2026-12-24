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
 * The readable form of a monitored machine's values (SRS MON-3, Interpretation I-15 of
 * PLAN.md). Plain Java that also runs in the browser: no streams, no String.format.
 * @class
 */
export class MachineText {
    static TEMPERATURE: string = "Temperature";

    static RPM: string = "RPM";

    static LAST_MAINTENANCE: string = "Last maintenance";

    static MAINTENANCE_DUE: string = "Maintenance due";

    static CONVEYOR_RUNNING: string = "Conveyor running";

    /**
     * The name of a state. Joining an enum onto a text gives its number in the browser, so
     * every name is spelled out.
     * @param {MachineState} state
     * @return {string}
     */
    public static stateName(state: MachineState): string {
        if (state === MachineState.STOPPED){
            return "STOPPED";
        }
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
        return "";
    }

    public static yesNo(value: boolean): string {
        return value ? "yes" : "no";
    }

    /**
     * The direction of the conveyor belt, from its attribute {@code forward}.
     * @param {boolean} forward
     * @return {string}
     */
    public static direction(forward: boolean): string {
        return forward ? "forward" : "backward";
    }

    /**
     * One gripper axis from its two signals; the first wins if both are set.
     * @param {boolean} first
     * @param {boolean} second
     * @param {string} firstName
     * @param {string} secondName
     * @return {string}
     */
    public static axis(first: boolean, second: boolean, firstName: string, secondName: string): string {
        if (first){
            return firstName;
        }
        return second ? secondName : "none";
    }

    /**
     * The number rounded to two decimals, always with both of them.
     * @param {number} value
     * @return {string}
     */
    public static twoDecimals(value: number): string {
        const hundredths: number = Math.round(Math.abs(value) * 100);
        const rest: number = hundredths % 100;
        const whole: number = Math.round((hundredths - rest) / 100.0);
        const sign: string = value < 0 && hundredths > 0 ? "-" : "";
        return sign + whole + "." + (rest < 10 ? "0" : "") + rest;
    }

    public static celsius(value: number): string {
        return MachineText.twoDecimals(value) + " \u00b0C";
    }

    public static degrees(value: number): string {
        return MachineText.twoDecimals(value) + "\u00b0";
    }

    public static millimetres(value: number): string {
        return value + " mm";
    }

    /**
     * The labels of a machine's details below its name and state, in the order shown: the
     * values every machine has, then those of its type (SRS Table 3.1).
     * @param {MonitoringMachine} machine
     * @return {string[]}
     */
    public static async detailLabels(machine: MonitoringMachine): Promise<Array<string>> {
        const labels: Array<string> = <any>([]);
        /* add */(labels.push(MachineText.TEMPERATURE)>0);
        /* add */(labels.push(MachineText.RPM)>0);
        /* add */(labels.push(MachineText.LAST_MAINTENANCE)>0);
        /* add */(labels.push(MachineText.MAINTENANCE_DUE)>0);
        if (machine != null && machine instanceof <any>MonitoringSortingLine){
            await MachineText.add(labels, MachineText.CONVEYOR_RUNNING, "Compressor running", "Red ejector");
        } else if (machine != null && machine instanceof <any>MonitoringVacuumGripper){
            await MachineText.add(labels, "Vertical axis", "Rotation axis", "Arm axis", "Compressor on", "Valve", "Rotation", "Height", "Forward");
        } else if (machine != null && machine instanceof <any>MonitoringConveyorBelt){
            await MachineText.add(labels, "Direction", MachineText.CONVEYOR_RUNNING);
        } else if (machine != null && machine instanceof <any>MonitoringMultiProcessing){
            await MachineText.add(labels, MachineText.CONVEYOR_RUNNING, "Oven inward", "Oven sensor", "Oven light", "Gripper to oven", "Turntable at vacuum position", "Rotating clockwise", "Turntable at saw position", "Saw", "Conveyor forward", "Compressor");
        } else if (machine != null && machine instanceof <any>MonitoringHighBay){
            await MachineText.add(labels, "Down", "Up", "Cantilever forward", "Cantilever backward");
        }
        return labels;
    }

    /**
     * The readable value shown beside a label of {@link #detailLabels}.
     * @param {MonitoringMachine} machine
     * @param {string} label
     * @return {string}
     */
    public static detailValue(machine: MonitoringMachine, label: string): string {
        if (label === MachineText.TEMPERATURE){
            return MachineText.celsius(machine.getTemperature());
        }
        if (label === MachineText.RPM){
            return "" + machine.getRpm();
        }
        if (label === MachineText.LAST_MAINTENANCE){
            return machine.getLastMaintenance();
        }
        if (label === MachineText.MAINTENANCE_DUE){
            return machine.getMaintenanceDue();
        }
        if (machine != null && machine instanceof <any>MonitoringSortingLine){
            return MachineText.sortingLine(<MonitoringSortingLine>machine, label);
        }
        if (machine != null && machine instanceof <any>MonitoringVacuumGripper){
            return MachineText.vacuumGripper(<MonitoringVacuumGripper>machine, label);
        }
        if (machine != null && machine instanceof <any>MonitoringConveyorBelt){
            return MachineText.conveyorBelt(<MonitoringConveyorBelt>machine, label);
        }
        if (machine != null && machine instanceof <any>MonitoringMultiProcessing){
            return MachineText.multiProcessing(<MonitoringMultiProcessing>machine, label);
        }
        if (machine != null && machine instanceof <any>MonitoringHighBay){
            return MachineText.highBay(<MonitoringHighBay>machine, label);
        }
        return "";
    }

    /*private*/ static sortingLine(m: MonitoringSortingLine, label: string): string {
        if (label === MachineText.CONVEYOR_RUNNING){
            return MachineText.yesNo(m.isConveyorRunning());
        }
        if (label === ("Compressor running")){
            return MachineText.yesNo(m.isCompressorRunning());
        }
        return label === ("Red ejector") ? MachineText.yesNo(m.isActRedEjector()) : "";
    }

    /*private*/ static vacuumGripper(m: MonitoringVacuumGripper, label: string): string {
        if (label === ("Vertical axis")){
            return MachineText.axis(m.isActVerticalUp(), m.isActVerticalDown(), "up", "down");
        }
        if (label === ("Rotation axis")){
            return MachineText.axis(m.isActRotRight(), m.isActRotLeft(), "right", "left");
        }
        if (label === ("Arm axis")){
            return MachineText.axis(m.isActArmOut(), m.isActArmIn(), "out", "in");
        }
        if (label === ("Compressor on")){
            return MachineText.yesNo(m.isCompressorOn());
        }
        if (label === ("Valve")){
            return MachineText.yesNo(m.isValve());
        }
        if (label === ("Rotation")){
            return MachineText.degrees(m.getRotation());
        }
        if (label === ("Height")){
            return MachineText.millimetres(m.getHeight());
        }
        return label === ("Forward") ? MachineText.millimetres(m.getForward()) : "";
    }

    /*private*/ static conveyorBelt(m: MonitoringConveyorBelt, label: string): string {
        if (label === ("Direction")){
            return MachineText.direction(m.isForward());
        }
        return label === MachineText.CONVEYOR_RUNNING ? MachineText.yesNo(m.isConveyorRunning()) : "";
    }

    /*private*/ static multiProcessing(m: MonitoringMultiProcessing, label: string): string {
        if (label === MachineText.CONVEYOR_RUNNING){
            return MachineText.yesNo(m.isConveyorRunning());
        }
        if (label === ("Oven inward")){
            return MachineText.yesNo(m.isActOvenInward());
        }
        if (label === ("Oven sensor")){
            return MachineText.yesNo(m.isSensOven());
        }
        if (label === ("Oven light")){
            return MachineText.yesNo(m.isOvenLight());
        }
        if (label === ("Gripper to oven")){
            return MachineText.yesNo(m.isActGripperToOven());
        }
        if (label === ("Turntable at vacuum position")){
            return MachineText.yesNo(m.isSensTurntablePosVacuum());
        }
        if (label === ("Rotating clockwise")){
            return MachineText.yesNo(m.isActRotClockwise());
        }
        if (label === ("Turntable at saw position")){
            return MachineText.yesNo(m.isSensTurntablePosSaw());
        }
        if (label === ("Saw")){
            return MachineText.yesNo(m.isActSaw());
        }
        if (label === ("Conveyor forward")){
            return MachineText.yesNo(m.isConveyorForward());
        }
        return label === ("Compressor") ? MachineText.yesNo(m.isCompressor()) : "";
    }

    /*private*/ static highBay(m: MonitoringHighBay, label: string): string {
        if (label === ("Down")){
            return MachineText.yesNo(m.isActDown());
        }
        if (label === ("Up")){
            return MachineText.yesNo(m.isActUp());
        }
        if (label === ("Cantilever forward")){
            return MachineText.yesNo(m.isActCantileverForward());
        }
        return label === ("Cantilever backward") ? MachineText.yesNo(m.isActCantileverBackward()) : "";
    }

    /*private*/ static async add(labels: Array<string>, ...more: string[]) {
        for(let index = 0; index < more.length; index++) {
            let label = more[index];
            {
                /* add */(labels.push(label)>0);
            }
        }
    }
}
MachineText["__class"] = "gui.logic.MachineText";



