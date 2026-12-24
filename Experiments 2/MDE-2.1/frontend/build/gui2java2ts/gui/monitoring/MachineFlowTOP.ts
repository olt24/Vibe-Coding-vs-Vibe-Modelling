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
export abstract class MachineFlowTOP extends EmptyDtpsObserver {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = MachineFlowTOP.nextId++;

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
            let hash: number = MachineFlowTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.monitoring.MachineFlow" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.monitoring.MachineFlow" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _machines: Array<MonitoringMachine>;

    _machinesSetExternally: boolean;

    /*private*/ _detailsOpen: boolean;

    _detailsOpenSetExternally: boolean;

    /*private*/ _selectedTopic: string;

    _selectedTopicSetExternally: boolean;

    flowGridX_0: Array<string>;

    flowGridY_1: Array<string>;

    sortingCellA_2: Array<number>;

    sortingToGripper1CellA_3: Array<number>;

    gripper1CellA_4: Array<number>;

    gripper1ToBeltCellA_5: Array<number>;

    beltCellA_6: Array<number>;

    beltToGripper2CellA_7: Array<number>;

    gripper2CellA_8: Array<number>;

    gripper2ToHighBayCellA_9: Array<number>;

    highBayCellA_10: Array<number>;

    ovenLinksCellA_11: Array<number>;

    ovenCellA_12: Array<number>;

    public constructor() {
        super();
        if (this._machines === undefined) { this._machines = null; }
        this._machinesSetExternally = false;
        if (this._detailsOpen === undefined) { this._detailsOpen = null; }
        this._detailsOpenSetExternally = false;
        if (this._selectedTopic === undefined) { this._selectedTopic = null; }
        this._selectedTopicSetExternally = false;
        if (this.flowGridX_0 === undefined) { this.flowGridX_0 = null; }
        if (this.flowGridY_1 === undefined) { this.flowGridY_1 = null; }
        if (this.sortingCellA_2 === undefined) { this.sortingCellA_2 = null; }
        if (this.sortingToGripper1CellA_3 === undefined) { this.sortingToGripper1CellA_3 = null; }
        if (this.gripper1CellA_4 === undefined) { this.gripper1CellA_4 = null; }
        if (this.gripper1ToBeltCellA_5 === undefined) { this.gripper1ToBeltCellA_5 = null; }
        if (this.beltCellA_6 === undefined) { this.beltCellA_6 = null; }
        if (this.beltToGripper2CellA_7 === undefined) { this.beltToGripper2CellA_7 = null; }
        if (this.gripper2CellA_8 === undefined) { this.gripper2CellA_8 = null; }
        if (this.gripper2ToHighBayCellA_9 === undefined) { this.gripper2ToHighBayCellA_9 = null; }
        if (this.highBayCellA_10 === undefined) { this.highBayCellA_10 = null; }
        if (this.ovenLinksCellA_11 === undefined) { this.ovenLinksCellA_11 = null; }
        if (this.ovenCellA_12 === undefined) { this.ovenCellA_12 = null; }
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
        
        ComponentObserverManager.callStateVariableObserver("_machines", "gui.monitoring.MachineFlow" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_detailsOpen", "gui.monitoring.MachineFlow" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_selectedTopic", "gui.monitoring.MachineFlow" + this.uniqueIdentifier);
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
        const val_$: string = "Machine Flow";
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

    public getFlowGridX_0(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return this.flowGridX_0;
    }

    private getFlowGridX_0ForAngular__CachedResult: Array<string> = undefined;
    public getFlowGridX_0ForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowGridX_0ForAngular__CachedResult === undefined) {
            this.getFlowGridX_0ForAngular__CachedResult = null;
            this.getFlowGridX_0ForAngular__update();
        }
        return this.getFlowGridX_0ForAngular__CachedResult;
    }

    public getFlowGridX_0ForAngular__update(): void {
        
        Promise.resolve(this.getFlowGridX_0ForAngular(
            this.createDomainObserverRegisterFunction('getFlowGridX_0ForAngular__update' + this.computeHash([]), () => this.getFlowGridX_0ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFlowGridX_0ForAngular__update' + this.computeHash([]), () => this.getFlowGridX_0ForAngular__update())
        )).then(__v => this.getFlowGridX_0ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getFlowGridX_0ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getFlowGridX_0(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getFlowGridY_1(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return this.flowGridY_1;
    }

    private getFlowGridY_1ForAngular__CachedResult: Array<string> = undefined;
    public getFlowGridY_1ForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowGridY_1ForAngular__CachedResult === undefined) {
            this.getFlowGridY_1ForAngular__CachedResult = null;
            this.getFlowGridY_1ForAngular__update();
        }
        return this.getFlowGridY_1ForAngular__CachedResult;
    }

    public getFlowGridY_1ForAngular__update(): void {
        
        Promise.resolve(this.getFlowGridY_1ForAngular(
            this.createDomainObserverRegisterFunction('getFlowGridY_1ForAngular__update' + this.computeHash([]), () => this.getFlowGridY_1ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFlowGridY_1ForAngular__update' + this.computeHash([]), () => this.getFlowGridY_1ForAngular__update())
        )).then(__v => this.getFlowGridY_1ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getFlowGridY_1ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getFlowGridY_1(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSortingCellA_2(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.sortingCellA_2;
    }

    private getSortingCellA_2ForAngular__CachedResult: Array<number> = undefined;
    public getSortingCellA_2ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingCellA_2ForAngular__CachedResult === undefined) {
            this.getSortingCellA_2ForAngular__CachedResult = null;
            this.getSortingCellA_2ForAngular__update();
        }
        return this.getSortingCellA_2ForAngular__CachedResult;
    }

    public getSortingCellA_2ForAngular__update(): void {
        
        Promise.resolve(this.getSortingCellA_2ForAngular(
            this.createDomainObserverRegisterFunction('getSortingCellA_2ForAngular__update' + this.computeHash([]), () => this.getSortingCellA_2ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingCellA_2ForAngular__update' + this.computeHash([]), () => this.getSortingCellA_2ForAngular__update())
        )).then(__v => this.getSortingCellA_2ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSortingCellA_2ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSortingCellA_2(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getSortingLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public openSortingLine(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getSortingNameValue(sorting: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(sorting);
        if (false || sorting == null){
            return null;
        }
        const val_$: string = sorting.getDisplayName();
        return val_$;
    }

    private getSortingNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSortingNameValueForAngular__ChangeDetection(sorting: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingNameValueForAngular__CachedResult.get([sorting.getGemId()]) === undefined) {
            this.getSortingNameValueForAngular__CachedResult.set([sorting.getGemId()], null);
            this.getSortingNameValueForAngular__update(sorting);
        }
        return this.getSortingNameValueForAngular__CachedResult.get([sorting.getGemId()]);
    }

    public getSortingNameValueForAngular__update(sorting: MonitoringMachine): void {
        
        Promise.resolve(this.getSortingNameValueForAngular(sorting,
            this.createDomainObserverRegisterFunction('getSortingNameValueForAngular__update' + this.computeHash([sorting]), () => this.getSortingNameValueForAngular__update(sorting)),
            this.createStateVarObserverRegisterFunction('getSortingNameValueForAngular__update' + this.computeHash([sorting]), () => this.getSortingNameValueForAngular__update(sorting))
        )).then(__v => this.getSortingNameValueForAngular__CachedResult.set([sorting.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSortingNameValueForAngular(sorting: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(sorting);
        return this.getSortingNameValue(sorting, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingNameWeight(sorting: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(sorting);
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getSortingNameWeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSortingNameWeightForAngular__ChangeDetection(sorting: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingNameWeightForAngular__CachedResult.get([sorting.getGemId()]) === undefined) {
            this.getSortingNameWeightForAngular__CachedResult.set([sorting.getGemId()], null);
            this.getSortingNameWeightForAngular__update(sorting);
        }
        return this.getSortingNameWeightForAngular__CachedResult.get([sorting.getGemId()]);
    }

    public getSortingNameWeightForAngular__update(sorting: MonitoringMachine): void {
        
        Promise.resolve(this.getSortingNameWeightForAngular(sorting,
            this.createDomainObserverRegisterFunction('getSortingNameWeightForAngular__update' + this.computeHash([sorting]), () => this.getSortingNameWeightForAngular__update(sorting)),
            this.createStateVarObserverRegisterFunction('getSortingNameWeightForAngular__update' + this.computeHash([sorting]), () => this.getSortingNameWeightForAngular__update(sorting))
        )).then(__v => this.getSortingNameWeightForAngular__CachedResult.set([sorting.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSortingNameWeightForAngular(sorting: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(sorting);
        return this.getSortingNameWeight(sorting, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingNameHeight(sorting: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(sorting);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getSortingNameHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSortingNameHeightForAngular__ChangeDetection(sorting: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingNameHeightForAngular__CachedResult.get([sorting.getGemId()]) === undefined) {
            this.getSortingNameHeightForAngular__CachedResult.set([sorting.getGemId()], null);
            this.getSortingNameHeightForAngular__update(sorting);
        }
        return this.getSortingNameHeightForAngular__CachedResult.get([sorting.getGemId()]);
    }

    public getSortingNameHeightForAngular__update(sorting: MonitoringMachine): void {
        
        Promise.resolve(this.getSortingNameHeightForAngular(sorting,
            this.createDomainObserverRegisterFunction('getSortingNameHeightForAngular__update' + this.computeHash([sorting]), () => this.getSortingNameHeightForAngular__update(sorting)),
            this.createStateVarObserverRegisterFunction('getSortingNameHeightForAngular__update' + this.computeHash([sorting]), () => this.getSortingNameHeightForAngular__update(sorting))
        )).then(__v => this.getSortingNameHeightForAngular__CachedResult.set([sorting.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSortingNameHeightForAngular(sorting: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(sorting);
        return this.getSortingNameHeight(sorting, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingStateMachine(sorting: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(sorting);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = sorting;
        return val_$;
    }

    private getSortingStateMachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getSortingStateMachineForAngular__ChangeDetection(sorting: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingStateMachineForAngular__CachedResult.get([sorting.getGemId()]) === undefined) {
            this.getSortingStateMachineForAngular__CachedResult.set([sorting.getGemId()], null);
            this.getSortingStateMachineForAngular__update(sorting);
        }
        return this.getSortingStateMachineForAngular__CachedResult.get([sorting.getGemId()]);
    }

    public getSortingStateMachineForAngular__update(sorting: MonitoringMachine): void {
        
        Promise.resolve(this.getSortingStateMachineForAngular(sorting,
            this.createDomainObserverRegisterFunction('getSortingStateMachineForAngular__update' + this.computeHash([sorting]), () => this.getSortingStateMachineForAngular__update(sorting)),
            this.createStateVarObserverRegisterFunction('getSortingStateMachineForAngular__update' + this.computeHash([sorting]), () => this.getSortingStateMachineForAngular__update(sorting))
        )).then(__v => this.getSortingStateMachineForAngular__CachedResult.set([sorting.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSortingStateMachineForAngular(sorting: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(sorting);
        return __regObsToDomainObj(this.getSortingStateMachine(sorting, __regObsToDomainObj, __regObsToStateVar));
    }

    public getSortingNodeWidth(sorting: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(sorting);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getSortingNodeWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSortingNodeWidthForAngular__ChangeDetection(sorting: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingNodeWidthForAngular__CachedResult.get([sorting.getGemId()]) === undefined) {
            this.getSortingNodeWidthForAngular__CachedResult.set([sorting.getGemId()], null);
            this.getSortingNodeWidthForAngular__update(sorting);
        }
        return this.getSortingNodeWidthForAngular__CachedResult.get([sorting.getGemId()]);
    }

    public getSortingNodeWidthForAngular__update(sorting: MonitoringMachine): void {
        
        Promise.resolve(this.getSortingNodeWidthForAngular(sorting,
            this.createDomainObserverRegisterFunction('getSortingNodeWidthForAngular__update' + this.computeHash([sorting]), () => this.getSortingNodeWidthForAngular__update(sorting)),
            this.createStateVarObserverRegisterFunction('getSortingNodeWidthForAngular__update' + this.computeHash([sorting]), () => this.getSortingNodeWidthForAngular__update(sorting))
        )).then(__v => this.getSortingNodeWidthForAngular__CachedResult.set([sorting.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSortingNodeWidthForAngular(sorting: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(sorting);
        return this.getSortingNodeWidth(sorting, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingNodeHeight(sorting: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(sorting);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getSortingNodeHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSortingNodeHeightForAngular__ChangeDetection(sorting: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingNodeHeightForAngular__CachedResult.get([sorting.getGemId()]) === undefined) {
            this.getSortingNodeHeightForAngular__CachedResult.set([sorting.getGemId()], null);
            this.getSortingNodeHeightForAngular__update(sorting);
        }
        return this.getSortingNodeHeightForAngular__CachedResult.get([sorting.getGemId()]);
    }

    public getSortingNodeHeightForAngular__update(sorting: MonitoringMachine): void {
        
        Promise.resolve(this.getSortingNodeHeightForAngular(sorting,
            this.createDomainObserverRegisterFunction('getSortingNodeHeightForAngular__update' + this.computeHash([sorting]), () => this.getSortingNodeHeightForAngular__update(sorting)),
            this.createStateVarObserverRegisterFunction('getSortingNodeHeightForAngular__update' + this.computeHash([sorting]), () => this.getSortingNodeHeightForAngular__update(sorting))
        )).then(__v => this.getSortingNodeHeightForAngular__CachedResult.set([sorting.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSortingNodeHeightForAngular(sorting: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(sorting);
        return this.getSortingNodeHeight(sorting, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingNodeMargin(sorting: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(sorting);
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getSortingNodeMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSortingNodeMarginForAngular__ChangeDetection(sorting: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingNodeMarginForAngular__CachedResult.get([sorting.getGemId()]) === undefined) {
            this.getSortingNodeMarginForAngular__CachedResult.set([sorting.getGemId()], null);
            this.getSortingNodeMarginForAngular__update(sorting);
        }
        return this.getSortingNodeMarginForAngular__CachedResult.get([sorting.getGemId()]);
    }

    public getSortingNodeMarginForAngular__update(sorting: MonitoringMachine): void {
        
        Promise.resolve(this.getSortingNodeMarginForAngular(sorting,
            this.createDomainObserverRegisterFunction('getSortingNodeMarginForAngular__update' + this.computeHash([sorting]), () => this.getSortingNodeMarginForAngular__update(sorting)),
            this.createStateVarObserverRegisterFunction('getSortingNodeMarginForAngular__update' + this.computeHash([sorting]), () => this.getSortingNodeMarginForAngular__update(sorting))
        )).then(__v => this.getSortingNodeMarginForAngular__CachedResult.set([sorting.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSortingNodeMarginForAngular(sorting: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(sorting);
        return this.getSortingNodeMargin(sorting, __regObsToDomainObj, __regObsToStateVar);
    }

    public sortingNodeLeftClick(event_$: void, sorting: MonitoringMachine) {
        if (this.openSortingLine(sorting) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openSortingLine(sorting));
        }
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSortingLine(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt1IterableForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getIt1IterableForAngular__ChangeDetection(): Array<MonitoringMachine> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt1Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSortingSlotHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getSortingSlotHeightForAngular__CachedResult: string = undefined;
    public getSortingSlotHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingSlotHeightForAngular__CachedResult === undefined) {
            this.getSortingSlotHeightForAngular__CachedResult = null;
            this.getSortingSlotHeightForAngular__update();
        }
        return this.getSortingSlotHeightForAngular__CachedResult;
    }

    public getSortingSlotHeightForAngular__update(): void {
        
        Promise.resolve(this.getSortingSlotHeightForAngular(
            this.createDomainObserverRegisterFunction('getSortingSlotHeightForAngular__update' + this.computeHash([]), () => this.getSortingSlotHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingSlotHeightForAngular__update' + this.computeHash([]), () => this.getSortingSlotHeightForAngular__update())
        )).then(__v => this.getSortingSlotHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingSlotHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingSlotHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSortingCellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getSortingCellA_2(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getSortingCellAForAngular__CachedResult: Array<number> = undefined;
    public getSortingCellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingCellAForAngular__CachedResult === undefined) {
            this.getSortingCellAForAngular__CachedResult = null;
            this.getSortingCellAForAngular__update();
        }
        return this.getSortingCellAForAngular__CachedResult;
    }

    public getSortingCellAForAngular__update(): void {
        
        Promise.resolve(this.getSortingCellAForAngular(
            this.createDomainObserverRegisterFunction('getSortingCellAForAngular__update' + this.computeHash([]), () => this.getSortingCellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingCellAForAngular__update' + this.computeHash([]), () => this.getSortingCellAForAngular__update())
        )).then(__v => this.getSortingCellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSortingCellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSortingCellA(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSortingToGripper1CellA_3(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.sortingToGripper1CellA_3;
    }

    private getSortingToGripper1CellA_3ForAngular__CachedResult: Array<number> = undefined;
    public getSortingToGripper1CellA_3ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingToGripper1CellA_3ForAngular__CachedResult === undefined) {
            this.getSortingToGripper1CellA_3ForAngular__CachedResult = null;
            this.getSortingToGripper1CellA_3ForAngular__update();
        }
        return this.getSortingToGripper1CellA_3ForAngular__CachedResult;
    }

    public getSortingToGripper1CellA_3ForAngular__update(): void {
        
        Promise.resolve(this.getSortingToGripper1CellA_3ForAngular(
            this.createDomainObserverRegisterFunction('getSortingToGripper1CellA_3ForAngular__update' + this.computeHash([]), () => this.getSortingToGripper1CellA_3ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingToGripper1CellA_3ForAngular__update' + this.computeHash([]), () => this.getSortingToGripper1CellA_3ForAngular__update())
        )).then(__v => this.getSortingToGripper1CellA_3ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSortingToGripper1CellA_3ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSortingToGripper1CellA_3(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSortingToGripper1Name(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_forward";
        return val_$;
    }

    private getSortingToGripper1NameForAngular__CachedResult: string = undefined;
    public getSortingToGripper1NameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingToGripper1NameForAngular__CachedResult === undefined) {
            this.getSortingToGripper1NameForAngular__CachedResult = null;
            this.getSortingToGripper1NameForAngular__update();
        }
        return this.getSortingToGripper1NameForAngular__CachedResult;
    }

    public getSortingToGripper1NameForAngular__update(): void {
        
        Promise.resolve(this.getSortingToGripper1NameForAngular(
            this.createDomainObserverRegisterFunction('getSortingToGripper1NameForAngular__update' + this.computeHash([]), () => this.getSortingToGripper1NameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingToGripper1NameForAngular__update' + this.computeHash([]), () => this.getSortingToGripper1NameForAngular__update())
        )).then(__v => this.getSortingToGripper1NameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingToGripper1NameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingToGripper1Name(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSortingToGripper1CellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getSortingToGripper1CellA_3(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getSortingToGripper1CellAForAngular__CachedResult: Array<number> = undefined;
    public getSortingToGripper1CellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingToGripper1CellAForAngular__CachedResult === undefined) {
            this.getSortingToGripper1CellAForAngular__CachedResult = null;
            this.getSortingToGripper1CellAForAngular__update();
        }
        return this.getSortingToGripper1CellAForAngular__CachedResult;
    }

    public getSortingToGripper1CellAForAngular__update(): void {
        
        Promise.resolve(this.getSortingToGripper1CellAForAngular(
            this.createDomainObserverRegisterFunction('getSortingToGripper1CellAForAngular__update' + this.computeHash([]), () => this.getSortingToGripper1CellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingToGripper1CellAForAngular__update' + this.computeHash([]), () => this.getSortingToGripper1CellAForAngular__update())
        )).then(__v => this.getSortingToGripper1CellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSortingToGripper1CellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSortingToGripper1CellA(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGripper1CellA_4(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gripper1CellA_4;
    }

    private getGripper1CellA_4ForAngular__CachedResult: Array<number> = undefined;
    public getGripper1CellA_4ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1CellA_4ForAngular__CachedResult === undefined) {
            this.getGripper1CellA_4ForAngular__CachedResult = null;
            this.getGripper1CellA_4ForAngular__update();
        }
        return this.getGripper1CellA_4ForAngular__CachedResult;
    }

    public getGripper1CellA_4ForAngular__update(): void {
        
        Promise.resolve(this.getGripper1CellA_4ForAngular(
            this.createDomainObserverRegisterFunction('getGripper1CellA_4ForAngular__update' + this.computeHash([]), () => this.getGripper1CellA_4ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper1CellA_4ForAngular__update' + this.computeHash([]), () => this.getGripper1CellA_4ForAngular__update())
        )).then(__v => this.getGripper1CellA_4ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGripper1CellA_4ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGripper1CellA_4(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getFirstGripper(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public openFirstGripper(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getGripper1NameValue(gripper1: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper1);
        if (false || gripper1 == null){
            return null;
        }
        const val_$: string = gripper1.getDisplayName();
        return val_$;
    }

    private getGripper1NameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGripper1NameValueForAngular__ChangeDetection(gripper1: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1NameValueForAngular__CachedResult.get([gripper1.getGemId()]) === undefined) {
            this.getGripper1NameValueForAngular__CachedResult.set([gripper1.getGemId()], null);
            this.getGripper1NameValueForAngular__update(gripper1);
        }
        return this.getGripper1NameValueForAngular__CachedResult.get([gripper1.getGemId()]);
    }

    public getGripper1NameValueForAngular__update(gripper1: MonitoringMachine): void {
        
        Promise.resolve(this.getGripper1NameValueForAngular(gripper1,
            this.createDomainObserverRegisterFunction('getGripper1NameValueForAngular__update' + this.computeHash([gripper1]), () => this.getGripper1NameValueForAngular__update(gripper1)),
            this.createStateVarObserverRegisterFunction('getGripper1NameValueForAngular__update' + this.computeHash([gripper1]), () => this.getGripper1NameValueForAngular__update(gripper1))
        )).then(__v => this.getGripper1NameValueForAngular__CachedResult.set([gripper1.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGripper1NameValueForAngular(gripper1: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper1);
        return this.getGripper1NameValue(gripper1, __regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper1NameWeight(gripper1: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper1);
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getGripper1NameWeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGripper1NameWeightForAngular__ChangeDetection(gripper1: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1NameWeightForAngular__CachedResult.get([gripper1.getGemId()]) === undefined) {
            this.getGripper1NameWeightForAngular__CachedResult.set([gripper1.getGemId()], null);
            this.getGripper1NameWeightForAngular__update(gripper1);
        }
        return this.getGripper1NameWeightForAngular__CachedResult.get([gripper1.getGemId()]);
    }

    public getGripper1NameWeightForAngular__update(gripper1: MonitoringMachine): void {
        
        Promise.resolve(this.getGripper1NameWeightForAngular(gripper1,
            this.createDomainObserverRegisterFunction('getGripper1NameWeightForAngular__update' + this.computeHash([gripper1]), () => this.getGripper1NameWeightForAngular__update(gripper1)),
            this.createStateVarObserverRegisterFunction('getGripper1NameWeightForAngular__update' + this.computeHash([gripper1]), () => this.getGripper1NameWeightForAngular__update(gripper1))
        )).then(__v => this.getGripper1NameWeightForAngular__CachedResult.set([gripper1.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGripper1NameWeightForAngular(gripper1: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper1);
        return this.getGripper1NameWeight(gripper1, __regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper1NameHeight(gripper1: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper1);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getGripper1NameHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGripper1NameHeightForAngular__ChangeDetection(gripper1: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1NameHeightForAngular__CachedResult.get([gripper1.getGemId()]) === undefined) {
            this.getGripper1NameHeightForAngular__CachedResult.set([gripper1.getGemId()], null);
            this.getGripper1NameHeightForAngular__update(gripper1);
        }
        return this.getGripper1NameHeightForAngular__CachedResult.get([gripper1.getGemId()]);
    }

    public getGripper1NameHeightForAngular__update(gripper1: MonitoringMachine): void {
        
        Promise.resolve(this.getGripper1NameHeightForAngular(gripper1,
            this.createDomainObserverRegisterFunction('getGripper1NameHeightForAngular__update' + this.computeHash([gripper1]), () => this.getGripper1NameHeightForAngular__update(gripper1)),
            this.createStateVarObserverRegisterFunction('getGripper1NameHeightForAngular__update' + this.computeHash([gripper1]), () => this.getGripper1NameHeightForAngular__update(gripper1))
        )).then(__v => this.getGripper1NameHeightForAngular__CachedResult.set([gripper1.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGripper1NameHeightForAngular(gripper1: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper1);
        return this.getGripper1NameHeight(gripper1, __regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper1StateMachine(gripper1: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(gripper1);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = gripper1;
        return val_$;
    }

    private getGripper1StateMachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getGripper1StateMachineForAngular__ChangeDetection(gripper1: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1StateMachineForAngular__CachedResult.get([gripper1.getGemId()]) === undefined) {
            this.getGripper1StateMachineForAngular__CachedResult.set([gripper1.getGemId()], null);
            this.getGripper1StateMachineForAngular__update(gripper1);
        }
        return this.getGripper1StateMachineForAngular__CachedResult.get([gripper1.getGemId()]);
    }

    public getGripper1StateMachineForAngular__update(gripper1: MonitoringMachine): void {
        
        Promise.resolve(this.getGripper1StateMachineForAngular(gripper1,
            this.createDomainObserverRegisterFunction('getGripper1StateMachineForAngular__update' + this.computeHash([gripper1]), () => this.getGripper1StateMachineForAngular__update(gripper1)),
            this.createStateVarObserverRegisterFunction('getGripper1StateMachineForAngular__update' + this.computeHash([gripper1]), () => this.getGripper1StateMachineForAngular__update(gripper1))
        )).then(__v => this.getGripper1StateMachineForAngular__CachedResult.set([gripper1.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGripper1StateMachineForAngular(gripper1: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(gripper1);
        return __regObsToDomainObj(this.getGripper1StateMachine(gripper1, __regObsToDomainObj, __regObsToStateVar));
    }

    public getGripper1NodeWidth(gripper1: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper1);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getGripper1NodeWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGripper1NodeWidthForAngular__ChangeDetection(gripper1: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1NodeWidthForAngular__CachedResult.get([gripper1.getGemId()]) === undefined) {
            this.getGripper1NodeWidthForAngular__CachedResult.set([gripper1.getGemId()], null);
            this.getGripper1NodeWidthForAngular__update(gripper1);
        }
        return this.getGripper1NodeWidthForAngular__CachedResult.get([gripper1.getGemId()]);
    }

    public getGripper1NodeWidthForAngular__update(gripper1: MonitoringMachine): void {
        
        Promise.resolve(this.getGripper1NodeWidthForAngular(gripper1,
            this.createDomainObserverRegisterFunction('getGripper1NodeWidthForAngular__update' + this.computeHash([gripper1]), () => this.getGripper1NodeWidthForAngular__update(gripper1)),
            this.createStateVarObserverRegisterFunction('getGripper1NodeWidthForAngular__update' + this.computeHash([gripper1]), () => this.getGripper1NodeWidthForAngular__update(gripper1))
        )).then(__v => this.getGripper1NodeWidthForAngular__CachedResult.set([gripper1.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGripper1NodeWidthForAngular(gripper1: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper1);
        return this.getGripper1NodeWidth(gripper1, __regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper1NodeHeight(gripper1: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper1);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getGripper1NodeHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGripper1NodeHeightForAngular__ChangeDetection(gripper1: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1NodeHeightForAngular__CachedResult.get([gripper1.getGemId()]) === undefined) {
            this.getGripper1NodeHeightForAngular__CachedResult.set([gripper1.getGemId()], null);
            this.getGripper1NodeHeightForAngular__update(gripper1);
        }
        return this.getGripper1NodeHeightForAngular__CachedResult.get([gripper1.getGemId()]);
    }

    public getGripper1NodeHeightForAngular__update(gripper1: MonitoringMachine): void {
        
        Promise.resolve(this.getGripper1NodeHeightForAngular(gripper1,
            this.createDomainObserverRegisterFunction('getGripper1NodeHeightForAngular__update' + this.computeHash([gripper1]), () => this.getGripper1NodeHeightForAngular__update(gripper1)),
            this.createStateVarObserverRegisterFunction('getGripper1NodeHeightForAngular__update' + this.computeHash([gripper1]), () => this.getGripper1NodeHeightForAngular__update(gripper1))
        )).then(__v => this.getGripper1NodeHeightForAngular__CachedResult.set([gripper1.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGripper1NodeHeightForAngular(gripper1: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper1);
        return this.getGripper1NodeHeight(gripper1, __regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper1NodeMargin(gripper1: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper1);
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getGripper1NodeMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGripper1NodeMarginForAngular__ChangeDetection(gripper1: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1NodeMarginForAngular__CachedResult.get([gripper1.getGemId()]) === undefined) {
            this.getGripper1NodeMarginForAngular__CachedResult.set([gripper1.getGemId()], null);
            this.getGripper1NodeMarginForAngular__update(gripper1);
        }
        return this.getGripper1NodeMarginForAngular__CachedResult.get([gripper1.getGemId()]);
    }

    public getGripper1NodeMarginForAngular__update(gripper1: MonitoringMachine): void {
        
        Promise.resolve(this.getGripper1NodeMarginForAngular(gripper1,
            this.createDomainObserverRegisterFunction('getGripper1NodeMarginForAngular__update' + this.computeHash([gripper1]), () => this.getGripper1NodeMarginForAngular__update(gripper1)),
            this.createStateVarObserverRegisterFunction('getGripper1NodeMarginForAngular__update' + this.computeHash([gripper1]), () => this.getGripper1NodeMarginForAngular__update(gripper1))
        )).then(__v => this.getGripper1NodeMarginForAngular__CachedResult.set([gripper1.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGripper1NodeMarginForAngular(gripper1: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper1);
        return this.getGripper1NodeMargin(gripper1, __regObsToDomainObj, __regObsToStateVar);
    }

    public gripper1NodeLeftClick(event_$: void, gripper1: MonitoringMachine) {
        if (this.openFirstGripper(gripper1) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openFirstGripper(gripper1));
        }
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getFirstGripper(__regObsToDomainObj, __regObsToStateVar)));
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

    public getGripper1SlotHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getGripper1SlotHeightForAngular__CachedResult: string = undefined;
    public getGripper1SlotHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1SlotHeightForAngular__CachedResult === undefined) {
            this.getGripper1SlotHeightForAngular__CachedResult = null;
            this.getGripper1SlotHeightForAngular__update();
        }
        return this.getGripper1SlotHeightForAngular__CachedResult;
    }

    public getGripper1SlotHeightForAngular__update(): void {
        
        Promise.resolve(this.getGripper1SlotHeightForAngular(
            this.createDomainObserverRegisterFunction('getGripper1SlotHeightForAngular__update' + this.computeHash([]), () => this.getGripper1SlotHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper1SlotHeightForAngular__update' + this.computeHash([]), () => this.getGripper1SlotHeightForAngular__update())
        )).then(__v => this.getGripper1SlotHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper1SlotHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripper1SlotHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGripper1CellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGripper1CellA_4(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGripper1CellAForAngular__CachedResult: Array<number> = undefined;
    public getGripper1CellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1CellAForAngular__CachedResult === undefined) {
            this.getGripper1CellAForAngular__CachedResult = null;
            this.getGripper1CellAForAngular__update();
        }
        return this.getGripper1CellAForAngular__CachedResult;
    }

    public getGripper1CellAForAngular__update(): void {
        
        Promise.resolve(this.getGripper1CellAForAngular(
            this.createDomainObserverRegisterFunction('getGripper1CellAForAngular__update' + this.computeHash([]), () => this.getGripper1CellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper1CellAForAngular__update' + this.computeHash([]), () => this.getGripper1CellAForAngular__update())
        )).then(__v => this.getGripper1CellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGripper1CellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGripper1CellA(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGripper1ToBeltCellA_5(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gripper1ToBeltCellA_5;
    }

    private getGripper1ToBeltCellA_5ForAngular__CachedResult: Array<number> = undefined;
    public getGripper1ToBeltCellA_5ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1ToBeltCellA_5ForAngular__CachedResult === undefined) {
            this.getGripper1ToBeltCellA_5ForAngular__CachedResult = null;
            this.getGripper1ToBeltCellA_5ForAngular__update();
        }
        return this.getGripper1ToBeltCellA_5ForAngular__CachedResult;
    }

    public getGripper1ToBeltCellA_5ForAngular__update(): void {
        
        Promise.resolve(this.getGripper1ToBeltCellA_5ForAngular(
            this.createDomainObserverRegisterFunction('getGripper1ToBeltCellA_5ForAngular__update' + this.computeHash([]), () => this.getGripper1ToBeltCellA_5ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper1ToBeltCellA_5ForAngular__update' + this.computeHash([]), () => this.getGripper1ToBeltCellA_5ForAngular__update())
        )).then(__v => this.getGripper1ToBeltCellA_5ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGripper1ToBeltCellA_5ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGripper1ToBeltCellA_5(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGripper1ToBeltName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_forward";
        return val_$;
    }

    private getGripper1ToBeltNameForAngular__CachedResult: string = undefined;
    public getGripper1ToBeltNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1ToBeltNameForAngular__CachedResult === undefined) {
            this.getGripper1ToBeltNameForAngular__CachedResult = null;
            this.getGripper1ToBeltNameForAngular__update();
        }
        return this.getGripper1ToBeltNameForAngular__CachedResult;
    }

    public getGripper1ToBeltNameForAngular__update(): void {
        
        Promise.resolve(this.getGripper1ToBeltNameForAngular(
            this.createDomainObserverRegisterFunction('getGripper1ToBeltNameForAngular__update' + this.computeHash([]), () => this.getGripper1ToBeltNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper1ToBeltNameForAngular__update' + this.computeHash([]), () => this.getGripper1ToBeltNameForAngular__update())
        )).then(__v => this.getGripper1ToBeltNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper1ToBeltNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripper1ToBeltName(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGripper1ToBeltCellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGripper1ToBeltCellA_5(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGripper1ToBeltCellAForAngular__CachedResult: Array<number> = undefined;
    public getGripper1ToBeltCellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1ToBeltCellAForAngular__CachedResult === undefined) {
            this.getGripper1ToBeltCellAForAngular__CachedResult = null;
            this.getGripper1ToBeltCellAForAngular__update();
        }
        return this.getGripper1ToBeltCellAForAngular__CachedResult;
    }

    public getGripper1ToBeltCellAForAngular__update(): void {
        
        Promise.resolve(this.getGripper1ToBeltCellAForAngular(
            this.createDomainObserverRegisterFunction('getGripper1ToBeltCellAForAngular__update' + this.computeHash([]), () => this.getGripper1ToBeltCellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper1ToBeltCellAForAngular__update' + this.computeHash([]), () => this.getGripper1ToBeltCellAForAngular__update())
        )).then(__v => this.getGripper1ToBeltCellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGripper1ToBeltCellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGripper1ToBeltCellA(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getBeltCellA_6(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.beltCellA_6;
    }

    private getBeltCellA_6ForAngular__CachedResult: Array<number> = undefined;
    public getBeltCellA_6ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltCellA_6ForAngular__CachedResult === undefined) {
            this.getBeltCellA_6ForAngular__CachedResult = null;
            this.getBeltCellA_6ForAngular__update();
        }
        return this.getBeltCellA_6ForAngular__CachedResult;
    }

    public getBeltCellA_6ForAngular__update(): void {
        
        Promise.resolve(this.getBeltCellA_6ForAngular(
            this.createDomainObserverRegisterFunction('getBeltCellA_6ForAngular__update' + this.computeHash([]), () => this.getBeltCellA_6ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltCellA_6ForAngular__update' + this.computeHash([]), () => this.getBeltCellA_6ForAngular__update())
        )).then(__v => this.getBeltCellA_6ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getBeltCellA_6ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getBeltCellA_6(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getBelt(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public openBelt(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getBeltNameValue(belt: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(belt);
        if (false || belt == null){
            return null;
        }
        const val_$: string = belt.getDisplayName();
        return val_$;
    }

    private getBeltNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getBeltNameValueForAngular__ChangeDetection(belt: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltNameValueForAngular__CachedResult.get([belt.getGemId()]) === undefined) {
            this.getBeltNameValueForAngular__CachedResult.set([belt.getGemId()], null);
            this.getBeltNameValueForAngular__update(belt);
        }
        return this.getBeltNameValueForAngular__CachedResult.get([belt.getGemId()]);
    }

    public getBeltNameValueForAngular__update(belt: MonitoringMachine): void {
        
        Promise.resolve(this.getBeltNameValueForAngular(belt,
            this.createDomainObserverRegisterFunction('getBeltNameValueForAngular__update' + this.computeHash([belt]), () => this.getBeltNameValueForAngular__update(belt)),
            this.createStateVarObserverRegisterFunction('getBeltNameValueForAngular__update' + this.computeHash([belt]), () => this.getBeltNameValueForAngular__update(belt))
        )).then(__v => this.getBeltNameValueForAngular__CachedResult.set([belt.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getBeltNameValueForAngular(belt: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(belt);
        return this.getBeltNameValue(belt, __regObsToDomainObj, __regObsToStateVar);
    }

    public getBeltNameWeight(belt: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(belt);
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getBeltNameWeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getBeltNameWeightForAngular__ChangeDetection(belt: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltNameWeightForAngular__CachedResult.get([belt.getGemId()]) === undefined) {
            this.getBeltNameWeightForAngular__CachedResult.set([belt.getGemId()], null);
            this.getBeltNameWeightForAngular__update(belt);
        }
        return this.getBeltNameWeightForAngular__CachedResult.get([belt.getGemId()]);
    }

    public getBeltNameWeightForAngular__update(belt: MonitoringMachine): void {
        
        Promise.resolve(this.getBeltNameWeightForAngular(belt,
            this.createDomainObserverRegisterFunction('getBeltNameWeightForAngular__update' + this.computeHash([belt]), () => this.getBeltNameWeightForAngular__update(belt)),
            this.createStateVarObserverRegisterFunction('getBeltNameWeightForAngular__update' + this.computeHash([belt]), () => this.getBeltNameWeightForAngular__update(belt))
        )).then(__v => this.getBeltNameWeightForAngular__CachedResult.set([belt.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getBeltNameWeightForAngular(belt: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(belt);
        return this.getBeltNameWeight(belt, __regObsToDomainObj, __regObsToStateVar);
    }

    public getBeltNameHeight(belt: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(belt);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBeltNameHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getBeltNameHeightForAngular__ChangeDetection(belt: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltNameHeightForAngular__CachedResult.get([belt.getGemId()]) === undefined) {
            this.getBeltNameHeightForAngular__CachedResult.set([belt.getGemId()], null);
            this.getBeltNameHeightForAngular__update(belt);
        }
        return this.getBeltNameHeightForAngular__CachedResult.get([belt.getGemId()]);
    }

    public getBeltNameHeightForAngular__update(belt: MonitoringMachine): void {
        
        Promise.resolve(this.getBeltNameHeightForAngular(belt,
            this.createDomainObserverRegisterFunction('getBeltNameHeightForAngular__update' + this.computeHash([belt]), () => this.getBeltNameHeightForAngular__update(belt)),
            this.createStateVarObserverRegisterFunction('getBeltNameHeightForAngular__update' + this.computeHash([belt]), () => this.getBeltNameHeightForAngular__update(belt))
        )).then(__v => this.getBeltNameHeightForAngular__CachedResult.set([belt.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getBeltNameHeightForAngular(belt: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(belt);
        return this.getBeltNameHeight(belt, __regObsToDomainObj, __regObsToStateVar);
    }

    public getBeltStateMachine(belt: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(belt);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = belt;
        return val_$;
    }

    private getBeltStateMachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getBeltStateMachineForAngular__ChangeDetection(belt: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltStateMachineForAngular__CachedResult.get([belt.getGemId()]) === undefined) {
            this.getBeltStateMachineForAngular__CachedResult.set([belt.getGemId()], null);
            this.getBeltStateMachineForAngular__update(belt);
        }
        return this.getBeltStateMachineForAngular__CachedResult.get([belt.getGemId()]);
    }

    public getBeltStateMachineForAngular__update(belt: MonitoringMachine): void {
        
        Promise.resolve(this.getBeltStateMachineForAngular(belt,
            this.createDomainObserverRegisterFunction('getBeltStateMachineForAngular__update' + this.computeHash([belt]), () => this.getBeltStateMachineForAngular__update(belt)),
            this.createStateVarObserverRegisterFunction('getBeltStateMachineForAngular__update' + this.computeHash([belt]), () => this.getBeltStateMachineForAngular__update(belt))
        )).then(__v => this.getBeltStateMachineForAngular__CachedResult.set([belt.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getBeltStateMachineForAngular(belt: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(belt);
        return __regObsToDomainObj(this.getBeltStateMachine(belt, __regObsToDomainObj, __regObsToStateVar));
    }

    public getBeltNodeWidth(belt: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(belt);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getBeltNodeWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getBeltNodeWidthForAngular__ChangeDetection(belt: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltNodeWidthForAngular__CachedResult.get([belt.getGemId()]) === undefined) {
            this.getBeltNodeWidthForAngular__CachedResult.set([belt.getGemId()], null);
            this.getBeltNodeWidthForAngular__update(belt);
        }
        return this.getBeltNodeWidthForAngular__CachedResult.get([belt.getGemId()]);
    }

    public getBeltNodeWidthForAngular__update(belt: MonitoringMachine): void {
        
        Promise.resolve(this.getBeltNodeWidthForAngular(belt,
            this.createDomainObserverRegisterFunction('getBeltNodeWidthForAngular__update' + this.computeHash([belt]), () => this.getBeltNodeWidthForAngular__update(belt)),
            this.createStateVarObserverRegisterFunction('getBeltNodeWidthForAngular__update' + this.computeHash([belt]), () => this.getBeltNodeWidthForAngular__update(belt))
        )).then(__v => this.getBeltNodeWidthForAngular__CachedResult.set([belt.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getBeltNodeWidthForAngular(belt: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(belt);
        return this.getBeltNodeWidth(belt, __regObsToDomainObj, __regObsToStateVar);
    }

    public getBeltNodeHeight(belt: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(belt);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getBeltNodeHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getBeltNodeHeightForAngular__ChangeDetection(belt: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltNodeHeightForAngular__CachedResult.get([belt.getGemId()]) === undefined) {
            this.getBeltNodeHeightForAngular__CachedResult.set([belt.getGemId()], null);
            this.getBeltNodeHeightForAngular__update(belt);
        }
        return this.getBeltNodeHeightForAngular__CachedResult.get([belt.getGemId()]);
    }

    public getBeltNodeHeightForAngular__update(belt: MonitoringMachine): void {
        
        Promise.resolve(this.getBeltNodeHeightForAngular(belt,
            this.createDomainObserverRegisterFunction('getBeltNodeHeightForAngular__update' + this.computeHash([belt]), () => this.getBeltNodeHeightForAngular__update(belt)),
            this.createStateVarObserverRegisterFunction('getBeltNodeHeightForAngular__update' + this.computeHash([belt]), () => this.getBeltNodeHeightForAngular__update(belt))
        )).then(__v => this.getBeltNodeHeightForAngular__CachedResult.set([belt.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getBeltNodeHeightForAngular(belt: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(belt);
        return this.getBeltNodeHeight(belt, __regObsToDomainObj, __regObsToStateVar);
    }

    public getBeltNodeMargin(belt: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(belt);
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getBeltNodeMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getBeltNodeMarginForAngular__ChangeDetection(belt: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltNodeMarginForAngular__CachedResult.get([belt.getGemId()]) === undefined) {
            this.getBeltNodeMarginForAngular__CachedResult.set([belt.getGemId()], null);
            this.getBeltNodeMarginForAngular__update(belt);
        }
        return this.getBeltNodeMarginForAngular__CachedResult.get([belt.getGemId()]);
    }

    public getBeltNodeMarginForAngular__update(belt: MonitoringMachine): void {
        
        Promise.resolve(this.getBeltNodeMarginForAngular(belt,
            this.createDomainObserverRegisterFunction('getBeltNodeMarginForAngular__update' + this.computeHash([belt]), () => this.getBeltNodeMarginForAngular__update(belt)),
            this.createStateVarObserverRegisterFunction('getBeltNodeMarginForAngular__update' + this.computeHash([belt]), () => this.getBeltNodeMarginForAngular__update(belt))
        )).then(__v => this.getBeltNodeMarginForAngular__CachedResult.set([belt.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getBeltNodeMarginForAngular(belt: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(belt);
        return this.getBeltNodeMargin(belt, __regObsToDomainObj, __regObsToStateVar);
    }

    public beltNodeLeftClick(event_$: void, belt: MonitoringMachine) {
        if (this.openBelt(belt) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openBelt(belt));
        }
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getBelt(__regObsToDomainObj, __regObsToStateVar)));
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

    public getBeltSlotHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getBeltSlotHeightForAngular__CachedResult: string = undefined;
    public getBeltSlotHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltSlotHeightForAngular__CachedResult === undefined) {
            this.getBeltSlotHeightForAngular__CachedResult = null;
            this.getBeltSlotHeightForAngular__update();
        }
        return this.getBeltSlotHeightForAngular__CachedResult;
    }

    public getBeltSlotHeightForAngular__update(): void {
        
        Promise.resolve(this.getBeltSlotHeightForAngular(
            this.createDomainObserverRegisterFunction('getBeltSlotHeightForAngular__update' + this.computeHash([]), () => this.getBeltSlotHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltSlotHeightForAngular__update' + this.computeHash([]), () => this.getBeltSlotHeightForAngular__update())
        )).then(__v => this.getBeltSlotHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBeltSlotHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBeltSlotHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getBeltCellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getBeltCellA_6(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getBeltCellAForAngular__CachedResult: Array<number> = undefined;
    public getBeltCellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltCellAForAngular__CachedResult === undefined) {
            this.getBeltCellAForAngular__CachedResult = null;
            this.getBeltCellAForAngular__update();
        }
        return this.getBeltCellAForAngular__CachedResult;
    }

    public getBeltCellAForAngular__update(): void {
        
        Promise.resolve(this.getBeltCellAForAngular(
            this.createDomainObserverRegisterFunction('getBeltCellAForAngular__update' + this.computeHash([]), () => this.getBeltCellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltCellAForAngular__update' + this.computeHash([]), () => this.getBeltCellAForAngular__update())
        )).then(__v => this.getBeltCellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getBeltCellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getBeltCellA(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getBeltToGripper2CellA_7(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.beltToGripper2CellA_7;
    }

    private getBeltToGripper2CellA_7ForAngular__CachedResult: Array<number> = undefined;
    public getBeltToGripper2CellA_7ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltToGripper2CellA_7ForAngular__CachedResult === undefined) {
            this.getBeltToGripper2CellA_7ForAngular__CachedResult = null;
            this.getBeltToGripper2CellA_7ForAngular__update();
        }
        return this.getBeltToGripper2CellA_7ForAngular__CachedResult;
    }

    public getBeltToGripper2CellA_7ForAngular__update(): void {
        
        Promise.resolve(this.getBeltToGripper2CellA_7ForAngular(
            this.createDomainObserverRegisterFunction('getBeltToGripper2CellA_7ForAngular__update' + this.computeHash([]), () => this.getBeltToGripper2CellA_7ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltToGripper2CellA_7ForAngular__update' + this.computeHash([]), () => this.getBeltToGripper2CellA_7ForAngular__update())
        )).then(__v => this.getBeltToGripper2CellA_7ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getBeltToGripper2CellA_7ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getBeltToGripper2CellA_7(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getBeltToGripper2Name(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_forward";
        return val_$;
    }

    private getBeltToGripper2NameForAngular__CachedResult: string = undefined;
    public getBeltToGripper2NameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltToGripper2NameForAngular__CachedResult === undefined) {
            this.getBeltToGripper2NameForAngular__CachedResult = null;
            this.getBeltToGripper2NameForAngular__update();
        }
        return this.getBeltToGripper2NameForAngular__CachedResult;
    }

    public getBeltToGripper2NameForAngular__update(): void {
        
        Promise.resolve(this.getBeltToGripper2NameForAngular(
            this.createDomainObserverRegisterFunction('getBeltToGripper2NameForAngular__update' + this.computeHash([]), () => this.getBeltToGripper2NameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltToGripper2NameForAngular__update' + this.computeHash([]), () => this.getBeltToGripper2NameForAngular__update())
        )).then(__v => this.getBeltToGripper2NameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBeltToGripper2NameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBeltToGripper2Name(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getBeltToGripper2CellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getBeltToGripper2CellA_7(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getBeltToGripper2CellAForAngular__CachedResult: Array<number> = undefined;
    public getBeltToGripper2CellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltToGripper2CellAForAngular__CachedResult === undefined) {
            this.getBeltToGripper2CellAForAngular__CachedResult = null;
            this.getBeltToGripper2CellAForAngular__update();
        }
        return this.getBeltToGripper2CellAForAngular__CachedResult;
    }

    public getBeltToGripper2CellAForAngular__update(): void {
        
        Promise.resolve(this.getBeltToGripper2CellAForAngular(
            this.createDomainObserverRegisterFunction('getBeltToGripper2CellAForAngular__update' + this.computeHash([]), () => this.getBeltToGripper2CellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltToGripper2CellAForAngular__update' + this.computeHash([]), () => this.getBeltToGripper2CellAForAngular__update())
        )).then(__v => this.getBeltToGripper2CellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getBeltToGripper2CellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getBeltToGripper2CellA(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGripper2CellA_8(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gripper2CellA_8;
    }

    private getGripper2CellA_8ForAngular__CachedResult: Array<number> = undefined;
    public getGripper2CellA_8ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2CellA_8ForAngular__CachedResult === undefined) {
            this.getGripper2CellA_8ForAngular__CachedResult = null;
            this.getGripper2CellA_8ForAngular__update();
        }
        return this.getGripper2CellA_8ForAngular__CachedResult;
    }

    public getGripper2CellA_8ForAngular__update(): void {
        
        Promise.resolve(this.getGripper2CellA_8ForAngular(
            this.createDomainObserverRegisterFunction('getGripper2CellA_8ForAngular__update' + this.computeHash([]), () => this.getGripper2CellA_8ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper2CellA_8ForAngular__update' + this.computeHash([]), () => this.getGripper2CellA_8ForAngular__update())
        )).then(__v => this.getGripper2CellA_8ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGripper2CellA_8ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGripper2CellA_8(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getSecondGripper(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public openSecondGripper(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getGripper2NameValue(gripper2: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper2);
        if (false || gripper2 == null){
            return null;
        }
        const val_$: string = gripper2.getDisplayName();
        return val_$;
    }

    private getGripper2NameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGripper2NameValueForAngular__ChangeDetection(gripper2: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2NameValueForAngular__CachedResult.get([gripper2.getGemId()]) === undefined) {
            this.getGripper2NameValueForAngular__CachedResult.set([gripper2.getGemId()], null);
            this.getGripper2NameValueForAngular__update(gripper2);
        }
        return this.getGripper2NameValueForAngular__CachedResult.get([gripper2.getGemId()]);
    }

    public getGripper2NameValueForAngular__update(gripper2: MonitoringMachine): void {
        
        Promise.resolve(this.getGripper2NameValueForAngular(gripper2,
            this.createDomainObserverRegisterFunction('getGripper2NameValueForAngular__update' + this.computeHash([gripper2]), () => this.getGripper2NameValueForAngular__update(gripper2)),
            this.createStateVarObserverRegisterFunction('getGripper2NameValueForAngular__update' + this.computeHash([gripper2]), () => this.getGripper2NameValueForAngular__update(gripper2))
        )).then(__v => this.getGripper2NameValueForAngular__CachedResult.set([gripper2.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGripper2NameValueForAngular(gripper2: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper2);
        return this.getGripper2NameValue(gripper2, __regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper2NameWeight(gripper2: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper2);
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getGripper2NameWeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGripper2NameWeightForAngular__ChangeDetection(gripper2: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2NameWeightForAngular__CachedResult.get([gripper2.getGemId()]) === undefined) {
            this.getGripper2NameWeightForAngular__CachedResult.set([gripper2.getGemId()], null);
            this.getGripper2NameWeightForAngular__update(gripper2);
        }
        return this.getGripper2NameWeightForAngular__CachedResult.get([gripper2.getGemId()]);
    }

    public getGripper2NameWeightForAngular__update(gripper2: MonitoringMachine): void {
        
        Promise.resolve(this.getGripper2NameWeightForAngular(gripper2,
            this.createDomainObserverRegisterFunction('getGripper2NameWeightForAngular__update' + this.computeHash([gripper2]), () => this.getGripper2NameWeightForAngular__update(gripper2)),
            this.createStateVarObserverRegisterFunction('getGripper2NameWeightForAngular__update' + this.computeHash([gripper2]), () => this.getGripper2NameWeightForAngular__update(gripper2))
        )).then(__v => this.getGripper2NameWeightForAngular__CachedResult.set([gripper2.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGripper2NameWeightForAngular(gripper2: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper2);
        return this.getGripper2NameWeight(gripper2, __regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper2NameHeight(gripper2: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper2);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getGripper2NameHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGripper2NameHeightForAngular__ChangeDetection(gripper2: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2NameHeightForAngular__CachedResult.get([gripper2.getGemId()]) === undefined) {
            this.getGripper2NameHeightForAngular__CachedResult.set([gripper2.getGemId()], null);
            this.getGripper2NameHeightForAngular__update(gripper2);
        }
        return this.getGripper2NameHeightForAngular__CachedResult.get([gripper2.getGemId()]);
    }

    public getGripper2NameHeightForAngular__update(gripper2: MonitoringMachine): void {
        
        Promise.resolve(this.getGripper2NameHeightForAngular(gripper2,
            this.createDomainObserverRegisterFunction('getGripper2NameHeightForAngular__update' + this.computeHash([gripper2]), () => this.getGripper2NameHeightForAngular__update(gripper2)),
            this.createStateVarObserverRegisterFunction('getGripper2NameHeightForAngular__update' + this.computeHash([gripper2]), () => this.getGripper2NameHeightForAngular__update(gripper2))
        )).then(__v => this.getGripper2NameHeightForAngular__CachedResult.set([gripper2.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGripper2NameHeightForAngular(gripper2: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper2);
        return this.getGripper2NameHeight(gripper2, __regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper2StateMachine(gripper2: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(gripper2);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = gripper2;
        return val_$;
    }

    private getGripper2StateMachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getGripper2StateMachineForAngular__ChangeDetection(gripper2: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2StateMachineForAngular__CachedResult.get([gripper2.getGemId()]) === undefined) {
            this.getGripper2StateMachineForAngular__CachedResult.set([gripper2.getGemId()], null);
            this.getGripper2StateMachineForAngular__update(gripper2);
        }
        return this.getGripper2StateMachineForAngular__CachedResult.get([gripper2.getGemId()]);
    }

    public getGripper2StateMachineForAngular__update(gripper2: MonitoringMachine): void {
        
        Promise.resolve(this.getGripper2StateMachineForAngular(gripper2,
            this.createDomainObserverRegisterFunction('getGripper2StateMachineForAngular__update' + this.computeHash([gripper2]), () => this.getGripper2StateMachineForAngular__update(gripper2)),
            this.createStateVarObserverRegisterFunction('getGripper2StateMachineForAngular__update' + this.computeHash([gripper2]), () => this.getGripper2StateMachineForAngular__update(gripper2))
        )).then(__v => this.getGripper2StateMachineForAngular__CachedResult.set([gripper2.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGripper2StateMachineForAngular(gripper2: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(gripper2);
        return __regObsToDomainObj(this.getGripper2StateMachine(gripper2, __regObsToDomainObj, __regObsToStateVar));
    }

    public getGripper2NodeWidth(gripper2: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper2);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getGripper2NodeWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGripper2NodeWidthForAngular__ChangeDetection(gripper2: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2NodeWidthForAngular__CachedResult.get([gripper2.getGemId()]) === undefined) {
            this.getGripper2NodeWidthForAngular__CachedResult.set([gripper2.getGemId()], null);
            this.getGripper2NodeWidthForAngular__update(gripper2);
        }
        return this.getGripper2NodeWidthForAngular__CachedResult.get([gripper2.getGemId()]);
    }

    public getGripper2NodeWidthForAngular__update(gripper2: MonitoringMachine): void {
        
        Promise.resolve(this.getGripper2NodeWidthForAngular(gripper2,
            this.createDomainObserverRegisterFunction('getGripper2NodeWidthForAngular__update' + this.computeHash([gripper2]), () => this.getGripper2NodeWidthForAngular__update(gripper2)),
            this.createStateVarObserverRegisterFunction('getGripper2NodeWidthForAngular__update' + this.computeHash([gripper2]), () => this.getGripper2NodeWidthForAngular__update(gripper2))
        )).then(__v => this.getGripper2NodeWidthForAngular__CachedResult.set([gripper2.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGripper2NodeWidthForAngular(gripper2: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper2);
        return this.getGripper2NodeWidth(gripper2, __regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper2NodeHeight(gripper2: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper2);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getGripper2NodeHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGripper2NodeHeightForAngular__ChangeDetection(gripper2: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2NodeHeightForAngular__CachedResult.get([gripper2.getGemId()]) === undefined) {
            this.getGripper2NodeHeightForAngular__CachedResult.set([gripper2.getGemId()], null);
            this.getGripper2NodeHeightForAngular__update(gripper2);
        }
        return this.getGripper2NodeHeightForAngular__CachedResult.get([gripper2.getGemId()]);
    }

    public getGripper2NodeHeightForAngular__update(gripper2: MonitoringMachine): void {
        
        Promise.resolve(this.getGripper2NodeHeightForAngular(gripper2,
            this.createDomainObserverRegisterFunction('getGripper2NodeHeightForAngular__update' + this.computeHash([gripper2]), () => this.getGripper2NodeHeightForAngular__update(gripper2)),
            this.createStateVarObserverRegisterFunction('getGripper2NodeHeightForAngular__update' + this.computeHash([gripper2]), () => this.getGripper2NodeHeightForAngular__update(gripper2))
        )).then(__v => this.getGripper2NodeHeightForAngular__CachedResult.set([gripper2.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGripper2NodeHeightForAngular(gripper2: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper2);
        return this.getGripper2NodeHeight(gripper2, __regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper2NodeMargin(gripper2: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper2);
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getGripper2NodeMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGripper2NodeMarginForAngular__ChangeDetection(gripper2: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2NodeMarginForAngular__CachedResult.get([gripper2.getGemId()]) === undefined) {
            this.getGripper2NodeMarginForAngular__CachedResult.set([gripper2.getGemId()], null);
            this.getGripper2NodeMarginForAngular__update(gripper2);
        }
        return this.getGripper2NodeMarginForAngular__CachedResult.get([gripper2.getGemId()]);
    }

    public getGripper2NodeMarginForAngular__update(gripper2: MonitoringMachine): void {
        
        Promise.resolve(this.getGripper2NodeMarginForAngular(gripper2,
            this.createDomainObserverRegisterFunction('getGripper2NodeMarginForAngular__update' + this.computeHash([gripper2]), () => this.getGripper2NodeMarginForAngular__update(gripper2)),
            this.createStateVarObserverRegisterFunction('getGripper2NodeMarginForAngular__update' + this.computeHash([gripper2]), () => this.getGripper2NodeMarginForAngular__update(gripper2))
        )).then(__v => this.getGripper2NodeMarginForAngular__CachedResult.set([gripper2.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGripper2NodeMarginForAngular(gripper2: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(gripper2);
        return this.getGripper2NodeMargin(gripper2, __regObsToDomainObj, __regObsToStateVar);
    }

    public gripper2NodeLeftClick(event_$: void, gripper2: MonitoringMachine) {
        if (this.openSecondGripper(gripper2) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openSecondGripper(gripper2));
        }
    }

    public async getIt4Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSecondGripper(__regObsToDomainObj, __regObsToStateVar)));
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

    public getGripper2SlotHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getGripper2SlotHeightForAngular__CachedResult: string = undefined;
    public getGripper2SlotHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2SlotHeightForAngular__CachedResult === undefined) {
            this.getGripper2SlotHeightForAngular__CachedResult = null;
            this.getGripper2SlotHeightForAngular__update();
        }
        return this.getGripper2SlotHeightForAngular__CachedResult;
    }

    public getGripper2SlotHeightForAngular__update(): void {
        
        Promise.resolve(this.getGripper2SlotHeightForAngular(
            this.createDomainObserverRegisterFunction('getGripper2SlotHeightForAngular__update' + this.computeHash([]), () => this.getGripper2SlotHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper2SlotHeightForAngular__update' + this.computeHash([]), () => this.getGripper2SlotHeightForAngular__update())
        )).then(__v => this.getGripper2SlotHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper2SlotHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripper2SlotHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGripper2CellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGripper2CellA_8(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGripper2CellAForAngular__CachedResult: Array<number> = undefined;
    public getGripper2CellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2CellAForAngular__CachedResult === undefined) {
            this.getGripper2CellAForAngular__CachedResult = null;
            this.getGripper2CellAForAngular__update();
        }
        return this.getGripper2CellAForAngular__CachedResult;
    }

    public getGripper2CellAForAngular__update(): void {
        
        Promise.resolve(this.getGripper2CellAForAngular(
            this.createDomainObserverRegisterFunction('getGripper2CellAForAngular__update' + this.computeHash([]), () => this.getGripper2CellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper2CellAForAngular__update' + this.computeHash([]), () => this.getGripper2CellAForAngular__update())
        )).then(__v => this.getGripper2CellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGripper2CellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGripper2CellA(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGripper2ToHighBayCellA_9(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gripper2ToHighBayCellA_9;
    }

    private getGripper2ToHighBayCellA_9ForAngular__CachedResult: Array<number> = undefined;
    public getGripper2ToHighBayCellA_9ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2ToHighBayCellA_9ForAngular__CachedResult === undefined) {
            this.getGripper2ToHighBayCellA_9ForAngular__CachedResult = null;
            this.getGripper2ToHighBayCellA_9ForAngular__update();
        }
        return this.getGripper2ToHighBayCellA_9ForAngular__CachedResult;
    }

    public getGripper2ToHighBayCellA_9ForAngular__update(): void {
        
        Promise.resolve(this.getGripper2ToHighBayCellA_9ForAngular(
            this.createDomainObserverRegisterFunction('getGripper2ToHighBayCellA_9ForAngular__update' + this.computeHash([]), () => this.getGripper2ToHighBayCellA_9ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper2ToHighBayCellA_9ForAngular__update' + this.computeHash([]), () => this.getGripper2ToHighBayCellA_9ForAngular__update())
        )).then(__v => this.getGripper2ToHighBayCellA_9ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGripper2ToHighBayCellA_9ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGripper2ToHighBayCellA_9(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGripper2ToHighBayName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_forward";
        return val_$;
    }

    private getGripper2ToHighBayNameForAngular__CachedResult: string = undefined;
    public getGripper2ToHighBayNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2ToHighBayNameForAngular__CachedResult === undefined) {
            this.getGripper2ToHighBayNameForAngular__CachedResult = null;
            this.getGripper2ToHighBayNameForAngular__update();
        }
        return this.getGripper2ToHighBayNameForAngular__CachedResult;
    }

    public getGripper2ToHighBayNameForAngular__update(): void {
        
        Promise.resolve(this.getGripper2ToHighBayNameForAngular(
            this.createDomainObserverRegisterFunction('getGripper2ToHighBayNameForAngular__update' + this.computeHash([]), () => this.getGripper2ToHighBayNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper2ToHighBayNameForAngular__update' + this.computeHash([]), () => this.getGripper2ToHighBayNameForAngular__update())
        )).then(__v => this.getGripper2ToHighBayNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper2ToHighBayNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripper2ToHighBayName(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGripper2ToHighBayCellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGripper2ToHighBayCellA_9(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGripper2ToHighBayCellAForAngular__CachedResult: Array<number> = undefined;
    public getGripper2ToHighBayCellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2ToHighBayCellAForAngular__CachedResult === undefined) {
            this.getGripper2ToHighBayCellAForAngular__CachedResult = null;
            this.getGripper2ToHighBayCellAForAngular__update();
        }
        return this.getGripper2ToHighBayCellAForAngular__CachedResult;
    }

    public getGripper2ToHighBayCellAForAngular__update(): void {
        
        Promise.resolve(this.getGripper2ToHighBayCellAForAngular(
            this.createDomainObserverRegisterFunction('getGripper2ToHighBayCellAForAngular__update' + this.computeHash([]), () => this.getGripper2ToHighBayCellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper2ToHighBayCellAForAngular__update' + this.computeHash([]), () => this.getGripper2ToHighBayCellAForAngular__update())
        )).then(__v => this.getGripper2ToHighBayCellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGripper2ToHighBayCellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGripper2ToHighBayCellA(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getHighBayCellA_10(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.highBayCellA_10;
    }

    private getHighBayCellA_10ForAngular__CachedResult: Array<number> = undefined;
    public getHighBayCellA_10ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayCellA_10ForAngular__CachedResult === undefined) {
            this.getHighBayCellA_10ForAngular__CachedResult = null;
            this.getHighBayCellA_10ForAngular__update();
        }
        return this.getHighBayCellA_10ForAngular__CachedResult;
    }

    public getHighBayCellA_10ForAngular__update(): void {
        
        Promise.resolve(this.getHighBayCellA_10ForAngular(
            this.createDomainObserverRegisterFunction('getHighBayCellA_10ForAngular__update' + this.computeHash([]), () => this.getHighBayCellA_10ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayCellA_10ForAngular__update' + this.computeHash([]), () => this.getHighBayCellA_10ForAngular__update())
        )).then(__v => this.getHighBayCellA_10ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getHighBayCellA_10ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getHighBayCellA_10(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getHighBay(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public openHighBay(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getHighBayNameValue(highBay: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(highBay);
        if (false || highBay == null){
            return null;
        }
        const val_$: string = highBay.getDisplayName();
        return val_$;
    }

    private getHighBayNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getHighBayNameValueForAngular__ChangeDetection(highBay: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayNameValueForAngular__CachedResult.get([highBay.getGemId()]) === undefined) {
            this.getHighBayNameValueForAngular__CachedResult.set([highBay.getGemId()], null);
            this.getHighBayNameValueForAngular__update(highBay);
        }
        return this.getHighBayNameValueForAngular__CachedResult.get([highBay.getGemId()]);
    }

    public getHighBayNameValueForAngular__update(highBay: MonitoringMachine): void {
        
        Promise.resolve(this.getHighBayNameValueForAngular(highBay,
            this.createDomainObserverRegisterFunction('getHighBayNameValueForAngular__update' + this.computeHash([highBay]), () => this.getHighBayNameValueForAngular__update(highBay)),
            this.createStateVarObserverRegisterFunction('getHighBayNameValueForAngular__update' + this.computeHash([highBay]), () => this.getHighBayNameValueForAngular__update(highBay))
        )).then(__v => this.getHighBayNameValueForAngular__CachedResult.set([highBay.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getHighBayNameValueForAngular(highBay: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(highBay);
        return this.getHighBayNameValue(highBay, __regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBayNameWeight(highBay: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(highBay);
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getHighBayNameWeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getHighBayNameWeightForAngular__ChangeDetection(highBay: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayNameWeightForAngular__CachedResult.get([highBay.getGemId()]) === undefined) {
            this.getHighBayNameWeightForAngular__CachedResult.set([highBay.getGemId()], null);
            this.getHighBayNameWeightForAngular__update(highBay);
        }
        return this.getHighBayNameWeightForAngular__CachedResult.get([highBay.getGemId()]);
    }

    public getHighBayNameWeightForAngular__update(highBay: MonitoringMachine): void {
        
        Promise.resolve(this.getHighBayNameWeightForAngular(highBay,
            this.createDomainObserverRegisterFunction('getHighBayNameWeightForAngular__update' + this.computeHash([highBay]), () => this.getHighBayNameWeightForAngular__update(highBay)),
            this.createStateVarObserverRegisterFunction('getHighBayNameWeightForAngular__update' + this.computeHash([highBay]), () => this.getHighBayNameWeightForAngular__update(highBay))
        )).then(__v => this.getHighBayNameWeightForAngular__CachedResult.set([highBay.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getHighBayNameWeightForAngular(highBay: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(highBay);
        return this.getHighBayNameWeight(highBay, __regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBayNameHeight(highBay: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(highBay);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getHighBayNameHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getHighBayNameHeightForAngular__ChangeDetection(highBay: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayNameHeightForAngular__CachedResult.get([highBay.getGemId()]) === undefined) {
            this.getHighBayNameHeightForAngular__CachedResult.set([highBay.getGemId()], null);
            this.getHighBayNameHeightForAngular__update(highBay);
        }
        return this.getHighBayNameHeightForAngular__CachedResult.get([highBay.getGemId()]);
    }

    public getHighBayNameHeightForAngular__update(highBay: MonitoringMachine): void {
        
        Promise.resolve(this.getHighBayNameHeightForAngular(highBay,
            this.createDomainObserverRegisterFunction('getHighBayNameHeightForAngular__update' + this.computeHash([highBay]), () => this.getHighBayNameHeightForAngular__update(highBay)),
            this.createStateVarObserverRegisterFunction('getHighBayNameHeightForAngular__update' + this.computeHash([highBay]), () => this.getHighBayNameHeightForAngular__update(highBay))
        )).then(__v => this.getHighBayNameHeightForAngular__CachedResult.set([highBay.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getHighBayNameHeightForAngular(highBay: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(highBay);
        return this.getHighBayNameHeight(highBay, __regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBayStateMachine(highBay: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(highBay);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = highBay;
        return val_$;
    }

    private getHighBayStateMachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getHighBayStateMachineForAngular__ChangeDetection(highBay: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayStateMachineForAngular__CachedResult.get([highBay.getGemId()]) === undefined) {
            this.getHighBayStateMachineForAngular__CachedResult.set([highBay.getGemId()], null);
            this.getHighBayStateMachineForAngular__update(highBay);
        }
        return this.getHighBayStateMachineForAngular__CachedResult.get([highBay.getGemId()]);
    }

    public getHighBayStateMachineForAngular__update(highBay: MonitoringMachine): void {
        
        Promise.resolve(this.getHighBayStateMachineForAngular(highBay,
            this.createDomainObserverRegisterFunction('getHighBayStateMachineForAngular__update' + this.computeHash([highBay]), () => this.getHighBayStateMachineForAngular__update(highBay)),
            this.createStateVarObserverRegisterFunction('getHighBayStateMachineForAngular__update' + this.computeHash([highBay]), () => this.getHighBayStateMachineForAngular__update(highBay))
        )).then(__v => this.getHighBayStateMachineForAngular__CachedResult.set([highBay.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getHighBayStateMachineForAngular(highBay: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(highBay);
        return __regObsToDomainObj(this.getHighBayStateMachine(highBay, __regObsToDomainObj, __regObsToStateVar));
    }

    public getHighBayNodeWidth(highBay: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(highBay);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getHighBayNodeWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getHighBayNodeWidthForAngular__ChangeDetection(highBay: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayNodeWidthForAngular__CachedResult.get([highBay.getGemId()]) === undefined) {
            this.getHighBayNodeWidthForAngular__CachedResult.set([highBay.getGemId()], null);
            this.getHighBayNodeWidthForAngular__update(highBay);
        }
        return this.getHighBayNodeWidthForAngular__CachedResult.get([highBay.getGemId()]);
    }

    public getHighBayNodeWidthForAngular__update(highBay: MonitoringMachine): void {
        
        Promise.resolve(this.getHighBayNodeWidthForAngular(highBay,
            this.createDomainObserverRegisterFunction('getHighBayNodeWidthForAngular__update' + this.computeHash([highBay]), () => this.getHighBayNodeWidthForAngular__update(highBay)),
            this.createStateVarObserverRegisterFunction('getHighBayNodeWidthForAngular__update' + this.computeHash([highBay]), () => this.getHighBayNodeWidthForAngular__update(highBay))
        )).then(__v => this.getHighBayNodeWidthForAngular__CachedResult.set([highBay.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getHighBayNodeWidthForAngular(highBay: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(highBay);
        return this.getHighBayNodeWidth(highBay, __regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBayNodeHeight(highBay: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(highBay);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getHighBayNodeHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getHighBayNodeHeightForAngular__ChangeDetection(highBay: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayNodeHeightForAngular__CachedResult.get([highBay.getGemId()]) === undefined) {
            this.getHighBayNodeHeightForAngular__CachedResult.set([highBay.getGemId()], null);
            this.getHighBayNodeHeightForAngular__update(highBay);
        }
        return this.getHighBayNodeHeightForAngular__CachedResult.get([highBay.getGemId()]);
    }

    public getHighBayNodeHeightForAngular__update(highBay: MonitoringMachine): void {
        
        Promise.resolve(this.getHighBayNodeHeightForAngular(highBay,
            this.createDomainObserverRegisterFunction('getHighBayNodeHeightForAngular__update' + this.computeHash([highBay]), () => this.getHighBayNodeHeightForAngular__update(highBay)),
            this.createStateVarObserverRegisterFunction('getHighBayNodeHeightForAngular__update' + this.computeHash([highBay]), () => this.getHighBayNodeHeightForAngular__update(highBay))
        )).then(__v => this.getHighBayNodeHeightForAngular__CachedResult.set([highBay.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getHighBayNodeHeightForAngular(highBay: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(highBay);
        return this.getHighBayNodeHeight(highBay, __regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBayNodeMargin(highBay: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(highBay);
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getHighBayNodeMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getHighBayNodeMarginForAngular__ChangeDetection(highBay: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayNodeMarginForAngular__CachedResult.get([highBay.getGemId()]) === undefined) {
            this.getHighBayNodeMarginForAngular__CachedResult.set([highBay.getGemId()], null);
            this.getHighBayNodeMarginForAngular__update(highBay);
        }
        return this.getHighBayNodeMarginForAngular__CachedResult.get([highBay.getGemId()]);
    }

    public getHighBayNodeMarginForAngular__update(highBay: MonitoringMachine): void {
        
        Promise.resolve(this.getHighBayNodeMarginForAngular(highBay,
            this.createDomainObserverRegisterFunction('getHighBayNodeMarginForAngular__update' + this.computeHash([highBay]), () => this.getHighBayNodeMarginForAngular__update(highBay)),
            this.createStateVarObserverRegisterFunction('getHighBayNodeMarginForAngular__update' + this.computeHash([highBay]), () => this.getHighBayNodeMarginForAngular__update(highBay))
        )).then(__v => this.getHighBayNodeMarginForAngular__CachedResult.set([highBay.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getHighBayNodeMarginForAngular(highBay: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(highBay);
        return this.getHighBayNodeMargin(highBay, __regObsToDomainObj, __regObsToStateVar);
    }

    public highBayNodeLeftClick(event_$: void, highBay: MonitoringMachine) {
        if (this.openHighBay(highBay) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openHighBay(highBay));
        }
    }

    public async getIt5Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getHighBay(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt5IterableForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getIt5IterableForAngular__ChangeDetection(): Array<MonitoringMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt5IterableForAngular__CachedResult === undefined) {
            this.getIt5IterableForAngular__CachedResult = null;
            this.getIt5IterableForAngular__update();
        }
        return this.getIt5IterableForAngular__CachedResult;
    }

    public getIt5IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt5IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt5IterableForAngular__update' + this.computeHash([]), () => this.getIt5IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt5IterableForAngular__update' + this.computeHash([]), () => this.getIt5IterableForAngular__update())
        )).then(__v => this.getIt5IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt5IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt5Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getHighBaySlotHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getHighBaySlotHeightForAngular__CachedResult: string = undefined;
    public getHighBaySlotHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBaySlotHeightForAngular__CachedResult === undefined) {
            this.getHighBaySlotHeightForAngular__CachedResult = null;
            this.getHighBaySlotHeightForAngular__update();
        }
        return this.getHighBaySlotHeightForAngular__CachedResult;
    }

    public getHighBaySlotHeightForAngular__update(): void {
        
        Promise.resolve(this.getHighBaySlotHeightForAngular(
            this.createDomainObserverRegisterFunction('getHighBaySlotHeightForAngular__update' + this.computeHash([]), () => this.getHighBaySlotHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBaySlotHeightForAngular__update' + this.computeHash([]), () => this.getHighBaySlotHeightForAngular__update())
        )).then(__v => this.getHighBaySlotHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBaySlotHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBaySlotHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getHighBayCellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getHighBayCellA_10(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getHighBayCellAForAngular__CachedResult: Array<number> = undefined;
    public getHighBayCellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayCellAForAngular__CachedResult === undefined) {
            this.getHighBayCellAForAngular__CachedResult = null;
            this.getHighBayCellAForAngular__update();
        }
        return this.getHighBayCellAForAngular__CachedResult;
    }

    public getHighBayCellAForAngular__update(): void {
        
        Promise.resolve(this.getHighBayCellAForAngular(
            this.createDomainObserverRegisterFunction('getHighBayCellAForAngular__update' + this.computeHash([]), () => this.getHighBayCellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayCellAForAngular__update' + this.computeHash([]), () => this.getHighBayCellAForAngular__update())
        )).then(__v => this.getHighBayCellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getHighBayCellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getHighBayCellA(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getOvenLinksCellA_11(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.ovenLinksCellA_11;
    }

    private getOvenLinksCellA_11ForAngular__CachedResult: Array<number> = undefined;
    public getOvenLinksCellA_11ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenLinksCellA_11ForAngular__CachedResult === undefined) {
            this.getOvenLinksCellA_11ForAngular__CachedResult = null;
            this.getOvenLinksCellA_11ForAngular__update();
        }
        return this.getOvenLinksCellA_11ForAngular__CachedResult;
    }

    public getOvenLinksCellA_11ForAngular__update(): void {
        
        Promise.resolve(this.getOvenLinksCellA_11ForAngular(
            this.createDomainObserverRegisterFunction('getOvenLinksCellA_11ForAngular__update' + this.computeHash([]), () => this.getOvenLinksCellA_11ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOvenLinksCellA_11ForAngular__update' + this.computeHash([]), () => this.getOvenLinksCellA_11ForAngular__update())
        )).then(__v => this.getOvenLinksCellA_11ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getOvenLinksCellA_11ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getOvenLinksCellA_11(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGripper2ToOvenName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_downward";
        return val_$;
    }

    private getGripper2ToOvenNameForAngular__CachedResult: string = undefined;
    public getGripper2ToOvenNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2ToOvenNameForAngular__CachedResult === undefined) {
            this.getGripper2ToOvenNameForAngular__CachedResult = null;
            this.getGripper2ToOvenNameForAngular__update();
        }
        return this.getGripper2ToOvenNameForAngular__CachedResult;
    }

    public getGripper2ToOvenNameForAngular__update(): void {
        
        Promise.resolve(this.getGripper2ToOvenNameForAngular(
            this.createDomainObserverRegisterFunction('getGripper2ToOvenNameForAngular__update' + this.computeHash([]), () => this.getGripper2ToOvenNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper2ToOvenNameForAngular__update' + this.computeHash([]), () => this.getGripper2ToOvenNameForAngular__update())
        )).then(__v => this.getGripper2ToOvenNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper2ToOvenNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripper2ToOvenName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOvenToGripper2Name(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_upward";
        return val_$;
    }

    private getOvenToGripper2NameForAngular__CachedResult: string = undefined;
    public getOvenToGripper2NameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenToGripper2NameForAngular__CachedResult === undefined) {
            this.getOvenToGripper2NameForAngular__CachedResult = null;
            this.getOvenToGripper2NameForAngular__update();
        }
        return this.getOvenToGripper2NameForAngular__CachedResult;
    }

    public getOvenToGripper2NameForAngular__update(): void {
        
        Promise.resolve(this.getOvenToGripper2NameForAngular(
            this.createDomainObserverRegisterFunction('getOvenToGripper2NameForAngular__update' + this.computeHash([]), () => this.getOvenToGripper2NameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOvenToGripper2NameForAngular__update' + this.computeHash([]), () => this.getOvenToGripper2NameForAngular__update())
        )).then(__v => this.getOvenToGripper2NameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOvenToGripper2NameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOvenToGripper2Name(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOvenLinksHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getOvenLinksHAlignForAngular__CachedResult: string = undefined;
    public getOvenLinksHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenLinksHAlignForAngular__CachedResult === undefined) {
            this.getOvenLinksHAlignForAngular__CachedResult = null;
            this.getOvenLinksHAlignForAngular__update();
        }
        return this.getOvenLinksHAlignForAngular__CachedResult;
    }

    public getOvenLinksHAlignForAngular__update(): void {
        
        Promise.resolve(this.getOvenLinksHAlignForAngular(
            this.createDomainObserverRegisterFunction('getOvenLinksHAlignForAngular__update' + this.computeHash([]), () => this.getOvenLinksHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOvenLinksHAlignForAngular__update' + this.computeHash([]), () => this.getOvenLinksHAlignForAngular__update())
        )).then(__v => this.getOvenLinksHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOvenLinksHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOvenLinksHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOvenLinksColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2rem";
        return val_$;
    }

    private getOvenLinksColGapForAngular__CachedResult: string = undefined;
    public getOvenLinksColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenLinksColGapForAngular__CachedResult === undefined) {
            this.getOvenLinksColGapForAngular__CachedResult = null;
            this.getOvenLinksColGapForAngular__update();
        }
        return this.getOvenLinksColGapForAngular__CachedResult;
    }

    public getOvenLinksColGapForAngular__update(): void {
        
        Promise.resolve(this.getOvenLinksColGapForAngular(
            this.createDomainObserverRegisterFunction('getOvenLinksColGapForAngular__update' + this.computeHash([]), () => this.getOvenLinksColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOvenLinksColGapForAngular__update' + this.computeHash([]), () => this.getOvenLinksColGapForAngular__update())
        )).then(__v => this.getOvenLinksColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOvenLinksColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOvenLinksColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOvenLinksHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getOvenLinksHeightForAngular__CachedResult: string = undefined;
    public getOvenLinksHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenLinksHeightForAngular__CachedResult === undefined) {
            this.getOvenLinksHeightForAngular__CachedResult = null;
            this.getOvenLinksHeightForAngular__update();
        }
        return this.getOvenLinksHeightForAngular__CachedResult;
    }

    public getOvenLinksHeightForAngular__update(): void {
        
        Promise.resolve(this.getOvenLinksHeightForAngular(
            this.createDomainObserverRegisterFunction('getOvenLinksHeightForAngular__update' + this.computeHash([]), () => this.getOvenLinksHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOvenLinksHeightForAngular__update' + this.computeHash([]), () => this.getOvenLinksHeightForAngular__update())
        )).then(__v => this.getOvenLinksHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOvenLinksHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOvenLinksHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getOvenLinksCellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getOvenLinksCellA_11(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getOvenLinksCellAForAngular__CachedResult: Array<number> = undefined;
    public getOvenLinksCellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenLinksCellAForAngular__CachedResult === undefined) {
            this.getOvenLinksCellAForAngular__CachedResult = null;
            this.getOvenLinksCellAForAngular__update();
        }
        return this.getOvenLinksCellAForAngular__CachedResult;
    }

    public getOvenLinksCellAForAngular__update(): void {
        
        Promise.resolve(this.getOvenLinksCellAForAngular(
            this.createDomainObserverRegisterFunction('getOvenLinksCellAForAngular__update' + this.computeHash([]), () => this.getOvenLinksCellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOvenLinksCellAForAngular__update' + this.computeHash([]), () => this.getOvenLinksCellAForAngular__update())
        )).then(__v => this.getOvenLinksCellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getOvenLinksCellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getOvenLinksCellA(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getOvenCellA_12(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.ovenCellA_12;
    }

    private getOvenCellA_12ForAngular__CachedResult: Array<number> = undefined;
    public getOvenCellA_12ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenCellA_12ForAngular__CachedResult === undefined) {
            this.getOvenCellA_12ForAngular__CachedResult = null;
            this.getOvenCellA_12ForAngular__update();
        }
        return this.getOvenCellA_12ForAngular__CachedResult;
    }

    public getOvenCellA_12ForAngular__update(): void {
        
        Promise.resolve(this.getOvenCellA_12ForAngular(
            this.createDomainObserverRegisterFunction('getOvenCellA_12ForAngular__update' + this.computeHash([]), () => this.getOvenCellA_12ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOvenCellA_12ForAngular__update' + this.computeHash([]), () => this.getOvenCellA_12ForAngular__update())
        )).then(__v => this.getOvenCellA_12ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getOvenCellA_12ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getOvenCellA_12(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getOven(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public openOven(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getOvenNameValue(oven: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(oven);
        if (false || oven == null){
            return null;
        }
        const val_$: string = oven.getDisplayName();
        return val_$;
    }

    private getOvenNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getOvenNameValueForAngular__ChangeDetection(oven: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenNameValueForAngular__CachedResult.get([oven.getGemId()]) === undefined) {
            this.getOvenNameValueForAngular__CachedResult.set([oven.getGemId()], null);
            this.getOvenNameValueForAngular__update(oven);
        }
        return this.getOvenNameValueForAngular__CachedResult.get([oven.getGemId()]);
    }

    public getOvenNameValueForAngular__update(oven: MonitoringMachine): void {
        
        Promise.resolve(this.getOvenNameValueForAngular(oven,
            this.createDomainObserverRegisterFunction('getOvenNameValueForAngular__update' + this.computeHash([oven]), () => this.getOvenNameValueForAngular__update(oven)),
            this.createStateVarObserverRegisterFunction('getOvenNameValueForAngular__update' + this.computeHash([oven]), () => this.getOvenNameValueForAngular__update(oven))
        )).then(__v => this.getOvenNameValueForAngular__CachedResult.set([oven.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getOvenNameValueForAngular(oven: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(oven);
        return this.getOvenNameValue(oven, __regObsToDomainObj, __regObsToStateVar);
    }

    public getOvenNameWeight(oven: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(oven);
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getOvenNameWeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getOvenNameWeightForAngular__ChangeDetection(oven: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenNameWeightForAngular__CachedResult.get([oven.getGemId()]) === undefined) {
            this.getOvenNameWeightForAngular__CachedResult.set([oven.getGemId()], null);
            this.getOvenNameWeightForAngular__update(oven);
        }
        return this.getOvenNameWeightForAngular__CachedResult.get([oven.getGemId()]);
    }

    public getOvenNameWeightForAngular__update(oven: MonitoringMachine): void {
        
        Promise.resolve(this.getOvenNameWeightForAngular(oven,
            this.createDomainObserverRegisterFunction('getOvenNameWeightForAngular__update' + this.computeHash([oven]), () => this.getOvenNameWeightForAngular__update(oven)),
            this.createStateVarObserverRegisterFunction('getOvenNameWeightForAngular__update' + this.computeHash([oven]), () => this.getOvenNameWeightForAngular__update(oven))
        )).then(__v => this.getOvenNameWeightForAngular__CachedResult.set([oven.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getOvenNameWeightForAngular(oven: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(oven);
        return this.getOvenNameWeight(oven, __regObsToDomainObj, __regObsToStateVar);
    }

    public getOvenNameHeight(oven: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(oven);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getOvenNameHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getOvenNameHeightForAngular__ChangeDetection(oven: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenNameHeightForAngular__CachedResult.get([oven.getGemId()]) === undefined) {
            this.getOvenNameHeightForAngular__CachedResult.set([oven.getGemId()], null);
            this.getOvenNameHeightForAngular__update(oven);
        }
        return this.getOvenNameHeightForAngular__CachedResult.get([oven.getGemId()]);
    }

    public getOvenNameHeightForAngular__update(oven: MonitoringMachine): void {
        
        Promise.resolve(this.getOvenNameHeightForAngular(oven,
            this.createDomainObserverRegisterFunction('getOvenNameHeightForAngular__update' + this.computeHash([oven]), () => this.getOvenNameHeightForAngular__update(oven)),
            this.createStateVarObserverRegisterFunction('getOvenNameHeightForAngular__update' + this.computeHash([oven]), () => this.getOvenNameHeightForAngular__update(oven))
        )).then(__v => this.getOvenNameHeightForAngular__CachedResult.set([oven.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getOvenNameHeightForAngular(oven: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(oven);
        return this.getOvenNameHeight(oven, __regObsToDomainObj, __regObsToStateVar);
    }

    public getOvenStateMachine(oven: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(oven);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = oven;
        return val_$;
    }

    private getOvenStateMachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getOvenStateMachineForAngular__ChangeDetection(oven: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenStateMachineForAngular__CachedResult.get([oven.getGemId()]) === undefined) {
            this.getOvenStateMachineForAngular__CachedResult.set([oven.getGemId()], null);
            this.getOvenStateMachineForAngular__update(oven);
        }
        return this.getOvenStateMachineForAngular__CachedResult.get([oven.getGemId()]);
    }

    public getOvenStateMachineForAngular__update(oven: MonitoringMachine): void {
        
        Promise.resolve(this.getOvenStateMachineForAngular(oven,
            this.createDomainObserverRegisterFunction('getOvenStateMachineForAngular__update' + this.computeHash([oven]), () => this.getOvenStateMachineForAngular__update(oven)),
            this.createStateVarObserverRegisterFunction('getOvenStateMachineForAngular__update' + this.computeHash([oven]), () => this.getOvenStateMachineForAngular__update(oven))
        )).then(__v => this.getOvenStateMachineForAngular__CachedResult.set([oven.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getOvenStateMachineForAngular(oven: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(oven);
        return __regObsToDomainObj(this.getOvenStateMachine(oven, __regObsToDomainObj, __regObsToStateVar));
    }

    public getOvenNodeWidth(oven: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(oven);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getOvenNodeWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getOvenNodeWidthForAngular__ChangeDetection(oven: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenNodeWidthForAngular__CachedResult.get([oven.getGemId()]) === undefined) {
            this.getOvenNodeWidthForAngular__CachedResult.set([oven.getGemId()], null);
            this.getOvenNodeWidthForAngular__update(oven);
        }
        return this.getOvenNodeWidthForAngular__CachedResult.get([oven.getGemId()]);
    }

    public getOvenNodeWidthForAngular__update(oven: MonitoringMachine): void {
        
        Promise.resolve(this.getOvenNodeWidthForAngular(oven,
            this.createDomainObserverRegisterFunction('getOvenNodeWidthForAngular__update' + this.computeHash([oven]), () => this.getOvenNodeWidthForAngular__update(oven)),
            this.createStateVarObserverRegisterFunction('getOvenNodeWidthForAngular__update' + this.computeHash([oven]), () => this.getOvenNodeWidthForAngular__update(oven))
        )).then(__v => this.getOvenNodeWidthForAngular__CachedResult.set([oven.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getOvenNodeWidthForAngular(oven: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(oven);
        return this.getOvenNodeWidth(oven, __regObsToDomainObj, __regObsToStateVar);
    }

    public getOvenNodeHeight(oven: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(oven);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getOvenNodeHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getOvenNodeHeightForAngular__ChangeDetection(oven: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenNodeHeightForAngular__CachedResult.get([oven.getGemId()]) === undefined) {
            this.getOvenNodeHeightForAngular__CachedResult.set([oven.getGemId()], null);
            this.getOvenNodeHeightForAngular__update(oven);
        }
        return this.getOvenNodeHeightForAngular__CachedResult.get([oven.getGemId()]);
    }

    public getOvenNodeHeightForAngular__update(oven: MonitoringMachine): void {
        
        Promise.resolve(this.getOvenNodeHeightForAngular(oven,
            this.createDomainObserverRegisterFunction('getOvenNodeHeightForAngular__update' + this.computeHash([oven]), () => this.getOvenNodeHeightForAngular__update(oven)),
            this.createStateVarObserverRegisterFunction('getOvenNodeHeightForAngular__update' + this.computeHash([oven]), () => this.getOvenNodeHeightForAngular__update(oven))
        )).then(__v => this.getOvenNodeHeightForAngular__CachedResult.set([oven.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getOvenNodeHeightForAngular(oven: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(oven);
        return this.getOvenNodeHeight(oven, __regObsToDomainObj, __regObsToStateVar);
    }

    public getOvenNodeMargin(oven: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(oven);
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getOvenNodeMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getOvenNodeMarginForAngular__ChangeDetection(oven: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenNodeMarginForAngular__CachedResult.get([oven.getGemId()]) === undefined) {
            this.getOvenNodeMarginForAngular__CachedResult.set([oven.getGemId()], null);
            this.getOvenNodeMarginForAngular__update(oven);
        }
        return this.getOvenNodeMarginForAngular__CachedResult.get([oven.getGemId()]);
    }

    public getOvenNodeMarginForAngular__update(oven: MonitoringMachine): void {
        
        Promise.resolve(this.getOvenNodeMarginForAngular(oven,
            this.createDomainObserverRegisterFunction('getOvenNodeMarginForAngular__update' + this.computeHash([oven]), () => this.getOvenNodeMarginForAngular__update(oven)),
            this.createStateVarObserverRegisterFunction('getOvenNodeMarginForAngular__update' + this.computeHash([oven]), () => this.getOvenNodeMarginForAngular__update(oven))
        )).then(__v => this.getOvenNodeMarginForAngular__CachedResult.set([oven.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getOvenNodeMarginForAngular(oven: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(oven);
        return this.getOvenNodeMargin(oven, __regObsToDomainObj, __regObsToStateVar);
    }

    public ovenNodeLeftClick(event_$: void, oven: MonitoringMachine) {
        if (this.openOven(oven) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openOven(oven));
        }
    }

    public async getIt6Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getOven(__regObsToDomainObj, __regObsToStateVar)));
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

    public getOvenSlotHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getOvenSlotHeightForAngular__CachedResult: string = undefined;
    public getOvenSlotHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenSlotHeightForAngular__CachedResult === undefined) {
            this.getOvenSlotHeightForAngular__CachedResult = null;
            this.getOvenSlotHeightForAngular__update();
        }
        return this.getOvenSlotHeightForAngular__CachedResult;
    }

    public getOvenSlotHeightForAngular__update(): void {
        
        Promise.resolve(this.getOvenSlotHeightForAngular(
            this.createDomainObserverRegisterFunction('getOvenSlotHeightForAngular__update' + this.computeHash([]), () => this.getOvenSlotHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOvenSlotHeightForAngular__update' + this.computeHash([]), () => this.getOvenSlotHeightForAngular__update())
        )).then(__v => this.getOvenSlotHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOvenSlotHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOvenSlotHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getOvenCellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getOvenCellA_12(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getOvenCellAForAngular__CachedResult: Array<number> = undefined;
    public getOvenCellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenCellAForAngular__CachedResult === undefined) {
            this.getOvenCellAForAngular__CachedResult = null;
            this.getOvenCellAForAngular__update();
        }
        return this.getOvenCellAForAngular__CachedResult;
    }

    public getOvenCellAForAngular__update(): void {
        
        Promise.resolve(this.getOvenCellAForAngular(
            this.createDomainObserverRegisterFunction('getOvenCellAForAngular__update' + this.computeHash([]), () => this.getOvenCellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOvenCellAForAngular__update' + this.computeHash([]), () => this.getOvenCellAForAngular__update())
        )).then(__v => this.getOvenCellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getOvenCellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getOvenCellA(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getFlowGridX(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        const val_$: Array<string> = (await GemListUtil.toArraySync(await this.getFlowGridX_0(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getFlowGridXForAngular__CachedResult: Array<string> = undefined;
    public getFlowGridXForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowGridXForAngular__CachedResult === undefined) {
            this.getFlowGridXForAngular__CachedResult = null;
            this.getFlowGridXForAngular__update();
        }
        return this.getFlowGridXForAngular__CachedResult;
    }

    public getFlowGridXForAngular__update(): void {
        
        Promise.resolve(this.getFlowGridXForAngular(
            this.createDomainObserverRegisterFunction('getFlowGridXForAngular__update' + this.computeHash([]), () => this.getFlowGridXForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFlowGridXForAngular__update' + this.computeHash([]), () => this.getFlowGridXForAngular__update())
        )).then(__v => this.getFlowGridXForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getFlowGridXForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getFlowGridX(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getFlowGridY(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        const val_$: Array<string> = (await GemListUtil.toArraySync(await this.getFlowGridY_1(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getFlowGridYForAngular__CachedResult: Array<string> = undefined;
    public getFlowGridYForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowGridYForAngular__CachedResult === undefined) {
            this.getFlowGridYForAngular__CachedResult = null;
            this.getFlowGridYForAngular__update();
        }
        return this.getFlowGridYForAngular__CachedResult;
    }

    public getFlowGridYForAngular__update(): void {
        
        Promise.resolve(this.getFlowGridYForAngular(
            this.createDomainObserverRegisterFunction('getFlowGridYForAngular__update' + this.computeHash([]), () => this.getFlowGridYForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFlowGridYForAngular__update' + this.computeHash([]), () => this.getFlowGridYForAngular__update())
        )).then(__v => this.getFlowGridYForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getFlowGridYForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getFlowGridY(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getFlowGridRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getFlowGridRowGapForAngular__CachedResult: string = undefined;
    public getFlowGridRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowGridRowGapForAngular__CachedResult === undefined) {
            this.getFlowGridRowGapForAngular__CachedResult = null;
            this.getFlowGridRowGapForAngular__update();
        }
        return this.getFlowGridRowGapForAngular__CachedResult;
    }

    public getFlowGridRowGapForAngular__update(): void {
        
        Promise.resolve(this.getFlowGridRowGapForAngular(
            this.createDomainObserverRegisterFunction('getFlowGridRowGapForAngular__update' + this.computeHash([]), () => this.getFlowGridRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFlowGridRowGapForAngular__update' + this.computeHash([]), () => this.getFlowGridRowGapForAngular__update())
        )).then(__v => this.getFlowGridRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFlowGridRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFlowGridRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFlowGridColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getFlowGridColGapForAngular__CachedResult: string = undefined;
    public getFlowGridColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowGridColGapForAngular__CachedResult === undefined) {
            this.getFlowGridColGapForAngular__CachedResult = null;
            this.getFlowGridColGapForAngular__update();
        }
        return this.getFlowGridColGapForAngular__CachedResult;
    }

    public getFlowGridColGapForAngular__update(): void {
        
        Promise.resolve(this.getFlowGridColGapForAngular(
            this.createDomainObserverRegisterFunction('getFlowGridColGapForAngular__update' + this.computeHash([]), () => this.getFlowGridColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFlowGridColGapForAngular__update' + this.computeHash([]), () => this.getFlowGridColGapForAngular__update())
        )).then(__v => this.getFlowGridColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFlowGridColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFlowGridColGap(__regObsToDomainObj, __regObsToStateVar);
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

    public async getIt7Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSelection(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt7IterableForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getIt7IterableForAngular__ChangeDetection(): Array<MonitoringMachine> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt7Iterable(__regObsToDomainObj, __regObsToStateVar)))));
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

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSortingLine()));
            for(let index = 0; index < array.length; index++) {
                let sorting = array[index];
                {
                }
            }
        }
    }

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getFirstGripper()));
            for(let index = 0; index < array.length; index++) {
                let gripper1 = array[index];
                {
                }
            }
        }
    }

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getBelt()));
            for(let index = 0; index < array.length; index++) {
                let belt = array[index];
                {
                }
            }
        }
    }

    async initIt4Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSecondGripper()));
            for(let index = 0; index < array.length; index++) {
                let gripper2 = array[index];
                {
                }
            }
        }
    }

    async initIt5Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getHighBay()));
            for(let index = 0; index < array.length; index++) {
                let highBay = array[index];
                {
                }
            }
        }
    }

    async initIt6Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getOven()));
            for(let index = 0; index < array.length; index++) {
                let oven = array[index];
                {
                }
            }
        }
    }

    async initIt7Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSelection()));
            for(let index = 0; index < array.length; index++) {
                let selectedMachine = array[index];
                {
                }
            }
        }
    }

    async initOvenCellA_12() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(7)>0);
        /* add */(tmp_$.push(3)>0);
        this.ovenCellA_12 = tmp_$;
        await this.initIt6Iterable();
        await this.initIt7Iterable();
    }

    async initOvenLinksCellA_11() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(7)>0);
        /* add */(tmp_$.push(2)>0);
        this.ovenLinksCellA_11 = tmp_$;
        await this.initOvenCellA_12();
    }

    async initHighBayCellA_10() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(9)>0);
        /* add */(tmp_$.push(1)>0);
        this.highBayCellA_10 = tmp_$;
        await this.initIt5Iterable();
        await this.initOvenLinksCellA_11();
    }

    async initGripper2ToHighBayCellA_9() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(8)>0);
        /* add */(tmp_$.push(1)>0);
        this.gripper2ToHighBayCellA_9 = tmp_$;
        await this.initHighBayCellA_10();
    }

    async initGripper2CellA_8() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(7)>0);
        /* add */(tmp_$.push(1)>0);
        this.gripper2CellA_8 = tmp_$;
        await this.initIt4Iterable();
        await this.initGripper2ToHighBayCellA_9();
    }

    async initBeltToGripper2CellA_7() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(6)>0);
        /* add */(tmp_$.push(1)>0);
        this.beltToGripper2CellA_7 = tmp_$;
        await this.initGripper2CellA_8();
    }

    async initBeltCellA_6() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(5)>0);
        /* add */(tmp_$.push(1)>0);
        this.beltCellA_6 = tmp_$;
        await this.initIt3Iterable();
        await this.initBeltToGripper2CellA_7();
    }

    async initGripper1ToBeltCellA_5() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(4)>0);
        /* add */(tmp_$.push(1)>0);
        this.gripper1ToBeltCellA_5 = tmp_$;
        await this.initBeltCellA_6();
    }

    async initGripper1CellA_4() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(3)>0);
        /* add */(tmp_$.push(1)>0);
        this.gripper1CellA_4 = tmp_$;
        await this.initIt2Iterable();
        await this.initGripper1ToBeltCellA_5();
    }

    async initSortingToGripper1CellA_3() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(2)>0);
        /* add */(tmp_$.push(1)>0);
        this.sortingToGripper1CellA_3 = tmp_$;
        await this.initGripper1CellA_4();
    }

    async initSortingCellA_2() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(1)>0);
        /* add */(tmp_$.push(1)>0);
        this.sortingCellA_2 = tmp_$;
        await this.initIt1Iterable();
        await this.initSortingToGripper1CellA_3();
    }

    async initFlowGridY_1() {
        const tmp_$: Array<string> = <any>([]);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        this.flowGridY_1 = tmp_$;
        await this.initSortingCellA_2();
    }

    async initFlowGridX_0() {
        const tmp_$: Array<string> = <any>([]);
        /* add */(tmp_$.push("minmax(9.5rem, 1fr)")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("minmax(9.5rem, 1fr)")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("minmax(9.5rem, 1fr)")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("minmax(9.5rem, 1fr)")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("minmax(9.5rem, 1fr)")>0);
        this.flowGridX_0 = tmp_$;
        await this.initFlowGridY_1();
    }

    async initSelectedTopic() {
        if (!this._selectedTopicSetExternally){
        }
        await this.initFlowGridX_0();
    }

    async initDetailsOpen() {
        if (!this._detailsOpenSetExternally){
        }
        await this.initSelectedTopic();
    }

    async initMachines() {
        if (!this._machinesSetExternally){
            this.setMachinesInternal((await GemListUtil.toArraySync((await DtpsManager.getMonitoringMachineList()))));
        }
        await this.initDetailsOpen();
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
MachineFlowTOP["__class"] = "gui.monitoring.MachineFlowTOP";
MachineFlowTOP["__interfaces"] = ["dtps.DtpsObserver"];




