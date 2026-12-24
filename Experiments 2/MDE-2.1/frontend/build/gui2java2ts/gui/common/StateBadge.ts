/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MachineText } from '../logic/MachineText';
import { StateBadgeTOP } from './StateBadgeTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { StateBadgeComponent, config } from 'gui/common/StateBadgeComponent';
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
 * One method per state, because the GUI generator allows no method with a changing argument.
 * @class
 * @extends StateBadgeTOP
 */
export class StateBadge extends StateBadgeComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.common.StateBadge" + this.uniqueIdentifier);
    }

    public showsStopped(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.isIn("STOPPED", __regObsToDomainObj, __regObsToStateVar);
    }

    public showsRunning(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.isIn("RUNNING", __regObsToDomainObj, __regObsToStateVar);
    }

    public showsUninitializedIdle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.isIn("UNINITIALIZED_IDLE", __regObsToDomainObj, __regObsToStateVar);
    }

    public showsInitializedIdle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.isIn("INITIALIZED_IDLE", __regObsToDomainObj, __regObsToStateVar);
    }

    public showsUninitializedActive(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.isIn("UNINITIALIZED_ACTIVE", __regObsToDomainObj, __regObsToStateVar);
    }

    public showsInitializedActive(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.isIn("INITIALIZED_ACTIVE", __regObsToDomainObj, __regObsToStateVar);
    }

    public showsError(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.isIn("ERROR", __regObsToDomainObj, __regObsToStateVar);
    }

    /*private*/ isIn(name: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")) != null && (MachineText.stateName(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")).getState()) === name);
    }
}
StateBadge["__class"] = "gui.common.StateBadge";



