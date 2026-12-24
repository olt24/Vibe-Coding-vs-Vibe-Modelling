/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GlobalStats } from 'dtps/GlobalStats';
import { DashboardFormat } from '../logic/DashboardFormat';
import { Component } from '@angular/core';
import { MetricsPanelTOP } from './MetricsPanelTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { MetricsPanelComponent, config } from 'gui/dashboard/MetricsPanelComponent';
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
export class MetricsPanel extends MetricsPanelComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.dashboard.MetricsPanel" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {GlobalStats} stats
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isUnknownHealth(stats: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(stats);
        return DashboardFormat.isUnknown(stats.getHealthScore());
    }

    /**
     * 
     * @param {GlobalStats} stats
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isHighHealth(stats: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(stats);
        return DashboardFormat.isHighBand(stats.getHealthScore());
    }

    /**
     * 
     * @param {GlobalStats} stats
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isMiddleHealth(stats: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(stats);
        return DashboardFormat.isMiddleBand(stats.getHealthScore());
    }

    /**
     * 
     * @param {GlobalStats} stats
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isLowHealth(stats: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(stats);
        return DashboardFormat.isLowBand(stats.getHealthScore());
    }

    /**
     * 
     * @param {GlobalStats} stats
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getHealthText(stats: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stats);
        return DashboardFormat.healthText(stats.getHealthScore());
    }

    /**
     * 
     * @param {GlobalStats} stats
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getCo2Text(stats: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stats);
        return DashboardFormat.co2Text(stats.getTotalCo2Emissions());
    }

    /**
     * 
     * @param {GlobalStats} stats
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getEnergyText(stats: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stats);
        return DashboardFormat.energyText(stats.getTotalEnergyConsumption());
    }
}
MetricsPanel["__class"] = "gui.dashboard.MetricsPanel";



