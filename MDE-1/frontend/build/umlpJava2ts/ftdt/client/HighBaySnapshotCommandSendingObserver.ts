/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class HighBaySnapshotCommandSendingObserver implements HighBaySnapshotObserver {
    /* Default method injected from ftdt.HighBaySnapshotObserver */
    public notifyBuild(highBaySnapshot?: any) {
        if (((highBaySnapshot != null && highBaySnapshot instanceof <any>HighBaySnapshot) || highBaySnapshot === null)) {
            let __args = arguments;
            return <any>(() => {
            })();
        } else if (((highBaySnapshot != null && highBaySnapshot instanceof <any>HighBayData) || highBaySnapshot === null)) {
            return <any>this.notifyBuild$ftdt_HighBayData(highBaySnapshot);
        } else if (((highBaySnapshot != null && highBaySnapshot instanceof <any>MachineData) || highBaySnapshot === null)) {
            return <any>this.notifyBuild$ftdt_MachineData(highBaySnapshot);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.HighBaySnapshotObserver */
    public maybeNotifyBuild(highBaySnapshot?: any, scope?: any) {
        if (((highBaySnapshot != null && highBaySnapshot instanceof <any>HighBaySnapshot) || highBaySnapshot === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(highBaySnapshot);
                }
            })();
        } else if (((highBaySnapshot != null && highBaySnapshot instanceof <any>HighBayData) || highBaySnapshot === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_HighBayData$umlp_backendrte_common_NotificationScope(highBaySnapshot, scope);
        } else if (((highBaySnapshot != null && highBaySnapshot instanceof <any>MachineData) || highBaySnapshot === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_MachineData$umlp_backendrte_common_NotificationScope(highBaySnapshot, scope);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    async maybeNotifySetCantileverForward(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCantileverForward(highBayData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    async maybeNotifySetCantileverBackward(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCantileverBackward(highBayData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    async maybeNotifySetCantileverUp(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCantileverUp(highBayData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    async maybeNotifySetCantileverDown(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCantileverDown(highBayData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    async maybeNotifySetConveyorForward(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetConveyorForward(highBayData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    async maybeNotifySetConveyorBackward(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetConveyorBackward(highBayData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    async maybeNotifySetHorizontal(highBayData: HighBayData, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetHorizontal(highBayData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    async maybeNotifySetHeight(highBayData: HighBayData, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetHeight(highBayData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    notifyBuild$ftdt_HighBayData(highBayData: HighBayData) {
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    maybeNotifyBuild$ftdt_HighBayData$umlp_backendrte_common_NotificationScope(highBayData: HighBayData, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(highBayData);
        }
    }
    /* Default method injected from ftdt.MachineDataObserver */
    async maybeNotifySetMachineName(machineData: MachineData, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetMachineName(machineData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MachineDataObserver */
    async maybeNotifySetState(machineData: MachineData, oldValue: MachineState, o: MachineState, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetState(machineData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MachineDataObserver */
    async maybeNotifySetTimestamp(machineData: MachineData, oldValue: Date, o: Date, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTimestamp(machineData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MachineDataObserver */
    notifyBuild$ftdt_MachineData(machineData: MachineData) {
    }
    /* Default method injected from ftdt.MachineDataObserver */
    maybeNotifyBuild$ftdt_MachineData$umlp_backendrte_common_NotificationScope(machineData: MachineData, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(machineData);
        }
    }
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {HighBayData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetCantileverForward(p: HighBayData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBaySnapshot_setCantileverForward(p.getGemId(), o));
    }

    /**
     * 
     * @param {HighBayData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetCantileverBackward(p: HighBayData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBaySnapshot_setCantileverBackward(p.getGemId(), o));
    }

    /**
     * 
     * @param {HighBayData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetCantileverUp(p: HighBayData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBaySnapshot_setCantileverUp(p.getGemId(), o));
    }

    /**
     * 
     * @param {HighBayData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetCantileverDown(p: HighBayData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBaySnapshot_setCantileverDown(p.getGemId(), o));
    }

    /**
     * 
     * @param {HighBayData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetConveyorForward(p: HighBayData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBaySnapshot_setConveyorForward(p.getGemId(), o));
    }

    /**
     * 
     * @param {HighBayData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetConveyorBackward(p: HighBayData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBaySnapshot_setConveyorBackward(p.getGemId(), o));
    }

    /**
     * 
     * @param {HighBayData} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetHorizontal(p: HighBayData, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBaySnapshot_setHorizontal(p.getGemId(), o));
    }

    /**
     * 
     * @param {HighBayData} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetHeight(p: HighBayData, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBaySnapshot_setHeight(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMachineName(p: MachineData, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBaySnapshot_setMachineName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {MachineState} oldValue
     * @param {MachineState} o
     */
    public async notifySetState(p: MachineData, oldValue: MachineState, o: MachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBaySnapshot_setState(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {Date} oldValue
     * @param {Date} o
     */
    public async notifySetTimestamp(p: MachineData, oldValue: Date, o: Date) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBaySnapshot_setTimestamp(p.getGemId(), o));
    }

    constructor() {
    }
}
HighBaySnapshotCommandSendingObserver["__class"] = "ftdt.client.HighBaySnapshotCommandSendingObserver";
HighBaySnapshotCommandSendingObserver["__interfaces"] = ["ftdt.HighBayDataObserver","ftdt.HighBaySnapshotObserver","ftdt.MachineDataObserver"];





import { HighBaySnapshot } from 'ftdt/HighBaySnapshot';


import { HighBaySnapshot_setTimestamp } from 'ftdt/commands/HighBaySnapshot_setTimestamp';


import { HighBaySnapshot_setState } from 'ftdt/commands/HighBaySnapshot_setState';


import { HighBaySnapshot_setMachineName } from 'ftdt/commands/HighBaySnapshot_setMachineName';


import { HighBaySnapshot_setHorizontal } from 'ftdt/commands/HighBaySnapshot_setHorizontal';


import { HighBaySnapshot_setHeight } from 'ftdt/commands/HighBaySnapshot_setHeight';


import { HighBaySnapshot_setConveyorForward } from 'ftdt/commands/HighBaySnapshot_setConveyorForward';


import { HighBaySnapshot_setConveyorBackward } from 'ftdt/commands/HighBaySnapshot_setConveyorBackward';


import { HighBaySnapshot_setCantileverUp } from 'ftdt/commands/HighBaySnapshot_setCantileverUp';


import { HighBaySnapshot_setCantileverForward } from 'ftdt/commands/HighBaySnapshot_setCantileverForward';


import { HighBaySnapshot_setCantileverDown } from 'ftdt/commands/HighBaySnapshot_setCantileverDown';


import { HighBaySnapshot_setCantileverBackward } from 'ftdt/commands/HighBaySnapshot_setCantileverBackward';


import { MachineState } from 'ftdt/MachineState';


import { MachineData } from 'ftdt/MachineData';


import { HighBaySnapshotObserver } from 'ftdt/HighBaySnapshotObserver';


import { HighBayData } from 'ftdt/HighBayData';

