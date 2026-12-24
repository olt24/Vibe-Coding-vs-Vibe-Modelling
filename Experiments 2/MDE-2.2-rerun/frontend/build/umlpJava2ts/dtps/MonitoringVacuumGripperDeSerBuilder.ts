/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { MonitoringVacuumGripperBuilder } from 'dtps/MonitoringVacuumGripperBuilder';

export class MonitoringVacuumGripperDeSerBuilder extends MonitoringVacuumGripperBuilder {
    public constructor(gemId: number) {
        super(gemId);
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public actVerticalUp(value: boolean): MonitoringVacuumGripperDeSerBuilder {
        super.actVerticalUp(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public actVerticalDown(value: boolean): MonitoringVacuumGripperDeSerBuilder {
        super.actVerticalDown(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public actRotRight(value: boolean): MonitoringVacuumGripperDeSerBuilder {
        super.actRotRight(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public actRotLeft(value: boolean): MonitoringVacuumGripperDeSerBuilder {
        super.actRotLeft(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public actArmOut(value: boolean): MonitoringVacuumGripperDeSerBuilder {
        super.actArmOut(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public actArmIn(value: boolean): MonitoringVacuumGripperDeSerBuilder {
        super.actArmIn(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public compressorOn(value: boolean): MonitoringVacuumGripperDeSerBuilder {
        super.compressorOn(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public valve(value: boolean): MonitoringVacuumGripperDeSerBuilder {
        super.valve(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public rotation(value: number): MonitoringVacuumGripperDeSerBuilder {
        super.rotation(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public height(value: number): MonitoringVacuumGripperDeSerBuilder {
        super.height(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public forward(value: number): MonitoringVacuumGripperDeSerBuilder {
        super.forward(value);
        return this;
    }

    /**
     * 
     * @param {string} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public name(value: string): MonitoringVacuumGripperDeSerBuilder {
        super.name(value);
        return this;
    }

    /**
     * 
     * @param {string} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public displayName(value: string): MonitoringVacuumGripperDeSerBuilder {
        super.displayName(value);
        return this;
    }

    /**
     * 
     * @param {string} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public mqttTopic(value: string): MonitoringVacuumGripperDeSerBuilder {
        super.mqttTopic(value);
        return this;
    }

    /**
     * 
     * @param {MachineState} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public state(value: MachineState): MonitoringVacuumGripperDeSerBuilder {
        super.state(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public temperature(value: number): MonitoringVacuumGripperDeSerBuilder {
        super.temperature(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public rpm(value: number): MonitoringVacuumGripperDeSerBuilder {
        super.rpm(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public co2PerEvent(value: number): MonitoringVacuumGripperDeSerBuilder {
        super.co2PerEvent(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public electricityKwhPerEvent(value: number): MonitoringVacuumGripperDeSerBuilder {
        super.electricityKwhPerEvent(value);
        return this;
    }

    /**
     * 
     * @param {string} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public lastMaintenance(value: string): MonitoringVacuumGripperDeSerBuilder {
        super.lastMaintenance(value);
        return this;
    }

    /**
     * 
     * @param {string} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public maintenanceDue(value: string): MonitoringVacuumGripperDeSerBuilder {
        super.maintenanceDue(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public registrationIndex(value: number): MonitoringVacuumGripperDeSerBuilder {
        super.registrationIndex(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {MonitoringVacuumGripperDeSerBuilder}
     */
    public lineIndex(value: number): MonitoringVacuumGripperDeSerBuilder {
        super.lineIndex(value);
        return this;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "MonitoringVacuumGripperDeSer";
}
MonitoringVacuumGripperDeSerBuilder["__class"] = "dtps.MonitoringVacuumGripperDeSerBuilder";
MonitoringVacuumGripperDeSerBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

