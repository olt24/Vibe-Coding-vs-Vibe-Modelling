/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { DurationUnit } from 'dtps/DurationUnit';
import { Schedule } from 'dtps/Schedule';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class UnconfirmedEntryTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = UnconfirmedEntryTOP.nextId++;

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
            let hash: number = UnconfirmedEntryTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.UnconfirmedEntry" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.UnconfirmedEntry" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _schedule: Schedule;

    _scheduleSetExternally: boolean;

    public gui_scheduling_UnconfirmedEntry_schedule_RoutingId: number;

    /*private*/ _edit: (p1: Schedule) => void;

    _editSetExternally: boolean;

    public constructor() {
        if (this._schedule === undefined) { this._schedule = null; }
        this._scheduleSetExternally = false;
        if (this.gui_scheduling_UnconfirmedEntry_schedule_RoutingId === undefined) { this.gui_scheduling_UnconfirmedEntry_schedule_RoutingId = null; }
        if (this._edit === undefined) { this._edit = null; }
        this._editSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_schedule", "gui.scheduling.UnconfirmedEntry" + this.uniqueIdentifier);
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

    public getEdit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: Schedule) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this._edit));
    }

    private getEditForAngular__CachedResult: (p1: Schedule) => void = undefined;
    public getEditForAngular__ChangeDetection(): (p1: Schedule) => void {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditForAngular__CachedResult === undefined) {
            this.getEditForAngular__CachedResult = null;
            this.getEditForAngular__update();
        }
        return this.getEditForAngular__CachedResult;
    }

    public getEditForAngular__update(): void {
        
        Promise.resolve(this.getEditForAngular(
            this.createDomainObserverRegisterFunction('getEditForAngular__update' + this.computeHash([]), () => this.getEditForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditForAngular__update' + this.computeHash([]), () => this.getEditForAngular__update())
        )).then(__v => this.getEditForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: Schedule) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(__regObsToStateVar(this.getEdit(), "_edit")));
    }

    public notifyEditObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_edit", "gui.scheduling.UnconfirmedEntry" + this.uniqueIdentifier);
        this.getEditForAngular__update();
    }

    public setEdit(val: (p1: Schedule) => void) {
        this._editSetExternally = true;
        this._edit = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
        this.notifyEditObservers();
    }

    setEditInternal(val: (p1: Schedule) => void) {
        this._edit = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
    }

    public getOpenWarningName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "warning";
        return val_$;
    }

    private getOpenWarningNameForAngular__CachedResult: string = undefined;
    public getOpenWarningNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenWarningNameForAngular__CachedResult === undefined) {
            this.getOpenWarningNameForAngular__CachedResult = null;
            this.getOpenWarningNameForAngular__update();
        }
        return this.getOpenWarningNameForAngular__CachedResult;
    }

    public getOpenWarningNameForAngular__update(): void {
        
        Promise.resolve(this.getOpenWarningNameForAngular(
            this.createDomainObserverRegisterFunction('getOpenWarningNameForAngular__update' + this.computeHash([]), () => this.getOpenWarningNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOpenWarningNameForAngular__update' + this.computeHash([]), () => this.getOpenWarningNameForAngular__update())
        )).then(__v => this.getOpenWarningNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOpenWarningNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOpenWarningName(__regObsToDomainObj, __regObsToStateVar);
    }

    public machineName(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getOpenMachineValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = this.machineName(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getMachine(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getOpenMachineValueForAngular__CachedResult: string = undefined;
    public getOpenMachineValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenMachineValueForAngular__CachedResult === undefined) {
            this.getOpenMachineValueForAngular__CachedResult = null;
            this.getOpenMachineValueForAngular__update();
        }
        return this.getOpenMachineValueForAngular__CachedResult;
    }

    public getOpenMachineValueForAngular__update(): void {
        
        Promise.resolve(this.getOpenMachineValueForAngular(
            this.createDomainObserverRegisterFunction('getOpenMachineValueForAngular__update' + this.computeHash([]), () => this.getOpenMachineValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOpenMachineValueForAngular__update' + this.computeHash([]), () => this.getOpenMachineValueForAngular__update())
        )).then(__v => this.getOpenMachineValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOpenMachineValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOpenMachineValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOpenMachineHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getOpenMachineHeightForAngular__CachedResult: string = undefined;
    public getOpenMachineHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenMachineHeightForAngular__CachedResult === undefined) {
            this.getOpenMachineHeightForAngular__CachedResult = null;
            this.getOpenMachineHeightForAngular__update();
        }
        return this.getOpenMachineHeightForAngular__CachedResult;
    }

    public getOpenMachineHeightForAngular__update(): void {
        
        Promise.resolve(this.getOpenMachineHeightForAngular(
            this.createDomainObserverRegisterFunction('getOpenMachineHeightForAngular__update' + this.computeHash([]), () => this.getOpenMachineHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOpenMachineHeightForAngular__update' + this.computeHash([]), () => this.getOpenMachineHeightForAngular__update())
        )).then(__v => this.getOpenMachineHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOpenMachineHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOpenMachineHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOpenHeadColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "6px";
        return val_$;
    }

    private getOpenHeadColGapForAngular__CachedResult: string = undefined;
    public getOpenHeadColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenHeadColGapForAngular__CachedResult === undefined) {
            this.getOpenHeadColGapForAngular__CachedResult = null;
            this.getOpenHeadColGapForAngular__update();
        }
        return this.getOpenHeadColGapForAngular__CachedResult;
    }

    public getOpenHeadColGapForAngular__update(): void {
        
        Promise.resolve(this.getOpenHeadColGapForAngular(
            this.createDomainObserverRegisterFunction('getOpenHeadColGapForAngular__update' + this.computeHash([]), () => this.getOpenHeadColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOpenHeadColGapForAngular__update' + this.computeHash([]), () => this.getOpenHeadColGapForAngular__update())
        )).then(__v => this.getOpenHeadColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOpenHeadColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOpenHeadColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOpenHeadHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getOpenHeadHeightForAngular__CachedResult: string = undefined;
    public getOpenHeadHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenHeadHeightForAngular__CachedResult === undefined) {
            this.getOpenHeadHeightForAngular__CachedResult = null;
            this.getOpenHeadHeightForAngular__update();
        }
        return this.getOpenHeadHeightForAngular__CachedResult;
    }

    public getOpenHeadHeightForAngular__update(): void {
        
        Promise.resolve(this.getOpenHeadHeightForAngular(
            this.createDomainObserverRegisterFunction('getOpenHeadHeightForAngular__update' + this.computeHash([]), () => this.getOpenHeadHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOpenHeadHeightForAngular__update' + this.computeHash([]), () => this.getOpenHeadHeightForAngular__update())
        )).then(__v => this.getOpenHeadHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOpenHeadHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOpenHeadHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public duration(val_$_$0: number, val_$_$1: DurationUnit, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getOpenDurationValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = this.duration(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getDuration(), __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getDurationUnit(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getOpenDurationValueForAngular__CachedResult: string = undefined;
    public getOpenDurationValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenDurationValueForAngular__CachedResult === undefined) {
            this.getOpenDurationValueForAngular__CachedResult = null;
            this.getOpenDurationValueForAngular__update();
        }
        return this.getOpenDurationValueForAngular__CachedResult;
    }

    public getOpenDurationValueForAngular__update(): void {
        
        Promise.resolve(this.getOpenDurationValueForAngular(
            this.createDomainObserverRegisterFunction('getOpenDurationValueForAngular__update' + this.computeHash([]), () => this.getOpenDurationValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOpenDurationValueForAngular__update' + this.computeHash([]), () => this.getOpenDurationValueForAngular__update())
        )).then(__v => this.getOpenDurationValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOpenDurationValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOpenDurationValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOpenDurationHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getOpenDurationHeightForAngular__CachedResult: string = undefined;
    public getOpenDurationHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenDurationHeightForAngular__CachedResult === undefined) {
            this.getOpenDurationHeightForAngular__CachedResult = null;
            this.getOpenDurationHeightForAngular__update();
        }
        return this.getOpenDurationHeightForAngular__CachedResult;
    }

    public getOpenDurationHeightForAngular__update(): void {
        
        Promise.resolve(this.getOpenDurationHeightForAngular(
            this.createDomainObserverRegisterFunction('getOpenDurationHeightForAngular__update' + this.computeHash([]), () => this.getOpenDurationHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOpenDurationHeightForAngular__update' + this.computeHash([]), () => this.getOpenDurationHeightForAngular__update())
        )).then(__v => this.getOpenDurationHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOpenDurationHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOpenDurationHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public requestEdit(val_$_$0: Schedule, val_$_$1: (p1: Schedule) => void, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getOpenButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Edit";
        return val_$;
    }

    private getOpenButtonLabelForAngular__CachedResult: string = undefined;
    public getOpenButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenButtonLabelForAngular__CachedResult === undefined) {
            this.getOpenButtonLabelForAngular__CachedResult = null;
            this.getOpenButtonLabelForAngular__update();
        }
        return this.getOpenButtonLabelForAngular__CachedResult;
    }

    public getOpenButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getOpenButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getOpenButtonLabelForAngular__update' + this.computeHash([]), () => this.getOpenButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOpenButtonLabelForAngular__update' + this.computeHash([]), () => this.getOpenButtonLabelForAngular__update())
        )).then(__v => this.getOpenButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOpenButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOpenButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public openButtonLeftClick(event_$: void) {
        if (this.requestEdit(this.getSchedule(), <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this.getEdit()))) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.requestEdit(this.getSchedule(), <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this.getEdit()))));
        }
    }

    public getOpenBoxRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getOpenBoxRowGapForAngular__CachedResult: string = undefined;
    public getOpenBoxRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenBoxRowGapForAngular__CachedResult === undefined) {
            this.getOpenBoxRowGapForAngular__CachedResult = null;
            this.getOpenBoxRowGapForAngular__update();
        }
        return this.getOpenBoxRowGapForAngular__CachedResult;
    }

    public getOpenBoxRowGapForAngular__update(): void {
        
        Promise.resolve(this.getOpenBoxRowGapForAngular(
            this.createDomainObserverRegisterFunction('getOpenBoxRowGapForAngular__update' + this.computeHash([]), () => this.getOpenBoxRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOpenBoxRowGapForAngular__update' + this.computeHash([]), () => this.getOpenBoxRowGapForAngular__update())
        )).then(__v => this.getOpenBoxRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOpenBoxRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOpenBoxRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOpenBoxHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getOpenBoxHeightForAngular__CachedResult: string = undefined;
    public getOpenBoxHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenBoxHeightForAngular__CachedResult === undefined) {
            this.getOpenBoxHeightForAngular__CachedResult = null;
            this.getOpenBoxHeightForAngular__update();
        }
        return this.getOpenBoxHeightForAngular__CachedResult;
    }

    public getOpenBoxHeightForAngular__update(): void {
        
        Promise.resolve(this.getOpenBoxHeightForAngular(
            this.createDomainObserverRegisterFunction('getOpenBoxHeightForAngular__update' + this.computeHash([]), () => this.getOpenBoxHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOpenBoxHeightForAngular__update' + this.computeHash([]), () => this.getOpenBoxHeightForAngular__update())
        )).then(__v => this.getOpenBoxHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOpenBoxHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOpenBoxHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    initEdit() {
        if (!this._editSetExternally){
        }
    }

    async initSchedule() {
        if (!this._scheduleSetExternally){
            if (this.gui_scheduling_UnconfirmedEntry_schedule_RoutingId != null){
                this.setScheduleInternal((await DtpsManager.getScheduleSure(this.gui_scheduling_UnconfirmedEntry_schedule_RoutingId)));
            } else {
                this.setScheduleInternal((await DtpsManager.scheduleBuilder()));
            }
        }
        this.initEdit();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSchedule();
    }

    public destroy() {
    }
}
UnconfirmedEntryTOP["__class"] = "gui.scheduling.UnconfirmedEntryTOP";



