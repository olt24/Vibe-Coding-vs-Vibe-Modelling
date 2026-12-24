/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { MachineText } from '../logic/MachineText';
import { MachineDetailsTOP } from './MachineDetailsTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { MachineDetailsComponent, config } from 'gui/common/MachineDetailsComponent';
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
export class MachineDetails extends MachineDetailsComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.common.MachineDetails" + this.uniqueIdentifier);
    }

    /*private*/ labelledMachine: MonitoringMachine;

    /*private*/ detailLabels: Array<string>;

    /**
     * The labels for the shown machine. The same list as long as the machine is the same:
     * the view asks on every redraw and would otherwise rebuild its rows.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getDetailLabels(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const machine: MonitoringMachine = __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine"));
        if (this.detailLabels == null || this.labelledMachine !== machine){
            this.labelledMachine = machine;
            this.detailLabels = machine == null ? <any>([]) : (await GemListUtil.toArraySync(await MachineText.detailLabels(machine)));
        }
        return this.detailLabels;
    }

    public getDetailText(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")) == null ? "" : MachineText.detailValue(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")), label);
    }

    constructor() {
        super();
        if (this.labelledMachine === undefined) { this.labelledMachine = null; }
        if (this.detailLabels === undefined) { this.detailLabels = null; }
    }
}
MachineDetails["__class"] = "gui.common.MachineDetails";



