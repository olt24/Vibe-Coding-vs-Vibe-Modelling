/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { EmptyDtpsObserver } from 'dtps/EmptyDtpsObserver';
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { MonitoringMachine_subscribeManagerEvents } from 'dtps/commands/MonitoringMachine_subscribeManagerEvents';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class MonitoringOverviewTOP extends EmptyDtpsObserver {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = MonitoringOverviewTOP.nextId++;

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
            let hash: number = MonitoringOverviewTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.monitoring.MonitoringOverview" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.monitoring.MonitoringOverview" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _machines: Array<MonitoringMachine>;

    _machinesSetExternally: boolean;

    /*private*/ _listView: boolean;

    _listViewSetExternally: boolean;

    /*private*/ _detailsOpen: boolean;

    _detailsOpenSetExternally: boolean;

    /*private*/ _selectedId: number;

    _selectedIdSetExternally: boolean;

    public constructor() {
        super();
        if (this._machines === undefined) { this._machines = null; }
        this._machinesSetExternally = false;
        if (this._listView === undefined) { this._listView = null; }
        this._listViewSetExternally = false;
        if (this._detailsOpen === undefined) { this._detailsOpen = null; }
        this._detailsOpenSetExternally = false;
        if (this._selectedId === undefined) { this._selectedId = null; }
        this._selectedIdSetExternally = false;
    }

    public getMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<MonitoringMachine> {
        return this._machines;
    }

    private getMachinesForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getMachinesForAngular__ChangeDetection(): Array<MonitoringMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesForAngular__CachedResult === undefined) {
            this.getMachinesForAngular__CachedResult = null;
            this.getMachinesForAngular__update();
        }
        return this.getMachinesForAngular__CachedResult;
    }

    public getMachinesForAngular__update(): void {
        
        Promise.resolve(this.getMachinesForAngular(
            this.createDomainObserverRegisterFunction('getMachinesForAngular__update' + this.computeHash([]), () => this.getMachinesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachinesForAngular__update' + this.computeHash([]), () => this.getMachinesForAngular__update())
        )).then(__v => this.getMachinesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachinesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))));
    }

    public notifyMachinesObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_machines", "gui.monitoring.MonitoringOverview" + this.uniqueIdentifier);
        this.getMachinesForAngular__update();
    }

    public setMachines(val: Array<MonitoringMachine>) {
        this._machinesSetExternally = true;
        this._machines = val;
        this.notifyMachinesObservers();
    }

    setMachinesInternal(val: Array<MonitoringMachine>) {
        this._machines = val;
    }

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    public isListView(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._listView;
    }

    private isListViewForAngular__CachedResult: boolean = undefined;
    public isListViewForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isListViewForAngular__CachedResult === undefined) {
            this.isListViewForAngular__CachedResult = null;
            this.isListViewForAngular__update();
        }
        return this.isListViewForAngular__CachedResult;
    }

    public isListViewForAngular__update(): void {
        
        Promise.resolve(this.isListViewForAngular(
            this.createDomainObserverRegisterFunction('isListViewForAngular__update' + this.computeHash([]), () => this.isListViewForAngular__update()),
            this.createStateVarObserverRegisterFunction('isListViewForAngular__update' + this.computeHash([]), () => this.isListViewForAngular__update())
        )).then(__v => this.isListViewForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isListViewForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isListView(__regObsToDomainObj, __regObsToStateVar), "_listView");
    }

    public notifyListViewObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_listView", "gui.monitoring.MonitoringOverview" + this.uniqueIdentifier);
        this.isListViewForAngular__update();
    }

    public setListView(val: boolean) {
        this._listViewSetExternally = true;
        this._listView = val;
        this.notifyListViewObservers();
    }

    setListViewInternal(val: boolean) {
        this._listView = val;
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
        
        ComponentObserverManager.callStateVariableObserver("_detailsOpen", "gui.monitoring.MonitoringOverview" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_selectedId", "gui.monitoring.MonitoringOverview" + this.uniqueIdentifier);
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

    public getToggleLabel(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public toggleView(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getViewToggleLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getToggleLabel(__regObsToStateVar(this.isListView(__regObsToDomainObj, __regObsToStateVar), "_listView"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getViewToggleLabelForAngular__CachedResult: string = undefined;
    public getViewToggleLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getViewToggleLabelForAngular__CachedResult === undefined) {
            this.getViewToggleLabelForAngular__CachedResult = null;
            this.getViewToggleLabelForAngular__update();
        }
        return this.getViewToggleLabelForAngular__CachedResult;
    }

    public getViewToggleLabelForAngular__update(): void {
        
        Promise.resolve(this.getViewToggleLabelForAngular(
            this.createDomainObserverRegisterFunction('getViewToggleLabelForAngular__update' + this.computeHash([]), () => this.getViewToggleLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getViewToggleLabelForAngular__update' + this.computeHash([]), () => this.getViewToggleLabelForAngular__update())
        )).then(__v => this.getViewToggleLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getViewToggleLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getViewToggleLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public viewToggleLeftClick(event_$: void) {
        if (this.toggleView() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.toggleView());
        }
    }

    public isListShown(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public async getMachinesInLineOrder(val_$_$0: Array<MonitoringMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public openDetails(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getName(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRowNameValue(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRowNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowNameValueForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowNameValueForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getRowNameValueForAngular__CachedResult.set([m.getGemId()], null);
            this.getRowNameValueForAngular__update(m);
        }
        return this.getRowNameValueForAngular__CachedResult.get([m.getGemId()]);
    }

    public getRowNameValueForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getRowNameValueForAngular(m,
            this.createDomainObserverRegisterFunction('getRowNameValueForAngular__update' + this.computeHash([m]), () => this.getRowNameValueForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getRowNameValueForAngular__update' + this.computeHash([m]), () => this.getRowNameValueForAngular__update(m))
        )).then(__v => this.getRowNameValueForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowNameValueForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getRowNameValue(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public getStateName(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getStateBadge3State(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getStateName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStateBadge3StateForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getStateBadge3StateForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateBadge3StateForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getStateBadge3StateForAngular__CachedResult.set([m.getGemId()], null);
            this.getStateBadge3StateForAngular__update(m);
        }
        return this.getStateBadge3StateForAngular__CachedResult.get([m.getGemId()]);
    }

    public getStateBadge3StateForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getStateBadge3StateForAngular(m,
            this.createDomainObserverRegisterFunction('getStateBadge3StateForAngular__update' + this.computeHash([m]), () => this.getStateBadge3StateForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getStateBadge3StateForAngular__update' + this.computeHash([m]), () => this.getStateBadge3StateForAngular__update(m))
        )).then(__v => this.getStateBadge3StateForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStateBadge3StateForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getStateBadge3State(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowEntryWidth(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getRowEntryWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowEntryWidthForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowEntryWidthForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getRowEntryWidthForAngular__CachedResult.set([m.getGemId()], null);
            this.getRowEntryWidthForAngular__update(m);
        }
        return this.getRowEntryWidthForAngular__CachedResult.get([m.getGemId()]);
    }

    public getRowEntryWidthForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getRowEntryWidthForAngular(m,
            this.createDomainObserverRegisterFunction('getRowEntryWidthForAngular__update' + this.computeHash([m]), () => this.getRowEntryWidthForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getRowEntryWidthForAngular__update' + this.computeHash([m]), () => this.getRowEntryWidthForAngular__update(m))
        )).then(__v => this.getRowEntryWidthForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowEntryWidthForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getRowEntryWidth(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public rowEntryLeftClick(event_$: void, m: MonitoringMachine) {
        if (this.openDetails(m) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails(m));
        }
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getMachinesInLineOrder((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt2IterableForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getIt2IterableForAngular__ChangeDetection(): Array<MonitoringMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt2IterableForAngular__CachedResult === undefined) {
            this.getIt2IterableForAngular__CachedResult = null;
            this.getIt2IterableForAngular__update();
        }
        return this.getIt2IterableForAngular__CachedResult;
    }

    public getIt2IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt2IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt2IterableForAngular__update' + this.computeHash([]), () => this.getIt2IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt2IterableForAngular__update' + this.computeHash([]), () => this.getIt2IterableForAngular__update())
        )).then(__v => this.getIt2IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt2IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt2Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMachineRowsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMachineRowsHeightForAngular__CachedResult: string = undefined;
    public getMachineRowsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineRowsHeightForAngular__CachedResult === undefined) {
            this.getMachineRowsHeightForAngular__CachedResult = null;
            this.getMachineRowsHeightForAngular__update();
        }
        return this.getMachineRowsHeightForAngular__CachedResult;
    }

    public getMachineRowsHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachineRowsHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachineRowsHeightForAngular__update' + this.computeHash([]), () => this.getMachineRowsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineRowsHeightForAngular__update' + this.computeHash([]), () => this.getMachineRowsHeightForAngular__update())
        )).then(__v => this.getMachineRowsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineRowsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineRowsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineRowsRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getMachineRowsRowGapForAngular__CachedResult: string = undefined;
    public getMachineRowsRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineRowsRowGapForAngular__CachedResult === undefined) {
            this.getMachineRowsRowGapForAngular__CachedResult = null;
            this.getMachineRowsRowGapForAngular__update();
        }
        return this.getMachineRowsRowGapForAngular__CachedResult;
    }

    public getMachineRowsRowGapForAngular__update(): void {
        
        Promise.resolve(this.getMachineRowsRowGapForAngular(
            this.createDomainObserverRegisterFunction('getMachineRowsRowGapForAngular__update' + this.computeHash([]), () => this.getMachineRowsRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineRowsRowGapForAngular__update' + this.computeHash([]), () => this.getMachineRowsRowGapForAngular__update())
        )).then(__v => this.getMachineRowsRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineRowsRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineRowsRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCardNameValue(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCardNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCardNameValueForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardNameValueForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getCardNameValueForAngular__CachedResult.set([m.getGemId()], null);
            this.getCardNameValueForAngular__update(m);
        }
        return this.getCardNameValueForAngular__CachedResult.get([m.getGemId()]);
    }

    public getCardNameValueForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getCardNameValueForAngular(m,
            this.createDomainObserverRegisterFunction('getCardNameValueForAngular__update' + this.computeHash([m]), () => this.getCardNameValueForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getCardNameValueForAngular__update' + this.computeHash([m]), () => this.getCardNameValueForAngular__update(m))
        )).then(__v => this.getCardNameValueForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getCardNameValueForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getCardNameValue(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public getStateBadge5State(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getStateName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStateBadge5StateForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getStateBadge5StateForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateBadge5StateForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getStateBadge5StateForAngular__CachedResult.set([m.getGemId()], null);
            this.getStateBadge5StateForAngular__update(m);
        }
        return this.getStateBadge5StateForAngular__CachedResult.get([m.getGemId()]);
    }

    public getStateBadge5StateForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getStateBadge5StateForAngular(m,
            this.createDomainObserverRegisterFunction('getStateBadge5StateForAngular__update' + this.computeHash([m]), () => this.getStateBadge5StateForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getStateBadge5StateForAngular__update' + this.computeHash([m]), () => this.getStateBadge5StateForAngular__update(m))
        )).then(__v => this.getStateBadge5StateForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStateBadge5StateForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getStateBadge5State(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public cardEntryLeftClick(event_$: void, m: MonitoringMachine) {
        if (this.openDetails(m) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails(m));
        }
    }

    public async getIt4Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getMachinesInLineOrder((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt4IterableForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getIt4IterableForAngular__ChangeDetection(): Array<MonitoringMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt4IterableForAngular__CachedResult === undefined) {
            this.getIt4IterableForAngular__CachedResult = null;
            this.getIt4IterableForAngular__update();
        }
        return this.getIt4IterableForAngular__CachedResult;
    }

    public getIt4IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt4IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt4IterableForAngular__update' + this.computeHash([]), () => this.getIt4IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt4IterableForAngular__update' + this.computeHash([]), () => this.getIt4IterableForAngular__update())
        )).then(__v => this.getIt4IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt4IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt4Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMachineCardsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMachineCardsHeightForAngular__CachedResult: string = undefined;
    public getMachineCardsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineCardsHeightForAngular__CachedResult === undefined) {
            this.getMachineCardsHeightForAngular__CachedResult = null;
            this.getMachineCardsHeightForAngular__update();
        }
        return this.getMachineCardsHeightForAngular__CachedResult;
    }

    public getMachineCardsHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachineCardsHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachineCardsHeightForAngular__update' + this.computeHash([]), () => this.getMachineCardsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineCardsHeightForAngular__update' + this.computeHash([]), () => this.getMachineCardsHeightForAngular__update())
        )).then(__v => this.getMachineCardsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineCardsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineCardsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineCardsWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getMachineCardsWrapForAngular__CachedResult: string = undefined;
    public getMachineCardsWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineCardsWrapForAngular__CachedResult === undefined) {
            this.getMachineCardsWrapForAngular__CachedResult = null;
            this.getMachineCardsWrapForAngular__update();
        }
        return this.getMachineCardsWrapForAngular__CachedResult;
    }

    public getMachineCardsWrapForAngular__update(): void {
        
        Promise.resolve(this.getMachineCardsWrapForAngular(
            this.createDomainObserverRegisterFunction('getMachineCardsWrapForAngular__update' + this.computeHash([]), () => this.getMachineCardsWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineCardsWrapForAngular__update' + this.computeHash([]), () => this.getMachineCardsWrapForAngular__update())
        )).then(__v => this.getMachineCardsWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineCardsWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineCardsWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineCardsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getMachineCardsColGapForAngular__CachedResult: string = undefined;
    public getMachineCardsColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineCardsColGapForAngular__CachedResult === undefined) {
            this.getMachineCardsColGapForAngular__CachedResult = null;
            this.getMachineCardsColGapForAngular__update();
        }
        return this.getMachineCardsColGapForAngular__CachedResult;
    }

    public getMachineCardsColGapForAngular__update(): void {
        
        Promise.resolve(this.getMachineCardsColGapForAngular(
            this.createDomainObserverRegisterFunction('getMachineCardsColGapForAngular__update' + this.computeHash([]), () => this.getMachineCardsColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineCardsColGapForAngular__update' + this.computeHash([]), () => this.getMachineCardsColGapForAngular__update())
        )).then(__v => this.getMachineCardsColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineCardsColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineCardsColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineCardsRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getMachineCardsRowGapForAngular__CachedResult: string = undefined;
    public getMachineCardsRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineCardsRowGapForAngular__CachedResult === undefined) {
            this.getMachineCardsRowGapForAngular__CachedResult = null;
            this.getMachineCardsRowGapForAngular__update();
        }
        return this.getMachineCardsRowGapForAngular__CachedResult;
    }

    public getMachineCardsRowGapForAngular__update(): void {
        
        Promise.resolve(this.getMachineCardsRowGapForAngular(
            this.createDomainObserverRegisterFunction('getMachineCardsRowGapForAngular__update' + this.computeHash([]), () => this.getMachineCardsRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineCardsRowGapForAngular__update' + this.computeHash([]), () => this.getMachineCardsRowGapForAngular__update())
        )).then(__v => this.getMachineCardsRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineCardsRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineCardsRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isListShown(__regObsToStateVar(this.isListView(__regObsToDomainObj, __regObsToStateVar), "_listView"), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard1ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard1ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard1ConditionForAngular__CachedResult === undefined) {
            this.getGuard1ConditionForAngular__CachedResult = null;
            this.getGuard1ConditionForAngular__update();
        }
        return this.getGuard1ConditionForAngular__CachedResult;
    }

    public getGuard1ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard1ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard1ConditionForAngular__update' + this.computeHash([]), () => this.getGuard1ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard1ConditionForAngular__update' + this.computeHash([]), () => this.getGuard1ConditionForAngular__update())
        )).then(__v => this.getGuard1ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard1ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard1Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverviewHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getOverviewHeightForAngular__CachedResult: string = undefined;
    public getOverviewHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverviewHeightForAngular__CachedResult === undefined) {
            this.getOverviewHeightForAngular__CachedResult = null;
            this.getOverviewHeightForAngular__update();
        }
        return this.getOverviewHeightForAngular__CachedResult;
    }

    public getOverviewHeightForAngular__update(): void {
        
        Promise.resolve(this.getOverviewHeightForAngular(
            this.createDomainObserverRegisterFunction('getOverviewHeightForAngular__update' + this.computeHash([]), () => this.getOverviewHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverviewHeightForAngular__update' + this.computeHash([]), () => this.getOverviewHeightForAngular__update())
        )).then(__v => this.getOverviewHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverviewHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverviewHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSelectedMachines(val_$_$0: Array<MonitoringMachine>, val_$_$1: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public getMachineDetails7Machine(selected: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(selected);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = selected;
        return val_$;
    }

    private getMachineDetails7MachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getMachineDetails7MachineForAngular__ChangeDetection(selected: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineDetails7MachineForAngular__CachedResult.get([selected.getGemId()]) === undefined) {
            this.getMachineDetails7MachineForAngular__CachedResult.set([selected.getGemId()], null);
            this.getMachineDetails7MachineForAngular__update(selected);
        }
        return this.getMachineDetails7MachineForAngular__CachedResult.get([selected.getGemId()]);
    }

    public getMachineDetails7MachineForAngular__update(selected: MonitoringMachine): void {
        
        Promise.resolve(this.getMachineDetails7MachineForAngular(selected,
            this.createDomainObserverRegisterFunction('getMachineDetails7MachineForAngular__update' + this.computeHash([selected]), () => this.getMachineDetails7MachineForAngular__update(selected)),
            this.createStateVarObserverRegisterFunction('getMachineDetails7MachineForAngular__update' + this.computeHash([selected]), () => this.getMachineDetails7MachineForAngular__update(selected))
        )).then(__v => this.getMachineDetails7MachineForAngular__CachedResult.set([selected.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getMachineDetails7MachineForAngular(selected: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(selected);
        return __regObsToDomainObj(this.getMachineDetails7Machine(selected, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt6Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSelectedMachines((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToStateVar(this.getSelectedId(__regObsToDomainObj, __regObsToStateVar), "_selectedId"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt6IterableForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getIt6IterableForAngular__ChangeDetection(): Array<MonitoringMachine> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt6Iterable(__regObsToDomainObj, __regObsToStateVar)))));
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

    public getDetailsDialogIsOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isDetailsOpen(__regObsToDomainObj, __regObsToStateVar), "_detailsOpen");
        return val_$;
    }

    private getDetailsDialogIsOpenForAngular__CachedResult: boolean = undefined;
    public getDetailsDialogIsOpenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsDialogIsOpenForAngular__CachedResult === undefined) {
            this.getDetailsDialogIsOpenForAngular__CachedResult = null;
            this.getDetailsDialogIsOpenForAngular__update();
        }
        return this.getDetailsDialogIsOpenForAngular__CachedResult;
    }

    public getDetailsDialogIsOpenForAngular__update(): void {
        
        Promise.resolve(this.getDetailsDialogIsOpenForAngular(
            this.createDomainObserverRegisterFunction('getDetailsDialogIsOpenForAngular__update' + this.computeHash([]), () => this.getDetailsDialogIsOpenForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsDialogIsOpenForAngular__update' + this.computeHash([]), () => this.getDetailsDialogIsOpenForAngular__update())
        )).then(__v => this.getDetailsDialogIsOpenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsDialogIsOpenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getDetailsDialogIsOpen(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDetailsDialogIsOpen(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setDetailsDialogIsOpen(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertDetailsDialogIsOpen(conv_val_$);
        this.setDetailsOpen(val_$);
    }

    public getNavContainer0Heading(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Monitoring overview";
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

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getMachinesInLineOrder((await GemListUtil.toArraySync((await this.getMachines()))))));
            for(let index = 0; index < array.length; index++) {
                let m = array[index];
                {
                }
            }
        }
    }

    async initIt4Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getMachinesInLineOrder((await GemListUtil.toArraySync((await this.getMachines()))))));
            for(let index = 0; index < array.length; index++) {
                let m = array[index];
                {
                }
            }
        }
    }

    async initIt6Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSelectedMachines((await GemListUtil.toArraySync((await this.getMachines()))), this.getSelectedId())));
            for(let index = 0; index < array.length; index++) {
                let selected = array[index];
                {
                }
            }
        }
    }

    async initSelectedId() {
        if (!this._selectedIdSetExternally){
        }
        await this.initIt2Iterable();
        await this.initIt4Iterable();
        await this.initIt6Iterable();
    }

    async initDetailsOpen() {
        if (!this._detailsOpenSetExternally){
            this.setDetailsOpen(false);
        }
        await this.initSelectedId();
    }

    async initListView() {
        if (!this._listViewSetExternally){
        }
        await this.initDetailsOpen();
    }

    async initMachines() {
        if (!this._machinesSetExternally){
            this.setMachinesInternal((await GemListUtil.toArraySync((await DtpsManager.getMonitoringMachineList()))));
        }
        await this.initListView();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await DtpsManager.addObserver(this);
        await CommandManager.executeCommand<any>(new MonitoringMachine_subscribeManagerEvents());
        await this.initMachines();
    }

    public async destroy() {
        await DtpsManager.removeObserver(this);
    }

    public notifyMonitoringMachineDeleted(gemId_$: number) {
        this.notifyMachinesObservers();
    }

    public notifyMonitoringMachineAdded(val_$: MonitoringMachine) {
        this.notifyMachinesObservers();
    }
}
MonitoringOverviewTOP["__class"] = "gui.monitoring.MonitoringOverviewTOP";
MonitoringOverviewTOP["__interfaces"] = ["dtps.DtpsObserver"];




