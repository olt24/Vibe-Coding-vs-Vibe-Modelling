/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SortingLineTwinCommandSendingObserver implements SortingLineTwinObserver {
    /* Default method injected from ftdt.SortingLineTwinObserver */
    public notifyBuild(sortingLineTwin?: any) {
        if (((sortingLineTwin != null && sortingLineTwin instanceof <any>SortingLineTwin) || sortingLineTwin === null)) {
            let __args = arguments;
            return <any>(() => {
            })();
        } else if (((sortingLineTwin != null && sortingLineTwin instanceof <any>SortingLineData) || sortingLineTwin === null)) {
            return <any>this.notifyBuild$ftdt_SortingLineData(sortingLineTwin);
        } else if (((sortingLineTwin != null && sortingLineTwin instanceof <any>MachineData) || sortingLineTwin === null)) {
            return <any>this.notifyBuild$ftdt_MachineData(sortingLineTwin);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.SortingLineTwinObserver */
    public maybeNotifyBuild(sortingLineTwin?: any, scope?: any) {
        if (((sortingLineTwin != null && sortingLineTwin instanceof <any>SortingLineTwin) || sortingLineTwin === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(sortingLineTwin);
                }
            })();
        } else if (((sortingLineTwin != null && sortingLineTwin instanceof <any>SortingLineData) || sortingLineTwin === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_SortingLineData$umlp_backendrte_common_NotificationScope(sortingLineTwin, scope);
        } else if (((sortingLineTwin != null && sortingLineTwin instanceof <any>MachineData) || sortingLineTwin === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_MachineData$umlp_backendrte_common_NotificationScope(sortingLineTwin, scope);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.SortingLineDataObserver */
    async maybeNotifySetConveyorRunning(sortingLineData: SortingLineData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetConveyorRunning(sortingLineData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SortingLineDataObserver */
    async maybeNotifySetColorPresent(sortingLineData: SortingLineData, oldValue: Colour, o: Colour, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetColorPresent(sortingLineData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SortingLineDataObserver */
    async maybeNotifySetEjectedToBranch(sortingLineData: SortingLineData, oldValue: Branch, o: Branch, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetEjectedToBranch(sortingLineData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SortingLineDataObserver */
    notifyBuild$ftdt_SortingLineData(sortingLineData: SortingLineData) {
    }
    /* Default method injected from ftdt.SortingLineDataObserver */
    maybeNotifyBuild$ftdt_SortingLineData$umlp_backendrte_common_NotificationScope(sortingLineData: SortingLineData, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(sortingLineData);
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
     * @param {SortingLineData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetConveyorRunning(p: SortingLineData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new SortingLineTwin_setConveyorRunning(p.getGemId(), o));
    }

    /**
     * 
     * @param {SortingLineData} p
     * @param {Colour} oldValue
     * @param {Colour} o
     */
    public async notifySetColorPresent(p: SortingLineData, oldValue: Colour, o: Colour) {
        await CommandManager.sendCommandToSubscribers<any>(new SortingLineTwin_setColorPresent(p.getGemId(), o));
    }

    /**
     * 
     * @param {SortingLineData} p
     * @param {Branch} oldValue
     * @param {Branch} o
     */
    public async notifySetEjectedToBranch(p: SortingLineData, oldValue: Branch, o: Branch) {
        await CommandManager.sendCommandToSubscribers<any>(new SortingLineTwin_setEjectedToBranch(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMachineName(p: MachineData, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SortingLineTwin_setMachineName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {MachineState} oldValue
     * @param {MachineState} o
     */
    public async notifySetState(p: MachineData, oldValue: MachineState, o: MachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new SortingLineTwin_setState(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {Date} oldValue
     * @param {Date} o
     */
    public async notifySetTimestamp(p: MachineData, oldValue: Date, o: Date) {
        await CommandManager.sendCommandToSubscribers<any>(new SortingLineTwin_setTimestamp(p.getGemId(), o));
    }

    constructor() {
    }
}
SortingLineTwinCommandSendingObserver["__class"] = "ftdt.client.SortingLineTwinCommandSendingObserver";
SortingLineTwinCommandSendingObserver["__interfaces"] = ["ftdt.SortingLineDataObserver","ftdt.MachineDataObserver","ftdt.SortingLineTwinObserver"];





import { SortingLineTwin } from 'ftdt/SortingLineTwin';


import { SortingLineTwin_setTimestamp } from 'ftdt/commands/SortingLineTwin_setTimestamp';


import { SortingLineTwin_setState } from 'ftdt/commands/SortingLineTwin_setState';


import { SortingLineTwin_setMachineName } from 'ftdt/commands/SortingLineTwin_setMachineName';


import { SortingLineTwin_setEjectedToBranch } from 'ftdt/commands/SortingLineTwin_setEjectedToBranch';


import { SortingLineTwin_setConveyorRunning } from 'ftdt/commands/SortingLineTwin_setConveyorRunning';


import { SortingLineTwin_setColorPresent } from 'ftdt/commands/SortingLineTwin_setColorPresent';


import { SortingLineTwinObserver } from 'ftdt/SortingLineTwinObserver';


import { SortingLineData } from 'ftdt/SortingLineData';


import { MachineState } from 'ftdt/MachineState';


import { MachineData } from 'ftdt/MachineData';


import { Colour } from 'ftdt/Colour';


import { Branch } from 'ftdt/Branch';

