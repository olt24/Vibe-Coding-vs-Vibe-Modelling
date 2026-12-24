/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimPackage } from 'ftdt/SimPackage';
import { SimulationService } from 'ftdt/SimulationService';
import { StartRun } from 'ftdt/commands/StartRun';
import { StopRun } from 'ftdt/commands/StopRun';
import { CommandManager } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { SimulationTOP } from './SimulationTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { SimulationComponent, config } from 'gui/SimulationComponent';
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
 * The simulation page (SRS SIM-1 to SIM-4): the parameters of a run in a form, Start and Stop
 * buttons and the state the backend reports. The form values are page-local strings and are not
 * stored; the form is a view of them. Start sends the command only for a valid form, the
 * backend validates again and answers a rejection in the status message.
 * @class
 * @extends SimulationTOP
 */
export class Simulation extends SimulationComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.Simulation" + this.uniqueIdentifier);
    }

    /*private*/ async multipliers(m1: string, m2: string, m3: string, m4: string, m5: string, m6: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const list: Array<string> = <any>([]);
        /* add */(list.push(m1)>0);
        /* add */(list.push(m2)>0);
        /* add */(list.push(m3)>0);
        /* add */(list.push(m4)>0);
        /* add */(list.push(m5)>0);
        /* add */(list.push(m6)>0);
        return list;
    }

    /*private*/ async formValid(days: string, hours: string, minutes: string, speed: string, interval: string, m1: string, m2: string, m3: string, m4: string, m5: string, m6: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await SimulationFormLogic.isFormValid(days, hours, minutes, speed, interval, (await GemListUtil.toArraySync((await this.multipliers(m1, m2, m3, m4, m5, m6, __regObsToDomainObj, __regObsToStateVar)))));
    }

    /**
     * Restore defaults: all eleven values at once.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public restoreDefaults(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (v) => {
            this.setDays(SimulationFormLogic.DEFAULT_DAYS);
            this.setHours(SimulationFormLogic.DEFAULT_HOURS);
            this.setMinutes(SimulationFormLogic.DEFAULT_MINUTES);
            this.setSpeedMultiplier(SimulationFormLogic.DEFAULT_SPEED);
            this.setPackageGenerationInterval(SimulationFormLogic.DEFAULT_INTERVAL);
            this.setMSortingLine01(SimulationFormLogic.DEFAULT_MULTIPLIER);
            this.setMVacuumGripper02(SimulationFormLogic.DEFAULT_MULTIPLIER);
            this.setMConveyorBelt01(SimulationFormLogic.DEFAULT_MULTIPLIER);
            this.setMVacuumGripper01(SimulationFormLogic.DEFAULT_MULTIPLIER);
            this.setMMultiProcessing01(SimulationFormLogic.DEFAULT_MULTIPLIER);
            this.setMHighBay01(SimulationFormLogic.DEFAULT_MULTIPLIER);
        };
    }

    /**
     * Start run: an invalid form never reaches the backend.
     * @param {string} days
     * @param {string} hours
     * @param {string} minutes
     * @param {string} speed
     * @param {string} interval
     * @param {string} m1
     * @param {string} m2
     * @param {string} m3
     * @param {string} m4
     * @param {string} m5
     * @param {string} m6
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async startRun(days: string, hours: string, minutes: string, speed: string, interval: string, m1: string, m2: string, m3: string, m4: string, m5: string, m6: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (v) => {
            if (!await this.formValid(days, hours, minutes, speed, interval, m1, m2, m3, m4, m5, m6, __regObsToDomainObj, __regObsToStateVar)){
                return;
            }
            await CommandManager.executeCommand<any>(new StartRun(SimulationFormLogic.toInt(days, 0), SimulationFormLogic.toInt(hours, 0), SimulationFormLogic.toInt(minutes, 0), SimulationFormLogic.toInt(speed, 1), SimulationFormLogic.toNumber(interval), SimulationFormLogic.toNumber(m1), SimulationFormLogic.toNumber(m2), SimulationFormLogic.toNumber(m3), SimulationFormLogic.toNumber(m4), SimulationFormLogic.toNumber(m5), SimulationFormLogic.toNumber(m6)));
        };
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async stopRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (v) => await CommandManager.executeCommand<any>(new StopRun());
    }

    /**
     * 
     * @param {SimulationService} service
     * @param {string} days
     * @param {string} hours
     * @param {string} minutes
     * @param {string} speed
     * @param {string} interval
     * @param {string} m1
     * @param {string} m2
     * @param {string} m3
     * @param {string} m4
     * @param {string} m5
     * @param {string} m6
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async startDisabled(service: SimulationService, days: string, hours: string, minutes: string, speed: string, interval: string, m1: string, m2: string, m3: string, m4: string, m5: string, m6: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        __regObsToDomainObj(service);
        if (service != null && service.isRunActive()){
            return true;
        }
        return !await this.formValid(days, hours, minutes, speed, interval, m1, m2, m3, m4, m5, m6, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public stopDisabled(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(service);
        return service == null || !service.isRunActive();
    }

    /**
     * 
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public progressActive(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(service);
        return service != null && service.isRunActive();
    }

    /**
     * 
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public runStateText(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(service);
        if (service != null && service.isRunActive()){
            return "Run " + service.getActiveRunId() + " active";
        }
        return "No run active";
    }

    /**
     * 
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public statusText(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(service);
        if (service == null || service.getStatusMessage() == null){
            return "";
        }
        return service.getStatusMessage();
    }

    /**
     * The browser holds a copy of the list, so a new package replaces it with a fresh list.
     * @param {SimPackage} added
     */
    public async notifySimPackageAdded(added: SimPackage) {
        this.setSimPackages((await GemListUtil.toArraySync((await PackageTrackingLogic.withAdded((await GemListUtil.toArraySync((await this.getSimPackages()))), added)))));
    }

    /**
     * 
     * @param {number} gemId
     */
    public async notifySimPackageDeleted(gemId: number) {
        this.setSimPackages((await GemListUtil.toArraySync((await PackageTrackingLogic.without((await GemListUtil.toArraySync((await this.getSimPackages()))), gemId)))));
    }

    constructor() {
        super();
    }
}
Simulation["__class"] = "gui.Simulation";
Simulation["__interfaces"] = ["ftdt.FtdtObserver"];





import { PackageTrackingLogic } from './PackageTrackingLogic';


import { SimulationFormLogic } from './SimulationFormLogic';

