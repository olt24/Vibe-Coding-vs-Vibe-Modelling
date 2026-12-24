/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { Schedule } from 'dtps/Schedule';
import { StringHelper } from '@umlp/commonj2ts';
import { TimeSeriesData } from '@umlp/charts';
import { Option } from '@umlp/input';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class TimePlannerTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = TimePlannerTOP.nextId++;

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
            let hash: number = TimePlannerTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.TimePlanner" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.TimePlanner" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _schedules: Array<Schedule>;

    _schedulesSetExternally: boolean;

    /*private*/ _machine: string;

    _machineSetExternally: boolean;

    /*private*/ _draft: string;

    _draftSetExternally: boolean;

    public constructor() {
        if (this._schedules === undefined) { this._schedules = null; }
        this._schedulesSetExternally = false;
        if (this._machine === undefined) { this._machine = null; }
        this._machineSetExternally = false;
        if (this._draft === undefined) { this._draft = null; }
        this._draftSetExternally = false;
    }

    public getSchedules(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Schedule> {
        return this._schedules;
    }

    private getSchedulesForAngular__CachedResult: Array<Schedule> = undefined;
    public getSchedulesForAngular__ChangeDetection(): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchedulesForAngular__CachedResult === undefined) {
            this.getSchedulesForAngular__CachedResult = null;
            this.getSchedulesForAngular__update();
        }
        return this.getSchedulesForAngular__CachedResult;
    }

    public getSchedulesForAngular__update(): void {
        
        Promise.resolve(this.getSchedulesForAngular(
            this.createDomainObserverRegisterFunction('getSchedulesForAngular__update' + this.computeHash([]), () => this.getSchedulesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchedulesForAngular__update' + this.computeHash([]), () => this.getSchedulesForAngular__update())
        )).then(__v => this.getSchedulesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSchedulesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))));
    }

    public notifySchedulesObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_schedules", "gui.scheduling.TimePlanner" + this.uniqueIdentifier);
        this.getSchedulesForAngular__update();
    }

    public setSchedules(val: Array<Schedule>) {
        this._schedulesSetExternally = true;
        this._schedules = val;
        this.notifySchedulesObservers();
    }

    setSchedulesInternal(val: Array<Schedule>) {
        this._schedules = val;
    }

    public getMachine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._machine;
    }

    private getMachineForAngular__CachedResult: string = undefined;
    public getMachineForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineForAngular__CachedResult === undefined) {
            this.getMachineForAngular__CachedResult = null;
            this.getMachineForAngular__update();
        }
        return this.getMachineForAngular__CachedResult;
    }

    public getMachineForAngular__update(): void {
        
        Promise.resolve(this.getMachineForAngular(
            this.createDomainObserverRegisterFunction('getMachineForAngular__update' + this.computeHash([]), () => this.getMachineForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineForAngular__update' + this.computeHash([]), () => this.getMachineForAngular__update())
        )).then(__v => this.getMachineForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine");
    }

    public notifyMachineObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_machine", "gui.scheduling.TimePlanner" + this.uniqueIdentifier);
        this.getMachineForAngular__update();
    }

    public setMachine(val: string) {
        this._machineSetExternally = true;
        this._machine = val;
        this.notifyMachineObservers();
    }

    setMachineInternal(val: string) {
        this._machine = val;
    }

    public getDraft(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._draft;
    }

    private getDraftForAngular__CachedResult: string = undefined;
    public getDraftForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftForAngular__CachedResult === undefined) {
            this.getDraftForAngular__CachedResult = null;
            this.getDraftForAngular__update();
        }
        return this.getDraftForAngular__CachedResult;
    }

    public getDraftForAngular__update(): void {
        
        Promise.resolve(this.getDraftForAngular(
            this.createDomainObserverRegisterFunction('getDraftForAngular__update' + this.computeHash([]), () => this.getDraftForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftForAngular__update' + this.computeHash([]), () => this.getDraftForAngular__update())
        )).then(__v => this.getDraftForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDraft(__regObsToDomainObj, __regObsToStateVar), "_draft");
    }

    public notifyDraftObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_draft", "gui.scheduling.TimePlanner" + this.uniqueIdentifier);
        this.getDraftForAngular__update();
    }

    public setDraft(val: string) {
        this._draftSetExternally = true;
        this._draft = val;
        this.notifyDraftObservers();
    }

    setDraftInternal(val: string) {
        this._draft = val;
    }

    public async machineOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getPlanMachineInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "18rem";
        return val_$;
    }

    private getPlanMachineInputWidthForAngular__CachedResult: string = undefined;
    public getPlanMachineInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlanMachineInputWidthForAngular__CachedResult === undefined) {
            this.getPlanMachineInputWidthForAngular__CachedResult = null;
            this.getPlanMachineInputWidthForAngular__update();
        }
        return this.getPlanMachineInputWidthForAngular__CachedResult;
    }

    public getPlanMachineInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getPlanMachineInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getPlanMachineInputWidthForAngular__update' + this.computeHash([]), () => this.getPlanMachineInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlanMachineInputWidthForAngular__update' + this.computeHash([]), () => this.getPlanMachineInputWidthForAngular__update())
        )).then(__v => this.getPlanMachineInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlanMachineInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlanMachineInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPlanMachineInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machine";
        return val_$;
    }

    private getPlanMachineInputLabelTextForAngular__CachedResult: string = undefined;
    public getPlanMachineInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlanMachineInputLabelTextForAngular__CachedResult === undefined) {
            this.getPlanMachineInputLabelTextForAngular__CachedResult = null;
            this.getPlanMachineInputLabelTextForAngular__update();
        }
        return this.getPlanMachineInputLabelTextForAngular__CachedResult;
    }

    public getPlanMachineInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getPlanMachineInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getPlanMachineInputLabelTextForAngular__update' + this.computeHash([]), () => this.getPlanMachineInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlanMachineInputLabelTextForAngular__update' + this.computeHash([]), () => this.getPlanMachineInputLabelTextForAngular__update())
        )).then(__v => this.getPlanMachineInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlanMachineInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlanMachineInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getPlanMachineInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.machineOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getPlanMachineInputOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getPlanMachineInputOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlanMachineInputOptionsForAngular__CachedResult === undefined) {
            this.getPlanMachineInputOptionsForAngular__CachedResult = null;
            this.getPlanMachineInputOptionsForAngular__update();
        }
        return this.getPlanMachineInputOptionsForAngular__CachedResult;
    }

    public getPlanMachineInputOptionsForAngular__update(): void {
        
        Promise.resolve(this.getPlanMachineInputOptionsForAngular(
            this.createDomainObserverRegisterFunction('getPlanMachineInputOptionsForAngular__update' + this.computeHash([]), () => this.getPlanMachineInputOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlanMachineInputOptionsForAngular__update' + this.computeHash([]), () => this.getPlanMachineInputOptionsForAngular__update())
        )).then(__v => this.getPlanMachineInputOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getPlanMachineInputOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getPlanMachineInputOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getPlanMachineInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine");
        return val_$;
    }

    private getPlanMachineInputEntryForAngular__CachedResult: string = undefined;
    public getPlanMachineInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlanMachineInputEntryForAngular__CachedResult === undefined) {
            this.getPlanMachineInputEntryForAngular__CachedResult = null;
            this.getPlanMachineInputEntryForAngular__update();
        }
        return this.getPlanMachineInputEntryForAngular__CachedResult;
    }

    public getPlanMachineInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getPlanMachineInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getPlanMachineInputEntryForAngular__update' + this.computeHash([]), () => this.getPlanMachineInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlanMachineInputEntryForAngular__update' + this.computeHash([]), () => this.getPlanMachineInputEntryForAngular__update())
        )).then(__v => this.getPlanMachineInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlanMachineInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlanMachineInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertPlanMachineInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setPlanMachineInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertPlanMachineInputEntry(conv_val_$);
        this.setMachine(val_$);
    }

    public getMachineChoiceHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMachineChoiceHeightForAngular__CachedResult: string = undefined;
    public getMachineChoiceHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineChoiceHeightForAngular__CachedResult === undefined) {
            this.getMachineChoiceHeightForAngular__CachedResult = null;
            this.getMachineChoiceHeightForAngular__update();
        }
        return this.getMachineChoiceHeightForAngular__CachedResult;
    }

    public getMachineChoiceHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachineChoiceHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachineChoiceHeightForAngular__update' + this.computeHash([]), () => this.getMachineChoiceHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineChoiceHeightForAngular__update' + this.computeHash([]), () => this.getMachineChoiceHeightForAngular__update())
        )).then(__v => this.getMachineChoiceHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineChoiceHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineChoiceHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineChoiceWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getMachineChoiceWrapForAngular__CachedResult: string = undefined;
    public getMachineChoiceWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineChoiceWrapForAngular__CachedResult === undefined) {
            this.getMachineChoiceWrapForAngular__CachedResult = null;
            this.getMachineChoiceWrapForAngular__update();
        }
        return this.getMachineChoiceWrapForAngular__CachedResult;
    }

    public getMachineChoiceWrapForAngular__update(): void {
        
        Promise.resolve(this.getMachineChoiceWrapForAngular(
            this.createDomainObserverRegisterFunction('getMachineChoiceWrapForAngular__update' + this.computeHash([]), () => this.getMachineChoiceWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineChoiceWrapForAngular__update' + this.computeHash([]), () => this.getMachineChoiceWrapForAngular__update())
        )).then(__v => this.getMachineChoiceWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineChoiceWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineChoiceWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public headline(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getTimelineTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.headline(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getTimelineTitleValueForAngular__CachedResult: string = undefined;
    public getTimelineTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimelineTitleValueForAngular__CachedResult === undefined) {
            this.getTimelineTitleValueForAngular__CachedResult = null;
            this.getTimelineTitleValueForAngular__update();
        }
        return this.getTimelineTitleValueForAngular__CachedResult;
    }

    public getTimelineTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getTimelineTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getTimelineTitleValueForAngular__update' + this.computeHash([]), () => this.getTimelineTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimelineTitleValueForAngular__update' + this.computeHash([]), () => this.getTimelineTitleValueForAngular__update())
        )).then(__v => this.getTimelineTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimelineTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimelineTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimelineTitleHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getTimelineTitleHeightForAngular__CachedResult: string = undefined;
    public getTimelineTitleHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimelineTitleHeightForAngular__CachedResult === undefined) {
            this.getTimelineTitleHeightForAngular__CachedResult = null;
            this.getTimelineTitleHeightForAngular__update();
        }
        return this.getTimelineTitleHeightForAngular__CachedResult;
    }

    public getTimelineTitleHeightForAngular__update(): void {
        
        Promise.resolve(this.getTimelineTitleHeightForAngular(
            this.createDomainObserverRegisterFunction('getTimelineTitleHeightForAngular__update' + this.computeHash([]), () => this.getTimelineTitleHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimelineTitleHeightForAngular__update' + this.computeHash([]), () => this.getTimelineTitleHeightForAngular__update())
        )).then(__v => this.getTimelineTitleHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimelineTitleHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimelineTitleHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public timeline(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): TimeSeriesData {
        return null;
    }

    public getTimelineChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): TimeSeriesData {
        if (false){
            return null;
        }
        const val_$: TimeSeriesData = this.timeline(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getTimelineChartDataForAngular__CachedResult: TimeSeriesData = undefined;
    public getTimelineChartDataForAngular__ChangeDetection(): TimeSeriesData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimelineChartDataForAngular__CachedResult === undefined) {
            this.getTimelineChartDataForAngular__CachedResult = null;
            this.getTimelineChartDataForAngular__update();
        }
        return this.getTimelineChartDataForAngular__CachedResult;
    }

    public getTimelineChartDataForAngular__update(): void {
        
        Promise.resolve(this.getTimelineChartDataForAngular(
            this.createDomainObserverRegisterFunction('getTimelineChartDataForAngular__update' + this.computeHash([]), () => this.getTimelineChartDataForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimelineChartDataForAngular__update' + this.computeHash([]), () => this.getTimelineChartDataForAngular__update())
        )).then(__v => this.getTimelineChartDataForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimelineChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): TimeSeriesData {
        return this.getTimelineChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimelineChartHideLiveDataToggle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = true;
        return val_$;
    }

    private getTimelineChartHideLiveDataToggleForAngular__CachedResult: boolean = undefined;
    public getTimelineChartHideLiveDataToggleForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimelineChartHideLiveDataToggleForAngular__CachedResult === undefined) {
            this.getTimelineChartHideLiveDataToggleForAngular__CachedResult = null;
            this.getTimelineChartHideLiveDataToggleForAngular__update();
        }
        return this.getTimelineChartHideLiveDataToggleForAngular__CachedResult;
    }

    public getTimelineChartHideLiveDataToggleForAngular__update(): void {
        
        Promise.resolve(this.getTimelineChartHideLiveDataToggleForAngular(
            this.createDomainObserverRegisterFunction('getTimelineChartHideLiveDataToggleForAngular__update' + this.computeHash([]), () => this.getTimelineChartHideLiveDataToggleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimelineChartHideLiveDataToggleForAngular__update' + this.computeHash([]), () => this.getTimelineChartHideLiveDataToggleForAngular__update())
        )).then(__v => this.getTimelineChartHideLiveDataToggleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimelineChartHideLiveDataToggleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getTimelineChartHideLiveDataToggle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimelineChartHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "20rem";
        return val_$;
    }

    private getTimelineChartHeightForAngular__CachedResult: string = undefined;
    public getTimelineChartHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimelineChartHeightForAngular__CachedResult === undefined) {
            this.getTimelineChartHeightForAngular__CachedResult = null;
            this.getTimelineChartHeightForAngular__update();
        }
        return this.getTimelineChartHeightForAngular__CachedResult;
    }

    public getTimelineChartHeightForAngular__update(): void {
        
        Promise.resolve(this.getTimelineChartHeightForAngular(
            this.createDomainObserverRegisterFunction('getTimelineChartHeightForAngular__update' + this.computeHash([]), () => this.getTimelineChartHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimelineChartHeightForAngular__update' + this.computeHash([]), () => this.getTimelineChartHeightForAngular__update())
        )).then(__v => this.getTimelineChartHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimelineChartHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimelineChartHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimelineBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getTimelineBodyRowGapForAngular__CachedResult: string = undefined;
    public getTimelineBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimelineBodyRowGapForAngular__CachedResult === undefined) {
            this.getTimelineBodyRowGapForAngular__CachedResult = null;
            this.getTimelineBodyRowGapForAngular__update();
        }
        return this.getTimelineBodyRowGapForAngular__CachedResult;
    }

    public getTimelineBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getTimelineBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getTimelineBodyRowGapForAngular__update' + this.computeHash([]), () => this.getTimelineBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimelineBodyRowGapForAngular__update' + this.computeHash([]), () => this.getTimelineBodyRowGapForAngular__update())
        )).then(__v => this.getTimelineBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimelineBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimelineBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimelineBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getTimelineBodyHeightForAngular__CachedResult: string = undefined;
    public getTimelineBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimelineBodyHeightForAngular__CachedResult === undefined) {
            this.getTimelineBodyHeightForAngular__CachedResult = null;
            this.getTimelineBodyHeightForAngular__update();
        }
        return this.getTimelineBodyHeightForAngular__CachedResult;
    }

    public getTimelineBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getTimelineBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getTimelineBodyHeightForAngular__update' + this.computeHash([]), () => this.getTimelineBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimelineBodyHeightForAngular__update' + this.computeHash([]), () => this.getTimelineBodyHeightForAngular__update())
        )).then(__v => this.getTimelineBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimelineBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimelineBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimelineCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulated hourly throughput";
        return val_$;
    }

    private getTimelineCardTitleForAngular__CachedResult: string = undefined;
    public getTimelineCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimelineCardTitleForAngular__CachedResult === undefined) {
            this.getTimelineCardTitleForAngular__CachedResult = null;
            this.getTimelineCardTitleForAngular__update();
        }
        return this.getTimelineCardTitleForAngular__CachedResult;
    }

    public getTimelineCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getTimelineCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getTimelineCardTitleForAngular__update' + this.computeHash([]), () => this.getTimelineCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimelineCardTitleForAngular__update' + this.computeHash([]), () => this.getTimelineCardTitleForAngular__update())
        )).then(__v => this.getTimelineCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimelineCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimelineCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public bestLine(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getBestHourTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.bestLine(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getBestHourTextValueForAngular__CachedResult: string = undefined;
    public getBestHourTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestHourTextValueForAngular__CachedResult === undefined) {
            this.getBestHourTextValueForAngular__CachedResult = null;
            this.getBestHourTextValueForAngular__update();
        }
        return this.getBestHourTextValueForAngular__CachedResult;
    }

    public getBestHourTextValueForAngular__update(): void {
        
        Promise.resolve(this.getBestHourTextValueForAngular(
            this.createDomainObserverRegisterFunction('getBestHourTextValueForAngular__update' + this.computeHash([]), () => this.getBestHourTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestHourTextValueForAngular__update' + this.computeHash([]), () => this.getBestHourTextValueForAngular__update())
        )).then(__v => this.getBestHourTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestHourTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestHourTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBestHourTextWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBestHourTextWidthForAngular__CachedResult: string = undefined;
    public getBestHourTextWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestHourTextWidthForAngular__CachedResult === undefined) {
            this.getBestHourTextWidthForAngular__CachedResult = null;
            this.getBestHourTextWidthForAngular__update();
        }
        return this.getBestHourTextWidthForAngular__CachedResult;
    }

    public getBestHourTextWidthForAngular__update(): void {
        
        Promise.resolve(this.getBestHourTextWidthForAngular(
            this.createDomainObserverRegisterFunction('getBestHourTextWidthForAngular__update' + this.computeHash([]), () => this.getBestHourTextWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestHourTextWidthForAngular__update' + this.computeHash([]), () => this.getBestHourTextWidthForAngular__update())
        )).then(__v => this.getBestHourTextWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestHourTextWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestHourTextWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBestHourTextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBestHourTextHeightForAngular__CachedResult: string = undefined;
    public getBestHourTextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestHourTextHeightForAngular__CachedResult === undefined) {
            this.getBestHourTextHeightForAngular__CachedResult = null;
            this.getBestHourTextHeightForAngular__update();
        }
        return this.getBestHourTextHeightForAngular__CachedResult;
    }

    public getBestHourTextHeightForAngular__update(): void {
        
        Promise.resolve(this.getBestHourTextHeightForAngular(
            this.createDomainObserverRegisterFunction('getBestHourTextHeightForAngular__update' + this.computeHash([]), () => this.getBestHourTextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestHourTextHeightForAngular__update' + this.computeHash([]), () => this.getBestHourTextHeightForAngular__update())
        )).then(__v => this.getBestHourTextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestHourTextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestHourTextHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public applyBest(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getApplyBestButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Apply as draft";
        return val_$;
    }

    private getApplyBestButtonLabelForAngular__CachedResult: string = undefined;
    public getApplyBestButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getApplyBestButtonLabelForAngular__CachedResult === undefined) {
            this.getApplyBestButtonLabelForAngular__CachedResult = null;
            this.getApplyBestButtonLabelForAngular__update();
        }
        return this.getApplyBestButtonLabelForAngular__CachedResult;
    }

    public getApplyBestButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getApplyBestButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getApplyBestButtonLabelForAngular__update' + this.computeHash([]), () => this.getApplyBestButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getApplyBestButtonLabelForAngular__update' + this.computeHash([]), () => this.getApplyBestButtonLabelForAngular__update())
        )).then(__v => this.getApplyBestButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getApplyBestButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getApplyBestButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public applyBestButtonLeftClick(event_$: void) {
        if (this.applyBest(this.getMachine()) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.applyBest(this.getMachine()));
        }
    }

    public getBestRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getBestRowColGapForAngular__CachedResult: string = undefined;
    public getBestRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestRowColGapForAngular__CachedResult === undefined) {
            this.getBestRowColGapForAngular__CachedResult = null;
            this.getBestRowColGapForAngular__update();
        }
        return this.getBestRowColGapForAngular__CachedResult;
    }

    public getBestRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getBestRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getBestRowColGapForAngular__update' + this.computeHash([]), () => this.getBestRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestRowColGapForAngular__update' + this.computeHash([]), () => this.getBestRowColGapForAngular__update())
        )).then(__v => this.getBestRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBestRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getBestRowRowGapForAngular__CachedResult: string = undefined;
    public getBestRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestRowRowGapForAngular__CachedResult === undefined) {
            this.getBestRowRowGapForAngular__CachedResult = null;
            this.getBestRowRowGapForAngular__update();
        }
        return this.getBestRowRowGapForAngular__CachedResult;
    }

    public getBestRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getBestRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getBestRowRowGapForAngular__update' + this.computeHash([]), () => this.getBestRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestRowRowGapForAngular__update' + this.computeHash([]), () => this.getBestRowRowGapForAngular__update())
        )).then(__v => this.getBestRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBestRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getBestRowWrapForAngular__CachedResult: string = undefined;
    public getBestRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestRowWrapForAngular__CachedResult === undefined) {
            this.getBestRowWrapForAngular__CachedResult = null;
            this.getBestRowWrapForAngular__update();
        }
        return this.getBestRowWrapForAngular__CachedResult;
    }

    public getBestRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getBestRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getBestRowWrapForAngular__update' + this.computeHash([]), () => this.getBestRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestRowWrapForAngular__update' + this.computeHash([]), () => this.getBestRowWrapForAngular__update())
        )).then(__v => this.getBestRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBestRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBestRowHeightForAngular__CachedResult: string = undefined;
    public getBestRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestRowHeightForAngular__CachedResult === undefined) {
            this.getBestRowHeightForAngular__CachedResult = null;
            this.getBestRowHeightForAngular__update();
        }
        return this.getBestRowHeightForAngular__CachedResult;
    }

    public getBestRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getBestRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getBestRowHeightForAngular__update' + this.computeHash([]), () => this.getBestRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestRowHeightForAngular__update' + this.computeHash([]), () => this.getBestRowHeightForAngular__update())
        )).then(__v => this.getBestRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public secondLine(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getSecondHourTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.secondLine(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSecondHourTextValueForAngular__CachedResult: string = undefined;
    public getSecondHourTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondHourTextValueForAngular__CachedResult === undefined) {
            this.getSecondHourTextValueForAngular__CachedResult = null;
            this.getSecondHourTextValueForAngular__update();
        }
        return this.getSecondHourTextValueForAngular__CachedResult;
    }

    public getSecondHourTextValueForAngular__update(): void {
        
        Promise.resolve(this.getSecondHourTextValueForAngular(
            this.createDomainObserverRegisterFunction('getSecondHourTextValueForAngular__update' + this.computeHash([]), () => this.getSecondHourTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondHourTextValueForAngular__update' + this.computeHash([]), () => this.getSecondHourTextValueForAngular__update())
        )).then(__v => this.getSecondHourTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSecondHourTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSecondHourTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSecondHourTextWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getSecondHourTextWidthForAngular__CachedResult: string = undefined;
    public getSecondHourTextWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondHourTextWidthForAngular__CachedResult === undefined) {
            this.getSecondHourTextWidthForAngular__CachedResult = null;
            this.getSecondHourTextWidthForAngular__update();
        }
        return this.getSecondHourTextWidthForAngular__CachedResult;
    }

    public getSecondHourTextWidthForAngular__update(): void {
        
        Promise.resolve(this.getSecondHourTextWidthForAngular(
            this.createDomainObserverRegisterFunction('getSecondHourTextWidthForAngular__update' + this.computeHash([]), () => this.getSecondHourTextWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondHourTextWidthForAngular__update' + this.computeHash([]), () => this.getSecondHourTextWidthForAngular__update())
        )).then(__v => this.getSecondHourTextWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSecondHourTextWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSecondHourTextWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSecondHourTextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getSecondHourTextHeightForAngular__CachedResult: string = undefined;
    public getSecondHourTextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondHourTextHeightForAngular__CachedResult === undefined) {
            this.getSecondHourTextHeightForAngular__CachedResult = null;
            this.getSecondHourTextHeightForAngular__update();
        }
        return this.getSecondHourTextHeightForAngular__CachedResult;
    }

    public getSecondHourTextHeightForAngular__update(): void {
        
        Promise.resolve(this.getSecondHourTextHeightForAngular(
            this.createDomainObserverRegisterFunction('getSecondHourTextHeightForAngular__update' + this.computeHash([]), () => this.getSecondHourTextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondHourTextHeightForAngular__update' + this.computeHash([]), () => this.getSecondHourTextHeightForAngular__update())
        )).then(__v => this.getSecondHourTextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSecondHourTextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSecondHourTextHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public applySecond(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getApplySecondButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Apply as draft";
        return val_$;
    }

    private getApplySecondButtonLabelForAngular__CachedResult: string = undefined;
    public getApplySecondButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getApplySecondButtonLabelForAngular__CachedResult === undefined) {
            this.getApplySecondButtonLabelForAngular__CachedResult = null;
            this.getApplySecondButtonLabelForAngular__update();
        }
        return this.getApplySecondButtonLabelForAngular__CachedResult;
    }

    public getApplySecondButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getApplySecondButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getApplySecondButtonLabelForAngular__update' + this.computeHash([]), () => this.getApplySecondButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getApplySecondButtonLabelForAngular__update' + this.computeHash([]), () => this.getApplySecondButtonLabelForAngular__update())
        )).then(__v => this.getApplySecondButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getApplySecondButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getApplySecondButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public applySecondButtonLeftClick(event_$: void) {
        if (this.applySecond(this.getMachine()) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.applySecond(this.getMachine()));
        }
    }

    public getSecondRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getSecondRowColGapForAngular__CachedResult: string = undefined;
    public getSecondRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondRowColGapForAngular__CachedResult === undefined) {
            this.getSecondRowColGapForAngular__CachedResult = null;
            this.getSecondRowColGapForAngular__update();
        }
        return this.getSecondRowColGapForAngular__CachedResult;
    }

    public getSecondRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getSecondRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getSecondRowColGapForAngular__update' + this.computeHash([]), () => this.getSecondRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondRowColGapForAngular__update' + this.computeHash([]), () => this.getSecondRowColGapForAngular__update())
        )).then(__v => this.getSecondRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSecondRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSecondRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSecondRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getSecondRowRowGapForAngular__CachedResult: string = undefined;
    public getSecondRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondRowRowGapForAngular__CachedResult === undefined) {
            this.getSecondRowRowGapForAngular__CachedResult = null;
            this.getSecondRowRowGapForAngular__update();
        }
        return this.getSecondRowRowGapForAngular__CachedResult;
    }

    public getSecondRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSecondRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSecondRowRowGapForAngular__update' + this.computeHash([]), () => this.getSecondRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondRowRowGapForAngular__update' + this.computeHash([]), () => this.getSecondRowRowGapForAngular__update())
        )).then(__v => this.getSecondRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSecondRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSecondRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSecondRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getSecondRowWrapForAngular__CachedResult: string = undefined;
    public getSecondRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondRowWrapForAngular__CachedResult === undefined) {
            this.getSecondRowWrapForAngular__CachedResult = null;
            this.getSecondRowWrapForAngular__update();
        }
        return this.getSecondRowWrapForAngular__CachedResult;
    }

    public getSecondRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getSecondRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getSecondRowWrapForAngular__update' + this.computeHash([]), () => this.getSecondRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondRowWrapForAngular__update' + this.computeHash([]), () => this.getSecondRowWrapForAngular__update())
        )).then(__v => this.getSecondRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSecondRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSecondRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSecondRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSecondRowHeightForAngular__CachedResult: string = undefined;
    public getSecondRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondRowHeightForAngular__CachedResult === undefined) {
            this.getSecondRowHeightForAngular__CachedResult = null;
            this.getSecondRowHeightForAngular__update();
        }
        return this.getSecondRowHeightForAngular__CachedResult;
    }

    public getSecondRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getSecondRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getSecondRowHeightForAngular__update' + this.computeHash([]), () => this.getSecondRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondRowHeightForAngular__update' + this.computeHash([]), () => this.getSecondRowHeightForAngular__update())
        )).then(__v => this.getSecondRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSecondRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSecondRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public hasDraft(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getDraftTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDraft(__regObsToDomainObj, __regObsToStateVar), "_draft");
        return val_$;
    }

    private getDraftTextValueForAngular__CachedResult: string = undefined;
    public getDraftTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftTextValueForAngular__CachedResult === undefined) {
            this.getDraftTextValueForAngular__CachedResult = null;
            this.getDraftTextValueForAngular__update();
        }
        return this.getDraftTextValueForAngular__CachedResult;
    }

    public getDraftTextValueForAngular__update(): void {
        
        Promise.resolve(this.getDraftTextValueForAngular(
            this.createDomainObserverRegisterFunction('getDraftTextValueForAngular__update' + this.computeHash([]), () => this.getDraftTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftTextValueForAngular__update' + this.computeHash([]), () => this.getDraftTextValueForAngular__update())
        )).then(__v => this.getDraftTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDraftTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDraftTextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDraftTextHeightForAngular__CachedResult: string = undefined;
    public getDraftTextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftTextHeightForAngular__CachedResult === undefined) {
            this.getDraftTextHeightForAngular__CachedResult = null;
            this.getDraftTextHeightForAngular__update();
        }
        return this.getDraftTextHeightForAngular__CachedResult;
    }

    public getDraftTextHeightForAngular__update(): void {
        
        Promise.resolve(this.getDraftTextHeightForAngular(
            this.createDomainObserverRegisterFunction('getDraftTextHeightForAngular__update' + this.computeHash([]), () => this.getDraftTextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftTextHeightForAngular__update' + this.computeHash([]), () => this.getDraftTextHeightForAngular__update())
        )).then(__v => this.getDraftTextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftTextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDraftTextHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDraftNoteValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Shown on this view only: no schedule is created or changed.";
        return val_$;
    }

    private getDraftNoteValueForAngular__CachedResult: string = undefined;
    public getDraftNoteValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftNoteValueForAngular__CachedResult === undefined) {
            this.getDraftNoteValueForAngular__CachedResult = null;
            this.getDraftNoteValueForAngular__update();
        }
        return this.getDraftNoteValueForAngular__CachedResult;
    }

    public getDraftNoteValueForAngular__update(): void {
        
        Promise.resolve(this.getDraftNoteValueForAngular(
            this.createDomainObserverRegisterFunction('getDraftNoteValueForAngular__update' + this.computeHash([]), () => this.getDraftNoteValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftNoteValueForAngular__update' + this.computeHash([]), () => this.getDraftNoteValueForAngular__update())
        )).then(__v => this.getDraftNoteValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftNoteValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDraftNoteValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDraftNoteHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDraftNoteHeightForAngular__CachedResult: string = undefined;
    public getDraftNoteHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftNoteHeightForAngular__CachedResult === undefined) {
            this.getDraftNoteHeightForAngular__CachedResult = null;
            this.getDraftNoteHeightForAngular__update();
        }
        return this.getDraftNoteHeightForAngular__CachedResult;
    }

    public getDraftNoteHeightForAngular__update(): void {
        
        Promise.resolve(this.getDraftNoteHeightForAngular(
            this.createDomainObserverRegisterFunction('getDraftNoteHeightForAngular__update' + this.computeHash([]), () => this.getDraftNoteHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftNoteHeightForAngular__update' + this.computeHash([]), () => this.getDraftNoteHeightForAngular__update())
        )).then(__v => this.getDraftNoteHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftNoteHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDraftNoteHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDraftBoxRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getDraftBoxRowGapForAngular__CachedResult: string = undefined;
    public getDraftBoxRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftBoxRowGapForAngular__CachedResult === undefined) {
            this.getDraftBoxRowGapForAngular__CachedResult = null;
            this.getDraftBoxRowGapForAngular__update();
        }
        return this.getDraftBoxRowGapForAngular__CachedResult;
    }

    public getDraftBoxRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDraftBoxRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDraftBoxRowGapForAngular__update' + this.computeHash([]), () => this.getDraftBoxRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftBoxRowGapForAngular__update' + this.computeHash([]), () => this.getDraftBoxRowGapForAngular__update())
        )).then(__v => this.getDraftBoxRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftBoxRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDraftBoxRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDraftBoxHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDraftBoxHeightForAngular__CachedResult: string = undefined;
    public getDraftBoxHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftBoxHeightForAngular__CachedResult === undefined) {
            this.getDraftBoxHeightForAngular__CachedResult = null;
            this.getDraftBoxHeightForAngular__update();
        }
        return this.getDraftBoxHeightForAngular__CachedResult;
    }

    public getDraftBoxHeightForAngular__update(): void {
        
        Promise.resolve(this.getDraftBoxHeightForAngular(
            this.createDomainObserverRegisterFunction('getDraftBoxHeightForAngular__update' + this.computeHash([]), () => this.getDraftBoxHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftBoxHeightForAngular__update' + this.computeHash([]), () => this.getDraftBoxHeightForAngular__update())
        )).then(__v => this.getDraftBoxHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftBoxHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDraftBoxHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasDraft(__regObsToStateVar(this.getDraft(__regObsToDomainObj, __regObsToStateVar), "_draft"), __regObsToDomainObj, __regObsToStateVar);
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

    public getHoursBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getHoursBodyRowGapForAngular__CachedResult: string = undefined;
    public getHoursBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHoursBodyRowGapForAngular__CachedResult === undefined) {
            this.getHoursBodyRowGapForAngular__CachedResult = null;
            this.getHoursBodyRowGapForAngular__update();
        }
        return this.getHoursBodyRowGapForAngular__CachedResult;
    }

    public getHoursBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getHoursBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getHoursBodyRowGapForAngular__update' + this.computeHash([]), () => this.getHoursBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHoursBodyRowGapForAngular__update' + this.computeHash([]), () => this.getHoursBodyRowGapForAngular__update())
        )).then(__v => this.getHoursBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHoursBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHoursBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHoursBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getHoursBodyHeightForAngular__CachedResult: string = undefined;
    public getHoursBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHoursBodyHeightForAngular__CachedResult === undefined) {
            this.getHoursBodyHeightForAngular__CachedResult = null;
            this.getHoursBodyHeightForAngular__update();
        }
        return this.getHoursBodyHeightForAngular__CachedResult;
    }

    public getHoursBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getHoursBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getHoursBodyHeightForAngular__update' + this.computeHash([]), () => this.getHoursBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHoursBodyHeightForAngular__update' + this.computeHash([]), () => this.getHoursBodyHeightForAngular__update())
        )).then(__v => this.getHoursBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHoursBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHoursBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHoursCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Suggested maintenance hours";
        return val_$;
    }

    private getHoursCardTitleForAngular__CachedResult: string = undefined;
    public getHoursCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHoursCardTitleForAngular__CachedResult === undefined) {
            this.getHoursCardTitleForAngular__CachedResult = null;
            this.getHoursCardTitleForAngular__update();
        }
        return this.getHoursCardTitleForAngular__CachedResult;
    }

    public getHoursCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getHoursCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getHoursCardTitleForAngular__update' + this.computeHash([]), () => this.getHoursCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHoursCardTitleForAngular__update' + this.computeHash([]), () => this.getHoursCardTitleForAngular__update())
        )).then(__v => this.getHoursCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHoursCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHoursCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDescriptionHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Description";
        return val_$;
    }

    private getDescriptionHeaderValueForAngular__CachedResult: string = undefined;
    public getDescriptionHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDescriptionHeaderValueForAngular__CachedResult === undefined) {
            this.getDescriptionHeaderValueForAngular__CachedResult = null;
            this.getDescriptionHeaderValueForAngular__update();
        }
        return this.getDescriptionHeaderValueForAngular__CachedResult;
    }

    public getDescriptionHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getDescriptionHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getDescriptionHeaderValueForAngular__update' + this.computeHash([]), () => this.getDescriptionHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDescriptionHeaderValueForAngular__update' + this.computeHash([]), () => this.getDescriptionHeaderValueForAngular__update())
        )).then(__v => this.getDescriptionHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDescriptionHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDescriptionHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machine";
        return val_$;
    }

    private getMachineHeaderValueForAngular__CachedResult: string = undefined;
    public getMachineHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineHeaderValueForAngular__CachedResult === undefined) {
            this.getMachineHeaderValueForAngular__CachedResult = null;
            this.getMachineHeaderValueForAngular__update();
        }
        return this.getMachineHeaderValueForAngular__CachedResult;
    }

    public getMachineHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getMachineHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getMachineHeaderValueForAngular__update' + this.computeHash([]), () => this.getMachineHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineHeaderValueForAngular__update' + this.computeHash([]), () => this.getMachineHeaderValueForAngular__update())
        )).then(__v => this.getMachineHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStartHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Start";
        return val_$;
    }

    private getStartHeaderValueForAngular__CachedResult: string = undefined;
    public getStartHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartHeaderValueForAngular__CachedResult === undefined) {
            this.getStartHeaderValueForAngular__CachedResult = null;
            this.getStartHeaderValueForAngular__update();
        }
        return this.getStartHeaderValueForAngular__CachedResult;
    }

    public getStartHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getStartHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getStartHeaderValueForAngular__update' + this.computeHash([]), () => this.getStartHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStartHeaderValueForAngular__update' + this.computeHash([]), () => this.getStartHeaderValueForAngular__update())
        )).then(__v => this.getStartHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStartHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStartHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Duration";
        return val_$;
    }

    private getDurationHeaderValueForAngular__CachedResult: string = undefined;
    public getDurationHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationHeaderValueForAngular__CachedResult === undefined) {
            this.getDurationHeaderValueForAngular__CachedResult = null;
            this.getDurationHeaderValueForAngular__update();
        }
        return this.getDurationHeaderValueForAngular__CachedResult;
    }

    public getDurationHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getDurationHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getDurationHeaderValueForAngular__update' + this.computeHash([]), () => this.getDurationHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationHeaderValueForAngular__update' + this.computeHash([]), () => this.getDurationHeaderValueForAngular__update())
        )).then(__v => this.getDurationHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIntervalHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Interval";
        return val_$;
    }

    private getIntervalHeaderValueForAngular__CachedResult: string = undefined;
    public getIntervalHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalHeaderValueForAngular__CachedResult === undefined) {
            this.getIntervalHeaderValueForAngular__CachedResult = null;
            this.getIntervalHeaderValueForAngular__update();
        }
        return this.getIntervalHeaderValueForAngular__CachedResult;
    }

    public getIntervalHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getIntervalHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getIntervalHeaderValueForAngular__update' + this.computeHash([]), () => this.getIntervalHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalHeaderValueForAngular__update' + this.computeHash([]), () => this.getIntervalHeaderValueForAngular__update())
        )).then(__v => this.getIntervalHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConfirmedHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Confirmed";
        return val_$;
    }

    private getConfirmedHeaderValueForAngular__CachedResult: string = undefined;
    public getConfirmedHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConfirmedHeaderValueForAngular__CachedResult === undefined) {
            this.getConfirmedHeaderValueForAngular__CachedResult = null;
            this.getConfirmedHeaderValueForAngular__update();
        }
        return this.getConfirmedHeaderValueForAngular__CachedResult;
    }

    public getConfirmedHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getConfirmedHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getConfirmedHeaderValueForAngular__update' + this.computeHash([]), () => this.getConfirmedHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConfirmedHeaderValueForAngular__update' + this.computeHash([]), () => this.getConfirmedHeaderValueForAngular__update())
        )).then(__v => this.getConfirmedHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConfirmedHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConfirmedHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPlanningHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPlanningHeaderHeightForAngular__CachedResult: string = undefined;
    public getPlanningHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlanningHeaderHeightForAngular__CachedResult === undefined) {
            this.getPlanningHeaderHeightForAngular__CachedResult = null;
            this.getPlanningHeaderHeightForAngular__update();
        }
        return this.getPlanningHeaderHeightForAngular__CachedResult;
    }

    public getPlanningHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getPlanningHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getPlanningHeaderHeightForAngular__update' + this.computeHash([]), () => this.getPlanningHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlanningHeaderHeightForAngular__update' + this.computeHash([]), () => this.getPlanningHeaderHeightForAngular__update())
        )).then(__v => this.getPlanningHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlanningHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlanningHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPlanningRowSchedule(listed: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(listed);
        if (false){
            return null;
        }
        const val_$: Schedule = listed;
        return val_$;
    }

    private getPlanningRowScheduleForAngular__CachedResult: ManyKeysMap<any, Schedule> = new ManyKeysMap()
    public getPlanningRowScheduleForAngular__ChangeDetection(listed: Schedule): Schedule {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlanningRowScheduleForAngular__CachedResult.get([listed.getGemId()]) === undefined) {
            this.getPlanningRowScheduleForAngular__CachedResult.set([listed.getGemId()], null);
            this.getPlanningRowScheduleForAngular__update(listed);
        }
        return this.getPlanningRowScheduleForAngular__CachedResult.get([listed.getGemId()]);
    }

    public getPlanningRowScheduleForAngular__update(listed: Schedule): void {
        
        Promise.resolve(this.getPlanningRowScheduleForAngular(listed,
            this.createDomainObserverRegisterFunction('getPlanningRowScheduleForAngular__update' + this.computeHash([listed]), () => this.getPlanningRowScheduleForAngular__update(listed)),
            this.createStateVarObserverRegisterFunction('getPlanningRowScheduleForAngular__update' + this.computeHash([listed]), () => this.getPlanningRowScheduleForAngular__update(listed))
        )).then(__v => this.getPlanningRowScheduleForAngular__CachedResult.set([listed.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPlanningRowScheduleForAngular(listed: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(listed);
        return __regObsToDomainObj(this.getPlanningRowSchedule(listed, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(__regObsToStateVar(await this.getSchedules(__regObsToDomainObj, __regObsToStateVar), "_schedules")));
    }

    private getIt1IterableForAngular__CachedResult: Array<Schedule> = undefined;
    public getIt1IterableForAngular__ChangeDetection(): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt1IterableForAngular__CachedResult === undefined) {
            this.getIt1IterableForAngular__CachedResult = null;
            this.getIt1IterableForAngular__update();
        }
        return this.getIt1IterableForAngular__CachedResult;
    }

    public getIt1IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt1IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt1IterableForAngular__update' + this.computeHash([]), () => this.getIt1IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt1IterableForAngular__update' + this.computeHash([]), () => this.getIt1IterableForAngular__update())
        )).then(__v => this.getIt1IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt1IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt1Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public hasNone(val_$_$0: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getNoSchedulesValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "There is no schedule.";
        return val_$;
    }

    private getNoSchedulesValueForAngular__CachedResult: string = undefined;
    public getNoSchedulesValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNoSchedulesValueForAngular__CachedResult === undefined) {
            this.getNoSchedulesValueForAngular__CachedResult = null;
            this.getNoSchedulesValueForAngular__update();
        }
        return this.getNoSchedulesValueForAngular__CachedResult;
    }

    public getNoSchedulesValueForAngular__update(): void {
        
        Promise.resolve(this.getNoSchedulesValueForAngular(
            this.createDomainObserverRegisterFunction('getNoSchedulesValueForAngular__update' + this.computeHash([]), () => this.getNoSchedulesValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNoSchedulesValueForAngular__update' + this.computeHash([]), () => this.getNoSchedulesValueForAngular__update())
        )).then(__v => this.getNoSchedulesValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNoSchedulesValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNoSchedulesValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNoSchedulesHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getNoSchedulesHeightForAngular__CachedResult: string = undefined;
    public getNoSchedulesHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNoSchedulesHeightForAngular__CachedResult === undefined) {
            this.getNoSchedulesHeightForAngular__CachedResult = null;
            this.getNoSchedulesHeightForAngular__update();
        }
        return this.getNoSchedulesHeightForAngular__CachedResult;
    }

    public getNoSchedulesHeightForAngular__update(): void {
        
        Promise.resolve(this.getNoSchedulesHeightForAngular(
            this.createDomainObserverRegisterFunction('getNoSchedulesHeightForAngular__update' + this.computeHash([]), () => this.getNoSchedulesHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNoSchedulesHeightForAngular__update' + this.computeHash([]), () => this.getNoSchedulesHeightForAngular__update())
        )).then(__v => this.getNoSchedulesHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNoSchedulesHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNoSchedulesHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return this.hasNone((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard2ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard2ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard2ConditionForAngular__CachedResult === undefined) {
            this.getGuard2ConditionForAngular__CachedResult = null;
            this.getGuard2ConditionForAngular__update();
        }
        return this.getGuard2ConditionForAngular__CachedResult;
    }

    public getGuard2ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard2ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard2ConditionForAngular__update' + this.computeHash([]), () => this.getGuard2ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard2ConditionForAngular__update' + this.computeHash([]), () => this.getGuard2ConditionForAngular__update())
        )).then(__v => this.getGuard2ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGuard2ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard2Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPlanningTableHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPlanningTableHeightForAngular__CachedResult: string = undefined;
    public getPlanningTableHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlanningTableHeightForAngular__CachedResult === undefined) {
            this.getPlanningTableHeightForAngular__CachedResult = null;
            this.getPlanningTableHeightForAngular__update();
        }
        return this.getPlanningTableHeightForAngular__CachedResult;
    }

    public getPlanningTableHeightForAngular__update(): void {
        
        Promise.resolve(this.getPlanningTableHeightForAngular(
            this.createDomainObserverRegisterFunction('getPlanningTableHeightForAngular__update' + this.computeHash([]), () => this.getPlanningTableHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlanningTableHeightForAngular__update' + this.computeHash([]), () => this.getPlanningTableHeightForAngular__update())
        )).then(__v => this.getPlanningTableHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlanningTableHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlanningTableHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getAllCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Schedules";
        return val_$;
    }

    private getAllCardTitleForAngular__CachedResult: string = undefined;
    public getAllCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getAllCardTitleForAngular__CachedResult === undefined) {
            this.getAllCardTitleForAngular__CachedResult = null;
            this.getAllCardTitleForAngular__update();
        }
        return this.getAllCardTitleForAngular__CachedResult;
    }

    public getAllCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getAllCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getAllCardTitleForAngular__update' + this.computeHash([]), () => this.getAllCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getAllCardTitleForAngular__update' + this.computeHash([]), () => this.getAllCardTitleForAngular__update())
        )).then(__v => this.getAllCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getAllCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getAllCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPlannerBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getPlannerBodyRowGapForAngular__CachedResult: string = undefined;
    public getPlannerBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlannerBodyRowGapForAngular__CachedResult === undefined) {
            this.getPlannerBodyRowGapForAngular__CachedResult = null;
            this.getPlannerBodyRowGapForAngular__update();
        }
        return this.getPlannerBodyRowGapForAngular__CachedResult;
    }

    public getPlannerBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getPlannerBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getPlannerBodyRowGapForAngular__update' + this.computeHash([]), () => this.getPlannerBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlannerBodyRowGapForAngular__update' + this.computeHash([]), () => this.getPlannerBodyRowGapForAngular__update())
        )).then(__v => this.getPlannerBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlannerBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlannerBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPlannerBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPlannerBodyHeightForAngular__CachedResult: string = undefined;
    public getPlannerBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlannerBodyHeightForAngular__CachedResult === undefined) {
            this.getPlannerBodyHeightForAngular__CachedResult = null;
            this.getPlannerBodyHeightForAngular__update();
        }
        return this.getPlannerBodyHeightForAngular__CachedResult;
    }

    public getPlannerBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getPlannerBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getPlannerBodyHeightForAngular__update' + this.computeHash([]), () => this.getPlannerBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlannerBodyHeightForAngular__update' + this.computeHash([]), () => this.getPlannerBodyHeightForAngular__update())
        )).then(__v => this.getPlannerBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlannerBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlannerBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSchedules()));
            for(let index = 0; index < array.length; index++) {
                let listed = array[index];
                {
                }
            }
        }
    }

    async initDraft() {
        if (!this._draftSetExternally){
            this.setDraft("");
        }
        await this.initIt1Iterable();
    }

    async initMachine() {
        if (!this._machineSetExternally){
            this.setMachine("sortingLine");
        }
        await this.initDraft();
    }

    async initSchedules() {
        if (!this._schedulesSetExternally){
            this.setSchedulesInternal((await GemListUtil.toArraySync((await DtpsManager.getScheduleList()))));
        }
        await this.initMachine();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSchedules();
    }

    public destroy() {
    }
}
TimePlannerTOP["__class"] = "gui.scheduling.TimePlannerTOP";



