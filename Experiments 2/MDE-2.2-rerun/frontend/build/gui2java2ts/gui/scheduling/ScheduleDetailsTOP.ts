/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { DurationUnit } from 'dtps/DurationUnit';
import { RepeatUnit } from 'dtps/RepeatUnit';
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

    /*private*/ _edit: (p1: void) => void;

    _editSetExternally: boolean;

    /*private*/ _done: (p1: void) => void;

    _doneSetExternally: boolean;

    public constructor() {
        if (this._schedule === undefined) { this._schedule = null; }
        this._scheduleSetExternally = false;
        if (this.gui_scheduling_ScheduleDetails_schedule_RoutingId === undefined) { this.gui_scheduling_ScheduleDetails_schedule_RoutingId = null; }
        if (this._edit === undefined) { this._edit = null; }
        this._editSetExternally = false;
        if (this._done === undefined) { this._done = null; }
        this._doneSetExternally = false;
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

    public getEdit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this._edit));
    }

    private getEditForAngular__CachedResult: (p1: void) => void = undefined;
    public getEditForAngular__ChangeDetection(): (p1: void) => void {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(__regObsToStateVar(this.getEdit(), "_edit")));
    }

    public notifyEditObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_edit", "gui.scheduling.ScheduleDetails" + this.uniqueIdentifier);
        this.getEditForAngular__update();
    }

    public setEdit(val: (p1: void) => void) {
        this._editSetExternally = true;
        this._edit = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
        this.notifyEditObservers();
    }

    setEditInternal(val: (p1: void) => void) {
        this._edit = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
    }

    public getDone(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this._done));
    }

    private getDoneForAngular__CachedResult: (p1: void) => void = undefined;
    public getDoneForAngular__ChangeDetection(): (p1: void) => void {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDoneForAngular__CachedResult === undefined) {
            this.getDoneForAngular__CachedResult = null;
            this.getDoneForAngular__update();
        }
        return this.getDoneForAngular__CachedResult;
    }

    public getDoneForAngular__update(): void {
        
        Promise.resolve(this.getDoneForAngular(
            this.createDomainObserverRegisterFunction('getDoneForAngular__update' + this.computeHash([]), () => this.getDoneForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDoneForAngular__update' + this.computeHash([]), () => this.getDoneForAngular__update())
        )).then(__v => this.getDoneForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDoneForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(__regObsToStateVar(this.getDone(), "_done")));
    }

    public notifyDoneObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_done", "gui.scheduling.ScheduleDetails" + this.uniqueIdentifier);
        this.getDoneForAngular__update();
    }

    public setDone(val: (p1: void) => void) {
        this._doneSetExternally = true;
        this._done = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
        this.notifyDoneObservers();
    }

    setDoneInternal(val: (p1: void) => void) {
        this._done = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
    }

    public getGemText0Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Description";
        return val_$;
    }

    private getGemText0ValueForAngular__CachedResult: string = undefined;
    public getGemText0ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText0ValueForAngular__CachedResult === undefined) {
            this.getGemText0ValueForAngular__CachedResult = null;
            this.getGemText0ValueForAngular__update();
        }
        return this.getGemText0ValueForAngular__CachedResult;
    }

    public getGemText0ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText0ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText0ValueForAngular__update' + this.computeHash([]), () => this.getGemText0ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText0ValueForAngular__update' + this.computeHash([]), () => this.getGemText0ValueForAngular__update())
        )).then(__v => this.getGemText0ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText0ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText0Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDescriptionValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getDescription();
        return val_$;
    }

    private getDescriptionValueValueForAngular__CachedResult: string = undefined;
    public getDescriptionValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDescriptionValueValueForAngular__CachedResult === undefined) {
            this.getDescriptionValueValueForAngular__CachedResult = null;
            this.getDescriptionValueValueForAngular__update();
        }
        return this.getDescriptionValueValueForAngular__CachedResult;
    }

    public getDescriptionValueValueForAngular__update(): void {
        
        Promise.resolve(this.getDescriptionValueValueForAngular(
            this.createDomainObserverRegisterFunction('getDescriptionValueValueForAngular__update' + this.computeHash([]), () => this.getDescriptionValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDescriptionValueValueForAngular__update' + this.computeHash([]), () => this.getDescriptionValueValueForAngular__update())
        )).then(__v => this.getDescriptionValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDescriptionValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDescriptionValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText1Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machine";
        return val_$;
    }

    private getGemText1ValueForAngular__CachedResult: string = undefined;
    public getGemText1ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText1ValueForAngular__CachedResult === undefined) {
            this.getGemText1ValueForAngular__CachedResult = null;
            this.getGemText1ValueForAngular__update();
        }
        return this.getGemText1ValueForAngular__CachedResult;
    }

    public getGemText1ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText1ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText1ValueForAngular__update' + this.computeHash([]), () => this.getGemText1ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText1ValueForAngular__update' + this.computeHash([]), () => this.getGemText1ValueForAngular__update())
        )).then(__v => this.getGemText1ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText1ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText1Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public machineName(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getMachineValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = this.machineName(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getMachine(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineValueValueForAngular__CachedResult: string = undefined;
    public getMachineValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineValueValueForAngular__CachedResult === undefined) {
            this.getMachineValueValueForAngular__CachedResult = null;
            this.getMachineValueValueForAngular__update();
        }
        return this.getMachineValueValueForAngular__CachedResult;
    }

    public getMachineValueValueForAngular__update(): void {
        
        Promise.resolve(this.getMachineValueValueForAngular(
            this.createDomainObserverRegisterFunction('getMachineValueValueForAngular__update' + this.computeHash([]), () => this.getMachineValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineValueValueForAngular__update' + this.computeHash([]), () => this.getMachineValueValueForAngular__update())
        )).then(__v => this.getMachineValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText2Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Start";
        return val_$;
    }

    private getGemText2ValueForAngular__CachedResult: string = undefined;
    public getGemText2ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText2ValueForAngular__CachedResult === undefined) {
            this.getGemText2ValueForAngular__CachedResult = null;
            this.getGemText2ValueForAngular__update();
        }
        return this.getGemText2ValueForAngular__CachedResult;
    }

    public getGemText2ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText2ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText2ValueForAngular__update' + this.computeHash([]), () => this.getGemText2ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText2ValueForAngular__update' + this.computeHash([]), () => this.getGemText2ValueForAngular__update())
        )).then(__v => this.getGemText2ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText2ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText2Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public start(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getStartValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = this.start(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getStartTime(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStartValueValueForAngular__CachedResult: string = undefined;
    public getStartValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartValueValueForAngular__CachedResult === undefined) {
            this.getStartValueValueForAngular__CachedResult = null;
            this.getStartValueValueForAngular__update();
        }
        return this.getStartValueValueForAngular__CachedResult;
    }

    public getStartValueValueForAngular__update(): void {
        
        Promise.resolve(this.getStartValueValueForAngular(
            this.createDomainObserverRegisterFunction('getStartValueValueForAngular__update' + this.computeHash([]), () => this.getStartValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStartValueValueForAngular__update' + this.computeHash([]), () => this.getStartValueValueForAngular__update())
        )).then(__v => this.getStartValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStartValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStartValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText3Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Duration";
        return val_$;
    }

    private getGemText3ValueForAngular__CachedResult: string = undefined;
    public getGemText3ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText3ValueForAngular__CachedResult === undefined) {
            this.getGemText3ValueForAngular__CachedResult = null;
            this.getGemText3ValueForAngular__update();
        }
        return this.getGemText3ValueForAngular__CachedResult;
    }

    public getGemText3ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText3ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText3ValueForAngular__update' + this.computeHash([]), () => this.getGemText3ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText3ValueForAngular__update' + this.computeHash([]), () => this.getGemText3ValueForAngular__update())
        )).then(__v => this.getGemText3ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText3ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText3Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public duration(val_$_$0: number, val_$_$1: DurationUnit, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getDurationValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = this.duration(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getDuration(), __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getDurationUnit(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDurationValueValueForAngular__CachedResult: string = undefined;
    public getDurationValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationValueValueForAngular__CachedResult === undefined) {
            this.getDurationValueValueForAngular__CachedResult = null;
            this.getDurationValueValueForAngular__update();
        }
        return this.getDurationValueValueForAngular__CachedResult;
    }

    public getDurationValueValueForAngular__update(): void {
        
        Promise.resolve(this.getDurationValueValueForAngular(
            this.createDomainObserverRegisterFunction('getDurationValueValueForAngular__update' + this.computeHash([]), () => this.getDurationValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationValueValueForAngular__update' + this.computeHash([]), () => this.getDurationValueValueForAngular__update())
        )).then(__v => this.getDurationValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText4Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Interval";
        return val_$;
    }

    private getGemText4ValueForAngular__CachedResult: string = undefined;
    public getGemText4ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText4ValueForAngular__CachedResult === undefined) {
            this.getGemText4ValueForAngular__CachedResult = null;
            this.getGemText4ValueForAngular__update();
        }
        return this.getGemText4ValueForAngular__CachedResult;
    }

    public getGemText4ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText4ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText4ValueForAngular__update' + this.computeHash([]), () => this.getGemText4ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText4ValueForAngular__update' + this.computeHash([]), () => this.getGemText4ValueForAngular__update())
        )).then(__v => this.getGemText4ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText4ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText4Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public interval(val_$_$0: number, val_$_$1: RepeatUnit, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getIntervalValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = this.interval(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getRepeatEvery(), __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getRepeatUnit(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getIntervalValueValueForAngular__CachedResult: string = undefined;
    public getIntervalValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalValueValueForAngular__CachedResult === undefined) {
            this.getIntervalValueValueForAngular__CachedResult = null;
            this.getIntervalValueValueForAngular__update();
        }
        return this.getIntervalValueValueForAngular__CachedResult;
    }

    public getIntervalValueValueForAngular__update(): void {
        
        Promise.resolve(this.getIntervalValueValueForAngular(
            this.createDomainObserverRegisterFunction('getIntervalValueValueForAngular__update' + this.computeHash([]), () => this.getIntervalValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalValueValueForAngular__update' + this.computeHash([]), () => this.getIntervalValueValueForAngular__update())
        )).then(__v => this.getIntervalValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText5Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Applied to monitoring";
        return val_$;
    }

    private getGemText5ValueForAngular__CachedResult: string = undefined;
    public getGemText5ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText5ValueForAngular__CachedResult === undefined) {
            this.getGemText5ValueForAngular__CachedResult = null;
            this.getGemText5ValueForAngular__update();
        }
        return this.getGemText5ValueForAngular__CachedResult;
    }

    public getGemText5ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText5ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText5ValueForAngular__update' + this.computeHash([]), () => this.getGemText5ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText5ValueForAngular__update' + this.computeHash([]), () => this.getGemText5ValueForAngular__update())
        )).then(__v => this.getGemText5ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText5ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText5Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public yesNo(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getAppliedValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).isApplyToMonitoring(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getAppliedValueValueForAngular__CachedResult: string = undefined;
    public getAppliedValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getAppliedValueValueForAngular__CachedResult === undefined) {
            this.getAppliedValueValueForAngular__CachedResult = null;
            this.getAppliedValueValueForAngular__update();
        }
        return this.getAppliedValueValueForAngular__CachedResult;
    }

    public getAppliedValueValueForAngular__update(): void {
        
        Promise.resolve(this.getAppliedValueValueForAngular(
            this.createDomainObserverRegisterFunction('getAppliedValueValueForAngular__update' + this.computeHash([]), () => this.getAppliedValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getAppliedValueValueForAngular__update' + this.computeHash([]), () => this.getAppliedValueValueForAngular__update())
        )).then(__v => this.getAppliedValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getAppliedValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getAppliedValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsGridColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getDetailsGridColGapForAngular__CachedResult: string = undefined;
    public getDetailsGridColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsGridColGapForAngular__CachedResult === undefined) {
            this.getDetailsGridColGapForAngular__CachedResult = null;
            this.getDetailsGridColGapForAngular__update();
        }
        return this.getDetailsGridColGapForAngular__CachedResult;
    }

    public getDetailsGridColGapForAngular__update(): void {
        
        Promise.resolve(this.getDetailsGridColGapForAngular(
            this.createDomainObserverRegisterFunction('getDetailsGridColGapForAngular__update' + this.computeHash([]), () => this.getDetailsGridColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsGridColGapForAngular__update' + this.computeHash([]), () => this.getDetailsGridColGapForAngular__update())
        )).then(__v => this.getDetailsGridColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsGridColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsGridColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsGridRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getDetailsGridRowGapForAngular__CachedResult: string = undefined;
    public getDetailsGridRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsGridRowGapForAngular__CachedResult === undefined) {
            this.getDetailsGridRowGapForAngular__CachedResult = null;
            this.getDetailsGridRowGapForAngular__update();
        }
        return this.getDetailsGridRowGapForAngular__CachedResult;
    }

    public getDetailsGridRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDetailsGridRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDetailsGridRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsGridRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsGridRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsGridRowGapForAngular__update())
        )).then(__v => this.getDetailsGridRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsGridRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsGridRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public isUnconfirmed(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getTimeHintValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "The time of this schedule is not fixed yet. Edit it to set one.";
        return val_$;
    }

    private getTimeHintValueForAngular__CachedResult: string = undefined;
    public getTimeHintValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimeHintValueForAngular__CachedResult === undefined) {
            this.getTimeHintValueForAngular__CachedResult = null;
            this.getTimeHintValueForAngular__update();
        }
        return this.getTimeHintValueForAngular__CachedResult;
    }

    public getTimeHintValueForAngular__update(): void {
        
        Promise.resolve(this.getTimeHintValueForAngular(
            this.createDomainObserverRegisterFunction('getTimeHintValueForAngular__update' + this.computeHash([]), () => this.getTimeHintValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimeHintValueForAngular__update' + this.computeHash([]), () => this.getTimeHintValueForAngular__update())
        )).then(__v => this.getTimeHintValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimeHintValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimeHintValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimeHintHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getTimeHintHeightForAngular__CachedResult: string = undefined;
    public getTimeHintHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimeHintHeightForAngular__CachedResult === undefined) {
            this.getTimeHintHeightForAngular__CachedResult = null;
            this.getTimeHintHeightForAngular__update();
        }
        return this.getTimeHintHeightForAngular__CachedResult;
    }

    public getTimeHintHeightForAngular__update(): void {
        
        Promise.resolve(this.getTimeHintHeightForAngular(
            this.createDomainObserverRegisterFunction('getTimeHintHeightForAngular__update' + this.computeHash([]), () => this.getTimeHintHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimeHintHeightForAngular__update' + this.computeHash([]), () => this.getTimeHintHeightForAngular__update())
        )).then(__v => this.getTimeHintHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimeHintHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimeHintHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard6Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        return this.isUnconfirmed(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).isExactTimeSpecified(), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard6ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard6ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard6ConditionForAngular__CachedResult === undefined) {
            this.getGuard6ConditionForAngular__CachedResult = null;
            this.getGuard6ConditionForAngular__update();
        }
        return this.getGuard6ConditionForAngular__CachedResult;
    }

    public getGuard6ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard6ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard6ConditionForAngular__update' + this.computeHash([]), () => this.getGuard6ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard6ConditionForAngular__update' + this.computeHash([]), () => this.getGuard6ConditionForAngular__update())
        )).then(__v => this.getGuard6ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard6ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard6Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Edit";
        return val_$;
    }

    private getEditButtonLabelForAngular__CachedResult: string = undefined;
    public getEditButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditButtonLabelForAngular__CachedResult === undefined) {
            this.getEditButtonLabelForAngular__CachedResult = null;
            this.getEditButtonLabelForAngular__update();
        }
        return this.getEditButtonLabelForAngular__CachedResult;
    }

    public getEditButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getEditButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getEditButtonLabelForAngular__update' + this.computeHash([]), () => this.getEditButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditButtonLabelForAngular__update' + this.computeHash([]), () => this.getEditButtonLabelForAngular__update())
        )).then(__v => this.getEditButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public editButtonLeftClick(event_$: void) {
        if (this.getEdit() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.getEdit());
        }
    }

    public async removeSchedule(val_$_$0: Schedule, val_$_$1: (p1: void) => void, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getDeleteButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Delete";
        return val_$;
    }

    private getDeleteButtonLabelForAngular__CachedResult: string = undefined;
    public getDeleteButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDeleteButtonLabelForAngular__CachedResult === undefined) {
            this.getDeleteButtonLabelForAngular__CachedResult = null;
            this.getDeleteButtonLabelForAngular__update();
        }
        return this.getDeleteButtonLabelForAngular__CachedResult;
    }

    public getDeleteButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getDeleteButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getDeleteButtonLabelForAngular__update' + this.computeHash([]), () => this.getDeleteButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDeleteButtonLabelForAngular__update' + this.computeHash([]), () => this.getDeleteButtonLabelForAngular__update())
        )).then(__v => this.getDeleteButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDeleteButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDeleteButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async deleteButtonLeftClick(event_$: void) {
        if (await this.removeSchedule(this.getSchedule(), <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this.getDone()))) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.removeSchedule(this.getSchedule(), <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this.getDone())))));
        }
    }

    public getCloseButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Close";
        return val_$;
    }

    private getCloseButtonLabelForAngular__CachedResult: string = undefined;
    public getCloseButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCloseButtonLabelForAngular__CachedResult === undefined) {
            this.getCloseButtonLabelForAngular__CachedResult = null;
            this.getCloseButtonLabelForAngular__update();
        }
        return this.getCloseButtonLabelForAngular__CachedResult;
    }

    public getCloseButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getCloseButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getCloseButtonLabelForAngular__update' + this.computeHash([]), () => this.getCloseButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCloseButtonLabelForAngular__update' + this.computeHash([]), () => this.getCloseButtonLabelForAngular__update())
        )).then(__v => this.getCloseButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCloseButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCloseButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public closeButtonLeftClick(event_$: void) {
        if (this.getDone() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.getDone());
        }
    }

    public getActionRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getActionRowColGapForAngular__CachedResult: string = undefined;
    public getActionRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActionRowColGapForAngular__CachedResult === undefined) {
            this.getActionRowColGapForAngular__CachedResult = null;
            this.getActionRowColGapForAngular__update();
        }
        return this.getActionRowColGapForAngular__CachedResult;
    }

    public getActionRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getActionRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getActionRowColGapForAngular__update' + this.computeHash([]), () => this.getActionRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActionRowColGapForAngular__update' + this.computeHash([]), () => this.getActionRowColGapForAngular__update())
        )).then(__v => this.getActionRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActionRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActionRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getActionRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getActionRowRowGapForAngular__CachedResult: string = undefined;
    public getActionRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActionRowRowGapForAngular__CachedResult === undefined) {
            this.getActionRowRowGapForAngular__CachedResult = null;
            this.getActionRowRowGapForAngular__update();
        }
        return this.getActionRowRowGapForAngular__CachedResult;
    }

    public getActionRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getActionRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getActionRowRowGapForAngular__update' + this.computeHash([]), () => this.getActionRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActionRowRowGapForAngular__update' + this.computeHash([]), () => this.getActionRowRowGapForAngular__update())
        )).then(__v => this.getActionRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActionRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActionRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getActionRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getActionRowWrapForAngular__CachedResult: string = undefined;
    public getActionRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActionRowWrapForAngular__CachedResult === undefined) {
            this.getActionRowWrapForAngular__CachedResult = null;
            this.getActionRowWrapForAngular__update();
        }
        return this.getActionRowWrapForAngular__CachedResult;
    }

    public getActionRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getActionRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getActionRowWrapForAngular__update' + this.computeHash([]), () => this.getActionRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActionRowWrapForAngular__update' + this.computeHash([]), () => this.getActionRowWrapForAngular__update())
        )).then(__v => this.getActionRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActionRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActionRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getActionRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getActionRowHeightForAngular__CachedResult: string = undefined;
    public getActionRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActionRowHeightForAngular__CachedResult === undefined) {
            this.getActionRowHeightForAngular__CachedResult = null;
            this.getActionRowHeightForAngular__update();
        }
        return this.getActionRowHeightForAngular__CachedResult;
    }

    public getActionRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getActionRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getActionRowHeightForAngular__update' + this.computeHash([]), () => this.getActionRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActionRowHeightForAngular__update' + this.computeHash([]), () => this.getActionRowHeightForAngular__update())
        )).then(__v => this.getActionRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActionRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActionRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10px";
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

    initDone() {
        if (!this._doneSetExternally){
        }
    }

    initEdit() {
        if (!this._editSetExternally){
        }
        this.initDone();
    }

    async initSchedule() {
        if (!this._scheduleSetExternally){
            if (this.gui_scheduling_ScheduleDetails_schedule_RoutingId != null){
                this.setScheduleInternal((await DtpsManager.getScheduleSure(this.gui_scheduling_ScheduleDetails_schedule_RoutingId)));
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
ScheduleDetailsTOP["__class"] = "gui.scheduling.ScheduleDetailsTOP";



