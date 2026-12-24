/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MonthView } from '../logic/MonthView';
import { ScheduleInput } from '../logic/ScheduleInput';
import { Option } from '@umlp/input';
import { CommandManager } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { ScheduleFormTOP } from './ScheduleFormTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { ScheduleFormComponent, config } from 'gui/scheduling/ScheduleFormComponent';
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
export class ScheduleForm extends ScheduleFormComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.ScheduleForm" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async getMachineOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        const options: Array<Option> = <any>([]);
        {
            let array = (await GemListUtil.toArraySync(await ScheduleInput.machineKeys()));
            for(let index = 0; index < array.length; index++) {
                let key = array[index];
                {
                    /* add */(options.push(new Option(key, await MonthView.machineName(key)))>0);
                }
            }
        }
        return options;
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async getDurationUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return (await GemListUtil.toArraySync(await this.unitOptions((await GemListUtil.toArraySync((await ScheduleInput.durationUnits()))), __regObsToDomainObj, __regObsToStateVar)));
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async getIntervalUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return (await GemListUtil.toArraySync(await this.unitOptions((await GemListUtil.toArraySync((await ScheduleInput.repeatUnits()))), __regObsToDomainObj, __regObsToStateVar)));
    }

    /**
     * 
     * @param {string} formMessage
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public hasMessage(formMessage: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return formMessage != null && !/* isEmpty */(formMessage.length === 0);
    }

    /**
     * Creates a schedule from the fields and clears them, or says why none can be created.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async submit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (event) => {
            const input: ScheduleInput = this.values(__regObsToDomainObj, __regObsToStateVar);
            const problem: string = await input.problem();
            this.setFormMessage(problem);
            if (/* isEmpty */(problem.length === 0)){
                await CommandManager.executeCommand<any>(input.createCommand());
                this.clear();
            }
        };
    }

    /*private*/ values(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): ScheduleInput {
        const input: ScheduleInput = new ScheduleInput();
        input.description = __regObsToStateVar(this.getDescription(__regObsToDomainObj, __regObsToStateVar), "_description");
        input.machine = __regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine");
        input.startDate = __regObsToStateVar(this.getStartDate(__regObsToDomainObj, __regObsToStateVar), "_startDate");
        input.duration = __regObsToStateVar(this.getDuration(__regObsToDomainObj, __regObsToStateVar), "_duration");
        input.durationUnit = __regObsToStateVar(this.getDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_durationUnit");
        input.interval = __regObsToStateVar(this.getInterval(__regObsToDomainObj, __regObsToStateVar), "_interval");
        input.intervalUnit = __regObsToStateVar(this.getIntervalUnit(__regObsToDomainObj, __regObsToStateVar), "_intervalUnit");
        return input;
    }

    /*private*/ clear() {
        const empty: ScheduleInput = new ScheduleInput();
        this.setDescription(empty.description);
        this.setMachine(empty.machine);
        this.setStartDate(empty.startDate);
        this.setDuration(empty.duration);
        this.setDurationUnit(empty.durationUnit);
        this.setInterval(empty.interval);
        this.setIntervalUnit(empty.intervalUnit);
    }

    /*private*/ async unitOptions(units: Array<string>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        const options: Array<Option> = <any>([]);
        for(let index = 0; index < units.length; index++) {
            let unit = units[index];
            {
                /* add */(options.push(new Option(unit, unit.toLowerCase()))>0);
            }
        }
        return options;
    }
}
ScheduleForm["__class"] = "gui.scheduling.ScheduleForm";



