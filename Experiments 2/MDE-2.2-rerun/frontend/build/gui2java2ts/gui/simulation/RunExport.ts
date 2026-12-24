/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimConfig } from 'dtps/SimConfig';
import { Simulation } from 'dtps/Simulation';
import { ConfigFile } from '../logic/ConfigFile';
import { Component } from '@angular/core';
import { RunExportTOP } from './RunExportTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { RunExportComponent, config } from 'gui/simulation/RunExportComponent';
import { OnDestroy } from '@angular/core';
import { GemListUtil } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { PackageOrder } from 'dtps/PackageOrder';

@Component({
    standalone: true,
    imports: [...config.imports],
    selector: config.selector,
    templateUrl: config.templateUrl,
    styles: config.styles,
    styleUrls: [...config.styleUrls]
})
export class RunExport extends RunExportComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.simulation.RunExport" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public fileNameOf(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return run == null ? "" : ConfigFile.fileName(run.getName());
    }

    /**
     * Name, mode and keys as the run holds them, everything else from its configuration.
     * @param {Simulation} run
     * @param {SimConfig} config
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public exportText(run: Simulation, config: SimConfig, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        __regObsToDomainObj(config);
        if (run == null || config == null){
            return "";
        }
        return ConfigFile.json(run.getName(), config.getSpeedModifier(), run.isFullSimulation(), run.getMachineKeys(), config.getErrorChance(), config.getNonRecoverableErrorChance(), config.getMaxRetriesPerPackage(), config.getErrorRecoveryTimeMs(), config.getRedPackagesCount(), config.getBluePackagesCount(), /* Enum.name */PackageOrder[config.getPackageOrder()], config.getRandomSeed(), config.isVerboseLog());
    }
}
RunExport["__class"] = "gui.simulation.RunExport";



