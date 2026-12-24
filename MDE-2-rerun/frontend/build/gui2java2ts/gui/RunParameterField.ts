/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Component } from '@angular/core';
import { RunParameterFieldTOP } from './RunParameterFieldTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { RunParameterFieldComponent, config } from 'gui/RunParameterFieldComponent';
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
export class RunParameterField extends RunParameterFieldComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.RunParameterField" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {string} kind
     * @param {string} entry
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isOutsideRange(kind: string, entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return !RunInput.isValid(kind, entry);
    }

    /**
     * 
     * @param {string} kind
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getRangeText(kind: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return RunInput.range(kind);
    }
}
RunParameterField["__class"] = "gui.RunParameterField";




import { RunInput } from './RunInput';

