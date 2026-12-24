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
export abstract class ScheduleBoardTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = ScheduleBoardTOP.nextId++;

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
            let hash: number = ScheduleBoardTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.ScheduleBoard" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.ScheduleBoard" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _schedules: Array<Schedule>;

    _schedulesSetExternally: boolean;

    /*private*/ _revision: number;

    _revisionSetExternally: boolean;

    /*private*/ _selectedId: string;

    _selectedIdSetExternally: boolean;

    /*private*/ _dialogOpen: boolean;

    _dialogOpenSetExternally: boolean;

    /*private*/ _editing: boolean;

    _editingSetExternally: boolean;

    public constructor() {
        if (this._schedules === undefined) { this._schedules = null; }
        this._schedulesSetExternally = false;
        if (this._revision === undefined) { this._revision = null; }
        this._revisionSetExternally = false;
        if (this._selectedId === undefined) { this._selectedId = null; }
        this._selectedIdSetExternally = false;
        if (this._dialogOpen === undefined) { this._dialogOpen = null; }
        this._dialogOpenSetExternally = false;
        if (this._editing === undefined) { this._editing = null; }
        this._editingSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_schedules", "gui.scheduling.ScheduleBoard" + this.uniqueIdentifier);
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

    public getRevision(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this._revision;
    }

    private getRevisionForAngular__CachedResult: number = undefined;
    public getRevisionForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRevisionForAngular__CachedResult === undefined) {
            this.getRevisionForAngular__CachedResult = null;
            this.getRevisionForAngular__update();
        }
        return this.getRevisionForAngular__CachedResult;
    }

    public getRevisionForAngular__update(): void {
        
        Promise.resolve(this.getRevisionForAngular(
            this.createDomainObserverRegisterFunction('getRevisionForAngular__update' + this.computeHash([]), () => this.getRevisionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRevisionForAngular__update' + this.computeHash([]), () => this.getRevisionForAngular__update())
        )).then(__v => this.getRevisionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRevisionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return __regObsToStateVar(this.getRevision(__regObsToDomainObj, __regObsToStateVar), "_revision");
    }

    public notifyRevisionObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_revision", "gui.scheduling.ScheduleBoard" + this.uniqueIdentifier);
        this.getRevisionForAngular__update();
    }

    public setRevision(val: number) {
        this._revisionSetExternally = true;
        this._revision = val;
        this.notifyRevisionObservers();
    }

    setRevisionInternal(val: number) {
        this._revision = val;
    }

    public getSelectedId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._selectedId;
    }

    private getSelectedIdForAngular__CachedResult: string = undefined;
    public getSelectedIdForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSelectedIdForAngular__CachedResult === undefined) {
            this.getSelectedIdForAngular__CachedResult = null;
            this.getSelectedIdForAngular__update();
        }
        return this.getSelectedIdForAngular__CachedResult;
    }

    public getSelectedIdForAngular__update(): void {
        
        Promise.resolve(this.getSelectedIdForAngular(
            this.createDomainObserverRegisterFunction('getSelectedIdForAngular__update' + this.computeHash([]), () => this.getSelectedIdForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSelectedIdForAngular__update' + this.computeHash([]), () => this.getSelectedIdForAngular__update())
        )).then(__v => this.getSelectedIdForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSelectedIdForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSelectedId(__regObsToDomainObj, __regObsToStateVar), "_selectedId");
    }

    public notifySelectedIdObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_selectedId", "gui.scheduling.ScheduleBoard" + this.uniqueIdentifier);
        this.getSelectedIdForAngular__update();
    }

    public setSelectedId(val: string) {
        this._selectedIdSetExternally = true;
        this._selectedId = val;
        this.notifySelectedIdObservers();
    }

    setSelectedIdInternal(val: string) {
        this._selectedId = val;
    }

    public isDialogOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._dialogOpen;
    }

    private isDialogOpenForAngular__CachedResult: boolean = undefined;
    public isDialogOpenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isDialogOpenForAngular__CachedResult === undefined) {
            this.isDialogOpenForAngular__CachedResult = null;
            this.isDialogOpenForAngular__update();
        }
        return this.isDialogOpenForAngular__CachedResult;
    }

    public isDialogOpenForAngular__update(): void {
        
        Promise.resolve(this.isDialogOpenForAngular(
            this.createDomainObserverRegisterFunction('isDialogOpenForAngular__update' + this.computeHash([]), () => this.isDialogOpenForAngular__update()),
            this.createStateVarObserverRegisterFunction('isDialogOpenForAngular__update' + this.computeHash([]), () => this.isDialogOpenForAngular__update())
        )).then(__v => this.isDialogOpenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isDialogOpenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isDialogOpen(__regObsToDomainObj, __regObsToStateVar), "_dialogOpen");
    }

    public notifyDialogOpenObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_dialogOpen", "gui.scheduling.ScheduleBoard" + this.uniqueIdentifier);
        this.isDialogOpenForAngular__update();
    }

    public setDialogOpen(val: boolean) {
        this._dialogOpenSetExternally = true;
        this._dialogOpen = val;
        this.notifyDialogOpenObservers();
    }

    setDialogOpenInternal(val: boolean) {
        this._dialogOpen = val;
    }

    public isEditing(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._editing;
    }

    private isEditingForAngular__CachedResult: boolean = undefined;
    public isEditingForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isEditingForAngular__CachedResult === undefined) {
            this.isEditingForAngular__CachedResult = null;
            this.isEditingForAngular__update();
        }
        return this.isEditingForAngular__CachedResult;
    }

    public isEditingForAngular__update(): void {
        
        Promise.resolve(this.isEditingForAngular(
            this.createDomainObserverRegisterFunction('isEditingForAngular__update' + this.computeHash([]), () => this.isEditingForAngular__update()),
            this.createStateVarObserverRegisterFunction('isEditingForAngular__update' + this.computeHash([]), () => this.isEditingForAngular__update())
        )).then(__v => this.isEditingForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isEditingForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isEditing(__regObsToDomainObj, __regObsToStateVar), "_editing");
    }

    public notifyEditingObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_editing", "gui.scheduling.ScheduleBoard" + this.uniqueIdentifier);
        this.isEditingForAngular__update();
    }

    public setEditing(val: boolean) {
        this._editingSetExternally = true;
        this._editing = val;
        this.notifyEditingObservers();
    }

    setEditingInternal(val: boolean) {
        this._editing = val;
    }

    public noteChange(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getWatchSchedule(watched: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(watched);
        if (false){
            return null;
        }
        const val_$: Schedule = watched;
        return val_$;
    }

    private getWatchScheduleForAngular__CachedResult: ManyKeysMap<any, Schedule> = new ManyKeysMap()
    public getWatchScheduleForAngular__ChangeDetection(watched: Schedule): Schedule {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWatchScheduleForAngular__CachedResult.get([watched.getGemId()]) === undefined) {
            this.getWatchScheduleForAngular__CachedResult.set([watched.getGemId()], null);
            this.getWatchScheduleForAngular__update(watched);
        }
        return this.getWatchScheduleForAngular__CachedResult.get([watched.getGemId()]);
    }

    public getWatchScheduleForAngular__update(watched: Schedule): void {
        
        Promise.resolve(this.getWatchScheduleForAngular(watched,
            this.createDomainObserverRegisterFunction('getWatchScheduleForAngular__update' + this.computeHash([watched]), () => this.getWatchScheduleForAngular__update(watched)),
            this.createStateVarObserverRegisterFunction('getWatchScheduleForAngular__update' + this.computeHash([watched]), () => this.getWatchScheduleForAngular__update(watched))
        )).then(__v => this.getWatchScheduleForAngular__CachedResult.set([watched.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getWatchScheduleForAngular(watched: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(watched);
        return __regObsToDomainObj(this.getWatchSchedule(watched, __regObsToDomainObj, __regObsToStateVar));
    }

    public watchChanged(event_$: void, watched: Schedule) {
        if (this.noteChange() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.noteChange());
        }
    }

    public async getIt0Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(__regObsToStateVar(await this.getSchedules(__regObsToDomainObj, __regObsToStateVar), "_schedules")));
    }

    private getIt0IterableForAngular__CachedResult: Array<Schedule> = undefined;
    public getIt0IterableForAngular__ChangeDetection(): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt0IterableForAngular__CachedResult === undefined) {
            this.getIt0IterableForAngular__CachedResult = null;
            this.getIt0IterableForAngular__update();
        }
        return this.getIt0IterableForAngular__CachedResult;
    }

    public getIt0IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt0IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt0IterableForAngular__update' + this.computeHash([]), () => this.getIt0IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt0IterableForAngular__update' + this.computeHash([]), () => this.getIt0IterableForAngular__update())
        )).then(__v => this.getIt0IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt0IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt0Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getWatchColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getWatchColumnHeightForAngular__CachedResult: string = undefined;
    public getWatchColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWatchColumnHeightForAngular__CachedResult === undefined) {
            this.getWatchColumnHeightForAngular__CachedResult = null;
            this.getWatchColumnHeightForAngular__update();
        }
        return this.getWatchColumnHeightForAngular__CachedResult;
    }

    public getWatchColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getWatchColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getWatchColumnHeightForAngular__update' + this.computeHash([]), () => this.getWatchColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWatchColumnHeightForAngular__update' + this.computeHash([]), () => this.getWatchColumnHeightForAngular__update())
        )).then(__v => this.getWatchColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWatchColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWatchColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async renewed(val_$_$0: Array<Schedule>, val_$_$1: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return null;
    }

    public async getExportSchedulesSchedules(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        const val_$: Array<Schedule> = (await GemListUtil.toArraySync(await this.renewed((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToStateVar(this.getRevision(__regObsToDomainObj, __regObsToStateVar), "_revision"), __regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getExportSchedulesSchedulesForAngular__CachedResult: Array<Schedule> = undefined;
    public getExportSchedulesSchedulesForAngular__ChangeDetection(): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExportSchedulesSchedulesForAngular__CachedResult === undefined) {
            this.getExportSchedulesSchedulesForAngular__CachedResult = null;
            this.getExportSchedulesSchedulesForAngular__update();
        }
        return this.getExportSchedulesSchedulesForAngular__CachedResult;
    }

    public getExportSchedulesSchedulesForAngular__update(): void {
        
        Promise.resolve(this.getExportSchedulesSchedulesForAngular(
            this.createDomainObserverRegisterFunction('getExportSchedulesSchedulesForAngular__update' + this.computeHash([]), () => this.getExportSchedulesSchedulesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExportSchedulesSchedulesForAngular__update' + this.computeHash([]), () => this.getExportSchedulesSchedulesForAngular__update())
        )).then(__v => this.getExportSchedulesSchedulesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getExportSchedulesSchedulesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getExportSchedulesSchedules(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public showDetails(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: Schedule) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public async getCalendarSchedules(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        const val_$: Array<Schedule> = (await GemListUtil.toArraySync(await this.renewed((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToStateVar(this.getRevision(__regObsToDomainObj, __regObsToStateVar), "_revision"), __regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getCalendarSchedulesForAngular__CachedResult: Array<Schedule> = undefined;
    public getCalendarSchedulesForAngular__ChangeDetection(): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCalendarSchedulesForAngular__CachedResult === undefined) {
            this.getCalendarSchedulesForAngular__CachedResult = null;
            this.getCalendarSchedulesForAngular__update();
        }
        return this.getCalendarSchedulesForAngular__CachedResult;
    }

    public getCalendarSchedulesForAngular__update(): void {
        
        Promise.resolve(this.getCalendarSchedulesForAngular(
            this.createDomainObserverRegisterFunction('getCalendarSchedulesForAngular__update' + this.computeHash([]), () => this.getCalendarSchedulesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCalendarSchedulesForAngular__update' + this.computeHash([]), () => this.getCalendarSchedulesForAngular__update())
        )).then(__v => this.getCalendarSchedulesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getCalendarSchedulesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getCalendarSchedules(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public calendarPicked(event_$: Schedule) {
        if (this.showDetails() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.showDetails());
        }
    }

    public getCalendarPlaceHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getCalendarPlaceHeightForAngular__CachedResult: string = undefined;
    public getCalendarPlaceHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCalendarPlaceHeightForAngular__CachedResult === undefined) {
            this.getCalendarPlaceHeightForAngular__CachedResult = null;
            this.getCalendarPlaceHeightForAngular__update();
        }
        return this.getCalendarPlaceHeightForAngular__CachedResult;
    }

    public getCalendarPlaceHeightForAngular__update(): void {
        
        Promise.resolve(this.getCalendarPlaceHeightForAngular(
            this.createDomainObserverRegisterFunction('getCalendarPlaceHeightForAngular__update' + this.computeHash([]), () => this.getCalendarPlaceHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCalendarPlaceHeightForAngular__update' + this.computeHash([]), () => this.getCalendarPlaceHeightForAngular__update())
        )).then(__v => this.getCalendarPlaceHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCalendarPlaceHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCalendarPlaceHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public openEditor(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: Schedule) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public async getSideListsSchedules(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        const val_$: Array<Schedule> = (await GemListUtil.toArraySync(await this.renewed((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToStateVar(this.getRevision(__regObsToDomainObj, __regObsToStateVar), "_revision"), __regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getSideListsSchedulesForAngular__CachedResult: Array<Schedule> = undefined;
    public getSideListsSchedulesForAngular__ChangeDetection(): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSideListsSchedulesForAngular__CachedResult === undefined) {
            this.getSideListsSchedulesForAngular__CachedResult = null;
            this.getSideListsSchedulesForAngular__update();
        }
        return this.getSideListsSchedulesForAngular__CachedResult;
    }

    public getSideListsSchedulesForAngular__update(): void {
        
        Promise.resolve(this.getSideListsSchedulesForAngular(
            this.createDomainObserverRegisterFunction('getSideListsSchedulesForAngular__update' + this.computeHash([]), () => this.getSideListsSchedulesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSideListsSchedulesForAngular__update' + this.computeHash([]), () => this.getSideListsSchedulesForAngular__update())
        )).then(__v => this.getSideListsSchedulesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSideListsSchedulesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSideListsSchedules(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public sideListsEdit(event_$: Schedule) {
        if (this.openEditor() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openEditor());
        }
    }

    public getListPlaceHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getListPlaceHeightForAngular__CachedResult: string = undefined;
    public getListPlaceHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getListPlaceHeightForAngular__CachedResult === undefined) {
            this.getListPlaceHeightForAngular__CachedResult = null;
            this.getListPlaceHeightForAngular__update();
        }
        return this.getListPlaceHeightForAngular__CachedResult;
    }

    public getListPlaceHeightForAngular__update(): void {
        
        Promise.resolve(this.getListPlaceHeightForAngular(
            this.createDomainObserverRegisterFunction('getListPlaceHeightForAngular__update' + this.computeHash([]), () => this.getListPlaceHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getListPlaceHeightForAngular__update' + this.computeHash([]), () => this.getListPlaceHeightForAngular__update())
        )).then(__v => this.getListPlaceHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getListPlaceHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getListPlaceHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPlanRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getPlanRowColGapForAngular__CachedResult: string = undefined;
    public getPlanRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlanRowColGapForAngular__CachedResult === undefined) {
            this.getPlanRowColGapForAngular__CachedResult = null;
            this.getPlanRowColGapForAngular__update();
        }
        return this.getPlanRowColGapForAngular__CachedResult;
    }

    public getPlanRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getPlanRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getPlanRowColGapForAngular__update' + this.computeHash([]), () => this.getPlanRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlanRowColGapForAngular__update' + this.computeHash([]), () => this.getPlanRowColGapForAngular__update())
        )).then(__v => this.getPlanRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlanRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlanRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPlanRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getPlanRowRowGapForAngular__CachedResult: string = undefined;
    public getPlanRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlanRowRowGapForAngular__CachedResult === undefined) {
            this.getPlanRowRowGapForAngular__CachedResult = null;
            this.getPlanRowRowGapForAngular__update();
        }
        return this.getPlanRowRowGapForAngular__CachedResult;
    }

    public getPlanRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getPlanRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getPlanRowRowGapForAngular__update' + this.computeHash([]), () => this.getPlanRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlanRowRowGapForAngular__update' + this.computeHash([]), () => this.getPlanRowRowGapForAngular__update())
        )).then(__v => this.getPlanRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlanRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlanRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPlanRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getPlanRowWrapForAngular__CachedResult: string = undefined;
    public getPlanRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlanRowWrapForAngular__CachedResult === undefined) {
            this.getPlanRowWrapForAngular__CachedResult = null;
            this.getPlanRowWrapForAngular__update();
        }
        return this.getPlanRowWrapForAngular__CachedResult;
    }

    public getPlanRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getPlanRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getPlanRowWrapForAngular__update' + this.computeHash([]), () => this.getPlanRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlanRowWrapForAngular__update' + this.computeHash([]), () => this.getPlanRowWrapForAngular__update())
        )).then(__v => this.getPlanRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlanRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlanRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPlanRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPlanRowHeightForAngular__CachedResult: string = undefined;
    public getPlanRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlanRowHeightForAngular__CachedResult === undefined) {
            this.getPlanRowHeightForAngular__CachedResult = null;
            this.getPlanRowHeightForAngular__update();
        }
        return this.getPlanRowHeightForAngular__CachedResult;
    }

    public getPlanRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getPlanRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getPlanRowHeightForAngular__update' + this.computeHash([]), () => this.getPlanRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlanRowHeightForAngular__update' + this.computeHash([]), () => this.getPlanRowHeightForAngular__update())
        )).then(__v => this.getPlanRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlanRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlanRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async chosenSchedules(val_$_$0: Array<Schedule>, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return null;
    }

    public closeDialog(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getEditorSchedule(chosen: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(chosen);
        if (false){
            return null;
        }
        const val_$: Schedule = chosen;
        return val_$;
    }

    private getEditorScheduleForAngular__CachedResult: ManyKeysMap<any, Schedule> = new ManyKeysMap()
    public getEditorScheduleForAngular__ChangeDetection(chosen: Schedule): Schedule {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorScheduleForAngular__CachedResult.get([chosen.getGemId()]) === undefined) {
            this.getEditorScheduleForAngular__CachedResult.set([chosen.getGemId()], null);
            this.getEditorScheduleForAngular__update(chosen);
        }
        return this.getEditorScheduleForAngular__CachedResult.get([chosen.getGemId()]);
    }

    public getEditorScheduleForAngular__update(chosen: Schedule): void {
        
        Promise.resolve(this.getEditorScheduleForAngular(chosen,
            this.createDomainObserverRegisterFunction('getEditorScheduleForAngular__update' + this.computeHash([chosen]), () => this.getEditorScheduleForAngular__update(chosen)),
            this.createStateVarObserverRegisterFunction('getEditorScheduleForAngular__update' + this.computeHash([chosen]), () => this.getEditorScheduleForAngular__update(chosen))
        )).then(__v => this.getEditorScheduleForAngular__CachedResult.set([chosen.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getEditorScheduleForAngular(chosen: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(chosen);
        return __regObsToDomainObj(this.getEditorSchedule(chosen, __regObsToDomainObj, __regObsToStateVar));
    }

    public editorDone(event_$: void, chosen: Schedule) {
        if (this.closeDialog() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.closeDialog());
        }
    }

    public startEditing(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getDetailsSchedule(chosen: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(chosen);
        if (false){
            return null;
        }
        const val_$: Schedule = chosen;
        return val_$;
    }

    private getDetailsScheduleForAngular__CachedResult: ManyKeysMap<any, Schedule> = new ManyKeysMap()
    public getDetailsScheduleForAngular__ChangeDetection(chosen: Schedule): Schedule {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsScheduleForAngular__CachedResult.get([chosen.getGemId()]) === undefined) {
            this.getDetailsScheduleForAngular__CachedResult.set([chosen.getGemId()], null);
            this.getDetailsScheduleForAngular__update(chosen);
        }
        return this.getDetailsScheduleForAngular__CachedResult.get([chosen.getGemId()]);
    }

    public getDetailsScheduleForAngular__update(chosen: Schedule): void {
        
        Promise.resolve(this.getDetailsScheduleForAngular(chosen,
            this.createDomainObserverRegisterFunction('getDetailsScheduleForAngular__update' + this.computeHash([chosen]), () => this.getDetailsScheduleForAngular__update(chosen)),
            this.createStateVarObserverRegisterFunction('getDetailsScheduleForAngular__update' + this.computeHash([chosen]), () => this.getDetailsScheduleForAngular__update(chosen))
        )).then(__v => this.getDetailsScheduleForAngular__CachedResult.set([chosen.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getDetailsScheduleForAngular(chosen: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(chosen);
        return __regObsToDomainObj(this.getDetailsSchedule(chosen, __regObsToDomainObj, __regObsToStateVar));
    }

    public detailsEdit(event_$: void, chosen: Schedule) {
        if (this.startEditing() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.startEditing());
        }
    }

    public detailsDone(event_$: void, chosen: Schedule) {
        if (this.closeDialog() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.closeDialog());
        }
    }

    public getGuard2Condition(chosen: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(chosen);
        if (false){
            return null;
        }
        return __regObsToStateVar(this.isEditing(__regObsToDomainObj, __regObsToStateVar), "_editing");
    }

    private getGuard2ConditionForAngular__CachedResult: ManyKeysMap<any, boolean> = new ManyKeysMap()
    public getGuard2ConditionForAngular__ChangeDetection(chosen: Schedule): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard2ConditionForAngular__CachedResult.get([chosen.getGemId()]) === undefined) {
            this.getGuard2ConditionForAngular__CachedResult.set([chosen.getGemId()], null);
            this.getGuard2ConditionForAngular__update(chosen);
        }
        return this.getGuard2ConditionForAngular__CachedResult.get([chosen.getGemId()]);
    }

    public getGuard2ConditionForAngular__update(chosen: Schedule): void {
        
        Promise.resolve(this.getGuard2ConditionForAngular(chosen,
            this.createDomainObserverRegisterFunction('getGuard2ConditionForAngular__update' + this.computeHash([chosen]), () => this.getGuard2ConditionForAngular__update(chosen)),
            this.createStateVarObserverRegisterFunction('getGuard2ConditionForAngular__update' + this.computeHash([chosen]), () => this.getGuard2ConditionForAngular__update(chosen))
        )).then(__v => this.getGuard2ConditionForAngular__CachedResult.set([chosen.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGuard2ConditionForAngular(chosen: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(chosen);
        return this.getGuard2Condition(chosen, __regObsToDomainObj, __regObsToStateVar);
    }

    public getChosenPlaceHeight(chosen: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(chosen);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getChosenPlaceHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getChosenPlaceHeightForAngular__ChangeDetection(chosen: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChosenPlaceHeightForAngular__CachedResult.get([chosen.getGemId()]) === undefined) {
            this.getChosenPlaceHeightForAngular__CachedResult.set([chosen.getGemId()], null);
            this.getChosenPlaceHeightForAngular__update(chosen);
        }
        return this.getChosenPlaceHeightForAngular__CachedResult.get([chosen.getGemId()]);
    }

    public getChosenPlaceHeightForAngular__update(chosen: Schedule): void {
        
        Promise.resolve(this.getChosenPlaceHeightForAngular(chosen,
            this.createDomainObserverRegisterFunction('getChosenPlaceHeightForAngular__update' + this.computeHash([chosen]), () => this.getChosenPlaceHeightForAngular__update(chosen)),
            this.createStateVarObserverRegisterFunction('getChosenPlaceHeightForAngular__update' + this.computeHash([chosen]), () => this.getChosenPlaceHeightForAngular__update(chosen))
        )).then(__v => this.getChosenPlaceHeightForAngular__CachedResult.set([chosen.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getChosenPlaceHeightForAngular(chosen: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(chosen);
        return this.getChosenPlaceHeight(chosen, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.chosenSchedules((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToStateVar(this.getSelectedId(__regObsToDomainObj, __regObsToStateVar), "_selectedId"), __regObsToDomainObj, __regObsToStateVar)));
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

    public async isGone(val_$_$0: Array<Schedule>, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public getGoneTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "This schedule has been deleted.";
        return val_$;
    }

    private getGoneTextValueForAngular__CachedResult: string = undefined;
    public getGoneTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoneTextValueForAngular__CachedResult === undefined) {
            this.getGoneTextValueForAngular__CachedResult = null;
            this.getGoneTextValueForAngular__update();
        }
        return this.getGoneTextValueForAngular__CachedResult;
    }

    public getGoneTextValueForAngular__update(): void {
        
        Promise.resolve(this.getGoneTextValueForAngular(
            this.createDomainObserverRegisterFunction('getGoneTextValueForAngular__update' + this.computeHash([]), () => this.getGoneTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoneTextValueForAngular__update' + this.computeHash([]), () => this.getGoneTextValueForAngular__update())
        )).then(__v => this.getGoneTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoneTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoneTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGoneTextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getGoneTextHeightForAngular__CachedResult: string = undefined;
    public getGoneTextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoneTextHeightForAngular__CachedResult === undefined) {
            this.getGoneTextHeightForAngular__CachedResult = null;
            this.getGoneTextHeightForAngular__update();
        }
        return this.getGoneTextHeightForAngular__CachedResult;
    }

    public getGoneTextHeightForAngular__update(): void {
        
        Promise.resolve(this.getGoneTextHeightForAngular(
            this.createDomainObserverRegisterFunction('getGoneTextHeightForAngular__update' + this.computeHash([]), () => this.getGoneTextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoneTextHeightForAngular__update' + this.computeHash([]), () => this.getGoneTextHeightForAngular__update())
        )).then(__v => this.getGoneTextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoneTextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoneTextHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGoneButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Close";
        return val_$;
    }

    private getGoneButtonLabelForAngular__CachedResult: string = undefined;
    public getGoneButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoneButtonLabelForAngular__CachedResult === undefined) {
            this.getGoneButtonLabelForAngular__CachedResult = null;
            this.getGoneButtonLabelForAngular__update();
        }
        return this.getGoneButtonLabelForAngular__CachedResult;
    }

    public getGoneButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getGoneButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getGoneButtonLabelForAngular__update' + this.computeHash([]), () => this.getGoneButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoneButtonLabelForAngular__update' + this.computeHash([]), () => this.getGoneButtonLabelForAngular__update())
        )).then(__v => this.getGoneButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoneButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoneButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public goneButtonLeftClick(event_$: void) {
        if (this.closeDialog() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.closeDialog());
        }
    }

    public getGoneBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10px";
        return val_$;
    }

    private getGoneBodyRowGapForAngular__CachedResult: string = undefined;
    public getGoneBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoneBodyRowGapForAngular__CachedResult === undefined) {
            this.getGoneBodyRowGapForAngular__CachedResult = null;
            this.getGoneBodyRowGapForAngular__update();
        }
        return this.getGoneBodyRowGapForAngular__CachedResult;
    }

    public getGoneBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getGoneBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getGoneBodyRowGapForAngular__update' + this.computeHash([]), () => this.getGoneBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoneBodyRowGapForAngular__update' + this.computeHash([]), () => this.getGoneBodyRowGapForAngular__update())
        )).then(__v => this.getGoneBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoneBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoneBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGoneBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getGoneBodyHeightForAngular__CachedResult: string = undefined;
    public getGoneBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoneBodyHeightForAngular__CachedResult === undefined) {
            this.getGoneBodyHeightForAngular__CachedResult = null;
            this.getGoneBodyHeightForAngular__update();
        }
        return this.getGoneBodyHeightForAngular__CachedResult;
    }

    public getGoneBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getGoneBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getGoneBodyHeightForAngular__update' + this.computeHash([]), () => this.getGoneBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoneBodyHeightForAngular__update' + this.computeHash([]), () => this.getGoneBodyHeightForAngular__update())
        )).then(__v => this.getGoneBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoneBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoneBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.isGone((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToStateVar(this.getSelectedId(__regObsToDomainObj, __regObsToStateVar), "_selectedId"), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard3ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard3ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard3ConditionForAngular__CachedResult === undefined) {
            this.getGuard3ConditionForAngular__CachedResult = null;
            this.getGuard3ConditionForAngular__update();
        }
        return this.getGuard3ConditionForAngular__CachedResult;
    }

    public getGuard3ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard3ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard3ConditionForAngular__update' + this.computeHash([]), () => this.getGuard3ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard3ConditionForAngular__update' + this.computeHash([]), () => this.getGuard3ConditionForAngular__update())
        )).then(__v => this.getGuard3ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGuard3ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard3Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleDialogBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10px";
        return val_$;
    }

    private getScheduleDialogBodyRowGapForAngular__CachedResult: string = undefined;
    public getScheduleDialogBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleDialogBodyRowGapForAngular__CachedResult === undefined) {
            this.getScheduleDialogBodyRowGapForAngular__CachedResult = null;
            this.getScheduleDialogBodyRowGapForAngular__update();
        }
        return this.getScheduleDialogBodyRowGapForAngular__CachedResult;
    }

    public getScheduleDialogBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getScheduleDialogBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getScheduleDialogBodyRowGapForAngular__update' + this.computeHash([]), () => this.getScheduleDialogBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleDialogBodyRowGapForAngular__update' + this.computeHash([]), () => this.getScheduleDialogBodyRowGapForAngular__update())
        )).then(__v => this.getScheduleDialogBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleDialogBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleDialogBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleDialogBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getScheduleDialogBodyHeightForAngular__CachedResult: string = undefined;
    public getScheduleDialogBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleDialogBodyHeightForAngular__CachedResult === undefined) {
            this.getScheduleDialogBodyHeightForAngular__CachedResult = null;
            this.getScheduleDialogBodyHeightForAngular__update();
        }
        return this.getScheduleDialogBodyHeightForAngular__CachedResult;
    }

    public getScheduleDialogBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getScheduleDialogBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getScheduleDialogBodyHeightForAngular__update' + this.computeHash([]), () => this.getScheduleDialogBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleDialogBodyHeightForAngular__update' + this.computeHash([]), () => this.getScheduleDialogBodyHeightForAngular__update())
        )).then(__v => this.getScheduleDialogBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleDialogBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleDialogBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleDialogIsOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isDialogOpen(__regObsToDomainObj, __regObsToStateVar), "_dialogOpen");
        return val_$;
    }

    private getScheduleDialogIsOpenForAngular__CachedResult: boolean = undefined;
    public getScheduleDialogIsOpenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleDialogIsOpenForAngular__CachedResult === undefined) {
            this.getScheduleDialogIsOpenForAngular__CachedResult = null;
            this.getScheduleDialogIsOpenForAngular__update();
        }
        return this.getScheduleDialogIsOpenForAngular__CachedResult;
    }

    public getScheduleDialogIsOpenForAngular__update(): void {
        
        Promise.resolve(this.getScheduleDialogIsOpenForAngular(
            this.createDomainObserverRegisterFunction('getScheduleDialogIsOpenForAngular__update' + this.computeHash([]), () => this.getScheduleDialogIsOpenForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleDialogIsOpenForAngular__update' + this.computeHash([]), () => this.getScheduleDialogIsOpenForAngular__update())
        )).then(__v => this.getScheduleDialogIsOpenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleDialogIsOpenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getScheduleDialogIsOpen(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertScheduleDialogIsOpen(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setScheduleDialogIsOpen(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertScheduleDialogIsOpen(conv_val_$);
        this.setDialogOpen(val_$);
    }

    public getBoardColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10px";
        return val_$;
    }

    private getBoardColumnRowGapForAngular__CachedResult: string = undefined;
    public getBoardColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBoardColumnRowGapForAngular__CachedResult === undefined) {
            this.getBoardColumnRowGapForAngular__CachedResult = null;
            this.getBoardColumnRowGapForAngular__update();
        }
        return this.getBoardColumnRowGapForAngular__CachedResult;
    }

    public getBoardColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getBoardColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getBoardColumnRowGapForAngular__update' + this.computeHash([]), () => this.getBoardColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBoardColumnRowGapForAngular__update' + this.computeHash([]), () => this.getBoardColumnRowGapForAngular__update())
        )).then(__v => this.getBoardColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBoardColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBoardColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBoardColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBoardColumnHeightForAngular__CachedResult: string = undefined;
    public getBoardColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBoardColumnHeightForAngular__CachedResult === undefined) {
            this.getBoardColumnHeightForAngular__CachedResult = null;
            this.getBoardColumnHeightForAngular__update();
        }
        return this.getBoardColumnHeightForAngular__CachedResult;
    }

    public getBoardColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getBoardColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getBoardColumnHeightForAngular__update' + this.computeHash([]), () => this.getBoardColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBoardColumnHeightForAngular__update' + this.computeHash([]), () => this.getBoardColumnHeightForAngular__update())
        )).then(__v => this.getBoardColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBoardColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBoardColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt0Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSchedules()));
            for(let index = 0; index < array.length; index++) {
                let watched = array[index];
                {
                }
            }
        }
    }

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.chosenSchedules((await GemListUtil.toArraySync((await this.getSchedules()))), this.getSelectedId())));
            for(let index = 0; index < array.length; index++) {
                let chosen = array[index];
                {
                }
            }
        }
    }

    async initEditing() {
        if (!this._editingSetExternally){
            this.setEditing(false);
        }
        await this.initIt0Iterable();
        await this.initIt1Iterable();
    }

    async initDialogOpen() {
        if (!this._dialogOpenSetExternally){
            this.setDialogOpen(false);
        }
        await this.initEditing();
    }

    async initSelectedId() {
        if (!this._selectedIdSetExternally){
            this.setSelectedId("");
        }
        await this.initDialogOpen();
    }

    async initRevision() {
        if (!this._revisionSetExternally){
            this.setRevision(0);
        }
        await this.initSelectedId();
    }

    async initSchedules() {
        if (!this._schedulesSetExternally){
            this.setSchedulesInternal((await GemListUtil.toArraySync((await DtpsManager.getScheduleList()))));
        }
        await this.initRevision();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSchedules();
    }

    public destroy() {
    }
}
ScheduleBoardTOP["__class"] = "gui.scheduling.ScheduleBoardTOP";



