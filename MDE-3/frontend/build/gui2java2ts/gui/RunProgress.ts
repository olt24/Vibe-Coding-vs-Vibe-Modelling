/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimulationService } from 'ftdt/SimulationService';
import { Component } from '@angular/core';
import { RunProgressTOP } from './RunProgressTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { RunProgressComponent, config } from 'gui/RunProgressComponent';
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
 * The progress block of an active run (SRS SIM-7). Every value is read from the synchronised
 * SimulationService singleton on each call, and the bar list is built fresh each time, never
 * mutated in place.
 * @class
 * @extends RunProgressTOP
 */
export class RunProgress extends RunProgressComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.RunProgress" + this.uniqueIdentifier);
    }

    /*private*/ elapsed(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        const s: SimulationService = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
        const v: number = s == null ? null : s.getElapsedSimSeconds();
        return v == null ? 0 : v;
    }

    /*private*/ total(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        const s: SimulationService = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
        const v: number = s == null ? null : s.getTotalSimSeconds();
        return v == null ? 0 : v;
    }

    /*private*/ number(value: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return value == null ? 0 : value;
    }

    /**
     * The percentage done, rounded down.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {number}
     */
    public getPercent(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return RunProgressRules.percent(this.elapsed(__regObsToDomainObj, __regObsToStateVar), this.total(__regObsToDomainObj, __regObsToStateVar));
    }

    /**
     * "Simulated time: 5 min 0 s of 10 min 0 s".
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getTimeText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return "Simulated time: " + RunProgressRules.minutesAndSeconds(this.elapsed(__regObsToDomainObj, __regObsToStateVar)) + " of " + RunProgressRules.minutesAndSeconds(this.total(__regObsToDomainObj, __regObsToStateVar));
    }

    /**
     * "Done: 50 %".
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getPercentText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return "Done: " + this.getPercent(__regObsToDomainObj, __regObsToStateVar) + " %";
    }

    /**
     * "Packages: 24 expected, 12 generated, 10 completed".
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getPackagesText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const s: SimulationService = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
        if (s == null){
            return "Packages: 0 expected, 0 generated, 0 completed";
        }
        return "Packages: " + this.number(s.getExpectedPackages(), __regObsToDomainObj, __regObsToStateVar) + " expected, " + this.number(s.getGeneratedPackages(), __regObsToDomainObj, __regObsToStateVar) + " generated, " + this.number(s.getCompletedPackages(), __regObsToDomainObj, __regObsToStateVar) + " completed";
    }

    /**
     * "Overheating events: 2".
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getOverheatingText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const s: SimulationService = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
        return "Overheating events: " + (s == null ? 0 : this.number(s.getOverheatingEvents(), __regObsToDomainObj, __regObsToStateVar));
    }

    /**
     * The bar: a fresh list of "on" and "off" markers, the filled ones first.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getBarSegments(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await RunProgressRules.segments(this.getPercent(__regObsToDomainObj, __regObsToStateVar))));
    }

    public isFilled(segment: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return RunProgressRules.FILLED === segment;
    }
}
RunProgress["__class"] = "gui.RunProgress";




import { RunProgressRules } from './RunProgressRules';

