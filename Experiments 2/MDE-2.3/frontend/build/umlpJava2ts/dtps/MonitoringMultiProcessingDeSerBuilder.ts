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
import { MonitoringMultiProcessingBuilder } from 'dtps/MonitoringMultiProcessingBuilder';

export class MonitoringMultiProcessingDeSerBuilder extends MonitoringMultiProcessingBuilder {
    public constructor(gemId: number) {
        super(gemId);
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public conveyorRunning(value: boolean): MonitoringMultiProcessingDeSerBuilder {
        super.conveyorRunning(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public actOvenInward(value: boolean): MonitoringMultiProcessingDeSerBuilder {
        super.actOvenInward(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public sensOven(value: boolean): MonitoringMultiProcessingDeSerBuilder {
        super.sensOven(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public ovenLight(value: boolean): MonitoringMultiProcessingDeSerBuilder {
        super.ovenLight(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public actGripperToOven(value: boolean): MonitoringMultiProcessingDeSerBuilder {
        super.actGripperToOven(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public sensTurntablePosVacuum(value: boolean): MonitoringMultiProcessingDeSerBuilder {
        super.sensTurntablePosVacuum(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public actRotClockwise(value: boolean): MonitoringMultiProcessingDeSerBuilder {
        super.actRotClockwise(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public sensTurntablePosSaw(value: boolean): MonitoringMultiProcessingDeSerBuilder {
        super.sensTurntablePosSaw(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public actSaw(value: boolean): MonitoringMultiProcessingDeSerBuilder {
        super.actSaw(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public conveyorForward(value: boolean): MonitoringMultiProcessingDeSerBuilder {
        super.conveyorForward(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public compressor(value: boolean): MonitoringMultiProcessingDeSerBuilder {
        super.compressor(value);
        return this;
    }

    /**
     * 
     * @param {string} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public name(value: string): MonitoringMultiProcessingDeSerBuilder {
        super.name(value);
        return this;
    }

    /**
     * 
     * @param {string} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public displayName(value: string): MonitoringMultiProcessingDeSerBuilder {
        super.displayName(value);
        return this;
    }

    /**
     * 
     * @param {string} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public mqttTopic(value: string): MonitoringMultiProcessingDeSerBuilder {
        super.mqttTopic(value);
        return this;
    }

    /**
     * 
     * @param {MachineState} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public state(value: MachineState): MonitoringMultiProcessingDeSerBuilder {
        super.state(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public temperature(value: number): MonitoringMultiProcessingDeSerBuilder {
        super.temperature(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public rpm(value: number): MonitoringMultiProcessingDeSerBuilder {
        super.rpm(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public co2PerEvent(value: number): MonitoringMultiProcessingDeSerBuilder {
        super.co2PerEvent(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public electricityKwhPerEvent(value: number): MonitoringMultiProcessingDeSerBuilder {
        super.electricityKwhPerEvent(value);
        return this;
    }

    /**
     * 
     * @param {string} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public lastMaintenance(value: string): MonitoringMultiProcessingDeSerBuilder {
        super.lastMaintenance(value);
        return this;
    }

    /**
     * 
     * @param {string} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public maintenanceDue(value: string): MonitoringMultiProcessingDeSerBuilder {
        super.maintenanceDue(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public registrationIndex(value: number): MonitoringMultiProcessingDeSerBuilder {
        super.registrationIndex(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {MonitoringMultiProcessingDeSerBuilder}
     */
    public lineIndex(value: number): MonitoringMultiProcessingDeSerBuilder {
        super.lineIndex(value);
        return this;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "MonitoringMultiProcessingDeSer";
}
MonitoringMultiProcessingDeSerBuilder["__class"] = "dtps.MonitoringMultiProcessingDeSerBuilder";
MonitoringMultiProcessingDeSerBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

