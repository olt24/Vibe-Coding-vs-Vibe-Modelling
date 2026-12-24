/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class FlowNodeTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = FlowNodeTOP.nextId++;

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
            let hash: number = FlowNodeTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.monitoring.FlowNode" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.monitoring.FlowNode" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _machines: Array<MonitoringMachine>;

    _machinesSetExternally: boolean;

    /*private*/ _linePosition: number;

    _linePositionSetExternally: boolean;

    public constructor() {
        if (this._machines === undefined) { this._machines = null; }
        this._machinesSetExternally = false;
        if (this._linePosition === undefined) { this._linePosition = null; }
        this._linePositionSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_machines", "gui.monitoring.FlowNode" + this.uniqueIdentifier);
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

    public getLinePosition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this._linePosition;
    }

    private getLinePositionForAngular__CachedResult: number = undefined;
    public getLinePositionForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLinePositionForAngular__CachedResult === undefined) {
            this.getLinePositionForAngular__CachedResult = null;
            this.getLinePositionForAngular__update();
        }
        return this.getLinePositionForAngular__CachedResult;
    }

    public getLinePositionForAngular__update(): void {
        
        Promise.resolve(this.getLinePositionForAngular(
            this.createDomainObserverRegisterFunction('getLinePositionForAngular__update' + this.computeHash([]), () => this.getLinePositionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLinePositionForAngular__update' + this.computeHash([]), () => this.getLinePositionForAngular__update())
        )).then(__v => this.getLinePositionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLinePositionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return __regObsToStateVar(this.getLinePosition(__regObsToDomainObj, __regObsToStateVar), "_linePosition");
    }

    public notifyLinePositionObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_linePosition", "gui.monitoring.FlowNode" + this.uniqueIdentifier);
        this.getLinePositionForAngular__update();
    }

    public setLinePosition(val: number) {
        this._linePositionSetExternally = true;
        this._linePosition = val;
        this.notifyLinePositionObservers();
    }

    setLinePositionInternal(val: number) {
        this._linePosition = val;
    }

    public async hasMachine(val_$_$0: Array<MonitoringMachine>, val_$_$1: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public async machineAt(val_$_$0: Array<MonitoringMachine>, val_$_$1: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MonitoringMachine> {
        return null;
    }

    public async getNodeEntryMachine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MonitoringMachine> {
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = __regObsToDomainObj(await this.machineAt((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToStateVar(this.getLinePosition(__regObsToDomainObj, __regObsToStateVar), "_linePosition"), __regObsToDomainObj, __regObsToStateVar));
        return val_$;
    }

    private getNodeEntryMachineForAngular__CachedResult: MonitoringMachine = undefined;
    public getNodeEntryMachineForAngular__ChangeDetection(): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNodeEntryMachineForAngular__CachedResult === undefined) {
            this.getNodeEntryMachineForAngular__CachedResult = null;
            this.getNodeEntryMachineForAngular__update();
        }
        return this.getNodeEntryMachineForAngular__CachedResult;
    }

    public getNodeEntryMachineForAngular__update(): void {
        
        Promise.resolve(this.getNodeEntryMachineForAngular(
            this.createDomainObserverRegisterFunction('getNodeEntryMachineForAngular__update' + this.computeHash([]), () => this.getNodeEntryMachineForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNodeEntryMachineForAngular__update' + this.computeHash([]), () => this.getNodeEntryMachineForAngular__update())
        )).then(__v => this.getNodeEntryMachineForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getNodeEntryMachineForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MonitoringMachine> {
        return __regObsToDomainObj(await this.getNodeEntryMachine(__regObsToDomainObj, __regObsToStateVar));
    }

    public getNodeEntryAsRow(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = false;
        return val_$;
    }

    private getNodeEntryAsRowForAngular__CachedResult: boolean = undefined;
    public getNodeEntryAsRowForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNodeEntryAsRowForAngular__CachedResult === undefined) {
            this.getNodeEntryAsRowForAngular__CachedResult = null;
            this.getNodeEntryAsRowForAngular__update();
        }
        return this.getNodeEntryAsRowForAngular__CachedResult;
    }

    public getNodeEntryAsRowForAngular__update(): void {
        
        Promise.resolve(this.getNodeEntryAsRowForAngular(
            this.createDomainObserverRegisterFunction('getNodeEntryAsRowForAngular__update' + this.computeHash([]), () => this.getNodeEntryAsRowForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNodeEntryAsRowForAngular__update' + this.computeHash([]), () => this.getNodeEntryAsRowForAngular__update())
        )).then(__v => this.getNodeEntryAsRowForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNodeEntryAsRowForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getNodeEntryAsRow(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMissingMachineValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "not configured";
        return val_$;
    }

    private getMissingMachineValueForAngular__CachedResult: string = undefined;
    public getMissingMachineValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMissingMachineValueForAngular__CachedResult === undefined) {
            this.getMissingMachineValueForAngular__CachedResult = null;
            this.getMissingMachineValueForAngular__update();
        }
        return this.getMissingMachineValueForAngular__CachedResult;
    }

    public getMissingMachineValueForAngular__update(): void {
        
        Promise.resolve(this.getMissingMachineValueForAngular(
            this.createDomainObserverRegisterFunction('getMissingMachineValueForAngular__update' + this.computeHash([]), () => this.getMissingMachineValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMissingMachineValueForAngular__update' + this.computeHash([]), () => this.getMissingMachineValueForAngular__update())
        )).then(__v => this.getMissingMachineValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMissingMachineValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMissingMachineValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMissingMachineHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getMissingMachineHeightForAngular__CachedResult: string = undefined;
    public getMissingMachineHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMissingMachineHeightForAngular__CachedResult === undefined) {
            this.getMissingMachineHeightForAngular__CachedResult = null;
            this.getMissingMachineHeightForAngular__update();
        }
        return this.getMissingMachineHeightForAngular__CachedResult;
    }

    public getMissingMachineHeightForAngular__update(): void {
        
        Promise.resolve(this.getMissingMachineHeightForAngular(
            this.createDomainObserverRegisterFunction('getMissingMachineHeightForAngular__update' + this.computeHash([]), () => this.getMissingMachineHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMissingMachineHeightForAngular__update' + this.computeHash([]), () => this.getMissingMachineHeightForAngular__update())
        )).then(__v => this.getMissingMachineHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMissingMachineHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMissingMachineHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.hasMachine((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToStateVar(this.getLinePosition(__regObsToDomainObj, __regObsToStateVar), "_linePosition"), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getGuard0ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard0Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFlowNodeHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getFlowNodeHeightForAngular__CachedResult: string = undefined;
    public getFlowNodeHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFlowNodeHeightForAngular__CachedResult === undefined) {
            this.getFlowNodeHeightForAngular__CachedResult = null;
            this.getFlowNodeHeightForAngular__update();
        }
        return this.getFlowNodeHeightForAngular__CachedResult;
    }

    public getFlowNodeHeightForAngular__update(): void {
        
        Promise.resolve(this.getFlowNodeHeightForAngular(
            this.createDomainObserverRegisterFunction('getFlowNodeHeightForAngular__update' + this.computeHash([]), () => this.getFlowNodeHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFlowNodeHeightForAngular__update' + this.computeHash([]), () => this.getFlowNodeHeightForAngular__update())
        )).then(__v => this.getFlowNodeHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFlowNodeHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFlowNodeHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    initLinePosition() {
        if (!this._linePositionSetExternally){
        }
    }

    async initMachines() {
        if (!this._machinesSetExternally){
            this.setMachinesInternal((await GemListUtil.toArraySync((await DtpsManager.getMonitoringMachineList()))));
        }
        this.initLinePosition();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initMachines();
    }

    public destroy() {
    }
}
FlowNodeTOP["__class"] = "gui.monitoring.FlowNodeTOP";



