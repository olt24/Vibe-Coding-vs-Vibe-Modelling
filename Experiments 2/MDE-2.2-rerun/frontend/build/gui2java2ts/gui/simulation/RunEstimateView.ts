/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { RunEstimate } from '../logic/RunEstimate';
import { Component } from '@angular/core';
import { RunEstimateViewTOP } from './RunEstimateViewTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { RunEstimateViewComponent, config } from 'gui/simulation/RunEstimateViewComponent';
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
export class RunEstimateView extends RunEstimateViewComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.simulation.RunEstimateView" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {string} mode
     * @param {boolean} sortingLine
     * @param {boolean} vacuumGripper1
     * @param {boolean} conveyorBelt
     * @param {boolean} vacuumGripper2
     * @param {boolean} multiProcessing
     * @param {boolean} highBay
     * @param {string} speed
     * @param {string} order
     * @param {string} errorChance
     * @param {string} recoveryTime
     * @param {string} red
     * @param {string} blue
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public hasEstimate(mode: string, sortingLine: boolean, vacuumGripper1: boolean, conveyorBelt: boolean, vacuumGripper2: boolean, multiProcessing: boolean, highBay: boolean, speed: string, order: string, errorChance: string, recoveryTime: string, red: string, blue: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return RunEstimate.text(RunEstimate.plantMs$java_lang_String$boolean$boolean$boolean$boolean$boolean$boolean$java_lang_String$java_lang_String$java_lang_String$java_lang_String$java_lang_String(mode, sortingLine, vacuumGripper1, conveyorBelt, vacuumGripper2, multiProcessing, highBay, order, errorChance, recoveryTime, red, blue), speed).length > 0;
    }

    /**
     * 
     * @param {string} mode
     * @param {boolean} sortingLine
     * @param {boolean} vacuumGripper1
     * @param {boolean} conveyorBelt
     * @param {boolean} vacuumGripper2
     * @param {boolean} multiProcessing
     * @param {boolean} highBay
     * @param {string} speed
     * @param {string} order
     * @param {string} errorChance
     * @param {string} recoveryTime
     * @param {string} red
     * @param {string} blue
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public estimate(mode: string, sortingLine: boolean, vacuumGripper1: boolean, conveyorBelt: boolean, vacuumGripper2: boolean, multiProcessing: boolean, highBay: boolean, speed: string, order: string, errorChance: string, recoveryTime: string, red: string, blue: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return RunEstimate.text(RunEstimate.plantMs$java_lang_String$boolean$boolean$boolean$boolean$boolean$boolean$java_lang_String$java_lang_String$java_lang_String$java_lang_String$java_lang_String(mode, sortingLine, vacuumGripper1, conveyorBelt, vacuumGripper2, multiProcessing, highBay, order, errorChance, recoveryTime, red, blue), speed);
    }

    /**
     * 
     * @param {string} mode
     * @param {boolean} sortingLine
     * @param {boolean} vacuumGripper1
     * @param {boolean} conveyorBelt
     * @param {boolean} vacuumGripper2
     * @param {boolean} multiProcessing
     * @param {boolean} highBay
     * @param {string} speed
     * @param {string} order
     * @param {string} errorChance
     * @param {string} recoveryTime
     * @param {string} red
     * @param {string} blue
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isLongRun(mode: string, sortingLine: boolean, vacuumGripper1: boolean, conveyorBelt: boolean, vacuumGripper2: boolean, multiProcessing: boolean, highBay: boolean, speed: string, order: string, errorChance: string, recoveryTime: string, red: string, blue: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return RunEstimate.isLong(RunEstimate.plantMs$java_lang_String$boolean$boolean$boolean$boolean$boolean$boolean$java_lang_String$java_lang_String$java_lang_String$java_lang_String$java_lang_String(mode, sortingLine, vacuumGripper1, conveyorBelt, vacuumGripper2, multiProcessing, highBay, order, errorChance, recoveryTime, red, blue), speed);
    }
}
RunEstimateView["__class"] = "gui.simulation.RunEstimateView";



