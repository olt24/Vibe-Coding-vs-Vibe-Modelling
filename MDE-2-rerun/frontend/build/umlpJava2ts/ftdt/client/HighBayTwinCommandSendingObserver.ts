/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class HighBayTwinCommandSendingObserver implements HighBayTwinObserver {
    /* Default method injected from ftdt.HighBayTwinObserver */
    public notifyBuild(highBayTwin?: any) {
        if (((highBayTwin != null && highBayTwin instanceof <any>HighBayTwin) || highBayTwin === null)) {
            let __args = arguments;
            return <any>(() => {
            })();
        } else if (((highBayTwin != null && highBayTwin instanceof <any>HighBayData) || highBayTwin === null)) {
            return <any>this.notifyBuild$ftdt_HighBayData(highBayTwin);
        } else if (((highBayTwin != null && highBayTwin instanceof <any>MachineData) || highBayTwin === null)) {
            return <any>this.notifyBuild$ftdt_MachineData(highBayTwin);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.HighBayTwinObserver */
    public maybeNotifyBuild(highBayTwin?: any, scope?: any) {
        if (((highBayTwin != null && highBayTwin instanceof <any>HighBayTwin) || highBayTwin === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(highBayTwin);
                }
            })();
        } else if (((highBayTwin != null && highBayTwin instanceof <any>HighBayData) || highBayTwin === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_HighBayData$umlp_backendrte_common_NotificationScope(highBayTwin, scope);
        } else if (((highBayTwin != null && highBayTwin instanceof <any>MachineData) || highBayTwin === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_MachineData$umlp_backendrte_common_NotificationScope(highBayTwin, scope);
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
        await CommandManager.sendCommandToSubscribers<any>(new HighBayTwin_setCantileverForward(p.getGemId(), o));
    }

    /**
     * 
     * @param {HighBayData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetCantileverBackward(p: HighBayData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBayTwin_setCantileverBackward(p.getGemId(), o));
    }

    /**
     * 
     * @param {HighBayData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetCantileverUp(p: HighBayData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBayTwin_setCantileverUp(p.getGemId(), o));
    }

    /**
     * 
     * @param {HighBayData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetCantileverDown(p: HighBayData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBayTwin_setCantileverDown(p.getGemId(), o));
    }

    /**
     * 
     * @param {HighBayData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetConveyorForward(p: HighBayData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBayTwin_setConveyorForward(p.getGemId(), o));
    }

    /**
     * 
     * @param {HighBayData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetConveyorBackward(p: HighBayData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBayTwin_setConveyorBackward(p.getGemId(), o));
    }

    /**
     * 
     * @param {HighBayData} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetHorizontal(p: HighBayData, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBayTwin_setHorizontal(p.getGemId(), o));
    }

    /**
     * 
     * @param {HighBayData} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetHeight(p: HighBayData, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBayTwin_setHeight(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMachineName(p: MachineData, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBayTwin_setMachineName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {MachineState} oldValue
     * @param {MachineState} o
     */
    public async notifySetState(p: MachineData, oldValue: MachineState, o: MachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBayTwin_setState(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {Date} oldValue
     * @param {Date} o
     */
    public async notifySetTimestamp(p: MachineData, oldValue: Date, o: Date) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBayTwin_setTimestamp(p.getGemId(), o));
    }

    constructor() {
    }
}
HighBayTwinCommandSendingObserver["__class"] = "ftdt.client.HighBayTwinCommandSendingObserver";
HighBayTwinCommandSendingObserver["__interfaces"] = ["ftdt.HighBayDataObserver","ftdt.HighBayTwinObserver","ftdt.MachineDataObserver"];





import { HighBayTwin } from 'ftdt/HighBayTwin';


import { HighBayTwin_setTimestamp } from 'ftdt/commands/HighBayTwin_setTimestamp';


import { HighBayTwin_setState } from 'ftdt/commands/HighBayTwin_setState';


import { HighBayTwin_setMachineName } from 'ftdt/commands/HighBayTwin_setMachineName';


import { HighBayTwin_setHorizontal } from 'ftdt/commands/HighBayTwin_setHorizontal';


import { HighBayTwin_setHeight } from 'ftdt/commands/HighBayTwin_setHeight';


import { HighBayTwin_setConveyorForward } from 'ftdt/commands/HighBayTwin_setConveyorForward';


import { HighBayTwin_setConveyorBackward } from 'ftdt/commands/HighBayTwin_setConveyorBackward';


import { HighBayTwin_setCantileverUp } from 'ftdt/commands/HighBayTwin_setCantileverUp';


import { HighBayTwin_setCantileverForward } from 'ftdt/commands/HighBayTwin_setCantileverForward';


import { HighBayTwin_setCantileverDown } from 'ftdt/commands/HighBayTwin_setCantileverDown';


import { HighBayTwin_setCantileverBackward } from 'ftdt/commands/HighBayTwin_setCantileverBackward';


import { MachineState } from 'ftdt/MachineState';


import { MachineData } from 'ftdt/MachineData';


import { HighBayTwinObserver } from 'ftdt/HighBayTwinObserver';


import { HighBayData } from 'ftdt/HighBayData';

