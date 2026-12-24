/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimPackageCommandSendingObserver implements SimPackageObserver {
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
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {SimPackage} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetPackageId(p: SimPackage, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimPackage_setPackageId(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimPackage} p
     * @param {Colour} oldValue
     * @param {Colour} o
     */
    public async notifySetColour(p: SimPackage, oldValue: Colour, o: Colour) {
        await CommandManager.sendCommandToSubscribers<any>(new SimPackage_setColour(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimPackage} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMachineName(p: SimPackage, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimPackage_setMachineName(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimPackage} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetProgressPercent(p: SimPackage, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimPackage_setProgressPercent(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimPackage} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetCompleted(p: SimPackage, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new SimPackage_setCompleted(p.getGemId(), o));
    }

    constructor() {
    }
}
SimPackageCommandSendingObserver["__class"] = "ftdt.client.SimPackageCommandSendingObserver";
SimPackageCommandSendingObserver["__interfaces"] = ["ftdt.SimPackageObserver"];





import { SimPackage_setProgressPercent } from 'ftdt/commands/SimPackage_setProgressPercent';


import { SimPackage_setPackageId } from 'ftdt/commands/SimPackage_setPackageId';


import { SimPackage_setMachineName } from 'ftdt/commands/SimPackage_setMachineName';


import { SimPackage_setCompleted } from 'ftdt/commands/SimPackage_setCompleted';


import { SimPackage_setColour } from 'ftdt/commands/SimPackage_setColour';


import { SimPackageObserver } from 'ftdt/SimPackageObserver';


import { SimPackage } from 'ftdt/SimPackage';


import { Colour } from 'ftdt/Colour';

