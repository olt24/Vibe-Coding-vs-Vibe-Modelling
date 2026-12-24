/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StartSimulation } from 'dtps/commands/StartSimulation';
import { ConfigReader } from '../logic/ConfigReader';
import { ImportedConfig } from '../logic/ImportedConfig';
import { CommandManager } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { RunImportTOP } from './RunImportTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { RunImportComponent, config } from 'gui/simulation/RunImportComponent';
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
export class RunImport extends RunImportComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.simulation.RunImport" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async importText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: string) => void> {
        return async (text) => await this.start(this.reader(__regObsToDomainObj, __regObsToStateVar).read(text));
    }

    /**
     * 
     * @param {string} problem
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public hasProblem(problem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return problem != null && problem.length > 0;
    }

    /**
     * Replaced in tests, where there is no browser to parse JSON.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {ConfigReader}
     */
    public reader(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): ConfigReader {
        return new ConfigReader();
    }

    /*private*/ async start(c: ImportedConfig) {
        if (c.problem.length > 0){
            this.setProblem("No run was started. " + c.problem);
            return;
        }
        this.setProblem("");
        await CommandManager.executeCommand<any>(new StartSimulation(c.simulationName, c.simulationSpeed, c.allMachines, c.machineKeys, c.errorChancePercent, c.nonRecoverableErrorChancePercent, c.maxRetriesPerPackage, c.errorRecoveryTimeSec, c.redPackagesCount, c.bluePackagesCount, c.packageOrder, c.randomSeed, c.verboseLog));
    }
}
RunImport["__class"] = "gui.simulation.RunImport";



