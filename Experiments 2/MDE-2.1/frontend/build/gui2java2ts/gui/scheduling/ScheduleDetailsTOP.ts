/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { Schedule } from 'dtps/Schedule';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class ScheduleDetailsTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = ScheduleDetailsTOP.nextId++;

    private static nextHash: number = 0;
    protected hashes: ManyKeysMap<any, number> = new ManyKeysMap();
    protected computeHash(objs: any[]): number {
        let key = [];
        for (const obj of objs) {
            if (typeof obj.getGemId === 'function') {
                key.push(obj.getGemId());
            } else {
                key.push(obj);
            }
        }
        if (this.hashes.has(key)) {
            return this.hashes.get(key);
        } else {
            let hash: number = ScheduleDetailsTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.ScheduleDetails" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.ScheduleDetails" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _schedule: Schedule;

    _scheduleSetExternally: boolean;

    public gui_scheduling_ScheduleDetails_schedule_RoutingId: number;

    public constructor() {
        if (this._schedule === undefined) { this._schedule = null; }
        this._scheduleSetExternally = false;
        if (this.gui_scheduling_ScheduleDetails_schedule_RoutingId === undefined) { this.gui_scheduling_ScheduleDetails_schedule_RoutingId = null; }
    }

    public getSchedule(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        return this._schedule;
    }

    private getScheduleForAngular__CachedResult: Schedule = undefined;
    public getScheduleForAngular__ChangeDetection(): Schedule {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleForAngular__CachedResult === undefined) {
            this.getScheduleForAngular__CachedResult = null;
            this.getScheduleForAngular__update();
        }
        return this.getScheduleForAngular__CachedResult;
    }

    public getScheduleForAngular__update(): void {
        
        Promise.resolve(this.getScheduleForAngular(
            this.createDomainObserverRegisterFunction('getScheduleForAngular__update' + this.computeHash([]), () => this.getScheduleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleForAngular__update' + this.computeHash([]), () => this.getScheduleForAngular__update())
        )).then(__v => this.getScheduleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        return __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule"));
    }

    public notifyScheduleObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_schedule", "gui.scheduling.ScheduleDetails" + this.uniqueIdentifier);
        this.getScheduleForAngular__update();
    }

    public setSchedule(val: Schedule) {
        this._scheduleSetExternally = true;
        this._schedule = val;
        this.notifyScheduleObservers();
    }

    setScheduleInternal(val: Schedule) {
        this._schedule = val;
    }

    public getDescriptionLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getDescriptionHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getDescriptionLine(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDescriptionHeadingValueForAngular__CachedResult: string = undefined;
    public getDescriptionHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDescriptionHeadingValueForAngular__CachedResult === undefined) {
            this.getDescriptionHeadingValueForAngular__CachedResult = null;
            this.getDescriptionHeadingValueForAngular__update();
        }
        return this.getDescriptionHeadingValueForAngular__CachedResult;
    }

    public getDescriptionHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getDescriptionHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getDescriptionHeadingValueForAngular__update' + this.computeHash([]), () => this.getDescriptionHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDescriptionHeadingValueForAngular__update' + this.computeHash([]), () => this.getDescriptionHeadingValueForAngular__update())
        )).then(__v => this.getDescriptionHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDescriptionHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDescriptionHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDescriptionHeadingSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.5rem";
        return val_$;
    }

    private getDescriptionHeadingSizeForAngular__CachedResult: string = undefined;
    public getDescriptionHeadingSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDescriptionHeadingSizeForAngular__CachedResult === undefined) {
            this.getDescriptionHeadingSizeForAngular__CachedResult = null;
            this.getDescriptionHeadingSizeForAngular__update();
        }
        return this.getDescriptionHeadingSizeForAngular__CachedResult;
    }

    public getDescriptionHeadingSizeForAngular__update(): void {
        
        Promise.resolve(this.getDescriptionHeadingSizeForAngular(
            this.createDomainObserverRegisterFunction('getDescriptionHeadingSizeForAngular__update' + this.computeHash([]), () => this.getDescriptionHeadingSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDescriptionHeadingSizeForAngular__update' + this.computeHash([]), () => this.getDescriptionHeadingSizeForAngular__update())
        )).then(__v => this.getDescriptionHeadingSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDescriptionHeadingSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDescriptionHeadingSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDescriptionHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getDescriptionHeadingWeightForAngular__CachedResult: string = undefined;
    public getDescriptionHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDescriptionHeadingWeightForAngular__CachedResult === undefined) {
            this.getDescriptionHeadingWeightForAngular__CachedResult = null;
            this.getDescriptionHeadingWeightForAngular__update();
        }
        return this.getDescriptionHeadingWeightForAngular__CachedResult;
    }

    public getDescriptionHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getDescriptionHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getDescriptionHeadingWeightForAngular__update' + this.computeHash([]), () => this.getDescriptionHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDescriptionHeadingWeightForAngular__update' + this.computeHash([]), () => this.getDescriptionHeadingWeightForAngular__update())
        )).then(__v => this.getDescriptionHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDescriptionHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDescriptionHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDescriptionHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDescriptionHeadingHeightForAngular__CachedResult: string = undefined;
    public getDescriptionHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDescriptionHeadingHeightForAngular__CachedResult === undefined) {
            this.getDescriptionHeadingHeightForAngular__CachedResult = null;
            this.getDescriptionHeadingHeightForAngular__update();
        }
        return this.getDescriptionHeadingHeightForAngular__CachedResult;
    }

    public getDescriptionHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getDescriptionHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getDescriptionHeadingHeightForAngular__update' + this.computeHash([]), () => this.getDescriptionHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDescriptionHeadingHeightForAngular__update' + this.computeHash([]), () => this.getDescriptionHeadingHeightForAngular__update())
        )).then(__v => this.getDescriptionHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDescriptionHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDescriptionHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getMachineLineValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getMachineLine(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineLineValueForAngular__CachedResult: string = undefined;
    public getMachineLineValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineLineValueForAngular__CachedResult === undefined) {
            this.getMachineLineValueForAngular__CachedResult = null;
            this.getMachineLineValueForAngular__update();
        }
        return this.getMachineLineValueForAngular__CachedResult;
    }

    public getMachineLineValueForAngular__update(): void {
        
        Promise.resolve(this.getMachineLineValueForAngular(
            this.createDomainObserverRegisterFunction('getMachineLineValueForAngular__update' + this.computeHash([]), () => this.getMachineLineValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineLineValueForAngular__update' + this.computeHash([]), () => this.getMachineLineValueForAngular__update())
        )).then(__v => this.getMachineLineValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineLineValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineLineValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineLineHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getMachineLineHeightForAngular__CachedResult: string = undefined;
    public getMachineLineHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineLineHeightForAngular__CachedResult === undefined) {
            this.getMachineLineHeightForAngular__CachedResult = null;
            this.getMachineLineHeightForAngular__update();
        }
        return this.getMachineLineHeightForAngular__CachedResult;
    }

    public getMachineLineHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachineLineHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachineLineHeightForAngular__update' + this.computeHash([]), () => this.getMachineLineHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineLineHeightForAngular__update' + this.computeHash([]), () => this.getMachineLineHeightForAngular__update())
        )).then(__v => this.getMachineLineHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineLineHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineLineHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStartLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getStartLineValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getStartLine(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStartLineValueForAngular__CachedResult: string = undefined;
    public getStartLineValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartLineValueForAngular__CachedResult === undefined) {
            this.getStartLineValueForAngular__CachedResult = null;
            this.getStartLineValueForAngular__update();
        }
        return this.getStartLineValueForAngular__CachedResult;
    }

    public getStartLineValueForAngular__update(): void {
        
        Promise.resolve(this.getStartLineValueForAngular(
            this.createDomainObserverRegisterFunction('getStartLineValueForAngular__update' + this.computeHash([]), () => this.getStartLineValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStartLineValueForAngular__update' + this.computeHash([]), () => this.getStartLineValueForAngular__update())
        )).then(__v => this.getStartLineValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStartLineValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStartLineValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStartLineHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStartLineHeightForAngular__CachedResult: string = undefined;
    public getStartLineHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartLineHeightForAngular__CachedResult === undefined) {
            this.getStartLineHeightForAngular__CachedResult = null;
            this.getStartLineHeightForAngular__update();
        }
        return this.getStartLineHeightForAngular__CachedResult;
    }

    public getStartLineHeightForAngular__update(): void {
        
        Promise.resolve(this.getStartLineHeightForAngular(
            this.createDomainObserverRegisterFunction('getStartLineHeightForAngular__update' + this.computeHash([]), () => this.getStartLineHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStartLineHeightForAngular__update' + this.computeHash([]), () => this.getStartLineHeightForAngular__update())
        )).then(__v => this.getStartLineHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStartLineHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStartLineHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getDurationLineValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getDurationLine(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDurationLineValueForAngular__CachedResult: string = undefined;
    public getDurationLineValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationLineValueForAngular__CachedResult === undefined) {
            this.getDurationLineValueForAngular__CachedResult = null;
            this.getDurationLineValueForAngular__update();
        }
        return this.getDurationLineValueForAngular__CachedResult;
    }

    public getDurationLineValueForAngular__update(): void {
        
        Promise.resolve(this.getDurationLineValueForAngular(
            this.createDomainObserverRegisterFunction('getDurationLineValueForAngular__update' + this.computeHash([]), () => this.getDurationLineValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationLineValueForAngular__update' + this.computeHash([]), () => this.getDurationLineValueForAngular__update())
        )).then(__v => this.getDurationLineValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationLineValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationLineValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationLineHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDurationLineHeightForAngular__CachedResult: string = undefined;
    public getDurationLineHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationLineHeightForAngular__CachedResult === undefined) {
            this.getDurationLineHeightForAngular__CachedResult = null;
            this.getDurationLineHeightForAngular__update();
        }
        return this.getDurationLineHeightForAngular__CachedResult;
    }

    public getDurationLineHeightForAngular__update(): void {
        
        Promise.resolve(this.getDurationLineHeightForAngular(
            this.createDomainObserverRegisterFunction('getDurationLineHeightForAngular__update' + this.computeHash([]), () => this.getDurationLineHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationLineHeightForAngular__update' + this.computeHash([]), () => this.getDurationLineHeightForAngular__update())
        )).then(__v => this.getDurationLineHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationLineHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationLineHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIntervalLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getIntervalLineValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getIntervalLine(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getIntervalLineValueForAngular__CachedResult: string = undefined;
    public getIntervalLineValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalLineValueForAngular__CachedResult === undefined) {
            this.getIntervalLineValueForAngular__CachedResult = null;
            this.getIntervalLineValueForAngular__update();
        }
        return this.getIntervalLineValueForAngular__CachedResult;
    }

    public getIntervalLineValueForAngular__update(): void {
        
        Promise.resolve(this.getIntervalLineValueForAngular(
            this.createDomainObserverRegisterFunction('getIntervalLineValueForAngular__update' + this.computeHash([]), () => this.getIntervalLineValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalLineValueForAngular__update' + this.computeHash([]), () => this.getIntervalLineValueForAngular__update())
        )).then(__v => this.getIntervalLineValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalLineValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalLineValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIntervalLineHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getIntervalLineHeightForAngular__CachedResult: string = undefined;
    public getIntervalLineHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalLineHeightForAngular__CachedResult === undefined) {
            this.getIntervalLineHeightForAngular__CachedResult = null;
            this.getIntervalLineHeightForAngular__update();
        }
        return this.getIntervalLineHeightForAngular__CachedResult;
    }

    public getIntervalLineHeightForAngular__update(): void {
        
        Promise.resolve(this.getIntervalLineHeightForAngular(
            this.createDomainObserverRegisterFunction('getIntervalLineHeightForAngular__update' + this.computeHash([]), () => this.getIntervalLineHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalLineHeightForAngular__update' + this.computeHash([]), () => this.getIntervalLineHeightForAngular__update())
        )).then(__v => this.getIntervalLineHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalLineHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalLineHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMonitoringLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getMonitoringLineValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getMonitoringLine(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMonitoringLineValueForAngular__CachedResult: string = undefined;
    public getMonitoringLineValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonitoringLineValueForAngular__CachedResult === undefined) {
            this.getMonitoringLineValueForAngular__CachedResult = null;
            this.getMonitoringLineValueForAngular__update();
        }
        return this.getMonitoringLineValueForAngular__CachedResult;
    }

    public getMonitoringLineValueForAngular__update(): void {
        
        Promise.resolve(this.getMonitoringLineValueForAngular(
            this.createDomainObserverRegisterFunction('getMonitoringLineValueForAngular__update' + this.computeHash([]), () => this.getMonitoringLineValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonitoringLineValueForAngular__update' + this.computeHash([]), () => this.getMonitoringLineValueForAngular__update())
        )).then(__v => this.getMonitoringLineValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonitoringLineValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonitoringLineValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMonitoringLineHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getMonitoringLineHeightForAngular__CachedResult: string = undefined;
    public getMonitoringLineHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonitoringLineHeightForAngular__CachedResult === undefined) {
            this.getMonitoringLineHeightForAngular__CachedResult = null;
            this.getMonitoringLineHeightForAngular__update();
        }
        return this.getMonitoringLineHeightForAngular__CachedResult;
    }

    public getMonitoringLineHeightForAngular__update(): void {
        
        Promise.resolve(this.getMonitoringLineHeightForAngular(
            this.createDomainObserverRegisterFunction('getMonitoringLineHeightForAngular__update' + this.computeHash([]), () => this.getMonitoringLineHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonitoringLineHeightForAngular__update' + this.computeHash([]), () => this.getMonitoringLineHeightForAngular__update())
        )).then(__v => this.getMonitoringLineHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonitoringLineHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonitoringLineHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public hasHint(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getHintLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getHintLineValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getHintLine(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getHintLineValueForAngular__CachedResult: string = undefined;
    public getHintLineValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHintLineValueForAngular__CachedResult === undefined) {
            this.getHintLineValueForAngular__CachedResult = null;
            this.getHintLineValueForAngular__update();
        }
        return this.getHintLineValueForAngular__CachedResult;
    }

    public getHintLineValueForAngular__update(): void {
        
        Promise.resolve(this.getHintLineValueForAngular(
            this.createDomainObserverRegisterFunction('getHintLineValueForAngular__update' + this.computeHash([]), () => this.getHintLineValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHintLineValueForAngular__update' + this.computeHash([]), () => this.getHintLineValueForAngular__update())
        )).then(__v => this.getHintLineValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHintLineValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHintLineValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHintLineWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getHintLineWeightForAngular__CachedResult: string = undefined;
    public getHintLineWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHintLineWeightForAngular__CachedResult === undefined) {
            this.getHintLineWeightForAngular__CachedResult = null;
            this.getHintLineWeightForAngular__update();
        }
        return this.getHintLineWeightForAngular__CachedResult;
    }

    public getHintLineWeightForAngular__update(): void {
        
        Promise.resolve(this.getHintLineWeightForAngular(
            this.createDomainObserverRegisterFunction('getHintLineWeightForAngular__update' + this.computeHash([]), () => this.getHintLineWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHintLineWeightForAngular__update' + this.computeHash([]), () => this.getHintLineWeightForAngular__update())
        )).then(__v => this.getHintLineWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHintLineWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHintLineWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHintLineHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getHintLineHeightForAngular__CachedResult: string = undefined;
    public getHintLineHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHintLineHeightForAngular__CachedResult === undefined) {
            this.getHintLineHeightForAngular__CachedResult = null;
            this.getHintLineHeightForAngular__update();
        }
        return this.getHintLineHeightForAngular__CachedResult;
    }

    public getHintLineHeightForAngular__update(): void {
        
        Promise.resolve(this.getHintLineHeightForAngular(
            this.createDomainObserverRegisterFunction('getHintLineHeightForAngular__update' + this.computeHash([]), () => this.getHintLineHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHintLineHeightForAngular__update' + this.computeHash([]), () => this.getHintLineHeightForAngular__update())
        )).then(__v => this.getHintLineHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHintLineHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHintLineHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasHint(__regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard0ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard0ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard0ConditionForAngular__CachedResult === undefined) {
            this.getGuard0ConditionForAngular__CachedResult = null;
            this.getGuard0ConditionForAngular__update();
        }
        return this.getGuard0ConditionForAngular__CachedResult;
    }

    public getGuard0ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard0ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard0ConditionForAngular__update' + this.computeHash([]), () => this.getGuard0ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard0ConditionForAngular__update' + this.computeHash([]), () => this.getGuard0ConditionForAngular__update())
        )).then(__v => this.getGuard0ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard0ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard0Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHintAreaHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getHintAreaHeightForAngular__CachedResult: string = undefined;
    public getHintAreaHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHintAreaHeightForAngular__CachedResult === undefined) {
            this.getHintAreaHeightForAngular__CachedResult = null;
            this.getHintAreaHeightForAngular__update();
        }
        return this.getHintAreaHeightForAngular__CachedResult;
    }

    public getHintAreaHeightForAngular__update(): void {
        
        Promise.resolve(this.getHintAreaHeightForAngular(
            this.createDomainObserverRegisterFunction('getHintAreaHeightForAngular__update' + this.computeHash([]), () => this.getHintAreaHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHintAreaHeightForAngular__update' + this.computeHash([]), () => this.getHintAreaHeightForAngular__update())
        )).then(__v => this.getHintAreaHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHintAreaHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHintAreaHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getDetailsBodyRowGapForAngular__CachedResult: string = undefined;
    public getDetailsBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsBodyRowGapForAngular__CachedResult === undefined) {
            this.getDetailsBodyRowGapForAngular__CachedResult = null;
            this.getDetailsBodyRowGapForAngular__update();
        }
        return this.getDetailsBodyRowGapForAngular__CachedResult;
    }

    public getDetailsBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDetailsBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDetailsBodyRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsBodyRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsBodyRowGapForAngular__update())
        )).then(__v => this.getDetailsBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDetailsBodyHeightForAngular__CachedResult: string = undefined;
    public getDetailsBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsBodyHeightForAngular__CachedResult === undefined) {
            this.getDetailsBodyHeightForAngular__CachedResult = null;
            this.getDetailsBodyHeightForAngular__update();
        }
        return this.getDetailsBodyHeightForAngular__CachedResult;
    }

    public getDetailsBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailsBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailsBodyHeightForAngular__update' + this.computeHash([]), () => this.getDetailsBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsBodyHeightForAngular__update' + this.computeHash([]), () => this.getDetailsBodyHeightForAngular__update())
        )).then(__v => this.getDetailsBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initSchedule() {
        if (!this._scheduleSetExternally){
            if (this.gui_scheduling_ScheduleDetails_schedule_RoutingId != null){
                this.setScheduleInternal((await DtpsManager.getScheduleSure(this.gui_scheduling_ScheduleDetails_schedule_RoutingId)));
            } else {
                this.setScheduleInternal((await DtpsManager.scheduleBuilder()));
            }
        }
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSchedule();
    }

    public destroy() {
    }
}
ScheduleDetailsTOP["__class"] = "gui.scheduling.ScheduleDetailsTOP";



