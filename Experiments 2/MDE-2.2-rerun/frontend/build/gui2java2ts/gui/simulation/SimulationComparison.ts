/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Simulation } from 'dtps/Simulation';
import { RunListing } from '../logic/RunListing';
import { Component } from '@angular/core';
import { SimulationComparisonTOP } from './SimulationComparisonTOP';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { SimulationComparisonComponent, config } from 'gui/simulation/SimulationComparisonComponent';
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
export class SimulationComparison extends SimulationComparisonComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.simulation.SimulationComparison" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {Simulation[]} simulations
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Simulation[]}
     */
    public async current(simulations: Array<Simulation>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return (await GemListUtil.toArraySync(await RunListing.copy(simulations)));
    }

    constructor() {
        super();
    }
}
SimulationComparison["__class"] = "gui.simulation.SimulationComparison";
SimulationComparison["__interfaces"] = ["dtps.DtpsObserver"];




