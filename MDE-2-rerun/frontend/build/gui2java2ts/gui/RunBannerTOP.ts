/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class RunBannerTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = RunBannerTOP.nextId++;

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
            let hash: number = RunBannerTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.RunBanner" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.RunBanner" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _answers: number;

    _answersSetExternally: boolean;

    public constructor() {
        if (this._answers === undefined) { this._answers = null; }
        this._answersSetExternally = false;
    }

    public getAnswers(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this._answers;
    }

    private getAnswersForAngular__CachedResult: number = undefined;
    public getAnswersForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getAnswersForAngular__CachedResult === undefined) {
            this.getAnswersForAngular__CachedResult = null;
            this.getAnswersForAngular__update();
        }
        return this.getAnswersForAngular__CachedResult;
    }

    public getAnswersForAngular__update(): void {
        
        Promise.resolve(this.getAnswersForAngular(
            this.createDomainObserverRegisterFunction('getAnswersForAngular__update' + this.computeHash([]), () => this.getAnswersForAngular__update()),
            this.createStateVarObserverRegisterFunction('getAnswersForAngular__update' + this.computeHash([]), () => this.getAnswersForAngular__update())
        )).then(__v => this.getAnswersForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getAnswersForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return __regObsToStateVar(this.getAnswers(__regObsToDomainObj, __regObsToStateVar), "_answers");
    }

    public notifyAnswersObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_answers", "gui.RunBanner" + this.uniqueIdentifier);
        this.getAnswersForAngular__update();
    }

    public setAnswers(val: number) {
        this._answersSetExternally = true;
        this._answers = val;
        this.notifyAnswersObservers();
    }

    setAnswersInternal(val: number) {
        this._answers = val;
    }

    public async isRunActive(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public getActiveTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "A simulation run is active";
        return val_$;
    }

    private getActiveTextValueForAngular__CachedResult: string = undefined;
    public getActiveTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActiveTextValueForAngular__CachedResult === undefined) {
            this.getActiveTextValueForAngular__CachedResult = null;
            this.getActiveTextValueForAngular__update();
        }
        return this.getActiveTextValueForAngular__CachedResult;
    }

    public getActiveTextValueForAngular__update(): void {
        
        Promise.resolve(this.getActiveTextValueForAngular(
            this.createDomainObserverRegisterFunction('getActiveTextValueForAngular__update' + this.computeHash([]), () => this.getActiveTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActiveTextValueForAngular__update' + this.computeHash([]), () => this.getActiveTextValueForAngular__update())
        )).then(__v => this.getActiveTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActiveTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActiveTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getActiveBannerHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getActiveBannerHeightForAngular__CachedResult: string = undefined;
    public getActiveBannerHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActiveBannerHeightForAngular__CachedResult === undefined) {
            this.getActiveBannerHeightForAngular__CachedResult = null;
            this.getActiveBannerHeightForAngular__update();
        }
        return this.getActiveBannerHeightForAngular__CachedResult;
    }

    public getActiveBannerHeightForAngular__update(): void {
        
        Promise.resolve(this.getActiveBannerHeightForAngular(
            this.createDomainObserverRegisterFunction('getActiveBannerHeightForAngular__update' + this.computeHash([]), () => this.getActiveBannerHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActiveBannerHeightForAngular__update' + this.computeHash([]), () => this.getActiveBannerHeightForAngular__update())
        )).then(__v => this.getActiveBannerHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActiveBannerHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActiveBannerHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getActiveBannerRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.25rem";
        return val_$;
    }

    private getActiveBannerRowGapForAngular__CachedResult: string = undefined;
    public getActiveBannerRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActiveBannerRowGapForAngular__CachedResult === undefined) {
            this.getActiveBannerRowGapForAngular__CachedResult = null;
            this.getActiveBannerRowGapForAngular__update();
        }
        return this.getActiveBannerRowGapForAngular__CachedResult;
    }

    public getActiveBannerRowGapForAngular__update(): void {
        
        Promise.resolve(this.getActiveBannerRowGapForAngular(
            this.createDomainObserverRegisterFunction('getActiveBannerRowGapForAngular__update' + this.computeHash([]), () => this.getActiveBannerRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActiveBannerRowGapForAngular__update' + this.computeHash([]), () => this.getActiveBannerRowGapForAngular__update())
        )).then(__v => this.getActiveBannerRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActiveBannerRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActiveBannerRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.isRunActive(__regObsToDomainObj, __regObsToStateVar);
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

    public async hasEndedRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public async getEndedText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getEndedTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getEndedText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getEndedTextValueForAngular__CachedResult: string = undefined;
    public getEndedTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEndedTextValueForAngular__CachedResult === undefined) {
            this.getEndedTextValueForAngular__CachedResult = null;
            this.getEndedTextValueForAngular__update();
        }
        return this.getEndedTextValueForAngular__CachedResult;
    }

    public getEndedTextValueForAngular__update(): void {
        
        Promise.resolve(this.getEndedTextValueForAngular(
            this.createDomainObserverRegisterFunction('getEndedTextValueForAngular__update' + this.computeHash([]), () => this.getEndedTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEndedTextValueForAngular__update' + this.computeHash([]), () => this.getEndedTextValueForAngular__update())
        )).then(__v => this.getEndedTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getEndedTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getEndedTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEndedTextWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getEndedTextWidthForAngular__CachedResult: string = undefined;
    public getEndedTextWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEndedTextWidthForAngular__CachedResult === undefined) {
            this.getEndedTextWidthForAngular__CachedResult = null;
            this.getEndedTextWidthForAngular__update();
        }
        return this.getEndedTextWidthForAngular__CachedResult;
    }

    public getEndedTextWidthForAngular__update(): void {
        
        Promise.resolve(this.getEndedTextWidthForAngular(
            this.createDomainObserverRegisterFunction('getEndedTextWidthForAngular__update' + this.computeHash([]), () => this.getEndedTextWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEndedTextWidthForAngular__update' + this.computeHash([]), () => this.getEndedTextWidthForAngular__update())
        )).then(__v => this.getEndedTextWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEndedTextWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEndedTextWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async openResults(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getOpenResultsButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Open results";
        return val_$;
    }

    private getOpenResultsButtonLabelForAngular__CachedResult: string = undefined;
    public getOpenResultsButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenResultsButtonLabelForAngular__CachedResult === undefined) {
            this.getOpenResultsButtonLabelForAngular__CachedResult = null;
            this.getOpenResultsButtonLabelForAngular__update();
        }
        return this.getOpenResultsButtonLabelForAngular__CachedResult;
    }

    public getOpenResultsButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getOpenResultsButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getOpenResultsButtonLabelForAngular__update' + this.computeHash([]), () => this.getOpenResultsButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOpenResultsButtonLabelForAngular__update' + this.computeHash([]), () => this.getOpenResultsButtonLabelForAngular__update())
        )).then(__v => this.getOpenResultsButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOpenResultsButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOpenResultsButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async openResultsButtonLeftClick(event_$: void) {
        if (await this.openResults() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.openResults()));
        }
    }

    public getEndedBannerColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getEndedBannerColGapForAngular__CachedResult: string = undefined;
    public getEndedBannerColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEndedBannerColGapForAngular__CachedResult === undefined) {
            this.getEndedBannerColGapForAngular__CachedResult = null;
            this.getEndedBannerColGapForAngular__update();
        }
        return this.getEndedBannerColGapForAngular__CachedResult;
    }

    public getEndedBannerColGapForAngular__update(): void {
        
        Promise.resolve(this.getEndedBannerColGapForAngular(
            this.createDomainObserverRegisterFunction('getEndedBannerColGapForAngular__update' + this.computeHash([]), () => this.getEndedBannerColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEndedBannerColGapForAngular__update' + this.computeHash([]), () => this.getEndedBannerColGapForAngular__update())
        )).then(__v => this.getEndedBannerColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEndedBannerColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEndedBannerColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEndedBannerVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getEndedBannerVAlignForAngular__CachedResult: string = undefined;
    public getEndedBannerVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEndedBannerVAlignForAngular__CachedResult === undefined) {
            this.getEndedBannerVAlignForAngular__CachedResult = null;
            this.getEndedBannerVAlignForAngular__update();
        }
        return this.getEndedBannerVAlignForAngular__CachedResult;
    }

    public getEndedBannerVAlignForAngular__update(): void {
        
        Promise.resolve(this.getEndedBannerVAlignForAngular(
            this.createDomainObserverRegisterFunction('getEndedBannerVAlignForAngular__update' + this.computeHash([]), () => this.getEndedBannerVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEndedBannerVAlignForAngular__update' + this.computeHash([]), () => this.getEndedBannerVAlignForAngular__update())
        )).then(__v => this.getEndedBannerVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEndedBannerVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEndedBannerVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.hasEndedRun(__regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getGuard1ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard1Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public async isResultsOffered(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public async getOfferText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getOfferTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getOfferText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getOfferTextValueForAngular__CachedResult: string = undefined;
    public getOfferTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOfferTextValueForAngular__CachedResult === undefined) {
            this.getOfferTextValueForAngular__CachedResult = null;
            this.getOfferTextValueForAngular__update();
        }
        return this.getOfferTextValueForAngular__CachedResult;
    }

    public getOfferTextValueForAngular__update(): void {
        
        Promise.resolve(this.getOfferTextValueForAngular(
            this.createDomainObserverRegisterFunction('getOfferTextValueForAngular__update' + this.computeHash([]), () => this.getOfferTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOfferTextValueForAngular__update' + this.computeHash([]), () => this.getOfferTextValueForAngular__update())
        )).then(__v => this.getOfferTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getOfferTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getOfferTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async acceptOffer(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getOfferOpenButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Open results";
        return val_$;
    }

    private getOfferOpenButtonLabelForAngular__CachedResult: string = undefined;
    public getOfferOpenButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOfferOpenButtonLabelForAngular__CachedResult === undefined) {
            this.getOfferOpenButtonLabelForAngular__CachedResult = null;
            this.getOfferOpenButtonLabelForAngular__update();
        }
        return this.getOfferOpenButtonLabelForAngular__CachedResult;
    }

    public getOfferOpenButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getOfferOpenButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getOfferOpenButtonLabelForAngular__update' + this.computeHash([]), () => this.getOfferOpenButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOfferOpenButtonLabelForAngular__update' + this.computeHash([]), () => this.getOfferOpenButtonLabelForAngular__update())
        )).then(__v => this.getOfferOpenButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOfferOpenButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOfferOpenButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async offerOpenButtonLeftClick(event_$: void) {
        if (await this.acceptOffer() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.acceptOffer()));
        }
    }

    public declineOffer(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getOfferCloseButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Not now";
        return val_$;
    }

    private getOfferCloseButtonLabelForAngular__CachedResult: string = undefined;
    public getOfferCloseButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOfferCloseButtonLabelForAngular__CachedResult === undefined) {
            this.getOfferCloseButtonLabelForAngular__CachedResult = null;
            this.getOfferCloseButtonLabelForAngular__update();
        }
        return this.getOfferCloseButtonLabelForAngular__CachedResult;
    }

    public getOfferCloseButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getOfferCloseButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getOfferCloseButtonLabelForAngular__update' + this.computeHash([]), () => this.getOfferCloseButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOfferCloseButtonLabelForAngular__update' + this.computeHash([]), () => this.getOfferCloseButtonLabelForAngular__update())
        )).then(__v => this.getOfferCloseButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOfferCloseButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOfferCloseButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public offerCloseButtonLeftClick(event_$: void) {
        if (this.declineOffer() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.declineOffer());
        }
    }

    public getOfferRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getOfferRowColGapForAngular__CachedResult: string = undefined;
    public getOfferRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOfferRowColGapForAngular__CachedResult === undefined) {
            this.getOfferRowColGapForAngular__CachedResult = null;
            this.getOfferRowColGapForAngular__update();
        }
        return this.getOfferRowColGapForAngular__CachedResult;
    }

    public getOfferRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getOfferRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getOfferRowColGapForAngular__update' + this.computeHash([]), () => this.getOfferRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOfferRowColGapForAngular__update' + this.computeHash([]), () => this.getOfferRowColGapForAngular__update())
        )).then(__v => this.getOfferRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOfferRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOfferRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemColumn3RowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getGemColumn3RowGapForAngular__CachedResult: string = undefined;
    public getGemColumn3RowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemColumn3RowGapForAngular__CachedResult === undefined) {
            this.getGemColumn3RowGapForAngular__CachedResult = null;
            this.getGemColumn3RowGapForAngular__update();
        }
        return this.getGemColumn3RowGapForAngular__CachedResult;
    }

    public getGemColumn3RowGapForAngular__update(): void {
        
        Promise.resolve(this.getGemColumn3RowGapForAngular(
            this.createDomainObserverRegisterFunction('getGemColumn3RowGapForAngular__update' + this.computeHash([]), () => this.getGemColumn3RowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemColumn3RowGapForAngular__update' + this.computeHash([]), () => this.getGemColumn3RowGapForAngular__update())
        )).then(__v => this.getGemColumn3RowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemColumn3RowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemColumn3RowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOfferPanelTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Run finished";
        return val_$;
    }

    private getOfferPanelTitleForAngular__CachedResult: string = undefined;
    public getOfferPanelTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOfferPanelTitleForAngular__CachedResult === undefined) {
            this.getOfferPanelTitleForAngular__CachedResult = null;
            this.getOfferPanelTitleForAngular__update();
        }
        return this.getOfferPanelTitleForAngular__CachedResult;
    }

    public getOfferPanelTitleForAngular__update(): void {
        
        Promise.resolve(this.getOfferPanelTitleForAngular(
            this.createDomainObserverRegisterFunction('getOfferPanelTitleForAngular__update' + this.computeHash([]), () => this.getOfferPanelTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOfferPanelTitleForAngular__update' + this.computeHash([]), () => this.getOfferPanelTitleForAngular__update())
        )).then(__v => this.getOfferPanelTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOfferPanelTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOfferPanelTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOfferPanelWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "26rem";
        return val_$;
    }

    private getOfferPanelWidthForAngular__CachedResult: string = undefined;
    public getOfferPanelWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOfferPanelWidthForAngular__CachedResult === undefined) {
            this.getOfferPanelWidthForAngular__CachedResult = null;
            this.getOfferPanelWidthForAngular__update();
        }
        return this.getOfferPanelWidthForAngular__CachedResult;
    }

    public getOfferPanelWidthForAngular__update(): void {
        
        Promise.resolve(this.getOfferPanelWidthForAngular(
            this.createDomainObserverRegisterFunction('getOfferPanelWidthForAngular__update' + this.computeHash([]), () => this.getOfferPanelWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOfferPanelWidthForAngular__update' + this.computeHash([]), () => this.getOfferPanelWidthForAngular__update())
        )).then(__v => this.getOfferPanelWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOfferPanelWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOfferPanelWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOfferDialogHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getOfferDialogHeightForAngular__CachedResult: string = undefined;
    public getOfferDialogHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOfferDialogHeightForAngular__CachedResult === undefined) {
            this.getOfferDialogHeightForAngular__CachedResult = null;
            this.getOfferDialogHeightForAngular__update();
        }
        return this.getOfferDialogHeightForAngular__CachedResult;
    }

    public getOfferDialogHeightForAngular__update(): void {
        
        Promise.resolve(this.getOfferDialogHeightForAngular(
            this.createDomainObserverRegisterFunction('getOfferDialogHeightForAngular__update' + this.computeHash([]), () => this.getOfferDialogHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOfferDialogHeightForAngular__update' + this.computeHash([]), () => this.getOfferDialogHeightForAngular__update())
        )).then(__v => this.getOfferDialogHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOfferDialogHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOfferDialogHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.isResultsOffered(__regObsToStateVar(this.getAnswers(__regObsToDomainObj, __regObsToStateVar), "_answers"), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard2ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard2ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard2ConditionForAngular__CachedResult === undefined) {
            this.getGuard2ConditionForAngular__CachedResult = null;
            this.getGuard2ConditionForAngular__update();
        }
        return this.getGuard2ConditionForAngular__CachedResult;
    }

    public getGuard2ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard2ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard2ConditionForAngular__update' + this.computeHash([]), () => this.getGuard2ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard2ConditionForAngular__update' + this.computeHash([]), () => this.getGuard2ConditionForAngular__update())
        )).then(__v => this.getGuard2ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGuard2ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard2Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBannerHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBannerHeightForAngular__CachedResult: string = undefined;
    public getBannerHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBannerHeightForAngular__CachedResult === undefined) {
            this.getBannerHeightForAngular__CachedResult = null;
            this.getBannerHeightForAngular__update();
        }
        return this.getBannerHeightForAngular__CachedResult;
    }

    public getBannerHeightForAngular__update(): void {
        
        Promise.resolve(this.getBannerHeightForAngular(
            this.createDomainObserverRegisterFunction('getBannerHeightForAngular__update' + this.computeHash([]), () => this.getBannerHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBannerHeightForAngular__update' + this.computeHash([]), () => this.getBannerHeightForAngular__update())
        )).then(__v => this.getBannerHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBannerHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBannerHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    initAnswers() {
        if (!this._answersSetExternally){
            this.setAnswers(0);
        }
    }

    protected allVarsInited: boolean = false;
    public init() {
        this.initAnswers();
    }

    public destroy() {
    }
}
RunBannerTOP["__class"] = "gui.RunBannerTOP";



