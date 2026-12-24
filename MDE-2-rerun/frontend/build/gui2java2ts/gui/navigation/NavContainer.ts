/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export class NavContainer {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = NavContainer.nextId++;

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
            let hash: number = NavContainer.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.navigation.NavContainer" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.navigation.NavContainer" + this.uniqueIdentifier);
        }
    }

    public ngOnDestroy(): void {
        ComponentObserverManager.removeObservers("gui.navigation.NavContainer" + this.uniqueIdentifier);
    }


    protected _router: Router;

    public constructor() {
    }

    public getGemNavItem2Title(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Monitoring";
        return val_$;
    }

    private getGemNavItem2TitleForAngular__CachedResult: string = undefined;
    public getGemNavItem2TitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem2TitleForAngular__CachedResult === undefined) {
            this.getGemNavItem2TitleForAngular__CachedResult = null;
            this.getGemNavItem2TitleForAngular__update();
        }
        return this.getGemNavItem2TitleForAngular__CachedResult;
    }

    public getGemNavItem2TitleForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem2TitleForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem2TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem2TitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem2TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem2TitleForAngular__update())
        )).then(__v => this.getGemNavItem2TitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem2TitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem2Title(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem2Target(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/Monitoring";
        return val_$;
    }

    private getGemNavItem2TargetForAngular__CachedResult: string = undefined;
    public getGemNavItem2TargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem2TargetForAngular__CachedResult === undefined) {
            this.getGemNavItem2TargetForAngular__CachedResult = null;
            this.getGemNavItem2TargetForAngular__update();
        }
        return this.getGemNavItem2TargetForAngular__CachedResult;
    }

    public getGemNavItem2TargetForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem2TargetForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem2TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem2TargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem2TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem2TargetForAngular__update())
        )).then(__v => this.getGemNavItem2TargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem2TargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem2Target(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem3Title(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulation";
        return val_$;
    }

    private getGemNavItem3TitleForAngular__CachedResult: string = undefined;
    public getGemNavItem3TitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem3TitleForAngular__CachedResult === undefined) {
            this.getGemNavItem3TitleForAngular__CachedResult = null;
            this.getGemNavItem3TitleForAngular__update();
        }
        return this.getGemNavItem3TitleForAngular__CachedResult;
    }

    public getGemNavItem3TitleForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem3TitleForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem3TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem3TitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem3TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem3TitleForAngular__update())
        )).then(__v => this.getGemNavItem3TitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem3TitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem3Title(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem3Target(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/Simulation";
        return val_$;
    }

    private getGemNavItem3TargetForAngular__CachedResult: string = undefined;
    public getGemNavItem3TargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem3TargetForAngular__CachedResult === undefined) {
            this.getGemNavItem3TargetForAngular__CachedResult = null;
            this.getGemNavItem3TargetForAngular__update();
        }
        return this.getGemNavItem3TargetForAngular__CachedResult;
    }

    public getGemNavItem3TargetForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem3TargetForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem3TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem3TargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem3TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem3TargetForAngular__update())
        )).then(__v => this.getGemNavItem3TargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem3TargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem3Target(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem4Title(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Packages";
        return val_$;
    }

    private getGemNavItem4TitleForAngular__CachedResult: string = undefined;
    public getGemNavItem4TitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem4TitleForAngular__CachedResult === undefined) {
            this.getGemNavItem4TitleForAngular__CachedResult = null;
            this.getGemNavItem4TitleForAngular__update();
        }
        return this.getGemNavItem4TitleForAngular__CachedResult;
    }

    public getGemNavItem4TitleForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem4TitleForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem4TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem4TitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem4TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem4TitleForAngular__update())
        )).then(__v => this.getGemNavItem4TitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem4TitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem4Title(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem4Target(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/PackageTracking";
        return val_$;
    }

    private getGemNavItem4TargetForAngular__CachedResult: string = undefined;
    public getGemNavItem4TargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem4TargetForAngular__CachedResult === undefined) {
            this.getGemNavItem4TargetForAngular__CachedResult = null;
            this.getGemNavItem4TargetForAngular__update();
        }
        return this.getGemNavItem4TargetForAngular__CachedResult;
    }

    public getGemNavItem4TargetForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem4TargetForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem4TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem4TargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem4TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem4TargetForAngular__update())
        )).then(__v => this.getGemNavItem4TargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem4TargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem4Target(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem5Title(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Runs";
        return val_$;
    }

    private getGemNavItem5TitleForAngular__CachedResult: string = undefined;
    public getGemNavItem5TitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem5TitleForAngular__CachedResult === undefined) {
            this.getGemNavItem5TitleForAngular__CachedResult = null;
            this.getGemNavItem5TitleForAngular__update();
        }
        return this.getGemNavItem5TitleForAngular__CachedResult;
    }

    public getGemNavItem5TitleForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem5TitleForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem5TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem5TitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem5TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem5TitleForAngular__update())
        )).then(__v => this.getGemNavItem5TitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem5TitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem5Title(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem5Target(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/RunList";
        return val_$;
    }

    private getGemNavItem5TargetForAngular__CachedResult: string = undefined;
    public getGemNavItem5TargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem5TargetForAngular__CachedResult === undefined) {
            this.getGemNavItem5TargetForAngular__CachedResult = null;
            this.getGemNavItem5TargetForAngular__update();
        }
        return this.getGemNavItem5TargetForAngular__CachedResult;
    }

    public getGemNavItem5TargetForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem5TargetForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem5TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem5TargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem5TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem5TargetForAngular__update())
        )).then(__v => this.getGemNavItem5TargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem5TargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem5Target(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCompareNavItemTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Compare runs";
        return val_$;
    }

    private getCompareNavItemTitleForAngular__CachedResult: string = undefined;
    public getCompareNavItemTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCompareNavItemTitleForAngular__CachedResult === undefined) {
            this.getCompareNavItemTitleForAngular__CachedResult = null;
            this.getCompareNavItemTitleForAngular__update();
        }
        return this.getCompareNavItemTitleForAngular__CachedResult;
    }

    public getCompareNavItemTitleForAngular__update(): void {
        
        Promise.resolve(this.getCompareNavItemTitleForAngular(
            this.createDomainObserverRegisterFunction('getCompareNavItemTitleForAngular__update' + this.computeHash([]), () => this.getCompareNavItemTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCompareNavItemTitleForAngular__update' + this.computeHash([]), () => this.getCompareNavItemTitleForAngular__update())
        )).then(__v => this.getCompareNavItemTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCompareNavItemTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCompareNavItemTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCompareNavItemTarget(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/RunCompare";
        return val_$;
    }

    private getCompareNavItemTargetForAngular__CachedResult: string = undefined;
    public getCompareNavItemTargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCompareNavItemTargetForAngular__CachedResult === undefined) {
            this.getCompareNavItemTargetForAngular__CachedResult = null;
            this.getCompareNavItemTargetForAngular__update();
        }
        return this.getCompareNavItemTargetForAngular__CachedResult;
    }

    public getCompareNavItemTargetForAngular__update(): void {
        
        Promise.resolve(this.getCompareNavItemTargetForAngular(
            this.createDomainObserverRegisterFunction('getCompareNavItemTargetForAngular__update' + this.computeHash([]), () => this.getCompareNavItemTargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCompareNavItemTargetForAngular__update' + this.computeHash([]), () => this.getCompareNavItemTargetForAngular__update())
        )).then(__v => this.getCompareNavItemTargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCompareNavItemTargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCompareNavItemTarget(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavList1Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "40ch";
        return val_$;
    }

    private getGemNavList1WidthForAngular__CachedResult: string = undefined;
    public getGemNavList1WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavList1WidthForAngular__CachedResult === undefined) {
            this.getGemNavList1WidthForAngular__CachedResult = null;
            this.getGemNavList1WidthForAngular__update();
        }
        return this.getGemNavList1WidthForAngular__CachedResult;
    }

    public getGemNavList1WidthForAngular__update(): void {
        
        Promise.resolve(this.getGemNavList1WidthForAngular(
            this.createDomainObserverRegisterFunction('getGemNavList1WidthForAngular__update' + this.computeHash([]), () => this.getGemNavList1WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavList1WidthForAngular__update' + this.computeHash([]), () => this.getGemNavList1WidthForAngular__update())
        )).then(__v => this.getGemNavList1WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavList1WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavList1Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavList1Height(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100vh";
        return val_$;
    }

    private getGemNavList1HeightForAngular__CachedResult: string = undefined;
    public getGemNavList1HeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavList1HeightForAngular__CachedResult === undefined) {
            this.getGemNavList1HeightForAngular__CachedResult = null;
            this.getGemNavList1HeightForAngular__update();
        }
        return this.getGemNavList1HeightForAngular__CachedResult;
    }

    public getGemNavList1HeightForAngular__update(): void {
        
        Promise.resolve(this.getGemNavList1HeightForAngular(
            this.createDomainObserverRegisterFunction('getGemNavList1HeightForAngular__update' + this.computeHash([]), () => this.getGemNavList1HeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavList1HeightForAngular__update' + this.computeHash([]), () => this.getGemNavList1HeightForAngular__update())
        )).then(__v => this.getGemNavList1HeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavList1HeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavList1Height(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPageContentHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getPageContentHeightForAngular__CachedResult: string = undefined;
    public getPageContentHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageContentHeightForAngular__CachedResult === undefined) {
            this.getPageContentHeightForAngular__CachedResult = null;
            this.getPageContentHeightForAngular__update();
        }
        return this.getPageContentHeightForAngular__CachedResult;
    }

    public getPageContentHeightForAngular__update(): void {
        
        Promise.resolve(this.getPageContentHeightForAngular(
            this.createDomainObserverRegisterFunction('getPageContentHeightForAngular__update' + this.computeHash([]), () => this.getPageContentHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageContentHeightForAngular__update' + this.computeHash([]), () => this.getPageContentHeightForAngular__update())
        )).then(__v => this.getPageContentHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageContentHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageContentHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPageContentHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getPageContentHAlignForAngular__CachedResult: string = undefined;
    public getPageContentHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageContentHAlignForAngular__CachedResult === undefined) {
            this.getPageContentHAlignForAngular__CachedResult = null;
            this.getPageContentHAlignForAngular__update();
        }
        return this.getPageContentHAlignForAngular__CachedResult;
    }

    public getPageContentHAlignForAngular__update(): void {
        
        Promise.resolve(this.getPageContentHAlignForAngular(
            this.createDomainObserverRegisterFunction('getPageContentHAlignForAngular__update' + this.computeHash([]), () => this.getPageContentHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageContentHAlignForAngular__update' + this.computeHash([]), () => this.getPageContentHAlignForAngular__update())
        )).then(__v => this.getPageContentHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageContentHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageContentHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemColumn6HAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getGemColumn6HAlignForAngular__CachedResult: string = undefined;
    public getGemColumn6HAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemColumn6HAlignForAngular__CachedResult === undefined) {
            this.getGemColumn6HAlignForAngular__CachedResult = null;
            this.getGemColumn6HAlignForAngular__update();
        }
        return this.getGemColumn6HAlignForAngular__CachedResult;
    }

    public getGemColumn6HAlignForAngular__update(): void {
        
        Promise.resolve(this.getGemColumn6HAlignForAngular(
            this.createDomainObserverRegisterFunction('getGemColumn6HAlignForAngular__update' + this.computeHash([]), () => this.getGemColumn6HAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemColumn6HAlignForAngular__update' + this.computeHash([]), () => this.getGemColumn6HAlignForAngular__update())
        )).then(__v => this.getGemColumn6HAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemColumn6HAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemColumn6HAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemRow0ColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "25px";
        return val_$;
    }

    private getGemRow0ColGapForAngular__CachedResult: string = undefined;
    public getGemRow0ColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemRow0ColGapForAngular__CachedResult === undefined) {
            this.getGemRow0ColGapForAngular__CachedResult = null;
            this.getGemRow0ColGapForAngular__update();
        }
        return this.getGemRow0ColGapForAngular__CachedResult;
    }

    public getGemRow0ColGapForAngular__update(): void {
        
        Promise.resolve(this.getGemRow0ColGapForAngular(
            this.createDomainObserverRegisterFunction('getGemRow0ColGapForAngular__update' + this.computeHash([]), () => this.getGemRow0ColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemRow0ColGapForAngular__update' + this.computeHash([]), () => this.getGemRow0ColGapForAngular__update())
        )).then(__v => this.getGemRow0ColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemRow0ColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemRow0ColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    protected allVarsInited: boolean = false;
    public init() {
    }

    public destroy() {
    }
}
NavContainer["__class"] = "gui.navigation.NavContainer";



