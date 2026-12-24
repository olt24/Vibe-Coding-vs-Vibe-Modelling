/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Component } from '@angular/core';
import { SimulationParameterFormTOP } from './SimulationParameterFormTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { SimulationParameterFormComponent, config } from 'gui/SimulationParameterFormComponent';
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
export class SimulationParameterForm extends SimulationParameterFormComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.SimulationParameterForm" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {string} days
     * @param {string} hours
     * @param {string} minutes
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getDurationText(days: string, hours: string, minutes: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return RunInput.durationText(days, hours, minutes);
    }

    /**
     * 
     * @param {string} days
     * @param {string} hours
     * @param {string} minutes
     * @param {string} speed
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getRealDurationText(days: string, hours: string, minutes: string, speed: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return RunInput.realDurationText(days, hours, minutes, speed);
    }
}
SimulationParameterForm["__class"] = "gui.SimulationParameterForm";




import { RunInput } from './RunInput';

