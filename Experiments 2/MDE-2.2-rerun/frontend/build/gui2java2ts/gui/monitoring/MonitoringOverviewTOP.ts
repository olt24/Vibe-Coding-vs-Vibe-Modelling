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

    public constructor() {
        super();
        if (this._machines === undefined) { this._machines = null; }
        this._machinesSetExternally = false;
        if (this._listView === undefined) { this._listView = null; }
        this._listViewSetExternally = false;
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

    public getViewHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Monitoring overview";
        return val_$;
    }

    private getViewHeadingValueForAngular__CachedResult: string = undefined;
    public getViewHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getViewHeadingValueForAngular__CachedResult === undefined) {
            this.getViewHeadingValueForAngular__CachedResult = null;
            this.getViewHeadingValueForAngular__update();
        }
        return this.getViewHeadingValueForAngular__CachedResult;
    }

    public getViewHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getViewHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getViewHeadingValueForAngular__update' + this.computeHash([]), () => this.getViewHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getViewHeadingValueForAngular__update' + this.computeHash([]), () => this.getViewHeadingValueForAngular__update())
        )).then(__v => this.getViewHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getViewHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getViewHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getViewHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getViewHeadingHeightForAngular__CachedResult: string = undefined;
    public getViewHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getViewHeadingHeightForAngular__CachedResult === undefined) {
            this.getViewHeadingHeightForAngular__CachedResult = null;
            this.getViewHeadingHeightForAngular__update();
        }
        return this.getViewHeadingHeightForAngular__CachedResult;
    }

    public getViewHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getViewHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getViewHeadingHeightForAngular__update' + this.computeHash([]), () => this.getViewHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getViewHeadingHeightForAngular__update' + this.computeHash([]), () => this.getViewHeadingHeightForAngular__update())
        )).then(__v => this.getViewHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getViewHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getViewHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public showCards(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getCardsButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Cards";
        return val_$;
    }

    private getCardsButtonLabelForAngular__CachedResult: string = undefined;
    public getCardsButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardsButtonLabelForAngular__CachedResult === undefined) {
            this.getCardsButtonLabelForAngular__CachedResult = null;
            this.getCardsButtonLabelForAngular__update();
        }
        return this.getCardsButtonLabelForAngular__CachedResult;
    }

    public getCardsButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getCardsButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getCardsButtonLabelForAngular__update' + this.computeHash([]), () => this.getCardsButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCardsButtonLabelForAngular__update' + this.computeHash([]), () => this.getCardsButtonLabelForAngular__update())
        )).then(__v => this.getCardsButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCardsButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardsButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public cardsButtonLeftClick(event_$: void) {
        if (this.showCards() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.showCards());
        }
    }

    public getCardsButtonDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = !__regObsToStateVar(this.isListView(__regObsToDomainObj, __regObsToStateVar), "_listView");
        return val_$;
    }

    private getCardsButtonDisabledForAngular__CachedResult: boolean = undefined;
    public getCardsButtonDisabledForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardsButtonDisabledForAngular__CachedResult === undefined) {
            this.getCardsButtonDisabledForAngular__CachedResult = null;
            this.getCardsButtonDisabledForAngular__update();
        }
        return this.getCardsButtonDisabledForAngular__CachedResult;
    }

    public getCardsButtonDisabledForAngular__update(): void {
        
        Promise.resolve(this.getCardsButtonDisabledForAngular(
            this.createDomainObserverRegisterFunction('getCardsButtonDisabledForAngular__update' + this.computeHash([]), () => this.getCardsButtonDisabledForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCardsButtonDisabledForAngular__update' + this.computeHash([]), () => this.getCardsButtonDisabledForAngular__update())
        )).then(__v => this.getCardsButtonDisabledForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCardsButtonDisabledForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getCardsButtonDisabled(__regObsToDomainObj, __regObsToStateVar);
    }

    public showList(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getListButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "List";
        return val_$;
    }

    private getListButtonLabelForAngular__CachedResult: string = undefined;
    public getListButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getListButtonLabelForAngular__CachedResult === undefined) {
            this.getListButtonLabelForAngular__CachedResult = null;
            this.getListButtonLabelForAngular__update();
        }
        return this.getListButtonLabelForAngular__CachedResult;
    }

    public getListButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getListButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getListButtonLabelForAngular__update' + this.computeHash([]), () => this.getListButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getListButtonLabelForAngular__update' + this.computeHash([]), () => this.getListButtonLabelForAngular__update())
        )).then(__v => this.getListButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getListButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getListButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public listButtonLeftClick(event_$: void) {
        if (this.showList() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.showList());
        }
    }

    public getListButtonDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isListView(__regObsToDomainObj, __regObsToStateVar), "_listView");
        return val_$;
    }

    private getListButtonDisabledForAngular__CachedResult: boolean = undefined;
    public getListButtonDisabledForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getListButtonDisabledForAngular__CachedResult === undefined) {
            this.getListButtonDisabledForAngular__CachedResult = null;
            this.getListButtonDisabledForAngular__update();
        }
        return this.getListButtonDisabledForAngular__CachedResult;
    }

    public getListButtonDisabledForAngular__update(): void {
        
        Promise.resolve(this.getListButtonDisabledForAngular(
            this.createDomainObserverRegisterFunction('getListButtonDisabledForAngular__update' + this.computeHash([]), () => this.getListButtonDisabledForAngular__update()),
            this.createStateVarObserverRegisterFunction('getListButtonDisabledForAngular__update' + this.computeHash([]), () => this.getListButtonDisabledForAngular__update())
        )).then(__v => this.getListButtonDisabledForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getListButtonDisabledForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getListButtonDisabled(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLayoutSwitchColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getLayoutSwitchColGapForAngular__CachedResult: string = undefined;
    public getLayoutSwitchColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLayoutSwitchColGapForAngular__CachedResult === undefined) {
            this.getLayoutSwitchColGapForAngular__CachedResult = null;
            this.getLayoutSwitchColGapForAngular__update();
        }
        return this.getLayoutSwitchColGapForAngular__CachedResult;
    }

    public getLayoutSwitchColGapForAngular__update(): void {
        
        Promise.resolve(this.getLayoutSwitchColGapForAngular(
            this.createDomainObserverRegisterFunction('getLayoutSwitchColGapForAngular__update' + this.computeHash([]), () => this.getLayoutSwitchColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLayoutSwitchColGapForAngular__update' + this.computeHash([]), () => this.getLayoutSwitchColGapForAngular__update())
        )).then(__v => this.getLayoutSwitchColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLayoutSwitchColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLayoutSwitchColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLayoutSwitchWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLayoutSwitchWidthForAngular__CachedResult: string = undefined;
    public getLayoutSwitchWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLayoutSwitchWidthForAngular__CachedResult === undefined) {
            this.getLayoutSwitchWidthForAngular__CachedResult = null;
            this.getLayoutSwitchWidthForAngular__update();
        }
        return this.getLayoutSwitchWidthForAngular__CachedResult;
    }

    public getLayoutSwitchWidthForAngular__update(): void {
        
        Promise.resolve(this.getLayoutSwitchWidthForAngular(
            this.createDomainObserverRegisterFunction('getLayoutSwitchWidthForAngular__update' + this.computeHash([]), () => this.getLayoutSwitchWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLayoutSwitchWidthForAngular__update' + this.computeHash([]), () => this.getLayoutSwitchWidthForAngular__update())
        )).then(__v => this.getLayoutSwitchWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLayoutSwitchWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLayoutSwitchWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLayoutSwitchHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLayoutSwitchHeightForAngular__CachedResult: string = undefined;
    public getLayoutSwitchHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLayoutSwitchHeightForAngular__CachedResult === undefined) {
            this.getLayoutSwitchHeightForAngular__CachedResult = null;
            this.getLayoutSwitchHeightForAngular__update();
        }
        return this.getLayoutSwitchHeightForAngular__CachedResult;
    }

    public getLayoutSwitchHeightForAngular__update(): void {
        
        Promise.resolve(this.getLayoutSwitchHeightForAngular(
            this.createDomainObserverRegisterFunction('getLayoutSwitchHeightForAngular__update' + this.computeHash([]), () => this.getLayoutSwitchHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLayoutSwitchHeightForAngular__update' + this.computeHash([]), () => this.getLayoutSwitchHeightForAngular__update())
        )).then(__v => this.getLayoutSwitchHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLayoutSwitchHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLayoutSwitchHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async inLineOrder(val_$_$0: Array<MonitoringMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public getRowItemMachine(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = m;
        return val_$;
    }

    private getRowItemMachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getRowItemMachineForAngular__ChangeDetection(m: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowItemMachineForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getRowItemMachineForAngular__CachedResult.set([m.getGemId()], null);
            this.getRowItemMachineForAngular__update(m);
        }
        return this.getRowItemMachineForAngular__CachedResult.get([m.getGemId()]);
    }

    public getRowItemMachineForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getRowItemMachineForAngular(m,
            this.createDomainObserverRegisterFunction('getRowItemMachineForAngular__update' + this.computeHash([m]), () => this.getRowItemMachineForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getRowItemMachineForAngular__update' + this.computeHash([m]), () => this.getRowItemMachineForAngular__update(m))
        )).then(__v => this.getRowItemMachineForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowItemMachineForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(m);
        return __regObsToDomainObj(this.getRowItemMachine(m, __regObsToDomainObj, __regObsToStateVar));
    }

    public getRowItemAsRow(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: boolean = true;
        return val_$;
    }

    private getRowItemAsRowForAngular__CachedResult: ManyKeysMap<any, boolean> = new ManyKeysMap()
    public getRowItemAsRowForAngular__ChangeDetection(m: MonitoringMachine): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowItemAsRowForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getRowItemAsRowForAngular__CachedResult.set([m.getGemId()], null);
            this.getRowItemAsRowForAngular__update(m);
        }
        return this.getRowItemAsRowForAngular__CachedResult.get([m.getGemId()]);
    }

    public getRowItemAsRowForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getRowItemAsRowForAngular(m,
            this.createDomainObserverRegisterFunction('getRowItemAsRowForAngular__update' + this.computeHash([m]), () => this.getRowItemAsRowForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getRowItemAsRowForAngular__update' + this.computeHash([m]), () => this.getRowItemAsRowForAngular__update(m))
        )).then(__v => this.getRowItemAsRowForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowItemAsRowForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(m);
        return this.getRowItemAsRow(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.inLineOrder((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToDomainObj, __regObsToStateVar)));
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

    public getMachineListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getMachineListRowGapForAngular__CachedResult: string = undefined;
    public getMachineListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineListRowGapForAngular__CachedResult === undefined) {
            this.getMachineListRowGapForAngular__CachedResult = null;
            this.getMachineListRowGapForAngular__update();
        }
        return this.getMachineListRowGapForAngular__CachedResult;
    }

    public getMachineListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getMachineListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getMachineListRowGapForAngular__update' + this.computeHash([]), () => this.getMachineListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineListRowGapForAngular__update' + this.computeHash([]), () => this.getMachineListRowGapForAngular__update())
        )).then(__v => this.getMachineListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMachineListHeightForAngular__CachedResult: string = undefined;
    public getMachineListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineListHeightForAngular__CachedResult === undefined) {
            this.getMachineListHeightForAngular__CachedResult = null;
            this.getMachineListHeightForAngular__update();
        }
        return this.getMachineListHeightForAngular__CachedResult;
    }

    public getMachineListHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachineListHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachineListHeightForAngular__update' + this.computeHash([]), () => this.getMachineListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineListHeightForAngular__update' + this.computeHash([]), () => this.getMachineListHeightForAngular__update())
        )).then(__v => this.getMachineListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCardItemMachine(c: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(c);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = c;
        return val_$;
    }

    private getCardItemMachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getCardItemMachineForAngular__ChangeDetection(c: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardItemMachineForAngular__CachedResult.get([c.getGemId()]) === undefined) {
            this.getCardItemMachineForAngular__CachedResult.set([c.getGemId()], null);
            this.getCardItemMachineForAngular__update(c);
        }
        return this.getCardItemMachineForAngular__CachedResult.get([c.getGemId()]);
    }

    public getCardItemMachineForAngular__update(c: MonitoringMachine): void {
        
        Promise.resolve(this.getCardItemMachineForAngular(c,
            this.createDomainObserverRegisterFunction('getCardItemMachineForAngular__update' + this.computeHash([c]), () => this.getCardItemMachineForAngular__update(c)),
            this.createStateVarObserverRegisterFunction('getCardItemMachineForAngular__update' + this.computeHash([c]), () => this.getCardItemMachineForAngular__update(c))
        )).then(__v => this.getCardItemMachineForAngular__CachedResult.set([c.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getCardItemMachineForAngular(c: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(c);
        return __regObsToDomainObj(this.getCardItemMachine(c, __regObsToDomainObj, __regObsToStateVar));
    }

    public getCardItemAsRow(c: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(c);
        if (false){
            return null;
        }
        const val_$: boolean = false;
        return val_$;
    }

    private getCardItemAsRowForAngular__CachedResult: ManyKeysMap<any, boolean> = new ManyKeysMap()
    public getCardItemAsRowForAngular__ChangeDetection(c: MonitoringMachine): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardItemAsRowForAngular__CachedResult.get([c.getGemId()]) === undefined) {
            this.getCardItemAsRowForAngular__CachedResult.set([c.getGemId()], null);
            this.getCardItemAsRowForAngular__update(c);
        }
        return this.getCardItemAsRowForAngular__CachedResult.get([c.getGemId()]);
    }

    public getCardItemAsRowForAngular__update(c: MonitoringMachine): void {
        
        Promise.resolve(this.getCardItemAsRowForAngular(c,
            this.createDomainObserverRegisterFunction('getCardItemAsRowForAngular__update' + this.computeHash([c]), () => this.getCardItemAsRowForAngular__update(c)),
            this.createStateVarObserverRegisterFunction('getCardItemAsRowForAngular__update' + this.computeHash([c]), () => this.getCardItemAsRowForAngular__update(c))
        )).then(__v => this.getCardItemAsRowForAngular__CachedResult.set([c.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getCardItemAsRowForAngular(c: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(c);
        return this.getCardItemAsRow(c, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.inLineOrder((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt3IterableForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getIt3IterableForAngular__ChangeDetection(): Array<MonitoringMachine> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt3Iterable(__regObsToDomainObj, __regObsToStateVar)))));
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
        const val_$: string = "16px";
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
        const val_$: string = "16px";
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

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return __regObsToStateVar(this.isListView(__regObsToDomainObj, __regObsToStateVar), "_listView");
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

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.inLineOrder((await GemListUtil.toArraySync((await this.getMachines()))))));
            for(let index = 0; index < array.length; index++) {
                let m = array[index];
                {
                }
            }
        }
    }

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.inLineOrder((await GemListUtil.toArraySync((await this.getMachines()))))));
            for(let index = 0; index < array.length; index++) {
                let c = array[index];
                {
                }
            }
        }
    }

    async initListView() {
        if (!this._listViewSetExternally){
            this.setListView(false);
        }
        await this.initIt2Iterable();
        await this.initIt3Iterable();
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




