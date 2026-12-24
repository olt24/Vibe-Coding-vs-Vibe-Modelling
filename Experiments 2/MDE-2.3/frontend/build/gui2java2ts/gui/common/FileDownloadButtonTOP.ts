/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class FileDownloadButtonTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = FileDownloadButtonTOP.nextId++;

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
            let hash: number = FileDownloadButtonTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.common.FileDownloadButton" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.common.FileDownloadButton" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _fileName: string;

    _fileNameSetExternally: boolean;

    /*private*/ _content: string;

    _contentSetExternally: boolean;

    public constructor() {
        if (this._fileName === undefined) { this._fileName = null; }
        this._fileNameSetExternally = false;
        if (this._content === undefined) { this._content = null; }
        this._contentSetExternally = false;
    }

    public getFileName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._fileName;
    }

    private getFileNameForAngular__CachedResult: string = undefined;
    public getFileNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFileNameForAngular__CachedResult === undefined) {
            this.getFileNameForAngular__CachedResult = null;
            this.getFileNameForAngular__update();
        }
        return this.getFileNameForAngular__CachedResult;
    }

    public getFileNameForAngular__update(): void {
        
        Promise.resolve(this.getFileNameForAngular(
            this.createDomainObserverRegisterFunction('getFileNameForAngular__update' + this.computeHash([]), () => this.getFileNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFileNameForAngular__update' + this.computeHash([]), () => this.getFileNameForAngular__update())
        )).then(__v => this.getFileNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFileNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getFileName(__regObsToDomainObj, __regObsToStateVar), "_fileName");
    }

    public notifyFileNameObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_fileName", "gui.common.FileDownloadButton" + this.uniqueIdentifier);
        this.getFileNameForAngular__update();
    }

    public setFileName(val: string) {
        this._fileNameSetExternally = true;
        this._fileName = val;
        this.notifyFileNameObservers();
    }

    setFileNameInternal(val: string) {
        this._fileName = val;
    }

    public getContent(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._content;
    }

    private getContentForAngular__CachedResult: string = undefined;
    public getContentForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getContentForAngular__CachedResult === undefined) {
            this.getContentForAngular__CachedResult = null;
            this.getContentForAngular__update();
        }
        return this.getContentForAngular__CachedResult;
    }

    public getContentForAngular__update(): void {
        
        Promise.resolve(this.getContentForAngular(
            this.createDomainObserverRegisterFunction('getContentForAngular__update' + this.computeHash([]), () => this.getContentForAngular__update()),
            this.createStateVarObserverRegisterFunction('getContentForAngular__update' + this.computeHash([]), () => this.getContentForAngular__update())
        )).then(__v => this.getContentForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getContentForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getContent(__regObsToDomainObj, __regObsToStateVar), "_content");
    }

    public notifyContentObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_content", "gui.common.FileDownloadButton" + this.uniqueIdentifier);
        this.getContentForAngular__update();
    }

    public setContent(val: string) {
        this._contentSetExternally = true;
        this._content = val;
        this.notifyContentObservers();
    }

    setContentInternal(val: string) {
        this._content = val;
    }

    public download(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getDownloadButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Export";
        return val_$;
    }

    private getDownloadButtonLabelForAngular__CachedResult: string = undefined;
    public getDownloadButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDownloadButtonLabelForAngular__CachedResult === undefined) {
            this.getDownloadButtonLabelForAngular__CachedResult = null;
            this.getDownloadButtonLabelForAngular__update();
        }
        return this.getDownloadButtonLabelForAngular__CachedResult;
    }

    public getDownloadButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getDownloadButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getDownloadButtonLabelForAngular__update' + this.computeHash([]), () => this.getDownloadButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDownloadButtonLabelForAngular__update' + this.computeHash([]), () => this.getDownloadButtonLabelForAngular__update())
        )).then(__v => this.getDownloadButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDownloadButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDownloadButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public downloadButtonLeftClick(event_$: void) {
        if (this.download() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.download());
        }
    }

    initContent() {
        if (!this._contentSetExternally){
        }
    }

    initFileName() {
        if (!this._fileNameSetExternally){
        }
        this.initContent();
    }

    protected allVarsInited: boolean = false;
    public init() {
        this.initFileName();
    }

    public destroy() {
    }
}
FileDownloadButtonTOP["__class"] = "gui.common.FileDownloadButtonTOP";



