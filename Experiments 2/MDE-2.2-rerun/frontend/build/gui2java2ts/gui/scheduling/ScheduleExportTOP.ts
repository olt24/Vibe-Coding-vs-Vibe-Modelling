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
export abstract class ScheduleExportTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = ScheduleExportTOP.nextId++;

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
            let hash: number = ScheduleExportTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.ScheduleExport" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.ScheduleExport" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _schedules: Array<Schedule>;

    _schedulesSetExternally: boolean;

    public constructor() {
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
        
        ComponentObserverManager.callStateVariableObserver("_schedules", "gui.scheduling.ScheduleExport" + this.uniqueIdentifier);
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

    public async csv(val_$_$0: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public getDownloadFileName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "schedules.csv";
        return val_$;
    }

    private getDownloadFileNameForAngular__CachedResult: string = undefined;
    public getDownloadFileNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDownloadFileNameForAngular__CachedResult === undefined) {
            this.getDownloadFileNameForAngular__CachedResult = null;
            this.getDownloadFileNameForAngular__update();
        }
        return this.getDownloadFileNameForAngular__CachedResult;
    }

    public getDownloadFileNameForAngular__update(): void {
        
        Promise.resolve(this.getDownloadFileNameForAngular(
            this.createDomainObserverRegisterFunction('getDownloadFileNameForAngular__update' + this.computeHash([]), () => this.getDownloadFileNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDownloadFileNameForAngular__update' + this.computeHash([]), () => this.getDownloadFileNameForAngular__update())
        )).then(__v => this.getDownloadFileNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDownloadFileNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDownloadFileName(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getDownloadContent(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.csv((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDownloadContentForAngular__CachedResult: string = undefined;
    public getDownloadContentForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDownloadContentForAngular__CachedResult === undefined) {
            this.getDownloadContentForAngular__CachedResult = null;
            this.getDownloadContentForAngular__update();
        }
        return this.getDownloadContentForAngular__CachedResult;
    }

    public getDownloadContentForAngular__update(): void {
        
        Promise.resolve(this.getDownloadContentForAngular(
            this.createDomainObserverRegisterFunction('getDownloadContentForAngular__update' + this.computeHash([]), () => this.getDownloadContentForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDownloadContentForAngular__update' + this.computeHash([]), () => this.getDownloadContentForAngular__update())
        )).then(__v => this.getDownloadContentForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getDownloadContentForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getDownloadContent(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDownloadLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Export schedules";
        return val_$;
    }

    private getDownloadLabelForAngular__CachedResult: string = undefined;
    public getDownloadLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDownloadLabelForAngular__CachedResult === undefined) {
            this.getDownloadLabelForAngular__CachedResult = null;
            this.getDownloadLabelForAngular__update();
        }
        return this.getDownloadLabelForAngular__CachedResult;
    }

    public getDownloadLabelForAngular__update(): void {
        
        Promise.resolve(this.getDownloadLabelForAngular(
            this.createDomainObserverRegisterFunction('getDownloadLabelForAngular__update' + this.computeHash([]), () => this.getDownloadLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDownloadLabelForAngular__update' + this.computeHash([]), () => this.getDownloadLabelForAngular__update())
        )).then(__v => this.getDownloadLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDownloadLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDownloadLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getExportColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getExportColumnHeightForAngular__CachedResult: string = undefined;
    public getExportColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExportColumnHeightForAngular__CachedResult === undefined) {
            this.getExportColumnHeightForAngular__CachedResult = null;
            this.getExportColumnHeightForAngular__update();
        }
        return this.getExportColumnHeightForAngular__CachedResult;
    }

    public getExportColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getExportColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getExportColumnHeightForAngular__update' + this.computeHash([]), () => this.getExportColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExportColumnHeightForAngular__update' + this.computeHash([]), () => this.getExportColumnHeightForAngular__update())
        )).then(__v => this.getExportColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getExportColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getExportColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initSchedules() {
        if (!this._schedulesSetExternally){
            this.setSchedulesInternal((await GemListUtil.toArraySync((await DtpsManager.getScheduleList()))));
        }
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSchedules();
    }

    public destroy() {
    }
}
ScheduleExportTOP["__class"] = "gui.scheduling.ScheduleExportTOP";



