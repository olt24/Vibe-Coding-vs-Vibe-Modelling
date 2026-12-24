/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class VacuumGripperTwinCommandSendingObserver implements VacuumGripperTwinObserver {
    /* Default method injected from ftdt.VacuumGripperTwinObserver */
    public notifyBuild(vacuumGripperTwin?: any) {
        if (((vacuumGripperTwin != null && vacuumGripperTwin instanceof <any>VacuumGripperTwin) || vacuumGripperTwin === null)) {
            let __args = arguments;
            return <any>(() => {
            })();
        } else if (((vacuumGripperTwin != null && vacuumGripperTwin instanceof <any>VacuumGripperData) || vacuumGripperTwin === null)) {
            return <any>this.notifyBuild$ftdt_VacuumGripperData(vacuumGripperTwin);
        } else if (((vacuumGripperTwin != null && vacuumGripperTwin instanceof <any>MachineData) || vacuumGripperTwin === null)) {
            return <any>this.notifyBuild$ftdt_MachineData(vacuumGripperTwin);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.VacuumGripperTwinObserver */
    public maybeNotifyBuild(vacuumGripperTwin?: any, scope?: any) {
        if (((vacuumGripperTwin != null && vacuumGripperTwin instanceof <any>VacuumGripperTwin) || vacuumGripperTwin === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(vacuumGripperTwin);
                }
            })();
        } else if (((vacuumGripperTwin != null && vacuumGripperTwin instanceof <any>VacuumGripperData) || vacuumGripperTwin === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_VacuumGripperData$umlp_backendrte_common_NotificationScope(vacuumGripperTwin, scope);
        } else if (((vacuumGripperTwin != null && vacuumGripperTwin instanceof <any>MachineData) || vacuumGripperTwin === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_MachineData$umlp_backendrte_common_NotificationScope(vacuumGripperTwin, scope);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.VacuumGripperDataObserver */
    async maybeNotifySetRotation(vacuumGripperData: VacuumGripperData, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRotation(vacuumGripperData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.VacuumGripperDataObserver */
    async maybeNotifySetHeight(vacuumGripperData: VacuumGripperData, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetHeight(vacuumGripperData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.VacuumGripperDataObserver */
    async maybeNotifySetForward(vacuumGripperData: VacuumGripperData, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetForward(vacuumGripperData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.VacuumGripperDataObserver */
    notifyBuild$ftdt_VacuumGripperData(vacuumGripperData: VacuumGripperData) {
    }
    /* Default method injected from ftdt.VacuumGripperDataObserver */
    maybeNotifyBuild$ftdt_VacuumGripperData$umlp_backendrte_common_NotificationScope(vacuumGripperData: VacuumGripperData, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(vacuumGripperData);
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
     * @param {VacuumGripperData} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRotation(p: VacuumGripperData, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new VacuumGripperTwin_setRotation(p.getGemId(), o));
    }

    /**
     * 
     * @param {VacuumGripperData} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetHeight(p: VacuumGripperData, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new VacuumGripperTwin_setHeight(p.getGemId(), o));
    }

    /**
     * 
     * @param {VacuumGripperData} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetForward(p: VacuumGripperData, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new VacuumGripperTwin_setForward(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMachineName(p: MachineData, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new VacuumGripperTwin_setMachineName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {MachineState} oldValue
     * @param {MachineState} o
     */
    public async notifySetState(p: MachineData, oldValue: MachineState, o: MachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new VacuumGripperTwin_setState(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {Date} oldValue
     * @param {Date} o
     */
    public async notifySetTimestamp(p: MachineData, oldValue: Date, o: Date) {
        await CommandManager.sendCommandToSubscribers<any>(new VacuumGripperTwin_setTimestamp(p.getGemId(), o));
    }

    constructor() {
    }
}
VacuumGripperTwinCommandSendingObserver["__class"] = "ftdt.client.VacuumGripperTwinCommandSendingObserver";
VacuumGripperTwinCommandSendingObserver["__interfaces"] = ["ftdt.VacuumGripperTwinObserver","ftdt.MachineDataObserver","ftdt.VacuumGripperDataObserver"];





import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';


import { VacuumGripperTwin_setTimestamp } from 'ftdt/commands/VacuumGripperTwin_setTimestamp';


import { VacuumGripperTwin_setState } from 'ftdt/commands/VacuumGripperTwin_setState';


import { VacuumGripperTwin_setRotation } from 'ftdt/commands/VacuumGripperTwin_setRotation';


import { VacuumGripperTwin_setMachineName } from 'ftdt/commands/VacuumGripperTwin_setMachineName';


import { VacuumGripperTwin_setHeight } from 'ftdt/commands/VacuumGripperTwin_setHeight';


import { VacuumGripperTwin_setForward } from 'ftdt/commands/VacuumGripperTwin_setForward';


import { VacuumGripperTwinObserver } from 'ftdt/VacuumGripperTwinObserver';


import { VacuumGripperData } from 'ftdt/VacuumGripperData';


import { MachineState } from 'ftdt/MachineState';


import { MachineData } from 'ftdt/MachineData';

