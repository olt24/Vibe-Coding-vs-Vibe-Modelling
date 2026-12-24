/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class ConveyorBeltTwinCommandSendingObserver implements ConveyorBeltTwinObserver {
    /* Default method injected from ftdt.ConveyorBeltTwinObserver */
    public notifyBuild(conveyorBeltTwin?: any) {
        if (((conveyorBeltTwin != null && conveyorBeltTwin instanceof <any>ConveyorBeltTwin) || conveyorBeltTwin === null)) {
            let __args = arguments;
            return <any>(() => {
            })();
        } else if (((conveyorBeltTwin != null && conveyorBeltTwin instanceof <any>ConveyorBeltData) || conveyorBeltTwin === null)) {
            return <any>this.notifyBuild$ftdt_ConveyorBeltData(conveyorBeltTwin);
        } else if (((conveyorBeltTwin != null && conveyorBeltTwin instanceof <any>MachineData) || conveyorBeltTwin === null)) {
            return <any>this.notifyBuild$ftdt_MachineData(conveyorBeltTwin);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.ConveyorBeltTwinObserver */
    public maybeNotifyBuild(conveyorBeltTwin?: any, scope?: any) {
        if (((conveyorBeltTwin != null && conveyorBeltTwin instanceof <any>ConveyorBeltTwin) || conveyorBeltTwin === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(conveyorBeltTwin);
                }
            })();
        } else if (((conveyorBeltTwin != null && conveyorBeltTwin instanceof <any>ConveyorBeltData) || conveyorBeltTwin === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_ConveyorBeltData$umlp_backendrte_common_NotificationScope(conveyorBeltTwin, scope);
        } else if (((conveyorBeltTwin != null && conveyorBeltTwin instanceof <any>MachineData) || conveyorBeltTwin === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_MachineData$umlp_backendrte_common_NotificationScope(conveyorBeltTwin, scope);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.ConveyorBeltDataObserver */
    async maybeNotifySetForward(conveyorBeltData: ConveyorBeltData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetForward(conveyorBeltData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.ConveyorBeltDataObserver */
    async maybeNotifySetConveyorRunning(conveyorBeltData: ConveyorBeltData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetConveyorRunning(conveyorBeltData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.ConveyorBeltDataObserver */
    notifyBuild$ftdt_ConveyorBeltData(conveyorBeltData: ConveyorBeltData) {
    }
    /* Default method injected from ftdt.ConveyorBeltDataObserver */
    maybeNotifyBuild$ftdt_ConveyorBeltData$umlp_backendrte_common_NotificationScope(conveyorBeltData: ConveyorBeltData, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(conveyorBeltData);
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
     * @param {ConveyorBeltData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetForward(p: ConveyorBeltData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new ConveyorBeltTwin_setForward(p.getGemId(), o));
    }

    /**
     * 
     * @param {ConveyorBeltData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetConveyorRunning(p: ConveyorBeltData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new ConveyorBeltTwin_setConveyorRunning(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMachineName(p: MachineData, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new ConveyorBeltTwin_setMachineName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {MachineState} oldValue
     * @param {MachineState} o
     */
    public async notifySetState(p: MachineData, oldValue: MachineState, o: MachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new ConveyorBeltTwin_setState(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {Date} oldValue
     * @param {Date} o
     */
    public async notifySetTimestamp(p: MachineData, oldValue: Date, o: Date) {
        await CommandManager.sendCommandToSubscribers<any>(new ConveyorBeltTwin_setTimestamp(p.getGemId(), o));
    }

    constructor() {
    }
}
ConveyorBeltTwinCommandSendingObserver["__class"] = "ftdt.client.ConveyorBeltTwinCommandSendingObserver";
ConveyorBeltTwinCommandSendingObserver["__interfaces"] = ["ftdt.ConveyorBeltTwinObserver","ftdt.ConveyorBeltDataObserver","ftdt.MachineDataObserver"];





import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';


import { ConveyorBeltTwin_setTimestamp } from 'ftdt/commands/ConveyorBeltTwin_setTimestamp';


import { ConveyorBeltTwin_setState } from 'ftdt/commands/ConveyorBeltTwin_setState';


import { ConveyorBeltTwin_setMachineName } from 'ftdt/commands/ConveyorBeltTwin_setMachineName';


import { ConveyorBeltTwin_setForward } from 'ftdt/commands/ConveyorBeltTwin_setForward';


import { ConveyorBeltTwin_setConveyorRunning } from 'ftdt/commands/ConveyorBeltTwin_setConveyorRunning';


import { MachineState } from 'ftdt/MachineState';


import { MachineData } from 'ftdt/MachineData';


import { ConveyorBeltTwinObserver } from 'ftdt/ConveyorBeltTwinObserver';


import { ConveyorBeltData } from 'ftdt/ConveyorBeltData';

