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

    /*private*/ _selectedTopic: string;

    _selectedTopicSetExternally: boolean;

    public constructor() {
        super();
        if (this._machines === undefined) { this._machines = null; }
        this._machinesSetExternally = false;
        if (this._listView === undefined) { this._listView = null; }
        this._listViewSetExternally = false;
        if (this._detailsOpen === undefined) { this._detailsOpen = null; }
        this._detailsOpenSetExternally = false;
        if (this._selectedTopic === undefined) { this._selectedTopic = null; }
        this._selectedTopicSetExternally = false;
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

    public getSelectedTopic(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._selectedTopic;
    }

    private getSelectedTopicForAngular__CachedResult: string = undefined;
    public getSelectedTopicForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSelectedTopicForAngular__CachedResult === undefined) {
            this.getSelectedTopicForAngular__CachedResult = null;
            this.getSelectedTopicForAngular__update();
        }
        return this.getSelectedTopicForAngular__CachedResult;
    }

    public getSelectedTopicForAngular__update(): void {
        
        Promise.resolve(this.getSelectedTopicForAngular(
            this.createDomainObserverRegisterFunction('getSelectedTopicForAngular__update' + this.computeHash([]), () => this.getSelectedTopicForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSelectedTopicForAngular__update' + this.computeHash([]), () => this.getSelectedTopicForAngular__update())
        )).then(__v => this.getSelectedTopicForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSelectedTopicForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSelectedTopic(__regObsToDomainObj, __regObsToStateVar), "_selectedTopic");
    }

    public notifySelectedTopicObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_selectedTopic", "gui.monitoring.MonitoringOverview" + this.uniqueIdentifier);
        this.getSelectedTopicForAngular__update();
    }

    public setSelectedTopic(val: string) {
        this._selectedTopicSetExternally = true;
        this._selectedTopic = val;
        this.notifySelectedTopicObservers();
    }

    setSelectedTopicInternal(val: string) {
        this._selectedTopic = val;
    }

    public getPageHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Monitoring Overview";
        return val_$;
    }

    private getPageHeadingValueForAngular__CachedResult: string = undefined;
    public getPageHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageHeadingValueForAngular__CachedResult === undefined) {
            this.getPageHeadingValueForAngular__CachedResult = null;
            this.getPageHeadingValueForAngular__update();
        }
        return this.getPageHeadingValueForAngular__CachedResult;
    }

    public getPageHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getPageHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getPageHeadingValueForAngular__update' + this.computeHash([]), () => this.getPageHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageHeadingValueForAngular__update' + this.computeHash([]), () => this.getPageHeadingValueForAngular__update())
        )).then(__v => this.getPageHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPageHeadingSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2rem";
        return val_$;
    }

    private getPageHeadingSizeForAngular__CachedResult: string = undefined;
    public getPageHeadingSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageHeadingSizeForAngular__CachedResult === undefined) {
            this.getPageHeadingSizeForAngular__CachedResult = null;
            this.getPageHeadingSizeForAngular__update();
        }
        return this.getPageHeadingSizeForAngular__CachedResult;
    }

    public getPageHeadingSizeForAngular__update(): void {
        
        Promise.resolve(this.getPageHeadingSizeForAngular(
            this.createDomainObserverRegisterFunction('getPageHeadingSizeForAngular__update' + this.computeHash([]), () => this.getPageHeadingSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageHeadingSizeForAngular__update' + this.computeHash([]), () => this.getPageHeadingSizeForAngular__update())
        )).then(__v => this.getPageHeadingSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageHeadingSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageHeadingSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPageHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getPageHeadingWeightForAngular__CachedResult: string = undefined;
    public getPageHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageHeadingWeightForAngular__CachedResult === undefined) {
            this.getPageHeadingWeightForAngular__CachedResult = null;
            this.getPageHeadingWeightForAngular__update();
        }
        return this.getPageHeadingWeightForAngular__CachedResult;
    }

    public getPageHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getPageHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getPageHeadingWeightForAngular__update' + this.computeHash([]), () => this.getPageHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageHeadingWeightForAngular__update' + this.computeHash([]), () => this.getPageHeadingWeightForAngular__update())
        )).then(__v => this.getPageHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPageHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getPageHeadingHeightForAngular__CachedResult: string = undefined;
    public getPageHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageHeadingHeightForAngular__CachedResult === undefined) {
            this.getPageHeadingHeightForAngular__CachedResult = null;
            this.getPageHeadingHeightForAngular__update();
        }
        return this.getPageHeadingHeightForAngular__CachedResult;
    }

    public getPageHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getPageHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getPageHeadingHeightForAngular__update' + this.computeHash([]), () => this.getPageHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageHeadingHeightForAngular__update' + this.computeHash([]), () => this.getPageHeadingHeightForAngular__update())
        )).then(__v => this.getPageHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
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

    public showRows(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getRowsButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Rows";
        return val_$;
    }

    private getRowsButtonLabelForAngular__CachedResult: string = undefined;
    public getRowsButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowsButtonLabelForAngular__CachedResult === undefined) {
            this.getRowsButtonLabelForAngular__CachedResult = null;
            this.getRowsButtonLabelForAngular__update();
        }
        return this.getRowsButtonLabelForAngular__CachedResult;
    }

    public getRowsButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getRowsButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getRowsButtonLabelForAngular__update' + this.computeHash([]), () => this.getRowsButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRowsButtonLabelForAngular__update' + this.computeHash([]), () => this.getRowsButtonLabelForAngular__update())
        )).then(__v => this.getRowsButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRowsButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRowsButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public rowsButtonLeftClick(event_$: void) {
        if (this.showRows() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.showRows());
        }
    }

    public getRowsButtonDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isListView(__regObsToDomainObj, __regObsToStateVar), "_listView");
        return val_$;
    }

    private getRowsButtonDisabledForAngular__CachedResult: boolean = undefined;
    public getRowsButtonDisabledForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowsButtonDisabledForAngular__CachedResult === undefined) {
            this.getRowsButtonDisabledForAngular__CachedResult = null;
            this.getRowsButtonDisabledForAngular__update();
        }
        return this.getRowsButtonDisabledForAngular__CachedResult;
    }

    public getRowsButtonDisabledForAngular__update(): void {
        
        Promise.resolve(this.getRowsButtonDisabledForAngular(
            this.createDomainObserverRegisterFunction('getRowsButtonDisabledForAngular__update' + this.computeHash([]), () => this.getRowsButtonDisabledForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRowsButtonDisabledForAngular__update' + this.computeHash([]), () => this.getRowsButtonDisabledForAngular__update())
        )).then(__v => this.getRowsButtonDisabledForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRowsButtonDisabledForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getRowsButtonDisabled(__regObsToDomainObj, __regObsToStateVar);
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

    public async getRowMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public openFromRow(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getRowNameValue(rowMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(rowMachine);
        if (false || rowMachine == null){
            return null;
        }
        const val_$: string = rowMachine.getDisplayName();
        return val_$;
    }

    private getRowNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowNameValueForAngular__ChangeDetection(rowMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowNameValueForAngular__CachedResult.get([rowMachine.getGemId()]) === undefined) {
            this.getRowNameValueForAngular__CachedResult.set([rowMachine.getGemId()], null);
            this.getRowNameValueForAngular__update(rowMachine);
        }
        return this.getRowNameValueForAngular__CachedResult.get([rowMachine.getGemId()]);
    }

    public getRowNameValueForAngular__update(rowMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getRowNameValueForAngular(rowMachine,
            this.createDomainObserverRegisterFunction('getRowNameValueForAngular__update' + this.computeHash([rowMachine]), () => this.getRowNameValueForAngular__update(rowMachine)),
            this.createStateVarObserverRegisterFunction('getRowNameValueForAngular__update' + this.computeHash([rowMachine]), () => this.getRowNameValueForAngular__update(rowMachine))
        )).then(__v => this.getRowNameValueForAngular__CachedResult.set([rowMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowNameValueForAngular(rowMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(rowMachine);
        return this.getRowNameValue(rowMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowNameWeight(rowMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(rowMachine);
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getRowNameWeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowNameWeightForAngular__ChangeDetection(rowMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowNameWeightForAngular__CachedResult.get([rowMachine.getGemId()]) === undefined) {
            this.getRowNameWeightForAngular__CachedResult.set([rowMachine.getGemId()], null);
            this.getRowNameWeightForAngular__update(rowMachine);
        }
        return this.getRowNameWeightForAngular__CachedResult.get([rowMachine.getGemId()]);
    }

    public getRowNameWeightForAngular__update(rowMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getRowNameWeightForAngular(rowMachine,
            this.createDomainObserverRegisterFunction('getRowNameWeightForAngular__update' + this.computeHash([rowMachine]), () => this.getRowNameWeightForAngular__update(rowMachine)),
            this.createStateVarObserverRegisterFunction('getRowNameWeightForAngular__update' + this.computeHash([rowMachine]), () => this.getRowNameWeightForAngular__update(rowMachine))
        )).then(__v => this.getRowNameWeightForAngular__CachedResult.set([rowMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowNameWeightForAngular(rowMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(rowMachine);
        return this.getRowNameWeight(rowMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowNameWidth(rowMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(rowMachine);
        if (false){
            return null;
        }
        const val_$: string = "32ch";
        return val_$;
    }

    private getRowNameWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowNameWidthForAngular__ChangeDetection(rowMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowNameWidthForAngular__CachedResult.get([rowMachine.getGemId()]) === undefined) {
            this.getRowNameWidthForAngular__CachedResult.set([rowMachine.getGemId()], null);
            this.getRowNameWidthForAngular__update(rowMachine);
        }
        return this.getRowNameWidthForAngular__CachedResult.get([rowMachine.getGemId()]);
    }

    public getRowNameWidthForAngular__update(rowMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getRowNameWidthForAngular(rowMachine,
            this.createDomainObserverRegisterFunction('getRowNameWidthForAngular__update' + this.computeHash([rowMachine]), () => this.getRowNameWidthForAngular__update(rowMachine)),
            this.createStateVarObserverRegisterFunction('getRowNameWidthForAngular__update' + this.computeHash([rowMachine]), () => this.getRowNameWidthForAngular__update(rowMachine))
        )).then(__v => this.getRowNameWidthForAngular__CachedResult.set([rowMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowNameWidthForAngular(rowMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(rowMachine);
        return this.getRowNameWidth(rowMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowNameHeight(rowMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(rowMachine);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRowNameHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowNameHeightForAngular__ChangeDetection(rowMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowNameHeightForAngular__CachedResult.get([rowMachine.getGemId()]) === undefined) {
            this.getRowNameHeightForAngular__CachedResult.set([rowMachine.getGemId()], null);
            this.getRowNameHeightForAngular__update(rowMachine);
        }
        return this.getRowNameHeightForAngular__CachedResult.get([rowMachine.getGemId()]);
    }

    public getRowNameHeightForAngular__update(rowMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getRowNameHeightForAngular(rowMachine,
            this.createDomainObserverRegisterFunction('getRowNameHeightForAngular__update' + this.computeHash([rowMachine]), () => this.getRowNameHeightForAngular__update(rowMachine)),
            this.createStateVarObserverRegisterFunction('getRowNameHeightForAngular__update' + this.computeHash([rowMachine]), () => this.getRowNameHeightForAngular__update(rowMachine))
        )).then(__v => this.getRowNameHeightForAngular__CachedResult.set([rowMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowNameHeightForAngular(rowMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(rowMachine);
        return this.getRowNameHeight(rowMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowStateMachine(rowMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(rowMachine);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = rowMachine;
        return val_$;
    }

    private getRowStateMachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getRowStateMachineForAngular__ChangeDetection(rowMachine: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowStateMachineForAngular__CachedResult.get([rowMachine.getGemId()]) === undefined) {
            this.getRowStateMachineForAngular__CachedResult.set([rowMachine.getGemId()], null);
            this.getRowStateMachineForAngular__update(rowMachine);
        }
        return this.getRowStateMachineForAngular__CachedResult.get([rowMachine.getGemId()]);
    }

    public getRowStateMachineForAngular__update(rowMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getRowStateMachineForAngular(rowMachine,
            this.createDomainObserverRegisterFunction('getRowStateMachineForAngular__update' + this.computeHash([rowMachine]), () => this.getRowStateMachineForAngular__update(rowMachine)),
            this.createStateVarObserverRegisterFunction('getRowStateMachineForAngular__update' + this.computeHash([rowMachine]), () => this.getRowStateMachineForAngular__update(rowMachine))
        )).then(__v => this.getRowStateMachineForAngular__CachedResult.set([rowMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowStateMachineForAngular(rowMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(rowMachine);
        return __regObsToDomainObj(this.getRowStateMachine(rowMachine, __regObsToDomainObj, __regObsToStateVar));
    }

    public getRowEntryWidth(rowMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(rowMachine);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getRowEntryWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowEntryWidthForAngular__ChangeDetection(rowMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowEntryWidthForAngular__CachedResult.get([rowMachine.getGemId()]) === undefined) {
            this.getRowEntryWidthForAngular__CachedResult.set([rowMachine.getGemId()], null);
            this.getRowEntryWidthForAngular__update(rowMachine);
        }
        return this.getRowEntryWidthForAngular__CachedResult.get([rowMachine.getGemId()]);
    }

    public getRowEntryWidthForAngular__update(rowMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getRowEntryWidthForAngular(rowMachine,
            this.createDomainObserverRegisterFunction('getRowEntryWidthForAngular__update' + this.computeHash([rowMachine]), () => this.getRowEntryWidthForAngular__update(rowMachine)),
            this.createStateVarObserverRegisterFunction('getRowEntryWidthForAngular__update' + this.computeHash([rowMachine]), () => this.getRowEntryWidthForAngular__update(rowMachine))
        )).then(__v => this.getRowEntryWidthForAngular__CachedResult.set([rowMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowEntryWidthForAngular(rowMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(rowMachine);
        return this.getRowEntryWidth(rowMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowEntryMargin(rowMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(rowMachine);
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getRowEntryMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowEntryMarginForAngular__ChangeDetection(rowMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowEntryMarginForAngular__CachedResult.get([rowMachine.getGemId()]) === undefined) {
            this.getRowEntryMarginForAngular__CachedResult.set([rowMachine.getGemId()], null);
            this.getRowEntryMarginForAngular__update(rowMachine);
        }
        return this.getRowEntryMarginForAngular__CachedResult.get([rowMachine.getGemId()]);
    }

    public getRowEntryMarginForAngular__update(rowMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getRowEntryMarginForAngular(rowMachine,
            this.createDomainObserverRegisterFunction('getRowEntryMarginForAngular__update' + this.computeHash([rowMachine]), () => this.getRowEntryMarginForAngular__update(rowMachine)),
            this.createStateVarObserverRegisterFunction('getRowEntryMarginForAngular__update' + this.computeHash([rowMachine]), () => this.getRowEntryMarginForAngular__update(rowMachine))
        )).then(__v => this.getRowEntryMarginForAngular__CachedResult.set([rowMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowEntryMarginForAngular(rowMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(rowMachine);
        return this.getRowEntryMargin(rowMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public rowEntryLeftClick(event_$: void, rowMachine: MonitoringMachine) {
        if (this.openFromRow(rowMachine) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openFromRow(rowMachine));
        }
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getRowMachines(__regObsToDomainObj, __regObsToStateVar)));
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

    public getRowListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "6px";
        return val_$;
    }

    private getRowListRowGapForAngular__CachedResult: string = undefined;
    public getRowListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowListRowGapForAngular__CachedResult === undefined) {
            this.getRowListRowGapForAngular__CachedResult = null;
            this.getRowListRowGapForAngular__update();
        }
        return this.getRowListRowGapForAngular__CachedResult;
    }

    public getRowListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getRowListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getRowListRowGapForAngular__update' + this.computeHash([]), () => this.getRowListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRowListRowGapForAngular__update' + this.computeHash([]), () => this.getRowListRowGapForAngular__update())
        )).then(__v => this.getRowListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRowListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRowListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRowListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRowListHeightForAngular__CachedResult: string = undefined;
    public getRowListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowListHeightForAngular__CachedResult === undefined) {
            this.getRowListHeightForAngular__CachedResult = null;
            this.getRowListHeightForAngular__update();
        }
        return this.getRowListHeightForAngular__CachedResult;
    }

    public getRowListHeightForAngular__update(): void {
        
        Promise.resolve(this.getRowListHeightForAngular(
            this.createDomainObserverRegisterFunction('getRowListHeightForAngular__update' + this.computeHash([]), () => this.getRowListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRowListHeightForAngular__update' + this.computeHash([]), () => this.getRowListHeightForAngular__update())
        )).then(__v => this.getRowListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRowListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRowListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getCardMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public openFromCard(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getCardNameValue(cardMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(cardMachine);
        if (false || cardMachine == null){
            return null;
        }
        const val_$: string = cardMachine.getDisplayName();
        return val_$;
    }

    private getCardNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCardNameValueForAngular__ChangeDetection(cardMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardNameValueForAngular__CachedResult.get([cardMachine.getGemId()]) === undefined) {
            this.getCardNameValueForAngular__CachedResult.set([cardMachine.getGemId()], null);
            this.getCardNameValueForAngular__update(cardMachine);
        }
        return this.getCardNameValueForAngular__CachedResult.get([cardMachine.getGemId()]);
    }

    public getCardNameValueForAngular__update(cardMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getCardNameValueForAngular(cardMachine,
            this.createDomainObserverRegisterFunction('getCardNameValueForAngular__update' + this.computeHash([cardMachine]), () => this.getCardNameValueForAngular__update(cardMachine)),
            this.createStateVarObserverRegisterFunction('getCardNameValueForAngular__update' + this.computeHash([cardMachine]), () => this.getCardNameValueForAngular__update(cardMachine))
        )).then(__v => this.getCardNameValueForAngular__CachedResult.set([cardMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getCardNameValueForAngular(cardMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(cardMachine);
        return this.getCardNameValue(cardMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getCardNameWeight(cardMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(cardMachine);
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getCardNameWeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCardNameWeightForAngular__ChangeDetection(cardMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardNameWeightForAngular__CachedResult.get([cardMachine.getGemId()]) === undefined) {
            this.getCardNameWeightForAngular__CachedResult.set([cardMachine.getGemId()], null);
            this.getCardNameWeightForAngular__update(cardMachine);
        }
        return this.getCardNameWeightForAngular__CachedResult.get([cardMachine.getGemId()]);
    }

    public getCardNameWeightForAngular__update(cardMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getCardNameWeightForAngular(cardMachine,
            this.createDomainObserverRegisterFunction('getCardNameWeightForAngular__update' + this.computeHash([cardMachine]), () => this.getCardNameWeightForAngular__update(cardMachine)),
            this.createStateVarObserverRegisterFunction('getCardNameWeightForAngular__update' + this.computeHash([cardMachine]), () => this.getCardNameWeightForAngular__update(cardMachine))
        )).then(__v => this.getCardNameWeightForAngular__CachedResult.set([cardMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getCardNameWeightForAngular(cardMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(cardMachine);
        return this.getCardNameWeight(cardMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getCardNameHeight(cardMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(cardMachine);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getCardNameHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCardNameHeightForAngular__ChangeDetection(cardMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardNameHeightForAngular__CachedResult.get([cardMachine.getGemId()]) === undefined) {
            this.getCardNameHeightForAngular__CachedResult.set([cardMachine.getGemId()], null);
            this.getCardNameHeightForAngular__update(cardMachine);
        }
        return this.getCardNameHeightForAngular__CachedResult.get([cardMachine.getGemId()]);
    }

    public getCardNameHeightForAngular__update(cardMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getCardNameHeightForAngular(cardMachine,
            this.createDomainObserverRegisterFunction('getCardNameHeightForAngular__update' + this.computeHash([cardMachine]), () => this.getCardNameHeightForAngular__update(cardMachine)),
            this.createStateVarObserverRegisterFunction('getCardNameHeightForAngular__update' + this.computeHash([cardMachine]), () => this.getCardNameHeightForAngular__update(cardMachine))
        )).then(__v => this.getCardNameHeightForAngular__CachedResult.set([cardMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getCardNameHeightForAngular(cardMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(cardMachine);
        return this.getCardNameHeight(cardMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getCardStateMachine(cardMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(cardMachine);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = cardMachine;
        return val_$;
    }

    private getCardStateMachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getCardStateMachineForAngular__ChangeDetection(cardMachine: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardStateMachineForAngular__CachedResult.get([cardMachine.getGemId()]) === undefined) {
            this.getCardStateMachineForAngular__CachedResult.set([cardMachine.getGemId()], null);
            this.getCardStateMachineForAngular__update(cardMachine);
        }
        return this.getCardStateMachineForAngular__CachedResult.get([cardMachine.getGemId()]);
    }

    public getCardStateMachineForAngular__update(cardMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getCardStateMachineForAngular(cardMachine,
            this.createDomainObserverRegisterFunction('getCardStateMachineForAngular__update' + this.computeHash([cardMachine]), () => this.getCardStateMachineForAngular__update(cardMachine)),
            this.createStateVarObserverRegisterFunction('getCardStateMachineForAngular__update' + this.computeHash([cardMachine]), () => this.getCardStateMachineForAngular__update(cardMachine))
        )).then(__v => this.getCardStateMachineForAngular__CachedResult.set([cardMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getCardStateMachineForAngular(cardMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(cardMachine);
        return __regObsToDomainObj(this.getCardStateMachine(cardMachine, __regObsToDomainObj, __regObsToStateVar));
    }

    public getCardEntryWidth(cardMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(cardMachine);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getCardEntryWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCardEntryWidthForAngular__ChangeDetection(cardMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardEntryWidthForAngular__CachedResult.get([cardMachine.getGemId()]) === undefined) {
            this.getCardEntryWidthForAngular__CachedResult.set([cardMachine.getGemId()], null);
            this.getCardEntryWidthForAngular__update(cardMachine);
        }
        return this.getCardEntryWidthForAngular__CachedResult.get([cardMachine.getGemId()]);
    }

    public getCardEntryWidthForAngular__update(cardMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getCardEntryWidthForAngular(cardMachine,
            this.createDomainObserverRegisterFunction('getCardEntryWidthForAngular__update' + this.computeHash([cardMachine]), () => this.getCardEntryWidthForAngular__update(cardMachine)),
            this.createStateVarObserverRegisterFunction('getCardEntryWidthForAngular__update' + this.computeHash([cardMachine]), () => this.getCardEntryWidthForAngular__update(cardMachine))
        )).then(__v => this.getCardEntryWidthForAngular__CachedResult.set([cardMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getCardEntryWidthForAngular(cardMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(cardMachine);
        return this.getCardEntryWidth(cardMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getCardEntryHeight(cardMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(cardMachine);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getCardEntryHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCardEntryHeightForAngular__ChangeDetection(cardMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardEntryHeightForAngular__CachedResult.get([cardMachine.getGemId()]) === undefined) {
            this.getCardEntryHeightForAngular__CachedResult.set([cardMachine.getGemId()], null);
            this.getCardEntryHeightForAngular__update(cardMachine);
        }
        return this.getCardEntryHeightForAngular__CachedResult.get([cardMachine.getGemId()]);
    }

    public getCardEntryHeightForAngular__update(cardMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getCardEntryHeightForAngular(cardMachine,
            this.createDomainObserverRegisterFunction('getCardEntryHeightForAngular__update' + this.computeHash([cardMachine]), () => this.getCardEntryHeightForAngular__update(cardMachine)),
            this.createStateVarObserverRegisterFunction('getCardEntryHeightForAngular__update' + this.computeHash([cardMachine]), () => this.getCardEntryHeightForAngular__update(cardMachine))
        )).then(__v => this.getCardEntryHeightForAngular__CachedResult.set([cardMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getCardEntryHeightForAngular(cardMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(cardMachine);
        return this.getCardEntryHeight(cardMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getCardEntryMargin(cardMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(cardMachine);
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getCardEntryMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCardEntryMarginForAngular__ChangeDetection(cardMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardEntryMarginForAngular__CachedResult.get([cardMachine.getGemId()]) === undefined) {
            this.getCardEntryMarginForAngular__CachedResult.set([cardMachine.getGemId()], null);
            this.getCardEntryMarginForAngular__update(cardMachine);
        }
        return this.getCardEntryMarginForAngular__CachedResult.get([cardMachine.getGemId()]);
    }

    public getCardEntryMarginForAngular__update(cardMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getCardEntryMarginForAngular(cardMachine,
            this.createDomainObserverRegisterFunction('getCardEntryMarginForAngular__update' + this.computeHash([cardMachine]), () => this.getCardEntryMarginForAngular__update(cardMachine)),
            this.createStateVarObserverRegisterFunction('getCardEntryMarginForAngular__update' + this.computeHash([cardMachine]), () => this.getCardEntryMarginForAngular__update(cardMachine))
        )).then(__v => this.getCardEntryMarginForAngular__CachedResult.set([cardMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getCardEntryMarginForAngular(cardMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(cardMachine);
        return this.getCardEntryMargin(cardMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public cardEntryLeftClick(event_$: void, cardMachine: MonitoringMachine) {
        if (this.openFromCard(cardMachine) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openFromCard(cardMachine));
        }
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getCardMachines(__regObsToDomainObj, __regObsToStateVar)));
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

    public getCardGridColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getCardGridColGapForAngular__CachedResult: string = undefined;
    public getCardGridColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardGridColGapForAngular__CachedResult === undefined) {
            this.getCardGridColGapForAngular__CachedResult = null;
            this.getCardGridColGapForAngular__update();
        }
        return this.getCardGridColGapForAngular__CachedResult;
    }

    public getCardGridColGapForAngular__update(): void {
        
        Promise.resolve(this.getCardGridColGapForAngular(
            this.createDomainObserverRegisterFunction('getCardGridColGapForAngular__update' + this.computeHash([]), () => this.getCardGridColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCardGridColGapForAngular__update' + this.computeHash([]), () => this.getCardGridColGapForAngular__update())
        )).then(__v => this.getCardGridColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCardGridColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardGridColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCardGridRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getCardGridRowGapForAngular__CachedResult: string = undefined;
    public getCardGridRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardGridRowGapForAngular__CachedResult === undefined) {
            this.getCardGridRowGapForAngular__CachedResult = null;
            this.getCardGridRowGapForAngular__update();
        }
        return this.getCardGridRowGapForAngular__CachedResult;
    }

    public getCardGridRowGapForAngular__update(): void {
        
        Promise.resolve(this.getCardGridRowGapForAngular(
            this.createDomainObserverRegisterFunction('getCardGridRowGapForAngular__update' + this.computeHash([]), () => this.getCardGridRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCardGridRowGapForAngular__update' + this.computeHash([]), () => this.getCardGridRowGapForAngular__update())
        )).then(__v => this.getCardGridRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCardGridRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardGridRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCardGridWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getCardGridWrapForAngular__CachedResult: string = undefined;
    public getCardGridWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardGridWrapForAngular__CachedResult === undefined) {
            this.getCardGridWrapForAngular__CachedResult = null;
            this.getCardGridWrapForAngular__update();
        }
        return this.getCardGridWrapForAngular__CachedResult;
    }

    public getCardGridWrapForAngular__update(): void {
        
        Promise.resolve(this.getCardGridWrapForAngular(
            this.createDomainObserverRegisterFunction('getCardGridWrapForAngular__update' + this.computeHash([]), () => this.getCardGridWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCardGridWrapForAngular__update' + this.computeHash([]), () => this.getCardGridWrapForAngular__update())
        )).then(__v => this.getCardGridWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCardGridWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardGridWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCardGridHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getCardGridHeightForAngular__CachedResult: string = undefined;
    public getCardGridHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCardGridHeightForAngular__CachedResult === undefined) {
            this.getCardGridHeightForAngular__CachedResult = null;
            this.getCardGridHeightForAngular__update();
        }
        return this.getCardGridHeightForAngular__CachedResult;
    }

    public getCardGridHeightForAngular__update(): void {
        
        Promise.resolve(this.getCardGridHeightForAngular(
            this.createDomainObserverRegisterFunction('getCardGridHeightForAngular__update' + this.computeHash([]), () => this.getCardGridHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCardGridHeightForAngular__update' + this.computeHash([]), () => this.getCardGridHeightForAngular__update())
        )).then(__v => this.getCardGridHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCardGridHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCardGridHeight(__regObsToDomainObj, __regObsToStateVar);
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

    public getEntriesHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEntriesHeightForAngular__CachedResult: string = undefined;
    public getEntriesHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEntriesHeightForAngular__CachedResult === undefined) {
            this.getEntriesHeightForAngular__CachedResult = null;
            this.getEntriesHeightForAngular__update();
        }
        return this.getEntriesHeightForAngular__CachedResult;
    }

    public getEntriesHeightForAngular__update(): void {
        
        Promise.resolve(this.getEntriesHeightForAngular(
            this.createDomainObserverRegisterFunction('getEntriesHeightForAngular__update' + this.computeHash([]), () => this.getEntriesHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEntriesHeightForAngular__update' + this.computeHash([]), () => this.getEntriesHeightForAngular__update())
        )).then(__v => this.getEntriesHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEntriesHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEntriesHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSelection(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public getShownDetailsMachine(selectedMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(selectedMachine);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = selectedMachine;
        return val_$;
    }

    private getShownDetailsMachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getShownDetailsMachineForAngular__ChangeDetection(selectedMachine: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShownDetailsMachineForAngular__CachedResult.get([selectedMachine.getGemId()]) === undefined) {
            this.getShownDetailsMachineForAngular__CachedResult.set([selectedMachine.getGemId()], null);
            this.getShownDetailsMachineForAngular__update(selectedMachine);
        }
        return this.getShownDetailsMachineForAngular__CachedResult.get([selectedMachine.getGemId()]);
    }

    public getShownDetailsMachineForAngular__update(selectedMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getShownDetailsMachineForAngular(selectedMachine,
            this.createDomainObserverRegisterFunction('getShownDetailsMachineForAngular__update' + this.computeHash([selectedMachine]), () => this.getShownDetailsMachineForAngular__update(selectedMachine)),
            this.createStateVarObserverRegisterFunction('getShownDetailsMachineForAngular__update' + this.computeHash([selectedMachine]), () => this.getShownDetailsMachineForAngular__update(selectedMachine))
        )).then(__v => this.getShownDetailsMachineForAngular__CachedResult.set([selectedMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getShownDetailsMachineForAngular(selectedMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(selectedMachine);
        return __regObsToDomainObj(this.getShownDetailsMachine(selectedMachine, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt4Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSelection(__regObsToDomainObj, __regObsToStateVar)));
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

    public getSelectedDetailsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSelectedDetailsHeightForAngular__CachedResult: string = undefined;
    public getSelectedDetailsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSelectedDetailsHeightForAngular__CachedResult === undefined) {
            this.getSelectedDetailsHeightForAngular__CachedResult = null;
            this.getSelectedDetailsHeightForAngular__update();
        }
        return this.getSelectedDetailsHeightForAngular__CachedResult;
    }

    public getSelectedDetailsHeightForAngular__update(): void {
        
        Promise.resolve(this.getSelectedDetailsHeightForAngular(
            this.createDomainObserverRegisterFunction('getSelectedDetailsHeightForAngular__update' + this.computeHash([]), () => this.getSelectedDetailsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSelectedDetailsHeightForAngular__update' + this.computeHash([]), () => this.getSelectedDetailsHeightForAngular__update())
        )).then(__v => this.getSelectedDetailsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSelectedDetailsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSelectedDetailsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public closeDetails(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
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
        if (this.closeDetails() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.closeDetails());
        }
    }

    public getDetailsPanelRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getDetailsPanelRowGapForAngular__CachedResult: string = undefined;
    public getDetailsPanelRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsPanelRowGapForAngular__CachedResult === undefined) {
            this.getDetailsPanelRowGapForAngular__CachedResult = null;
            this.getDetailsPanelRowGapForAngular__update();
        }
        return this.getDetailsPanelRowGapForAngular__CachedResult;
    }

    public getDetailsPanelRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDetailsPanelRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDetailsPanelRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsPanelRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsPanelRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsPanelRowGapForAngular__update())
        )).then(__v => this.getDetailsPanelRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsPanelRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsPanelRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsPanelHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDetailsPanelHeightForAngular__CachedResult: string = undefined;
    public getDetailsPanelHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsPanelHeightForAngular__CachedResult === undefined) {
            this.getDetailsPanelHeightForAngular__CachedResult = null;
            this.getDetailsPanelHeightForAngular__update();
        }
        return this.getDetailsPanelHeightForAngular__CachedResult;
    }

    public getDetailsPanelHeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailsPanelHeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailsPanelHeightForAngular__update' + this.computeHash([]), () => this.getDetailsPanelHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsPanelHeightForAngular__update' + this.computeHash([]), () => this.getDetailsPanelHeightForAngular__update())
        )).then(__v => this.getDetailsPanelHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsPanelHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsPanelHeight(__regObsToDomainObj, __regObsToStateVar);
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

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getRowMachines()));
            for(let index = 0; index < array.length; index++) {
                let rowMachine = array[index];
                {
                }
            }
        }
    }

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getCardMachines()));
            for(let index = 0; index < array.length; index++) {
                let cardMachine = array[index];
                {
                }
            }
        }
    }

    async initIt4Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSelection()));
            for(let index = 0; index < array.length; index++) {
                let selectedMachine = array[index];
                {
                }
            }
        }
    }

    async initSelectedTopic() {
        if (!this._selectedTopicSetExternally){
        }
        await this.initIt2Iterable();
        await this.initIt3Iterable();
        await this.initIt4Iterable();
    }

    async initDetailsOpen() {
        if (!this._detailsOpenSetExternally){
        }
        await this.initSelectedTopic();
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




