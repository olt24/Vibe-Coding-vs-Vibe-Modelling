/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GlobalStats } from 'dtps/GlobalStats';
import { MachineState } from 'dtps/MachineState';
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { DashboardText } from '../logic/DashboardText';
import { MachineOrder } from '../logic/MachineOrder';
import { UiConstants } from '../logic/UiConstants';
import { DashboardTOP } from './DashboardTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { DashboardComponent, config } from 'gui/dashboard/DashboardComponent';
import { OnDestroy } from '@angular/core';
import { GemListUtil } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';

@Component({
    standalone: true,
    imports: [...config.imports],
    selector: config.selector,
    templateUrl: config.templateUrl,
    styles: config.styles,
    styleUrls: [...config.styleUrls]
})
/**
 * The home dashboard. The lists of machines it shows are replaced only when their content
 * changes, because the view asks on every redraw and would otherwise rebuild its entries.
 * @class
 * @extends DashboardTOP
 */
export class Dashboard extends DashboardComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.dashboard.Dashboard" + this.uniqueIdentifier);
    }

    /*private*/ stripMachines: Array<MonitoringMachine>;

    /*private*/ previewMachines: Array<MonitoringMachine>;

    /*private*/ selection: Array<MonitoringMachine>;

    /**
     * 
     */
    public async init() {
        this.setDetailsOpenInternal(false);
        this.setSelectedTopicInternal("");
        await super.init();
    }

    /**
     * The health score, unknown (-1) while the statistics are not loaded.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {number}
     * @private
     */
    /*private*/ async healthScore(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<number> {
        let score: number = -1;
        if ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats"))) != null){
            for (let statistics of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats"))))) {
                __regObsToDomainObj(statistics);
                {
                    score = statistics.getHealthScore();
                }
            }
        }
        return score;
    }

    public async getHealthText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return DashboardText.healthText((await this.healthScore(__regObsToDomainObj, __regObsToStateVar)));
    }

    public async isHealthGood(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return DashboardText.isGood((await this.healthScore(__regObsToDomainObj, __regObsToStateVar)));
    }

    public async isHealthFair(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return DashboardText.isFair((await this.healthScore(__regObsToDomainObj, __regObsToStateVar)));
    }

    public async isHealthPoor(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return DashboardText.isPoor((await this.healthScore(__regObsToDomainObj, __regObsToStateVar)));
    }

    /**
     * The CO2 total in g; empty while the statistics are not loaded.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getCo2Text(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        let text: string = "";
        if ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats"))) != null){
            for (let statistics of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats"))))) {
                __regObsToDomainObj(statistics);
                {
                    text = DashboardText.grams(statistics.getTotalCo2Emissions());
                }
            }
        }
        return text;
    }

    /**
     * The energy total in kWh; empty while the statistics are not loaded.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getEnergyText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        let text: string = "";
        if ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats"))) != null){
            for (let statistics of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats"))))) {
                __regObsToDomainObj(statistics);
                {
                    text = DashboardText.kilowattHours(statistics.getTotalEnergyConsumption());
                }
            }
        }
        return text;
    }

    public async getStripMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        const sorted: Array<MonitoringMachine> = (await GemListUtil.toArraySync(await MachineOrder.inLineOrder((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))))));
        if (!await MachineOrder.sameMachines(sorted, this.stripMachines)){
            this.stripMachines = sorted;
        }
        return this.stripMachines;
    }

    public async getPreviewMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        const first: Array<MonitoringMachine> = (await GemListUtil.toArraySync(await MachineOrder.firstRegistered((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), UiConstants.PREVIEW_COUNT)));
        if (!await MachineOrder.sameMachines(first, this.previewMachines)){
            this.previewMachines = first;
        }
        return this.previewMachines;
    }

    /**
     * The machine of the dialog, none or one.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MonitoringMachine[]}
     */
    public async getSelection(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        const chosen: Array<MonitoringMachine> = (await GemListUtil.toArraySync(await MachineOrder.withTopic((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToStateVar(this.getSelectedTopic(__regObsToDomainObj, __regObsToStateVar), "_selectedTopic"))));
        if (!await MachineOrder.sameMachines(chosen, this.selection)){
            this.selection = chosen;
        }
        return this.selection;
    }

    public isActive(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(machine);
        return machine.getState() === MachineState.RUNNING;
    }

    public openDetails(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(machine);
        return (event) => {
            this.setSelectedTopic(machine.getMqttTopic());
            this.setDetailsOpen(true);
        };
    }

    public closeDetails(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setDetailsOpen(false);
    }

    constructor() {
        super();
        this.stripMachines = <any>([]);
        this.previewMachines = <any>([]);
        this.selection = <any>([]);
    }
}
Dashboard["__class"] = "gui.dashboard.Dashboard";
Dashboard["__interfaces"] = ["dtps.DtpsObserver"];




