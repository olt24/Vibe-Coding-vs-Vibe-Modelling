/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimulatedTwinCommandSendingObserver implements SimulatedTwinObserver {
    /* Default method injected from ftdt.SimulatedTwinObserver */
    async maybeNotifySetMachineName(simulatedTwin: SimulatedTwin, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetMachineName(simulatedTwin, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedTwinObserver */
    async maybeNotifySetState(simulatedTwin: SimulatedTwin, oldValue: MachineState, o: MachineState, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetState(simulatedTwin, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedTwinObserver */
    async maybeNotifySetStateName(simulatedTwin: SimulatedTwin, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetStateName(simulatedTwin, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedTwinObserver */
    async maybeNotifySetHeatLevel(simulatedTwin: SimulatedTwin, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetHeatLevel(simulatedTwin, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedTwinObserver */
    async maybeNotifySetOverloadPercent(simulatedTwin: SimulatedTwin, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetOverloadPercent(simulatedTwin, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedTwinObserver */
    async maybeNotifySetOverheatingCounter(simulatedTwin: SimulatedTwin, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetOverheatingCounter(simulatedTwin, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedTwinObserver */
    notifyBuild(simulatedTwin: SimulatedTwin) {
    }
    /* Default method injected from ftdt.SimulatedTwinObserver */
    maybeNotifyBuild(simulatedTwin: SimulatedTwin, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(simulatedTwin);
        }
    }
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {SimulatedTwin} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMachineName(p: SimulatedTwin, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulatedTwin_setMachineName(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulatedTwin} p
     * @param {MachineState} oldValue
     * @param {MachineState} o
     */
    public async notifySetState(p: SimulatedTwin, oldValue: MachineState, o: MachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulatedTwin_setState(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulatedTwin} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetStateName(p: SimulatedTwin, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulatedTwin_setStateName(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulatedTwin} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetHeatLevel(p: SimulatedTwin, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulatedTwin_setHeatLevel(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulatedTwin} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetOverloadPercent(p: SimulatedTwin, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulatedTwin_setOverloadPercent(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulatedTwin} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetOverheatingCounter(p: SimulatedTwin, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulatedTwin_setOverheatingCounter(p.getGemId(), o));
    }

    constructor() {
    }
}
SimulatedTwinCommandSendingObserver["__class"] = "ftdt.client.SimulatedTwinCommandSendingObserver";
SimulatedTwinCommandSendingObserver["__interfaces"] = ["ftdt.SimulatedTwinObserver"];





import { SimulatedTwin_setStateName } from 'ftdt/commands/SimulatedTwin_setStateName';


import { SimulatedTwin_setState } from 'ftdt/commands/SimulatedTwin_setState';


import { SimulatedTwin_setOverloadPercent } from 'ftdt/commands/SimulatedTwin_setOverloadPercent';


import { SimulatedTwin_setOverheatingCounter } from 'ftdt/commands/SimulatedTwin_setOverheatingCounter';


import { SimulatedTwin_setMachineName } from 'ftdt/commands/SimulatedTwin_setMachineName';


import { SimulatedTwin_setHeatLevel } from 'ftdt/commands/SimulatedTwin_setHeatLevel';


import { SimulatedTwinObserver } from 'ftdt/SimulatedTwinObserver';


import { SimulatedTwin } from 'ftdt/SimulatedTwin';


import { MachineState } from 'ftdt/MachineState';

