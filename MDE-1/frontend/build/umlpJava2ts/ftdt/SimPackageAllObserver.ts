/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimPackageAllObserver implements SimPackageObserver {
    /* Default method injected from ftdt.SimPackageObserver */
    async maybeNotifySetPackageId(simPackage: SimPackage, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetPackageId(simPackage, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimPackageObserver */
    async maybeNotifySetColour(simPackage: SimPackage, oldValue: Colour, o: Colour, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetColour(simPackage, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimPackageObserver */
    async maybeNotifySetMachineName(simPackage: SimPackage, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetMachineName(simPackage, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimPackageObserver */
    async maybeNotifySetProgressPercent(simPackage: SimPackage, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetProgressPercent(simPackage, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimPackageObserver */
    async maybeNotifySetCompleted(simPackage: SimPackage, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCompleted(simPackage, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimPackageObserver */
    notifyBuild(simPackage: SimPackage) {
    }
    /* Default method injected from ftdt.SimPackageObserver */
    maybeNotifyBuild(simPackage: SimPackage, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(simPackage);
        }
    }
    /*private*/ consumer: (p1: void) => void;

    public constructor(consumer: (p1: void) => void) {
        if (this.consumer === undefined) { this.consumer = null; }
        this.consumer = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(consumer));
    }

    /**
     * 
     * @return {NotificationScope}
     */
    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    /**
     * 
     * @param {SimPackage} simPackage
     * @param {number} oldValue
     * @param {number} packageId
     */
    public async notifySetPackageId(simPackage: SimPackage, oldValue: number, packageId: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimPackage} simPackage
     * @param {Colour} oldValue
     * @param {Colour} colour
     */
    public async notifySetColour(simPackage: SimPackage, oldValue: Colour, colour: Colour) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimPackage} simPackage
     * @param {string} oldValue
     * @param {string} machineName
     */
    public async notifySetMachineName(simPackage: SimPackage, oldValue: string, machineName: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimPackage} simPackage
     * @param {number} oldValue
     * @param {number} progressPercent
     */
    public async notifySetProgressPercent(simPackage: SimPackage, oldValue: number, progressPercent: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimPackage} simPackage
     * @param {boolean} oldValue
     * @param {boolean} completed
     */
    public async notifySetCompleted(simPackage: SimPackage, oldValue: boolean, completed: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
SimPackageAllObserver["__class"] = "ftdt.SimPackageAllObserver";
SimPackageAllObserver["__interfaces"] = ["ftdt.SimPackageObserver"];





import { SimPackageObserver } from 'ftdt/SimPackageObserver';


import { SimPackage } from 'ftdt/SimPackage';


import { Colour } from 'ftdt/Colour';

