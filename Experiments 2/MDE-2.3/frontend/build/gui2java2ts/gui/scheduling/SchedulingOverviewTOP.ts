/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { EmptyDtpsObserver } from 'dtps/EmptyDtpsObserver';
import { Schedule } from 'dtps/Schedule';
import { Schedule_subscribeManagerEvents } from 'dtps/commands/Schedule_subscribeManagerEvents';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class SchedulingOverviewTOP extends EmptyDtpsObserver {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = SchedulingOverviewTOP.nextId++;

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
            let hash: number = SchedulingOverviewTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _schedules: Array<Schedule>;

    _schedulesSetExternally: boolean;

    /*private*/ _shownMonth: string;

    _shownMonthSetExternally: boolean;

    /*private*/ _detailsOpen: boolean;

    _detailsOpenSetExternally: boolean;

    /*private*/ _editing: boolean;

    _editingSetExternally: boolean;

    /*private*/ _selectedId: number;

    _selectedIdSetExternally: boolean;

    public constructor() {
        super();
        if (this._schedules === undefined) { this._schedules = null; }
        this._schedulesSetExternally = false;
        if (this._shownMonth === undefined) { this._shownMonth = null; }
        this._shownMonthSetExternally = false;
        if (this._detailsOpen === undefined) { this._detailsOpen = null; }
        this._detailsOpenSetExternally = false;
        if (this._editing === undefined) { this._editing = null; }
        this._editingSetExternally = false;
        if (this._selectedId === undefined) { this._selectedId = null; }
        this._selectedIdSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_schedules", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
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

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    public getShownMonth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._shownMonth;
    }

    private getShownMonthForAngular__CachedResult: string = undefined;
    public getShownMonthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShownMonthForAngular__CachedResult === undefined) {
            this.getShownMonthForAngular__CachedResult = null;
            this.getShownMonthForAngular__update();
        }
        return this.getShownMonthForAngular__CachedResult;
    }

    public getShownMonthForAngular__update(): void {
        
        Promise.resolve(this.getShownMonthForAngular(
            this.createDomainObserverRegisterFunction('getShownMonthForAngular__update' + this.computeHash([]), () => this.getShownMonthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getShownMonthForAngular__update' + this.computeHash([]), () => this.getShownMonthForAngular__update())
        )).then(__v => this.getShownMonthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getShownMonthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getShownMonth(__regObsToDomainObj, __regObsToStateVar), "_shownMonth");
    }

    public notifyShownMonthObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_shownMonth", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getShownMonthForAngular__update();
    }

    public setShownMonth(val: string) {
        this._shownMonthSetExternally = true;
        this._shownMonth = val;
        this.notifyShownMonthObservers();
    }

    setShownMonthInternal(val: string) {
        this._shownMonth = val;
    }

    public isDetailsOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._detailsOpen;
    }

    private isDetailsOpenForAngular__CachedResult: boolean = undefined;
    public isDetailsOpenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isDetailsOpenForAngular__CachedResult === undefined) {
            this.isDetailsOpenForAngular__CachedResult = null;
            this.isDetailsOpenForAngular__update();
        }
        return this.isDetailsOpenForAngular__CachedResult;
    }

    public isDetailsOpenForAngular__update(): void {
        
        Promise.resolve(this.isDetailsOpenForAngular(
            this.createDomainObserverRegisterFunction('isDetailsOpenForAngular__update' + this.computeHash([]), () => this.isDetailsOpenForAngular__update()),
            this.createStateVarObserverRegisterFunction('isDetailsOpenForAngular__update' + this.computeHash([]), () => this.isDetailsOpenForAngular__update())
        )).then(__v => this.isDetailsOpenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isDetailsOpenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isDetailsOpen(__regObsToDomainObj, __regObsToStateVar), "_detailsOpen");
    }

    public notifyDetailsOpenObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_detailsOpen", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.isDetailsOpenForAngular__update();
    }

    public setDetailsOpen(val: boolean) {
        this._detailsOpenSetExternally = true;
        this._detailsOpen = val;
        this.notifyDetailsOpenObservers();
    }

    setDetailsOpenInternal(val: boolean) {
        this._detailsOpen = val;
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
        
        ComponentObserverManager.callStateVariableObserver("_editing", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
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

    public getSelectedId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this._selectedId;
    }

    private getSelectedIdForAngular__CachedResult: number = undefined;
    public getSelectedIdForAngular__ChangeDetection(): number {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return __regObsToStateVar(this.getSelectedId(__regObsToDomainObj, __regObsToStateVar), "_selectedId");
    }

    public notifySelectedIdObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_selectedId", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getSelectedIdForAngular__update();
    }

    public setSelectedId(val: number) {
        this._selectedIdSetExternally = true;
        this._selectedId = val;
        this.notifySelectedIdObservers();
    }

    setSelectedIdInternal(val: number) {
        this._selectedId = val;
    }

    public showPrevious(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getPreviousButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Previous";
        return val_$;
    }

    private getPreviousButtonLabelForAngular__CachedResult: string = undefined;
    public getPreviousButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviousButtonLabelForAngular__CachedResult === undefined) {
            this.getPreviousButtonLabelForAngular__CachedResult = null;
            this.getPreviousButtonLabelForAngular__update();
        }
        return this.getPreviousButtonLabelForAngular__CachedResult;
    }

    public getPreviousButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getPreviousButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getPreviousButtonLabelForAngular__update' + this.computeHash([]), () => this.getPreviousButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPreviousButtonLabelForAngular__update' + this.computeHash([]), () => this.getPreviousButtonLabelForAngular__update())
        )).then(__v => this.getPreviousButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPreviousButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPreviousButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public previousButtonLeftClick(event_$: void) {
        if (this.showPrevious() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.showPrevious());
        }
    }

    public showToday(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getTodayButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Today";
        return val_$;
    }

    private getTodayButtonLabelForAngular__CachedResult: string = undefined;
    public getTodayButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTodayButtonLabelForAngular__CachedResult === undefined) {
            this.getTodayButtonLabelForAngular__CachedResult = null;
            this.getTodayButtonLabelForAngular__update();
        }
        return this.getTodayButtonLabelForAngular__CachedResult;
    }

    public getTodayButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getTodayButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getTodayButtonLabelForAngular__update' + this.computeHash([]), () => this.getTodayButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTodayButtonLabelForAngular__update' + this.computeHash([]), () => this.getTodayButtonLabelForAngular__update())
        )).then(__v => this.getTodayButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTodayButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTodayButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public todayButtonLeftClick(event_$: void) {
        if (this.showToday() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.showToday());
        }
    }

    public showNext(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getNextButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Next";
        return val_$;
    }

    private getNextButtonLabelForAngular__CachedResult: string = undefined;
    public getNextButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNextButtonLabelForAngular__CachedResult === undefined) {
            this.getNextButtonLabelForAngular__CachedResult = null;
            this.getNextButtonLabelForAngular__update();
        }
        return this.getNextButtonLabelForAngular__CachedResult;
    }

    public getNextButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getNextButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getNextButtonLabelForAngular__update' + this.computeHash([]), () => this.getNextButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNextButtonLabelForAngular__update' + this.computeHash([]), () => this.getNextButtonLabelForAngular__update())
        )).then(__v => this.getNextButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNextButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNextButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public nextButtonLeftClick(event_$: void) {
        if (this.showNext() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.showNext());
        }
    }

    public getMonthTitle(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getMonthTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getMonthTitle(__regObsToStateVar(this.getShownMonth(__regObsToDomainObj, __regObsToStateVar), "_shownMonth"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMonthTitleValueForAngular__CachedResult: string = undefined;
    public getMonthTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonthTitleValueForAngular__CachedResult === undefined) {
            this.getMonthTitleValueForAngular__CachedResult = null;
            this.getMonthTitleValueForAngular__update();
        }
        return this.getMonthTitleValueForAngular__CachedResult;
    }

    public getMonthTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getMonthTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getMonthTitleValueForAngular__update' + this.computeHash([]), () => this.getMonthTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonthTitleValueForAngular__update' + this.computeHash([]), () => this.getMonthTitleValueForAngular__update())
        )).then(__v => this.getMonthTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonthTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonthTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getExportTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "All schedules as CSV";
        return val_$;
    }

    private getExportTitleValueForAngular__CachedResult: string = undefined;
    public getExportTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExportTitleValueForAngular__CachedResult === undefined) {
            this.getExportTitleValueForAngular__CachedResult = null;
            this.getExportTitleValueForAngular__update();
        }
        return this.getExportTitleValueForAngular__CachedResult;
    }

    public getExportTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getExportTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getExportTitleValueForAngular__update' + this.computeHash([]), () => this.getExportTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExportTitleValueForAngular__update' + this.computeHash([]), () => this.getExportTitleValueForAngular__update())
        )).then(__v => this.getExportTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getExportTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getExportTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getCsv(val_$_$0: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public getFileDownloadButton2FileName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "schedules.csv";
        return val_$;
    }

    private getFileDownloadButton2FileNameForAngular__CachedResult: string = undefined;
    public getFileDownloadButton2FileNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFileDownloadButton2FileNameForAngular__CachedResult === undefined) {
            this.getFileDownloadButton2FileNameForAngular__CachedResult = null;
            this.getFileDownloadButton2FileNameForAngular__update();
        }
        return this.getFileDownloadButton2FileNameForAngular__CachedResult;
    }

    public getFileDownloadButton2FileNameForAngular__update(): void {
        
        Promise.resolve(this.getFileDownloadButton2FileNameForAngular(
            this.createDomainObserverRegisterFunction('getFileDownloadButton2FileNameForAngular__update' + this.computeHash([]), () => this.getFileDownloadButton2FileNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFileDownloadButton2FileNameForAngular__update' + this.computeHash([]), () => this.getFileDownloadButton2FileNameForAngular__update())
        )).then(__v => this.getFileDownloadButton2FileNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFileDownloadButton2FileNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFileDownloadButton2FileName(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getFileDownloadButton2Content(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getCsv((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getFileDownloadButton2ContentForAngular__CachedResult: string = undefined;
    public getFileDownloadButton2ContentForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFileDownloadButton2ContentForAngular__CachedResult === undefined) {
            this.getFileDownloadButton2ContentForAngular__CachedResult = null;
            this.getFileDownloadButton2ContentForAngular__update();
        }
        return this.getFileDownloadButton2ContentForAngular__CachedResult;
    }

    public getFileDownloadButton2ContentForAngular__update(): void {
        
        Promise.resolve(this.getFileDownloadButton2ContentForAngular(
            this.createDomainObserverRegisterFunction('getFileDownloadButton2ContentForAngular__update' + this.computeHash([]), () => this.getFileDownloadButton2ContentForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFileDownloadButton2ContentForAngular__update' + this.computeHash([]), () => this.getFileDownloadButton2ContentForAngular__update())
        )).then(__v => this.getFileDownloadButton2ContentForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getFileDownloadButton2ContentForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getFileDownloadButton2Content(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCalendarBarHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getCalendarBarHeightForAngular__CachedResult: string = undefined;
    public getCalendarBarHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCalendarBarHeightForAngular__CachedResult === undefined) {
            this.getCalendarBarHeightForAngular__CachedResult = null;
            this.getCalendarBarHeightForAngular__update();
        }
        return this.getCalendarBarHeightForAngular__CachedResult;
    }

    public getCalendarBarHeightForAngular__update(): void {
        
        Promise.resolve(this.getCalendarBarHeightForAngular(
            this.createDomainObserverRegisterFunction('getCalendarBarHeightForAngular__update' + this.computeHash([]), () => this.getCalendarBarHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCalendarBarHeightForAngular__update' + this.computeHash([]), () => this.getCalendarBarHeightForAngular__update())
        )).then(__v => this.getCalendarBarHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCalendarBarHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCalendarBarHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCalendarBarWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getCalendarBarWrapForAngular__CachedResult: string = undefined;
    public getCalendarBarWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCalendarBarWrapForAngular__CachedResult === undefined) {
            this.getCalendarBarWrapForAngular__CachedResult = null;
            this.getCalendarBarWrapForAngular__update();
        }
        return this.getCalendarBarWrapForAngular__CachedResult;
    }

    public getCalendarBarWrapForAngular__update(): void {
        
        Promise.resolve(this.getCalendarBarWrapForAngular(
            this.createDomainObserverRegisterFunction('getCalendarBarWrapForAngular__update' + this.computeHash([]), () => this.getCalendarBarWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCalendarBarWrapForAngular__update' + this.computeHash([]), () => this.getCalendarBarWrapForAngular__update())
        )).then(__v => this.getCalendarBarWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCalendarBarWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCalendarBarWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCalendarBarVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getCalendarBarVAlignForAngular__CachedResult: string = undefined;
    public getCalendarBarVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCalendarBarVAlignForAngular__CachedResult === undefined) {
            this.getCalendarBarVAlignForAngular__CachedResult = null;
            this.getCalendarBarVAlignForAngular__update();
        }
        return this.getCalendarBarVAlignForAngular__CachedResult;
    }

    public getCalendarBarVAlignForAngular__update(): void {
        
        Promise.resolve(this.getCalendarBarVAlignForAngular(
            this.createDomainObserverRegisterFunction('getCalendarBarVAlignForAngular__update' + this.computeHash([]), () => this.getCalendarBarVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCalendarBarVAlignForAngular__update' + this.computeHash([]), () => this.getCalendarBarVAlignForAngular__update())
        )).then(__v => this.getCalendarBarVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCalendarBarVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCalendarBarVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCalendarBarColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getCalendarBarColGapForAngular__CachedResult: string = undefined;
    public getCalendarBarColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCalendarBarColGapForAngular__CachedResult === undefined) {
            this.getCalendarBarColGapForAngular__CachedResult = null;
            this.getCalendarBarColGapForAngular__update();
        }
        return this.getCalendarBarColGapForAngular__CachedResult;
    }

    public getCalendarBarColGapForAngular__update(): void {
        
        Promise.resolve(this.getCalendarBarColGapForAngular(
            this.createDomainObserverRegisterFunction('getCalendarBarColGapForAngular__update' + this.computeHash([]), () => this.getCalendarBarColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCalendarBarColGapForAngular__update' + this.computeHash([]), () => this.getCalendarBarColGapForAngular__update())
        )).then(__v => this.getCalendarBarColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCalendarBarColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCalendarBarColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMonHeadValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Mon";
        return val_$;
    }

    private getMonHeadValueForAngular__CachedResult: string = undefined;
    public getMonHeadValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonHeadValueForAngular__CachedResult === undefined) {
            this.getMonHeadValueForAngular__CachedResult = null;
            this.getMonHeadValueForAngular__update();
        }
        return this.getMonHeadValueForAngular__CachedResult;
    }

    public getMonHeadValueForAngular__update(): void {
        
        Promise.resolve(this.getMonHeadValueForAngular(
            this.createDomainObserverRegisterFunction('getMonHeadValueForAngular__update' + this.computeHash([]), () => this.getMonHeadValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonHeadValueForAngular__update' + this.computeHash([]), () => this.getMonHeadValueForAngular__update())
        )).then(__v => this.getMonHeadValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonHeadValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonHeadValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTueHeadValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Tue";
        return val_$;
    }

    private getTueHeadValueForAngular__CachedResult: string = undefined;
    public getTueHeadValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTueHeadValueForAngular__CachedResult === undefined) {
            this.getTueHeadValueForAngular__CachedResult = null;
            this.getTueHeadValueForAngular__update();
        }
        return this.getTueHeadValueForAngular__CachedResult;
    }

    public getTueHeadValueForAngular__update(): void {
        
        Promise.resolve(this.getTueHeadValueForAngular(
            this.createDomainObserverRegisterFunction('getTueHeadValueForAngular__update' + this.computeHash([]), () => this.getTueHeadValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTueHeadValueForAngular__update' + this.computeHash([]), () => this.getTueHeadValueForAngular__update())
        )).then(__v => this.getTueHeadValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTueHeadValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTueHeadValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWedHeadValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Wed";
        return val_$;
    }

    private getWedHeadValueForAngular__CachedResult: string = undefined;
    public getWedHeadValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWedHeadValueForAngular__CachedResult === undefined) {
            this.getWedHeadValueForAngular__CachedResult = null;
            this.getWedHeadValueForAngular__update();
        }
        return this.getWedHeadValueForAngular__CachedResult;
    }

    public getWedHeadValueForAngular__update(): void {
        
        Promise.resolve(this.getWedHeadValueForAngular(
            this.createDomainObserverRegisterFunction('getWedHeadValueForAngular__update' + this.computeHash([]), () => this.getWedHeadValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWedHeadValueForAngular__update' + this.computeHash([]), () => this.getWedHeadValueForAngular__update())
        )).then(__v => this.getWedHeadValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWedHeadValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWedHeadValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getThuHeadValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Thu";
        return val_$;
    }

    private getThuHeadValueForAngular__CachedResult: string = undefined;
    public getThuHeadValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThuHeadValueForAngular__CachedResult === undefined) {
            this.getThuHeadValueForAngular__CachedResult = null;
            this.getThuHeadValueForAngular__update();
        }
        return this.getThuHeadValueForAngular__CachedResult;
    }

    public getThuHeadValueForAngular__update(): void {
        
        Promise.resolve(this.getThuHeadValueForAngular(
            this.createDomainObserverRegisterFunction('getThuHeadValueForAngular__update' + this.computeHash([]), () => this.getThuHeadValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThuHeadValueForAngular__update' + this.computeHash([]), () => this.getThuHeadValueForAngular__update())
        )).then(__v => this.getThuHeadValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getThuHeadValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getThuHeadValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFriHeadValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Fri";
        return val_$;
    }

    private getFriHeadValueForAngular__CachedResult: string = undefined;
    public getFriHeadValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFriHeadValueForAngular__CachedResult === undefined) {
            this.getFriHeadValueForAngular__CachedResult = null;
            this.getFriHeadValueForAngular__update();
        }
        return this.getFriHeadValueForAngular__CachedResult;
    }

    public getFriHeadValueForAngular__update(): void {
        
        Promise.resolve(this.getFriHeadValueForAngular(
            this.createDomainObserverRegisterFunction('getFriHeadValueForAngular__update' + this.computeHash([]), () => this.getFriHeadValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFriHeadValueForAngular__update' + this.computeHash([]), () => this.getFriHeadValueForAngular__update())
        )).then(__v => this.getFriHeadValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFriHeadValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFriHeadValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSatHeadValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Sat";
        return val_$;
    }

    private getSatHeadValueForAngular__CachedResult: string = undefined;
    public getSatHeadValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSatHeadValueForAngular__CachedResult === undefined) {
            this.getSatHeadValueForAngular__CachedResult = null;
            this.getSatHeadValueForAngular__update();
        }
        return this.getSatHeadValueForAngular__CachedResult;
    }

    public getSatHeadValueForAngular__update(): void {
        
        Promise.resolve(this.getSatHeadValueForAngular(
            this.createDomainObserverRegisterFunction('getSatHeadValueForAngular__update' + this.computeHash([]), () => this.getSatHeadValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSatHeadValueForAngular__update' + this.computeHash([]), () => this.getSatHeadValueForAngular__update())
        )).then(__v => this.getSatHeadValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSatHeadValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSatHeadValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSunHeadValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Sun";
        return val_$;
    }

    private getSunHeadValueForAngular__CachedResult: string = undefined;
    public getSunHeadValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSunHeadValueForAngular__CachedResult === undefined) {
            this.getSunHeadValueForAngular__CachedResult = null;
            this.getSunHeadValueForAngular__update();
        }
        return this.getSunHeadValueForAngular__CachedResult;
    }

    public getSunHeadValueForAngular__update(): void {
        
        Promise.resolve(this.getSunHeadValueForAngular(
            this.createDomainObserverRegisterFunction('getSunHeadValueForAngular__update' + this.computeHash([]), () => this.getSunHeadValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSunHeadValueForAngular__update' + this.computeHash([]), () => this.getSunHeadValueForAngular__update())
        )).then(__v => this.getSunHeadValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSunHeadValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSunHeadValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getWeekHeaderHeightForAngular__CachedResult: string = undefined;
    public getWeekHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekHeaderHeightForAngular__CachedResult === undefined) {
            this.getWeekHeaderHeightForAngular__CachedResult = null;
            this.getWeekHeaderHeightForAngular__update();
        }
        return this.getWeekHeaderHeightForAngular__CachedResult;
    }

    public getWeekHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getWeekHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getWeekHeaderHeightForAngular__update' + this.computeHash([]), () => this.getWeekHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWeekHeaderHeightForAngular__update' + this.computeHash([]), () => this.getWeekHeaderHeightForAngular__update())
        )).then(__v => this.getWeekHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWeekHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getDays(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getDayNumber(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getDayNumberValue(day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getDayNumber(day, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDayNumberValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDayNumberValueForAngular__ChangeDetection(day: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayNumberValueForAngular__CachedResult.get([day]) === undefined) {
            this.getDayNumberValueForAngular__CachedResult.set([day], null);
            this.getDayNumberValueForAngular__update(day);
        }
        return this.getDayNumberValueForAngular__CachedResult.get([day]);
    }

    public getDayNumberValueForAngular__update(day: string): void {
        
        Promise.resolve(this.getDayNumberValueForAngular(day,
            this.createDomainObserverRegisterFunction('getDayNumberValueForAngular__update' + this.computeHash([day]), () => this.getDayNumberValueForAngular__update(day)),
            this.createStateVarObserverRegisterFunction('getDayNumberValueForAngular__update' + this.computeHash([day]), () => this.getDayNumberValueForAngular__update(day))
        )).then(__v => this.getDayNumberValueForAngular__CachedResult.set([day], __v === undefined ? null : __v));
    }

    /*private*/ getDayNumberValueForAngular(day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDayNumberValue(day, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getSchedulesOn(val_$_$0: Array<Schedule>, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return null;
    }

    public openDetails(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getCalendarEntry5Schedule(schedule: Schedule, day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: Schedule = schedule;
        return val_$;
    }

    private getCalendarEntry5ScheduleForAngular__CachedResult: ManyKeysMap<any, Schedule> = new ManyKeysMap()
    public getCalendarEntry5ScheduleForAngular__ChangeDetection(schedule: Schedule, day: string): Schedule {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCalendarEntry5ScheduleForAngular__CachedResult.get([schedule.getGemId(), day]) === undefined) {
            this.getCalendarEntry5ScheduleForAngular__CachedResult.set([schedule.getGemId(), day], null);
            this.getCalendarEntry5ScheduleForAngular__update(schedule, day);
        }
        return this.getCalendarEntry5ScheduleForAngular__CachedResult.get([schedule.getGemId(), day]);
    }

    public getCalendarEntry5ScheduleForAngular__update(schedule: Schedule, day: string): void {
        
        Promise.resolve(this.getCalendarEntry5ScheduleForAngular(schedule, day,
            this.createDomainObserverRegisterFunction('getCalendarEntry5ScheduleForAngular__update' + this.computeHash([schedule, day]), () => this.getCalendarEntry5ScheduleForAngular__update(schedule, day)),
            this.createStateVarObserverRegisterFunction('getCalendarEntry5ScheduleForAngular__update' + this.computeHash([schedule, day]), () => this.getCalendarEntry5ScheduleForAngular__update(schedule, day))
        )).then(__v => this.getCalendarEntry5ScheduleForAngular__CachedResult.set([schedule.getGemId(), day], __v === undefined ? null : __v));
    }

    /*private*/ getCalendarEntry5ScheduleForAngular(schedule: Schedule, day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(schedule);
        return __regObsToDomainObj(this.getCalendarEntry5Schedule(schedule, day, __regObsToDomainObj, __regObsToStateVar));
    }

    public getCalendarEntry5Day(schedule: Schedule, day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: string = day;
        return val_$;
    }

    private getCalendarEntry5DayForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCalendarEntry5DayForAngular__ChangeDetection(schedule: Schedule, day: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCalendarEntry5DayForAngular__CachedResult.get([schedule.getGemId(), day]) === undefined) {
            this.getCalendarEntry5DayForAngular__CachedResult.set([schedule.getGemId(), day], null);
            this.getCalendarEntry5DayForAngular__update(schedule, day);
        }
        return this.getCalendarEntry5DayForAngular__CachedResult.get([schedule.getGemId(), day]);
    }

    public getCalendarEntry5DayForAngular__update(schedule: Schedule, day: string): void {
        
        Promise.resolve(this.getCalendarEntry5DayForAngular(schedule, day,
            this.createDomainObserverRegisterFunction('getCalendarEntry5DayForAngular__update' + this.computeHash([schedule, day]), () => this.getCalendarEntry5DayForAngular__update(schedule, day)),
            this.createStateVarObserverRegisterFunction('getCalendarEntry5DayForAngular__update' + this.computeHash([schedule, day]), () => this.getCalendarEntry5DayForAngular__update(schedule, day))
        )).then(__v => this.getCalendarEntry5DayForAngular__CachedResult.set([schedule.getGemId(), day], __v === undefined ? null : __v));
    }

    /*private*/ getCalendarEntry5DayForAngular(schedule: Schedule, day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        return this.getCalendarEntry5Day(schedule, day, __regObsToDomainObj, __regObsToStateVar);
    }

    public calendarEntry5Selected(event_$: void, schedule: Schedule, day: string) {
        if (this.openDetails(schedule) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails(schedule));
        }
    }

    public async getIt4Iterable(day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSchedulesOn((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), day, __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt4IterableForAngular__CachedResult: ManyKeysMap<any, Array<Schedule>> = new ManyKeysMap()
    public getIt4IterableForAngular__ChangeDetection(day: string): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt4IterableForAngular__CachedResult.get([day]) === undefined) {
            this.getIt4IterableForAngular__CachedResult.set([day], null);
            this.getIt4IterableForAngular__update(day);
        }
        return this.getIt4IterableForAngular__CachedResult.get([day]);
    }

    public getIt4IterableForAngular__update(day: string): void {
        
        Promise.resolve(this.getIt4IterableForAngular(day,
            this.createDomainObserverRegisterFunction('getIt4IterableForAngular__update' + this.computeHash([day]), () => this.getIt4IterableForAngular__update(day)),
            this.createStateVarObserverRegisterFunction('getIt4IterableForAngular__update' + this.computeHash([day]), () => this.getIt4IterableForAngular__update(day))
        )).then(__v => this.getIt4IterableForAngular__CachedResult.set([day], __v === undefined ? null : __v));
    }

    /*private*/ async getIt4IterableForAngular(day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt4Iterable(day, __regObsToDomainObj, __regObsToStateVar)))));
    }

    public getDayEntriesHeight(day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDayEntriesHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDayEntriesHeightForAngular__ChangeDetection(day: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayEntriesHeightForAngular__CachedResult.get([day]) === undefined) {
            this.getDayEntriesHeightForAngular__CachedResult.set([day], null);
            this.getDayEntriesHeightForAngular__update(day);
        }
        return this.getDayEntriesHeightForAngular__CachedResult.get([day]);
    }

    public getDayEntriesHeightForAngular__update(day: string): void {
        
        Promise.resolve(this.getDayEntriesHeightForAngular(day,
            this.createDomainObserverRegisterFunction('getDayEntriesHeightForAngular__update' + this.computeHash([day]), () => this.getDayEntriesHeightForAngular__update(day)),
            this.createStateVarObserverRegisterFunction('getDayEntriesHeightForAngular__update' + this.computeHash([day]), () => this.getDayEntriesHeightForAngular__update(day))
        )).then(__v => this.getDayEntriesHeightForAngular__CachedResult.set([day], __v === undefined ? null : __v));
    }

    /*private*/ getDayEntriesHeightForAngular(day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDayEntriesHeight(day, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDayEntriesRowGap(day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.25rem";
        return val_$;
    }

    private getDayEntriesRowGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDayEntriesRowGapForAngular__ChangeDetection(day: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayEntriesRowGapForAngular__CachedResult.get([day]) === undefined) {
            this.getDayEntriesRowGapForAngular__CachedResult.set([day], null);
            this.getDayEntriesRowGapForAngular__update(day);
        }
        return this.getDayEntriesRowGapForAngular__CachedResult.get([day]);
    }

    public getDayEntriesRowGapForAngular__update(day: string): void {
        
        Promise.resolve(this.getDayEntriesRowGapForAngular(day,
            this.createDomainObserverRegisterFunction('getDayEntriesRowGapForAngular__update' + this.computeHash([day]), () => this.getDayEntriesRowGapForAngular__update(day)),
            this.createStateVarObserverRegisterFunction('getDayEntriesRowGapForAngular__update' + this.computeHash([day]), () => this.getDayEntriesRowGapForAngular__update(day))
        )).then(__v => this.getDayEntriesRowGapForAngular__CachedResult.set([day], __v === undefined ? null : __v));
    }

    /*private*/ getDayEntriesRowGapForAngular(day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDayEntriesRowGap(day, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDayCellHeight(day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDayCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDayCellHeightForAngular__ChangeDetection(day: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayCellHeightForAngular__CachedResult.get([day]) === undefined) {
            this.getDayCellHeightForAngular__CachedResult.set([day], null);
            this.getDayCellHeightForAngular__update(day);
        }
        return this.getDayCellHeightForAngular__CachedResult.get([day]);
    }

    public getDayCellHeightForAngular__update(day: string): void {
        
        Promise.resolve(this.getDayCellHeightForAngular(day,
            this.createDomainObserverRegisterFunction('getDayCellHeightForAngular__update' + this.computeHash([day]), () => this.getDayCellHeightForAngular__update(day)),
            this.createStateVarObserverRegisterFunction('getDayCellHeightForAngular__update' + this.computeHash([day]), () => this.getDayCellHeightForAngular__update(day))
        )).then(__v => this.getDayCellHeightForAngular__CachedResult.set([day], __v === undefined ? null : __v));
    }

    /*private*/ getDayCellHeightForAngular(day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDayCellHeight(day, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDayCellRowGap(day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.25rem";
        return val_$;
    }

    private getDayCellRowGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDayCellRowGapForAngular__ChangeDetection(day: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayCellRowGapForAngular__CachedResult.get([day]) === undefined) {
            this.getDayCellRowGapForAngular__CachedResult.set([day], null);
            this.getDayCellRowGapForAngular__update(day);
        }
        return this.getDayCellRowGapForAngular__CachedResult.get([day]);
    }

    public getDayCellRowGapForAngular__update(day: string): void {
        
        Promise.resolve(this.getDayCellRowGapForAngular(day,
            this.createDomainObserverRegisterFunction('getDayCellRowGapForAngular__update' + this.computeHash([day]), () => this.getDayCellRowGapForAngular__update(day)),
            this.createStateVarObserverRegisterFunction('getDayCellRowGapForAngular__update' + this.computeHash([day]), () => this.getDayCellRowGapForAngular__update(day))
        )).then(__v => this.getDayCellRowGapForAngular__CachedResult.set([day], __v === undefined ? null : __v));
    }

    /*private*/ getDayCellRowGapForAngular(day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDayCellRowGap(day, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getDays(__regObsToStateVar(this.getShownMonth(__regObsToDomainObj, __regObsToStateVar), "_shownMonth"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt3IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt3IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt3IterableForAngular__CachedResult === undefined) {
            this.getIt3IterableForAngular__CachedResult = null;
            this.getIt3IterableForAngular__update();
        }
        return this.getIt3IterableForAngular__CachedResult;
    }

    public getIt3IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt3IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt3IterableForAngular__update' + this.computeHash([]), () => this.getIt3IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt3IterableForAngular__update' + this.computeHash([]), () => this.getIt3IterableForAngular__update())
        )).then(__v => this.getIt3IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt3IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt3Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getDayGridHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDayGridHeightForAngular__CachedResult: string = undefined;
    public getDayGridHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayGridHeightForAngular__CachedResult === undefined) {
            this.getDayGridHeightForAngular__CachedResult = null;
            this.getDayGridHeightForAngular__update();
        }
        return this.getDayGridHeightForAngular__CachedResult;
    }

    public getDayGridHeightForAngular__update(): void {
        
        Promise.resolve(this.getDayGridHeightForAngular(
            this.createDomainObserverRegisterFunction('getDayGridHeightForAngular__update' + this.computeHash([]), () => this.getDayGridHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDayGridHeightForAngular__update' + this.computeHash([]), () => this.getDayGridHeightForAngular__update())
        )).then(__v => this.getDayGridHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDayGridHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDayGridHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDayGridWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getDayGridWrapForAngular__CachedResult: string = undefined;
    public getDayGridWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayGridWrapForAngular__CachedResult === undefined) {
            this.getDayGridWrapForAngular__CachedResult = null;
            this.getDayGridWrapForAngular__update();
        }
        return this.getDayGridWrapForAngular__CachedResult;
    }

    public getDayGridWrapForAngular__update(): void {
        
        Promise.resolve(this.getDayGridWrapForAngular(
            this.createDomainObserverRegisterFunction('getDayGridWrapForAngular__update' + this.computeHash([]), () => this.getDayGridWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDayGridWrapForAngular__update' + this.computeHash([]), () => this.getDayGridWrapForAngular__update())
        )).then(__v => this.getDayGridWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDayGridWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDayGridWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCalendarColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getCalendarColumnHeightForAngular__CachedResult: string = undefined;
    public getCalendarColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCalendarColumnHeightForAngular__CachedResult === undefined) {
            this.getCalendarColumnHeightForAngular__CachedResult = null;
            this.getCalendarColumnHeightForAngular__update();
        }
        return this.getCalendarColumnHeightForAngular__CachedResult;
    }

    public getCalendarColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getCalendarColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getCalendarColumnHeightForAngular__update' + this.computeHash([]), () => this.getCalendarColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCalendarColumnHeightForAngular__update' + this.computeHash([]), () => this.getCalendarColumnHeightForAngular__update())
        )).then(__v => this.getCalendarColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCalendarColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCalendarColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUpcomingTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Next confirmed";
        return val_$;
    }

    private getUpcomingTitleValueForAngular__CachedResult: string = undefined;
    public getUpcomingTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUpcomingTitleValueForAngular__CachedResult === undefined) {
            this.getUpcomingTitleValueForAngular__CachedResult = null;
            this.getUpcomingTitleValueForAngular__update();
        }
        return this.getUpcomingTitleValueForAngular__CachedResult;
    }

    public getUpcomingTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getUpcomingTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getUpcomingTitleValueForAngular__update' + this.computeHash([]), () => this.getUpcomingTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUpcomingTitleValueForAngular__update' + this.computeHash([]), () => this.getUpcomingTitleValueForAngular__update())
        )).then(__v => this.getUpcomingTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUpcomingTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUpcomingTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getUpcoming(val_$_$0: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return null;
    }

    public async getSideTitle(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getUpcomingNameValue(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: string = await this.getSideTitle(schedule, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getUpcomingNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getUpcomingNameValueForAngular__ChangeDetection(schedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUpcomingNameValueForAngular__CachedResult.get([schedule.getGemId()]) === undefined) {
            this.getUpcomingNameValueForAngular__CachedResult.set([schedule.getGemId()], null);
            this.getUpcomingNameValueForAngular__update(schedule);
        }
        return this.getUpcomingNameValueForAngular__CachedResult.get([schedule.getGemId()]);
    }

    public getUpcomingNameValueForAngular__update(schedule: Schedule): void {
        
        Promise.resolve(this.getUpcomingNameValueForAngular(schedule,
            this.createDomainObserverRegisterFunction('getUpcomingNameValueForAngular__update' + this.computeHash([schedule]), () => this.getUpcomingNameValueForAngular__update(schedule)),
            this.createStateVarObserverRegisterFunction('getUpcomingNameValueForAngular__update' + this.computeHash([schedule]), () => this.getUpcomingNameValueForAngular__update(schedule))
        )).then(__v => this.getUpcomingNameValueForAngular__CachedResult.set([schedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getUpcomingNameValueForAngular(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(schedule);
        return await this.getUpcomingNameValue(schedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationText(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getUpcomingDurationValue(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: string = this.getDurationText(schedule, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getUpcomingDurationValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getUpcomingDurationValueForAngular__ChangeDetection(schedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUpcomingDurationValueForAngular__CachedResult.get([schedule.getGemId()]) === undefined) {
            this.getUpcomingDurationValueForAngular__CachedResult.set([schedule.getGemId()], null);
            this.getUpcomingDurationValueForAngular__update(schedule);
        }
        return this.getUpcomingDurationValueForAngular__CachedResult.get([schedule.getGemId()]);
    }

    public getUpcomingDurationValueForAngular__update(schedule: Schedule): void {
        
        Promise.resolve(this.getUpcomingDurationValueForAngular(schedule,
            this.createDomainObserverRegisterFunction('getUpcomingDurationValueForAngular__update' + this.computeHash([schedule]), () => this.getUpcomingDurationValueForAngular__update(schedule)),
            this.createStateVarObserverRegisterFunction('getUpcomingDurationValueForAngular__update' + this.computeHash([schedule]), () => this.getUpcomingDurationValueForAngular__update(schedule))
        )).then(__v => this.getUpcomingDurationValueForAngular__CachedResult.set([schedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getUpcomingDurationValueForAngular(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        return this.getUpcomingDurationValue(schedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public getNextText(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getUpcomingTimeValue(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: string = this.getNextText(schedule, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getUpcomingTimeValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getUpcomingTimeValueForAngular__ChangeDetection(schedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUpcomingTimeValueForAngular__CachedResult.get([schedule.getGemId()]) === undefined) {
            this.getUpcomingTimeValueForAngular__CachedResult.set([schedule.getGemId()], null);
            this.getUpcomingTimeValueForAngular__update(schedule);
        }
        return this.getUpcomingTimeValueForAngular__CachedResult.get([schedule.getGemId()]);
    }

    public getUpcomingTimeValueForAngular__update(schedule: Schedule): void {
        
        Promise.resolve(this.getUpcomingTimeValueForAngular(schedule,
            this.createDomainObserverRegisterFunction('getUpcomingTimeValueForAngular__update' + this.computeHash([schedule]), () => this.getUpcomingTimeValueForAngular__update(schedule)),
            this.createStateVarObserverRegisterFunction('getUpcomingTimeValueForAngular__update' + this.computeHash([schedule]), () => this.getUpcomingTimeValueForAngular__update(schedule))
        )).then(__v => this.getUpcomingTimeValueForAngular__CachedResult.set([schedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getUpcomingTimeValueForAngular(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        return this.getUpcomingTimeValue(schedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public getUpcomingEntryHeight(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getUpcomingEntryHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getUpcomingEntryHeightForAngular__ChangeDetection(schedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUpcomingEntryHeightForAngular__CachedResult.get([schedule.getGemId()]) === undefined) {
            this.getUpcomingEntryHeightForAngular__CachedResult.set([schedule.getGemId()], null);
            this.getUpcomingEntryHeightForAngular__update(schedule);
        }
        return this.getUpcomingEntryHeightForAngular__CachedResult.get([schedule.getGemId()]);
    }

    public getUpcomingEntryHeightForAngular__update(schedule: Schedule): void {
        
        Promise.resolve(this.getUpcomingEntryHeightForAngular(schedule,
            this.createDomainObserverRegisterFunction('getUpcomingEntryHeightForAngular__update' + this.computeHash([schedule]), () => this.getUpcomingEntryHeightForAngular__update(schedule)),
            this.createStateVarObserverRegisterFunction('getUpcomingEntryHeightForAngular__update' + this.computeHash([schedule]), () => this.getUpcomingEntryHeightForAngular__update(schedule))
        )).then(__v => this.getUpcomingEntryHeightForAngular__CachedResult.set([schedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getUpcomingEntryHeightForAngular(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        return this.getUpcomingEntryHeight(schedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public getUpcomingEntryRowGap(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: string = "0.15rem";
        return val_$;
    }

    private getUpcomingEntryRowGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getUpcomingEntryRowGapForAngular__ChangeDetection(schedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUpcomingEntryRowGapForAngular__CachedResult.get([schedule.getGemId()]) === undefined) {
            this.getUpcomingEntryRowGapForAngular__CachedResult.set([schedule.getGemId()], null);
            this.getUpcomingEntryRowGapForAngular__update(schedule);
        }
        return this.getUpcomingEntryRowGapForAngular__CachedResult.get([schedule.getGemId()]);
    }

    public getUpcomingEntryRowGapForAngular__update(schedule: Schedule): void {
        
        Promise.resolve(this.getUpcomingEntryRowGapForAngular(schedule,
            this.createDomainObserverRegisterFunction('getUpcomingEntryRowGapForAngular__update' + this.computeHash([schedule]), () => this.getUpcomingEntryRowGapForAngular__update(schedule)),
            this.createStateVarObserverRegisterFunction('getUpcomingEntryRowGapForAngular__update' + this.computeHash([schedule]), () => this.getUpcomingEntryRowGapForAngular__update(schedule))
        )).then(__v => this.getUpcomingEntryRowGapForAngular__CachedResult.set([schedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getUpcomingEntryRowGapForAngular(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        return this.getUpcomingEntryRowGap(schedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt6Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getUpcoming((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt6IterableForAngular__CachedResult: Array<Schedule> = undefined;
    public getIt6IterableForAngular__ChangeDetection(): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt6IterableForAngular__CachedResult === undefined) {
            this.getIt6IterableForAngular__CachedResult = null;
            this.getIt6IterableForAngular__update();
        }
        return this.getIt6IterableForAngular__CachedResult;
    }

    public getIt6IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt6IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt6IterableForAngular__update' + this.computeHash([]), () => this.getIt6IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt6IterableForAngular__update' + this.computeHash([]), () => this.getIt6IterableForAngular__update())
        )).then(__v => this.getIt6IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt6IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt6Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getUpcomingListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getUpcomingListHeightForAngular__CachedResult: string = undefined;
    public getUpcomingListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUpcomingListHeightForAngular__CachedResult === undefined) {
            this.getUpcomingListHeightForAngular__CachedResult = null;
            this.getUpcomingListHeightForAngular__update();
        }
        return this.getUpcomingListHeightForAngular__CachedResult;
    }

    public getUpcomingListHeightForAngular__update(): void {
        
        Promise.resolve(this.getUpcomingListHeightForAngular(
            this.createDomainObserverRegisterFunction('getUpcomingListHeightForAngular__update' + this.computeHash([]), () => this.getUpcomingListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUpcomingListHeightForAngular__update' + this.computeHash([]), () => this.getUpcomingListHeightForAngular__update())
        )).then(__v => this.getUpcomingListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUpcomingListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUpcomingListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUpcomingListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getUpcomingListRowGapForAngular__CachedResult: string = undefined;
    public getUpcomingListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUpcomingListRowGapForAngular__CachedResult === undefined) {
            this.getUpcomingListRowGapForAngular__CachedResult = null;
            this.getUpcomingListRowGapForAngular__update();
        }
        return this.getUpcomingListRowGapForAngular__CachedResult;
    }

    public getUpcomingListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getUpcomingListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getUpcomingListRowGapForAngular__update' + this.computeHash([]), () => this.getUpcomingListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUpcomingListRowGapForAngular__update' + this.computeHash([]), () => this.getUpcomingListRowGapForAngular__update())
        )).then(__v => this.getUpcomingListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUpcomingListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUpcomingListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUnconfirmedTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Unconfirmed";
        return val_$;
    }

    private getUnconfirmedTitleValueForAngular__CachedResult: string = undefined;
    public getUnconfirmedTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedTitleValueForAngular__CachedResult === undefined) {
            this.getUnconfirmedTitleValueForAngular__CachedResult = null;
            this.getUnconfirmedTitleValueForAngular__update();
        }
        return this.getUnconfirmedTitleValueForAngular__CachedResult;
    }

    public getUnconfirmedTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getUnconfirmedTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getUnconfirmedTitleValueForAngular__update' + this.computeHash([]), () => this.getUnconfirmedTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUnconfirmedTitleValueForAngular__update' + this.computeHash([]), () => this.getUnconfirmedTitleValueForAngular__update())
        )).then(__v => this.getUnconfirmedTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUnconfirmedTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUnconfirmedTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getUnconfirmed(val_$_$0: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return null;
    }

    public async getUnconfirmedNameValue(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: string = await this.getSideTitle(schedule, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getUnconfirmedNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getUnconfirmedNameValueForAngular__ChangeDetection(schedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedNameValueForAngular__CachedResult.get([schedule.getGemId()]) === undefined) {
            this.getUnconfirmedNameValueForAngular__CachedResult.set([schedule.getGemId()], null);
            this.getUnconfirmedNameValueForAngular__update(schedule);
        }
        return this.getUnconfirmedNameValueForAngular__CachedResult.get([schedule.getGemId()]);
    }

    public getUnconfirmedNameValueForAngular__update(schedule: Schedule): void {
        
        Promise.resolve(this.getUnconfirmedNameValueForAngular(schedule,
            this.createDomainObserverRegisterFunction('getUnconfirmedNameValueForAngular__update' + this.computeHash([schedule]), () => this.getUnconfirmedNameValueForAngular__update(schedule)),
            this.createStateVarObserverRegisterFunction('getUnconfirmedNameValueForAngular__update' + this.computeHash([schedule]), () => this.getUnconfirmedNameValueForAngular__update(schedule))
        )).then(__v => this.getUnconfirmedNameValueForAngular__CachedResult.set([schedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getUnconfirmedNameValueForAngular(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(schedule);
        return await this.getUnconfirmedNameValue(schedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public getUnconfirmedDurationValue(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: string = this.getDurationText(schedule, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getUnconfirmedDurationValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getUnconfirmedDurationValueForAngular__ChangeDetection(schedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedDurationValueForAngular__CachedResult.get([schedule.getGemId()]) === undefined) {
            this.getUnconfirmedDurationValueForAngular__CachedResult.set([schedule.getGemId()], null);
            this.getUnconfirmedDurationValueForAngular__update(schedule);
        }
        return this.getUnconfirmedDurationValueForAngular__CachedResult.get([schedule.getGemId()]);
    }

    public getUnconfirmedDurationValueForAngular__update(schedule: Schedule): void {
        
        Promise.resolve(this.getUnconfirmedDurationValueForAngular(schedule,
            this.createDomainObserverRegisterFunction('getUnconfirmedDurationValueForAngular__update' + this.computeHash([schedule]), () => this.getUnconfirmedDurationValueForAngular__update(schedule)),
            this.createStateVarObserverRegisterFunction('getUnconfirmedDurationValueForAngular__update' + this.computeHash([schedule]), () => this.getUnconfirmedDurationValueForAngular__update(schedule))
        )).then(__v => this.getUnconfirmedDurationValueForAngular__CachedResult.set([schedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getUnconfirmedDurationValueForAngular(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        return this.getUnconfirmedDurationValue(schedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public getUnconfirmedMarkValue(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: string = "\u26a0 unconfirmed";
        return val_$;
    }

    private getUnconfirmedMarkValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getUnconfirmedMarkValueForAngular__ChangeDetection(schedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedMarkValueForAngular__CachedResult.get([schedule.getGemId()]) === undefined) {
            this.getUnconfirmedMarkValueForAngular__CachedResult.set([schedule.getGemId()], null);
            this.getUnconfirmedMarkValueForAngular__update(schedule);
        }
        return this.getUnconfirmedMarkValueForAngular__CachedResult.get([schedule.getGemId()]);
    }

    public getUnconfirmedMarkValueForAngular__update(schedule: Schedule): void {
        
        Promise.resolve(this.getUnconfirmedMarkValueForAngular(schedule,
            this.createDomainObserverRegisterFunction('getUnconfirmedMarkValueForAngular__update' + this.computeHash([schedule]), () => this.getUnconfirmedMarkValueForAngular__update(schedule)),
            this.createStateVarObserverRegisterFunction('getUnconfirmedMarkValueForAngular__update' + this.computeHash([schedule]), () => this.getUnconfirmedMarkValueForAngular__update(schedule))
        )).then(__v => this.getUnconfirmedMarkValueForAngular__CachedResult.set([schedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getUnconfirmedMarkValueForAngular(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        return this.getUnconfirmedMarkValue(schedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public openEditor(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getFixButtonLabel(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: string = "Edit";
        return val_$;
    }

    private getFixButtonLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getFixButtonLabelForAngular__ChangeDetection(schedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFixButtonLabelForAngular__CachedResult.get([schedule.getGemId()]) === undefined) {
            this.getFixButtonLabelForAngular__CachedResult.set([schedule.getGemId()], null);
            this.getFixButtonLabelForAngular__update(schedule);
        }
        return this.getFixButtonLabelForAngular__CachedResult.get([schedule.getGemId()]);
    }

    public getFixButtonLabelForAngular__update(schedule: Schedule): void {
        
        Promise.resolve(this.getFixButtonLabelForAngular(schedule,
            this.createDomainObserverRegisterFunction('getFixButtonLabelForAngular__update' + this.computeHash([schedule]), () => this.getFixButtonLabelForAngular__update(schedule)),
            this.createStateVarObserverRegisterFunction('getFixButtonLabelForAngular__update' + this.computeHash([schedule]), () => this.getFixButtonLabelForAngular__update(schedule))
        )).then(__v => this.getFixButtonLabelForAngular__CachedResult.set([schedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getFixButtonLabelForAngular(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        return this.getFixButtonLabel(schedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public fixButtonLeftClick(event_$: void, schedule: Schedule) {
        if (this.openEditor(schedule) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openEditor(schedule));
        }
    }

    public getUnconfirmedEntryHeight(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getUnconfirmedEntryHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getUnconfirmedEntryHeightForAngular__ChangeDetection(schedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedEntryHeightForAngular__CachedResult.get([schedule.getGemId()]) === undefined) {
            this.getUnconfirmedEntryHeightForAngular__CachedResult.set([schedule.getGemId()], null);
            this.getUnconfirmedEntryHeightForAngular__update(schedule);
        }
        return this.getUnconfirmedEntryHeightForAngular__CachedResult.get([schedule.getGemId()]);
    }

    public getUnconfirmedEntryHeightForAngular__update(schedule: Schedule): void {
        
        Promise.resolve(this.getUnconfirmedEntryHeightForAngular(schedule,
            this.createDomainObserverRegisterFunction('getUnconfirmedEntryHeightForAngular__update' + this.computeHash([schedule]), () => this.getUnconfirmedEntryHeightForAngular__update(schedule)),
            this.createStateVarObserverRegisterFunction('getUnconfirmedEntryHeightForAngular__update' + this.computeHash([schedule]), () => this.getUnconfirmedEntryHeightForAngular__update(schedule))
        )).then(__v => this.getUnconfirmedEntryHeightForAngular__CachedResult.set([schedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getUnconfirmedEntryHeightForAngular(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        return this.getUnconfirmedEntryHeight(schedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public getUnconfirmedEntryRowGap(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: string = "0.15rem";
        return val_$;
    }

    private getUnconfirmedEntryRowGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getUnconfirmedEntryRowGapForAngular__ChangeDetection(schedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedEntryRowGapForAngular__CachedResult.get([schedule.getGemId()]) === undefined) {
            this.getUnconfirmedEntryRowGapForAngular__CachedResult.set([schedule.getGemId()], null);
            this.getUnconfirmedEntryRowGapForAngular__update(schedule);
        }
        return this.getUnconfirmedEntryRowGapForAngular__CachedResult.get([schedule.getGemId()]);
    }

    public getUnconfirmedEntryRowGapForAngular__update(schedule: Schedule): void {
        
        Promise.resolve(this.getUnconfirmedEntryRowGapForAngular(schedule,
            this.createDomainObserverRegisterFunction('getUnconfirmedEntryRowGapForAngular__update' + this.computeHash([schedule]), () => this.getUnconfirmedEntryRowGapForAngular__update(schedule)),
            this.createStateVarObserverRegisterFunction('getUnconfirmedEntryRowGapForAngular__update' + this.computeHash([schedule]), () => this.getUnconfirmedEntryRowGapForAngular__update(schedule))
        )).then(__v => this.getUnconfirmedEntryRowGapForAngular__CachedResult.set([schedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getUnconfirmedEntryRowGapForAngular(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        return this.getUnconfirmedEntryRowGap(schedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt7Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getUnconfirmed((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt7IterableForAngular__CachedResult: Array<Schedule> = undefined;
    public getIt7IterableForAngular__ChangeDetection(): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt7IterableForAngular__CachedResult === undefined) {
            this.getIt7IterableForAngular__CachedResult = null;
            this.getIt7IterableForAngular__update();
        }
        return this.getIt7IterableForAngular__CachedResult;
    }

    public getIt7IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt7IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt7IterableForAngular__update' + this.computeHash([]), () => this.getIt7IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt7IterableForAngular__update' + this.computeHash([]), () => this.getIt7IterableForAngular__update())
        )).then(__v => this.getIt7IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt7IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt7Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getUnconfirmedListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getUnconfirmedListHeightForAngular__CachedResult: string = undefined;
    public getUnconfirmedListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedListHeightForAngular__CachedResult === undefined) {
            this.getUnconfirmedListHeightForAngular__CachedResult = null;
            this.getUnconfirmedListHeightForAngular__update();
        }
        return this.getUnconfirmedListHeightForAngular__CachedResult;
    }

    public getUnconfirmedListHeightForAngular__update(): void {
        
        Promise.resolve(this.getUnconfirmedListHeightForAngular(
            this.createDomainObserverRegisterFunction('getUnconfirmedListHeightForAngular__update' + this.computeHash([]), () => this.getUnconfirmedListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUnconfirmedListHeightForAngular__update' + this.computeHash([]), () => this.getUnconfirmedListHeightForAngular__update())
        )).then(__v => this.getUnconfirmedListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUnconfirmedListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUnconfirmedListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUnconfirmedListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getUnconfirmedListRowGapForAngular__CachedResult: string = undefined;
    public getUnconfirmedListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedListRowGapForAngular__CachedResult === undefined) {
            this.getUnconfirmedListRowGapForAngular__CachedResult = null;
            this.getUnconfirmedListRowGapForAngular__update();
        }
        return this.getUnconfirmedListRowGapForAngular__CachedResult;
    }

    public getUnconfirmedListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getUnconfirmedListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getUnconfirmedListRowGapForAngular__update' + this.computeHash([]), () => this.getUnconfirmedListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUnconfirmedListRowGapForAngular__update' + this.computeHash([]), () => this.getUnconfirmedListRowGapForAngular__update())
        )).then(__v => this.getUnconfirmedListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUnconfirmedListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUnconfirmedListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSideColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSideColumnHeightForAngular__CachedResult: string = undefined;
    public getSideColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSideColumnHeightForAngular__CachedResult === undefined) {
            this.getSideColumnHeightForAngular__CachedResult = null;
            this.getSideColumnHeightForAngular__update();
        }
        return this.getSideColumnHeightForAngular__CachedResult;
    }

    public getSideColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getSideColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getSideColumnHeightForAngular__update' + this.computeHash([]), () => this.getSideColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSideColumnHeightForAngular__update' + this.computeHash([]), () => this.getSideColumnHeightForAngular__update())
        )).then(__v => this.getSideColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSideColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSideColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSideColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getSideColumnRowGapForAngular__CachedResult: string = undefined;
    public getSideColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSideColumnRowGapForAngular__CachedResult === undefined) {
            this.getSideColumnRowGapForAngular__CachedResult = null;
            this.getSideColumnRowGapForAngular__update();
        }
        return this.getSideColumnRowGapForAngular__CachedResult;
    }

    public getSideColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSideColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSideColumnRowGapForAngular__update' + this.computeHash([]), () => this.getSideColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSideColumnRowGapForAngular__update' + this.computeHash([]), () => this.getSideColumnRowGapForAngular__update())
        )).then(__v => this.getSideColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSideColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSideColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverviewRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getOverviewRowHeightForAngular__CachedResult: string = undefined;
    public getOverviewRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverviewRowHeightForAngular__CachedResult === undefined) {
            this.getOverviewRowHeightForAngular__CachedResult = null;
            this.getOverviewRowHeightForAngular__update();
        }
        return this.getOverviewRowHeightForAngular__CachedResult;
    }

    public getOverviewRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getOverviewRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getOverviewRowHeightForAngular__update' + this.computeHash([]), () => this.getOverviewRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverviewRowHeightForAngular__update' + this.computeHash([]), () => this.getOverviewRowHeightForAngular__update())
        )).then(__v => this.getOverviewRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverviewRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverviewRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverviewRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getOverviewRowColGapForAngular__CachedResult: string = undefined;
    public getOverviewRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverviewRowColGapForAngular__CachedResult === undefined) {
            this.getOverviewRowColGapForAngular__CachedResult = null;
            this.getOverviewRowColGapForAngular__update();
        }
        return this.getOverviewRowColGapForAngular__CachedResult;
    }

    public getOverviewRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getOverviewRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getOverviewRowColGapForAngular__update' + this.computeHash([]), () => this.getOverviewRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverviewRowColGapForAngular__update' + this.computeHash([]), () => this.getOverviewRowColGapForAngular__update())
        )).then(__v => this.getOverviewRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverviewRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverviewRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getChosen(val_$_$0: Array<Schedule>, val_$_$1: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return null;
    }

    public isEditorShown(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public closeDialog(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getScheduleEditor10Schedule(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: Schedule = schedule;
        return val_$;
    }

    private getScheduleEditor10ScheduleForAngular__CachedResult: ManyKeysMap<any, Schedule> = new ManyKeysMap()
    public getScheduleEditor10ScheduleForAngular__ChangeDetection(schedule: Schedule): Schedule {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleEditor10ScheduleForAngular__CachedResult.get([schedule.getGemId()]) === undefined) {
            this.getScheduleEditor10ScheduleForAngular__CachedResult.set([schedule.getGemId()], null);
            this.getScheduleEditor10ScheduleForAngular__update(schedule);
        }
        return this.getScheduleEditor10ScheduleForAngular__CachedResult.get([schedule.getGemId()]);
    }

    public getScheduleEditor10ScheduleForAngular__update(schedule: Schedule): void {
        
        Promise.resolve(this.getScheduleEditor10ScheduleForAngular(schedule,
            this.createDomainObserverRegisterFunction('getScheduleEditor10ScheduleForAngular__update' + this.computeHash([schedule]), () => this.getScheduleEditor10ScheduleForAngular__update(schedule)),
            this.createStateVarObserverRegisterFunction('getScheduleEditor10ScheduleForAngular__update' + this.computeHash([schedule]), () => this.getScheduleEditor10ScheduleForAngular__update(schedule))
        )).then(__v => this.getScheduleEditor10ScheduleForAngular__CachedResult.set([schedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getScheduleEditor10ScheduleForAngular(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(schedule);
        return __regObsToDomainObj(this.getScheduleEditor10Schedule(schedule, __regObsToDomainObj, __regObsToStateVar));
    }

    public scheduleEditor10Closed(event_$: void, schedule: Schedule) {
        if (this.closeDialog() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.closeDialog());
        }
    }

    public switchToEditor(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getScheduleDetails11Schedule(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: Schedule = schedule;
        return val_$;
    }

    private getScheduleDetails11ScheduleForAngular__CachedResult: ManyKeysMap<any, Schedule> = new ManyKeysMap()
    public getScheduleDetails11ScheduleForAngular__ChangeDetection(schedule: Schedule): Schedule {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleDetails11ScheduleForAngular__CachedResult.get([schedule.getGemId()]) === undefined) {
            this.getScheduleDetails11ScheduleForAngular__CachedResult.set([schedule.getGemId()], null);
            this.getScheduleDetails11ScheduleForAngular__update(schedule);
        }
        return this.getScheduleDetails11ScheduleForAngular__CachedResult.get([schedule.getGemId()]);
    }

    public getScheduleDetails11ScheduleForAngular__update(schedule: Schedule): void {
        
        Promise.resolve(this.getScheduleDetails11ScheduleForAngular(schedule,
            this.createDomainObserverRegisterFunction('getScheduleDetails11ScheduleForAngular__update' + this.computeHash([schedule]), () => this.getScheduleDetails11ScheduleForAngular__update(schedule)),
            this.createStateVarObserverRegisterFunction('getScheduleDetails11ScheduleForAngular__update' + this.computeHash([schedule]), () => this.getScheduleDetails11ScheduleForAngular__update(schedule))
        )).then(__v => this.getScheduleDetails11ScheduleForAngular__CachedResult.set([schedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getScheduleDetails11ScheduleForAngular(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(schedule);
        return __regObsToDomainObj(this.getScheduleDetails11Schedule(schedule, __regObsToDomainObj, __regObsToStateVar));
    }

    public scheduleDetails11Closed(event_$: void, schedule: Schedule) {
        if (this.closeDialog() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.closeDialog());
        }
    }

    public scheduleDetails11EditRequested(event_$: void, schedule: Schedule) {
        if (this.switchToEditor(schedule) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.switchToEditor(schedule));
        }
    }

    public getGuard9Condition(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        return this.isEditorShown(__regObsToStateVar(this.isEditing(__regObsToDomainObj, __regObsToStateVar), "_editing"), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard9ConditionForAngular__CachedResult: ManyKeysMap<any, boolean> = new ManyKeysMap()
    public getGuard9ConditionForAngular__ChangeDetection(schedule: Schedule): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard9ConditionForAngular__CachedResult.get([schedule.getGemId()]) === undefined) {
            this.getGuard9ConditionForAngular__CachedResult.set([schedule.getGemId()], null);
            this.getGuard9ConditionForAngular__update(schedule);
        }
        return this.getGuard9ConditionForAngular__CachedResult.get([schedule.getGemId()]);
    }

    public getGuard9ConditionForAngular__update(schedule: Schedule): void {
        
        Promise.resolve(this.getGuard9ConditionForAngular(schedule,
            this.createDomainObserverRegisterFunction('getGuard9ConditionForAngular__update' + this.computeHash([schedule]), () => this.getGuard9ConditionForAngular__update(schedule)),
            this.createStateVarObserverRegisterFunction('getGuard9ConditionForAngular__update' + this.computeHash([schedule]), () => this.getGuard9ConditionForAngular__update(schedule))
        )).then(__v => this.getGuard9ConditionForAngular__CachedResult.set([schedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGuard9ConditionForAngular(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(schedule);
        return this.getGuard9Condition(schedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt8Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getChosen((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToStateVar(this.getSelectedId(__regObsToDomainObj, __regObsToStateVar), "_selectedId"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt8IterableForAngular__CachedResult: Array<Schedule> = undefined;
    public getIt8IterableForAngular__ChangeDetection(): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt8IterableForAngular__CachedResult === undefined) {
            this.getIt8IterableForAngular__CachedResult = null;
            this.getIt8IterableForAngular__update();
        }
        return this.getIt8IterableForAngular__CachedResult;
    }

    public getIt8IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt8IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt8IterableForAngular__update' + this.computeHash([]), () => this.getIt8IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt8IterableForAngular__update' + this.computeHash([]), () => this.getIt8IterableForAngular__update())
        )).then(__v => this.getIt8IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt8IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt8Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getDialogBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDialogBodyHeightForAngular__CachedResult: string = undefined;
    public getDialogBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDialogBodyHeightForAngular__CachedResult === undefined) {
            this.getDialogBodyHeightForAngular__CachedResult = null;
            this.getDialogBodyHeightForAngular__update();
        }
        return this.getDialogBodyHeightForAngular__CachedResult;
    }

    public getDialogBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getDialogBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getDialogBodyHeightForAngular__update' + this.computeHash([]), () => this.getDialogBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDialogBodyHeightForAngular__update' + this.computeHash([]), () => this.getDialogBodyHeightForAngular__update())
        )).then(__v => this.getDialogBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDialogBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDialogBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleDialogIsOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isDetailsOpen(__regObsToDomainObj, __regObsToStateVar), "_detailsOpen");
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
        this.setDetailsOpen(val_$);
    }

    public getNavContainer0Heading(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Scheduling overview";
        return val_$;
    }

    private getNavContainer0HeadingForAngular__CachedResult: string = undefined;
    public getNavContainer0HeadingForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavContainer0HeadingForAngular__CachedResult === undefined) {
            this.getNavContainer0HeadingForAngular__CachedResult = null;
            this.getNavContainer0HeadingForAngular__update();
        }
        return this.getNavContainer0HeadingForAngular__CachedResult;
    }

    public getNavContainer0HeadingForAngular__update(): void {
        
        Promise.resolve(this.getNavContainer0HeadingForAngular(
            this.createDomainObserverRegisterFunction('getNavContainer0HeadingForAngular__update' + this.computeHash([]), () => this.getNavContainer0HeadingForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavContainer0HeadingForAngular__update' + this.computeHash([]), () => this.getNavContainer0HeadingForAngular__update())
        )).then(__v => this.getNavContainer0HeadingForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavContainer0HeadingForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavContainer0Heading(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt4Iterable(day: string) {
        {
            let array = (await GemListUtil.toArraySync(await this.getSchedulesOn((await GemListUtil.toArraySync((await this.getSchedules()))), day)));
            for(let index = 0; index < array.length; index++) {
                let schedule = array[index];
                {
                }
            }
        }
    }

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getDays(this.getShownMonth())));
            for(let index = 0; index < array.length; index++) {
                let day = array[index];
                {
                    await this.initIt4Iterable(day);
                }
            }
        }
    }

    async initIt6Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getUpcoming((await GemListUtil.toArraySync((await this.getSchedules()))))));
            for(let index = 0; index < array.length; index++) {
                let schedule = array[index];
                {
                }
            }
        }
    }

    async initIt7Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getUnconfirmed((await GemListUtil.toArraySync((await this.getSchedules()))))));
            for(let index = 0; index < array.length; index++) {
                let schedule = array[index];
                {
                }
            }
        }
    }

    async initIt8Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getChosen((await GemListUtil.toArraySync((await this.getSchedules()))), this.getSelectedId())));
            for(let index = 0; index < array.length; index++) {
                let schedule = array[index];
                {
                }
            }
        }
    }

    async initSelectedId() {
        if (!this._selectedIdSetExternally){
        }
        await this.initIt3Iterable();
        await this.initIt6Iterable();
        await this.initIt7Iterable();
        await this.initIt8Iterable();
    }

    async initEditing() {
        if (!this._editingSetExternally){
            this.setEditing(false);
        }
        await this.initSelectedId();
    }

    async initDetailsOpen() {
        if (!this._detailsOpenSetExternally){
            this.setDetailsOpen(false);
        }
        await this.initEditing();
    }

    async initShownMonth() {
        if (!this._shownMonthSetExternally){
            this.setShownMonth("");
        }
        await this.initDetailsOpen();
    }

    async initSchedules() {
        if (!this._schedulesSetExternally){
            this.setSchedulesInternal((await GemListUtil.toArraySync((await DtpsManager.getScheduleList()))));
        }
        await this.initShownMonth();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await DtpsManager.addObserver(this);
        await CommandManager.executeCommand<any>(new Schedule_subscribeManagerEvents());
        await this.initSchedules();
    }

    public async destroy() {
        await DtpsManager.removeObserver(this);
    }

    public async notifyScheduleDeleted(gemId_$: number) {
        this.notifySchedulesObservers();
    }

    public async notifyScheduleAdded(val_$: Schedule) {
        this.notifySchedulesObservers();
    }
}
SchedulingOverviewTOP["__class"] = "gui.scheduling.SchedulingOverviewTOP";
SchedulingOverviewTOP["__interfaces"] = ["dtps.DtpsObserver"];




