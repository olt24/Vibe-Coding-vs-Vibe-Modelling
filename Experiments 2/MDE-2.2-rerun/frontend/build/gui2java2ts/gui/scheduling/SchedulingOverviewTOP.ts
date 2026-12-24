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

    public constructor() {
        super();
        if (this._schedules === undefined) { this._schedules = null; }
        this._schedulesSetExternally = false;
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

    public getViewHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Scheduling overview";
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

    public async current(val_$_$0: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return null;
    }

    public async getBoardSchedules(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        const val_$: Array<Schedule> = (await GemListUtil.toArraySync(await this.current((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getBoardSchedulesForAngular__CachedResult: Array<Schedule> = undefined;
    public getBoardSchedulesForAngular__ChangeDetection(): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBoardSchedulesForAngular__CachedResult === undefined) {
            this.getBoardSchedulesForAngular__CachedResult = null;
            this.getBoardSchedulesForAngular__update();
        }
        return this.getBoardSchedulesForAngular__CachedResult;
    }

    public getBoardSchedulesForAngular__update(): void {
        
        Promise.resolve(this.getBoardSchedulesForAngular(
            this.createDomainObserverRegisterFunction('getBoardSchedulesForAngular__update' + this.computeHash([]), () => this.getBoardSchedulesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBoardSchedulesForAngular__update' + this.computeHash([]), () => this.getBoardSchedulesForAngular__update())
        )).then(__v => this.getBoardSchedulesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getBoardSchedulesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getBoardSchedules(__regObsToDomainObj, __regObsToStateVar)))));
    }

    async initSchedules() {
        if (!this._schedulesSetExternally){
            this.setSchedulesInternal((await GemListUtil.toArraySync((await DtpsManager.getScheduleList()))));
        }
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




