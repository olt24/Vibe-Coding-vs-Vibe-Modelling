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
export class MachineFlow extends EmptyDtpsObserver {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = MachineFlow.nextId++;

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
            let hash: number = MachineFlow.nextHash++;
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

    public ngOnDestroy(): void {
        ComponentObserverManager.removeObservers("gui.monitoring.MachineFlow" + this.uniqueIdentifier);
    }


    protected _router: Router;

    /*private*/ _machines: Array<MonitoringMachine>;

    _machinesSetExternally: boolean;

    flowGridX_0: Array<string>;

    flowGridY_1: Array<string>;

    gemGridCell1A_2: Array<number>;

    gemGridCell2A_3: Array<number>;

    gemGridCell3A_4: Array<number>;

    gemGridCell4A_5: Array<number>;

    gemGridCell5A_6: Array<number>;

    gemGridCell6A_7: Array<number>;

    gemGridCell7A_8: Array<number>;

    gemGridCell8A_9: Array<number>;

    gemGridCell9A_10: Array<number>;

    gemGridCell10A_11: Array<number>;

    gemGridCell11A_12: Array<number>;

    public constructor() {
        super();
        if (this._machines === undefined) { this._machines = null; }
        this._machinesSetExternally = false;
        if (this.flowGridX_0 === undefined) { this.flowGridX_0 = null; }
        if (this.flowGridY_1 === undefined) { this.flowGridY_1 = null; }
        if (this.gemGridCell1A_2 === undefined) { this.gemGridCell1A_2 = null; }
        if (this.gemGridCell2A_3 === undefined) { this.gemGridCell2A_3 = null; }
        if (this.gemGridCell3A_4 === undefined) { this.gemGridCell3A_4 = null; }
        if (this.gemGridCell4A_5 === undefined) { this.gemGridCell4A_5 = null; }
        if (this.gemGridCell5A_6 === undefined) { this.gemGridCell5A_6 = null; }
        if (this.gemGridCell6A_7 === undefined) { this.gemGridCell6A_7 = null; }
        if (this.gemGridCell7A_8 === undefined) { this.gemGridCell7A_8 = null; }
        if (this.gemGridCell8A_9 === undefined) { this.gemGridCell8A_9 = null; }
        if (this.gemGridCell9A_10 === undefined) { this.gemGridCell9A_10 = null; }
        if (this.gemGridCell10A_11 === undefined) { this.gemGridCell10A_11 = null; }
        if (this.gemGridCell11A_12 === undefined) { this.gemGridCell11A_12 = null; }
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

    public getViewHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machine flow";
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

    public getGemGridCell1A_2(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell1A_2;
    }

    private getGemGridCell1A_2ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell1A_2ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell1A_2ForAngular__CachedResult === undefined) {
            this.getGemGridCell1A_2ForAngular__CachedResult = null;
            this.getGemGridCell1A_2ForAngular__update();
        }
        return this.getGemGridCell1A_2ForAngular__CachedResult;
    }

    public getGemGridCell1A_2ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell1A_2ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell1A_2ForAngular__update' + this.computeHash([]), () => this.getGemGridCell1A_2ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell1A_2ForAngular__update' + this.computeHash([]), () => this.getGemGridCell1A_2ForAngular__update())
        )).then(__v => this.getGemGridCell1A_2ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell1A_2ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell1A_2(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getSortingPlaceMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        const val_$: Array<MonitoringMachine> = (await GemListUtil.toArraySync(__regObsToStateVar(await this.getMachines(__regObsToDomainObj, __regObsToStateVar), "_machines")));
        return val_$;
    }

    private getSortingPlaceMachinesForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getSortingPlaceMachinesForAngular__ChangeDetection(): Array<MonitoringMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingPlaceMachinesForAngular__CachedResult === undefined) {
            this.getSortingPlaceMachinesForAngular__CachedResult = null;
            this.getSortingPlaceMachinesForAngular__update();
        }
        return this.getSortingPlaceMachinesForAngular__CachedResult;
    }

    public getSortingPlaceMachinesForAngular__update(): void {
        
        Promise.resolve(this.getSortingPlaceMachinesForAngular(
            this.createDomainObserverRegisterFunction('getSortingPlaceMachinesForAngular__update' + this.computeHash([]), () => this.getSortingPlaceMachinesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingPlaceMachinesForAngular__update' + this.computeHash([]), () => this.getSortingPlaceMachinesForAngular__update())
        )).then(__v => this.getSortingPlaceMachinesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSortingPlaceMachinesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSortingPlaceMachines(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSortingPlaceLinePosition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        if (false){
            return null;
        }
        const val_$: number = 0;
        return val_$;
    }

    private getSortingPlaceLinePositionForAngular__CachedResult: number = undefined;
    public getSortingPlaceLinePositionForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingPlaceLinePositionForAngular__CachedResult === undefined) {
            this.getSortingPlaceLinePositionForAngular__CachedResult = null;
            this.getSortingPlaceLinePositionForAngular__update();
        }
        return this.getSortingPlaceLinePositionForAngular__CachedResult;
    }

    public getSortingPlaceLinePositionForAngular__update(): void {
        
        Promise.resolve(this.getSortingPlaceLinePositionForAngular(
            this.createDomainObserverRegisterFunction('getSortingPlaceLinePositionForAngular__update' + this.computeHash([]), () => this.getSortingPlaceLinePositionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingPlaceLinePositionForAngular__update' + this.computeHash([]), () => this.getSortingPlaceLinePositionForAngular__update())
        )).then(__v => this.getSortingPlaceLinePositionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingPlaceLinePositionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.getSortingPlaceLinePosition(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell1A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell1A_2(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell1AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell1AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell1AForAngular__CachedResult === undefined) {
            this.getGemGridCell1AForAngular__CachedResult = null;
            this.getGemGridCell1AForAngular__update();
        }
        return this.getGemGridCell1AForAngular__CachedResult;
    }

    public getGemGridCell1AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell1AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell1AForAngular__update' + this.computeHash([]), () => this.getGemGridCell1AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell1AForAngular__update' + this.computeHash([]), () => this.getGemGridCell1AForAngular__update())
        )).then(__v => this.getGemGridCell1AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell1AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell1A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell2A_3(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell2A_3;
    }

    private getGemGridCell2A_3ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell2A_3ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell2A_3ForAngular__CachedResult === undefined) {
            this.getGemGridCell2A_3ForAngular__CachedResult = null;
            this.getGemGridCell2A_3ForAngular__update();
        }
        return this.getGemGridCell2A_3ForAngular__CachedResult;
    }

    public getGemGridCell2A_3ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell2A_3ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell2A_3ForAngular__update' + this.computeHash([]), () => this.getGemGridCell2A_3ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell2A_3ForAngular__update' + this.computeHash([]), () => this.getGemGridCell2A_3ForAngular__update())
        )).then(__v => this.getGemGridCell2A_3ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell2A_3ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell2A_3(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getArrowSortingToGripperOneName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_forward";
        return val_$;
    }

    private getArrowSortingToGripperOneNameForAngular__CachedResult: string = undefined;
    public getArrowSortingToGripperOneNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getArrowSortingToGripperOneNameForAngular__CachedResult === undefined) {
            this.getArrowSortingToGripperOneNameForAngular__CachedResult = null;
            this.getArrowSortingToGripperOneNameForAngular__update();
        }
        return this.getArrowSortingToGripperOneNameForAngular__CachedResult;
    }

    public getArrowSortingToGripperOneNameForAngular__update(): void {
        
        Promise.resolve(this.getArrowSortingToGripperOneNameForAngular(
            this.createDomainObserverRegisterFunction('getArrowSortingToGripperOneNameForAngular__update' + this.computeHash([]), () => this.getArrowSortingToGripperOneNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getArrowSortingToGripperOneNameForAngular__update' + this.computeHash([]), () => this.getArrowSortingToGripperOneNameForAngular__update())
        )).then(__v => this.getArrowSortingToGripperOneNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getArrowSortingToGripperOneNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getArrowSortingToGripperOneName(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell2A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell2A_3(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell2AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell2AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell2AForAngular__CachedResult === undefined) {
            this.getGemGridCell2AForAngular__CachedResult = null;
            this.getGemGridCell2AForAngular__update();
        }
        return this.getGemGridCell2AForAngular__CachedResult;
    }

    public getGemGridCell2AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell2AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell2AForAngular__update' + this.computeHash([]), () => this.getGemGridCell2AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell2AForAngular__update' + this.computeHash([]), () => this.getGemGridCell2AForAngular__update())
        )).then(__v => this.getGemGridCell2AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell2AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell2A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell3A_4(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell3A_4;
    }

    private getGemGridCell3A_4ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell3A_4ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell3A_4ForAngular__CachedResult === undefined) {
            this.getGemGridCell3A_4ForAngular__CachedResult = null;
            this.getGemGridCell3A_4ForAngular__update();
        }
        return this.getGemGridCell3A_4ForAngular__CachedResult;
    }

    public getGemGridCell3A_4ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell3A_4ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell3A_4ForAngular__update' + this.computeHash([]), () => this.getGemGridCell3A_4ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell3A_4ForAngular__update' + this.computeHash([]), () => this.getGemGridCell3A_4ForAngular__update())
        )).then(__v => this.getGemGridCell3A_4ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell3A_4ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell3A_4(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getGripperOnePlaceMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        const val_$: Array<MonitoringMachine> = (await GemListUtil.toArraySync(__regObsToStateVar(await this.getMachines(__regObsToDomainObj, __regObsToStateVar), "_machines")));
        return val_$;
    }

    private getGripperOnePlaceMachinesForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getGripperOnePlaceMachinesForAngular__ChangeDetection(): Array<MonitoringMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperOnePlaceMachinesForAngular__CachedResult === undefined) {
            this.getGripperOnePlaceMachinesForAngular__CachedResult = null;
            this.getGripperOnePlaceMachinesForAngular__update();
        }
        return this.getGripperOnePlaceMachinesForAngular__CachedResult;
    }

    public getGripperOnePlaceMachinesForAngular__update(): void {
        
        Promise.resolve(this.getGripperOnePlaceMachinesForAngular(
            this.createDomainObserverRegisterFunction('getGripperOnePlaceMachinesForAngular__update' + this.computeHash([]), () => this.getGripperOnePlaceMachinesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperOnePlaceMachinesForAngular__update' + this.computeHash([]), () => this.getGripperOnePlaceMachinesForAngular__update())
        )).then(__v => this.getGripperOnePlaceMachinesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGripperOnePlaceMachinesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGripperOnePlaceMachines(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGripperOnePlaceLinePosition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        if (false){
            return null;
        }
        const val_$: number = 1;
        return val_$;
    }

    private getGripperOnePlaceLinePositionForAngular__CachedResult: number = undefined;
    public getGripperOnePlaceLinePositionForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperOnePlaceLinePositionForAngular__CachedResult === undefined) {
            this.getGripperOnePlaceLinePositionForAngular__CachedResult = null;
            this.getGripperOnePlaceLinePositionForAngular__update();
        }
        return this.getGripperOnePlaceLinePositionForAngular__CachedResult;
    }

    public getGripperOnePlaceLinePositionForAngular__update(): void {
        
        Promise.resolve(this.getGripperOnePlaceLinePositionForAngular(
            this.createDomainObserverRegisterFunction('getGripperOnePlaceLinePositionForAngular__update' + this.computeHash([]), () => this.getGripperOnePlaceLinePositionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperOnePlaceLinePositionForAngular__update' + this.computeHash([]), () => this.getGripperOnePlaceLinePositionForAngular__update())
        )).then(__v => this.getGripperOnePlaceLinePositionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripperOnePlaceLinePositionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.getGripperOnePlaceLinePosition(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell3A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell3A_4(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell3AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell3AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell3AForAngular__CachedResult === undefined) {
            this.getGemGridCell3AForAngular__CachedResult = null;
            this.getGemGridCell3AForAngular__update();
        }
        return this.getGemGridCell3AForAngular__CachedResult;
    }

    public getGemGridCell3AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell3AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell3AForAngular__update' + this.computeHash([]), () => this.getGemGridCell3AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell3AForAngular__update' + this.computeHash([]), () => this.getGemGridCell3AForAngular__update())
        )).then(__v => this.getGemGridCell3AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell3AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell3A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell4A_5(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell4A_5;
    }

    private getGemGridCell4A_5ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell4A_5ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell4A_5ForAngular__CachedResult === undefined) {
            this.getGemGridCell4A_5ForAngular__CachedResult = null;
            this.getGemGridCell4A_5ForAngular__update();
        }
        return this.getGemGridCell4A_5ForAngular__CachedResult;
    }

    public getGemGridCell4A_5ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell4A_5ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell4A_5ForAngular__update' + this.computeHash([]), () => this.getGemGridCell4A_5ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell4A_5ForAngular__update' + this.computeHash([]), () => this.getGemGridCell4A_5ForAngular__update())
        )).then(__v => this.getGemGridCell4A_5ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell4A_5ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell4A_5(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getArrowGripperOneToBeltName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_forward";
        return val_$;
    }

    private getArrowGripperOneToBeltNameForAngular__CachedResult: string = undefined;
    public getArrowGripperOneToBeltNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getArrowGripperOneToBeltNameForAngular__CachedResult === undefined) {
            this.getArrowGripperOneToBeltNameForAngular__CachedResult = null;
            this.getArrowGripperOneToBeltNameForAngular__update();
        }
        return this.getArrowGripperOneToBeltNameForAngular__CachedResult;
    }

    public getArrowGripperOneToBeltNameForAngular__update(): void {
        
        Promise.resolve(this.getArrowGripperOneToBeltNameForAngular(
            this.createDomainObserverRegisterFunction('getArrowGripperOneToBeltNameForAngular__update' + this.computeHash([]), () => this.getArrowGripperOneToBeltNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getArrowGripperOneToBeltNameForAngular__update' + this.computeHash([]), () => this.getArrowGripperOneToBeltNameForAngular__update())
        )).then(__v => this.getArrowGripperOneToBeltNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getArrowGripperOneToBeltNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getArrowGripperOneToBeltName(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell4A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell4A_5(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell4AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell4AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell4AForAngular__CachedResult === undefined) {
            this.getGemGridCell4AForAngular__CachedResult = null;
            this.getGemGridCell4AForAngular__update();
        }
        return this.getGemGridCell4AForAngular__CachedResult;
    }

    public getGemGridCell4AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell4AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell4AForAngular__update' + this.computeHash([]), () => this.getGemGridCell4AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell4AForAngular__update' + this.computeHash([]), () => this.getGemGridCell4AForAngular__update())
        )).then(__v => this.getGemGridCell4AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell4AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell4A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell5A_6(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell5A_6;
    }

    private getGemGridCell5A_6ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell5A_6ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell5A_6ForAngular__CachedResult === undefined) {
            this.getGemGridCell5A_6ForAngular__CachedResult = null;
            this.getGemGridCell5A_6ForAngular__update();
        }
        return this.getGemGridCell5A_6ForAngular__CachedResult;
    }

    public getGemGridCell5A_6ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell5A_6ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell5A_6ForAngular__update' + this.computeHash([]), () => this.getGemGridCell5A_6ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell5A_6ForAngular__update' + this.computeHash([]), () => this.getGemGridCell5A_6ForAngular__update())
        )).then(__v => this.getGemGridCell5A_6ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell5A_6ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell5A_6(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getBeltPlaceMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        const val_$: Array<MonitoringMachine> = (await GemListUtil.toArraySync(__regObsToStateVar(await this.getMachines(__regObsToDomainObj, __regObsToStateVar), "_machines")));
        return val_$;
    }

    private getBeltPlaceMachinesForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getBeltPlaceMachinesForAngular__ChangeDetection(): Array<MonitoringMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltPlaceMachinesForAngular__CachedResult === undefined) {
            this.getBeltPlaceMachinesForAngular__CachedResult = null;
            this.getBeltPlaceMachinesForAngular__update();
        }
        return this.getBeltPlaceMachinesForAngular__CachedResult;
    }

    public getBeltPlaceMachinesForAngular__update(): void {
        
        Promise.resolve(this.getBeltPlaceMachinesForAngular(
            this.createDomainObserverRegisterFunction('getBeltPlaceMachinesForAngular__update' + this.computeHash([]), () => this.getBeltPlaceMachinesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltPlaceMachinesForAngular__update' + this.computeHash([]), () => this.getBeltPlaceMachinesForAngular__update())
        )).then(__v => this.getBeltPlaceMachinesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getBeltPlaceMachinesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getBeltPlaceMachines(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getBeltPlaceLinePosition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        if (false){
            return null;
        }
        const val_$: number = 2;
        return val_$;
    }

    private getBeltPlaceLinePositionForAngular__CachedResult: number = undefined;
    public getBeltPlaceLinePositionForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltPlaceLinePositionForAngular__CachedResult === undefined) {
            this.getBeltPlaceLinePositionForAngular__CachedResult = null;
            this.getBeltPlaceLinePositionForAngular__update();
        }
        return this.getBeltPlaceLinePositionForAngular__CachedResult;
    }

    public getBeltPlaceLinePositionForAngular__update(): void {
        
        Promise.resolve(this.getBeltPlaceLinePositionForAngular(
            this.createDomainObserverRegisterFunction('getBeltPlaceLinePositionForAngular__update' + this.computeHash([]), () => this.getBeltPlaceLinePositionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltPlaceLinePositionForAngular__update' + this.computeHash([]), () => this.getBeltPlaceLinePositionForAngular__update())
        )).then(__v => this.getBeltPlaceLinePositionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBeltPlaceLinePositionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.getBeltPlaceLinePosition(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell5A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell5A_6(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell5AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell5AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell5AForAngular__CachedResult === undefined) {
            this.getGemGridCell5AForAngular__CachedResult = null;
            this.getGemGridCell5AForAngular__update();
        }
        return this.getGemGridCell5AForAngular__CachedResult;
    }

    public getGemGridCell5AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell5AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell5AForAngular__update' + this.computeHash([]), () => this.getGemGridCell5AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell5AForAngular__update' + this.computeHash([]), () => this.getGemGridCell5AForAngular__update())
        )).then(__v => this.getGemGridCell5AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell5AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell5A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell6A_7(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell6A_7;
    }

    private getGemGridCell6A_7ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell6A_7ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell6A_7ForAngular__CachedResult === undefined) {
            this.getGemGridCell6A_7ForAngular__CachedResult = null;
            this.getGemGridCell6A_7ForAngular__update();
        }
        return this.getGemGridCell6A_7ForAngular__CachedResult;
    }

    public getGemGridCell6A_7ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell6A_7ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell6A_7ForAngular__update' + this.computeHash([]), () => this.getGemGridCell6A_7ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell6A_7ForAngular__update' + this.computeHash([]), () => this.getGemGridCell6A_7ForAngular__update())
        )).then(__v => this.getGemGridCell6A_7ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell6A_7ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell6A_7(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getArrowBeltToGripperTwoName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_forward";
        return val_$;
    }

    private getArrowBeltToGripperTwoNameForAngular__CachedResult: string = undefined;
    public getArrowBeltToGripperTwoNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getArrowBeltToGripperTwoNameForAngular__CachedResult === undefined) {
            this.getArrowBeltToGripperTwoNameForAngular__CachedResult = null;
            this.getArrowBeltToGripperTwoNameForAngular__update();
        }
        return this.getArrowBeltToGripperTwoNameForAngular__CachedResult;
    }

    public getArrowBeltToGripperTwoNameForAngular__update(): void {
        
        Promise.resolve(this.getArrowBeltToGripperTwoNameForAngular(
            this.createDomainObserverRegisterFunction('getArrowBeltToGripperTwoNameForAngular__update' + this.computeHash([]), () => this.getArrowBeltToGripperTwoNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getArrowBeltToGripperTwoNameForAngular__update' + this.computeHash([]), () => this.getArrowBeltToGripperTwoNameForAngular__update())
        )).then(__v => this.getArrowBeltToGripperTwoNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getArrowBeltToGripperTwoNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getArrowBeltToGripperTwoName(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell6A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell6A_7(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell6AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell6AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell6AForAngular__CachedResult === undefined) {
            this.getGemGridCell6AForAngular__CachedResult = null;
            this.getGemGridCell6AForAngular__update();
        }
        return this.getGemGridCell6AForAngular__CachedResult;
    }

    public getGemGridCell6AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell6AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell6AForAngular__update' + this.computeHash([]), () => this.getGemGridCell6AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell6AForAngular__update' + this.computeHash([]), () => this.getGemGridCell6AForAngular__update())
        )).then(__v => this.getGemGridCell6AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell6AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell6A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell7A_8(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell7A_8;
    }

    private getGemGridCell7A_8ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell7A_8ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell7A_8ForAngular__CachedResult === undefined) {
            this.getGemGridCell7A_8ForAngular__CachedResult = null;
            this.getGemGridCell7A_8ForAngular__update();
        }
        return this.getGemGridCell7A_8ForAngular__CachedResult;
    }

    public getGemGridCell7A_8ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell7A_8ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell7A_8ForAngular__update' + this.computeHash([]), () => this.getGemGridCell7A_8ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell7A_8ForAngular__update' + this.computeHash([]), () => this.getGemGridCell7A_8ForAngular__update())
        )).then(__v => this.getGemGridCell7A_8ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell7A_8ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell7A_8(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getGripperTwoPlaceMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        const val_$: Array<MonitoringMachine> = (await GemListUtil.toArraySync(__regObsToStateVar(await this.getMachines(__regObsToDomainObj, __regObsToStateVar), "_machines")));
        return val_$;
    }

    private getGripperTwoPlaceMachinesForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getGripperTwoPlaceMachinesForAngular__ChangeDetection(): Array<MonitoringMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperTwoPlaceMachinesForAngular__CachedResult === undefined) {
            this.getGripperTwoPlaceMachinesForAngular__CachedResult = null;
            this.getGripperTwoPlaceMachinesForAngular__update();
        }
        return this.getGripperTwoPlaceMachinesForAngular__CachedResult;
    }

    public getGripperTwoPlaceMachinesForAngular__update(): void {
        
        Promise.resolve(this.getGripperTwoPlaceMachinesForAngular(
            this.createDomainObserverRegisterFunction('getGripperTwoPlaceMachinesForAngular__update' + this.computeHash([]), () => this.getGripperTwoPlaceMachinesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperTwoPlaceMachinesForAngular__update' + this.computeHash([]), () => this.getGripperTwoPlaceMachinesForAngular__update())
        )).then(__v => this.getGripperTwoPlaceMachinesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGripperTwoPlaceMachinesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGripperTwoPlaceMachines(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGripperTwoPlaceLinePosition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        if (false){
            return null;
        }
        const val_$: number = 3;
        return val_$;
    }

    private getGripperTwoPlaceLinePositionForAngular__CachedResult: number = undefined;
    public getGripperTwoPlaceLinePositionForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripperTwoPlaceLinePositionForAngular__CachedResult === undefined) {
            this.getGripperTwoPlaceLinePositionForAngular__CachedResult = null;
            this.getGripperTwoPlaceLinePositionForAngular__update();
        }
        return this.getGripperTwoPlaceLinePositionForAngular__CachedResult;
    }

    public getGripperTwoPlaceLinePositionForAngular__update(): void {
        
        Promise.resolve(this.getGripperTwoPlaceLinePositionForAngular(
            this.createDomainObserverRegisterFunction('getGripperTwoPlaceLinePositionForAngular__update' + this.computeHash([]), () => this.getGripperTwoPlaceLinePositionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripperTwoPlaceLinePositionForAngular__update' + this.computeHash([]), () => this.getGripperTwoPlaceLinePositionForAngular__update())
        )).then(__v => this.getGripperTwoPlaceLinePositionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripperTwoPlaceLinePositionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.getGripperTwoPlaceLinePosition(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell7A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell7A_8(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell7AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell7AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell7AForAngular__CachedResult === undefined) {
            this.getGemGridCell7AForAngular__CachedResult = null;
            this.getGemGridCell7AForAngular__update();
        }
        return this.getGemGridCell7AForAngular__CachedResult;
    }

    public getGemGridCell7AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell7AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell7AForAngular__update' + this.computeHash([]), () => this.getGemGridCell7AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell7AForAngular__update' + this.computeHash([]), () => this.getGemGridCell7AForAngular__update())
        )).then(__v => this.getGemGridCell7AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell7AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell7A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell8A_9(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell8A_9;
    }

    private getGemGridCell8A_9ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell8A_9ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell8A_9ForAngular__CachedResult === undefined) {
            this.getGemGridCell8A_9ForAngular__CachedResult = null;
            this.getGemGridCell8A_9ForAngular__update();
        }
        return this.getGemGridCell8A_9ForAngular__CachedResult;
    }

    public getGemGridCell8A_9ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell8A_9ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell8A_9ForAngular__update' + this.computeHash([]), () => this.getGemGridCell8A_9ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell8A_9ForAngular__update' + this.computeHash([]), () => this.getGemGridCell8A_9ForAngular__update())
        )).then(__v => this.getGemGridCell8A_9ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell8A_9ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell8A_9(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getArrowGripperTwoToHighBayName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_forward";
        return val_$;
    }

    private getArrowGripperTwoToHighBayNameForAngular__CachedResult: string = undefined;
    public getArrowGripperTwoToHighBayNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getArrowGripperTwoToHighBayNameForAngular__CachedResult === undefined) {
            this.getArrowGripperTwoToHighBayNameForAngular__CachedResult = null;
            this.getArrowGripperTwoToHighBayNameForAngular__update();
        }
        return this.getArrowGripperTwoToHighBayNameForAngular__CachedResult;
    }

    public getArrowGripperTwoToHighBayNameForAngular__update(): void {
        
        Promise.resolve(this.getArrowGripperTwoToHighBayNameForAngular(
            this.createDomainObserverRegisterFunction('getArrowGripperTwoToHighBayNameForAngular__update' + this.computeHash([]), () => this.getArrowGripperTwoToHighBayNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getArrowGripperTwoToHighBayNameForAngular__update' + this.computeHash([]), () => this.getArrowGripperTwoToHighBayNameForAngular__update())
        )).then(__v => this.getArrowGripperTwoToHighBayNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getArrowGripperTwoToHighBayNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getArrowGripperTwoToHighBayName(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell8A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell8A_9(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell8AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell8AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell8AForAngular__CachedResult === undefined) {
            this.getGemGridCell8AForAngular__CachedResult = null;
            this.getGemGridCell8AForAngular__update();
        }
        return this.getGemGridCell8AForAngular__CachedResult;
    }

    public getGemGridCell8AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell8AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell8AForAngular__update' + this.computeHash([]), () => this.getGemGridCell8AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell8AForAngular__update' + this.computeHash([]), () => this.getGemGridCell8AForAngular__update())
        )).then(__v => this.getGemGridCell8AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell8AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell8A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell9A_10(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell9A_10;
    }

    private getGemGridCell9A_10ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell9A_10ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell9A_10ForAngular__CachedResult === undefined) {
            this.getGemGridCell9A_10ForAngular__CachedResult = null;
            this.getGemGridCell9A_10ForAngular__update();
        }
        return this.getGemGridCell9A_10ForAngular__CachedResult;
    }

    public getGemGridCell9A_10ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell9A_10ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell9A_10ForAngular__update' + this.computeHash([]), () => this.getGemGridCell9A_10ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell9A_10ForAngular__update' + this.computeHash([]), () => this.getGemGridCell9A_10ForAngular__update())
        )).then(__v => this.getGemGridCell9A_10ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell9A_10ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell9A_10(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getHighBayPlaceMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        const val_$: Array<MonitoringMachine> = (await GemListUtil.toArraySync(__regObsToStateVar(await this.getMachines(__regObsToDomainObj, __regObsToStateVar), "_machines")));
        return val_$;
    }

    private getHighBayPlaceMachinesForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getHighBayPlaceMachinesForAngular__ChangeDetection(): Array<MonitoringMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayPlaceMachinesForAngular__CachedResult === undefined) {
            this.getHighBayPlaceMachinesForAngular__CachedResult = null;
            this.getHighBayPlaceMachinesForAngular__update();
        }
        return this.getHighBayPlaceMachinesForAngular__CachedResult;
    }

    public getHighBayPlaceMachinesForAngular__update(): void {
        
        Promise.resolve(this.getHighBayPlaceMachinesForAngular(
            this.createDomainObserverRegisterFunction('getHighBayPlaceMachinesForAngular__update' + this.computeHash([]), () => this.getHighBayPlaceMachinesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayPlaceMachinesForAngular__update' + this.computeHash([]), () => this.getHighBayPlaceMachinesForAngular__update())
        )).then(__v => this.getHighBayPlaceMachinesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getHighBayPlaceMachinesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getHighBayPlaceMachines(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getHighBayPlaceLinePosition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        if (false){
            return null;
        }
        const val_$: number = 5;
        return val_$;
    }

    private getHighBayPlaceLinePositionForAngular__CachedResult: number = undefined;
    public getHighBayPlaceLinePositionForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayPlaceLinePositionForAngular__CachedResult === undefined) {
            this.getHighBayPlaceLinePositionForAngular__CachedResult = null;
            this.getHighBayPlaceLinePositionForAngular__update();
        }
        return this.getHighBayPlaceLinePositionForAngular__CachedResult;
    }

    public getHighBayPlaceLinePositionForAngular__update(): void {
        
        Promise.resolve(this.getHighBayPlaceLinePositionForAngular(
            this.createDomainObserverRegisterFunction('getHighBayPlaceLinePositionForAngular__update' + this.computeHash([]), () => this.getHighBayPlaceLinePositionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayPlaceLinePositionForAngular__update' + this.computeHash([]), () => this.getHighBayPlaceLinePositionForAngular__update())
        )).then(__v => this.getHighBayPlaceLinePositionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBayPlaceLinePositionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.getHighBayPlaceLinePosition(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell9A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell9A_10(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell9AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell9AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell9AForAngular__CachedResult === undefined) {
            this.getGemGridCell9AForAngular__CachedResult = null;
            this.getGemGridCell9AForAngular__update();
        }
        return this.getGemGridCell9AForAngular__CachedResult;
    }

    public getGemGridCell9AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell9AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell9AForAngular__update' + this.computeHash([]), () => this.getGemGridCell9AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell9AForAngular__update' + this.computeHash([]), () => this.getGemGridCell9AForAngular__update())
        )).then(__v => this.getGemGridCell9AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell9AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell9A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell10A_11(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell10A_11;
    }

    private getGemGridCell10A_11ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell10A_11ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell10A_11ForAngular__CachedResult === undefined) {
            this.getGemGridCell10A_11ForAngular__CachedResult = null;
            this.getGemGridCell10A_11ForAngular__update();
        }
        return this.getGemGridCell10A_11ForAngular__CachedResult;
    }

    public getGemGridCell10A_11ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell10A_11ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell10A_11ForAngular__update' + this.computeHash([]), () => this.getGemGridCell10A_11ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell10A_11ForAngular__update' + this.computeHash([]), () => this.getGemGridCell10A_11ForAngular__update())
        )).then(__v => this.getGemGridCell10A_11ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell10A_11ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell10A_11(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getArrowGripperTwoToProcessingName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_downward";
        return val_$;
    }

    private getArrowGripperTwoToProcessingNameForAngular__CachedResult: string = undefined;
    public getArrowGripperTwoToProcessingNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getArrowGripperTwoToProcessingNameForAngular__CachedResult === undefined) {
            this.getArrowGripperTwoToProcessingNameForAngular__CachedResult = null;
            this.getArrowGripperTwoToProcessingNameForAngular__update();
        }
        return this.getArrowGripperTwoToProcessingNameForAngular__CachedResult;
    }

    public getArrowGripperTwoToProcessingNameForAngular__update(): void {
        
        Promise.resolve(this.getArrowGripperTwoToProcessingNameForAngular(
            this.createDomainObserverRegisterFunction('getArrowGripperTwoToProcessingNameForAngular__update' + this.computeHash([]), () => this.getArrowGripperTwoToProcessingNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getArrowGripperTwoToProcessingNameForAngular__update' + this.computeHash([]), () => this.getArrowGripperTwoToProcessingNameForAngular__update())
        )).then(__v => this.getArrowGripperTwoToProcessingNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getArrowGripperTwoToProcessingNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getArrowGripperTwoToProcessingName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getArrowProcessingToGripperTwoName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "arrow_upward";
        return val_$;
    }

    private getArrowProcessingToGripperTwoNameForAngular__CachedResult: string = undefined;
    public getArrowProcessingToGripperTwoNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getArrowProcessingToGripperTwoNameForAngular__CachedResult === undefined) {
            this.getArrowProcessingToGripperTwoNameForAngular__CachedResult = null;
            this.getArrowProcessingToGripperTwoNameForAngular__update();
        }
        return this.getArrowProcessingToGripperTwoNameForAngular__CachedResult;
    }

    public getArrowProcessingToGripperTwoNameForAngular__update(): void {
        
        Promise.resolve(this.getArrowProcessingToGripperTwoNameForAngular(
            this.createDomainObserverRegisterFunction('getArrowProcessingToGripperTwoNameForAngular__update' + this.computeHash([]), () => this.getArrowProcessingToGripperTwoNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getArrowProcessingToGripperTwoNameForAngular__update' + this.computeHash([]), () => this.getArrowProcessingToGripperTwoNameForAngular__update())
        )).then(__v => this.getArrowProcessingToGripperTwoNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getArrowProcessingToGripperTwoNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getArrowProcessingToGripperTwoName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProcessingConnectorsHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getProcessingConnectorsHAlignForAngular__CachedResult: string = undefined;
    public getProcessingConnectorsHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProcessingConnectorsHAlignForAngular__CachedResult === undefined) {
            this.getProcessingConnectorsHAlignForAngular__CachedResult = null;
            this.getProcessingConnectorsHAlignForAngular__update();
        }
        return this.getProcessingConnectorsHAlignForAngular__CachedResult;
    }

    public getProcessingConnectorsHAlignForAngular__update(): void {
        
        Promise.resolve(this.getProcessingConnectorsHAlignForAngular(
            this.createDomainObserverRegisterFunction('getProcessingConnectorsHAlignForAngular__update' + this.computeHash([]), () => this.getProcessingConnectorsHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProcessingConnectorsHAlignForAngular__update' + this.computeHash([]), () => this.getProcessingConnectorsHAlignForAngular__update())
        )).then(__v => this.getProcessingConnectorsHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProcessingConnectorsHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProcessingConnectorsHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProcessingConnectorsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "32px";
        return val_$;
    }

    private getProcessingConnectorsColGapForAngular__CachedResult: string = undefined;
    public getProcessingConnectorsColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProcessingConnectorsColGapForAngular__CachedResult === undefined) {
            this.getProcessingConnectorsColGapForAngular__CachedResult = null;
            this.getProcessingConnectorsColGapForAngular__update();
        }
        return this.getProcessingConnectorsColGapForAngular__CachedResult;
    }

    public getProcessingConnectorsColGapForAngular__update(): void {
        
        Promise.resolve(this.getProcessingConnectorsColGapForAngular(
            this.createDomainObserverRegisterFunction('getProcessingConnectorsColGapForAngular__update' + this.computeHash([]), () => this.getProcessingConnectorsColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProcessingConnectorsColGapForAngular__update' + this.computeHash([]), () => this.getProcessingConnectorsColGapForAngular__update())
        )).then(__v => this.getProcessingConnectorsColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProcessingConnectorsColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProcessingConnectorsColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProcessingConnectorsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getProcessingConnectorsHeightForAngular__CachedResult: string = undefined;
    public getProcessingConnectorsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProcessingConnectorsHeightForAngular__CachedResult === undefined) {
            this.getProcessingConnectorsHeightForAngular__CachedResult = null;
            this.getProcessingConnectorsHeightForAngular__update();
        }
        return this.getProcessingConnectorsHeightForAngular__CachedResult;
    }

    public getProcessingConnectorsHeightForAngular__update(): void {
        
        Promise.resolve(this.getProcessingConnectorsHeightForAngular(
            this.createDomainObserverRegisterFunction('getProcessingConnectorsHeightForAngular__update' + this.computeHash([]), () => this.getProcessingConnectorsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProcessingConnectorsHeightForAngular__update' + this.computeHash([]), () => this.getProcessingConnectorsHeightForAngular__update())
        )).then(__v => this.getProcessingConnectorsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProcessingConnectorsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProcessingConnectorsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell10A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell10A_11(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell10AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell10AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell10AForAngular__CachedResult === undefined) {
            this.getGemGridCell10AForAngular__CachedResult = null;
            this.getGemGridCell10AForAngular__update();
        }
        return this.getGemGridCell10AForAngular__CachedResult;
    }

    public getGemGridCell10AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell10AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell10AForAngular__update' + this.computeHash([]), () => this.getGemGridCell10AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell10AForAngular__update' + this.computeHash([]), () => this.getGemGridCell10AForAngular__update())
        )).then(__v => this.getGemGridCell10AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell10AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell10A(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGemGridCell11A_12(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<number> {
        return this.gemGridCell11A_12;
    }

    private getGemGridCell11A_12ForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell11A_12ForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell11A_12ForAngular__CachedResult === undefined) {
            this.getGemGridCell11A_12ForAngular__CachedResult = null;
            this.getGemGridCell11A_12ForAngular__update();
        }
        return this.getGemGridCell11A_12ForAngular__CachedResult;
    }

    public getGemGridCell11A_12ForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell11A_12ForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell11A_12ForAngular__update' + this.computeHash([]), () => this.getGemGridCell11A_12ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell11A_12ForAngular__update' + this.computeHash([]), () => this.getGemGridCell11A_12ForAngular__update())
        )).then(__v => this.getGemGridCell11A_12ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell11A_12ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell11A_12(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getProcessingPlaceMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        const val_$: Array<MonitoringMachine> = (await GemListUtil.toArraySync(__regObsToStateVar(await this.getMachines(__regObsToDomainObj, __regObsToStateVar), "_machines")));
        return val_$;
    }

    private getProcessingPlaceMachinesForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getProcessingPlaceMachinesForAngular__ChangeDetection(): Array<MonitoringMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProcessingPlaceMachinesForAngular__CachedResult === undefined) {
            this.getProcessingPlaceMachinesForAngular__CachedResult = null;
            this.getProcessingPlaceMachinesForAngular__update();
        }
        return this.getProcessingPlaceMachinesForAngular__CachedResult;
    }

    public getProcessingPlaceMachinesForAngular__update(): void {
        
        Promise.resolve(this.getProcessingPlaceMachinesForAngular(
            this.createDomainObserverRegisterFunction('getProcessingPlaceMachinesForAngular__update' + this.computeHash([]), () => this.getProcessingPlaceMachinesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProcessingPlaceMachinesForAngular__update' + this.computeHash([]), () => this.getProcessingPlaceMachinesForAngular__update())
        )).then(__v => this.getProcessingPlaceMachinesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getProcessingPlaceMachinesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getProcessingPlaceMachines(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getProcessingPlaceLinePosition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        if (false){
            return null;
        }
        const val_$: number = 4;
        return val_$;
    }

    private getProcessingPlaceLinePositionForAngular__CachedResult: number = undefined;
    public getProcessingPlaceLinePositionForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProcessingPlaceLinePositionForAngular__CachedResult === undefined) {
            this.getProcessingPlaceLinePositionForAngular__CachedResult = null;
            this.getProcessingPlaceLinePositionForAngular__update();
        }
        return this.getProcessingPlaceLinePositionForAngular__CachedResult;
    }

    public getProcessingPlaceLinePositionForAngular__update(): void {
        
        Promise.resolve(this.getProcessingPlaceLinePositionForAngular(
            this.createDomainObserverRegisterFunction('getProcessingPlaceLinePositionForAngular__update' + this.computeHash([]), () => this.getProcessingPlaceLinePositionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProcessingPlaceLinePositionForAngular__update' + this.computeHash([]), () => this.getProcessingPlaceLinePositionForAngular__update())
        )).then(__v => this.getProcessingPlaceLinePositionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProcessingPlaceLinePositionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.getProcessingPlaceLinePosition(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGemGridCell11A(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        if (false){
            return null;
        }
        const val_$: Array<number> = (await GemListUtil.toArraySync(await this.getGemGridCell11A_12(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemGridCell11AForAngular__CachedResult: Array<number> = undefined;
    public getGemGridCell11AForAngular__ChangeDetection(): Array<number> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemGridCell11AForAngular__CachedResult === undefined) {
            this.getGemGridCell11AForAngular__CachedResult = null;
            this.getGemGridCell11AForAngular__update();
        }
        return this.getGemGridCell11AForAngular__CachedResult;
    }

    public getGemGridCell11AForAngular__update(): void {
        
        Promise.resolve(this.getGemGridCell11AForAngular(
            this.createDomainObserverRegisterFunction('getGemGridCell11AForAngular__update' + this.computeHash([]), () => this.getGemGridCell11AForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemGridCell11AForAngular__update' + this.computeHash([]), () => this.getGemGridCell11AForAngular__update())
        )).then(__v => this.getGemGridCell11AForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemGridCell11AForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemGridCell11A(__regObsToDomainObj, __regObsToStateVar)))));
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

    async initGemGridCell11A_12() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(7)>0);
        /* add */(tmp_$.push(3)>0);
        this.gemGridCell11A_12 = tmp_$;
    }

    async initGemGridCell10A_11() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(7)>0);
        /* add */(tmp_$.push(2)>0);
        this.gemGridCell10A_11 = tmp_$;
        await this.initGemGridCell11A_12();
    }

    async initGemGridCell9A_10() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(9)>0);
        /* add */(tmp_$.push(1)>0);
        this.gemGridCell9A_10 = tmp_$;
        await this.initGemGridCell10A_11();
    }

    async initGemGridCell8A_9() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(8)>0);
        /* add */(tmp_$.push(1)>0);
        this.gemGridCell8A_9 = tmp_$;
        await this.initGemGridCell9A_10();
    }

    async initGemGridCell7A_8() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(7)>0);
        /* add */(tmp_$.push(1)>0);
        this.gemGridCell7A_8 = tmp_$;
        await this.initGemGridCell8A_9();
    }

    async initGemGridCell6A_7() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(6)>0);
        /* add */(tmp_$.push(1)>0);
        this.gemGridCell6A_7 = tmp_$;
        await this.initGemGridCell7A_8();
    }

    async initGemGridCell5A_6() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(5)>0);
        /* add */(tmp_$.push(1)>0);
        this.gemGridCell5A_6 = tmp_$;
        await this.initGemGridCell6A_7();
    }

    async initGemGridCell4A_5() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(4)>0);
        /* add */(tmp_$.push(1)>0);
        this.gemGridCell4A_5 = tmp_$;
        await this.initGemGridCell5A_6();
    }

    async initGemGridCell3A_4() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(3)>0);
        /* add */(tmp_$.push(1)>0);
        this.gemGridCell3A_4 = tmp_$;
        await this.initGemGridCell4A_5();
    }

    async initGemGridCell2A_3() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(2)>0);
        /* add */(tmp_$.push(1)>0);
        this.gemGridCell2A_3 = tmp_$;
        await this.initGemGridCell3A_4();
    }

    async initGemGridCell1A_2() {
        const tmp_$: Array<number> = <any>([]);
        /* add */(tmp_$.push(1)>0);
        /* add */(tmp_$.push(1)>0);
        this.gemGridCell1A_2 = tmp_$;
        await this.initGemGridCell2A_3();
    }

    async initFlowGridY_1() {
        const tmp_$: Array<string> = <any>([]);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        /* add */(tmp_$.push("auto")>0);
        this.flowGridY_1 = tmp_$;
        await this.initGemGridCell1A_2();
    }

    async initFlowGridX_0() {
        const tmp_$: Array<string> = <any>([]);
        /* add */(tmp_$.push("minmax(10.75rem, 1fr)")>0);
        /* add */(tmp_$.push("1.75rem")>0);
        /* add */(tmp_$.push("minmax(10.75rem, 1fr)")>0);
        /* add */(tmp_$.push("1.75rem")>0);
        /* add */(tmp_$.push("minmax(10.75rem, 1fr)")>0);
        /* add */(tmp_$.push("1.75rem")>0);
        /* add */(tmp_$.push("minmax(10.75rem, 1fr)")>0);
        /* add */(tmp_$.push("1.75rem")>0);
        /* add */(tmp_$.push("minmax(10.75rem, 1fr)")>0);
        this.flowGridX_0 = tmp_$;
        await this.initFlowGridY_1();
    }

    async initMachines() {
        if (!this._machinesSetExternally){
            this.setMachinesInternal((await GemListUtil.toArraySync((await DtpsManager.getMonitoringMachineList()))));
        }
        await this.initFlowGridX_0();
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
MachineFlow["__class"] = "gui.monitoring.MachineFlow";
MachineFlow["__interfaces"] = ["dtps.DtpsObserver"];




