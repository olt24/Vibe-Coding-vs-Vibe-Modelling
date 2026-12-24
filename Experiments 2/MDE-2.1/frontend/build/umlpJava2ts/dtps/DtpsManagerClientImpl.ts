/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { CommandResult } from '@umlp/commonj2ts';
import { ListResult } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { GemListBuilder } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';
import { DtpsManager } from 'dtps/DtpsManager';
import { StringHelper } from '@umlp/commonj2ts';
import { Mutex } from 'async-mutex';

export class DtpsManagerClientImpl extends DtpsManager {

    mutex = new Mutex();

    knownGlobalStatss: Map<number, GlobalStats>;

    loadedGlobalStatsList: (GemList<GlobalStats> | null);

    theGlobalStatsCommandObserver: GlobalStatsCommandObserver;

    knownMonitoringSortingLines: Map<number, MonitoringSortingLine>;

    loadedMonitoringSortingLineList: (GemList<MonitoringSortingLine> | null);

    theMonitoringSortingLineCommandObserver: MonitoringSortingLineCommandObserver;

    knownMonitoringVacuumGrippers: Map<number, MonitoringVacuumGripper>;

    loadedMonitoringVacuumGripperList: (GemList<MonitoringVacuumGripper> | null);

    theMonitoringVacuumGripperCommandObserver: MonitoringVacuumGripperCommandObserver;

    knownMonitoringConveyorBelts: Map<number, MonitoringConveyorBelt>;

    loadedMonitoringConveyorBeltList: (GemList<MonitoringConveyorBelt> | null);

    theMonitoringConveyorBeltCommandObserver: MonitoringConveyorBeltCommandObserver;

    knownMonitoringMultiProcessings: Map<number, MonitoringMultiProcessing>;

    loadedMonitoringMultiProcessingList: (GemList<MonitoringMultiProcessing> | null);

    theMonitoringMultiProcessingCommandObserver: MonitoringMultiProcessingCommandObserver;

    knownMonitoringHighBays: Map<number, MonitoringHighBay>;

    loadedMonitoringHighBayList: (GemList<MonitoringHighBay> | null);

    theMonitoringHighBayCommandObserver: MonitoringHighBayCommandObserver;

    knownSimulations: Map<number, Simulation>;

    loadedSimulationList: (GemList<Simulation> | null);

    theSimulationCommandObserver: SimulationCommandObserver;

    knownSimConfigs: Map<number, SimConfig>;

    loadedSimConfigList: (GemList<SimConfig> | null);

    theSimConfigCommandObserver: SimConfigCommandObserver;

    knownSimSortingLines: Map<number, SimSortingLine>;

    loadedSimSortingLineList: (GemList<SimSortingLine> | null);

    theSimSortingLineCommandObserver: SimSortingLineCommandObserver;

    knownSimVacuumGrippers: Map<number, SimVacuumGripper>;

    loadedSimVacuumGripperList: (GemList<SimVacuumGripper> | null);

    theSimVacuumGripperCommandObserver: SimVacuumGripperCommandObserver;

    knownSimConveyorBelts: Map<number, SimConveyorBelt>;

    loadedSimConveyorBeltList: (GemList<SimConveyorBelt> | null);

    theSimConveyorBeltCommandObserver: SimConveyorBeltCommandObserver;

    knownSimMultiProcessings: Map<number, SimMultiProcessing>;

    loadedSimMultiProcessingList: (GemList<SimMultiProcessing> | null);

    theSimMultiProcessingCommandObserver: SimMultiProcessingCommandObserver;

    knownSimHighBays: Map<number, SimHighBay>;

    loadedSimHighBayList: (GemList<SimHighBay> | null);

    theSimHighBayCommandObserver: SimHighBayCommandObserver;

    knownSimMachineResults: Map<number, SimMachineResult>;

    loadedSimMachineResultList: (GemList<SimMachineResult> | null);

    theSimMachineResultCommandObserver: SimMachineResultCommandObserver;

    simulationServiceInstance: (SimulationService | null);

    theSimulationServiceCommandObserver: SimulationServiceCommandObserver;

    knownSchedules: Map<number, Schedule>;

    loadedScheduleList: (GemList<Schedule> | null);

    theScheduleCommandObserver: ScheduleCommandObserver;

    schedulingServiceInstance: (SchedulingService | null);

    theSchedulingServiceCommandObserver: SchedulingServiceCommandObserver;

    public constructor() {
        super();
        this.knownGlobalStatss = <any>(new Map());
        this.loadedGlobalStatsList = null;
        this.theGlobalStatsCommandObserver = new GlobalStatsCommandObserver();
        this.knownMonitoringSortingLines = <any>(new Map());
        this.loadedMonitoringSortingLineList = null;
        this.theMonitoringSortingLineCommandObserver = new MonitoringSortingLineCommandObserver();
        this.knownMonitoringVacuumGrippers = <any>(new Map());
        this.loadedMonitoringVacuumGripperList = null;
        this.theMonitoringVacuumGripperCommandObserver = new MonitoringVacuumGripperCommandObserver();
        this.knownMonitoringConveyorBelts = <any>(new Map());
        this.loadedMonitoringConveyorBeltList = null;
        this.theMonitoringConveyorBeltCommandObserver = new MonitoringConveyorBeltCommandObserver();
        this.knownMonitoringMultiProcessings = <any>(new Map());
        this.loadedMonitoringMultiProcessingList = null;
        this.theMonitoringMultiProcessingCommandObserver = new MonitoringMultiProcessingCommandObserver();
        this.knownMonitoringHighBays = <any>(new Map());
        this.loadedMonitoringHighBayList = null;
        this.theMonitoringHighBayCommandObserver = new MonitoringHighBayCommandObserver();
        this.knownSimulations = <any>(new Map());
        this.loadedSimulationList = null;
        this.theSimulationCommandObserver = new SimulationCommandObserver();
        this.knownSimConfigs = <any>(new Map());
        this.loadedSimConfigList = null;
        this.theSimConfigCommandObserver = new SimConfigCommandObserver();
        this.knownSimSortingLines = <any>(new Map());
        this.loadedSimSortingLineList = null;
        this.theSimSortingLineCommandObserver = new SimSortingLineCommandObserver();
        this.knownSimVacuumGrippers = <any>(new Map());
        this.loadedSimVacuumGripperList = null;
        this.theSimVacuumGripperCommandObserver = new SimVacuumGripperCommandObserver();
        this.knownSimConveyorBelts = <any>(new Map());
        this.loadedSimConveyorBeltList = null;
        this.theSimConveyorBeltCommandObserver = new SimConveyorBeltCommandObserver();
        this.knownSimMultiProcessings = <any>(new Map());
        this.loadedSimMultiProcessingList = null;
        this.theSimMultiProcessingCommandObserver = new SimMultiProcessingCommandObserver();
        this.knownSimHighBays = <any>(new Map());
        this.loadedSimHighBayList = null;
        this.theSimHighBayCommandObserver = new SimHighBayCommandObserver();
        this.knownSimMachineResults = <any>(new Map());
        this.loadedSimMachineResultList = null;
        this.theSimMachineResultCommandObserver = new SimMachineResultCommandObserver();
        this.simulationServiceInstance = null;
        this.theSimulationServiceCommandObserver = new SimulationServiceCommandObserver();
        this.knownSchedules = <any>(new Map());
        this.loadedScheduleList = null;
        this.theScheduleCommandObserver = new ScheduleCommandObserver();
        this.schedulingServiceInstance = null;
        this.theSchedulingServiceCommandObserver = new SchedulingServiceCommandObserver();
    }

    public static init() {
        const impl: DtpsManagerClientImpl = new DtpsManagerClientImpl();
        DtpsManager.setInstance(impl);
    }

    async _doGetFreeGemId(): Promise<number> {
        const res: SimpleResult<number> = (await CommandManager.executeCommand<any>(new GetFreeGemIdRequest())).asSimpleResult();
        return res.get();
    }

    public errorNotificationScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    _TESTING_clearCache() {
        /* clear */this.knownGlobalStatss.clear();
        /* clear */this.knownMonitoringSortingLines.clear();
        /* clear */this.knownMonitoringVacuumGrippers.clear();
        /* clear */this.knownMonitoringConveyorBelts.clear();
        /* clear */this.knownMonitoringMultiProcessings.clear();
        /* clear */this.knownMonitoringHighBays.clear();
        /* clear */this.knownSimulations.clear();
        /* clear */this.knownSimConfigs.clear();
        /* clear */this.knownSimSortingLines.clear();
        /* clear */this.knownSimVacuumGrippers.clear();
        /* clear */this.knownSimConveyorBelts.clear();
        /* clear */this.knownSimMultiProcessings.clear();
        /* clear */this.knownSimHighBays.clear();
        /* clear */this.knownSimMachineResults.clear();
        /* clear */this.knownSchedules.clear();
    }

    async _doGetGlobalStatsSure(gemId: number): Promise<GlobalStats> {
        const opt: (GlobalStats | null) = await this._doGlobalStatsOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load GlobalStats with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetGlobalStatsList(): Promise<GemList<GlobalStats>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedGlobalStatsList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new GlobalStats_get_filtered())).asListResult();
            const list: GemListBuilder<GlobalStats> = new GlobalStatsGemList(res.get());
            this.loadedGlobalStatsList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedGlobalStatsList);

});
    }

    async _doGetFilteredGlobalStatsList(filter: string): Promise<GemList<GlobalStats>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedGlobalStatsList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new GlobalStats_get_filtered(filter))).asListResult();
            const list: GemListBuilder<GlobalStats> = new GlobalStatsGemList(res.get());
            this.loadedGlobalStatsList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedGlobalStatsList);

});
    }

    async _doGlobalStatsOpt(gemId: number): Promise<(GlobalStats | null)> {
        if (/* containsKey */this.knownGlobalStatss.has(gemId)){
            return /* get */this.knownGlobalStatss.get(gemId);
        }
        {
            const commandResult: CommandResult<GlobalStats> = await CommandManager.executeCommand<any>(new GlobalStats_get(gemId));
            if (/* containsKey */this.knownGlobalStatss.has(gemId)){
                return /* get */this.knownGlobalStatss.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<GlobalStats> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const globalStats: GlobalStats = res.get();
                    if (!await (globalStats).containsObserver(this.theGlobalStatsCommandObserver)){
                        await (globalStats).addObserver(this.theGlobalStatsCommandObserver);
                    }
                    Log.trace("Adding known globalStats " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownGlobalStatss.set(globalStats.getGemId(), globalStats);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(globalStats);
                }
            }
        };
        Log.warn("0x12002: Could not load GlobalStats with gemId " + gemId);
        return null;
    }

    _isLoadedGlobalStats(gemId: number): boolean {
        return /* containsKey */this.knownGlobalStatss.has(gemId);
    }

    public async _doLoadAllGlobalStatsWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<GlobalStats>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownGlobalStatss.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<GlobalStats> = await CommandManager.executeCommand<any>(new LoadAllGlobalStatsWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<GlobalStats> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver(this.theGlobalStatsCommandObserver)){
                            await item.addObserver(this.theGlobalStatsCommandObserver);
                        }
                        Log.trace("Adding known GlobalStats " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownGlobalStatss.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load GlobalStats batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<GlobalStats> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownGlobalStatss.has(gemID)){
                    await result.add(/* get */this.knownGlobalStatss.get(gemID));
                }
            }
        }
        return result;
    }

    _doGlobalStatsBuilderFromId(gemId: number): GlobalStatsBuilder {
        return new GlobalStatsBuilder(gemId);
    }

    _doGlobalStatsDeSerBuilder(): GlobalStatsDeSerBuilder {
        return null;
    }

    async _doAddWithScopeGlobalStats(o: GlobalStats, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new GlobalStats_create(o))).asStatusResult();
        }
        Log.trace("Adding known globalStats " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownGlobalStatss.set(o.getGemId(), o);
        if ((this.loadedGlobalStatsList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedGlobalStatsList).add(o);
        }
        if (!await o.containsObserver(this.theGlobalStatsCommandObserver)){
            await o.addObserver(this.theGlobalStatsCommandObserver);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.maybeNotifyGlobalStatsAdded(o, scope));
    }

    public async _doDeleteGlobalStats$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new GlobalStats_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownGlobalStatss.delete(gemId);
        if ((this.loadedGlobalStatsList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedGlobalStatsList).removeIdSure(gemId);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.notifyGlobalStatsDeleted(gemId));
        return true;
    }

    public async _doDeleteGlobalStats(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteGlobalStats$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteGlobalStats$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetMonitoringMachineSure(gemId: number): Promise<MonitoringMachine> {
        const opt: (MonitoringMachine | null) = await this._doMonitoringMachineOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load MonitoringMachine with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetMonitoringMachineList(): Promise<GemList<MonitoringMachine>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MonitoringMachine_get_filtered())).asListResult();
        const list: GemListBuilder<MonitoringMachine> = new MonitoringMachineGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doGetFilteredMonitoringMachineList(filter: string): Promise<GemList<MonitoringMachine>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MonitoringMachine_get_filtered(filter))).asListResult();
        const list: GemListBuilder<MonitoringMachine> = new MonitoringMachineGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doMonitoringMachineOpt(gemId: number): Promise<(MonitoringMachine | null)> {
        if (/* containsKey */this.knownMonitoringSortingLines.has(gemId)){
            return /* get */this.knownMonitoringSortingLines.get(gemId);
        }
        if (/* containsKey */this.knownMonitoringVacuumGrippers.has(gemId)){
            return /* get */this.knownMonitoringVacuumGrippers.get(gemId);
        }
        if (/* containsKey */this.knownMonitoringConveyorBelts.has(gemId)){
            return /* get */this.knownMonitoringConveyorBelts.get(gemId);
        }
        if (/* containsKey */this.knownMonitoringMultiProcessings.has(gemId)){
            return /* get */this.knownMonitoringMultiProcessings.get(gemId);
        }
        if (/* containsKey */this.knownMonitoringHighBays.has(gemId)){
            return /* get */this.knownMonitoringHighBays.get(gemId);
        }
        {
            const commandResult: CommandResult<MonitoringSortingLine> = await CommandManager.executeCommand<any>(new MonitoringSortingLine_get(gemId));
            if (/* containsKey */this.knownMonitoringSortingLines.has(gemId)){
                return /* get */this.knownMonitoringSortingLines.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<MonitoringSortingLine> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const monitoringSortingLine: MonitoringSortingLine = res.get();
                    if (!await (monitoringSortingLine).containsObserver$dtps_MonitoringSortingLineObserver(this.theMonitoringSortingLineCommandObserver)){
                        await (monitoringSortingLine).addObserver$dtps_MonitoringSortingLineObserver(this.theMonitoringSortingLineCommandObserver);
                    }
                    Log.trace("Adding known monitoringSortingLine " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownMonitoringSortingLines.set(monitoringSortingLine.getGemId(), monitoringSortingLine);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(monitoringSortingLine);
                }
            }
        };
        {
            const commandResult: CommandResult<MonitoringVacuumGripper> = await CommandManager.executeCommand<any>(new MonitoringVacuumGripper_get(gemId));
            if (/* containsKey */this.knownMonitoringVacuumGrippers.has(gemId)){
                return /* get */this.knownMonitoringVacuumGrippers.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<MonitoringVacuumGripper> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const monitoringVacuumGripper: MonitoringVacuumGripper = res.get();
                    if (!await (monitoringVacuumGripper).containsObserver$dtps_MonitoringVacuumGripperObserver(this.theMonitoringVacuumGripperCommandObserver)){
                        await (monitoringVacuumGripper).addObserver$dtps_MonitoringVacuumGripperObserver(this.theMonitoringVacuumGripperCommandObserver);
                    }
                    Log.trace("Adding known monitoringVacuumGripper " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownMonitoringVacuumGrippers.set(monitoringVacuumGripper.getGemId(), monitoringVacuumGripper);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(monitoringVacuumGripper);
                }
            }
        };
        {
            const commandResult: CommandResult<MonitoringConveyorBelt> = await CommandManager.executeCommand<any>(new MonitoringConveyorBelt_get(gemId));
            if (/* containsKey */this.knownMonitoringConveyorBelts.has(gemId)){
                return /* get */this.knownMonitoringConveyorBelts.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<MonitoringConveyorBelt> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const monitoringConveyorBelt: MonitoringConveyorBelt = res.get();
                    if (!await (monitoringConveyorBelt).containsObserver$dtps_MonitoringConveyorBeltObserver(this.theMonitoringConveyorBeltCommandObserver)){
                        await (monitoringConveyorBelt).addObserver$dtps_MonitoringConveyorBeltObserver(this.theMonitoringConveyorBeltCommandObserver);
                    }
                    Log.trace("Adding known monitoringConveyorBelt " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownMonitoringConveyorBelts.set(monitoringConveyorBelt.getGemId(), monitoringConveyorBelt);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(monitoringConveyorBelt);
                }
            }
        };
        {
            const commandResult: CommandResult<MonitoringMultiProcessing> = await CommandManager.executeCommand<any>(new MonitoringMultiProcessing_get(gemId));
            if (/* containsKey */this.knownMonitoringMultiProcessings.has(gemId)){
                return /* get */this.knownMonitoringMultiProcessings.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<MonitoringMultiProcessing> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const monitoringMultiProcessing: MonitoringMultiProcessing = res.get();
                    if (!await (monitoringMultiProcessing).containsObserver$dtps_MonitoringMultiProcessingObserver(this.theMonitoringMultiProcessingCommandObserver)){
                        await (monitoringMultiProcessing).addObserver$dtps_MonitoringMultiProcessingObserver(this.theMonitoringMultiProcessingCommandObserver);
                    }
                    Log.trace("Adding known monitoringMultiProcessing " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownMonitoringMultiProcessings.set(monitoringMultiProcessing.getGemId(), monitoringMultiProcessing);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(monitoringMultiProcessing);
                }
            }
        };
        {
            const commandResult: CommandResult<MonitoringHighBay> = await CommandManager.executeCommand<any>(new MonitoringHighBay_get(gemId));
            if (/* containsKey */this.knownMonitoringHighBays.has(gemId)){
                return /* get */this.knownMonitoringHighBays.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<MonitoringHighBay> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const monitoringHighBay: MonitoringHighBay = res.get();
                    if (!await (monitoringHighBay).containsObserver$dtps_MonitoringHighBayObserver(this.theMonitoringHighBayCommandObserver)){
                        await (monitoringHighBay).addObserver$dtps_MonitoringHighBayObserver(this.theMonitoringHighBayCommandObserver);
                    }
                    Log.trace("Adding known monitoringHighBay " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownMonitoringHighBays.set(monitoringHighBay.getGemId(), monitoringHighBay);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(monitoringHighBay);
                }
            }
        };
        Log.warn("0x12002: Could not load MonitoringMachine with gemId " + gemId);
        return null;
    }

    _isLoadedMonitoringMachine(gemId: number): boolean {
        return /* containsKey */this.knownMonitoringSortingLines.has(gemId) || /* containsKey */this.knownMonitoringVacuumGrippers.has(gemId) || /* containsKey */this.knownMonitoringConveyorBelts.has(gemId) || /* containsKey */this.knownMonitoringMultiProcessings.has(gemId) || /* containsKey */this.knownMonitoringHighBays.has(gemId);
    }

    public async _doLoadAllMonitoringMachineWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringMachine>> {
        const idSet: Array<number> = <any>([]);
        for await(let id of (await gemIDs)) {
                        {
                /* add */((s, e) => { if(s.indexOf(e)==-1) { s.push(e); return true; } else { return false; } })(idSet, id);
            }
        }
        const result: IUMLPList<MonitoringMachine> = <any>(new UMLPArrayList());
        for await(let item of (await await this._doGetMonitoringMachineList())) {
                        {
                if (/* contains */((idSet).indexOf(<any>(item.getGemId())) >= 0)){
                    await result.add(item);
                }
            }
        }
        return result;
    }

    async _doGetMonitoringSortingLineSure(gemId: number): Promise<MonitoringSortingLine> {
        const opt: (MonitoringSortingLine | null) = await this._doMonitoringSortingLineOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load MonitoringSortingLine with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetMonitoringSortingLineList(): Promise<GemList<MonitoringSortingLine>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedMonitoringSortingLineList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MonitoringSortingLine_get_filtered())).asListResult();
            const list: GemListBuilder<MonitoringSortingLine> = new MonitoringSortingLineGemList(res.get());
            this.loadedMonitoringSortingLineList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringSortingLineList);

});
    }

    async _doGetFilteredMonitoringSortingLineList(filter: string): Promise<GemList<MonitoringSortingLine>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedMonitoringSortingLineList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MonitoringSortingLine_get_filtered(filter))).asListResult();
            const list: GemListBuilder<MonitoringSortingLine> = new MonitoringSortingLineGemList(res.get());
            this.loadedMonitoringSortingLineList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringSortingLineList);

});
    }

    async _doMonitoringSortingLineOpt(gemId: number): Promise<(MonitoringSortingLine | null)> {
        if (/* containsKey */this.knownMonitoringSortingLines.has(gemId)){
            return /* get */this.knownMonitoringSortingLines.get(gemId);
        }
        {
            const commandResult: CommandResult<MonitoringSortingLine> = await CommandManager.executeCommand<any>(new MonitoringSortingLine_get(gemId));
            if (/* containsKey */this.knownMonitoringSortingLines.has(gemId)){
                return /* get */this.knownMonitoringSortingLines.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<MonitoringSortingLine> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const monitoringSortingLine: MonitoringSortingLine = res.get();
                    if (!await (monitoringSortingLine).containsObserver$dtps_MonitoringSortingLineObserver(this.theMonitoringSortingLineCommandObserver)){
                        await (monitoringSortingLine).addObserver$dtps_MonitoringSortingLineObserver(this.theMonitoringSortingLineCommandObserver);
                    }
                    Log.trace("Adding known monitoringSortingLine " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownMonitoringSortingLines.set(monitoringSortingLine.getGemId(), monitoringSortingLine);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(monitoringSortingLine);
                }
            }
        };
        Log.warn("0x12002: Could not load MonitoringSortingLine with gemId " + gemId);
        return null;
    }

    _isLoadedMonitoringSortingLine(gemId: number): boolean {
        return /* containsKey */this.knownMonitoringSortingLines.has(gemId);
    }

    public async _doLoadAllMonitoringSortingLineWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringSortingLine>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownMonitoringSortingLines.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<MonitoringSortingLine> = await CommandManager.executeCommand<any>(new LoadAllMonitoringSortingLineWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<MonitoringSortingLine> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$dtps_MonitoringSortingLineObserver(this.theMonitoringSortingLineCommandObserver)){
                            await item.addObserver$dtps_MonitoringSortingLineObserver(this.theMonitoringSortingLineCommandObserver);
                        }
                        Log.trace("Adding known MonitoringSortingLine " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownMonitoringSortingLines.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load MonitoringSortingLine batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<MonitoringSortingLine> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownMonitoringSortingLines.has(gemID)){
                    await result.add(/* get */this.knownMonitoringSortingLines.get(gemID));
                }
            }
        }
        return result;
    }

    _doMonitoringSortingLineBuilderFromId(gemId: number): MonitoringSortingLineBuilder {
        return new MonitoringSortingLineBuilder(gemId);
    }

    _doMonitoringSortingLineDeSerBuilder(): MonitoringSortingLineDeSerBuilder {
        return null;
    }

    async _doAddWithScopeMonitoringSortingLine(o: MonitoringSortingLine, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new MonitoringSortingLine_create(o))).asStatusResult();
        }
        Log.trace("Adding known monitoringSortingLine " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownMonitoringSortingLines.set(o.getGemId(), o);
        if ((this.loadedMonitoringSortingLineList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringSortingLineList).add(o);
        }
        if (!await o.containsObserver$dtps_MonitoringSortingLineObserver(this.theMonitoringSortingLineCommandObserver)){
            await o.addObserver$dtps_MonitoringSortingLineObserver(this.theMonitoringSortingLineCommandObserver);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.maybeNotifyMonitoringSortingLineAdded(o, scope));
    }

    public async _doDeleteMonitoringSortingLine$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new MonitoringSortingLine_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownMonitoringSortingLines.delete(gemId);
        if ((this.loadedMonitoringSortingLineList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringSortingLineList).removeIdSure(gemId);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.notifyMonitoringSortingLineDeleted(gemId));
        return true;
    }

    public async _doDeleteMonitoringSortingLine(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteMonitoringSortingLine$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteMonitoringSortingLine$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetMonitoringVacuumGripperSure(gemId: number): Promise<MonitoringVacuumGripper> {
        const opt: (MonitoringVacuumGripper | null) = await this._doMonitoringVacuumGripperOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load MonitoringVacuumGripper with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetMonitoringVacuumGripperList(): Promise<GemList<MonitoringVacuumGripper>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedMonitoringVacuumGripperList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MonitoringVacuumGripper_get_filtered())).asListResult();
            const list: GemListBuilder<MonitoringVacuumGripper> = new MonitoringVacuumGripperGemList(res.get());
            this.loadedMonitoringVacuumGripperList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringVacuumGripperList);

});
    }

    async _doGetFilteredMonitoringVacuumGripperList(filter: string): Promise<GemList<MonitoringVacuumGripper>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedMonitoringVacuumGripperList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MonitoringVacuumGripper_get_filtered(filter))).asListResult();
            const list: GemListBuilder<MonitoringVacuumGripper> = new MonitoringVacuumGripperGemList(res.get());
            this.loadedMonitoringVacuumGripperList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringVacuumGripperList);

});
    }

    async _doMonitoringVacuumGripperOpt(gemId: number): Promise<(MonitoringVacuumGripper | null)> {
        if (/* containsKey */this.knownMonitoringVacuumGrippers.has(gemId)){
            return /* get */this.knownMonitoringVacuumGrippers.get(gemId);
        }
        {
            const commandResult: CommandResult<MonitoringVacuumGripper> = await CommandManager.executeCommand<any>(new MonitoringVacuumGripper_get(gemId));
            if (/* containsKey */this.knownMonitoringVacuumGrippers.has(gemId)){
                return /* get */this.knownMonitoringVacuumGrippers.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<MonitoringVacuumGripper> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const monitoringVacuumGripper: MonitoringVacuumGripper = res.get();
                    if (!await (monitoringVacuumGripper).containsObserver$dtps_MonitoringVacuumGripperObserver(this.theMonitoringVacuumGripperCommandObserver)){
                        await (monitoringVacuumGripper).addObserver$dtps_MonitoringVacuumGripperObserver(this.theMonitoringVacuumGripperCommandObserver);
                    }
                    Log.trace("Adding known monitoringVacuumGripper " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownMonitoringVacuumGrippers.set(monitoringVacuumGripper.getGemId(), monitoringVacuumGripper);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(monitoringVacuumGripper);
                }
            }
        };
        Log.warn("0x12002: Could not load MonitoringVacuumGripper with gemId " + gemId);
        return null;
    }

    _isLoadedMonitoringVacuumGripper(gemId: number): boolean {
        return /* containsKey */this.knownMonitoringVacuumGrippers.has(gemId);
    }

    public async _doLoadAllMonitoringVacuumGripperWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringVacuumGripper>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownMonitoringVacuumGrippers.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<MonitoringVacuumGripper> = await CommandManager.executeCommand<any>(new LoadAllMonitoringVacuumGripperWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<MonitoringVacuumGripper> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$dtps_MonitoringVacuumGripperObserver(this.theMonitoringVacuumGripperCommandObserver)){
                            await item.addObserver$dtps_MonitoringVacuumGripperObserver(this.theMonitoringVacuumGripperCommandObserver);
                        }
                        Log.trace("Adding known MonitoringVacuumGripper " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownMonitoringVacuumGrippers.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load MonitoringVacuumGripper batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<MonitoringVacuumGripper> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownMonitoringVacuumGrippers.has(gemID)){
                    await result.add(/* get */this.knownMonitoringVacuumGrippers.get(gemID));
                }
            }
        }
        return result;
    }

    _doMonitoringVacuumGripperBuilderFromId(gemId: number): MonitoringVacuumGripperBuilder {
        return new MonitoringVacuumGripperBuilder(gemId);
    }

    _doMonitoringVacuumGripperDeSerBuilder(): MonitoringVacuumGripperDeSerBuilder {
        return null;
    }

    async _doAddWithScopeMonitoringVacuumGripper(o: MonitoringVacuumGripper, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new MonitoringVacuumGripper_create(o))).asStatusResult();
        }
        Log.trace("Adding known monitoringVacuumGripper " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownMonitoringVacuumGrippers.set(o.getGemId(), o);
        if ((this.loadedMonitoringVacuumGripperList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringVacuumGripperList).add(o);
        }
        if (!await o.containsObserver$dtps_MonitoringVacuumGripperObserver(this.theMonitoringVacuumGripperCommandObserver)){
            await o.addObserver$dtps_MonitoringVacuumGripperObserver(this.theMonitoringVacuumGripperCommandObserver);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.maybeNotifyMonitoringVacuumGripperAdded(o, scope));
    }

    public async _doDeleteMonitoringVacuumGripper$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new MonitoringVacuumGripper_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownMonitoringVacuumGrippers.delete(gemId);
        if ((this.loadedMonitoringVacuumGripperList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringVacuumGripperList).removeIdSure(gemId);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.notifyMonitoringVacuumGripperDeleted(gemId));
        return true;
    }

    public async _doDeleteMonitoringVacuumGripper(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteMonitoringVacuumGripper$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteMonitoringVacuumGripper$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetMonitoringConveyorBeltSure(gemId: number): Promise<MonitoringConveyorBelt> {
        const opt: (MonitoringConveyorBelt | null) = await this._doMonitoringConveyorBeltOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load MonitoringConveyorBelt with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetMonitoringConveyorBeltList(): Promise<GemList<MonitoringConveyorBelt>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedMonitoringConveyorBeltList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MonitoringConveyorBelt_get_filtered())).asListResult();
            const list: GemListBuilder<MonitoringConveyorBelt> = new MonitoringConveyorBeltGemList(res.get());
            this.loadedMonitoringConveyorBeltList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringConveyorBeltList);

});
    }

    async _doGetFilteredMonitoringConveyorBeltList(filter: string): Promise<GemList<MonitoringConveyorBelt>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedMonitoringConveyorBeltList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MonitoringConveyorBelt_get_filtered(filter))).asListResult();
            const list: GemListBuilder<MonitoringConveyorBelt> = new MonitoringConveyorBeltGemList(res.get());
            this.loadedMonitoringConveyorBeltList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringConveyorBeltList);

});
    }

    async _doMonitoringConveyorBeltOpt(gemId: number): Promise<(MonitoringConveyorBelt | null)> {
        if (/* containsKey */this.knownMonitoringConveyorBelts.has(gemId)){
            return /* get */this.knownMonitoringConveyorBelts.get(gemId);
        }
        {
            const commandResult: CommandResult<MonitoringConveyorBelt> = await CommandManager.executeCommand<any>(new MonitoringConveyorBelt_get(gemId));
            if (/* containsKey */this.knownMonitoringConveyorBelts.has(gemId)){
                return /* get */this.knownMonitoringConveyorBelts.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<MonitoringConveyorBelt> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const monitoringConveyorBelt: MonitoringConveyorBelt = res.get();
                    if (!await (monitoringConveyorBelt).containsObserver$dtps_MonitoringConveyorBeltObserver(this.theMonitoringConveyorBeltCommandObserver)){
                        await (monitoringConveyorBelt).addObserver$dtps_MonitoringConveyorBeltObserver(this.theMonitoringConveyorBeltCommandObserver);
                    }
                    Log.trace("Adding known monitoringConveyorBelt " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownMonitoringConveyorBelts.set(monitoringConveyorBelt.getGemId(), monitoringConveyorBelt);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(monitoringConveyorBelt);
                }
            }
        };
        Log.warn("0x12002: Could not load MonitoringConveyorBelt with gemId " + gemId);
        return null;
    }

    _isLoadedMonitoringConveyorBelt(gemId: number): boolean {
        return /* containsKey */this.knownMonitoringConveyorBelts.has(gemId);
    }

    public async _doLoadAllMonitoringConveyorBeltWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringConveyorBelt>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownMonitoringConveyorBelts.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<MonitoringConveyorBelt> = await CommandManager.executeCommand<any>(new LoadAllMonitoringConveyorBeltWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<MonitoringConveyorBelt> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$dtps_MonitoringConveyorBeltObserver(this.theMonitoringConveyorBeltCommandObserver)){
                            await item.addObserver$dtps_MonitoringConveyorBeltObserver(this.theMonitoringConveyorBeltCommandObserver);
                        }
                        Log.trace("Adding known MonitoringConveyorBelt " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownMonitoringConveyorBelts.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load MonitoringConveyorBelt batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<MonitoringConveyorBelt> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownMonitoringConveyorBelts.has(gemID)){
                    await result.add(/* get */this.knownMonitoringConveyorBelts.get(gemID));
                }
            }
        }
        return result;
    }

    _doMonitoringConveyorBeltBuilderFromId(gemId: number): MonitoringConveyorBeltBuilder {
        return new MonitoringConveyorBeltBuilder(gemId);
    }

    _doMonitoringConveyorBeltDeSerBuilder(): MonitoringConveyorBeltDeSerBuilder {
        return null;
    }

    async _doAddWithScopeMonitoringConveyorBelt(o: MonitoringConveyorBelt, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new MonitoringConveyorBelt_create(o))).asStatusResult();
        }
        Log.trace("Adding known monitoringConveyorBelt " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownMonitoringConveyorBelts.set(o.getGemId(), o);
        if ((this.loadedMonitoringConveyorBeltList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringConveyorBeltList).add(o);
        }
        if (!await o.containsObserver$dtps_MonitoringConveyorBeltObserver(this.theMonitoringConveyorBeltCommandObserver)){
            await o.addObserver$dtps_MonitoringConveyorBeltObserver(this.theMonitoringConveyorBeltCommandObserver);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.maybeNotifyMonitoringConveyorBeltAdded(o, scope));
    }

    public async _doDeleteMonitoringConveyorBelt$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new MonitoringConveyorBelt_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownMonitoringConveyorBelts.delete(gemId);
        if ((this.loadedMonitoringConveyorBeltList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringConveyorBeltList).removeIdSure(gemId);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.notifyMonitoringConveyorBeltDeleted(gemId));
        return true;
    }

    public async _doDeleteMonitoringConveyorBelt(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteMonitoringConveyorBelt$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteMonitoringConveyorBelt$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetMonitoringMultiProcessingSure(gemId: number): Promise<MonitoringMultiProcessing> {
        const opt: (MonitoringMultiProcessing | null) = await this._doMonitoringMultiProcessingOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load MonitoringMultiProcessing with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetMonitoringMultiProcessingList(): Promise<GemList<MonitoringMultiProcessing>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedMonitoringMultiProcessingList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MonitoringMultiProcessing_get_filtered())).asListResult();
            const list: GemListBuilder<MonitoringMultiProcessing> = new MonitoringMultiProcessingGemList(res.get());
            this.loadedMonitoringMultiProcessingList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringMultiProcessingList);

});
    }

    async _doGetFilteredMonitoringMultiProcessingList(filter: string): Promise<GemList<MonitoringMultiProcessing>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedMonitoringMultiProcessingList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MonitoringMultiProcessing_get_filtered(filter))).asListResult();
            const list: GemListBuilder<MonitoringMultiProcessing> = new MonitoringMultiProcessingGemList(res.get());
            this.loadedMonitoringMultiProcessingList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringMultiProcessingList);

});
    }

    async _doMonitoringMultiProcessingOpt(gemId: number): Promise<(MonitoringMultiProcessing | null)> {
        if (/* containsKey */this.knownMonitoringMultiProcessings.has(gemId)){
            return /* get */this.knownMonitoringMultiProcessings.get(gemId);
        }
        {
            const commandResult: CommandResult<MonitoringMultiProcessing> = await CommandManager.executeCommand<any>(new MonitoringMultiProcessing_get(gemId));
            if (/* containsKey */this.knownMonitoringMultiProcessings.has(gemId)){
                return /* get */this.knownMonitoringMultiProcessings.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<MonitoringMultiProcessing> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const monitoringMultiProcessing: MonitoringMultiProcessing = res.get();
                    if (!await (monitoringMultiProcessing).containsObserver$dtps_MonitoringMultiProcessingObserver(this.theMonitoringMultiProcessingCommandObserver)){
                        await (monitoringMultiProcessing).addObserver$dtps_MonitoringMultiProcessingObserver(this.theMonitoringMultiProcessingCommandObserver);
                    }
                    Log.trace("Adding known monitoringMultiProcessing " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownMonitoringMultiProcessings.set(monitoringMultiProcessing.getGemId(), monitoringMultiProcessing);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(monitoringMultiProcessing);
                }
            }
        };
        Log.warn("0x12002: Could not load MonitoringMultiProcessing with gemId " + gemId);
        return null;
    }

    _isLoadedMonitoringMultiProcessing(gemId: number): boolean {
        return /* containsKey */this.knownMonitoringMultiProcessings.has(gemId);
    }

    public async _doLoadAllMonitoringMultiProcessingWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringMultiProcessing>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownMonitoringMultiProcessings.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<MonitoringMultiProcessing> = await CommandManager.executeCommand<any>(new LoadAllMonitoringMultiProcessingWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<MonitoringMultiProcessing> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$dtps_MonitoringMultiProcessingObserver(this.theMonitoringMultiProcessingCommandObserver)){
                            await item.addObserver$dtps_MonitoringMultiProcessingObserver(this.theMonitoringMultiProcessingCommandObserver);
                        }
                        Log.trace("Adding known MonitoringMultiProcessing " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownMonitoringMultiProcessings.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load MonitoringMultiProcessing batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<MonitoringMultiProcessing> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownMonitoringMultiProcessings.has(gemID)){
                    await result.add(/* get */this.knownMonitoringMultiProcessings.get(gemID));
                }
            }
        }
        return result;
    }

    _doMonitoringMultiProcessingBuilderFromId(gemId: number): MonitoringMultiProcessingBuilder {
        return new MonitoringMultiProcessingBuilder(gemId);
    }

    _doMonitoringMultiProcessingDeSerBuilder(): MonitoringMultiProcessingDeSerBuilder {
        return null;
    }

    async _doAddWithScopeMonitoringMultiProcessing(o: MonitoringMultiProcessing, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new MonitoringMultiProcessing_create(o))).asStatusResult();
        }
        Log.trace("Adding known monitoringMultiProcessing " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownMonitoringMultiProcessings.set(o.getGemId(), o);
        if ((this.loadedMonitoringMultiProcessingList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringMultiProcessingList).add(o);
        }
        if (!await o.containsObserver$dtps_MonitoringMultiProcessingObserver(this.theMonitoringMultiProcessingCommandObserver)){
            await o.addObserver$dtps_MonitoringMultiProcessingObserver(this.theMonitoringMultiProcessingCommandObserver);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.maybeNotifyMonitoringMultiProcessingAdded(o, scope));
    }

    public async _doDeleteMonitoringMultiProcessing$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new MonitoringMultiProcessing_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownMonitoringMultiProcessings.delete(gemId);
        if ((this.loadedMonitoringMultiProcessingList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringMultiProcessingList).removeIdSure(gemId);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.notifyMonitoringMultiProcessingDeleted(gemId));
        return true;
    }

    public async _doDeleteMonitoringMultiProcessing(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteMonitoringMultiProcessing$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteMonitoringMultiProcessing$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetMonitoringHighBaySure(gemId: number): Promise<MonitoringHighBay> {
        const opt: (MonitoringHighBay | null) = await this._doMonitoringHighBayOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load MonitoringHighBay with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetMonitoringHighBayList(): Promise<GemList<MonitoringHighBay>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedMonitoringHighBayList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MonitoringHighBay_get_filtered())).asListResult();
            const list: GemListBuilder<MonitoringHighBay> = new MonitoringHighBayGemList(res.get());
            this.loadedMonitoringHighBayList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringHighBayList);

});
    }

    async _doGetFilteredMonitoringHighBayList(filter: string): Promise<GemList<MonitoringHighBay>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedMonitoringHighBayList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MonitoringHighBay_get_filtered(filter))).asListResult();
            const list: GemListBuilder<MonitoringHighBay> = new MonitoringHighBayGemList(res.get());
            this.loadedMonitoringHighBayList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringHighBayList);

});
    }

    async _doMonitoringHighBayOpt(gemId: number): Promise<(MonitoringHighBay | null)> {
        if (/* containsKey */this.knownMonitoringHighBays.has(gemId)){
            return /* get */this.knownMonitoringHighBays.get(gemId);
        }
        {
            const commandResult: CommandResult<MonitoringHighBay> = await CommandManager.executeCommand<any>(new MonitoringHighBay_get(gemId));
            if (/* containsKey */this.knownMonitoringHighBays.has(gemId)){
                return /* get */this.knownMonitoringHighBays.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<MonitoringHighBay> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const monitoringHighBay: MonitoringHighBay = res.get();
                    if (!await (monitoringHighBay).containsObserver$dtps_MonitoringHighBayObserver(this.theMonitoringHighBayCommandObserver)){
                        await (monitoringHighBay).addObserver$dtps_MonitoringHighBayObserver(this.theMonitoringHighBayCommandObserver);
                    }
                    Log.trace("Adding known monitoringHighBay " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownMonitoringHighBays.set(monitoringHighBay.getGemId(), monitoringHighBay);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(monitoringHighBay);
                }
            }
        };
        Log.warn("0x12002: Could not load MonitoringHighBay with gemId " + gemId);
        return null;
    }

    _isLoadedMonitoringHighBay(gemId: number): boolean {
        return /* containsKey */this.knownMonitoringHighBays.has(gemId);
    }

    public async _doLoadAllMonitoringHighBayWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringHighBay>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownMonitoringHighBays.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<MonitoringHighBay> = await CommandManager.executeCommand<any>(new LoadAllMonitoringHighBayWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<MonitoringHighBay> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$dtps_MonitoringHighBayObserver(this.theMonitoringHighBayCommandObserver)){
                            await item.addObserver$dtps_MonitoringHighBayObserver(this.theMonitoringHighBayCommandObserver);
                        }
                        Log.trace("Adding known MonitoringHighBay " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownMonitoringHighBays.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load MonitoringHighBay batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<MonitoringHighBay> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownMonitoringHighBays.has(gemID)){
                    await result.add(/* get */this.knownMonitoringHighBays.get(gemID));
                }
            }
        }
        return result;
    }

    _doMonitoringHighBayBuilderFromId(gemId: number): MonitoringHighBayBuilder {
        return new MonitoringHighBayBuilder(gemId);
    }

    _doMonitoringHighBayDeSerBuilder(): MonitoringHighBayDeSerBuilder {
        return null;
    }

    async _doAddWithScopeMonitoringHighBay(o: MonitoringHighBay, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new MonitoringHighBay_create(o))).asStatusResult();
        }
        Log.trace("Adding known monitoringHighBay " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownMonitoringHighBays.set(o.getGemId(), o);
        if ((this.loadedMonitoringHighBayList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringHighBayList).add(o);
        }
        if (!await o.containsObserver$dtps_MonitoringHighBayObserver(this.theMonitoringHighBayCommandObserver)){
            await o.addObserver$dtps_MonitoringHighBayObserver(this.theMonitoringHighBayCommandObserver);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.maybeNotifyMonitoringHighBayAdded(o, scope));
    }

    public async _doDeleteMonitoringHighBay$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new MonitoringHighBay_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownMonitoringHighBays.delete(gemId);
        if ((this.loadedMonitoringHighBayList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMonitoringHighBayList).removeIdSure(gemId);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.notifyMonitoringHighBayDeleted(gemId));
        return true;
    }

    public async _doDeleteMonitoringHighBay(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteMonitoringHighBay$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteMonitoringHighBay$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetSimulationSure(gemId: number): Promise<Simulation> {
        const opt: (Simulation | null) = await this._doSimulationOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load Simulation with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSimulationList(): Promise<GemList<Simulation>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimulationList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new Simulation_get_filtered())).asListResult();
            const list: GemListBuilder<Simulation> = new SimulationGemList(res.get());
            this.loadedSimulationList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulationList);

});
    }

    async _doGetFilteredSimulationList(filter: string): Promise<GemList<Simulation>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimulationList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new Simulation_get_filtered(filter))).asListResult();
            const list: GemListBuilder<Simulation> = new SimulationGemList(res.get());
            this.loadedSimulationList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulationList);

});
    }

    async _doSimulationOpt(gemId: number): Promise<(Simulation | null)> {
        if (/* containsKey */this.knownSimulations.has(gemId)){
            return /* get */this.knownSimulations.get(gemId);
        }
        {
            const commandResult: CommandResult<Simulation> = await CommandManager.executeCommand<any>(new Simulation_get(gemId));
            if (/* containsKey */this.knownSimulations.has(gemId)){
                return /* get */this.knownSimulations.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<Simulation> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simulation: Simulation = res.get();
                    if (!await (simulation).containsObserver(this.theSimulationCommandObserver)){
                        await (simulation).addObserver(this.theSimulationCommandObserver);
                    }
                    Log.trace("Adding known simulation " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimulations.set(simulation.getGemId(), simulation);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simulation);
                }
            }
        };
        Log.warn("0x12002: Could not load Simulation with gemId " + gemId);
        return null;
    }

    _isLoadedSimulation(gemId: number): boolean {
        return /* containsKey */this.knownSimulations.has(gemId);
    }

    public async _doLoadAllSimulationWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<Simulation>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownSimulations.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<Simulation> = await CommandManager.executeCommand<any>(new LoadAllSimulationWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<Simulation> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver(this.theSimulationCommandObserver)){
                            await item.addObserver(this.theSimulationCommandObserver);
                        }
                        Log.trace("Adding known Simulation " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownSimulations.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load Simulation batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<Simulation> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownSimulations.has(gemID)){
                    await result.add(/* get */this.knownSimulations.get(gemID));
                }
            }
        }
        return result;
    }

    _doSimulationBuilderFromId(gemId: number): SimulationBuilder {
        return new SimulationBuilder(gemId);
    }

    _doSimulationDeSerBuilder(): SimulationDeSerBuilder {
        return null;
    }

    async _doAddWithScopeSimulation(o: Simulation, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new Simulation_create(o))).asStatusResult();
        }
        Log.trace("Adding known simulation " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownSimulations.set(o.getGemId(), o);
        if ((this.loadedSimulationList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulationList).add(o);
        }
        if (!await o.containsObserver(this.theSimulationCommandObserver)){
            await o.addObserver(this.theSimulationCommandObserver);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.maybeNotifySimulationAdded(o, scope));
    }

    public async _doDeleteSimulation$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new Simulation_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownSimulations.delete(gemId);
        if ((this.loadedSimulationList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulationList).removeIdSure(gemId);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.notifySimulationDeleted(gemId));
        return true;
    }

    public async _doDeleteSimulation(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimulation$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimulation$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doCreateSimulation_Slots(ownerGemID: number, size: number, initialIDs: IUMLPList<number>): Promise<GemList<SimMachine>> {
        const list: GemList<SimMachine> = DtpsManager.createSimulation_SlotsBuilder(ownerGemID, /* emptyList */new UMLPArrayList());
        await list._internal_add(0, initialIDs);
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));
    }

    _doCreateSimulation_SlotsBuilder(ownerGemID: number, initialIds: IUMLPList<number>): GemList<SimMachine> {
        return new Simulation_SlotsGemList(ownerGemID);
    }

    async _doGetSimConfigSure(gemId: number): Promise<SimConfig> {
        const opt: (SimConfig | null) = await this._doSimConfigOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SimConfig with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSimConfigList(): Promise<GemList<SimConfig>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimConfigList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimConfig_get_filtered())).asListResult();
            const list: GemListBuilder<SimConfig> = new SimConfigGemList(res.get());
            this.loadedSimConfigList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimConfigList);

});
    }

    async _doGetFilteredSimConfigList(filter: string): Promise<GemList<SimConfig>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimConfigList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimConfig_get_filtered(filter))).asListResult();
            const list: GemListBuilder<SimConfig> = new SimConfigGemList(res.get());
            this.loadedSimConfigList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimConfigList);

});
    }

    async _doSimConfigOpt(gemId: number): Promise<(SimConfig | null)> {
        if (/* containsKey */this.knownSimConfigs.has(gemId)){
            return /* get */this.knownSimConfigs.get(gemId);
        }
        {
            const commandResult: CommandResult<SimConfig> = await CommandManager.executeCommand<any>(new SimConfig_get(gemId));
            if (/* containsKey */this.knownSimConfigs.has(gemId)){
                return /* get */this.knownSimConfigs.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimConfig> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simConfig: SimConfig = res.get();
                    if (!await (simConfig).containsObserver(this.theSimConfigCommandObserver)){
                        await (simConfig).addObserver(this.theSimConfigCommandObserver);
                    }
                    Log.trace("Adding known simConfig " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimConfigs.set(simConfig.getGemId(), simConfig);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simConfig);
                }
            }
        };
        Log.warn("0x12002: Could not load SimConfig with gemId " + gemId);
        return null;
    }

    _isLoadedSimConfig(gemId: number): boolean {
        return /* containsKey */this.knownSimConfigs.has(gemId);
    }

    public async _doLoadAllSimConfigWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimConfig>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownSimConfigs.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<SimConfig> = await CommandManager.executeCommand<any>(new LoadAllSimConfigWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<SimConfig> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver(this.theSimConfigCommandObserver)){
                            await item.addObserver(this.theSimConfigCommandObserver);
                        }
                        Log.trace("Adding known SimConfig " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownSimConfigs.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load SimConfig batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<SimConfig> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownSimConfigs.has(gemID)){
                    await result.add(/* get */this.knownSimConfigs.get(gemID));
                }
            }
        }
        return result;
    }

    _doSimConfigBuilderFromId(gemId: number): SimConfigBuilder {
        return new SimConfigBuilder(gemId);
    }

    _doSimConfigDeSerBuilder(): SimConfigDeSerBuilder {
        return null;
    }

    async _doAddWithScopeSimConfig(o: SimConfig, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new SimConfig_create(o))).asStatusResult();
        }
        Log.trace("Adding known simConfig " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownSimConfigs.set(o.getGemId(), o);
        if ((this.loadedSimConfigList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimConfigList).add(o);
        }
        if (!await o.containsObserver(this.theSimConfigCommandObserver)){
            await o.addObserver(this.theSimConfigCommandObserver);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.maybeNotifySimConfigAdded(o, scope));
    }

    public async _doDeleteSimConfig$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new SimConfig_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownSimConfigs.delete(gemId);
        if ((this.loadedSimConfigList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimConfigList).removeIdSure(gemId);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.notifySimConfigDeleted(gemId));
        return true;
    }

    public async _doDeleteSimConfig(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimConfig$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimConfig$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetSimMachineSure(gemId: number): Promise<SimMachine> {
        const opt: (SimMachine | null) = await this._doSimMachineOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SimMachine with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSimMachineList(): Promise<GemList<SimMachine>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimMachine_get_filtered())).asListResult();
        const list: GemListBuilder<SimMachine> = new SimMachineGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doGetFilteredSimMachineList(filter: string): Promise<GemList<SimMachine>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimMachine_get_filtered(filter))).asListResult();
        const list: GemListBuilder<SimMachine> = new SimMachineGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doSimMachineOpt(gemId: number): Promise<(SimMachine | null)> {
        if (/* containsKey */this.knownSimSortingLines.has(gemId)){
            return /* get */this.knownSimSortingLines.get(gemId);
        }
        if (/* containsKey */this.knownSimVacuumGrippers.has(gemId)){
            return /* get */this.knownSimVacuumGrippers.get(gemId);
        }
        if (/* containsKey */this.knownSimConveyorBelts.has(gemId)){
            return /* get */this.knownSimConveyorBelts.get(gemId);
        }
        if (/* containsKey */this.knownSimMultiProcessings.has(gemId)){
            return /* get */this.knownSimMultiProcessings.get(gemId);
        }
        if (/* containsKey */this.knownSimHighBays.has(gemId)){
            return /* get */this.knownSimHighBays.get(gemId);
        }
        {
            const commandResult: CommandResult<SimSortingLine> = await CommandManager.executeCommand<any>(new SimSortingLine_get(gemId));
            if (/* containsKey */this.knownSimSortingLines.has(gemId)){
                return /* get */this.knownSimSortingLines.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimSortingLine> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simSortingLine: SimSortingLine = res.get();
                    if (!await (simSortingLine).containsObserver$dtps_SimSortingLineObserver(this.theSimSortingLineCommandObserver)){
                        await (simSortingLine).addObserver$dtps_SimSortingLineObserver(this.theSimSortingLineCommandObserver);
                    }
                    Log.trace("Adding known simSortingLine " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimSortingLines.set(simSortingLine.getGemId(), simSortingLine);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simSortingLine);
                }
            }
        };
        {
            const commandResult: CommandResult<SimVacuumGripper> = await CommandManager.executeCommand<any>(new SimVacuumGripper_get(gemId));
            if (/* containsKey */this.knownSimVacuumGrippers.has(gemId)){
                return /* get */this.knownSimVacuumGrippers.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimVacuumGripper> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simVacuumGripper: SimVacuumGripper = res.get();
                    if (!await (simVacuumGripper).containsObserver$dtps_SimVacuumGripperObserver(this.theSimVacuumGripperCommandObserver)){
                        await (simVacuumGripper).addObserver$dtps_SimVacuumGripperObserver(this.theSimVacuumGripperCommandObserver);
                    }
                    Log.trace("Adding known simVacuumGripper " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimVacuumGrippers.set(simVacuumGripper.getGemId(), simVacuumGripper);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simVacuumGripper);
                }
            }
        };
        {
            const commandResult: CommandResult<SimConveyorBelt> = await CommandManager.executeCommand<any>(new SimConveyorBelt_get(gemId));
            if (/* containsKey */this.knownSimConveyorBelts.has(gemId)){
                return /* get */this.knownSimConveyorBelts.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimConveyorBelt> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simConveyorBelt: SimConveyorBelt = res.get();
                    if (!await (simConveyorBelt).containsObserver$dtps_SimConveyorBeltObserver(this.theSimConveyorBeltCommandObserver)){
                        await (simConveyorBelt).addObserver$dtps_SimConveyorBeltObserver(this.theSimConveyorBeltCommandObserver);
                    }
                    Log.trace("Adding known simConveyorBelt " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimConveyorBelts.set(simConveyorBelt.getGemId(), simConveyorBelt);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simConveyorBelt);
                }
            }
        };
        {
            const commandResult: CommandResult<SimMultiProcessing> = await CommandManager.executeCommand<any>(new SimMultiProcessing_get(gemId));
            if (/* containsKey */this.knownSimMultiProcessings.has(gemId)){
                return /* get */this.knownSimMultiProcessings.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimMultiProcessing> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simMultiProcessing: SimMultiProcessing = res.get();
                    if (!await (simMultiProcessing).containsObserver$dtps_SimMultiProcessingObserver(this.theSimMultiProcessingCommandObserver)){
                        await (simMultiProcessing).addObserver$dtps_SimMultiProcessingObserver(this.theSimMultiProcessingCommandObserver);
                    }
                    Log.trace("Adding known simMultiProcessing " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimMultiProcessings.set(simMultiProcessing.getGemId(), simMultiProcessing);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simMultiProcessing);
                }
            }
        };
        {
            const commandResult: CommandResult<SimHighBay> = await CommandManager.executeCommand<any>(new SimHighBay_get(gemId));
            if (/* containsKey */this.knownSimHighBays.has(gemId)){
                return /* get */this.knownSimHighBays.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimHighBay> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simHighBay: SimHighBay = res.get();
                    if (!await (simHighBay).containsObserver$dtps_SimHighBayObserver(this.theSimHighBayCommandObserver)){
                        await (simHighBay).addObserver$dtps_SimHighBayObserver(this.theSimHighBayCommandObserver);
                    }
                    Log.trace("Adding known simHighBay " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimHighBays.set(simHighBay.getGemId(), simHighBay);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simHighBay);
                }
            }
        };
        Log.warn("0x12002: Could not load SimMachine with gemId " + gemId);
        return null;
    }

    _isLoadedSimMachine(gemId: number): boolean {
        return /* containsKey */this.knownSimSortingLines.has(gemId) || /* containsKey */this.knownSimVacuumGrippers.has(gemId) || /* containsKey */this.knownSimConveyorBelts.has(gemId) || /* containsKey */this.knownSimMultiProcessings.has(gemId) || /* containsKey */this.knownSimHighBays.has(gemId);
    }

    public async _doLoadAllSimMachineWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimMachine>> {
        const idSet: Array<number> = <any>([]);
        for await(let id of (await gemIDs)) {
                        {
                /* add */((s, e) => { if(s.indexOf(e)==-1) { s.push(e); return true; } else { return false; } })(idSet, id);
            }
        }
        const result: IUMLPList<SimMachine> = <any>(new UMLPArrayList());
        for await(let item of (await await this._doGetSimMachineList())) {
                        {
                if (/* contains */((idSet).indexOf(<any>(item.getGemId())) >= 0)){
                    await result.add(item);
                }
            }
        }
        return result;
    }

    async _doGetSimSortingLineSure(gemId: number): Promise<SimSortingLine> {
        const opt: (SimSortingLine | null) = await this._doSimSortingLineOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SimSortingLine with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSimSortingLineList(): Promise<GemList<SimSortingLine>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimSortingLineList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimSortingLine_get_filtered())).asListResult();
            const list: GemListBuilder<SimSortingLine> = new SimSortingLineGemList(res.get());
            this.loadedSimSortingLineList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimSortingLineList);

});
    }

    async _doGetFilteredSimSortingLineList(filter: string): Promise<GemList<SimSortingLine>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimSortingLineList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimSortingLine_get_filtered(filter))).asListResult();
            const list: GemListBuilder<SimSortingLine> = new SimSortingLineGemList(res.get());
            this.loadedSimSortingLineList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimSortingLineList);

});
    }

    async _doSimSortingLineOpt(gemId: number): Promise<(SimSortingLine | null)> {
        if (/* containsKey */this.knownSimSortingLines.has(gemId)){
            return /* get */this.knownSimSortingLines.get(gemId);
        }
        {
            const commandResult: CommandResult<SimSortingLine> = await CommandManager.executeCommand<any>(new SimSortingLine_get(gemId));
            if (/* containsKey */this.knownSimSortingLines.has(gemId)){
                return /* get */this.knownSimSortingLines.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimSortingLine> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simSortingLine: SimSortingLine = res.get();
                    if (!await (simSortingLine).containsObserver$dtps_SimSortingLineObserver(this.theSimSortingLineCommandObserver)){
                        await (simSortingLine).addObserver$dtps_SimSortingLineObserver(this.theSimSortingLineCommandObserver);
                    }
                    Log.trace("Adding known simSortingLine " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimSortingLines.set(simSortingLine.getGemId(), simSortingLine);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simSortingLine);
                }
            }
        };
        Log.warn("0x12002: Could not load SimSortingLine with gemId " + gemId);
        return null;
    }

    _isLoadedSimSortingLine(gemId: number): boolean {
        return /* containsKey */this.knownSimSortingLines.has(gemId);
    }

    public async _doLoadAllSimSortingLineWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimSortingLine>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownSimSortingLines.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<SimSortingLine> = await CommandManager.executeCommand<any>(new LoadAllSimSortingLineWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<SimSortingLine> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$dtps_SimSortingLineObserver(this.theSimSortingLineCommandObserver)){
                            await item.addObserver$dtps_SimSortingLineObserver(this.theSimSortingLineCommandObserver);
                        }
                        Log.trace("Adding known SimSortingLine " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownSimSortingLines.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load SimSortingLine batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<SimSortingLine> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownSimSortingLines.has(gemID)){
                    await result.add(/* get */this.knownSimSortingLines.get(gemID));
                }
            }
        }
        return result;
    }

    _doSimSortingLineBuilderFromId(gemId: number): SimSortingLineBuilder {
        return new SimSortingLineBuilder(gemId);
    }

    _doSimSortingLineDeSerBuilder(): SimSortingLineDeSerBuilder {
        return null;
    }

    async _doAddWithScopeSimSortingLine(o: SimSortingLine, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new SimSortingLine_create(o))).asStatusResult();
        }
        Log.trace("Adding known simSortingLine " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownSimSortingLines.set(o.getGemId(), o);
        if ((this.loadedSimSortingLineList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimSortingLineList).add(o);
        }
        if (!await o.containsObserver$dtps_SimSortingLineObserver(this.theSimSortingLineCommandObserver)){
            await o.addObserver$dtps_SimSortingLineObserver(this.theSimSortingLineCommandObserver);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.maybeNotifySimSortingLineAdded(o, scope));
    }

    public async _doDeleteSimSortingLine$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new SimSortingLine_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownSimSortingLines.delete(gemId);
        if ((this.loadedSimSortingLineList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimSortingLineList).removeIdSure(gemId);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.notifySimSortingLineDeleted(gemId));
        return true;
    }

    public async _doDeleteSimSortingLine(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimSortingLine$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimSortingLine$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetSimVacuumGripperSure(gemId: number): Promise<SimVacuumGripper> {
        const opt: (SimVacuumGripper | null) = await this._doSimVacuumGripperOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SimVacuumGripper with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSimVacuumGripperList(): Promise<GemList<SimVacuumGripper>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimVacuumGripperList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimVacuumGripper_get_filtered())).asListResult();
            const list: GemListBuilder<SimVacuumGripper> = new SimVacuumGripperGemList(res.get());
            this.loadedSimVacuumGripperList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimVacuumGripperList);

});
    }

    async _doGetFilteredSimVacuumGripperList(filter: string): Promise<GemList<SimVacuumGripper>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimVacuumGripperList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimVacuumGripper_get_filtered(filter))).asListResult();
            const list: GemListBuilder<SimVacuumGripper> = new SimVacuumGripperGemList(res.get());
            this.loadedSimVacuumGripperList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimVacuumGripperList);

});
    }

    async _doSimVacuumGripperOpt(gemId: number): Promise<(SimVacuumGripper | null)> {
        if (/* containsKey */this.knownSimVacuumGrippers.has(gemId)){
            return /* get */this.knownSimVacuumGrippers.get(gemId);
        }
        {
            const commandResult: CommandResult<SimVacuumGripper> = await CommandManager.executeCommand<any>(new SimVacuumGripper_get(gemId));
            if (/* containsKey */this.knownSimVacuumGrippers.has(gemId)){
                return /* get */this.knownSimVacuumGrippers.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimVacuumGripper> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simVacuumGripper: SimVacuumGripper = res.get();
                    if (!await (simVacuumGripper).containsObserver$dtps_SimVacuumGripperObserver(this.theSimVacuumGripperCommandObserver)){
                        await (simVacuumGripper).addObserver$dtps_SimVacuumGripperObserver(this.theSimVacuumGripperCommandObserver);
                    }
                    Log.trace("Adding known simVacuumGripper " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimVacuumGrippers.set(simVacuumGripper.getGemId(), simVacuumGripper);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simVacuumGripper);
                }
            }
        };
        Log.warn("0x12002: Could not load SimVacuumGripper with gemId " + gemId);
        return null;
    }

    _isLoadedSimVacuumGripper(gemId: number): boolean {
        return /* containsKey */this.knownSimVacuumGrippers.has(gemId);
    }

    public async _doLoadAllSimVacuumGripperWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimVacuumGripper>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownSimVacuumGrippers.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<SimVacuumGripper> = await CommandManager.executeCommand<any>(new LoadAllSimVacuumGripperWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<SimVacuumGripper> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$dtps_SimVacuumGripperObserver(this.theSimVacuumGripperCommandObserver)){
                            await item.addObserver$dtps_SimVacuumGripperObserver(this.theSimVacuumGripperCommandObserver);
                        }
                        Log.trace("Adding known SimVacuumGripper " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownSimVacuumGrippers.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load SimVacuumGripper batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<SimVacuumGripper> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownSimVacuumGrippers.has(gemID)){
                    await result.add(/* get */this.knownSimVacuumGrippers.get(gemID));
                }
            }
        }
        return result;
    }

    _doSimVacuumGripperBuilderFromId(gemId: number): SimVacuumGripperBuilder {
        return new SimVacuumGripperBuilder(gemId);
    }

    _doSimVacuumGripperDeSerBuilder(): SimVacuumGripperDeSerBuilder {
        return null;
    }

    async _doAddWithScopeSimVacuumGripper(o: SimVacuumGripper, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new SimVacuumGripper_create(o))).asStatusResult();
        }
        Log.trace("Adding known simVacuumGripper " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownSimVacuumGrippers.set(o.getGemId(), o);
        if ((this.loadedSimVacuumGripperList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimVacuumGripperList).add(o);
        }
        if (!await o.containsObserver$dtps_SimVacuumGripperObserver(this.theSimVacuumGripperCommandObserver)){
            await o.addObserver$dtps_SimVacuumGripperObserver(this.theSimVacuumGripperCommandObserver);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.maybeNotifySimVacuumGripperAdded(o, scope));
    }

    public async _doDeleteSimVacuumGripper$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new SimVacuumGripper_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownSimVacuumGrippers.delete(gemId);
        if ((this.loadedSimVacuumGripperList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimVacuumGripperList).removeIdSure(gemId);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.notifySimVacuumGripperDeleted(gemId));
        return true;
    }

    public async _doDeleteSimVacuumGripper(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimVacuumGripper$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimVacuumGripper$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetSimConveyorBeltSure(gemId: number): Promise<SimConveyorBelt> {
        const opt: (SimConveyorBelt | null) = await this._doSimConveyorBeltOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SimConveyorBelt with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSimConveyorBeltList(): Promise<GemList<SimConveyorBelt>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimConveyorBeltList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimConveyorBelt_get_filtered())).asListResult();
            const list: GemListBuilder<SimConveyorBelt> = new SimConveyorBeltGemList(res.get());
            this.loadedSimConveyorBeltList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimConveyorBeltList);

});
    }

    async _doGetFilteredSimConveyorBeltList(filter: string): Promise<GemList<SimConveyorBelt>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimConveyorBeltList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimConveyorBelt_get_filtered(filter))).asListResult();
            const list: GemListBuilder<SimConveyorBelt> = new SimConveyorBeltGemList(res.get());
            this.loadedSimConveyorBeltList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimConveyorBeltList);

});
    }

    async _doSimConveyorBeltOpt(gemId: number): Promise<(SimConveyorBelt | null)> {
        if (/* containsKey */this.knownSimConveyorBelts.has(gemId)){
            return /* get */this.knownSimConveyorBelts.get(gemId);
        }
        {
            const commandResult: CommandResult<SimConveyorBelt> = await CommandManager.executeCommand<any>(new SimConveyorBelt_get(gemId));
            if (/* containsKey */this.knownSimConveyorBelts.has(gemId)){
                return /* get */this.knownSimConveyorBelts.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimConveyorBelt> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simConveyorBelt: SimConveyorBelt = res.get();
                    if (!await (simConveyorBelt).containsObserver$dtps_SimConveyorBeltObserver(this.theSimConveyorBeltCommandObserver)){
                        await (simConveyorBelt).addObserver$dtps_SimConveyorBeltObserver(this.theSimConveyorBeltCommandObserver);
                    }
                    Log.trace("Adding known simConveyorBelt " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimConveyorBelts.set(simConveyorBelt.getGemId(), simConveyorBelt);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simConveyorBelt);
                }
            }
        };
        Log.warn("0x12002: Could not load SimConveyorBelt with gemId " + gemId);
        return null;
    }

    _isLoadedSimConveyorBelt(gemId: number): boolean {
        return /* containsKey */this.knownSimConveyorBelts.has(gemId);
    }

    public async _doLoadAllSimConveyorBeltWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimConveyorBelt>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownSimConveyorBelts.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<SimConveyorBelt> = await CommandManager.executeCommand<any>(new LoadAllSimConveyorBeltWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<SimConveyorBelt> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$dtps_SimConveyorBeltObserver(this.theSimConveyorBeltCommandObserver)){
                            await item.addObserver$dtps_SimConveyorBeltObserver(this.theSimConveyorBeltCommandObserver);
                        }
                        Log.trace("Adding known SimConveyorBelt " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownSimConveyorBelts.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load SimConveyorBelt batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<SimConveyorBelt> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownSimConveyorBelts.has(gemID)){
                    await result.add(/* get */this.knownSimConveyorBelts.get(gemID));
                }
            }
        }
        return result;
    }

    _doSimConveyorBeltBuilderFromId(gemId: number): SimConveyorBeltBuilder {
        return new SimConveyorBeltBuilder(gemId);
    }

    _doSimConveyorBeltDeSerBuilder(): SimConveyorBeltDeSerBuilder {
        return null;
    }

    async _doAddWithScopeSimConveyorBelt(o: SimConveyorBelt, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new SimConveyorBelt_create(o))).asStatusResult();
        }
        Log.trace("Adding known simConveyorBelt " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownSimConveyorBelts.set(o.getGemId(), o);
        if ((this.loadedSimConveyorBeltList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimConveyorBeltList).add(o);
        }
        if (!await o.containsObserver$dtps_SimConveyorBeltObserver(this.theSimConveyorBeltCommandObserver)){
            await o.addObserver$dtps_SimConveyorBeltObserver(this.theSimConveyorBeltCommandObserver);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.maybeNotifySimConveyorBeltAdded(o, scope));
    }

    public async _doDeleteSimConveyorBelt$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new SimConveyorBelt_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownSimConveyorBelts.delete(gemId);
        if ((this.loadedSimConveyorBeltList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimConveyorBeltList).removeIdSure(gemId);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.notifySimConveyorBeltDeleted(gemId));
        return true;
    }

    public async _doDeleteSimConveyorBelt(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimConveyorBelt$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimConveyorBelt$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetSimMultiProcessingSure(gemId: number): Promise<SimMultiProcessing> {
        const opt: (SimMultiProcessing | null) = await this._doSimMultiProcessingOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SimMultiProcessing with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSimMultiProcessingList(): Promise<GemList<SimMultiProcessing>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimMultiProcessingList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimMultiProcessing_get_filtered())).asListResult();
            const list: GemListBuilder<SimMultiProcessing> = new SimMultiProcessingGemList(res.get());
            this.loadedSimMultiProcessingList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimMultiProcessingList);

});
    }

    async _doGetFilteredSimMultiProcessingList(filter: string): Promise<GemList<SimMultiProcessing>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimMultiProcessingList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimMultiProcessing_get_filtered(filter))).asListResult();
            const list: GemListBuilder<SimMultiProcessing> = new SimMultiProcessingGemList(res.get());
            this.loadedSimMultiProcessingList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimMultiProcessingList);

});
    }

    async _doSimMultiProcessingOpt(gemId: number): Promise<(SimMultiProcessing | null)> {
        if (/* containsKey */this.knownSimMultiProcessings.has(gemId)){
            return /* get */this.knownSimMultiProcessings.get(gemId);
        }
        {
            const commandResult: CommandResult<SimMultiProcessing> = await CommandManager.executeCommand<any>(new SimMultiProcessing_get(gemId));
            if (/* containsKey */this.knownSimMultiProcessings.has(gemId)){
                return /* get */this.knownSimMultiProcessings.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimMultiProcessing> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simMultiProcessing: SimMultiProcessing = res.get();
                    if (!await (simMultiProcessing).containsObserver$dtps_SimMultiProcessingObserver(this.theSimMultiProcessingCommandObserver)){
                        await (simMultiProcessing).addObserver$dtps_SimMultiProcessingObserver(this.theSimMultiProcessingCommandObserver);
                    }
                    Log.trace("Adding known simMultiProcessing " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimMultiProcessings.set(simMultiProcessing.getGemId(), simMultiProcessing);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simMultiProcessing);
                }
            }
        };
        Log.warn("0x12002: Could not load SimMultiProcessing with gemId " + gemId);
        return null;
    }

    _isLoadedSimMultiProcessing(gemId: number): boolean {
        return /* containsKey */this.knownSimMultiProcessings.has(gemId);
    }

    public async _doLoadAllSimMultiProcessingWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimMultiProcessing>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownSimMultiProcessings.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<SimMultiProcessing> = await CommandManager.executeCommand<any>(new LoadAllSimMultiProcessingWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<SimMultiProcessing> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$dtps_SimMultiProcessingObserver(this.theSimMultiProcessingCommandObserver)){
                            await item.addObserver$dtps_SimMultiProcessingObserver(this.theSimMultiProcessingCommandObserver);
                        }
                        Log.trace("Adding known SimMultiProcessing " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownSimMultiProcessings.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load SimMultiProcessing batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<SimMultiProcessing> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownSimMultiProcessings.has(gemID)){
                    await result.add(/* get */this.knownSimMultiProcessings.get(gemID));
                }
            }
        }
        return result;
    }

    _doSimMultiProcessingBuilderFromId(gemId: number): SimMultiProcessingBuilder {
        return new SimMultiProcessingBuilder(gemId);
    }

    _doSimMultiProcessingDeSerBuilder(): SimMultiProcessingDeSerBuilder {
        return null;
    }

    async _doAddWithScopeSimMultiProcessing(o: SimMultiProcessing, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new SimMultiProcessing_create(o))).asStatusResult();
        }
        Log.trace("Adding known simMultiProcessing " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownSimMultiProcessings.set(o.getGemId(), o);
        if ((this.loadedSimMultiProcessingList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimMultiProcessingList).add(o);
        }
        if (!await o.containsObserver$dtps_SimMultiProcessingObserver(this.theSimMultiProcessingCommandObserver)){
            await o.addObserver$dtps_SimMultiProcessingObserver(this.theSimMultiProcessingCommandObserver);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.maybeNotifySimMultiProcessingAdded(o, scope));
    }

    public async _doDeleteSimMultiProcessing$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new SimMultiProcessing_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownSimMultiProcessings.delete(gemId);
        if ((this.loadedSimMultiProcessingList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimMultiProcessingList).removeIdSure(gemId);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.notifySimMultiProcessingDeleted(gemId));
        return true;
    }

    public async _doDeleteSimMultiProcessing(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimMultiProcessing$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimMultiProcessing$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetSimHighBaySure(gemId: number): Promise<SimHighBay> {
        const opt: (SimHighBay | null) = await this._doSimHighBayOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SimHighBay with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSimHighBayList(): Promise<GemList<SimHighBay>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimHighBayList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimHighBay_get_filtered())).asListResult();
            const list: GemListBuilder<SimHighBay> = new SimHighBayGemList(res.get());
            this.loadedSimHighBayList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimHighBayList);

});
    }

    async _doGetFilteredSimHighBayList(filter: string): Promise<GemList<SimHighBay>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimHighBayList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimHighBay_get_filtered(filter))).asListResult();
            const list: GemListBuilder<SimHighBay> = new SimHighBayGemList(res.get());
            this.loadedSimHighBayList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimHighBayList);

});
    }

    async _doSimHighBayOpt(gemId: number): Promise<(SimHighBay | null)> {
        if (/* containsKey */this.knownSimHighBays.has(gemId)){
            return /* get */this.knownSimHighBays.get(gemId);
        }
        {
            const commandResult: CommandResult<SimHighBay> = await CommandManager.executeCommand<any>(new SimHighBay_get(gemId));
            if (/* containsKey */this.knownSimHighBays.has(gemId)){
                return /* get */this.knownSimHighBays.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimHighBay> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simHighBay: SimHighBay = res.get();
                    if (!await (simHighBay).containsObserver$dtps_SimHighBayObserver(this.theSimHighBayCommandObserver)){
                        await (simHighBay).addObserver$dtps_SimHighBayObserver(this.theSimHighBayCommandObserver);
                    }
                    Log.trace("Adding known simHighBay " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimHighBays.set(simHighBay.getGemId(), simHighBay);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simHighBay);
                }
            }
        };
        Log.warn("0x12002: Could not load SimHighBay with gemId " + gemId);
        return null;
    }

    _isLoadedSimHighBay(gemId: number): boolean {
        return /* containsKey */this.knownSimHighBays.has(gemId);
    }

    public async _doLoadAllSimHighBayWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimHighBay>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownSimHighBays.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<SimHighBay> = await CommandManager.executeCommand<any>(new LoadAllSimHighBayWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<SimHighBay> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$dtps_SimHighBayObserver(this.theSimHighBayCommandObserver)){
                            await item.addObserver$dtps_SimHighBayObserver(this.theSimHighBayCommandObserver);
                        }
                        Log.trace("Adding known SimHighBay " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownSimHighBays.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load SimHighBay batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<SimHighBay> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownSimHighBays.has(gemID)){
                    await result.add(/* get */this.knownSimHighBays.get(gemID));
                }
            }
        }
        return result;
    }

    _doSimHighBayBuilderFromId(gemId: number): SimHighBayBuilder {
        return new SimHighBayBuilder(gemId);
    }

    _doSimHighBayDeSerBuilder(): SimHighBayDeSerBuilder {
        return null;
    }

    async _doAddWithScopeSimHighBay(o: SimHighBay, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new SimHighBay_create(o))).asStatusResult();
        }
        Log.trace("Adding known simHighBay " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownSimHighBays.set(o.getGemId(), o);
        if ((this.loadedSimHighBayList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimHighBayList).add(o);
        }
        if (!await o.containsObserver$dtps_SimHighBayObserver(this.theSimHighBayCommandObserver)){
            await o.addObserver$dtps_SimHighBayObserver(this.theSimHighBayCommandObserver);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.maybeNotifySimHighBayAdded(o, scope));
    }

    public async _doDeleteSimHighBay$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new SimHighBay_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownSimHighBays.delete(gemId);
        if ((this.loadedSimHighBayList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimHighBayList).removeIdSure(gemId);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.notifySimHighBayDeleted(gemId));
        return true;
    }

    public async _doDeleteSimHighBay(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimHighBay$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimHighBay$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetSimMachineResultSure(gemId: number): Promise<SimMachineResult> {
        const opt: (SimMachineResult | null) = await this._doSimMachineResultOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SimMachineResult with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSimMachineResultList(): Promise<GemList<SimMachineResult>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimMachineResultList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimMachineResult_get_filtered())).asListResult();
            const list: GemListBuilder<SimMachineResult> = new SimMachineResultGemList(res.get());
            this.loadedSimMachineResultList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimMachineResultList);

});
    }

    async _doGetFilteredSimMachineResultList(filter: string): Promise<GemList<SimMachineResult>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimMachineResultList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimMachineResult_get_filtered(filter))).asListResult();
            const list: GemListBuilder<SimMachineResult> = new SimMachineResultGemList(res.get());
            this.loadedSimMachineResultList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimMachineResultList);

});
    }

    async _doSimMachineResultOpt(gemId: number): Promise<(SimMachineResult | null)> {
        if (/* containsKey */this.knownSimMachineResults.has(gemId)){
            return /* get */this.knownSimMachineResults.get(gemId);
        }
        {
            const commandResult: CommandResult<SimMachineResult> = await CommandManager.executeCommand<any>(new SimMachineResult_get(gemId));
            if (/* containsKey */this.knownSimMachineResults.has(gemId)){
                return /* get */this.knownSimMachineResults.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimMachineResult> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simMachineResult: SimMachineResult = res.get();
                    if (!await (simMachineResult).containsObserver(this.theSimMachineResultCommandObserver)){
                        await (simMachineResult).addObserver(this.theSimMachineResultCommandObserver);
                    }
                    Log.trace("Adding known simMachineResult " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimMachineResults.set(simMachineResult.getGemId(), simMachineResult);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simMachineResult);
                }
            }
        };
        Log.warn("0x12002: Could not load SimMachineResult with gemId " + gemId);
        return null;
    }

    _isLoadedSimMachineResult(gemId: number): boolean {
        return /* containsKey */this.knownSimMachineResults.has(gemId);
    }

    public async _doLoadAllSimMachineResultWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimMachineResult>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownSimMachineResults.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<SimMachineResult> = await CommandManager.executeCommand<any>(new LoadAllSimMachineResultWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<SimMachineResult> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver(this.theSimMachineResultCommandObserver)){
                            await item.addObserver(this.theSimMachineResultCommandObserver);
                        }
                        Log.trace("Adding known SimMachineResult " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownSimMachineResults.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load SimMachineResult batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<SimMachineResult> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownSimMachineResults.has(gemID)){
                    await result.add(/* get */this.knownSimMachineResults.get(gemID));
                }
            }
        }
        return result;
    }

    _doSimMachineResultBuilderFromId(gemId: number): SimMachineResultBuilder {
        return new SimMachineResultBuilder(gemId);
    }

    _doSimMachineResultDeSerBuilder(): SimMachineResultDeSerBuilder {
        return null;
    }

    async _doAddWithScopeSimMachineResult(o: SimMachineResult, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new SimMachineResult_create(o))).asStatusResult();
        }
        Log.trace("Adding known simMachineResult " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownSimMachineResults.set(o.getGemId(), o);
        if ((this.loadedSimMachineResultList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimMachineResultList).add(o);
        }
        if (!await o.containsObserver(this.theSimMachineResultCommandObserver)){
            await o.addObserver(this.theSimMachineResultCommandObserver);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.maybeNotifySimMachineResultAdded(o, scope));
    }

    public async _doDeleteSimMachineResult$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new SimMachineResult_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownSimMachineResults.delete(gemId);
        if ((this.loadedSimMachineResultList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimMachineResultList).removeIdSure(gemId);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.notifySimMachineResultDeleted(gemId));
        return true;
    }

    public async _doDeleteSimMachineResult(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimMachineResult$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimMachineResult$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetSimulationServiceSure(gemId: number): Promise<SimulationService> {
        const opt: (SimulationService | null) = await this._doSimulationServiceOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SimulationService with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSimulationServiceList(): Promise<GemList<SimulationService>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimulationService_get_filtered())).asListResult();
        const list: GemListBuilder<SimulationService> = new SimulationServiceGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doGetFilteredSimulationServiceList(filter: string): Promise<GemList<SimulationService>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimulationService_get_filtered(filter))).asListResult();
        const list: GemListBuilder<SimulationService> = new SimulationServiceGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doSimulationServiceOpt(gemId: number): Promise<(SimulationService | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })((await this._doGetSimulationService()));
    }

    async _doGetSimulationService(): Promise<SimulationService> {
        if ((this.simulationServiceInstance == null)){
            const commandResult: CommandResult<SimulationService> = await CommandManager.executeCommand<any>(new SimulationService_get(-1));
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimulationService> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simulationService: SimulationService = res.get();
                    if (!await (simulationService).containsObserver(this.theSimulationServiceCommandObserver)){
                        await (simulationService).addObserver(this.theSimulationServiceCommandObserver);
                    }
                    Log.trace("Setting instance of simulationService ", LogUtil.getLoggerName());
                    this.simulationServiceInstance = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simulationService);
                }
            }
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.simulationServiceInstance);
    }

    public async _doLoadAllSimulationServiceWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimulationService>> {
        const idSet: Array<number> = <any>([]);
        for await(let id of (await gemIDs)) {
                        {
                /* add */((s, e) => { if(s.indexOf(e)==-1) { s.push(e); return true; } else { return false; } })(idSet, id);
            }
        }
        const result: IUMLPList<SimulationService> = <any>(new UMLPArrayList());
        for await(let item of (await await this._doGetSimulationServiceList())) {
                        {
                if (/* contains */((idSet).indexOf(<any>(item.getGemId())) >= 0)){
                    await result.add(item);
                }
            }
        }
        return result;
    }

    _doSimulationServiceBuilderFromId(gemId: number): SimulationServiceBuilder {
        return new SimulationServiceBuilder(gemId);
    }

    _doSimulationServiceDeSerBuilder(): SimulationServiceDeSerBuilder {
        return null;
    }

    async _doGetScheduleSure(gemId: number): Promise<Schedule> {
        const opt: (Schedule | null) = await this._doScheduleOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load Schedule with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetScheduleList(): Promise<GemList<Schedule>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedScheduleList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new Schedule_get_filtered())).asListResult();
            const list: GemListBuilder<Schedule> = new ScheduleGemList(res.get());
            this.loadedScheduleList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedScheduleList);

});
    }

    async _doGetFilteredScheduleList(filter: string): Promise<GemList<Schedule>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedScheduleList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new Schedule_get_filtered(filter))).asListResult();
            const list: GemListBuilder<Schedule> = new ScheduleGemList(res.get());
            this.loadedScheduleList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedScheduleList);

});
    }

    async _doScheduleOpt(gemId: number): Promise<(Schedule | null)> {
        if (/* containsKey */this.knownSchedules.has(gemId)){
            return /* get */this.knownSchedules.get(gemId);
        }
        {
            const commandResult: CommandResult<Schedule> = await CommandManager.executeCommand<any>(new Schedule_get(gemId));
            if (/* containsKey */this.knownSchedules.has(gemId)){
                return /* get */this.knownSchedules.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<Schedule> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const schedule: Schedule = res.get();
                    if (!await (schedule).containsObserver(this.theScheduleCommandObserver)){
                        await (schedule).addObserver(this.theScheduleCommandObserver);
                    }
                    Log.trace("Adding known schedule " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSchedules.set(schedule.getGemId(), schedule);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(schedule);
                }
            }
        };
        Log.warn("0x12002: Could not load Schedule with gemId " + gemId);
        return null;
    }

    _isLoadedSchedule(gemId: number): boolean {
        return /* containsKey */this.knownSchedules.has(gemId);
    }

    public async _doLoadAllScheduleWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<Schedule>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownSchedules.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<Schedule> = await CommandManager.executeCommand<any>(new LoadAllScheduleWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<Schedule> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver(this.theScheduleCommandObserver)){
                            await item.addObserver(this.theScheduleCommandObserver);
                        }
                        Log.trace("Adding known Schedule " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownSchedules.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load Schedule batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<Schedule> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownSchedules.has(gemID)){
                    await result.add(/* get */this.knownSchedules.get(gemID));
                }
            }
        }
        return result;
    }

    _doScheduleBuilderFromId(gemId: number): ScheduleBuilder {
        return new ScheduleBuilder(gemId);
    }

    _doScheduleDeSerBuilder(): ScheduleDeSerBuilder {
        return null;
    }

    async _doAddWithScopeSchedule(o: Schedule, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new Schedule_create(o))).asStatusResult();
        }
        Log.trace("Adding known schedule " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownSchedules.set(o.getGemId(), o);
        if ((this.loadedScheduleList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedScheduleList).add(o);
        }
        if (!await o.containsObserver(this.theScheduleCommandObserver)){
            await o.addObserver(this.theScheduleCommandObserver);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.maybeNotifyScheduleAdded(o, scope));
    }

    public async _doDeleteSchedule$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new Schedule_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownSchedules.delete(gemId);
        if ((this.loadedScheduleList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedScheduleList).removeIdSure(gemId);
        }
        this.dtpsObservers.forEach(async (obs) => await obs.notifyScheduleDeleted(gemId));
        return true;
    }

    public async _doDeleteSchedule(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSchedule$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSchedule$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetSchedulingServiceSure(gemId: number): Promise<SchedulingService> {
        const opt: (SchedulingService | null) = await this._doSchedulingServiceOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SchedulingService with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSchedulingServiceList(): Promise<GemList<SchedulingService>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SchedulingService_get_filtered())).asListResult();
        const list: GemListBuilder<SchedulingService> = new SchedulingServiceGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doGetFilteredSchedulingServiceList(filter: string): Promise<GemList<SchedulingService>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SchedulingService_get_filtered(filter))).asListResult();
        const list: GemListBuilder<SchedulingService> = new SchedulingServiceGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doSchedulingServiceOpt(gemId: number): Promise<(SchedulingService | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })((await this._doGetSchedulingService()));
    }

    async _doGetSchedulingService(): Promise<SchedulingService> {
        if ((this.schedulingServiceInstance == null)){
            const commandResult: CommandResult<SchedulingService> = await CommandManager.executeCommand<any>(new SchedulingService_get(-1));
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SchedulingService> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const schedulingService: SchedulingService = res.get();
                    if (!await (schedulingService).containsObserver(this.theSchedulingServiceCommandObserver)){
                        await (schedulingService).addObserver(this.theSchedulingServiceCommandObserver);
                    }
                    Log.trace("Setting instance of schedulingService ", LogUtil.getLoggerName());
                    this.schedulingServiceInstance = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(schedulingService);
                }
            }
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.schedulingServiceInstance);
    }

    public async _doLoadAllSchedulingServiceWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SchedulingService>> {
        const idSet: Array<number> = <any>([]);
        for await(let id of (await gemIDs)) {
                        {
                /* add */((s, e) => { if(s.indexOf(e)==-1) { s.push(e); return true; } else { return false; } })(idSet, id);
            }
        }
        const result: IUMLPList<SchedulingService> = <any>(new UMLPArrayList());
        for await(let item of (await await this._doGetSchedulingServiceList())) {
                        {
                if (/* contains */((idSet).indexOf(<any>(item.getGemId())) >= 0)){
                    await result.add(item);
                }
            }
        }
        return result;
    }

    _doSchedulingServiceBuilderFromId(gemId: number): SchedulingServiceBuilder {
        return new SchedulingServiceBuilder(gemId);
    }

    _doSchedulingServiceDeSerBuilder(): SchedulingServiceDeSerBuilder {
        return null;
    }
}
DtpsManagerClientImpl["__class"] = "dtps.DtpsManagerClientImpl";




import { SchedulingServiceDeSerBuilder } from 'dtps/SchedulingServiceDeSerBuilder';


import { SchedulingServiceBuilder } from 'dtps/SchedulingServiceBuilder';


import { ScheduleDeSerBuilder } from 'dtps/ScheduleDeSerBuilder';


import { ScheduleBuilder } from 'dtps/ScheduleBuilder';


import { SimulationServiceDeSerBuilder } from 'dtps/SimulationServiceDeSerBuilder';


import { SimulationServiceBuilder } from 'dtps/SimulationServiceBuilder';


import { SimMachineResultDeSerBuilder } from 'dtps/SimMachineResultDeSerBuilder';


import { SimMachineResultBuilder } from 'dtps/SimMachineResultBuilder';


import { SimHighBayDeSerBuilder } from 'dtps/SimHighBayDeSerBuilder';


import { SimHighBayBuilder } from 'dtps/SimHighBayBuilder';


import { SimMultiProcessingDeSerBuilder } from 'dtps/SimMultiProcessingDeSerBuilder';


import { SimMultiProcessingBuilder } from 'dtps/SimMultiProcessingBuilder';


import { SimConveyorBeltDeSerBuilder } from 'dtps/SimConveyorBeltDeSerBuilder';


import { SimConveyorBeltBuilder } from 'dtps/SimConveyorBeltBuilder';


import { SimVacuumGripperDeSerBuilder } from 'dtps/SimVacuumGripperDeSerBuilder';


import { SimVacuumGripperBuilder } from 'dtps/SimVacuumGripperBuilder';


import { SimSortingLineDeSerBuilder } from 'dtps/SimSortingLineDeSerBuilder';


import { SimSortingLineBuilder } from 'dtps/SimSortingLineBuilder';


import { SimConfigDeSerBuilder } from 'dtps/SimConfigDeSerBuilder';


import { SimConfigBuilder } from 'dtps/SimConfigBuilder';


import { SimulationDeSerBuilder } from 'dtps/SimulationDeSerBuilder';


import { SimulationBuilder } from 'dtps/SimulationBuilder';


import { MonitoringHighBayDeSerBuilder } from 'dtps/MonitoringHighBayDeSerBuilder';


import { MonitoringHighBayBuilder } from 'dtps/MonitoringHighBayBuilder';


import { MonitoringMultiProcessingDeSerBuilder } from 'dtps/MonitoringMultiProcessingDeSerBuilder';


import { MonitoringMultiProcessingBuilder } from 'dtps/MonitoringMultiProcessingBuilder';


import { MonitoringConveyorBeltDeSerBuilder } from 'dtps/MonitoringConveyorBeltDeSerBuilder';


import { MonitoringConveyorBeltBuilder } from 'dtps/MonitoringConveyorBeltBuilder';


import { MonitoringVacuumGripperDeSerBuilder } from 'dtps/MonitoringVacuumGripperDeSerBuilder';


import { MonitoringVacuumGripperBuilder } from 'dtps/MonitoringVacuumGripperBuilder';


import { MonitoringSortingLineDeSerBuilder } from 'dtps/MonitoringSortingLineDeSerBuilder';


import { MonitoringSortingLineBuilder } from 'dtps/MonitoringSortingLineBuilder';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { GlobalStatsDeSerBuilder } from 'dtps/GlobalStatsDeSerBuilder';


import { GlobalStatsBuilder } from 'dtps/GlobalStatsBuilder';


import { SchedulingService } from 'dtps/SchedulingService';


import { Schedule } from 'dtps/Schedule';


import { SimulationService } from 'dtps/SimulationService';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimHighBay } from 'dtps/SimHighBay';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { SimConveyorBelt } from 'dtps/SimConveyorBelt';


import { SimVacuumGripper } from 'dtps/SimVacuumGripper';


import { SimSortingLine } from 'dtps/SimSortingLine';


import { SimConfig } from 'dtps/SimConfig';


import { Simulation } from 'dtps/Simulation';


import { MonitoringHighBay } from 'dtps/MonitoringHighBay';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';


import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';


import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';


import { GlobalStats } from 'dtps/GlobalStats';


import { Simulation_SlotsGemList } from 'dtps/gemlists/Simulation_SlotsGemList';


import { SimulationServiceGemList } from 'dtps/gemlists/SimulationServiceGemList';


import { SimulationGemList } from 'dtps/gemlists/SimulationGemList';


import { SimVacuumGripperGemList } from 'dtps/gemlists/SimVacuumGripperGemList';


import { SimSortingLineGemList } from 'dtps/gemlists/SimSortingLineGemList';


import { SimMultiProcessingGemList } from 'dtps/gemlists/SimMultiProcessingGemList';


import { SimMachineResultGemList } from 'dtps/gemlists/SimMachineResultGemList';


import { SimMachineGemList } from 'dtps/gemlists/SimMachineGemList';


import { SimHighBayGemList } from 'dtps/gemlists/SimHighBayGemList';


import { SimConveyorBeltGemList } from 'dtps/gemlists/SimConveyorBeltGemList';


import { SimConfigGemList } from 'dtps/gemlists/SimConfigGemList';


import { SchedulingServiceGemList } from 'dtps/gemlists/SchedulingServiceGemList';


import { ScheduleGemList } from 'dtps/gemlists/ScheduleGemList';


import { MonitoringVacuumGripperGemList } from 'dtps/gemlists/MonitoringVacuumGripperGemList';


import { MonitoringSortingLineGemList } from 'dtps/gemlists/MonitoringSortingLineGemList';


import { MonitoringMultiProcessingGemList } from 'dtps/gemlists/MonitoringMultiProcessingGemList';


import { MonitoringMachineGemList } from 'dtps/gemlists/MonitoringMachineGemList';


import { MonitoringHighBayGemList } from 'dtps/gemlists/MonitoringHighBayGemList';


import { MonitoringConveyorBeltGemList } from 'dtps/gemlists/MonitoringConveyorBeltGemList';


import { GlobalStatsGemList } from 'dtps/gemlists/GlobalStatsGemList';


import { Simulation_get_filtered } from 'dtps/commands/Simulation_get_filtered';


import { Simulation_get } from 'dtps/commands/Simulation_get';


import { Simulation_delete } from 'dtps/commands/Simulation_delete';


import { Simulation_create } from 'dtps/commands/Simulation_create';


import { SimulationService_get_filtered } from 'dtps/commands/SimulationService_get_filtered';


import { SimulationService_get } from 'dtps/commands/SimulationService_get';


import { SimulationService_delete } from 'dtps/commands/SimulationService_delete';


import { SimulationService_create } from 'dtps/commands/SimulationService_create';


import { SimVacuumGripper_get_filtered } from 'dtps/commands/SimVacuumGripper_get_filtered';


import { SimVacuumGripper_get } from 'dtps/commands/SimVacuumGripper_get';


import { SimVacuumGripper_delete } from 'dtps/commands/SimVacuumGripper_delete';


import { SimVacuumGripper_create } from 'dtps/commands/SimVacuumGripper_create';


import { SimSortingLine_get_filtered } from 'dtps/commands/SimSortingLine_get_filtered';


import { SimSortingLine_get } from 'dtps/commands/SimSortingLine_get';


import { SimSortingLine_delete } from 'dtps/commands/SimSortingLine_delete';


import { SimSortingLine_create } from 'dtps/commands/SimSortingLine_create';


import { SimMultiProcessing_get_filtered } from 'dtps/commands/SimMultiProcessing_get_filtered';


import { SimMultiProcessing_get } from 'dtps/commands/SimMultiProcessing_get';


import { SimMultiProcessing_delete } from 'dtps/commands/SimMultiProcessing_delete';


import { SimMultiProcessing_create } from 'dtps/commands/SimMultiProcessing_create';


import { SimMachine_get_filtered } from 'dtps/commands/SimMachine_get_filtered';


import { SimMachine_get } from 'dtps/commands/SimMachine_get';


import { SimMachineResult_get_filtered } from 'dtps/commands/SimMachineResult_get_filtered';


import { SimMachineResult_get } from 'dtps/commands/SimMachineResult_get';


import { SimMachineResult_delete } from 'dtps/commands/SimMachineResult_delete';


import { SimMachineResult_create } from 'dtps/commands/SimMachineResult_create';


import { SimHighBay_get_filtered } from 'dtps/commands/SimHighBay_get_filtered';


import { SimHighBay_get } from 'dtps/commands/SimHighBay_get';


import { SimHighBay_delete } from 'dtps/commands/SimHighBay_delete';


import { SimHighBay_create } from 'dtps/commands/SimHighBay_create';


import { SimConveyorBelt_get_filtered } from 'dtps/commands/SimConveyorBelt_get_filtered';


import { SimConveyorBelt_get } from 'dtps/commands/SimConveyorBelt_get';


import { SimConveyorBelt_delete } from 'dtps/commands/SimConveyorBelt_delete';


import { SimConveyorBelt_create } from 'dtps/commands/SimConveyorBelt_create';


import { SimConfig_get_filtered } from 'dtps/commands/SimConfig_get_filtered';


import { SimConfig_get } from 'dtps/commands/SimConfig_get';


import { SimConfig_delete } from 'dtps/commands/SimConfig_delete';


import { SimConfig_create } from 'dtps/commands/SimConfig_create';


import { SchedulingService_get_filtered } from 'dtps/commands/SchedulingService_get_filtered';


import { SchedulingService_get } from 'dtps/commands/SchedulingService_get';


import { SchedulingService_delete } from 'dtps/commands/SchedulingService_delete';


import { SchedulingService_create } from 'dtps/commands/SchedulingService_create';


import { Schedule_get_filtered } from 'dtps/commands/Schedule_get_filtered';


import { Schedule_get } from 'dtps/commands/Schedule_get';


import { Schedule_delete } from 'dtps/commands/Schedule_delete';


import { Schedule_create } from 'dtps/commands/Schedule_create';


import { MonitoringVacuumGripper_get_filtered } from 'dtps/commands/MonitoringVacuumGripper_get_filtered';


import { MonitoringVacuumGripper_get } from 'dtps/commands/MonitoringVacuumGripper_get';


import { MonitoringVacuumGripper_delete } from 'dtps/commands/MonitoringVacuumGripper_delete';


import { MonitoringVacuumGripper_create } from 'dtps/commands/MonitoringVacuumGripper_create';


import { MonitoringSortingLine_get_filtered } from 'dtps/commands/MonitoringSortingLine_get_filtered';


import { MonitoringSortingLine_get } from 'dtps/commands/MonitoringSortingLine_get';


import { MonitoringSortingLine_delete } from 'dtps/commands/MonitoringSortingLine_delete';


import { MonitoringSortingLine_create } from 'dtps/commands/MonitoringSortingLine_create';


import { MonitoringMultiProcessing_get_filtered } from 'dtps/commands/MonitoringMultiProcessing_get_filtered';


import { MonitoringMultiProcessing_get } from 'dtps/commands/MonitoringMultiProcessing_get';


import { MonitoringMultiProcessing_delete } from 'dtps/commands/MonitoringMultiProcessing_delete';


import { MonitoringMultiProcessing_create } from 'dtps/commands/MonitoringMultiProcessing_create';


import { MonitoringMachine_get_filtered } from 'dtps/commands/MonitoringMachine_get_filtered';


import { MonitoringMachine_get } from 'dtps/commands/MonitoringMachine_get';


import { MonitoringHighBay_get_filtered } from 'dtps/commands/MonitoringHighBay_get_filtered';


import { MonitoringHighBay_get } from 'dtps/commands/MonitoringHighBay_get';


import { MonitoringHighBay_delete } from 'dtps/commands/MonitoringHighBay_delete';


import { MonitoringHighBay_create } from 'dtps/commands/MonitoringHighBay_create';


import { MonitoringConveyorBelt_get_filtered } from 'dtps/commands/MonitoringConveyorBelt_get_filtered';


import { MonitoringConveyorBelt_get } from 'dtps/commands/MonitoringConveyorBelt_get';


import { MonitoringConveyorBelt_delete } from 'dtps/commands/MonitoringConveyorBelt_delete';


import { MonitoringConveyorBelt_create } from 'dtps/commands/MonitoringConveyorBelt_create';


import { LoadAllSimulationWithIDs } from 'dtps/commands/LoadAllSimulationWithIDs';


import { LoadAllSimulationServiceWithIDs } from 'dtps/commands/LoadAllSimulationServiceWithIDs';


import { LoadAllSimVacuumGripperWithIDs } from 'dtps/commands/LoadAllSimVacuumGripperWithIDs';


import { LoadAllSimSortingLineWithIDs } from 'dtps/commands/LoadAllSimSortingLineWithIDs';


import { LoadAllSimMultiProcessingWithIDs } from 'dtps/commands/LoadAllSimMultiProcessingWithIDs';


import { LoadAllSimMachineWithIDs } from 'dtps/commands/LoadAllSimMachineWithIDs';


import { LoadAllSimMachineResultWithIDs } from 'dtps/commands/LoadAllSimMachineResultWithIDs';


import { LoadAllSimHighBayWithIDs } from 'dtps/commands/LoadAllSimHighBayWithIDs';


import { LoadAllSimConveyorBeltWithIDs } from 'dtps/commands/LoadAllSimConveyorBeltWithIDs';


import { LoadAllSimConfigWithIDs } from 'dtps/commands/LoadAllSimConfigWithIDs';


import { LoadAllSchedulingServiceWithIDs } from 'dtps/commands/LoadAllSchedulingServiceWithIDs';


import { LoadAllScheduleWithIDs } from 'dtps/commands/LoadAllScheduleWithIDs';


import { LoadAllMonitoringVacuumGripperWithIDs } from 'dtps/commands/LoadAllMonitoringVacuumGripperWithIDs';


import { LoadAllMonitoringSortingLineWithIDs } from 'dtps/commands/LoadAllMonitoringSortingLineWithIDs';


import { LoadAllMonitoringMultiProcessingWithIDs } from 'dtps/commands/LoadAllMonitoringMultiProcessingWithIDs';


import { LoadAllMonitoringMachineWithIDs } from 'dtps/commands/LoadAllMonitoringMachineWithIDs';


import { LoadAllMonitoringHighBayWithIDs } from 'dtps/commands/LoadAllMonitoringHighBayWithIDs';


import { LoadAllMonitoringConveyorBeltWithIDs } from 'dtps/commands/LoadAllMonitoringConveyorBeltWithIDs';


import { LoadAllGlobalStatsWithIDs } from 'dtps/commands/LoadAllGlobalStatsWithIDs';


import { GlobalStats_get_filtered } from 'dtps/commands/GlobalStats_get_filtered';


import { GlobalStats_get } from 'dtps/commands/GlobalStats_get';


import { GlobalStats_delete } from 'dtps/commands/GlobalStats_delete';


import { GlobalStats_create } from 'dtps/commands/GlobalStats_create';


import { GetFreeGemIdRequest } from 'dtps/commands/GetFreeGemIdRequest';


import { SimulationServiceCommandObserver } from 'dtps/client/SimulationServiceCommandObserver';


import { SimulationCommandObserver } from 'dtps/client/SimulationCommandObserver';


import { SimVacuumGripperCommandObserver } from 'dtps/client/SimVacuumGripperCommandObserver';


import { SimSortingLineCommandObserver } from 'dtps/client/SimSortingLineCommandObserver';


import { SimMultiProcessingCommandObserver } from 'dtps/client/SimMultiProcessingCommandObserver';


import { SimMachineResultCommandObserver } from 'dtps/client/SimMachineResultCommandObserver';


import { SimHighBayCommandObserver } from 'dtps/client/SimHighBayCommandObserver';


import { SimConveyorBeltCommandObserver } from 'dtps/client/SimConveyorBeltCommandObserver';


import { SimConfigCommandObserver } from 'dtps/client/SimConfigCommandObserver';


import { SchedulingServiceCommandObserver } from 'dtps/client/SchedulingServiceCommandObserver';


import { ScheduleCommandObserver } from 'dtps/client/ScheduleCommandObserver';


import { MonitoringVacuumGripperCommandObserver } from 'dtps/client/MonitoringVacuumGripperCommandObserver';


import { MonitoringSortingLineCommandObserver } from 'dtps/client/MonitoringSortingLineCommandObserver';


import { MonitoringMultiProcessingCommandObserver } from 'dtps/client/MonitoringMultiProcessingCommandObserver';


import { MonitoringHighBayCommandObserver } from 'dtps/client/MonitoringHighBayCommandObserver';


import { MonitoringConveyorBeltCommandObserver } from 'dtps/client/MonitoringConveyorBeltCommandObserver';


import { GlobalStatsCommandObserver } from 'dtps/client/GlobalStatsCommandObserver';


import { SimMachine } from 'dtps/SimMachine';

