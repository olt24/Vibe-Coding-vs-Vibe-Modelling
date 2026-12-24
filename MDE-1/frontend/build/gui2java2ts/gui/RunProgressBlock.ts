/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimulationService } from 'ftdt/SimulationService';
import { Component } from '@angular/core';
import { RunProgressBlockTOP } from './RunProgressBlockTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { RunProgressBlockComponent, config } from 'gui/RunProgressBlockComponent';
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
 * The progress of the active run (SRS SIM-7): a bar, the percentage with the elapsed and total
 * simulated time, and the package figures. All values come from the singleton on every call.
 * @class
 * @extends RunProgressBlockTOP
 */
export class RunProgressBlock extends RunProgressBlockComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.RunProgressBlock" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public timeInfo(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(service);
        if (service == null){
            return "";
        }
        return RunProgressLogic.timeText(service.getElapsedSimSeconds(), service.getTotalSimSeconds());
    }

    /**
     * 
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public fillWidth(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(service);
        if (service == null){
            return "0%";
        }
        return RunProgressLogic.barWidth(service.getElapsedSimSeconds(), service.getTotalSimSeconds());
    }

    /**
     * 
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public packagesInfo(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(service);
        if (service == null){
            return "";
        }
        return RunProgressLogic.packagesText(service.getExpectedPackages(), service.getGeneratedPackages(), service.getCompletedPackages(), service.getOverheatingEvents());
    }
}
RunProgressBlock["__class"] = "gui.RunProgressBlock";




import { RunProgressLogic } from './RunProgressLogic';

