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
import { SimulationRunBuilder } from 'ftdt/SimulationRunBuilder';

export class SimulationRunDeSerBuilder extends SimulationRunBuilder {
    public constructor(gemId: number) {
        super(gemId);
    }

    public paramsGem(gem: Gem<SimulationParameters>): SimulationRunDeSerBuilder {
        this._params = gem;
        return this;
    }

    public async resultsGemListIds(ids: IUMLPList<number>): Promise<SimulationRunDeSerBuilder> {
        await this._results._internal_add(this._results.size(), ids);
        return this;
    }

    /**
     * 
     * @param {string} value
     * @return {SimulationRunDeSerBuilder}
     */
    public name(value: string): SimulationRunDeSerBuilder {
        super.name(value);
        return this;
    }

    /**
     * 
     * @param {Date} value
     * @return {SimulationRunDeSerBuilder}
     */
    public timeCreated(value: Date): SimulationRunDeSerBuilder {
        super.timeCreated(value);
        return this;
    }

    /**
     * 
     * @param {Optional} value
     * @return {SimulationRunDeSerBuilder}
     */
    public timeEnded(value: (Date | null)): SimulationRunDeSerBuilder {
        super.timeEnded(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {SimulationRunDeSerBuilder}
     */
    public duration(value: number): SimulationRunDeSerBuilder {
        super.duration(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {SimulationRunDeSerBuilder}
     */
    public vectorG(value: number): SimulationRunDeSerBuilder {
        super.vectorG(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {SimulationRunDeSerBuilder}
     */
    public vectorMSortingLine01(value: number): SimulationRunDeSerBuilder {
        super.vectorMSortingLine01(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {SimulationRunDeSerBuilder}
     */
    public vectorMVacuumGripper02(value: number): SimulationRunDeSerBuilder {
        super.vectorMVacuumGripper02(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {SimulationRunDeSerBuilder}
     */
    public vectorMConveyorBelt01(value: number): SimulationRunDeSerBuilder {
        super.vectorMConveyorBelt01(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {SimulationRunDeSerBuilder}
     */
    public vectorMVacuumGripper01(value: number): SimulationRunDeSerBuilder {
        super.vectorMVacuumGripper01(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {SimulationRunDeSerBuilder}
     */
    public vectorMMultiProcessing01(value: number): SimulationRunDeSerBuilder {
        super.vectorMMultiProcessing01(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {SimulationRunDeSerBuilder}
     */
    public vectorMHighBay01(value: number): SimulationRunDeSerBuilder {
        super.vectorMHighBay01(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {SimulationRunDeSerBuilder}
     */
    public expectedPackages(value: number): SimulationRunDeSerBuilder {
        super.expectedPackages(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {SimulationRunDeSerBuilder}
     */
    public generatedPackages(value: number): SimulationRunDeSerBuilder {
        super.generatedPackages(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {SimulationRunDeSerBuilder}
     */
    public estimatedThroughput(value: number): SimulationRunDeSerBuilder {
        super.estimatedThroughput(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {SimulationRunDeSerBuilder}
     */
    public realThroughput(value: number): SimulationRunDeSerBuilder {
        super.realThroughput(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {SimulationRunDeSerBuilder}
     */
    public estimatedTimePerPackage(value: number): SimulationRunDeSerBuilder {
        super.estimatedTimePerPackage(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {SimulationRunDeSerBuilder}
     */
    public realTimePerPackage(value: number): SimulationRunDeSerBuilder {
        super.realTimePerPackage(value);
        return this;
    }

    /**
     * 
     * @param {IUMLPList} value
     * @return {SimulationRunDeSerBuilder}
     */
    public packagesPerHour(value: IUMLPList<number>): SimulationRunDeSerBuilder {
        super.packagesPerHour(value);
        return this;
    }

    /**
     * 
     * @param {number} value
     * @return {SimulationRunDeSerBuilder}
     */
    public totalEnergy(value: number): SimulationRunDeSerBuilder {
        super.totalEnergy(value);
        return this;
    }

    /**
     * 
     * @param {IUMLPList} value
     * @return {SimulationRunDeSerBuilder}
     */
    public energySeries(value: IUMLPList<number>): SimulationRunDeSerBuilder {
        super.energySeries(value);
        return this;
    }

    /**
     * 
     * @param {IUMLPList} value
     * @return {SimulationRunDeSerBuilder}
     */
    public energySeriesMinutes(value: IUMLPList<number>): SimulationRunDeSerBuilder {
        super.energySeriesMinutes(value);
        return this;
    }

    /**
     * 
     * @param {boolean} value
     * @return {SimulationRunDeSerBuilder}
     */
    public running(value: boolean): SimulationRunDeSerBuilder {
        super.running(value);
        return this;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "SimulationRunDeSer";
}
SimulationRunDeSerBuilder["__class"] = "ftdt.SimulationRunDeSerBuilder";
SimulationRunDeSerBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { SimulationParameters } from 'ftdt/SimulationParameters';


import { MachineResult } from 'ftdt/MachineResult';

