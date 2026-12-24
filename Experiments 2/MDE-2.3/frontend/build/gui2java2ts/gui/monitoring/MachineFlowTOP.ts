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

    /*private*/ _selectedId: number;

    _selectedIdSetExternally: boolean;

    lineGridX_0: Array<string>;

    lineGridY_1: Array<string>;

    sortingCellA_2: Array<number>;

    sortingToGripperCellA_3: Array<number>;

    firstGripperCellA_4: Array<number>;

    gripperToBeltCellA_5: Array<number>;

    beltCellA_6: Array<number>;

    beltToGripperCellA_7: Array<number>;

    secondGripperCellA_8: Array<number>;

    gripperToStorageCellA_9: Array<number>;

    highBayCellA_10: Array<number>;

    verticalCellA_11: Array<number>;

    multiProcessingCellA_12: Array<number>;

    public constructor() {
        super();
        if (this._machines === undefined) { this._machines = null; }
        this._machinesSetExternally = false;
        if (this._detailsOpen === undefined) { this._detailsOpen = null; }
        this._detailsOpenSetExternally = false;
        if (this._selectedId === undefined) { this._selectedId = null; }
        this._selectedIdSetExternally = false;
        if (this.lineGridX_0 === undefined) { this.lineGridX_0 = null; }
        if (this.lineGridY_1 === undefined) { this.lineGridY_1 = null; }
        if (this.sortingCellA_2 === undefined) { this.sortingCellA_2 = null; }
        if (this.sortingToGripperCellA_3 === undefined) { this.sortingToGripperCellA_3 = null; }
        if (this.firstGripperCellA_4 === undefined) { this.firstGripperCellA_4 = null; }
        if (this.gripperToBeltCellA_5 === undefined) { this.gripperToBeltCellA_5 = null; }
        if (this.beltCellA_6 === undefined) { this.beltCellA_6 = null; }
        if (this.beltToGripperCellA_7 === undefined) { this.beltToGripperCellA_7 = null; }
        if (this.secondGripperCellA_8 === undefined) { this.secondGripperCellA_8 = null; }
        if (this.gripperToStorageCellA_9 === undefined) { this.gripperToStorageCellA_9 = null; }
        if (this.highBayCellA_10 === undefined) { this.highBayCellA_10 = null; }
        if (this.verticalCellA_11 === undefined) { this.verticalCellA_11 = null; }
        if (this.multiProcessingCellA_12 === undefined) { this.multiProcessingCellA_12 = null; }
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
        
        ComponentObserverManager.callStateVariableObserver("_selectedId", "gui.monitoring.MachineFlow" + this.uniqueIdentifier);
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

    public getLineGridX_0(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return this.lineGridX_0;
    }

    private getLineGridX_0ForAngular__CachedResult: Array<string> = undefined;
    public getLineGridX_0ForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineGridX_0ForAngular__CachedResult === undefined) {
            this.getLineGridX_0ForAngular__CachedResult = null;
            this.getLineGridX_0ForAngular__update();
        }
        return this.getLineGridX_0ForAngular__CachedResult;
    }

    public getLineGridX_0ForAngular__update(): void {
        
        Promise.resolve(this.getLineGridX_0ForAngular(
            this.createDomainObserverRegisterFunction('getLineGridX_0ForAngular__update' + this.computeHash([]), () => this.getLineGridX_0ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineGridX_0ForAngular__update' + this.computeHash([]), () => this.getLineGridX_0ForAngular__update())
        )).then(__v => this.getLineGridX_0ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLineGridX_0ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getLineGridX_0(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getLineGridY_1(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return this.lineGridY_1;
    }

    private getLineGridY_1ForAngular__CachedResult: Array<string> = undefined;
    public getLineGridY_1ForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineGridY_1ForAngular__CachedResult === undefined) {
            this.getLineGridY_1ForAngular__CachedResult = null;
            this.getLineGridY_1ForAngular__update();
        }
        return this.getLineGridY_1ForAngular__CachedResult;
    }

    public getLineGridY_1ForAngular__update(): void {
        
        Promise.resolve(this.getLineGridY_1ForAngular(
            this.createDomainObserverRegisterFunction('getLineGridY_1ForAngular__update' + this.computeHash([]), () => this.getLineGridY_1ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineGridY_1ForAngular__update' + this.computeHash([]), () => this.getLineGridY_1ForAngular__update())
        )).then(__v => this.getLineGridY_1ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLineGridY_1ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getLineGridY_1(__regObsToDomainObj, __regObsToStateVar)))));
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

    public async getSortingLine(val_$_$0: Array<MonitoringMachine>, 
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

    public getStateName(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getFlowNode2MachineName(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getFlowNode2MachineNameForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getFlowNode2MachineNameForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowNode2MachineNameForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getFlowNode2MachineNameForAngular__CachedResult.set([m.getGemId()], null);
            this.getFlowNode2MachineNameForAngular__update(m);
        }
        return this.getFlowNode2MachineNameForAngular__CachedResult.get([m.getGemId()]);
    }

    public getFlowNode2MachineNameForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getFlowNode2MachineNameForAngular(m,
            this.createDomainObserverRegisterFunction('getFlowNode2MachineNameForAngular__update' + this.computeHash([m]), () => this.getFlowNode2MachineNameForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getFlowNode2MachineNameForAngular__update' + this.computeHash([m]), () => this.getFlowNode2MachineNameForAngular__update(m))
        )).then(__v => this.getFlowNode2MachineNameForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getFlowNode2MachineNameForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getFlowNode2MachineName(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public getFlowNode2State(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getStateName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getFlowNode2StateForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getFlowNode2StateForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowNode2StateForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getFlowNode2StateForAngular__CachedResult.set([m.getGemId()], null);
            this.getFlowNode2StateForAngular__update(m);
        }
        return this.getFlowNode2StateForAngular__CachedResult.get([m.getGemId()]);
    }

    public getFlowNode2StateForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getFlowNode2StateForAngular(m,
            this.createDomainObserverRegisterFunction('getFlowNode2StateForAngular__update' + this.computeHash([m]), () => this.getFlowNode2StateForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getFlowNode2StateForAngular__update' + this.computeHash([m]), () => this.getFlowNode2StateForAngular__update(m))
        )).then(__v => this.getFlowNode2StateForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getFlowNode2StateForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getFlowNode2State(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public sortingButtonLeftClick(event_$: void, m: MonitoringMachine) {
        if (this.openDetails(m) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails(m));
        }
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSortingLine((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToDomainObj, __regObsToStateVar)));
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
        const val_$: string = "fit-content";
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

    public getSortingToGripperCellA_3(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.sortingToGripperCellA_3;
    }

    private getSortingToGripperCellA_3ForAngular__CachedResult: Array<number> = undefined;
    public getSortingToGripperCellA_3ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingToGripperCellA_3ForAngular__CachedResult === undefined) {
            this.getSortingToGripperCellA_3ForAngular__CachedResult = null;
            this.getSortingToGripperCellA_3ForAngular__update();
        }
        return this.getSortingToGripperCellA_3ForAngular__CachedResult;
    }

    public getSortingToGripperCellA_3ForAngular__update(): void {
        
        Promise.resolve(this.getSortingToGripperCellA_3ForAngular(
            this.createDomainObserverRegisterFunction('getSortingToGripperCellA_3ForAngular__update' + this.computeHash([]), () => this.getSortingToGripperCellA_3ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingToGripperCellA_3ForAngular__update' + this.computeHash([]), () => this.getSortingToGripperCellA_3ForAngular__update())
        )).then(__v => this.getSortingToGripperCellA_3ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSortingToGripperCellA_3ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSortingToGripperCellA_3(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSortingToGripperArrowName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_forward";
        return val_$;
    }

    private getSortingToGripperArrowNameForAngular__CachedResult: string = undefined;
    public getSortingToGripperArrowNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingToGripperArrowNameForAngular__CachedResult === undefined) {
            this.getSortingToGripperArrowNameForAngular__CachedResult = null;
            this.getSortingToGripperArrowNameForAngular__update();
        }
        return this.getSortingToGripperArrowNameForAngular__CachedResult;
    }

    public getSortingToGripperArrowNameForAngular__update(): void {
        
        Promise.resolve(this.getSortingToGripperArrowNameForAngular(
            this.createDomainObserverRegisterFunction('getSortingToGripperArrowNameForAngular__update' + this.computeHash([]), () => this.getSortingToGripperArrowNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingToGripperArrowNameForAngular__update' + this.computeHash([]), () => this.getSortingToGripperArrowNameForAngular__update())
        )).then(__v => this.getSortingToGripperArrowNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingToGripperArrowNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingToGripperArrowName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingToGripperSlotHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getSortingToGripperSlotHeightForAngular__CachedResult: string = undefined;
    public getSortingToGripperSlotHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingToGripperSlotHeightForAngular__CachedResult === undefined) {
            this.getSortingToGripperSlotHeightForAngular__CachedResult = null;
            this.getSortingToGripperSlotHeightForAngular__update();
        }
        return this.getSortingToGripperSlotHeightForAngular__CachedResult;
    }

    public getSortingToGripperSlotHeightForAngular__update(): void {
        
        Promise.resolve(this.getSortingToGripperSlotHeightForAngular(
            this.createDomainObserverRegisterFunction('getSortingToGripperSlotHeightForAngular__update' + this.computeHash([]), () => this.getSortingToGripperSlotHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingToGripperSlotHeightForAngular__update' + this.computeHash([]), () => this.getSortingToGripperSlotHeightForAngular__update())
        )).then(__v => this.getSortingToGripperSlotHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingToGripperSlotHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingToGripperSlotHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingToGripperSlotVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getSortingToGripperSlotVAlignForAngular__CachedResult: string = undefined;
    public getSortingToGripperSlotVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingToGripperSlotVAlignForAngular__CachedResult === undefined) {
            this.getSortingToGripperSlotVAlignForAngular__CachedResult = null;
            this.getSortingToGripperSlotVAlignForAngular__update();
        }
        return this.getSortingToGripperSlotVAlignForAngular__CachedResult;
    }

    public getSortingToGripperSlotVAlignForAngular__update(): void {
        
        Promise.resolve(this.getSortingToGripperSlotVAlignForAngular(
            this.createDomainObserverRegisterFunction('getSortingToGripperSlotVAlignForAngular__update' + this.computeHash([]), () => this.getSortingToGripperSlotVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingToGripperSlotVAlignForAngular__update' + this.computeHash([]), () => this.getSortingToGripperSlotVAlignForAngular__update())
        )).then(__v => this.getSortingToGripperSlotVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingToGripperSlotVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingToGripperSlotVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingToGripperSlotHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getSortingToGripperSlotHAlignForAngular__CachedResult: string = undefined;
    public getSortingToGripperSlotHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingToGripperSlotHAlignForAngular__CachedResult === undefined) {
            this.getSortingToGripperSlotHAlignForAngular__CachedResult = null;
            this.getSortingToGripperSlotHAlignForAngular__update();
        }
        return this.getSortingToGripperSlotHAlignForAngular__CachedResult;
    }

    public getSortingToGripperSlotHAlignForAngular__update(): void {
        
        Promise.resolve(this.getSortingToGripperSlotHAlignForAngular(
            this.createDomainObserverRegisterFunction('getSortingToGripperSlotHAlignForAngular__update' + this.computeHash([]), () => this.getSortingToGripperSlotHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingToGripperSlotHAlignForAngular__update' + this.computeHash([]), () => this.getSortingToGripperSlotHAlignForAngular__update())
        )).then(__v => this.getSortingToGripperSlotHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingToGripperSlotHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingToGripperSlotHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSortingToGripperCellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getSortingToGripperCellA_3(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getSortingToGripperCellAForAngular__CachedResult: Array<number> = undefined;
    public getSortingToGripperCellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingToGripperCellAForAngular__CachedResult === undefined) {
            this.getSortingToGripperCellAForAngular__CachedResult = null;
            this.getSortingToGripperCellAForAngular__update();
        }
        return this.getSortingToGripperCellAForAngular__CachedResult;
    }

    public getSortingToGripperCellAForAngular__update(): void {
        
        Promise.resolve(this.getSortingToGripperCellAForAngular(
            this.createDomainObserverRegisterFunction('getSortingToGripperCellAForAngular__update' + this.computeHash([]), () => this.getSortingToGripperCellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingToGripperCellAForAngular__update' + this.computeHash([]), () => this.getSortingToGripperCellAForAngular__update())
        )).then(__v => this.getSortingToGripperCellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSortingToGripperCellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSortingToGripperCellA(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getFirstGripperCellA_4(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.firstGripperCellA_4;
    }

    private getFirstGripperCellA_4ForAngular__CachedResult: Array<number> = undefined;
    public getFirstGripperCellA_4ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFirstGripperCellA_4ForAngular__CachedResult === undefined) {
            this.getFirstGripperCellA_4ForAngular__CachedResult = null;
            this.getFirstGripperCellA_4ForAngular__update();
        }
        return this.getFirstGripperCellA_4ForAngular__CachedResult;
    }

    public getFirstGripperCellA_4ForAngular__update(): void {
        
        Promise.resolve(this.getFirstGripperCellA_4ForAngular(
            this.createDomainObserverRegisterFunction('getFirstGripperCellA_4ForAngular__update' + this.computeHash([]), () => this.getFirstGripperCellA_4ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFirstGripperCellA_4ForAngular__update' + this.computeHash([]), () => this.getFirstGripperCellA_4ForAngular__update())
        )).then(__v => this.getFirstGripperCellA_4ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getFirstGripperCellA_4ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getFirstGripperCellA_4(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getFirstGripper(val_$_$0: Array<MonitoringMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public getFlowNode4MachineName(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getFlowNode4MachineNameForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getFlowNode4MachineNameForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowNode4MachineNameForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getFlowNode4MachineNameForAngular__CachedResult.set([m.getGemId()], null);
            this.getFlowNode4MachineNameForAngular__update(m);
        }
        return this.getFlowNode4MachineNameForAngular__CachedResult.get([m.getGemId()]);
    }

    public getFlowNode4MachineNameForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getFlowNode4MachineNameForAngular(m,
            this.createDomainObserverRegisterFunction('getFlowNode4MachineNameForAngular__update' + this.computeHash([m]), () => this.getFlowNode4MachineNameForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getFlowNode4MachineNameForAngular__update' + this.computeHash([m]), () => this.getFlowNode4MachineNameForAngular__update(m))
        )).then(__v => this.getFlowNode4MachineNameForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getFlowNode4MachineNameForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getFlowNode4MachineName(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public getFlowNode4State(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getStateName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getFlowNode4StateForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getFlowNode4StateForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowNode4StateForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getFlowNode4StateForAngular__CachedResult.set([m.getGemId()], null);
            this.getFlowNode4StateForAngular__update(m);
        }
        return this.getFlowNode4StateForAngular__CachedResult.get([m.getGemId()]);
    }

    public getFlowNode4StateForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getFlowNode4StateForAngular(m,
            this.createDomainObserverRegisterFunction('getFlowNode4StateForAngular__update' + this.computeHash([m]), () => this.getFlowNode4StateForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getFlowNode4StateForAngular__update' + this.computeHash([m]), () => this.getFlowNode4StateForAngular__update(m))
        )).then(__v => this.getFlowNode4StateForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getFlowNode4StateForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getFlowNode4State(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public firstGripperButtonLeftClick(event_$: void, m: MonitoringMachine) {
        if (this.openDetails(m) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails(m));
        }
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getFirstGripper((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToDomainObj, __regObsToStateVar)));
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

    public getFirstGripperSlotHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getFirstGripperSlotHeightForAngular__CachedResult: string = undefined;
    public getFirstGripperSlotHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFirstGripperSlotHeightForAngular__CachedResult === undefined) {
            this.getFirstGripperSlotHeightForAngular__CachedResult = null;
            this.getFirstGripperSlotHeightForAngular__update();
        }
        return this.getFirstGripperSlotHeightForAngular__CachedResult;
    }

    public getFirstGripperSlotHeightForAngular__update(): void {
        
        Promise.resolve(this.getFirstGripperSlotHeightForAngular(
            this.createDomainObserverRegisterFunction('getFirstGripperSlotHeightForAngular__update' + this.computeHash([]), () => this.getFirstGripperSlotHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFirstGripperSlotHeightForAngular__update' + this.computeHash([]), () => this.getFirstGripperSlotHeightForAngular__update())
        )).then(__v => this.getFirstGripperSlotHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFirstGripperSlotHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFirstGripperSlotHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getFirstGripperCellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getFirstGripperCellA_4(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getFirstGripperCellAForAngular__CachedResult: Array<number> = undefined;
    public getFirstGripperCellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFirstGripperCellAForAngular__CachedResult === undefined) {
            this.getFirstGripperCellAForAngular__CachedResult = null;
            this.getFirstGripperCellAForAngular__update();
        }
        return this.getFirstGripperCellAForAngular__CachedResult;
    }

    public getFirstGripperCellAForAngular__update(): void {
        
        Promise.resolve(this.getFirstGripperCellAForAngular(
            this.createDomainObserverRegisterFunction('getFirstGripperCellAForAngular__update' + this.computeHash([]), () => this.getFirstGripperCellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFirstGripperCellAForAngular__update' + this.computeHash([]), () => this.getFirstGripperCellAForAngular__update())
        )).then(__v => this.getFirstGripperCellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getFirstGripperCellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getFirstGripperCellA(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGripperToBeltCellA_5(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gripperToBeltCellA_5;
    }

    private getGripperToBeltCellA_5ForAngular__CachedResult: Array<number> = undefined;
    public getGripperToBeltCellA_5ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperToBeltCellA_5ForAngular__CachedResult === undefined) {
            this.getGripperToBeltCellA_5ForAngular__CachedResult = null;
            this.getGripperToBeltCellA_5ForAngular__update();
        }
        return this.getGripperToBeltCellA_5ForAngular__CachedResult;
    }

    public getGripperToBeltCellA_5ForAngular__update(): void {
        
        Promise.resolve(this.getGripperToBeltCellA_5ForAngular(
            this.createDomainObserverRegisterFunction('getGripperToBeltCellA_5ForAngular__update' + this.computeHash([]), () => this.getGripperToBeltCellA_5ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperToBeltCellA_5ForAngular__update' + this.computeHash([]), () => this.getGripperToBeltCellA_5ForAngular__update())
        )).then(__v => this.getGripperToBeltCellA_5ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGripperToBeltCellA_5ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGripperToBeltCellA_5(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGripperToBeltArrowName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_forward";
        return val_$;
    }

    private getGripperToBeltArrowNameForAngular__CachedResult: string = undefined;
    public getGripperToBeltArrowNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperToBeltArrowNameForAngular__CachedResult === undefined) {
            this.getGripperToBeltArrowNameForAngular__CachedResult = null;
            this.getGripperToBeltArrowNameForAngular__update();
        }
        return this.getGripperToBeltArrowNameForAngular__CachedResult;
    }

    public getGripperToBeltArrowNameForAngular__update(): void {
        
        Promise.resolve(this.getGripperToBeltArrowNameForAngular(
            this.createDomainObserverRegisterFunction('getGripperToBeltArrowNameForAngular__update' + this.computeHash([]), () => this.getGripperToBeltArrowNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperToBeltArrowNameForAngular__update' + this.computeHash([]), () => this.getGripperToBeltArrowNameForAngular__update())
        )).then(__v => this.getGripperToBeltArrowNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripperToBeltArrowNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripperToBeltArrowName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGripperToBeltSlotHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getGripperToBeltSlotHeightForAngular__CachedResult: string = undefined;
    public getGripperToBeltSlotHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperToBeltSlotHeightForAngular__CachedResult === undefined) {
            this.getGripperToBeltSlotHeightForAngular__CachedResult = null;
            this.getGripperToBeltSlotHeightForAngular__update();
        }
        return this.getGripperToBeltSlotHeightForAngular__CachedResult;
    }

    public getGripperToBeltSlotHeightForAngular__update(): void {
        
        Promise.resolve(this.getGripperToBeltSlotHeightForAngular(
            this.createDomainObserverRegisterFunction('getGripperToBeltSlotHeightForAngular__update' + this.computeHash([]), () => this.getGripperToBeltSlotHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperToBeltSlotHeightForAngular__update' + this.computeHash([]), () => this.getGripperToBeltSlotHeightForAngular__update())
        )).then(__v => this.getGripperToBeltSlotHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripperToBeltSlotHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripperToBeltSlotHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGripperToBeltSlotVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getGripperToBeltSlotVAlignForAngular__CachedResult: string = undefined;
    public getGripperToBeltSlotVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperToBeltSlotVAlignForAngular__CachedResult === undefined) {
            this.getGripperToBeltSlotVAlignForAngular__CachedResult = null;
            this.getGripperToBeltSlotVAlignForAngular__update();
        }
        return this.getGripperToBeltSlotVAlignForAngular__CachedResult;
    }

    public getGripperToBeltSlotVAlignForAngular__update(): void {
        
        Promise.resolve(this.getGripperToBeltSlotVAlignForAngular(
            this.createDomainObserverRegisterFunction('getGripperToBeltSlotVAlignForAngular__update' + this.computeHash([]), () => this.getGripperToBeltSlotVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperToBeltSlotVAlignForAngular__update' + this.computeHash([]), () => this.getGripperToBeltSlotVAlignForAngular__update())
        )).then(__v => this.getGripperToBeltSlotVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripperToBeltSlotVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripperToBeltSlotVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGripperToBeltSlotHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getGripperToBeltSlotHAlignForAngular__CachedResult: string = undefined;
    public getGripperToBeltSlotHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperToBeltSlotHAlignForAngular__CachedResult === undefined) {
            this.getGripperToBeltSlotHAlignForAngular__CachedResult = null;
            this.getGripperToBeltSlotHAlignForAngular__update();
        }
        return this.getGripperToBeltSlotHAlignForAngular__CachedResult;
    }

    public getGripperToBeltSlotHAlignForAngular__update(): void {
        
        Promise.resolve(this.getGripperToBeltSlotHAlignForAngular(
            this.createDomainObserverRegisterFunction('getGripperToBeltSlotHAlignForAngular__update' + this.computeHash([]), () => this.getGripperToBeltSlotHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperToBeltSlotHAlignForAngular__update' + this.computeHash([]), () => this.getGripperToBeltSlotHAlignForAngular__update())
        )).then(__v => this.getGripperToBeltSlotHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripperToBeltSlotHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripperToBeltSlotHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGripperToBeltCellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGripperToBeltCellA_5(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGripperToBeltCellAForAngular__CachedResult: Array<number> = undefined;
    public getGripperToBeltCellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperToBeltCellAForAngular__CachedResult === undefined) {
            this.getGripperToBeltCellAForAngular__CachedResult = null;
            this.getGripperToBeltCellAForAngular__update();
        }
        return this.getGripperToBeltCellAForAngular__CachedResult;
    }

    public getGripperToBeltCellAForAngular__update(): void {
        
        Promise.resolve(this.getGripperToBeltCellAForAngular(
            this.createDomainObserverRegisterFunction('getGripperToBeltCellAForAngular__update' + this.computeHash([]), () => this.getGripperToBeltCellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperToBeltCellAForAngular__update' + this.computeHash([]), () => this.getGripperToBeltCellAForAngular__update())
        )).then(__v => this.getGripperToBeltCellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGripperToBeltCellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGripperToBeltCellA(__regObsToDomainObj, __regObsToStateVar)))));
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

    public async getConveyorBelt(val_$_$0: Array<MonitoringMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public getFlowNode6MachineName(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getFlowNode6MachineNameForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getFlowNode6MachineNameForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowNode6MachineNameForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getFlowNode6MachineNameForAngular__CachedResult.set([m.getGemId()], null);
            this.getFlowNode6MachineNameForAngular__update(m);
        }
        return this.getFlowNode6MachineNameForAngular__CachedResult.get([m.getGemId()]);
    }

    public getFlowNode6MachineNameForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getFlowNode6MachineNameForAngular(m,
            this.createDomainObserverRegisterFunction('getFlowNode6MachineNameForAngular__update' + this.computeHash([m]), () => this.getFlowNode6MachineNameForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getFlowNode6MachineNameForAngular__update' + this.computeHash([m]), () => this.getFlowNode6MachineNameForAngular__update(m))
        )).then(__v => this.getFlowNode6MachineNameForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getFlowNode6MachineNameForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getFlowNode6MachineName(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public getFlowNode6State(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getStateName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getFlowNode6StateForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getFlowNode6StateForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowNode6StateForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getFlowNode6StateForAngular__CachedResult.set([m.getGemId()], null);
            this.getFlowNode6StateForAngular__update(m);
        }
        return this.getFlowNode6StateForAngular__CachedResult.get([m.getGemId()]);
    }

    public getFlowNode6StateForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getFlowNode6StateForAngular(m,
            this.createDomainObserverRegisterFunction('getFlowNode6StateForAngular__update' + this.computeHash([m]), () => this.getFlowNode6StateForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getFlowNode6StateForAngular__update' + this.computeHash([m]), () => this.getFlowNode6StateForAngular__update(m))
        )).then(__v => this.getFlowNode6StateForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getFlowNode6StateForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getFlowNode6State(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public beltButtonLeftClick(event_$: void, m: MonitoringMachine) {
        if (this.openDetails(m) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails(m));
        }
    }

    public async getIt5Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getConveyorBelt((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToDomainObj, __regObsToStateVar)));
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

    public getBeltSlotHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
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

    public getBeltToGripperCellA_7(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.beltToGripperCellA_7;
    }

    private getBeltToGripperCellA_7ForAngular__CachedResult: Array<number> = undefined;
    public getBeltToGripperCellA_7ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltToGripperCellA_7ForAngular__CachedResult === undefined) {
            this.getBeltToGripperCellA_7ForAngular__CachedResult = null;
            this.getBeltToGripperCellA_7ForAngular__update();
        }
        return this.getBeltToGripperCellA_7ForAngular__CachedResult;
    }

    public getBeltToGripperCellA_7ForAngular__update(): void {
        
        Promise.resolve(this.getBeltToGripperCellA_7ForAngular(
            this.createDomainObserverRegisterFunction('getBeltToGripperCellA_7ForAngular__update' + this.computeHash([]), () => this.getBeltToGripperCellA_7ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltToGripperCellA_7ForAngular__update' + this.computeHash([]), () => this.getBeltToGripperCellA_7ForAngular__update())
        )).then(__v => this.getBeltToGripperCellA_7ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getBeltToGripperCellA_7ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getBeltToGripperCellA_7(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getBeltToGripperArrowName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_forward";
        return val_$;
    }

    private getBeltToGripperArrowNameForAngular__CachedResult: string = undefined;
    public getBeltToGripperArrowNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltToGripperArrowNameForAngular__CachedResult === undefined) {
            this.getBeltToGripperArrowNameForAngular__CachedResult = null;
            this.getBeltToGripperArrowNameForAngular__update();
        }
        return this.getBeltToGripperArrowNameForAngular__CachedResult;
    }

    public getBeltToGripperArrowNameForAngular__update(): void {
        
        Promise.resolve(this.getBeltToGripperArrowNameForAngular(
            this.createDomainObserverRegisterFunction('getBeltToGripperArrowNameForAngular__update' + this.computeHash([]), () => this.getBeltToGripperArrowNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltToGripperArrowNameForAngular__update' + this.computeHash([]), () => this.getBeltToGripperArrowNameForAngular__update())
        )).then(__v => this.getBeltToGripperArrowNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBeltToGripperArrowNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBeltToGripperArrowName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBeltToGripperSlotHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getBeltToGripperSlotHeightForAngular__CachedResult: string = undefined;
    public getBeltToGripperSlotHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltToGripperSlotHeightForAngular__CachedResult === undefined) {
            this.getBeltToGripperSlotHeightForAngular__CachedResult = null;
            this.getBeltToGripperSlotHeightForAngular__update();
        }
        return this.getBeltToGripperSlotHeightForAngular__CachedResult;
    }

    public getBeltToGripperSlotHeightForAngular__update(): void {
        
        Promise.resolve(this.getBeltToGripperSlotHeightForAngular(
            this.createDomainObserverRegisterFunction('getBeltToGripperSlotHeightForAngular__update' + this.computeHash([]), () => this.getBeltToGripperSlotHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltToGripperSlotHeightForAngular__update' + this.computeHash([]), () => this.getBeltToGripperSlotHeightForAngular__update())
        )).then(__v => this.getBeltToGripperSlotHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBeltToGripperSlotHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBeltToGripperSlotHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBeltToGripperSlotVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getBeltToGripperSlotVAlignForAngular__CachedResult: string = undefined;
    public getBeltToGripperSlotVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltToGripperSlotVAlignForAngular__CachedResult === undefined) {
            this.getBeltToGripperSlotVAlignForAngular__CachedResult = null;
            this.getBeltToGripperSlotVAlignForAngular__update();
        }
        return this.getBeltToGripperSlotVAlignForAngular__CachedResult;
    }

    public getBeltToGripperSlotVAlignForAngular__update(): void {
        
        Promise.resolve(this.getBeltToGripperSlotVAlignForAngular(
            this.createDomainObserverRegisterFunction('getBeltToGripperSlotVAlignForAngular__update' + this.computeHash([]), () => this.getBeltToGripperSlotVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltToGripperSlotVAlignForAngular__update' + this.computeHash([]), () => this.getBeltToGripperSlotVAlignForAngular__update())
        )).then(__v => this.getBeltToGripperSlotVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBeltToGripperSlotVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBeltToGripperSlotVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBeltToGripperSlotHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getBeltToGripperSlotHAlignForAngular__CachedResult: string = undefined;
    public getBeltToGripperSlotHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltToGripperSlotHAlignForAngular__CachedResult === undefined) {
            this.getBeltToGripperSlotHAlignForAngular__CachedResult = null;
            this.getBeltToGripperSlotHAlignForAngular__update();
        }
        return this.getBeltToGripperSlotHAlignForAngular__CachedResult;
    }

    public getBeltToGripperSlotHAlignForAngular__update(): void {
        
        Promise.resolve(this.getBeltToGripperSlotHAlignForAngular(
            this.createDomainObserverRegisterFunction('getBeltToGripperSlotHAlignForAngular__update' + this.computeHash([]), () => this.getBeltToGripperSlotHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltToGripperSlotHAlignForAngular__update' + this.computeHash([]), () => this.getBeltToGripperSlotHAlignForAngular__update())
        )).then(__v => this.getBeltToGripperSlotHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBeltToGripperSlotHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBeltToGripperSlotHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getBeltToGripperCellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getBeltToGripperCellA_7(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getBeltToGripperCellAForAngular__CachedResult: Array<number> = undefined;
    public getBeltToGripperCellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltToGripperCellAForAngular__CachedResult === undefined) {
            this.getBeltToGripperCellAForAngular__CachedResult = null;
            this.getBeltToGripperCellAForAngular__update();
        }
        return this.getBeltToGripperCellAForAngular__CachedResult;
    }

    public getBeltToGripperCellAForAngular__update(): void {
        
        Promise.resolve(this.getBeltToGripperCellAForAngular(
            this.createDomainObserverRegisterFunction('getBeltToGripperCellAForAngular__update' + this.computeHash([]), () => this.getBeltToGripperCellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltToGripperCellAForAngular__update' + this.computeHash([]), () => this.getBeltToGripperCellAForAngular__update())
        )).then(__v => this.getBeltToGripperCellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getBeltToGripperCellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getBeltToGripperCellA(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSecondGripperCellA_8(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.secondGripperCellA_8;
    }

    private getSecondGripperCellA_8ForAngular__CachedResult: Array<number> = undefined;
    public getSecondGripperCellA_8ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondGripperCellA_8ForAngular__CachedResult === undefined) {
            this.getSecondGripperCellA_8ForAngular__CachedResult = null;
            this.getSecondGripperCellA_8ForAngular__update();
        }
        return this.getSecondGripperCellA_8ForAngular__CachedResult;
    }

    public getSecondGripperCellA_8ForAngular__update(): void {
        
        Promise.resolve(this.getSecondGripperCellA_8ForAngular(
            this.createDomainObserverRegisterFunction('getSecondGripperCellA_8ForAngular__update' + this.computeHash([]), () => this.getSecondGripperCellA_8ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondGripperCellA_8ForAngular__update' + this.computeHash([]), () => this.getSecondGripperCellA_8ForAngular__update())
        )).then(__v => this.getSecondGripperCellA_8ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSecondGripperCellA_8ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSecondGripperCellA_8(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getSecondGripper(val_$_$0: Array<MonitoringMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public getFlowNode8MachineName(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getFlowNode8MachineNameForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getFlowNode8MachineNameForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowNode8MachineNameForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getFlowNode8MachineNameForAngular__CachedResult.set([m.getGemId()], null);
            this.getFlowNode8MachineNameForAngular__update(m);
        }
        return this.getFlowNode8MachineNameForAngular__CachedResult.get([m.getGemId()]);
    }

    public getFlowNode8MachineNameForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getFlowNode8MachineNameForAngular(m,
            this.createDomainObserverRegisterFunction('getFlowNode8MachineNameForAngular__update' + this.computeHash([m]), () => this.getFlowNode8MachineNameForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getFlowNode8MachineNameForAngular__update' + this.computeHash([m]), () => this.getFlowNode8MachineNameForAngular__update(m))
        )).then(__v => this.getFlowNode8MachineNameForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getFlowNode8MachineNameForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getFlowNode8MachineName(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public getFlowNode8State(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getStateName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getFlowNode8StateForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getFlowNode8StateForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowNode8StateForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getFlowNode8StateForAngular__CachedResult.set([m.getGemId()], null);
            this.getFlowNode8StateForAngular__update(m);
        }
        return this.getFlowNode8StateForAngular__CachedResult.get([m.getGemId()]);
    }

    public getFlowNode8StateForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getFlowNode8StateForAngular(m,
            this.createDomainObserverRegisterFunction('getFlowNode8StateForAngular__update' + this.computeHash([m]), () => this.getFlowNode8StateForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getFlowNode8StateForAngular__update' + this.computeHash([m]), () => this.getFlowNode8StateForAngular__update(m))
        )).then(__v => this.getFlowNode8StateForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getFlowNode8StateForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getFlowNode8State(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public secondGripperButtonLeftClick(event_$: void, m: MonitoringMachine) {
        if (this.openDetails(m) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails(m));
        }
    }

    public async getIt7Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSecondGripper((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToDomainObj, __regObsToStateVar)));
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

    public getSecondGripperSlotHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSecondGripperSlotHeightForAngular__CachedResult: string = undefined;
    public getSecondGripperSlotHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondGripperSlotHeightForAngular__CachedResult === undefined) {
            this.getSecondGripperSlotHeightForAngular__CachedResult = null;
            this.getSecondGripperSlotHeightForAngular__update();
        }
        return this.getSecondGripperSlotHeightForAngular__CachedResult;
    }

    public getSecondGripperSlotHeightForAngular__update(): void {
        
        Promise.resolve(this.getSecondGripperSlotHeightForAngular(
            this.createDomainObserverRegisterFunction('getSecondGripperSlotHeightForAngular__update' + this.computeHash([]), () => this.getSecondGripperSlotHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondGripperSlotHeightForAngular__update' + this.computeHash([]), () => this.getSecondGripperSlotHeightForAngular__update())
        )).then(__v => this.getSecondGripperSlotHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSecondGripperSlotHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSecondGripperSlotHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSecondGripperCellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getSecondGripperCellA_8(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getSecondGripperCellAForAngular__CachedResult: Array<number> = undefined;
    public getSecondGripperCellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondGripperCellAForAngular__CachedResult === undefined) {
            this.getSecondGripperCellAForAngular__CachedResult = null;
            this.getSecondGripperCellAForAngular__update();
        }
        return this.getSecondGripperCellAForAngular__CachedResult;
    }

    public getSecondGripperCellAForAngular__update(): void {
        
        Promise.resolve(this.getSecondGripperCellAForAngular(
            this.createDomainObserverRegisterFunction('getSecondGripperCellAForAngular__update' + this.computeHash([]), () => this.getSecondGripperCellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondGripperCellAForAngular__update' + this.computeHash([]), () => this.getSecondGripperCellAForAngular__update())
        )).then(__v => this.getSecondGripperCellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSecondGripperCellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSecondGripperCellA(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGripperToStorageCellA_9(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gripperToStorageCellA_9;
    }

    private getGripperToStorageCellA_9ForAngular__CachedResult: Array<number> = undefined;
    public getGripperToStorageCellA_9ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperToStorageCellA_9ForAngular__CachedResult === undefined) {
            this.getGripperToStorageCellA_9ForAngular__CachedResult = null;
            this.getGripperToStorageCellA_9ForAngular__update();
        }
        return this.getGripperToStorageCellA_9ForAngular__CachedResult;
    }

    public getGripperToStorageCellA_9ForAngular__update(): void {
        
        Promise.resolve(this.getGripperToStorageCellA_9ForAngular(
            this.createDomainObserverRegisterFunction('getGripperToStorageCellA_9ForAngular__update' + this.computeHash([]), () => this.getGripperToStorageCellA_9ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperToStorageCellA_9ForAngular__update' + this.computeHash([]), () => this.getGripperToStorageCellA_9ForAngular__update())
        )).then(__v => this.getGripperToStorageCellA_9ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGripperToStorageCellA_9ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGripperToStorageCellA_9(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGripperToStorageArrowName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_forward";
        return val_$;
    }

    private getGripperToStorageArrowNameForAngular__CachedResult: string = undefined;
    public getGripperToStorageArrowNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperToStorageArrowNameForAngular__CachedResult === undefined) {
            this.getGripperToStorageArrowNameForAngular__CachedResult = null;
            this.getGripperToStorageArrowNameForAngular__update();
        }
        return this.getGripperToStorageArrowNameForAngular__CachedResult;
    }

    public getGripperToStorageArrowNameForAngular__update(): void {
        
        Promise.resolve(this.getGripperToStorageArrowNameForAngular(
            this.createDomainObserverRegisterFunction('getGripperToStorageArrowNameForAngular__update' + this.computeHash([]), () => this.getGripperToStorageArrowNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperToStorageArrowNameForAngular__update' + this.computeHash([]), () => this.getGripperToStorageArrowNameForAngular__update())
        )).then(__v => this.getGripperToStorageArrowNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripperToStorageArrowNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripperToStorageArrowName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGripperToStorageSlotHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getGripperToStorageSlotHeightForAngular__CachedResult: string = undefined;
    public getGripperToStorageSlotHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperToStorageSlotHeightForAngular__CachedResult === undefined) {
            this.getGripperToStorageSlotHeightForAngular__CachedResult = null;
            this.getGripperToStorageSlotHeightForAngular__update();
        }
        return this.getGripperToStorageSlotHeightForAngular__CachedResult;
    }

    public getGripperToStorageSlotHeightForAngular__update(): void {
        
        Promise.resolve(this.getGripperToStorageSlotHeightForAngular(
            this.createDomainObserverRegisterFunction('getGripperToStorageSlotHeightForAngular__update' + this.computeHash([]), () => this.getGripperToStorageSlotHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperToStorageSlotHeightForAngular__update' + this.computeHash([]), () => this.getGripperToStorageSlotHeightForAngular__update())
        )).then(__v => this.getGripperToStorageSlotHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripperToStorageSlotHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripperToStorageSlotHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGripperToStorageSlotVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getGripperToStorageSlotVAlignForAngular__CachedResult: string = undefined;
    public getGripperToStorageSlotVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperToStorageSlotVAlignForAngular__CachedResult === undefined) {
            this.getGripperToStorageSlotVAlignForAngular__CachedResult = null;
            this.getGripperToStorageSlotVAlignForAngular__update();
        }
        return this.getGripperToStorageSlotVAlignForAngular__CachedResult;
    }

    public getGripperToStorageSlotVAlignForAngular__update(): void {
        
        Promise.resolve(this.getGripperToStorageSlotVAlignForAngular(
            this.createDomainObserverRegisterFunction('getGripperToStorageSlotVAlignForAngular__update' + this.computeHash([]), () => this.getGripperToStorageSlotVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperToStorageSlotVAlignForAngular__update' + this.computeHash([]), () => this.getGripperToStorageSlotVAlignForAngular__update())
        )).then(__v => this.getGripperToStorageSlotVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripperToStorageSlotVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripperToStorageSlotVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGripperToStorageSlotHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getGripperToStorageSlotHAlignForAngular__CachedResult: string = undefined;
    public getGripperToStorageSlotHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperToStorageSlotHAlignForAngular__CachedResult === undefined) {
            this.getGripperToStorageSlotHAlignForAngular__CachedResult = null;
            this.getGripperToStorageSlotHAlignForAngular__update();
        }
        return this.getGripperToStorageSlotHAlignForAngular__CachedResult;
    }

    public getGripperToStorageSlotHAlignForAngular__update(): void {
        
        Promise.resolve(this.getGripperToStorageSlotHAlignForAngular(
            this.createDomainObserverRegisterFunction('getGripperToStorageSlotHAlignForAngular__update' + this.computeHash([]), () => this.getGripperToStorageSlotHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperToStorageSlotHAlignForAngular__update' + this.computeHash([]), () => this.getGripperToStorageSlotHAlignForAngular__update())
        )).then(__v => this.getGripperToStorageSlotHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripperToStorageSlotHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripperToStorageSlotHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGripperToStorageCellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGripperToStorageCellA_9(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGripperToStorageCellAForAngular__CachedResult: Array<number> = undefined;
    public getGripperToStorageCellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperToStorageCellAForAngular__CachedResult === undefined) {
            this.getGripperToStorageCellAForAngular__CachedResult = null;
            this.getGripperToStorageCellAForAngular__update();
        }
        return this.getGripperToStorageCellAForAngular__CachedResult;
    }

    public getGripperToStorageCellAForAngular__update(): void {
        
        Promise.resolve(this.getGripperToStorageCellAForAngular(
            this.createDomainObserverRegisterFunction('getGripperToStorageCellAForAngular__update' + this.computeHash([]), () => this.getGripperToStorageCellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperToStorageCellAForAngular__update' + this.computeHash([]), () => this.getGripperToStorageCellAForAngular__update())
        )).then(__v => this.getGripperToStorageCellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGripperToStorageCellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGripperToStorageCellA(__regObsToDomainObj, __regObsToStateVar)))));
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

    public async getHighBay(val_$_$0: Array<MonitoringMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public getFlowNode10MachineName(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getFlowNode10MachineNameForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getFlowNode10MachineNameForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowNode10MachineNameForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getFlowNode10MachineNameForAngular__CachedResult.set([m.getGemId()], null);
            this.getFlowNode10MachineNameForAngular__update(m);
        }
        return this.getFlowNode10MachineNameForAngular__CachedResult.get([m.getGemId()]);
    }

    public getFlowNode10MachineNameForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getFlowNode10MachineNameForAngular(m,
            this.createDomainObserverRegisterFunction('getFlowNode10MachineNameForAngular__update' + this.computeHash([m]), () => this.getFlowNode10MachineNameForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getFlowNode10MachineNameForAngular__update' + this.computeHash([m]), () => this.getFlowNode10MachineNameForAngular__update(m))
        )).then(__v => this.getFlowNode10MachineNameForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getFlowNode10MachineNameForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getFlowNode10MachineName(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public getFlowNode10State(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getStateName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getFlowNode10StateForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getFlowNode10StateForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowNode10StateForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getFlowNode10StateForAngular__CachedResult.set([m.getGemId()], null);
            this.getFlowNode10StateForAngular__update(m);
        }
        return this.getFlowNode10StateForAngular__CachedResult.get([m.getGemId()]);
    }

    public getFlowNode10StateForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getFlowNode10StateForAngular(m,
            this.createDomainObserverRegisterFunction('getFlowNode10StateForAngular__update' + this.computeHash([m]), () => this.getFlowNode10StateForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getFlowNode10StateForAngular__update' + this.computeHash([m]), () => this.getFlowNode10StateForAngular__update(m))
        )).then(__v => this.getFlowNode10StateForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getFlowNode10StateForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getFlowNode10State(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public highBayButtonLeftClick(event_$: void, m: MonitoringMachine) {
        if (this.openDetails(m) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails(m));
        }
    }

    public async getIt9Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getHighBay((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt9IterableForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getIt9IterableForAngular__ChangeDetection(): Array<MonitoringMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt9IterableForAngular__CachedResult === undefined) {
            this.getIt9IterableForAngular__CachedResult = null;
            this.getIt9IterableForAngular__update();
        }
        return this.getIt9IterableForAngular__CachedResult;
    }

    public getIt9IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt9IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt9IterableForAngular__update' + this.computeHash([]), () => this.getIt9IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt9IterableForAngular__update' + this.computeHash([]), () => this.getIt9IterableForAngular__update())
        )).then(__v => this.getIt9IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt9IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt9Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getHighBaySlotHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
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

    public getVerticalCellA_11(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.verticalCellA_11;
    }

    private getVerticalCellA_11ForAngular__CachedResult: Array<number> = undefined;
    public getVerticalCellA_11ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVerticalCellA_11ForAngular__CachedResult === undefined) {
            this.getVerticalCellA_11ForAngular__CachedResult = null;
            this.getVerticalCellA_11ForAngular__update();
        }
        return this.getVerticalCellA_11ForAngular__CachedResult;
    }

    public getVerticalCellA_11ForAngular__update(): void {
        
        Promise.resolve(this.getVerticalCellA_11ForAngular(
            this.createDomainObserverRegisterFunction('getVerticalCellA_11ForAngular__update' + this.computeHash([]), () => this.getVerticalCellA_11ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVerticalCellA_11ForAngular__update' + this.computeHash([]), () => this.getVerticalCellA_11ForAngular__update())
        )).then(__v => this.getVerticalCellA_11ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getVerticalCellA_11ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getVerticalCellA_11(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGripperToOvenArrowName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_downward";
        return val_$;
    }

    private getGripperToOvenArrowNameForAngular__CachedResult: string = undefined;
    public getGripperToOvenArrowNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperToOvenArrowNameForAngular__CachedResult === undefined) {
            this.getGripperToOvenArrowNameForAngular__CachedResult = null;
            this.getGripperToOvenArrowNameForAngular__update();
        }
        return this.getGripperToOvenArrowNameForAngular__CachedResult;
    }

    public getGripperToOvenArrowNameForAngular__update(): void {
        
        Promise.resolve(this.getGripperToOvenArrowNameForAngular(
            this.createDomainObserverRegisterFunction('getGripperToOvenArrowNameForAngular__update' + this.computeHash([]), () => this.getGripperToOvenArrowNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperToOvenArrowNameForAngular__update' + this.computeHash([]), () => this.getGripperToOvenArrowNameForAngular__update())
        )).then(__v => this.getGripperToOvenArrowNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripperToOvenArrowNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripperToOvenArrowName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOvenToGripperArrowName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_upward";
        return val_$;
    }

    private getOvenToGripperArrowNameForAngular__CachedResult: string = undefined;
    public getOvenToGripperArrowNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOvenToGripperArrowNameForAngular__CachedResult === undefined) {
            this.getOvenToGripperArrowNameForAngular__CachedResult = null;
            this.getOvenToGripperArrowNameForAngular__update();
        }
        return this.getOvenToGripperArrowNameForAngular__CachedResult;
    }

    public getOvenToGripperArrowNameForAngular__update(): void {
        
        Promise.resolve(this.getOvenToGripperArrowNameForAngular(
            this.createDomainObserverRegisterFunction('getOvenToGripperArrowNameForAngular__update' + this.computeHash([]), () => this.getOvenToGripperArrowNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOvenToGripperArrowNameForAngular__update' + this.computeHash([]), () => this.getOvenToGripperArrowNameForAngular__update())
        )).then(__v => this.getOvenToGripperArrowNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOvenToGripperArrowNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOvenToGripperArrowName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVerticalSlotHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getVerticalSlotHeightForAngular__CachedResult: string = undefined;
    public getVerticalSlotHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVerticalSlotHeightForAngular__CachedResult === undefined) {
            this.getVerticalSlotHeightForAngular__CachedResult = null;
            this.getVerticalSlotHeightForAngular__update();
        }
        return this.getVerticalSlotHeightForAngular__CachedResult;
    }

    public getVerticalSlotHeightForAngular__update(): void {
        
        Promise.resolve(this.getVerticalSlotHeightForAngular(
            this.createDomainObserverRegisterFunction('getVerticalSlotHeightForAngular__update' + this.computeHash([]), () => this.getVerticalSlotHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVerticalSlotHeightForAngular__update' + this.computeHash([]), () => this.getVerticalSlotHeightForAngular__update())
        )).then(__v => this.getVerticalSlotHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVerticalSlotHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVerticalSlotHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVerticalSlotHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getVerticalSlotHAlignForAngular__CachedResult: string = undefined;
    public getVerticalSlotHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVerticalSlotHAlignForAngular__CachedResult === undefined) {
            this.getVerticalSlotHAlignForAngular__CachedResult = null;
            this.getVerticalSlotHAlignForAngular__update();
        }
        return this.getVerticalSlotHAlignForAngular__CachedResult;
    }

    public getVerticalSlotHAlignForAngular__update(): void {
        
        Promise.resolve(this.getVerticalSlotHAlignForAngular(
            this.createDomainObserverRegisterFunction('getVerticalSlotHAlignForAngular__update' + this.computeHash([]), () => this.getVerticalSlotHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVerticalSlotHAlignForAngular__update' + this.computeHash([]), () => this.getVerticalSlotHAlignForAngular__update())
        )).then(__v => this.getVerticalSlotHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVerticalSlotHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVerticalSlotHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVerticalSlotColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2rem";
        return val_$;
    }

    private getVerticalSlotColGapForAngular__CachedResult: string = undefined;
    public getVerticalSlotColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVerticalSlotColGapForAngular__CachedResult === undefined) {
            this.getVerticalSlotColGapForAngular__CachedResult = null;
            this.getVerticalSlotColGapForAngular__update();
        }
        return this.getVerticalSlotColGapForAngular__CachedResult;
    }

    public getVerticalSlotColGapForAngular__update(): void {
        
        Promise.resolve(this.getVerticalSlotColGapForAngular(
            this.createDomainObserverRegisterFunction('getVerticalSlotColGapForAngular__update' + this.computeHash([]), () => this.getVerticalSlotColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVerticalSlotColGapForAngular__update' + this.computeHash([]), () => this.getVerticalSlotColGapForAngular__update())
        )).then(__v => this.getVerticalSlotColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVerticalSlotColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVerticalSlotColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getVerticalCellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getVerticalCellA_11(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getVerticalCellAForAngular__CachedResult: Array<number> = undefined;
    public getVerticalCellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVerticalCellAForAngular__CachedResult === undefined) {
            this.getVerticalCellAForAngular__CachedResult = null;
            this.getVerticalCellAForAngular__update();
        }
        return this.getVerticalCellAForAngular__CachedResult;
    }

    public getVerticalCellAForAngular__update(): void {
        
        Promise.resolve(this.getVerticalCellAForAngular(
            this.createDomainObserverRegisterFunction('getVerticalCellAForAngular__update' + this.computeHash([]), () => this.getVerticalCellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVerticalCellAForAngular__update' + this.computeHash([]), () => this.getVerticalCellAForAngular__update())
        )).then(__v => this.getVerticalCellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getVerticalCellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getVerticalCellA(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMultiProcessingCellA_12(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.multiProcessingCellA_12;
    }

    private getMultiProcessingCellA_12ForAngular__CachedResult: Array<number> = undefined;
    public getMultiProcessingCellA_12ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingCellA_12ForAngular__CachedResult === undefined) {
            this.getMultiProcessingCellA_12ForAngular__CachedResult = null;
            this.getMultiProcessingCellA_12ForAngular__update();
        }
        return this.getMultiProcessingCellA_12ForAngular__CachedResult;
    }

    public getMultiProcessingCellA_12ForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessingCellA_12ForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessingCellA_12ForAngular__update' + this.computeHash([]), () => this.getMultiProcessingCellA_12ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessingCellA_12ForAngular__update' + this.computeHash([]), () => this.getMultiProcessingCellA_12ForAngular__update())
        )).then(__v => this.getMultiProcessingCellA_12ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMultiProcessingCellA_12ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getMultiProcessingCellA_12(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getMultiProcessing(val_$_$0: Array<MonitoringMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public getFlowNode12MachineName(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getFlowNode12MachineNameForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getFlowNode12MachineNameForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowNode12MachineNameForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getFlowNode12MachineNameForAngular__CachedResult.set([m.getGemId()], null);
            this.getFlowNode12MachineNameForAngular__update(m);
        }
        return this.getFlowNode12MachineNameForAngular__CachedResult.get([m.getGemId()]);
    }

    public getFlowNode12MachineNameForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getFlowNode12MachineNameForAngular(m,
            this.createDomainObserverRegisterFunction('getFlowNode12MachineNameForAngular__update' + this.computeHash([m]), () => this.getFlowNode12MachineNameForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getFlowNode12MachineNameForAngular__update' + this.computeHash([m]), () => this.getFlowNode12MachineNameForAngular__update(m))
        )).then(__v => this.getFlowNode12MachineNameForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getFlowNode12MachineNameForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getFlowNode12MachineName(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public getFlowNode12State(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getStateName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getFlowNode12StateForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getFlowNode12StateForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowNode12StateForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getFlowNode12StateForAngular__CachedResult.set([m.getGemId()], null);
            this.getFlowNode12StateForAngular__update(m);
        }
        return this.getFlowNode12StateForAngular__CachedResult.get([m.getGemId()]);
    }

    public getFlowNode12StateForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getFlowNode12StateForAngular(m,
            this.createDomainObserverRegisterFunction('getFlowNode12StateForAngular__update' + this.computeHash([m]), () => this.getFlowNode12StateForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getFlowNode12StateForAngular__update' + this.computeHash([m]), () => this.getFlowNode12StateForAngular__update(m))
        )).then(__v => this.getFlowNode12StateForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getFlowNode12StateForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getFlowNode12State(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public multiProcessingButtonLeftClick(event_$: void, m: MonitoringMachine) {
        if (this.openDetails(m) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails(m));
        }
    }

    public async getIt11Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getMultiProcessing((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt11IterableForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getIt11IterableForAngular__ChangeDetection(): Array<MonitoringMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt11IterableForAngular__CachedResult === undefined) {
            this.getIt11IterableForAngular__CachedResult = null;
            this.getIt11IterableForAngular__update();
        }
        return this.getIt11IterableForAngular__CachedResult;
    }

    public getIt11IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt11IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt11IterableForAngular__update' + this.computeHash([]), () => this.getIt11IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt11IterableForAngular__update' + this.computeHash([]), () => this.getIt11IterableForAngular__update())
        )).then(__v => this.getIt11IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt11IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt11Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMultiProcessingSlotHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMultiProcessingSlotHeightForAngular__CachedResult: string = undefined;
    public getMultiProcessingSlotHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingSlotHeightForAngular__CachedResult === undefined) {
            this.getMultiProcessingSlotHeightForAngular__CachedResult = null;
            this.getMultiProcessingSlotHeightForAngular__update();
        }
        return this.getMultiProcessingSlotHeightForAngular__CachedResult;
    }

    public getMultiProcessingSlotHeightForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessingSlotHeightForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessingSlotHeightForAngular__update' + this.computeHash([]), () => this.getMultiProcessingSlotHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessingSlotHeightForAngular__update' + this.computeHash([]), () => this.getMultiProcessingSlotHeightForAngular__update())
        )).then(__v => this.getMultiProcessingSlotHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessingSlotHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessingSlotHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMultiProcessingCellA(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getMultiProcessingCellA_12(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getMultiProcessingCellAForAngular__CachedResult: Array<number> = undefined;
    public getMultiProcessingCellAForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingCellAForAngular__CachedResult === undefined) {
            this.getMultiProcessingCellAForAngular__CachedResult = null;
            this.getMultiProcessingCellAForAngular__update();
        }
        return this.getMultiProcessingCellAForAngular__CachedResult;
    }

    public getMultiProcessingCellAForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessingCellAForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessingCellAForAngular__update' + this.computeHash([]), () => this.getMultiProcessingCellAForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessingCellAForAngular__update' + this.computeHash([]), () => this.getMultiProcessingCellAForAngular__update())
        )).then(__v => this.getMultiProcessingCellAForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMultiProcessingCellAForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getMultiProcessingCellA(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getLineGridX(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        const val_$: Array<string> = (await GemListUtil.toArraySync(await this.getLineGridX_0(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getLineGridXForAngular__CachedResult: Array<string> = undefined;
    public getLineGridXForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineGridXForAngular__CachedResult === undefined) {
            this.getLineGridXForAngular__CachedResult = null;
            this.getLineGridXForAngular__update();
        }
        return this.getLineGridXForAngular__CachedResult;
    }

    public getLineGridXForAngular__update(): void {
        
        Promise.resolve(this.getLineGridXForAngular(
            this.createDomainObserverRegisterFunction('getLineGridXForAngular__update' + this.computeHash([]), () => this.getLineGridXForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineGridXForAngular__update' + this.computeHash([]), () => this.getLineGridXForAngular__update())
        )).then(__v => this.getLineGridXForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLineGridXForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getLineGridX(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getLineGridY(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        const val_$: Array<string> = (await GemListUtil.toArraySync(await this.getLineGridY_1(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getLineGridYForAngular__CachedResult: Array<string> = undefined;
    public getLineGridYForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineGridYForAngular__CachedResult === undefined) {
            this.getLineGridYForAngular__CachedResult = null;
            this.getLineGridYForAngular__update();
        }
        return this.getLineGridYForAngular__CachedResult;
    }

    public getLineGridYForAngular__update(): void {
        
        Promise.resolve(this.getLineGridYForAngular(
            this.createDomainObserverRegisterFunction('getLineGridYForAngular__update' + this.computeHash([]), () => this.getLineGridYForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineGridYForAngular__update' + this.computeHash([]), () => this.getLineGridYForAngular__update())
        )).then(__v => this.getLineGridYForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLineGridYForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getLineGridY(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getLineGridWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLineGridWidthForAngular__CachedResult: string = undefined;
    public getLineGridWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineGridWidthForAngular__CachedResult === undefined) {
            this.getLineGridWidthForAngular__CachedResult = null;
            this.getLineGridWidthForAngular__update();
        }
        return this.getLineGridWidthForAngular__CachedResult;
    }

    public getLineGridWidthForAngular__update(): void {
        
        Promise.resolve(this.getLineGridWidthForAngular(
            this.createDomainObserverRegisterFunction('getLineGridWidthForAngular__update' + this.computeHash([]), () => this.getLineGridWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineGridWidthForAngular__update' + this.computeHash([]), () => this.getLineGridWidthForAngular__update())
        )).then(__v => this.getLineGridWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLineGridWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLineGridWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLineGridHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLineGridHeightForAngular__CachedResult: string = undefined;
    public getLineGridHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineGridHeightForAngular__CachedResult === undefined) {
            this.getLineGridHeightForAngular__CachedResult = null;
            this.getLineGridHeightForAngular__update();
        }
        return this.getLineGridHeightForAngular__CachedResult;
    }

    public getLineGridHeightForAngular__update(): void {
        
        Promise.resolve(this.getLineGridHeightForAngular(
            this.createDomainObserverRegisterFunction('getLineGridHeightForAngular__update' + this.computeHash([]), () => this.getLineGridHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineGridHeightForAngular__update' + this.computeHash([]), () => this.getLineGridHeightForAngular__update())
        )).then(__v => this.getLineGridHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLineGridHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLineGridHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLineGridColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.35rem";
        return val_$;
    }

    private getLineGridColGapForAngular__CachedResult: string = undefined;
    public getLineGridColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineGridColGapForAngular__CachedResult === undefined) {
            this.getLineGridColGapForAngular__CachedResult = null;
            this.getLineGridColGapForAngular__update();
        }
        return this.getLineGridColGapForAngular__CachedResult;
    }

    public getLineGridColGapForAngular__update(): void {
        
        Promise.resolve(this.getLineGridColGapForAngular(
            this.createDomainObserverRegisterFunction('getLineGridColGapForAngular__update' + this.computeHash([]), () => this.getLineGridColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineGridColGapForAngular__update' + this.computeHash([]), () => this.getLineGridColGapForAngular__update())
        )).then(__v => this.getLineGridColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLineGridColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLineGridColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLineGridRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getLineGridRowGapForAngular__CachedResult: string = undefined;
    public getLineGridRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineGridRowGapForAngular__CachedResult === undefined) {
            this.getLineGridRowGapForAngular__CachedResult = null;
            this.getLineGridRowGapForAngular__update();
        }
        return this.getLineGridRowGapForAngular__CachedResult;
    }

    public getLineGridRowGapForAngular__update(): void {
        
        Promise.resolve(this.getLineGridRowGapForAngular(
            this.createDomainObserverRegisterFunction('getLineGridRowGapForAngular__update' + this.computeHash([]), () => this.getLineGridRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineGridRowGapForAngular__update' + this.computeHash([]), () => this.getLineGridRowGapForAngular__update())
        )).then(__v => this.getLineGridRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLineGridRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLineGridRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSelectedMachines(val_$_$0: Array<MonitoringMachine>, val_$_$1: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public getMachineDetails14Machine(selected: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(selected);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = selected;
        return val_$;
    }

    private getMachineDetails14MachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getMachineDetails14MachineForAngular__ChangeDetection(selected: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineDetails14MachineForAngular__CachedResult.get([selected.getGemId()]) === undefined) {
            this.getMachineDetails14MachineForAngular__CachedResult.set([selected.getGemId()], null);
            this.getMachineDetails14MachineForAngular__update(selected);
        }
        return this.getMachineDetails14MachineForAngular__CachedResult.get([selected.getGemId()]);
    }

    public getMachineDetails14MachineForAngular__update(selected: MonitoringMachine): void {
        
        Promise.resolve(this.getMachineDetails14MachineForAngular(selected,
            this.createDomainObserverRegisterFunction('getMachineDetails14MachineForAngular__update' + this.computeHash([selected]), () => this.getMachineDetails14MachineForAngular__update(selected)),
            this.createStateVarObserverRegisterFunction('getMachineDetails14MachineForAngular__update' + this.computeHash([selected]), () => this.getMachineDetails14MachineForAngular__update(selected))
        )).then(__v => this.getMachineDetails14MachineForAngular__CachedResult.set([selected.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getMachineDetails14MachineForAngular(selected: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(selected);
        return __regObsToDomainObj(this.getMachineDetails14Machine(selected, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt13Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSelectedMachines((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToStateVar(this.getSelectedId(__regObsToDomainObj, __regObsToStateVar), "_selectedId"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt13IterableForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getIt13IterableForAngular__ChangeDetection(): Array<MonitoringMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt13IterableForAngular__CachedResult === undefined) {
            this.getIt13IterableForAngular__CachedResult = null;
            this.getIt13IterableForAngular__update();
        }
        return this.getIt13IterableForAngular__CachedResult;
    }

    public getIt13IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt13IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt13IterableForAngular__update' + this.computeHash([]), () => this.getIt13IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt13IterableForAngular__update' + this.computeHash([]), () => this.getIt13IterableForAngular__update())
        )).then(__v => this.getIt13IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt13IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt13Iterable(__regObsToDomainObj, __regObsToStateVar)))));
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
        const val_$: string = "Machine flow";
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

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSortingLine((await GemListUtil.toArraySync((await this.getMachines()))))));
            for(let index = 0; index < array.length; index++) {
                let m = array[index];
                {
                }
            }
        }
    }

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getFirstGripper((await GemListUtil.toArraySync((await this.getMachines()))))));
            for(let index = 0; index < array.length; index++) {
                let m = array[index];
                {
                }
            }
        }
    }

    async initIt5Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getConveyorBelt((await GemListUtil.toArraySync((await this.getMachines()))))));
            for(let index = 0; index < array.length; index++) {
                let m = array[index];
                {
                }
            }
        }
    }

    async initIt7Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSecondGripper((await GemListUtil.toArraySync((await this.getMachines()))))));
            for(let index = 0; index < array.length; index++) {
                let m = array[index];
                {
                }
            }
        }
    }

    async initIt9Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getHighBay((await GemListUtil.toArraySync((await this.getMachines()))))));
            for(let index = 0; index < array.length; index++) {
                let m = array[index];
                {
                }
            }
        }
    }

    async initIt11Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getMultiProcessing((await GemListUtil.toArraySync((await this.getMachines()))))));
            for(let index = 0; index < array.length; index++) {
                let m = array[index];
                {
                }
            }
        }
    }

    async initIt13Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSelectedMachines((await GemListUtil.toArraySync((await this.getMachines()))), this.getSelectedId())));
            for(let index = 0; index < array.length; index++) {
                let selected = array[index];
                {
                }
            }
        }
    }

    async initMultiProcessingCellA_12() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(7)>0);
        /* add */(tmp_$.push(3)>0);
        this.multiProcessingCellA_12 = tmp_$;
        await this.initIt11Iterable();
        await this.initIt13Iterable();
    }

    async initVerticalCellA_11() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(7)>0);
        /* add */(tmp_$.push(2)>0);
        this.verticalCellA_11 = tmp_$;
        await this.initMultiProcessingCellA_12();
    }

    async initHighBayCellA_10() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(9)>0);
        /* add */(tmp_$.push(1)>0);
        this.highBayCellA_10 = tmp_$;
        await this.initIt9Iterable();
        await this.initVerticalCellA_11();
    }

    async initGripperToStorageCellA_9() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(8)>0);
        /* add */(tmp_$.push(1)>0);
        this.gripperToStorageCellA_9 = tmp_$;
        await this.initHighBayCellA_10();
    }

    async initSecondGripperCellA_8() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(7)>0);
        /* add */(tmp_$.push(1)>0);
        this.secondGripperCellA_8 = tmp_$;
        await this.initIt7Iterable();
        await this.initGripperToStorageCellA_9();
    }

    async initBeltToGripperCellA_7() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(6)>0);
        /* add */(tmp_$.push(1)>0);
        this.beltToGripperCellA_7 = tmp_$;
        await this.initSecondGripperCellA_8();
    }

    async initBeltCellA_6() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(5)>0);
        /* add */(tmp_$.push(1)>0);
        this.beltCellA_6 = tmp_$;
        await this.initIt5Iterable();
        await this.initBeltToGripperCellA_7();
    }

    async initGripperToBeltCellA_5() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(4)>0);
        /* add */(tmp_$.push(1)>0);
        this.gripperToBeltCellA_5 = tmp_$;
        await this.initBeltCellA_6();
    }

    async initFirstGripperCellA_4() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(3)>0);
        /* add */(tmp_$.push(1)>0);
        this.firstGripperCellA_4 = tmp_$;
        await this.initIt3Iterable();
        await this.initGripperToBeltCellA_5();
    }

    async initSortingToGripperCellA_3() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(2)>0);
        /* add */(tmp_$.push(1)>0);
        this.sortingToGripperCellA_3 = tmp_$;
        await this.initFirstGripperCellA_4();
    }

    async initSortingCellA_2() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(1)>0);
        /* add */(tmp_$.push(1)>0);
        this.sortingCellA_2 = tmp_$;
        await this.initIt1Iterable();
        await this.initSortingToGripperCellA_3();
    }

    async initLineGridY_1() {
        const tmp_$: Array<string> = <any>([]);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        this.lineGridY_1 = tmp_$;
        await this.initSortingCellA_2();
    }

    async initLineGridX_0() {
        const tmp_$: Array<string> = <any>([]);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        this.lineGridX_0 = tmp_$;
        await this.initLineGridY_1();
    }

    async initSelectedId() {
        if (!this._selectedIdSetExternally){
        }
        await this.initLineGridX_0();
    }

    async initDetailsOpen() {
        if (!this._detailsOpenSetExternally){
            this.setDetailsOpen(false);
        }
        await this.initSelectedId();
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




