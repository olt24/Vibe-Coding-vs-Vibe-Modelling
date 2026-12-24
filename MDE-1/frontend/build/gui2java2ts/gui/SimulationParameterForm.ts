/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GemTextInputValidity } from '@umlp/input';
import { GemTextInputValidityBuilder } from '@umlp/input';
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
/**
 * The form for the parameters of a simulation run (SRS Table 3.2). It only shows and edits the
 * values its parent passes in; the page keeps them and reads them for Start. Each input gets a
 * message from {@link SimulationFormLogic}, and the durations are shown on every change.
 * @class
 * @extends SimulationParameterFormTOP
 */
export class SimulationParameterForm extends SimulationParameterFormComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.SimulationParameterForm" + this.uniqueIdentifier);
    }

    /*private*/ validity(message: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        if (message == null){
            return new GemTextInputValidityBuilder().status("Unchecked").message("");
        }
        return new GemTextInputValidityBuilder().status("Error").message(message);
    }

    /**
     * 
     * @param {string} entry
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemTextInputValidity}
     */
    public daysValidity(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.validity(SimulationFormLogic.daysMessage(entry), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {string} entry
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemTextInputValidity}
     */
    public hoursValidity(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.validity(SimulationFormLogic.hoursMessage(entry), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {string} entry
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemTextInputValidity}
     */
    public minutesValidity(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.validity(SimulationFormLogic.minutesMessage(entry), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {string} entry
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemTextInputValidity}
     */
    public speedValidity(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.validity(SimulationFormLogic.speedMessage(entry), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {string} entry
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemTextInputValidity}
     */
    public intervalValidity(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.validity(SimulationFormLogic.intervalMessage(entry), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {string} entry
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemTextInputValidity}
     */
    public sortingLine01Validity(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.validity(SimulationFormLogic.multiplierMessage(SimulationFormLogic.MACHINES_$LI$()[0], entry), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {string} entry
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemTextInputValidity}
     */
    public vacuumGripper02Validity(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.validity(SimulationFormLogic.multiplierMessage(SimulationFormLogic.MACHINES_$LI$()[1], entry), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {string} entry
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemTextInputValidity}
     */
    public conveyorBelt01Validity(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.validity(SimulationFormLogic.multiplierMessage(SimulationFormLogic.MACHINES_$LI$()[2], entry), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {string} entry
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemTextInputValidity}
     */
    public vacuumGripper01Validity(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.validity(SimulationFormLogic.multiplierMessage(SimulationFormLogic.MACHINES_$LI$()[3], entry), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {string} entry
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemTextInputValidity}
     */
    public multiProcessing01Validity(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.validity(SimulationFormLogic.multiplierMessage(SimulationFormLogic.MACHINES_$LI$()[4], entry), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {string} entry
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemTextInputValidity}
     */
    public highBay01Validity(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.validity(SimulationFormLogic.multiplierMessage(SimulationFormLogic.MACHINES_$LI$()[5], entry), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * The first invalid field with its range, shown as text because the input only has a tooltip.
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
     * @return {string}
     */
    public async problemInfo(days: string, hours: string, minutes: string, speed: string, interval: string, m1: string, m2: string, m3: string, m4: string, m5: string, m6: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const multipliers: Array<string> = <any>([]);
        /* add */(multipliers.push(m1)>0);
        /* add */(multipliers.push(m2)>0);
        /* add */(multipliers.push(m3)>0);
        /* add */(multipliers.push(m4)>0);
        /* add */(multipliers.push(m5)>0);
        /* add */(multipliers.push(m6)>0);
        return await SimulationFormLogic.firstProblem(days, hours, minutes, speed, interval, multipliers);
    }

    /**
     * The simulated and the real duration, or the reason why they cannot be shown.
     * @param {string} days
     * @param {string} hours
     * @param {string} minutes
     * @param {string} speed
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public durationInfo(days: string, hours: string, minutes: string, speed: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return SimulationFormLogic.durationText(days, hours, minutes, speed);
    }
}
SimulationParameterForm["__class"] = "gui.SimulationParameterForm";




import { SimulationFormLogic } from './SimulationFormLogic';

