/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class FileUploadButtonTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = FileUploadButtonTOP.nextId++;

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
            let hash: number = FileUploadButtonTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.common.FileUploadButton" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.common.FileUploadButton" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _label: string;

    _labelSetExternally: boolean;

    /*private*/ _fileRead: any;

    _fileReadSetExternally: boolean;

    public constructor() {
        if (this._label === undefined) { this._label = null; }
        this._labelSetExternally = false;
        if (this._fileRead === undefined) { this._fileRead = null; }
        this._fileReadSetExternally = false;
    }

    public getLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._label;
    }

    private getLabelForAngular__CachedResult: string = undefined;
    public getLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelForAngular__CachedResult === undefined) {
            this.getLabelForAngular__CachedResult = null;
            this.getLabelForAngular__update();
        }
        return this.getLabelForAngular__CachedResult;
    }

    public getLabelForAngular__update(): void {
        
        Promise.resolve(this.getLabelForAngular(
            this.createDomainObserverRegisterFunction('getLabelForAngular__update' + this.computeHash([]), () => this.getLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelForAngular__update' + this.computeHash([]), () => this.getLabelForAngular__update())
        )).then(__v => this.getLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getLabel(__regObsToDomainObj, __regObsToStateVar), "_label");
    }

    public notifyLabelObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_label", "gui.common.FileUploadButton" + this.uniqueIdentifier);
        this.getLabelForAngular__update();
    }

    public setLabel(val: string) {
        this._labelSetExternally = true;
        this._label = val;
        this.notifyLabelObservers();
    }

    setLabelInternal(val: string) {
        this._label = val;
    }

    public getFileRead(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): any {
        return this._fileRead;
    }

    private getFileReadForAngular__CachedResult: any = undefined;
    public getFileReadForAngular__ChangeDetection(): any {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFileReadForAngular__CachedResult === undefined) {
            this.getFileReadForAngular__CachedResult = null;
            this.getFileReadForAngular__update();
        }
        return this.getFileReadForAngular__CachedResult;
    }

    public getFileReadForAngular__update(): void {
        
        Promise.resolve(this.getFileReadForAngular(
            this.createDomainObserverRegisterFunction('getFileReadForAngular__update' + this.computeHash([]), () => this.getFileReadForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFileReadForAngular__update' + this.computeHash([]), () => this.getFileReadForAngular__update())
        )).then(__v => this.getFileReadForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFileReadForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): any {
        return __regObsToStateVar(this.getFileRead(__regObsToDomainObj, __regObsToStateVar), "_fileRead");
    }

    public notifyFileReadObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_fileRead", "gui.common.FileUploadButton" + this.uniqueIdentifier);
        this.getFileReadForAngular__update();
    }

    public setFileRead(val: any) {
        this._fileReadSetExternally = true;
        this._fileRead = val;
        this.notifyFileReadObservers();
    }

    setFileReadInternal(val: any) {
        this._fileRead = val;
    }

    public pickFile(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getUploadButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getLabel(__regObsToDomainObj, __regObsToStateVar), "_label");
        return val_$;
    }

    private getUploadButtonLabelForAngular__CachedResult: string = undefined;
    public getUploadButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUploadButtonLabelForAngular__CachedResult === undefined) {
            this.getUploadButtonLabelForAngular__CachedResult = null;
            this.getUploadButtonLabelForAngular__update();
        }
        return this.getUploadButtonLabelForAngular__CachedResult;
    }

    public getUploadButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getUploadButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getUploadButtonLabelForAngular__update' + this.computeHash([]), () => this.getUploadButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUploadButtonLabelForAngular__update' + this.computeHash([]), () => this.getUploadButtonLabelForAngular__update())
        )).then(__v => this.getUploadButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUploadButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUploadButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public uploadButtonLeftClick(event_$: void) {
        if (this.pickFile() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.pickFile());
        }
    }

    initFileRead() {
        if (!this._fileReadSetExternally){
        }
    }

    initLabel() {
        if (!this._labelSetExternally){
        }
        this.initFileRead();
    }

    protected allVarsInited: boolean = false;
    public init() {
        this.initLabel();
    }

    public destroy() {
    }
}
FileUploadButtonTOP["__class"] = "gui.common.FileUploadButtonTOP";



