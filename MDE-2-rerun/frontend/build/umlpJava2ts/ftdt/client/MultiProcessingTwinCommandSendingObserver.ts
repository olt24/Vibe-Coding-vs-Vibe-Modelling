/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class MultiProcessingTwinCommandSendingObserver implements MultiProcessingTwinObserver {
    /* Default method injected from ftdt.MultiProcessingTwinObserver */
    public notifyBuild(multiProcessingTwin?: any) {
        if (((multiProcessingTwin != null && multiProcessingTwin instanceof <any>MultiProcessingTwin) || multiProcessingTwin === null)) {
            let __args = arguments;
            return <any>(() => {
            })();
        } else if (((multiProcessingTwin != null && multiProcessingTwin instanceof <any>MultiProcessingData) || multiProcessingTwin === null)) {
            return <any>this.notifyBuild$ftdt_MultiProcessingData(multiProcessingTwin);
        } else if (((multiProcessingTwin != null && multiProcessingTwin instanceof <any>MachineData) || multiProcessingTwin === null)) {
            return <any>this.notifyBuild$ftdt_MachineData(multiProcessingTwin);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.MultiProcessingTwinObserver */
    public maybeNotifyBuild(multiProcessingTwin?: any, scope?: any) {
        if (((multiProcessingTwin != null && multiProcessingTwin instanceof <any>MultiProcessingTwin) || multiProcessingTwin === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(multiProcessingTwin);
                }
            })();
        } else if (((multiProcessingTwin != null && multiProcessingTwin instanceof <any>MultiProcessingData) || multiProcessingTwin === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_MultiProcessingData$umlp_backendrte_common_NotificationScope(multiProcessingTwin, scope);
        } else if (((multiProcessingTwin != null && multiProcessingTwin instanceof <any>MachineData) || multiProcessingTwin === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_MachineData$umlp_backendrte_common_NotificationScope(multiProcessingTwin, scope);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    async maybeNotifySetGripperPosition(multiProcessingData: MultiProcessingData, oldValue: GripperPosition, o: GripperPosition, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetGripperPosition(multiProcessingData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    async maybeNotifySetTurntablePosVacuum(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTurntablePosVacuum(multiProcessingData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    async maybeNotifySetTurntablePosBelt(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTurntablePosBelt(multiProcessingData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    async maybeNotifySetTurntablePosSaw(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTurntablePosSaw(multiProcessingData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    async maybeNotifySetSensOven(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSensOven(multiProcessingData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    async maybeNotifySetOvenLight(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetOvenLight(multiProcessingData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    async maybeNotifySetCompressorOn(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCompressorOn(multiProcessingData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    notifyBuild$ftdt_MultiProcessingData(multiProcessingData: MultiProcessingData) {
    }
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    maybeNotifyBuild$ftdt_MultiProcessingData$umlp_backendrte_common_NotificationScope(multiProcessingData: MultiProcessingData, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(multiProcessingData);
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
     * @param {MultiProcessingData} p
     * @param {GripperPosition} oldValue
     * @param {GripperPosition} o
     */
    public async notifySetGripperPosition(p: MultiProcessingData, oldValue: GripperPosition, o: GripperPosition) {
        await CommandManager.sendCommandToSubscribers<any>(new MultiProcessingTwin_setGripperPosition(p.getGemId(), o));
    }

    /**
     * 
     * @param {MultiProcessingData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetTurntablePosVacuum(p: MultiProcessingData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MultiProcessingTwin_setTurntablePosVacuum(p.getGemId(), o));
    }

    /**
     * 
     * @param {MultiProcessingData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetTurntablePosBelt(p: MultiProcessingData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MultiProcessingTwin_setTurntablePosBelt(p.getGemId(), o));
    }

    /**
     * 
     * @param {MultiProcessingData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetTurntablePosSaw(p: MultiProcessingData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MultiProcessingTwin_setTurntablePosSaw(p.getGemId(), o));
    }

    /**
     * 
     * @param {MultiProcessingData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetSensOven(p: MultiProcessingData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MultiProcessingTwin_setSensOven(p.getGemId(), o));
    }

    /**
     * 
     * @param {MultiProcessingData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetOvenLight(p: MultiProcessingData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MultiProcessingTwin_setOvenLight(p.getGemId(), o));
    }

    /**
     * 
     * @param {MultiProcessingData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetCompressorOn(p: MultiProcessingData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MultiProcessingTwin_setCompressorOn(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMachineName(p: MachineData, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MultiProcessingTwin_setMachineName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {MachineState} oldValue
     * @param {MachineState} o
     */
    public async notifySetState(p: MachineData, oldValue: MachineState, o: MachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new MultiProcessingTwin_setState(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {Date} oldValue
     * @param {Date} o
     */
    public async notifySetTimestamp(p: MachineData, oldValue: Date, o: Date) {
        await CommandManager.sendCommandToSubscribers<any>(new MultiProcessingTwin_setTimestamp(p.getGemId(), o));
    }

    constructor() {
    }
}
MultiProcessingTwinCommandSendingObserver["__class"] = "ftdt.client.MultiProcessingTwinCommandSendingObserver";
MultiProcessingTwinCommandSendingObserver["__interfaces"] = ["ftdt.MultiProcessingDataObserver","ftdt.MultiProcessingTwinObserver","ftdt.MachineDataObserver"];





import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';


import { MultiProcessingTwin_setTurntablePosVacuum } from 'ftdt/commands/MultiProcessingTwin_setTurntablePosVacuum';


import { MultiProcessingTwin_setTurntablePosSaw } from 'ftdt/commands/MultiProcessingTwin_setTurntablePosSaw';


import { MultiProcessingTwin_setTurntablePosBelt } from 'ftdt/commands/MultiProcessingTwin_setTurntablePosBelt';


import { MultiProcessingTwin_setTimestamp } from 'ftdt/commands/MultiProcessingTwin_setTimestamp';


import { MultiProcessingTwin_setState } from 'ftdt/commands/MultiProcessingTwin_setState';


import { MultiProcessingTwin_setSensOven } from 'ftdt/commands/MultiProcessingTwin_setSensOven';


import { MultiProcessingTwin_setOvenLight } from 'ftdt/commands/MultiProcessingTwin_setOvenLight';


import { MultiProcessingTwin_setMachineName } from 'ftdt/commands/MultiProcessingTwin_setMachineName';


import { MultiProcessingTwin_setGripperPosition } from 'ftdt/commands/MultiProcessingTwin_setGripperPosition';


import { MultiProcessingTwin_setCompressorOn } from 'ftdt/commands/MultiProcessingTwin_setCompressorOn';


import { MultiProcessingTwinObserver } from 'ftdt/MultiProcessingTwinObserver';


import { MultiProcessingData } from 'ftdt/MultiProcessingData';


import { MachineState } from 'ftdt/MachineState';


import { MachineData } from 'ftdt/MachineData';


import { GripperPosition } from 'ftdt/GripperPosition';

