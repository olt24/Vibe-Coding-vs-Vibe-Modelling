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
import { FtdtManager } from 'ftdt/FtdtManager';
import { StringHelper } from '@umlp/commonj2ts';
import { Mutex } from 'async-mutex';

export class FtdtManagerClientImpl extends FtdtManager {

    mutex = new Mutex();

    knownSortingLineTwins: Map<number, SortingLineTwin>;

    loadedSortingLineTwinList: (GemList<SortingLineTwin> | null);

    theSortingLineTwinCommandObserver: SortingLineTwinCommandObserver;

    knownVacuumGripperTwins: Map<number, VacuumGripperTwin>;

    loadedVacuumGripperTwinList: (GemList<VacuumGripperTwin> | null);

    theVacuumGripperTwinCommandObserver: VacuumGripperTwinCommandObserver;

    knownConveyorBeltTwins: Map<number, ConveyorBeltTwin>;

    loadedConveyorBeltTwinList: (GemList<ConveyorBeltTwin> | null);

    theConveyorBeltTwinCommandObserver: ConveyorBeltTwinCommandObserver;

    knownMultiProcessingTwins: Map<number, MultiProcessingTwin>;

    loadedMultiProcessingTwinList: (GemList<MultiProcessingTwin> | null);

    theMultiProcessingTwinCommandObserver: MultiProcessingTwinCommandObserver;

    knownHighBayTwins: Map<number, HighBayTwin>;

    loadedHighBayTwinList: (GemList<HighBayTwin> | null);

    theHighBayTwinCommandObserver: HighBayTwinCommandObserver;

    knownSortingLineSnapshots: Map<number, SortingLineSnapshot>;

    loadedSortingLineSnapshotList: (GemList<SortingLineSnapshot> | null);

    theSortingLineSnapshotCommandObserver: SortingLineSnapshotCommandObserver;

    knownVacuumGripperSnapshots: Map<number, VacuumGripperSnapshot>;

    loadedVacuumGripperSnapshotList: (GemList<VacuumGripperSnapshot> | null);

    theVacuumGripperSnapshotCommandObserver: VacuumGripperSnapshotCommandObserver;

    knownConveyorBeltSnapshots: Map<number, ConveyorBeltSnapshot>;

    loadedConveyorBeltSnapshotList: (GemList<ConveyorBeltSnapshot> | null);

    theConveyorBeltSnapshotCommandObserver: ConveyorBeltSnapshotCommandObserver;

    knownMultiProcessingSnapshots: Map<number, MultiProcessingSnapshot>;

    loadedMultiProcessingSnapshotList: (GemList<MultiProcessingSnapshot> | null);

    theMultiProcessingSnapshotCommandObserver: MultiProcessingSnapshotCommandObserver;

    knownHighBaySnapshots: Map<number, HighBaySnapshot>;

    loadedHighBaySnapshotList: (GemList<HighBaySnapshot> | null);

    theHighBaySnapshotCommandObserver: HighBaySnapshotCommandObserver;

    knownActivitySamples: Map<number, ActivitySample>;

    loadedActivitySampleList: (GemList<ActivitySample> | null);

    theActivitySampleCommandObserver: ActivitySampleCommandObserver;

    knownSimulationRuns: Map<number, SimulationRun>;

    loadedSimulationRunList: (GemList<SimulationRun> | null);

    theSimulationRunCommandObserver: SimulationRunCommandObserver;

    knownSimulationParameterss: Map<number, SimulationParameters>;

    loadedSimulationParametersList: (GemList<SimulationParameters> | null);

    theSimulationParametersCommandObserver: SimulationParametersCommandObserver;

    knownMachineResults: Map<number, MachineResult>;

    loadedMachineResultList: (GemList<MachineResult> | null);

    theMachineResultCommandObserver: MachineResultCommandObserver;

    knownSimPackages: Map<number, SimPackage>;

    loadedSimPackageList: (GemList<SimPackage> | null);

    theSimPackageCommandObserver: SimPackageCommandObserver;

    knownSimulatedTwins: Map<number, SimulatedTwin>;

    loadedSimulatedTwinList: (GemList<SimulatedTwin> | null);

    theSimulatedTwinCommandObserver: SimulatedTwinCommandObserver;

    knownSimulatedActivitySamples: Map<number, SimulatedActivitySample>;

    loadedSimulatedActivitySampleList: (GemList<SimulatedActivitySample> | null);

    theSimulatedActivitySampleCommandObserver: SimulatedActivitySampleCommandObserver;

    knownOptimizationRequests: Map<number, OptimizationRequest>;

    loadedOptimizationRequestList: (GemList<OptimizationRequest> | null);

    theOptimizationRequestCommandObserver: OptimizationRequestCommandObserver;

    knownSuggestions: Map<number, Suggestion>;

    loadedSuggestionList: (GemList<Suggestion> | null);

    theSuggestionCommandObserver: SuggestionCommandObserver;

    optimizationServiceInstance: (OptimizationService | null);

    theOptimizationServiceCommandObserver: OptimizationServiceCommandObserver;

    simulationServiceInstance: (SimulationService | null);

    theSimulationServiceCommandObserver: SimulationServiceCommandObserver;

    public constructor() {
        super();
        this.knownSortingLineTwins = <any>(new Map());
        this.loadedSortingLineTwinList = null;
        this.theSortingLineTwinCommandObserver = new SortingLineTwinCommandObserver();
        this.knownVacuumGripperTwins = <any>(new Map());
        this.loadedVacuumGripperTwinList = null;
        this.theVacuumGripperTwinCommandObserver = new VacuumGripperTwinCommandObserver();
        this.knownConveyorBeltTwins = <any>(new Map());
        this.loadedConveyorBeltTwinList = null;
        this.theConveyorBeltTwinCommandObserver = new ConveyorBeltTwinCommandObserver();
        this.knownMultiProcessingTwins = <any>(new Map());
        this.loadedMultiProcessingTwinList = null;
        this.theMultiProcessingTwinCommandObserver = new MultiProcessingTwinCommandObserver();
        this.knownHighBayTwins = <any>(new Map());
        this.loadedHighBayTwinList = null;
        this.theHighBayTwinCommandObserver = new HighBayTwinCommandObserver();
        this.knownSortingLineSnapshots = <any>(new Map());
        this.loadedSortingLineSnapshotList = null;
        this.theSortingLineSnapshotCommandObserver = new SortingLineSnapshotCommandObserver();
        this.knownVacuumGripperSnapshots = <any>(new Map());
        this.loadedVacuumGripperSnapshotList = null;
        this.theVacuumGripperSnapshotCommandObserver = new VacuumGripperSnapshotCommandObserver();
        this.knownConveyorBeltSnapshots = <any>(new Map());
        this.loadedConveyorBeltSnapshotList = null;
        this.theConveyorBeltSnapshotCommandObserver = new ConveyorBeltSnapshotCommandObserver();
        this.knownMultiProcessingSnapshots = <any>(new Map());
        this.loadedMultiProcessingSnapshotList = null;
        this.theMultiProcessingSnapshotCommandObserver = new MultiProcessingSnapshotCommandObserver();
        this.knownHighBaySnapshots = <any>(new Map());
        this.loadedHighBaySnapshotList = null;
        this.theHighBaySnapshotCommandObserver = new HighBaySnapshotCommandObserver();
        this.knownActivitySamples = <any>(new Map());
        this.loadedActivitySampleList = null;
        this.theActivitySampleCommandObserver = new ActivitySampleCommandObserver();
        this.knownSimulationRuns = <any>(new Map());
        this.loadedSimulationRunList = null;
        this.theSimulationRunCommandObserver = new SimulationRunCommandObserver();
        this.knownSimulationParameterss = <any>(new Map());
        this.loadedSimulationParametersList = null;
        this.theSimulationParametersCommandObserver = new SimulationParametersCommandObserver();
        this.knownMachineResults = <any>(new Map());
        this.loadedMachineResultList = null;
        this.theMachineResultCommandObserver = new MachineResultCommandObserver();
        this.knownSimPackages = <any>(new Map());
        this.loadedSimPackageList = null;
        this.theSimPackageCommandObserver = new SimPackageCommandObserver();
        this.knownSimulatedTwins = <any>(new Map());
        this.loadedSimulatedTwinList = null;
        this.theSimulatedTwinCommandObserver = new SimulatedTwinCommandObserver();
        this.knownSimulatedActivitySamples = <any>(new Map());
        this.loadedSimulatedActivitySampleList = null;
        this.theSimulatedActivitySampleCommandObserver = new SimulatedActivitySampleCommandObserver();
        this.knownOptimizationRequests = <any>(new Map());
        this.loadedOptimizationRequestList = null;
        this.theOptimizationRequestCommandObserver = new OptimizationRequestCommandObserver();
        this.knownSuggestions = <any>(new Map());
        this.loadedSuggestionList = null;
        this.theSuggestionCommandObserver = new SuggestionCommandObserver();
        this.optimizationServiceInstance = null;
        this.theOptimizationServiceCommandObserver = new OptimizationServiceCommandObserver();
        this.simulationServiceInstance = null;
        this.theSimulationServiceCommandObserver = new SimulationServiceCommandObserver();
    }

    public static init() {
        const impl: FtdtManagerClientImpl = new FtdtManagerClientImpl();
        FtdtManager.setInstance(impl);
    }

    async _doGetFreeGemId(): Promise<number> {
        const res: SimpleResult<number> = (await CommandManager.executeCommand<any>(new GetFreeGemIdRequest())).asSimpleResult();
        return res.get();
    }

    public errorNotificationScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    _TESTING_clearCache() {
        /* clear */this.knownSortingLineTwins.clear();
        /* clear */this.knownVacuumGripperTwins.clear();
        /* clear */this.knownConveyorBeltTwins.clear();
        /* clear */this.knownMultiProcessingTwins.clear();
        /* clear */this.knownHighBayTwins.clear();
        /* clear */this.knownSortingLineSnapshots.clear();
        /* clear */this.knownVacuumGripperSnapshots.clear();
        /* clear */this.knownConveyorBeltSnapshots.clear();
        /* clear */this.knownMultiProcessingSnapshots.clear();
        /* clear */this.knownHighBaySnapshots.clear();
        /* clear */this.knownActivitySamples.clear();
        /* clear */this.knownSimulationRuns.clear();
        /* clear */this.knownSimulationParameterss.clear();
        /* clear */this.knownMachineResults.clear();
        /* clear */this.knownSimPackages.clear();
        /* clear */this.knownSimulatedTwins.clear();
        /* clear */this.knownSimulatedActivitySamples.clear();
        /* clear */this.knownOptimizationRequests.clear();
        /* clear */this.knownSuggestions.clear();
    }

    async _doGetMachineDataSure(gemId: number): Promise<MachineData> {
        const opt: (MachineData | null) = await this._doMachineDataOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load MachineData with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetMachineDataList(): Promise<GemList<MachineData>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MachineData_get_filtered())).asListResult();
        const list: GemListBuilder<MachineData> = new MachineDataGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doGetFilteredMachineDataList(filter: string): Promise<GemList<MachineData>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MachineData_get_filtered(filter))).asListResult();
        const list: GemListBuilder<MachineData> = new MachineDataGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doMachineDataOpt(gemId: number): Promise<(MachineData | null)> {
        if (/* containsKey */this.knownSortingLineTwins.has(gemId)){
            return /* get */this.knownSortingLineTwins.get(gemId);
        }
        if (/* containsKey */this.knownVacuumGripperTwins.has(gemId)){
            return /* get */this.knownVacuumGripperTwins.get(gemId);
        }
        if (/* containsKey */this.knownConveyorBeltTwins.has(gemId)){
            return /* get */this.knownConveyorBeltTwins.get(gemId);
        }
        if (/* containsKey */this.knownMultiProcessingTwins.has(gemId)){
            return /* get */this.knownMultiProcessingTwins.get(gemId);
        }
        if (/* containsKey */this.knownHighBayTwins.has(gemId)){
            return /* get */this.knownHighBayTwins.get(gemId);
        }
        if (/* containsKey */this.knownSortingLineSnapshots.has(gemId)){
            return /* get */this.knownSortingLineSnapshots.get(gemId);
        }
        if (/* containsKey */this.knownVacuumGripperSnapshots.has(gemId)){
            return /* get */this.knownVacuumGripperSnapshots.get(gemId);
        }
        if (/* containsKey */this.knownConveyorBeltSnapshots.has(gemId)){
            return /* get */this.knownConveyorBeltSnapshots.get(gemId);
        }
        if (/* containsKey */this.knownMultiProcessingSnapshots.has(gemId)){
            return /* get */this.knownMultiProcessingSnapshots.get(gemId);
        }
        if (/* containsKey */this.knownHighBaySnapshots.has(gemId)){
            return /* get */this.knownHighBaySnapshots.get(gemId);
        }
        {
            const commandResult: CommandResult<SortingLineTwin> = await CommandManager.executeCommand<any>(new SortingLineTwin_get(gemId));
            if (/* containsKey */this.knownSortingLineTwins.has(gemId)){
                return /* get */this.knownSortingLineTwins.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SortingLineTwin> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const sortingLineTwin: SortingLineTwin = res.get();
                    if (!await (sortingLineTwin).containsObserver$ftdt_SortingLineTwinObserver(this.theSortingLineTwinCommandObserver)){
                        await (sortingLineTwin).addObserver$ftdt_SortingLineTwinObserver(this.theSortingLineTwinCommandObserver);
                    }
                    Log.trace("Adding known sortingLineTwin " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSortingLineTwins.set(sortingLineTwin.getGemId(), sortingLineTwin);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(sortingLineTwin);
                }
            }
        };
        {
            const commandResult: CommandResult<VacuumGripperTwin> = await CommandManager.executeCommand<any>(new VacuumGripperTwin_get(gemId));
            if (/* containsKey */this.knownVacuumGripperTwins.has(gemId)){
                return /* get */this.knownVacuumGripperTwins.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<VacuumGripperTwin> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const vacuumGripperTwin: VacuumGripperTwin = res.get();
                    if (!await (vacuumGripperTwin).containsObserver$ftdt_VacuumGripperTwinObserver(this.theVacuumGripperTwinCommandObserver)){
                        await (vacuumGripperTwin).addObserver$ftdt_VacuumGripperTwinObserver(this.theVacuumGripperTwinCommandObserver);
                    }
                    Log.trace("Adding known vacuumGripperTwin " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownVacuumGripperTwins.set(vacuumGripperTwin.getGemId(), vacuumGripperTwin);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(vacuumGripperTwin);
                }
            }
        };
        {
            const commandResult: CommandResult<ConveyorBeltTwin> = await CommandManager.executeCommand<any>(new ConveyorBeltTwin_get(gemId));
            if (/* containsKey */this.knownConveyorBeltTwins.has(gemId)){
                return /* get */this.knownConveyorBeltTwins.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<ConveyorBeltTwin> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const conveyorBeltTwin: ConveyorBeltTwin = res.get();
                    if (!await (conveyorBeltTwin).containsObserver$ftdt_ConveyorBeltTwinObserver(this.theConveyorBeltTwinCommandObserver)){
                        await (conveyorBeltTwin).addObserver$ftdt_ConveyorBeltTwinObserver(this.theConveyorBeltTwinCommandObserver);
                    }
                    Log.trace("Adding known conveyorBeltTwin " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownConveyorBeltTwins.set(conveyorBeltTwin.getGemId(), conveyorBeltTwin);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(conveyorBeltTwin);
                }
            }
        };
        {
            const commandResult: CommandResult<MultiProcessingTwin> = await CommandManager.executeCommand<any>(new MultiProcessingTwin_get(gemId));
            if (/* containsKey */this.knownMultiProcessingTwins.has(gemId)){
                return /* get */this.knownMultiProcessingTwins.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<MultiProcessingTwin> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const multiProcessingTwin: MultiProcessingTwin = res.get();
                    if (!await (multiProcessingTwin).containsObserver$ftdt_MultiProcessingTwinObserver(this.theMultiProcessingTwinCommandObserver)){
                        await (multiProcessingTwin).addObserver$ftdt_MultiProcessingTwinObserver(this.theMultiProcessingTwinCommandObserver);
                    }
                    Log.trace("Adding known multiProcessingTwin " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownMultiProcessingTwins.set(multiProcessingTwin.getGemId(), multiProcessingTwin);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(multiProcessingTwin);
                }
            }
        };
        {
            const commandResult: CommandResult<HighBayTwin> = await CommandManager.executeCommand<any>(new HighBayTwin_get(gemId));
            if (/* containsKey */this.knownHighBayTwins.has(gemId)){
                return /* get */this.knownHighBayTwins.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<HighBayTwin> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const highBayTwin: HighBayTwin = res.get();
                    if (!await (highBayTwin).containsObserver$ftdt_HighBayTwinObserver(this.theHighBayTwinCommandObserver)){
                        await (highBayTwin).addObserver$ftdt_HighBayTwinObserver(this.theHighBayTwinCommandObserver);
                    }
                    Log.trace("Adding known highBayTwin " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownHighBayTwins.set(highBayTwin.getGemId(), highBayTwin);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(highBayTwin);
                }
            }
        };
        {
            const commandResult: CommandResult<SortingLineSnapshot> = await CommandManager.executeCommand<any>(new SortingLineSnapshot_get(gemId));
            if (/* containsKey */this.knownSortingLineSnapshots.has(gemId)){
                return /* get */this.knownSortingLineSnapshots.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SortingLineSnapshot> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const sortingLineSnapshot: SortingLineSnapshot = res.get();
                    if (!await (sortingLineSnapshot).containsObserver$ftdt_SortingLineSnapshotObserver(this.theSortingLineSnapshotCommandObserver)){
                        await (sortingLineSnapshot).addObserver$ftdt_SortingLineSnapshotObserver(this.theSortingLineSnapshotCommandObserver);
                    }
                    Log.trace("Adding known sortingLineSnapshot " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSortingLineSnapshots.set(sortingLineSnapshot.getGemId(), sortingLineSnapshot);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(sortingLineSnapshot);
                }
            }
        };
        {
            const commandResult: CommandResult<VacuumGripperSnapshot> = await CommandManager.executeCommand<any>(new VacuumGripperSnapshot_get(gemId));
            if (/* containsKey */this.knownVacuumGripperSnapshots.has(gemId)){
                return /* get */this.knownVacuumGripperSnapshots.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<VacuumGripperSnapshot> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const vacuumGripperSnapshot: VacuumGripperSnapshot = res.get();
                    if (!await (vacuumGripperSnapshot).containsObserver$ftdt_VacuumGripperSnapshotObserver(this.theVacuumGripperSnapshotCommandObserver)){
                        await (vacuumGripperSnapshot).addObserver$ftdt_VacuumGripperSnapshotObserver(this.theVacuumGripperSnapshotCommandObserver);
                    }
                    Log.trace("Adding known vacuumGripperSnapshot " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownVacuumGripperSnapshots.set(vacuumGripperSnapshot.getGemId(), vacuumGripperSnapshot);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(vacuumGripperSnapshot);
                }
            }
        };
        {
            const commandResult: CommandResult<ConveyorBeltSnapshot> = await CommandManager.executeCommand<any>(new ConveyorBeltSnapshot_get(gemId));
            if (/* containsKey */this.knownConveyorBeltSnapshots.has(gemId)){
                return /* get */this.knownConveyorBeltSnapshots.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<ConveyorBeltSnapshot> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const conveyorBeltSnapshot: ConveyorBeltSnapshot = res.get();
                    if (!await (conveyorBeltSnapshot).containsObserver$ftdt_ConveyorBeltSnapshotObserver(this.theConveyorBeltSnapshotCommandObserver)){
                        await (conveyorBeltSnapshot).addObserver$ftdt_ConveyorBeltSnapshotObserver(this.theConveyorBeltSnapshotCommandObserver);
                    }
                    Log.trace("Adding known conveyorBeltSnapshot " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownConveyorBeltSnapshots.set(conveyorBeltSnapshot.getGemId(), conveyorBeltSnapshot);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(conveyorBeltSnapshot);
                }
            }
        };
        {
            const commandResult: CommandResult<MultiProcessingSnapshot> = await CommandManager.executeCommand<any>(new MultiProcessingSnapshot_get(gemId));
            if (/* containsKey */this.knownMultiProcessingSnapshots.has(gemId)){
                return /* get */this.knownMultiProcessingSnapshots.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<MultiProcessingSnapshot> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const multiProcessingSnapshot: MultiProcessingSnapshot = res.get();
                    if (!await (multiProcessingSnapshot).containsObserver$ftdt_MultiProcessingSnapshotObserver(this.theMultiProcessingSnapshotCommandObserver)){
                        await (multiProcessingSnapshot).addObserver$ftdt_MultiProcessingSnapshotObserver(this.theMultiProcessingSnapshotCommandObserver);
                    }
                    Log.trace("Adding known multiProcessingSnapshot " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownMultiProcessingSnapshots.set(multiProcessingSnapshot.getGemId(), multiProcessingSnapshot);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(multiProcessingSnapshot);
                }
            }
        };
        {
            const commandResult: CommandResult<HighBaySnapshot> = await CommandManager.executeCommand<any>(new HighBaySnapshot_get(gemId));
            if (/* containsKey */this.knownHighBaySnapshots.has(gemId)){
                return /* get */this.knownHighBaySnapshots.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<HighBaySnapshot> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const highBaySnapshot: HighBaySnapshot = res.get();
                    if (!await (highBaySnapshot).containsObserver$ftdt_HighBaySnapshotObserver(this.theHighBaySnapshotCommandObserver)){
                        await (highBaySnapshot).addObserver$ftdt_HighBaySnapshotObserver(this.theHighBaySnapshotCommandObserver);
                    }
                    Log.trace("Adding known highBaySnapshot " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownHighBaySnapshots.set(highBaySnapshot.getGemId(), highBaySnapshot);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(highBaySnapshot);
                }
            }
        };
        Log.warn("0x12002: Could not load MachineData with gemId " + gemId);
        return null;
    }

    _isLoadedMachineData(gemId: number): boolean {
        return /* containsKey */this.knownSortingLineTwins.has(gemId) || /* containsKey */this.knownVacuumGripperTwins.has(gemId) || /* containsKey */this.knownConveyorBeltTwins.has(gemId) || /* containsKey */this.knownMultiProcessingTwins.has(gemId) || /* containsKey */this.knownHighBayTwins.has(gemId) || /* containsKey */this.knownSortingLineSnapshots.has(gemId) || /* containsKey */this.knownVacuumGripperSnapshots.has(gemId) || /* containsKey */this.knownConveyorBeltSnapshots.has(gemId) || /* containsKey */this.knownMultiProcessingSnapshots.has(gemId) || /* containsKey */this.knownHighBaySnapshots.has(gemId);
    }

    public async _doLoadAllMachineDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MachineData>> {
        const idSet: Array<number> = <any>([]);
        for await(let id of (await gemIDs)) {
                        {
                /* add */((s, e) => { if(s.indexOf(e)==-1) { s.push(e); return true; } else { return false; } })(idSet, id);
            }
        }
        const result: IUMLPList<MachineData> = <any>(new UMLPArrayList());
        for await(let item of (await await this._doGetMachineDataList())) {
                        {
                if (/* contains */((idSet).indexOf(<any>(item.getGemId())) >= 0)){
                    await result.add(item);
                }
            }
        }
        return result;
    }

    async _doGetSortingLineDataSure(gemId: number): Promise<SortingLineData> {
        const opt: (SortingLineData | null) = await this._doSortingLineDataOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SortingLineData with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSortingLineDataList(): Promise<GemList<SortingLineData>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SortingLineData_get_filtered())).asListResult();
        const list: GemListBuilder<SortingLineData> = new SortingLineDataGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doGetFilteredSortingLineDataList(filter: string): Promise<GemList<SortingLineData>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SortingLineData_get_filtered(filter))).asListResult();
        const list: GemListBuilder<SortingLineData> = new SortingLineDataGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doSortingLineDataOpt(gemId: number): Promise<(SortingLineData | null)> {
        if (/* containsKey */this.knownSortingLineTwins.has(gemId)){
            return /* get */this.knownSortingLineTwins.get(gemId);
        }
        if (/* containsKey */this.knownSortingLineSnapshots.has(gemId)){
            return /* get */this.knownSortingLineSnapshots.get(gemId);
        }
        {
            const commandResult: CommandResult<SortingLineTwin> = await CommandManager.executeCommand<any>(new SortingLineTwin_get(gemId));
            if (/* containsKey */this.knownSortingLineTwins.has(gemId)){
                return /* get */this.knownSortingLineTwins.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SortingLineTwin> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const sortingLineTwin: SortingLineTwin = res.get();
                    if (!await (sortingLineTwin).containsObserver$ftdt_SortingLineTwinObserver(this.theSortingLineTwinCommandObserver)){
                        await (sortingLineTwin).addObserver$ftdt_SortingLineTwinObserver(this.theSortingLineTwinCommandObserver);
                    }
                    Log.trace("Adding known sortingLineTwin " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSortingLineTwins.set(sortingLineTwin.getGemId(), sortingLineTwin);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(sortingLineTwin);
                }
            }
        };
        {
            const commandResult: CommandResult<SortingLineSnapshot> = await CommandManager.executeCommand<any>(new SortingLineSnapshot_get(gemId));
            if (/* containsKey */this.knownSortingLineSnapshots.has(gemId)){
                return /* get */this.knownSortingLineSnapshots.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SortingLineSnapshot> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const sortingLineSnapshot: SortingLineSnapshot = res.get();
                    if (!await (sortingLineSnapshot).containsObserver$ftdt_SortingLineSnapshotObserver(this.theSortingLineSnapshotCommandObserver)){
                        await (sortingLineSnapshot).addObserver$ftdt_SortingLineSnapshotObserver(this.theSortingLineSnapshotCommandObserver);
                    }
                    Log.trace("Adding known sortingLineSnapshot " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSortingLineSnapshots.set(sortingLineSnapshot.getGemId(), sortingLineSnapshot);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(sortingLineSnapshot);
                }
            }
        };
        Log.warn("0x12002: Could not load SortingLineData with gemId " + gemId);
        return null;
    }

    _isLoadedSortingLineData(gemId: number): boolean {
        return /* containsKey */this.knownSortingLineTwins.has(gemId) || /* containsKey */this.knownSortingLineSnapshots.has(gemId);
    }

    public async _doLoadAllSortingLineDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SortingLineData>> {
        const idSet: Array<number> = <any>([]);
        for await(let id of (await gemIDs)) {
                        {
                /* add */((s, e) => { if(s.indexOf(e)==-1) { s.push(e); return true; } else { return false; } })(idSet, id);
            }
        }
        const result: IUMLPList<SortingLineData> = <any>(new UMLPArrayList());
        for await(let item of (await await this._doGetSortingLineDataList())) {
                        {
                if (/* contains */((idSet).indexOf(<any>(item.getGemId())) >= 0)){
                    await result.add(item);
                }
            }
        }
        return result;
    }

    async _doGetVacuumGripperDataSure(gemId: number): Promise<VacuumGripperData> {
        const opt: (VacuumGripperData | null) = await this._doVacuumGripperDataOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load VacuumGripperData with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetVacuumGripperDataList(): Promise<GemList<VacuumGripperData>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new VacuumGripperData_get_filtered())).asListResult();
        const list: GemListBuilder<VacuumGripperData> = new VacuumGripperDataGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doGetFilteredVacuumGripperDataList(filter: string): Promise<GemList<VacuumGripperData>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new VacuumGripperData_get_filtered(filter))).asListResult();
        const list: GemListBuilder<VacuumGripperData> = new VacuumGripperDataGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doVacuumGripperDataOpt(gemId: number): Promise<(VacuumGripperData | null)> {
        if (/* containsKey */this.knownVacuumGripperTwins.has(gemId)){
            return /* get */this.knownVacuumGripperTwins.get(gemId);
        }
        if (/* containsKey */this.knownVacuumGripperSnapshots.has(gemId)){
            return /* get */this.knownVacuumGripperSnapshots.get(gemId);
        }
        {
            const commandResult: CommandResult<VacuumGripperTwin> = await CommandManager.executeCommand<any>(new VacuumGripperTwin_get(gemId));
            if (/* containsKey */this.knownVacuumGripperTwins.has(gemId)){
                return /* get */this.knownVacuumGripperTwins.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<VacuumGripperTwin> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const vacuumGripperTwin: VacuumGripperTwin = res.get();
                    if (!await (vacuumGripperTwin).containsObserver$ftdt_VacuumGripperTwinObserver(this.theVacuumGripperTwinCommandObserver)){
                        await (vacuumGripperTwin).addObserver$ftdt_VacuumGripperTwinObserver(this.theVacuumGripperTwinCommandObserver);
                    }
                    Log.trace("Adding known vacuumGripperTwin " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownVacuumGripperTwins.set(vacuumGripperTwin.getGemId(), vacuumGripperTwin);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(vacuumGripperTwin);
                }
            }
        };
        {
            const commandResult: CommandResult<VacuumGripperSnapshot> = await CommandManager.executeCommand<any>(new VacuumGripperSnapshot_get(gemId));
            if (/* containsKey */this.knownVacuumGripperSnapshots.has(gemId)){
                return /* get */this.knownVacuumGripperSnapshots.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<VacuumGripperSnapshot> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const vacuumGripperSnapshot: VacuumGripperSnapshot = res.get();
                    if (!await (vacuumGripperSnapshot).containsObserver$ftdt_VacuumGripperSnapshotObserver(this.theVacuumGripperSnapshotCommandObserver)){
                        await (vacuumGripperSnapshot).addObserver$ftdt_VacuumGripperSnapshotObserver(this.theVacuumGripperSnapshotCommandObserver);
                    }
                    Log.trace("Adding known vacuumGripperSnapshot " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownVacuumGripperSnapshots.set(vacuumGripperSnapshot.getGemId(), vacuumGripperSnapshot);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(vacuumGripperSnapshot);
                }
            }
        };
        Log.warn("0x12002: Could not load VacuumGripperData with gemId " + gemId);
        return null;
    }

    _isLoadedVacuumGripperData(gemId: number): boolean {
        return /* containsKey */this.knownVacuumGripperTwins.has(gemId) || /* containsKey */this.knownVacuumGripperSnapshots.has(gemId);
    }

    public async _doLoadAllVacuumGripperDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<VacuumGripperData>> {
        const idSet: Array<number> = <any>([]);
        for await(let id of (await gemIDs)) {
                        {
                /* add */((s, e) => { if(s.indexOf(e)==-1) { s.push(e); return true; } else { return false; } })(idSet, id);
            }
        }
        const result: IUMLPList<VacuumGripperData> = <any>(new UMLPArrayList());
        for await(let item of (await await this._doGetVacuumGripperDataList())) {
                        {
                if (/* contains */((idSet).indexOf(<any>(item.getGemId())) >= 0)){
                    await result.add(item);
                }
            }
        }
        return result;
    }

    async _doGetConveyorBeltDataSure(gemId: number): Promise<ConveyorBeltData> {
        const opt: (ConveyorBeltData | null) = await this._doConveyorBeltDataOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load ConveyorBeltData with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetConveyorBeltDataList(): Promise<GemList<ConveyorBeltData>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new ConveyorBeltData_get_filtered())).asListResult();
        const list: GemListBuilder<ConveyorBeltData> = new ConveyorBeltDataGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doGetFilteredConveyorBeltDataList(filter: string): Promise<GemList<ConveyorBeltData>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new ConveyorBeltData_get_filtered(filter))).asListResult();
        const list: GemListBuilder<ConveyorBeltData> = new ConveyorBeltDataGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doConveyorBeltDataOpt(gemId: number): Promise<(ConveyorBeltData | null)> {
        if (/* containsKey */this.knownConveyorBeltTwins.has(gemId)){
            return /* get */this.knownConveyorBeltTwins.get(gemId);
        }
        if (/* containsKey */this.knownConveyorBeltSnapshots.has(gemId)){
            return /* get */this.knownConveyorBeltSnapshots.get(gemId);
        }
        {
            const commandResult: CommandResult<ConveyorBeltTwin> = await CommandManager.executeCommand<any>(new ConveyorBeltTwin_get(gemId));
            if (/* containsKey */this.knownConveyorBeltTwins.has(gemId)){
                return /* get */this.knownConveyorBeltTwins.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<ConveyorBeltTwin> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const conveyorBeltTwin: ConveyorBeltTwin = res.get();
                    if (!await (conveyorBeltTwin).containsObserver$ftdt_ConveyorBeltTwinObserver(this.theConveyorBeltTwinCommandObserver)){
                        await (conveyorBeltTwin).addObserver$ftdt_ConveyorBeltTwinObserver(this.theConveyorBeltTwinCommandObserver);
                    }
                    Log.trace("Adding known conveyorBeltTwin " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownConveyorBeltTwins.set(conveyorBeltTwin.getGemId(), conveyorBeltTwin);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(conveyorBeltTwin);
                }
            }
        };
        {
            const commandResult: CommandResult<ConveyorBeltSnapshot> = await CommandManager.executeCommand<any>(new ConveyorBeltSnapshot_get(gemId));
            if (/* containsKey */this.knownConveyorBeltSnapshots.has(gemId)){
                return /* get */this.knownConveyorBeltSnapshots.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<ConveyorBeltSnapshot> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const conveyorBeltSnapshot: ConveyorBeltSnapshot = res.get();
                    if (!await (conveyorBeltSnapshot).containsObserver$ftdt_ConveyorBeltSnapshotObserver(this.theConveyorBeltSnapshotCommandObserver)){
                        await (conveyorBeltSnapshot).addObserver$ftdt_ConveyorBeltSnapshotObserver(this.theConveyorBeltSnapshotCommandObserver);
                    }
                    Log.trace("Adding known conveyorBeltSnapshot " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownConveyorBeltSnapshots.set(conveyorBeltSnapshot.getGemId(), conveyorBeltSnapshot);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(conveyorBeltSnapshot);
                }
            }
        };
        Log.warn("0x12002: Could not load ConveyorBeltData with gemId " + gemId);
        return null;
    }

    _isLoadedConveyorBeltData(gemId: number): boolean {
        return /* containsKey */this.knownConveyorBeltTwins.has(gemId) || /* containsKey */this.knownConveyorBeltSnapshots.has(gemId);
    }

    public async _doLoadAllConveyorBeltDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<ConveyorBeltData>> {
        const idSet: Array<number> = <any>([]);
        for await(let id of (await gemIDs)) {
                        {
                /* add */((s, e) => { if(s.indexOf(e)==-1) { s.push(e); return true; } else { return false; } })(idSet, id);
            }
        }
        const result: IUMLPList<ConveyorBeltData> = <any>(new UMLPArrayList());
        for await(let item of (await await this._doGetConveyorBeltDataList())) {
                        {
                if (/* contains */((idSet).indexOf(<any>(item.getGemId())) >= 0)){
                    await result.add(item);
                }
            }
        }
        return result;
    }

    async _doGetMultiProcessingDataSure(gemId: number): Promise<MultiProcessingData> {
        const opt: (MultiProcessingData | null) = await this._doMultiProcessingDataOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load MultiProcessingData with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetMultiProcessingDataList(): Promise<GemList<MultiProcessingData>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MultiProcessingData_get_filtered())).asListResult();
        const list: GemListBuilder<MultiProcessingData> = new MultiProcessingDataGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doGetFilteredMultiProcessingDataList(filter: string): Promise<GemList<MultiProcessingData>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MultiProcessingData_get_filtered(filter))).asListResult();
        const list: GemListBuilder<MultiProcessingData> = new MultiProcessingDataGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doMultiProcessingDataOpt(gemId: number): Promise<(MultiProcessingData | null)> {
        if (/* containsKey */this.knownMultiProcessingTwins.has(gemId)){
            return /* get */this.knownMultiProcessingTwins.get(gemId);
        }
        if (/* containsKey */this.knownMultiProcessingSnapshots.has(gemId)){
            return /* get */this.knownMultiProcessingSnapshots.get(gemId);
        }
        {
            const commandResult: CommandResult<MultiProcessingTwin> = await CommandManager.executeCommand<any>(new MultiProcessingTwin_get(gemId));
            if (/* containsKey */this.knownMultiProcessingTwins.has(gemId)){
                return /* get */this.knownMultiProcessingTwins.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<MultiProcessingTwin> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const multiProcessingTwin: MultiProcessingTwin = res.get();
                    if (!await (multiProcessingTwin).containsObserver$ftdt_MultiProcessingTwinObserver(this.theMultiProcessingTwinCommandObserver)){
                        await (multiProcessingTwin).addObserver$ftdt_MultiProcessingTwinObserver(this.theMultiProcessingTwinCommandObserver);
                    }
                    Log.trace("Adding known multiProcessingTwin " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownMultiProcessingTwins.set(multiProcessingTwin.getGemId(), multiProcessingTwin);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(multiProcessingTwin);
                }
            }
        };
        {
            const commandResult: CommandResult<MultiProcessingSnapshot> = await CommandManager.executeCommand<any>(new MultiProcessingSnapshot_get(gemId));
            if (/* containsKey */this.knownMultiProcessingSnapshots.has(gemId)){
                return /* get */this.knownMultiProcessingSnapshots.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<MultiProcessingSnapshot> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const multiProcessingSnapshot: MultiProcessingSnapshot = res.get();
                    if (!await (multiProcessingSnapshot).containsObserver$ftdt_MultiProcessingSnapshotObserver(this.theMultiProcessingSnapshotCommandObserver)){
                        await (multiProcessingSnapshot).addObserver$ftdt_MultiProcessingSnapshotObserver(this.theMultiProcessingSnapshotCommandObserver);
                    }
                    Log.trace("Adding known multiProcessingSnapshot " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownMultiProcessingSnapshots.set(multiProcessingSnapshot.getGemId(), multiProcessingSnapshot);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(multiProcessingSnapshot);
                }
            }
        };
        Log.warn("0x12002: Could not load MultiProcessingData with gemId " + gemId);
        return null;
    }

    _isLoadedMultiProcessingData(gemId: number): boolean {
        return /* containsKey */this.knownMultiProcessingTwins.has(gemId) || /* containsKey */this.knownMultiProcessingSnapshots.has(gemId);
    }

    public async _doLoadAllMultiProcessingDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MultiProcessingData>> {
        const idSet: Array<number> = <any>([]);
        for await(let id of (await gemIDs)) {
                        {
                /* add */((s, e) => { if(s.indexOf(e)==-1) { s.push(e); return true; } else { return false; } })(idSet, id);
            }
        }
        const result: IUMLPList<MultiProcessingData> = <any>(new UMLPArrayList());
        for await(let item of (await await this._doGetMultiProcessingDataList())) {
                        {
                if (/* contains */((idSet).indexOf(<any>(item.getGemId())) >= 0)){
                    await result.add(item);
                }
            }
        }
        return result;
    }

    async _doGetHighBayDataSure(gemId: number): Promise<HighBayData> {
        const opt: (HighBayData | null) = await this._doHighBayDataOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load HighBayData with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetHighBayDataList(): Promise<GemList<HighBayData>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new HighBayData_get_filtered())).asListResult();
        const list: GemListBuilder<HighBayData> = new HighBayDataGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doGetFilteredHighBayDataList(filter: string): Promise<GemList<HighBayData>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new HighBayData_get_filtered(filter))).asListResult();
        const list: GemListBuilder<HighBayData> = new HighBayDataGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doHighBayDataOpt(gemId: number): Promise<(HighBayData | null)> {
        if (/* containsKey */this.knownHighBayTwins.has(gemId)){
            return /* get */this.knownHighBayTwins.get(gemId);
        }
        if (/* containsKey */this.knownHighBaySnapshots.has(gemId)){
            return /* get */this.knownHighBaySnapshots.get(gemId);
        }
        {
            const commandResult: CommandResult<HighBayTwin> = await CommandManager.executeCommand<any>(new HighBayTwin_get(gemId));
            if (/* containsKey */this.knownHighBayTwins.has(gemId)){
                return /* get */this.knownHighBayTwins.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<HighBayTwin> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const highBayTwin: HighBayTwin = res.get();
                    if (!await (highBayTwin).containsObserver$ftdt_HighBayTwinObserver(this.theHighBayTwinCommandObserver)){
                        await (highBayTwin).addObserver$ftdt_HighBayTwinObserver(this.theHighBayTwinCommandObserver);
                    }
                    Log.trace("Adding known highBayTwin " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownHighBayTwins.set(highBayTwin.getGemId(), highBayTwin);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(highBayTwin);
                }
            }
        };
        {
            const commandResult: CommandResult<HighBaySnapshot> = await CommandManager.executeCommand<any>(new HighBaySnapshot_get(gemId));
            if (/* containsKey */this.knownHighBaySnapshots.has(gemId)){
                return /* get */this.knownHighBaySnapshots.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<HighBaySnapshot> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const highBaySnapshot: HighBaySnapshot = res.get();
                    if (!await (highBaySnapshot).containsObserver$ftdt_HighBaySnapshotObserver(this.theHighBaySnapshotCommandObserver)){
                        await (highBaySnapshot).addObserver$ftdt_HighBaySnapshotObserver(this.theHighBaySnapshotCommandObserver);
                    }
                    Log.trace("Adding known highBaySnapshot " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownHighBaySnapshots.set(highBaySnapshot.getGemId(), highBaySnapshot);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(highBaySnapshot);
                }
            }
        };
        Log.warn("0x12002: Could not load HighBayData with gemId " + gemId);
        return null;
    }

    _isLoadedHighBayData(gemId: number): boolean {
        return /* containsKey */this.knownHighBayTwins.has(gemId) || /* containsKey */this.knownHighBaySnapshots.has(gemId);
    }

    public async _doLoadAllHighBayDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<HighBayData>> {
        const idSet: Array<number> = <any>([]);
        for await(let id of (await gemIDs)) {
                        {
                /* add */((s, e) => { if(s.indexOf(e)==-1) { s.push(e); return true; } else { return false; } })(idSet, id);
            }
        }
        const result: IUMLPList<HighBayData> = <any>(new UMLPArrayList());
        for await(let item of (await await this._doGetHighBayDataList())) {
                        {
                if (/* contains */((idSet).indexOf(<any>(item.getGemId())) >= 0)){
                    await result.add(item);
                }
            }
        }
        return result;
    }

    async _doGetSortingLineTwinSure(gemId: number): Promise<SortingLineTwin> {
        const opt: (SortingLineTwin | null) = await this._doSortingLineTwinOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SortingLineTwin with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSortingLineTwinList(): Promise<GemList<SortingLineTwin>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSortingLineTwinList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SortingLineTwin_get_filtered())).asListResult();
            const list: GemListBuilder<SortingLineTwin> = new SortingLineTwinGemList(res.get());
            this.loadedSortingLineTwinList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSortingLineTwinList);

});
    }

    async _doGetFilteredSortingLineTwinList(filter: string): Promise<GemList<SortingLineTwin>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSortingLineTwinList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SortingLineTwin_get_filtered(filter))).asListResult();
            const list: GemListBuilder<SortingLineTwin> = new SortingLineTwinGemList(res.get());
            this.loadedSortingLineTwinList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSortingLineTwinList);

});
    }

    async _doSortingLineTwinOpt(gemId: number): Promise<(SortingLineTwin | null)> {
        if (/* containsKey */this.knownSortingLineTwins.has(gemId)){
            return /* get */this.knownSortingLineTwins.get(gemId);
        }
        {
            const commandResult: CommandResult<SortingLineTwin> = await CommandManager.executeCommand<any>(new SortingLineTwin_get(gemId));
            if (/* containsKey */this.knownSortingLineTwins.has(gemId)){
                return /* get */this.knownSortingLineTwins.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SortingLineTwin> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const sortingLineTwin: SortingLineTwin = res.get();
                    if (!await (sortingLineTwin).containsObserver$ftdt_SortingLineTwinObserver(this.theSortingLineTwinCommandObserver)){
                        await (sortingLineTwin).addObserver$ftdt_SortingLineTwinObserver(this.theSortingLineTwinCommandObserver);
                    }
                    Log.trace("Adding known sortingLineTwin " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSortingLineTwins.set(sortingLineTwin.getGemId(), sortingLineTwin);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(sortingLineTwin);
                }
            }
        };
        Log.warn("0x12002: Could not load SortingLineTwin with gemId " + gemId);
        return null;
    }

    _isLoadedSortingLineTwin(gemId: number): boolean {
        return /* containsKey */this.knownSortingLineTwins.has(gemId);
    }

    public async _doLoadAllSortingLineTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SortingLineTwin>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownSortingLineTwins.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<SortingLineTwin> = await CommandManager.executeCommand<any>(new LoadAllSortingLineTwinWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<SortingLineTwin> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$ftdt_SortingLineTwinObserver(this.theSortingLineTwinCommandObserver)){
                            await item.addObserver$ftdt_SortingLineTwinObserver(this.theSortingLineTwinCommandObserver);
                        }
                        Log.trace("Adding known SortingLineTwin " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownSortingLineTwins.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load SortingLineTwin batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<SortingLineTwin> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownSortingLineTwins.has(gemID)){
                    await result.add(/* get */this.knownSortingLineTwins.get(gemID));
                }
            }
        }
        return result;
    }

    _doSortingLineTwinBuilderFromId(gemId: number): SortingLineTwinBuilder {
        return new SortingLineTwinBuilder(gemId);
    }

    _doSortingLineTwinDeSerBuilder(): SortingLineTwinDeSerBuilder {
        return null;
    }

    async _doAddWithScopeSortingLineTwin(o: SortingLineTwin, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new SortingLineTwin_create(o))).asStatusResult();
        }
        Log.trace("Adding known sortingLineTwin " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownSortingLineTwins.set(o.getGemId(), o);
        if ((this.loadedSortingLineTwinList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSortingLineTwinList).add(o);
        }
        if (!await o.containsObserver$ftdt_SortingLineTwinObserver(this.theSortingLineTwinCommandObserver)){
            await o.addObserver$ftdt_SortingLineTwinObserver(this.theSortingLineTwinCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifySortingLineTwinAdded(o, scope));
    }

    public async _doDeleteSortingLineTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new SortingLineTwin_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownSortingLineTwins.delete(gemId);
        if ((this.loadedSortingLineTwinList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSortingLineTwinList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifySortingLineTwinDeleted(gemId));
        return true;
    }

    public async _doDeleteSortingLineTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSortingLineTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSortingLineTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetVacuumGripperTwinSure(gemId: number): Promise<VacuumGripperTwin> {
        const opt: (VacuumGripperTwin | null) = await this._doVacuumGripperTwinOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load VacuumGripperTwin with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetVacuumGripperTwinList(): Promise<GemList<VacuumGripperTwin>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedVacuumGripperTwinList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new VacuumGripperTwin_get_filtered())).asListResult();
            const list: GemListBuilder<VacuumGripperTwin> = new VacuumGripperTwinGemList(res.get());
            this.loadedVacuumGripperTwinList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedVacuumGripperTwinList);

});
    }

    async _doGetFilteredVacuumGripperTwinList(filter: string): Promise<GemList<VacuumGripperTwin>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedVacuumGripperTwinList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new VacuumGripperTwin_get_filtered(filter))).asListResult();
            const list: GemListBuilder<VacuumGripperTwin> = new VacuumGripperTwinGemList(res.get());
            this.loadedVacuumGripperTwinList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedVacuumGripperTwinList);

});
    }

    async _doVacuumGripperTwinOpt(gemId: number): Promise<(VacuumGripperTwin | null)> {
        if (/* containsKey */this.knownVacuumGripperTwins.has(gemId)){
            return /* get */this.knownVacuumGripperTwins.get(gemId);
        }
        {
            const commandResult: CommandResult<VacuumGripperTwin> = await CommandManager.executeCommand<any>(new VacuumGripperTwin_get(gemId));
            if (/* containsKey */this.knownVacuumGripperTwins.has(gemId)){
                return /* get */this.knownVacuumGripperTwins.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<VacuumGripperTwin> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const vacuumGripperTwin: VacuumGripperTwin = res.get();
                    if (!await (vacuumGripperTwin).containsObserver$ftdt_VacuumGripperTwinObserver(this.theVacuumGripperTwinCommandObserver)){
                        await (vacuumGripperTwin).addObserver$ftdt_VacuumGripperTwinObserver(this.theVacuumGripperTwinCommandObserver);
                    }
                    Log.trace("Adding known vacuumGripperTwin " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownVacuumGripperTwins.set(vacuumGripperTwin.getGemId(), vacuumGripperTwin);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(vacuumGripperTwin);
                }
            }
        };
        Log.warn("0x12002: Could not load VacuumGripperTwin with gemId " + gemId);
        return null;
    }

    _isLoadedVacuumGripperTwin(gemId: number): boolean {
        return /* containsKey */this.knownVacuumGripperTwins.has(gemId);
    }

    public async _doLoadAllVacuumGripperTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<VacuumGripperTwin>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownVacuumGripperTwins.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<VacuumGripperTwin> = await CommandManager.executeCommand<any>(new LoadAllVacuumGripperTwinWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<VacuumGripperTwin> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$ftdt_VacuumGripperTwinObserver(this.theVacuumGripperTwinCommandObserver)){
                            await item.addObserver$ftdt_VacuumGripperTwinObserver(this.theVacuumGripperTwinCommandObserver);
                        }
                        Log.trace("Adding known VacuumGripperTwin " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownVacuumGripperTwins.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load VacuumGripperTwin batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<VacuumGripperTwin> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownVacuumGripperTwins.has(gemID)){
                    await result.add(/* get */this.knownVacuumGripperTwins.get(gemID));
                }
            }
        }
        return result;
    }

    _doVacuumGripperTwinBuilderFromId(gemId: number): VacuumGripperTwinBuilder {
        return new VacuumGripperTwinBuilder(gemId);
    }

    _doVacuumGripperTwinDeSerBuilder(): VacuumGripperTwinDeSerBuilder {
        return null;
    }

    async _doAddWithScopeVacuumGripperTwin(o: VacuumGripperTwin, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new VacuumGripperTwin_create(o))).asStatusResult();
        }
        Log.trace("Adding known vacuumGripperTwin " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownVacuumGripperTwins.set(o.getGemId(), o);
        if ((this.loadedVacuumGripperTwinList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedVacuumGripperTwinList).add(o);
        }
        if (!await o.containsObserver$ftdt_VacuumGripperTwinObserver(this.theVacuumGripperTwinCommandObserver)){
            await o.addObserver$ftdt_VacuumGripperTwinObserver(this.theVacuumGripperTwinCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifyVacuumGripperTwinAdded(o, scope));
    }

    public async _doDeleteVacuumGripperTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new VacuumGripperTwin_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownVacuumGripperTwins.delete(gemId);
        if ((this.loadedVacuumGripperTwinList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedVacuumGripperTwinList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifyVacuumGripperTwinDeleted(gemId));
        return true;
    }

    public async _doDeleteVacuumGripperTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteVacuumGripperTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteVacuumGripperTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetConveyorBeltTwinSure(gemId: number): Promise<ConveyorBeltTwin> {
        const opt: (ConveyorBeltTwin | null) = await this._doConveyorBeltTwinOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load ConveyorBeltTwin with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetConveyorBeltTwinList(): Promise<GemList<ConveyorBeltTwin>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedConveyorBeltTwinList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new ConveyorBeltTwin_get_filtered())).asListResult();
            const list: GemListBuilder<ConveyorBeltTwin> = new ConveyorBeltTwinGemList(res.get());
            this.loadedConveyorBeltTwinList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedConveyorBeltTwinList);

});
    }

    async _doGetFilteredConveyorBeltTwinList(filter: string): Promise<GemList<ConveyorBeltTwin>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedConveyorBeltTwinList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new ConveyorBeltTwin_get_filtered(filter))).asListResult();
            const list: GemListBuilder<ConveyorBeltTwin> = new ConveyorBeltTwinGemList(res.get());
            this.loadedConveyorBeltTwinList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedConveyorBeltTwinList);

});
    }

    async _doConveyorBeltTwinOpt(gemId: number): Promise<(ConveyorBeltTwin | null)> {
        if (/* containsKey */this.knownConveyorBeltTwins.has(gemId)){
            return /* get */this.knownConveyorBeltTwins.get(gemId);
        }
        {
            const commandResult: CommandResult<ConveyorBeltTwin> = await CommandManager.executeCommand<any>(new ConveyorBeltTwin_get(gemId));
            if (/* containsKey */this.knownConveyorBeltTwins.has(gemId)){
                return /* get */this.knownConveyorBeltTwins.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<ConveyorBeltTwin> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const conveyorBeltTwin: ConveyorBeltTwin = res.get();
                    if (!await (conveyorBeltTwin).containsObserver$ftdt_ConveyorBeltTwinObserver(this.theConveyorBeltTwinCommandObserver)){
                        await (conveyorBeltTwin).addObserver$ftdt_ConveyorBeltTwinObserver(this.theConveyorBeltTwinCommandObserver);
                    }
                    Log.trace("Adding known conveyorBeltTwin " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownConveyorBeltTwins.set(conveyorBeltTwin.getGemId(), conveyorBeltTwin);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(conveyorBeltTwin);
                }
            }
        };
        Log.warn("0x12002: Could not load ConveyorBeltTwin with gemId " + gemId);
        return null;
    }

    _isLoadedConveyorBeltTwin(gemId: number): boolean {
        return /* containsKey */this.knownConveyorBeltTwins.has(gemId);
    }

    public async _doLoadAllConveyorBeltTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<ConveyorBeltTwin>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownConveyorBeltTwins.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<ConveyorBeltTwin> = await CommandManager.executeCommand<any>(new LoadAllConveyorBeltTwinWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<ConveyorBeltTwin> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$ftdt_ConveyorBeltTwinObserver(this.theConveyorBeltTwinCommandObserver)){
                            await item.addObserver$ftdt_ConveyorBeltTwinObserver(this.theConveyorBeltTwinCommandObserver);
                        }
                        Log.trace("Adding known ConveyorBeltTwin " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownConveyorBeltTwins.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load ConveyorBeltTwin batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<ConveyorBeltTwin> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownConveyorBeltTwins.has(gemID)){
                    await result.add(/* get */this.knownConveyorBeltTwins.get(gemID));
                }
            }
        }
        return result;
    }

    _doConveyorBeltTwinBuilderFromId(gemId: number): ConveyorBeltTwinBuilder {
        return new ConveyorBeltTwinBuilder(gemId);
    }

    _doConveyorBeltTwinDeSerBuilder(): ConveyorBeltTwinDeSerBuilder {
        return null;
    }

    async _doAddWithScopeConveyorBeltTwin(o: ConveyorBeltTwin, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new ConveyorBeltTwin_create(o))).asStatusResult();
        }
        Log.trace("Adding known conveyorBeltTwin " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownConveyorBeltTwins.set(o.getGemId(), o);
        if ((this.loadedConveyorBeltTwinList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedConveyorBeltTwinList).add(o);
        }
        if (!await o.containsObserver$ftdt_ConveyorBeltTwinObserver(this.theConveyorBeltTwinCommandObserver)){
            await o.addObserver$ftdt_ConveyorBeltTwinObserver(this.theConveyorBeltTwinCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifyConveyorBeltTwinAdded(o, scope));
    }

    public async _doDeleteConveyorBeltTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new ConveyorBeltTwin_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownConveyorBeltTwins.delete(gemId);
        if ((this.loadedConveyorBeltTwinList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedConveyorBeltTwinList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifyConveyorBeltTwinDeleted(gemId));
        return true;
    }

    public async _doDeleteConveyorBeltTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteConveyorBeltTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteConveyorBeltTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetMultiProcessingTwinSure(gemId: number): Promise<MultiProcessingTwin> {
        const opt: (MultiProcessingTwin | null) = await this._doMultiProcessingTwinOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load MultiProcessingTwin with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetMultiProcessingTwinList(): Promise<GemList<MultiProcessingTwin>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedMultiProcessingTwinList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MultiProcessingTwin_get_filtered())).asListResult();
            const list: GemListBuilder<MultiProcessingTwin> = new MultiProcessingTwinGemList(res.get());
            this.loadedMultiProcessingTwinList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMultiProcessingTwinList);

});
    }

    async _doGetFilteredMultiProcessingTwinList(filter: string): Promise<GemList<MultiProcessingTwin>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedMultiProcessingTwinList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MultiProcessingTwin_get_filtered(filter))).asListResult();
            const list: GemListBuilder<MultiProcessingTwin> = new MultiProcessingTwinGemList(res.get());
            this.loadedMultiProcessingTwinList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMultiProcessingTwinList);

});
    }

    async _doMultiProcessingTwinOpt(gemId: number): Promise<(MultiProcessingTwin | null)> {
        if (/* containsKey */this.knownMultiProcessingTwins.has(gemId)){
            return /* get */this.knownMultiProcessingTwins.get(gemId);
        }
        {
            const commandResult: CommandResult<MultiProcessingTwin> = await CommandManager.executeCommand<any>(new MultiProcessingTwin_get(gemId));
            if (/* containsKey */this.knownMultiProcessingTwins.has(gemId)){
                return /* get */this.knownMultiProcessingTwins.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<MultiProcessingTwin> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const multiProcessingTwin: MultiProcessingTwin = res.get();
                    if (!await (multiProcessingTwin).containsObserver$ftdt_MultiProcessingTwinObserver(this.theMultiProcessingTwinCommandObserver)){
                        await (multiProcessingTwin).addObserver$ftdt_MultiProcessingTwinObserver(this.theMultiProcessingTwinCommandObserver);
                    }
                    Log.trace("Adding known multiProcessingTwin " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownMultiProcessingTwins.set(multiProcessingTwin.getGemId(), multiProcessingTwin);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(multiProcessingTwin);
                }
            }
        };
        Log.warn("0x12002: Could not load MultiProcessingTwin with gemId " + gemId);
        return null;
    }

    _isLoadedMultiProcessingTwin(gemId: number): boolean {
        return /* containsKey */this.knownMultiProcessingTwins.has(gemId);
    }

    public async _doLoadAllMultiProcessingTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MultiProcessingTwin>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownMultiProcessingTwins.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<MultiProcessingTwin> = await CommandManager.executeCommand<any>(new LoadAllMultiProcessingTwinWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<MultiProcessingTwin> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$ftdt_MultiProcessingTwinObserver(this.theMultiProcessingTwinCommandObserver)){
                            await item.addObserver$ftdt_MultiProcessingTwinObserver(this.theMultiProcessingTwinCommandObserver);
                        }
                        Log.trace("Adding known MultiProcessingTwin " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownMultiProcessingTwins.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load MultiProcessingTwin batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<MultiProcessingTwin> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownMultiProcessingTwins.has(gemID)){
                    await result.add(/* get */this.knownMultiProcessingTwins.get(gemID));
                }
            }
        }
        return result;
    }

    _doMultiProcessingTwinBuilderFromId(gemId: number): MultiProcessingTwinBuilder {
        return new MultiProcessingTwinBuilder(gemId);
    }

    _doMultiProcessingTwinDeSerBuilder(): MultiProcessingTwinDeSerBuilder {
        return null;
    }

    async _doAddWithScopeMultiProcessingTwin(o: MultiProcessingTwin, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new MultiProcessingTwin_create(o))).asStatusResult();
        }
        Log.trace("Adding known multiProcessingTwin " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownMultiProcessingTwins.set(o.getGemId(), o);
        if ((this.loadedMultiProcessingTwinList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMultiProcessingTwinList).add(o);
        }
        if (!await o.containsObserver$ftdt_MultiProcessingTwinObserver(this.theMultiProcessingTwinCommandObserver)){
            await o.addObserver$ftdt_MultiProcessingTwinObserver(this.theMultiProcessingTwinCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifyMultiProcessingTwinAdded(o, scope));
    }

    public async _doDeleteMultiProcessingTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new MultiProcessingTwin_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownMultiProcessingTwins.delete(gemId);
        if ((this.loadedMultiProcessingTwinList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMultiProcessingTwinList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifyMultiProcessingTwinDeleted(gemId));
        return true;
    }

    public async _doDeleteMultiProcessingTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteMultiProcessingTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteMultiProcessingTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetHighBayTwinSure(gemId: number): Promise<HighBayTwin> {
        const opt: (HighBayTwin | null) = await this._doHighBayTwinOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load HighBayTwin with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetHighBayTwinList(): Promise<GemList<HighBayTwin>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedHighBayTwinList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new HighBayTwin_get_filtered())).asListResult();
            const list: GemListBuilder<HighBayTwin> = new HighBayTwinGemList(res.get());
            this.loadedHighBayTwinList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedHighBayTwinList);

});
    }

    async _doGetFilteredHighBayTwinList(filter: string): Promise<GemList<HighBayTwin>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedHighBayTwinList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new HighBayTwin_get_filtered(filter))).asListResult();
            const list: GemListBuilder<HighBayTwin> = new HighBayTwinGemList(res.get());
            this.loadedHighBayTwinList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedHighBayTwinList);

});
    }

    async _doHighBayTwinOpt(gemId: number): Promise<(HighBayTwin | null)> {
        if (/* containsKey */this.knownHighBayTwins.has(gemId)){
            return /* get */this.knownHighBayTwins.get(gemId);
        }
        {
            const commandResult: CommandResult<HighBayTwin> = await CommandManager.executeCommand<any>(new HighBayTwin_get(gemId));
            if (/* containsKey */this.knownHighBayTwins.has(gemId)){
                return /* get */this.knownHighBayTwins.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<HighBayTwin> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const highBayTwin: HighBayTwin = res.get();
                    if (!await (highBayTwin).containsObserver$ftdt_HighBayTwinObserver(this.theHighBayTwinCommandObserver)){
                        await (highBayTwin).addObserver$ftdt_HighBayTwinObserver(this.theHighBayTwinCommandObserver);
                    }
                    Log.trace("Adding known highBayTwin " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownHighBayTwins.set(highBayTwin.getGemId(), highBayTwin);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(highBayTwin);
                }
            }
        };
        Log.warn("0x12002: Could not load HighBayTwin with gemId " + gemId);
        return null;
    }

    _isLoadedHighBayTwin(gemId: number): boolean {
        return /* containsKey */this.knownHighBayTwins.has(gemId);
    }

    public async _doLoadAllHighBayTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<HighBayTwin>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownHighBayTwins.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<HighBayTwin> = await CommandManager.executeCommand<any>(new LoadAllHighBayTwinWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<HighBayTwin> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$ftdt_HighBayTwinObserver(this.theHighBayTwinCommandObserver)){
                            await item.addObserver$ftdt_HighBayTwinObserver(this.theHighBayTwinCommandObserver);
                        }
                        Log.trace("Adding known HighBayTwin " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownHighBayTwins.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load HighBayTwin batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<HighBayTwin> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownHighBayTwins.has(gemID)){
                    await result.add(/* get */this.knownHighBayTwins.get(gemID));
                }
            }
        }
        return result;
    }

    _doHighBayTwinBuilderFromId(gemId: number): HighBayTwinBuilder {
        return new HighBayTwinBuilder(gemId);
    }

    _doHighBayTwinDeSerBuilder(): HighBayTwinDeSerBuilder {
        return null;
    }

    async _doAddWithScopeHighBayTwin(o: HighBayTwin, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new HighBayTwin_create(o))).asStatusResult();
        }
        Log.trace("Adding known highBayTwin " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownHighBayTwins.set(o.getGemId(), o);
        if ((this.loadedHighBayTwinList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedHighBayTwinList).add(o);
        }
        if (!await o.containsObserver$ftdt_HighBayTwinObserver(this.theHighBayTwinCommandObserver)){
            await o.addObserver$ftdt_HighBayTwinObserver(this.theHighBayTwinCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifyHighBayTwinAdded(o, scope));
    }

    public async _doDeleteHighBayTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new HighBayTwin_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownHighBayTwins.delete(gemId);
        if ((this.loadedHighBayTwinList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedHighBayTwinList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifyHighBayTwinDeleted(gemId));
        return true;
    }

    public async _doDeleteHighBayTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteHighBayTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteHighBayTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetSortingLineSnapshotSure(gemId: number): Promise<SortingLineSnapshot> {
        const opt: (SortingLineSnapshot | null) = await this._doSortingLineSnapshotOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SortingLineSnapshot with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSortingLineSnapshotList(): Promise<GemList<SortingLineSnapshot>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSortingLineSnapshotList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SortingLineSnapshot_get_filtered())).asListResult();
            const list: GemListBuilder<SortingLineSnapshot> = new SortingLineSnapshotGemList(res.get());
            this.loadedSortingLineSnapshotList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSortingLineSnapshotList);

});
    }

    async _doGetFilteredSortingLineSnapshotList(filter: string): Promise<GemList<SortingLineSnapshot>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSortingLineSnapshotList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SortingLineSnapshot_get_filtered(filter))).asListResult();
            const list: GemListBuilder<SortingLineSnapshot> = new SortingLineSnapshotGemList(res.get());
            this.loadedSortingLineSnapshotList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSortingLineSnapshotList);

});
    }

    async _doSortingLineSnapshotOpt(gemId: number): Promise<(SortingLineSnapshot | null)> {
        if (/* containsKey */this.knownSortingLineSnapshots.has(gemId)){
            return /* get */this.knownSortingLineSnapshots.get(gemId);
        }
        {
            const commandResult: CommandResult<SortingLineSnapshot> = await CommandManager.executeCommand<any>(new SortingLineSnapshot_get(gemId));
            if (/* containsKey */this.knownSortingLineSnapshots.has(gemId)){
                return /* get */this.knownSortingLineSnapshots.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SortingLineSnapshot> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const sortingLineSnapshot: SortingLineSnapshot = res.get();
                    if (!await (sortingLineSnapshot).containsObserver$ftdt_SortingLineSnapshotObserver(this.theSortingLineSnapshotCommandObserver)){
                        await (sortingLineSnapshot).addObserver$ftdt_SortingLineSnapshotObserver(this.theSortingLineSnapshotCommandObserver);
                    }
                    Log.trace("Adding known sortingLineSnapshot " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSortingLineSnapshots.set(sortingLineSnapshot.getGemId(), sortingLineSnapshot);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(sortingLineSnapshot);
                }
            }
        };
        Log.warn("0x12002: Could not load SortingLineSnapshot with gemId " + gemId);
        return null;
    }

    _isLoadedSortingLineSnapshot(gemId: number): boolean {
        return /* containsKey */this.knownSortingLineSnapshots.has(gemId);
    }

    public async _doLoadAllSortingLineSnapshotWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SortingLineSnapshot>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownSortingLineSnapshots.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<SortingLineSnapshot> = await CommandManager.executeCommand<any>(new LoadAllSortingLineSnapshotWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<SortingLineSnapshot> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$ftdt_SortingLineSnapshotObserver(this.theSortingLineSnapshotCommandObserver)){
                            await item.addObserver$ftdt_SortingLineSnapshotObserver(this.theSortingLineSnapshotCommandObserver);
                        }
                        Log.trace("Adding known SortingLineSnapshot " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownSortingLineSnapshots.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load SortingLineSnapshot batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<SortingLineSnapshot> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownSortingLineSnapshots.has(gemID)){
                    await result.add(/* get */this.knownSortingLineSnapshots.get(gemID));
                }
            }
        }
        return result;
    }

    _doSortingLineSnapshotBuilderFromId(gemId: number): SortingLineSnapshotBuilder {
        return new SortingLineSnapshotBuilder(gemId);
    }

    _doSortingLineSnapshotDeSerBuilder(): SortingLineSnapshotDeSerBuilder {
        return null;
    }

    async _doAddWithScopeSortingLineSnapshot(o: SortingLineSnapshot, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new SortingLineSnapshot_create(o))).asStatusResult();
        }
        Log.trace("Adding known sortingLineSnapshot " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownSortingLineSnapshots.set(o.getGemId(), o);
        if ((this.loadedSortingLineSnapshotList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSortingLineSnapshotList).add(o);
        }
        if (!await o.containsObserver$ftdt_SortingLineSnapshotObserver(this.theSortingLineSnapshotCommandObserver)){
            await o.addObserver$ftdt_SortingLineSnapshotObserver(this.theSortingLineSnapshotCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifySortingLineSnapshotAdded(o, scope));
    }

    public async _doDeleteSortingLineSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new SortingLineSnapshot_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownSortingLineSnapshots.delete(gemId);
        if ((this.loadedSortingLineSnapshotList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSortingLineSnapshotList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifySortingLineSnapshotDeleted(gemId));
        return true;
    }

    public async _doDeleteSortingLineSnapshot(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSortingLineSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSortingLineSnapshot$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetVacuumGripperSnapshotSure(gemId: number): Promise<VacuumGripperSnapshot> {
        const opt: (VacuumGripperSnapshot | null) = await this._doVacuumGripperSnapshotOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load VacuumGripperSnapshot with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetVacuumGripperSnapshotList(): Promise<GemList<VacuumGripperSnapshot>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedVacuumGripperSnapshotList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new VacuumGripperSnapshot_get_filtered())).asListResult();
            const list: GemListBuilder<VacuumGripperSnapshot> = new VacuumGripperSnapshotGemList(res.get());
            this.loadedVacuumGripperSnapshotList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedVacuumGripperSnapshotList);

});
    }

    async _doGetFilteredVacuumGripperSnapshotList(filter: string): Promise<GemList<VacuumGripperSnapshot>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedVacuumGripperSnapshotList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new VacuumGripperSnapshot_get_filtered(filter))).asListResult();
            const list: GemListBuilder<VacuumGripperSnapshot> = new VacuumGripperSnapshotGemList(res.get());
            this.loadedVacuumGripperSnapshotList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedVacuumGripperSnapshotList);

});
    }

    async _doVacuumGripperSnapshotOpt(gemId: number): Promise<(VacuumGripperSnapshot | null)> {
        if (/* containsKey */this.knownVacuumGripperSnapshots.has(gemId)){
            return /* get */this.knownVacuumGripperSnapshots.get(gemId);
        }
        {
            const commandResult: CommandResult<VacuumGripperSnapshot> = await CommandManager.executeCommand<any>(new VacuumGripperSnapshot_get(gemId));
            if (/* containsKey */this.knownVacuumGripperSnapshots.has(gemId)){
                return /* get */this.knownVacuumGripperSnapshots.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<VacuumGripperSnapshot> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const vacuumGripperSnapshot: VacuumGripperSnapshot = res.get();
                    if (!await (vacuumGripperSnapshot).containsObserver$ftdt_VacuumGripperSnapshotObserver(this.theVacuumGripperSnapshotCommandObserver)){
                        await (vacuumGripperSnapshot).addObserver$ftdt_VacuumGripperSnapshotObserver(this.theVacuumGripperSnapshotCommandObserver);
                    }
                    Log.trace("Adding known vacuumGripperSnapshot " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownVacuumGripperSnapshots.set(vacuumGripperSnapshot.getGemId(), vacuumGripperSnapshot);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(vacuumGripperSnapshot);
                }
            }
        };
        Log.warn("0x12002: Could not load VacuumGripperSnapshot with gemId " + gemId);
        return null;
    }

    _isLoadedVacuumGripperSnapshot(gemId: number): boolean {
        return /* containsKey */this.knownVacuumGripperSnapshots.has(gemId);
    }

    public async _doLoadAllVacuumGripperSnapshotWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<VacuumGripperSnapshot>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownVacuumGripperSnapshots.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<VacuumGripperSnapshot> = await CommandManager.executeCommand<any>(new LoadAllVacuumGripperSnapshotWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<VacuumGripperSnapshot> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$ftdt_VacuumGripperSnapshotObserver(this.theVacuumGripperSnapshotCommandObserver)){
                            await item.addObserver$ftdt_VacuumGripperSnapshotObserver(this.theVacuumGripperSnapshotCommandObserver);
                        }
                        Log.trace("Adding known VacuumGripperSnapshot " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownVacuumGripperSnapshots.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load VacuumGripperSnapshot batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<VacuumGripperSnapshot> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownVacuumGripperSnapshots.has(gemID)){
                    await result.add(/* get */this.knownVacuumGripperSnapshots.get(gemID));
                }
            }
        }
        return result;
    }

    _doVacuumGripperSnapshotBuilderFromId(gemId: number): VacuumGripperSnapshotBuilder {
        return new VacuumGripperSnapshotBuilder(gemId);
    }

    _doVacuumGripperSnapshotDeSerBuilder(): VacuumGripperSnapshotDeSerBuilder {
        return null;
    }

    async _doAddWithScopeVacuumGripperSnapshot(o: VacuumGripperSnapshot, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new VacuumGripperSnapshot_create(o))).asStatusResult();
        }
        Log.trace("Adding known vacuumGripperSnapshot " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownVacuumGripperSnapshots.set(o.getGemId(), o);
        if ((this.loadedVacuumGripperSnapshotList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedVacuumGripperSnapshotList).add(o);
        }
        if (!await o.containsObserver$ftdt_VacuumGripperSnapshotObserver(this.theVacuumGripperSnapshotCommandObserver)){
            await o.addObserver$ftdt_VacuumGripperSnapshotObserver(this.theVacuumGripperSnapshotCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifyVacuumGripperSnapshotAdded(o, scope));
    }

    public async _doDeleteVacuumGripperSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new VacuumGripperSnapshot_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownVacuumGripperSnapshots.delete(gemId);
        if ((this.loadedVacuumGripperSnapshotList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedVacuumGripperSnapshotList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifyVacuumGripperSnapshotDeleted(gemId));
        return true;
    }

    public async _doDeleteVacuumGripperSnapshot(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteVacuumGripperSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteVacuumGripperSnapshot$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetConveyorBeltSnapshotSure(gemId: number): Promise<ConveyorBeltSnapshot> {
        const opt: (ConveyorBeltSnapshot | null) = await this._doConveyorBeltSnapshotOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load ConveyorBeltSnapshot with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetConveyorBeltSnapshotList(): Promise<GemList<ConveyorBeltSnapshot>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedConveyorBeltSnapshotList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new ConveyorBeltSnapshot_get_filtered())).asListResult();
            const list: GemListBuilder<ConveyorBeltSnapshot> = new ConveyorBeltSnapshotGemList(res.get());
            this.loadedConveyorBeltSnapshotList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedConveyorBeltSnapshotList);

});
    }

    async _doGetFilteredConveyorBeltSnapshotList(filter: string): Promise<GemList<ConveyorBeltSnapshot>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedConveyorBeltSnapshotList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new ConveyorBeltSnapshot_get_filtered(filter))).asListResult();
            const list: GemListBuilder<ConveyorBeltSnapshot> = new ConveyorBeltSnapshotGemList(res.get());
            this.loadedConveyorBeltSnapshotList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedConveyorBeltSnapshotList);

});
    }

    async _doConveyorBeltSnapshotOpt(gemId: number): Promise<(ConveyorBeltSnapshot | null)> {
        if (/* containsKey */this.knownConveyorBeltSnapshots.has(gemId)){
            return /* get */this.knownConveyorBeltSnapshots.get(gemId);
        }
        {
            const commandResult: CommandResult<ConveyorBeltSnapshot> = await CommandManager.executeCommand<any>(new ConveyorBeltSnapshot_get(gemId));
            if (/* containsKey */this.knownConveyorBeltSnapshots.has(gemId)){
                return /* get */this.knownConveyorBeltSnapshots.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<ConveyorBeltSnapshot> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const conveyorBeltSnapshot: ConveyorBeltSnapshot = res.get();
                    if (!await (conveyorBeltSnapshot).containsObserver$ftdt_ConveyorBeltSnapshotObserver(this.theConveyorBeltSnapshotCommandObserver)){
                        await (conveyorBeltSnapshot).addObserver$ftdt_ConveyorBeltSnapshotObserver(this.theConveyorBeltSnapshotCommandObserver);
                    }
                    Log.trace("Adding known conveyorBeltSnapshot " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownConveyorBeltSnapshots.set(conveyorBeltSnapshot.getGemId(), conveyorBeltSnapshot);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(conveyorBeltSnapshot);
                }
            }
        };
        Log.warn("0x12002: Could not load ConveyorBeltSnapshot with gemId " + gemId);
        return null;
    }

    _isLoadedConveyorBeltSnapshot(gemId: number): boolean {
        return /* containsKey */this.knownConveyorBeltSnapshots.has(gemId);
    }

    public async _doLoadAllConveyorBeltSnapshotWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<ConveyorBeltSnapshot>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownConveyorBeltSnapshots.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<ConveyorBeltSnapshot> = await CommandManager.executeCommand<any>(new LoadAllConveyorBeltSnapshotWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<ConveyorBeltSnapshot> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$ftdt_ConveyorBeltSnapshotObserver(this.theConveyorBeltSnapshotCommandObserver)){
                            await item.addObserver$ftdt_ConveyorBeltSnapshotObserver(this.theConveyorBeltSnapshotCommandObserver);
                        }
                        Log.trace("Adding known ConveyorBeltSnapshot " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownConveyorBeltSnapshots.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load ConveyorBeltSnapshot batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<ConveyorBeltSnapshot> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownConveyorBeltSnapshots.has(gemID)){
                    await result.add(/* get */this.knownConveyorBeltSnapshots.get(gemID));
                }
            }
        }
        return result;
    }

    _doConveyorBeltSnapshotBuilderFromId(gemId: number): ConveyorBeltSnapshotBuilder {
        return new ConveyorBeltSnapshotBuilder(gemId);
    }

    _doConveyorBeltSnapshotDeSerBuilder(): ConveyorBeltSnapshotDeSerBuilder {
        return null;
    }

    async _doAddWithScopeConveyorBeltSnapshot(o: ConveyorBeltSnapshot, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new ConveyorBeltSnapshot_create(o))).asStatusResult();
        }
        Log.trace("Adding known conveyorBeltSnapshot " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownConveyorBeltSnapshots.set(o.getGemId(), o);
        if ((this.loadedConveyorBeltSnapshotList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedConveyorBeltSnapshotList).add(o);
        }
        if (!await o.containsObserver$ftdt_ConveyorBeltSnapshotObserver(this.theConveyorBeltSnapshotCommandObserver)){
            await o.addObserver$ftdt_ConveyorBeltSnapshotObserver(this.theConveyorBeltSnapshotCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifyConveyorBeltSnapshotAdded(o, scope));
    }

    public async _doDeleteConveyorBeltSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new ConveyorBeltSnapshot_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownConveyorBeltSnapshots.delete(gemId);
        if ((this.loadedConveyorBeltSnapshotList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedConveyorBeltSnapshotList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifyConveyorBeltSnapshotDeleted(gemId));
        return true;
    }

    public async _doDeleteConveyorBeltSnapshot(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteConveyorBeltSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteConveyorBeltSnapshot$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetMultiProcessingSnapshotSure(gemId: number): Promise<MultiProcessingSnapshot> {
        const opt: (MultiProcessingSnapshot | null) = await this._doMultiProcessingSnapshotOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load MultiProcessingSnapshot with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetMultiProcessingSnapshotList(): Promise<GemList<MultiProcessingSnapshot>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedMultiProcessingSnapshotList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MultiProcessingSnapshot_get_filtered())).asListResult();
            const list: GemListBuilder<MultiProcessingSnapshot> = new MultiProcessingSnapshotGemList(res.get());
            this.loadedMultiProcessingSnapshotList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMultiProcessingSnapshotList);

});
    }

    async _doGetFilteredMultiProcessingSnapshotList(filter: string): Promise<GemList<MultiProcessingSnapshot>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedMultiProcessingSnapshotList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MultiProcessingSnapshot_get_filtered(filter))).asListResult();
            const list: GemListBuilder<MultiProcessingSnapshot> = new MultiProcessingSnapshotGemList(res.get());
            this.loadedMultiProcessingSnapshotList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMultiProcessingSnapshotList);

});
    }

    async _doMultiProcessingSnapshotOpt(gemId: number): Promise<(MultiProcessingSnapshot | null)> {
        if (/* containsKey */this.knownMultiProcessingSnapshots.has(gemId)){
            return /* get */this.knownMultiProcessingSnapshots.get(gemId);
        }
        {
            const commandResult: CommandResult<MultiProcessingSnapshot> = await CommandManager.executeCommand<any>(new MultiProcessingSnapshot_get(gemId));
            if (/* containsKey */this.knownMultiProcessingSnapshots.has(gemId)){
                return /* get */this.knownMultiProcessingSnapshots.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<MultiProcessingSnapshot> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const multiProcessingSnapshot: MultiProcessingSnapshot = res.get();
                    if (!await (multiProcessingSnapshot).containsObserver$ftdt_MultiProcessingSnapshotObserver(this.theMultiProcessingSnapshotCommandObserver)){
                        await (multiProcessingSnapshot).addObserver$ftdt_MultiProcessingSnapshotObserver(this.theMultiProcessingSnapshotCommandObserver);
                    }
                    Log.trace("Adding known multiProcessingSnapshot " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownMultiProcessingSnapshots.set(multiProcessingSnapshot.getGemId(), multiProcessingSnapshot);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(multiProcessingSnapshot);
                }
            }
        };
        Log.warn("0x12002: Could not load MultiProcessingSnapshot with gemId " + gemId);
        return null;
    }

    _isLoadedMultiProcessingSnapshot(gemId: number): boolean {
        return /* containsKey */this.knownMultiProcessingSnapshots.has(gemId);
    }

    public async _doLoadAllMultiProcessingSnapshotWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MultiProcessingSnapshot>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownMultiProcessingSnapshots.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<MultiProcessingSnapshot> = await CommandManager.executeCommand<any>(new LoadAllMultiProcessingSnapshotWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<MultiProcessingSnapshot> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$ftdt_MultiProcessingSnapshotObserver(this.theMultiProcessingSnapshotCommandObserver)){
                            await item.addObserver$ftdt_MultiProcessingSnapshotObserver(this.theMultiProcessingSnapshotCommandObserver);
                        }
                        Log.trace("Adding known MultiProcessingSnapshot " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownMultiProcessingSnapshots.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load MultiProcessingSnapshot batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<MultiProcessingSnapshot> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownMultiProcessingSnapshots.has(gemID)){
                    await result.add(/* get */this.knownMultiProcessingSnapshots.get(gemID));
                }
            }
        }
        return result;
    }

    _doMultiProcessingSnapshotBuilderFromId(gemId: number): MultiProcessingSnapshotBuilder {
        return new MultiProcessingSnapshotBuilder(gemId);
    }

    _doMultiProcessingSnapshotDeSerBuilder(): MultiProcessingSnapshotDeSerBuilder {
        return null;
    }

    async _doAddWithScopeMultiProcessingSnapshot(o: MultiProcessingSnapshot, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new MultiProcessingSnapshot_create(o))).asStatusResult();
        }
        Log.trace("Adding known multiProcessingSnapshot " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownMultiProcessingSnapshots.set(o.getGemId(), o);
        if ((this.loadedMultiProcessingSnapshotList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMultiProcessingSnapshotList).add(o);
        }
        if (!await o.containsObserver$ftdt_MultiProcessingSnapshotObserver(this.theMultiProcessingSnapshotCommandObserver)){
            await o.addObserver$ftdt_MultiProcessingSnapshotObserver(this.theMultiProcessingSnapshotCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifyMultiProcessingSnapshotAdded(o, scope));
    }

    public async _doDeleteMultiProcessingSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new MultiProcessingSnapshot_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownMultiProcessingSnapshots.delete(gemId);
        if ((this.loadedMultiProcessingSnapshotList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMultiProcessingSnapshotList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifyMultiProcessingSnapshotDeleted(gemId));
        return true;
    }

    public async _doDeleteMultiProcessingSnapshot(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteMultiProcessingSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteMultiProcessingSnapshot$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetHighBaySnapshotSure(gemId: number): Promise<HighBaySnapshot> {
        const opt: (HighBaySnapshot | null) = await this._doHighBaySnapshotOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load HighBaySnapshot with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetHighBaySnapshotList(): Promise<GemList<HighBaySnapshot>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedHighBaySnapshotList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new HighBaySnapshot_get_filtered())).asListResult();
            const list: GemListBuilder<HighBaySnapshot> = new HighBaySnapshotGemList(res.get());
            this.loadedHighBaySnapshotList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedHighBaySnapshotList);

});
    }

    async _doGetFilteredHighBaySnapshotList(filter: string): Promise<GemList<HighBaySnapshot>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedHighBaySnapshotList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new HighBaySnapshot_get_filtered(filter))).asListResult();
            const list: GemListBuilder<HighBaySnapshot> = new HighBaySnapshotGemList(res.get());
            this.loadedHighBaySnapshotList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedHighBaySnapshotList);

});
    }

    async _doHighBaySnapshotOpt(gemId: number): Promise<(HighBaySnapshot | null)> {
        if (/* containsKey */this.knownHighBaySnapshots.has(gemId)){
            return /* get */this.knownHighBaySnapshots.get(gemId);
        }
        {
            const commandResult: CommandResult<HighBaySnapshot> = await CommandManager.executeCommand<any>(new HighBaySnapshot_get(gemId));
            if (/* containsKey */this.knownHighBaySnapshots.has(gemId)){
                return /* get */this.knownHighBaySnapshots.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<HighBaySnapshot> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const highBaySnapshot: HighBaySnapshot = res.get();
                    if (!await (highBaySnapshot).containsObserver$ftdt_HighBaySnapshotObserver(this.theHighBaySnapshotCommandObserver)){
                        await (highBaySnapshot).addObserver$ftdt_HighBaySnapshotObserver(this.theHighBaySnapshotCommandObserver);
                    }
                    Log.trace("Adding known highBaySnapshot " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownHighBaySnapshots.set(highBaySnapshot.getGemId(), highBaySnapshot);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(highBaySnapshot);
                }
            }
        };
        Log.warn("0x12002: Could not load HighBaySnapshot with gemId " + gemId);
        return null;
    }

    _isLoadedHighBaySnapshot(gemId: number): boolean {
        return /* containsKey */this.knownHighBaySnapshots.has(gemId);
    }

    public async _doLoadAllHighBaySnapshotWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<HighBaySnapshot>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownHighBaySnapshots.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<HighBaySnapshot> = await CommandManager.executeCommand<any>(new LoadAllHighBaySnapshotWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<HighBaySnapshot> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver$ftdt_HighBaySnapshotObserver(this.theHighBaySnapshotCommandObserver)){
                            await item.addObserver$ftdt_HighBaySnapshotObserver(this.theHighBaySnapshotCommandObserver);
                        }
                        Log.trace("Adding known HighBaySnapshot " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownHighBaySnapshots.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load HighBaySnapshot batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<HighBaySnapshot> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownHighBaySnapshots.has(gemID)){
                    await result.add(/* get */this.knownHighBaySnapshots.get(gemID));
                }
            }
        }
        return result;
    }

    _doHighBaySnapshotBuilderFromId(gemId: number): HighBaySnapshotBuilder {
        return new HighBaySnapshotBuilder(gemId);
    }

    _doHighBaySnapshotDeSerBuilder(): HighBaySnapshotDeSerBuilder {
        return null;
    }

    async _doAddWithScopeHighBaySnapshot(o: HighBaySnapshot, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new HighBaySnapshot_create(o))).asStatusResult();
        }
        Log.trace("Adding known highBaySnapshot " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownHighBaySnapshots.set(o.getGemId(), o);
        if ((this.loadedHighBaySnapshotList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedHighBaySnapshotList).add(o);
        }
        if (!await o.containsObserver$ftdt_HighBaySnapshotObserver(this.theHighBaySnapshotCommandObserver)){
            await o.addObserver$ftdt_HighBaySnapshotObserver(this.theHighBaySnapshotCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifyHighBaySnapshotAdded(o, scope));
    }

    public async _doDeleteHighBaySnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new HighBaySnapshot_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownHighBaySnapshots.delete(gemId);
        if ((this.loadedHighBaySnapshotList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedHighBaySnapshotList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifyHighBaySnapshotDeleted(gemId));
        return true;
    }

    public async _doDeleteHighBaySnapshot(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteHighBaySnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteHighBaySnapshot$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetActivitySampleSure(gemId: number): Promise<ActivitySample> {
        const opt: (ActivitySample | null) = await this._doActivitySampleOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load ActivitySample with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetActivitySampleList(): Promise<GemList<ActivitySample>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedActivitySampleList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new ActivitySample_get_filtered())).asListResult();
            const list: GemListBuilder<ActivitySample> = new ActivitySampleGemList(res.get());
            this.loadedActivitySampleList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedActivitySampleList);

});
    }

    async _doGetFilteredActivitySampleList(filter: string): Promise<GemList<ActivitySample>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedActivitySampleList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new ActivitySample_get_filtered(filter))).asListResult();
            const list: GemListBuilder<ActivitySample> = new ActivitySampleGemList(res.get());
            this.loadedActivitySampleList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedActivitySampleList);

});
    }

    async _doActivitySampleOpt(gemId: number): Promise<(ActivitySample | null)> {
        if (/* containsKey */this.knownActivitySamples.has(gemId)){
            return /* get */this.knownActivitySamples.get(gemId);
        }
        {
            const commandResult: CommandResult<ActivitySample> = await CommandManager.executeCommand<any>(new ActivitySample_get(gemId));
            if (/* containsKey */this.knownActivitySamples.has(gemId)){
                return /* get */this.knownActivitySamples.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<ActivitySample> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const activitySample: ActivitySample = res.get();
                    if (!await (activitySample).containsObserver(this.theActivitySampleCommandObserver)){
                        await (activitySample).addObserver(this.theActivitySampleCommandObserver);
                    }
                    Log.trace("Adding known activitySample " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownActivitySamples.set(activitySample.getGemId(), activitySample);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(activitySample);
                }
            }
        };
        Log.warn("0x12002: Could not load ActivitySample with gemId " + gemId);
        return null;
    }

    _isLoadedActivitySample(gemId: number): boolean {
        return /* containsKey */this.knownActivitySamples.has(gemId);
    }

    public async _doLoadAllActivitySampleWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<ActivitySample>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownActivitySamples.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<ActivitySample> = await CommandManager.executeCommand<any>(new LoadAllActivitySampleWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<ActivitySample> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver(this.theActivitySampleCommandObserver)){
                            await item.addObserver(this.theActivitySampleCommandObserver);
                        }
                        Log.trace("Adding known ActivitySample " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownActivitySamples.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load ActivitySample batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<ActivitySample> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownActivitySamples.has(gemID)){
                    await result.add(/* get */this.knownActivitySamples.get(gemID));
                }
            }
        }
        return result;
    }

    _doActivitySampleBuilderFromId(gemId: number): ActivitySampleBuilder {
        return new ActivitySampleBuilder(gemId);
    }

    _doActivitySampleDeSerBuilder(): ActivitySampleDeSerBuilder {
        return null;
    }

    async _doAddWithScopeActivitySample(o: ActivitySample, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new ActivitySample_create(o))).asStatusResult();
        }
        Log.trace("Adding known activitySample " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownActivitySamples.set(o.getGemId(), o);
        if ((this.loadedActivitySampleList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedActivitySampleList).add(o);
        }
        if (!await o.containsObserver(this.theActivitySampleCommandObserver)){
            await o.addObserver(this.theActivitySampleCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifyActivitySampleAdded(o, scope));
    }

    public async _doDeleteActivitySample$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new ActivitySample_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownActivitySamples.delete(gemId);
        if ((this.loadedActivitySampleList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedActivitySampleList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifyActivitySampleDeleted(gemId));
        return true;
    }

    public async _doDeleteActivitySample(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteActivitySample$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteActivitySample$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetSimulationRunSure(gemId: number): Promise<SimulationRun> {
        const opt: (SimulationRun | null) = await this._doSimulationRunOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SimulationRun with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSimulationRunList(): Promise<GemList<SimulationRun>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimulationRunList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimulationRun_get_filtered())).asListResult();
            const list: GemListBuilder<SimulationRun> = new SimulationRunGemList(res.get());
            this.loadedSimulationRunList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulationRunList);

});
    }

    async _doGetFilteredSimulationRunList(filter: string): Promise<GemList<SimulationRun>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimulationRunList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimulationRun_get_filtered(filter))).asListResult();
            const list: GemListBuilder<SimulationRun> = new SimulationRunGemList(res.get());
            this.loadedSimulationRunList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulationRunList);

});
    }

    async _doSimulationRunOpt(gemId: number): Promise<(SimulationRun | null)> {
        if (/* containsKey */this.knownSimulationRuns.has(gemId)){
            return /* get */this.knownSimulationRuns.get(gemId);
        }
        {
            const commandResult: CommandResult<SimulationRun> = await CommandManager.executeCommand<any>(new SimulationRun_get(gemId));
            if (/* containsKey */this.knownSimulationRuns.has(gemId)){
                return /* get */this.knownSimulationRuns.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimulationRun> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simulationRun: SimulationRun = res.get();
                    if (!await (simulationRun).containsObserver(this.theSimulationRunCommandObserver)){
                        await (simulationRun).addObserver(this.theSimulationRunCommandObserver);
                    }
                    Log.trace("Adding known simulationRun " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimulationRuns.set(simulationRun.getGemId(), simulationRun);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simulationRun);
                }
            }
        };
        Log.warn("0x12002: Could not load SimulationRun with gemId " + gemId);
        return null;
    }

    _isLoadedSimulationRun(gemId: number): boolean {
        return /* containsKey */this.knownSimulationRuns.has(gemId);
    }

    public async _doLoadAllSimulationRunWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimulationRun>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownSimulationRuns.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<SimulationRun> = await CommandManager.executeCommand<any>(new LoadAllSimulationRunWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<SimulationRun> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver(this.theSimulationRunCommandObserver)){
                            await item.addObserver(this.theSimulationRunCommandObserver);
                        }
                        Log.trace("Adding known SimulationRun " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownSimulationRuns.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load SimulationRun batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<SimulationRun> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownSimulationRuns.has(gemID)){
                    await result.add(/* get */this.knownSimulationRuns.get(gemID));
                }
            }
        }
        return result;
    }

    _doSimulationRunBuilderFromId(gemId: number): SimulationRunBuilder {
        return new SimulationRunBuilder(gemId);
    }

    _doSimulationRunDeSerBuilder(): SimulationRunDeSerBuilder {
        return null;
    }

    async _doAddWithScopeSimulationRun(o: SimulationRun, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new SimulationRun_create(o))).asStatusResult();
        }
        Log.trace("Adding known simulationRun " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownSimulationRuns.set(o.getGemId(), o);
        if ((this.loadedSimulationRunList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulationRunList).add(o);
        }
        if (!await o.containsObserver(this.theSimulationRunCommandObserver)){
            await o.addObserver(this.theSimulationRunCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifySimulationRunAdded(o, scope));
    }

    public async _doDeleteSimulationRun$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new SimulationRun_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownSimulationRuns.delete(gemId);
        if ((this.loadedSimulationRunList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulationRunList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifySimulationRunDeleted(gemId));
        return true;
    }

    public async _doDeleteSimulationRun(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimulationRun$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimulationRun$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doCreateSimulationRun_Results(ownerGemID: number, size: number, initialIDs: IUMLPList<number>): Promise<GemList<MachineResult>> {
        const list: GemList<MachineResult> = FtdtManager.createSimulationRun_ResultsBuilder(ownerGemID, /* emptyList */new UMLPArrayList());
        await list._internal_add(0, initialIDs);
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));
    }

    _doCreateSimulationRun_ResultsBuilder(ownerGemID: number, initialIds: IUMLPList<number>): GemList<MachineResult> {
        return new SimulationRun_ResultsGemList(ownerGemID);
    }

    async _doGetSimulationParametersSure(gemId: number): Promise<SimulationParameters> {
        const opt: (SimulationParameters | null) = await this._doSimulationParametersOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SimulationParameters with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSimulationParametersList(): Promise<GemList<SimulationParameters>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimulationParametersList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimulationParameters_get_filtered())).asListResult();
            const list: GemListBuilder<SimulationParameters> = new SimulationParametersGemList(res.get());
            this.loadedSimulationParametersList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulationParametersList);

});
    }

    async _doGetFilteredSimulationParametersList(filter: string): Promise<GemList<SimulationParameters>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimulationParametersList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimulationParameters_get_filtered(filter))).asListResult();
            const list: GemListBuilder<SimulationParameters> = new SimulationParametersGemList(res.get());
            this.loadedSimulationParametersList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulationParametersList);

});
    }

    async _doSimulationParametersOpt(gemId: number): Promise<(SimulationParameters | null)> {
        if (/* containsKey */this.knownSimulationParameterss.has(gemId)){
            return /* get */this.knownSimulationParameterss.get(gemId);
        }
        {
            const commandResult: CommandResult<SimulationParameters> = await CommandManager.executeCommand<any>(new SimulationParameters_get(gemId));
            if (/* containsKey */this.knownSimulationParameterss.has(gemId)){
                return /* get */this.knownSimulationParameterss.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimulationParameters> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simulationParameters: SimulationParameters = res.get();
                    if (!await (simulationParameters).containsObserver(this.theSimulationParametersCommandObserver)){
                        await (simulationParameters).addObserver(this.theSimulationParametersCommandObserver);
                    }
                    Log.trace("Adding known simulationParameters " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimulationParameterss.set(simulationParameters.getGemId(), simulationParameters);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simulationParameters);
                }
            }
        };
        Log.warn("0x12002: Could not load SimulationParameters with gemId " + gemId);
        return null;
    }

    _isLoadedSimulationParameters(gemId: number): boolean {
        return /* containsKey */this.knownSimulationParameterss.has(gemId);
    }

    public async _doLoadAllSimulationParametersWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimulationParameters>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownSimulationParameterss.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<SimulationParameters> = await CommandManager.executeCommand<any>(new LoadAllSimulationParametersWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<SimulationParameters> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver(this.theSimulationParametersCommandObserver)){
                            await item.addObserver(this.theSimulationParametersCommandObserver);
                        }
                        Log.trace("Adding known SimulationParameters " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownSimulationParameterss.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load SimulationParameters batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<SimulationParameters> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownSimulationParameterss.has(gemID)){
                    await result.add(/* get */this.knownSimulationParameterss.get(gemID));
                }
            }
        }
        return result;
    }

    _doSimulationParametersBuilderFromId(gemId: number): SimulationParametersBuilder {
        return new SimulationParametersBuilder(gemId);
    }

    _doSimulationParametersDeSerBuilder(): SimulationParametersDeSerBuilder {
        return null;
    }

    async _doAddWithScopeSimulationParameters(o: SimulationParameters, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new SimulationParameters_create(o))).asStatusResult();
        }
        Log.trace("Adding known simulationParameters " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownSimulationParameterss.set(o.getGemId(), o);
        if ((this.loadedSimulationParametersList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulationParametersList).add(o);
        }
        if (!await o.containsObserver(this.theSimulationParametersCommandObserver)){
            await o.addObserver(this.theSimulationParametersCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifySimulationParametersAdded(o, scope));
    }

    public async _doDeleteSimulationParameters$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new SimulationParameters_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownSimulationParameterss.delete(gemId);
        if ((this.loadedSimulationParametersList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulationParametersList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifySimulationParametersDeleted(gemId));
        return true;
    }

    public async _doDeleteSimulationParameters(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimulationParameters$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimulationParameters$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetMachineResultSure(gemId: number): Promise<MachineResult> {
        const opt: (MachineResult | null) = await this._doMachineResultOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load MachineResult with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetMachineResultList(): Promise<GemList<MachineResult>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedMachineResultList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MachineResult_get_filtered())).asListResult();
            const list: GemListBuilder<MachineResult> = new MachineResultGemList(res.get());
            this.loadedMachineResultList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMachineResultList);

});
    }

    async _doGetFilteredMachineResultList(filter: string): Promise<GemList<MachineResult>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedMachineResultList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new MachineResult_get_filtered(filter))).asListResult();
            const list: GemListBuilder<MachineResult> = new MachineResultGemList(res.get());
            this.loadedMachineResultList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMachineResultList);

});
    }

    async _doMachineResultOpt(gemId: number): Promise<(MachineResult | null)> {
        if (/* containsKey */this.knownMachineResults.has(gemId)){
            return /* get */this.knownMachineResults.get(gemId);
        }
        {
            const commandResult: CommandResult<MachineResult> = await CommandManager.executeCommand<any>(new MachineResult_get(gemId));
            if (/* containsKey */this.knownMachineResults.has(gemId)){
                return /* get */this.knownMachineResults.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<MachineResult> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const machineResult: MachineResult = res.get();
                    if (!await (machineResult).containsObserver(this.theMachineResultCommandObserver)){
                        await (machineResult).addObserver(this.theMachineResultCommandObserver);
                    }
                    Log.trace("Adding known machineResult " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownMachineResults.set(machineResult.getGemId(), machineResult);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(machineResult);
                }
            }
        };
        Log.warn("0x12002: Could not load MachineResult with gemId " + gemId);
        return null;
    }

    _isLoadedMachineResult(gemId: number): boolean {
        return /* containsKey */this.knownMachineResults.has(gemId);
    }

    public async _doLoadAllMachineResultWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MachineResult>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownMachineResults.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<MachineResult> = await CommandManager.executeCommand<any>(new LoadAllMachineResultWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<MachineResult> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver(this.theMachineResultCommandObserver)){
                            await item.addObserver(this.theMachineResultCommandObserver);
                        }
                        Log.trace("Adding known MachineResult " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownMachineResults.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load MachineResult batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<MachineResult> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownMachineResults.has(gemID)){
                    await result.add(/* get */this.knownMachineResults.get(gemID));
                }
            }
        }
        return result;
    }

    _doMachineResultBuilderFromId(gemId: number): MachineResultBuilder {
        return new MachineResultBuilder(gemId);
    }

    _doMachineResultDeSerBuilder(): MachineResultDeSerBuilder {
        return null;
    }

    async _doAddWithScopeMachineResult(o: MachineResult, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new MachineResult_create(o))).asStatusResult();
        }
        Log.trace("Adding known machineResult " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownMachineResults.set(o.getGemId(), o);
        if ((this.loadedMachineResultList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMachineResultList).add(o);
        }
        if (!await o.containsObserver(this.theMachineResultCommandObserver)){
            await o.addObserver(this.theMachineResultCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifyMachineResultAdded(o, scope));
    }

    public async _doDeleteMachineResult$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new MachineResult_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownMachineResults.delete(gemId);
        if ((this.loadedMachineResultList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedMachineResultList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifyMachineResultDeleted(gemId));
        return true;
    }

    public async _doDeleteMachineResult(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteMachineResult$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteMachineResult$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetSimPackageSure(gemId: number): Promise<SimPackage> {
        const opt: (SimPackage | null) = await this._doSimPackageOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SimPackage with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSimPackageList(): Promise<GemList<SimPackage>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimPackageList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimPackage_get_filtered())).asListResult();
            const list: GemListBuilder<SimPackage> = new SimPackageGemList(res.get());
            this.loadedSimPackageList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimPackageList);

});
    }

    async _doGetFilteredSimPackageList(filter: string): Promise<GemList<SimPackage>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimPackageList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimPackage_get_filtered(filter))).asListResult();
            const list: GemListBuilder<SimPackage> = new SimPackageGemList(res.get());
            this.loadedSimPackageList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimPackageList);

});
    }

    async _doSimPackageOpt(gemId: number): Promise<(SimPackage | null)> {
        if (/* containsKey */this.knownSimPackages.has(gemId)){
            return /* get */this.knownSimPackages.get(gemId);
        }
        {
            const commandResult: CommandResult<SimPackage> = await CommandManager.executeCommand<any>(new SimPackage_get(gemId));
            if (/* containsKey */this.knownSimPackages.has(gemId)){
                return /* get */this.knownSimPackages.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimPackage> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simPackage: SimPackage = res.get();
                    if (!await (simPackage).containsObserver(this.theSimPackageCommandObserver)){
                        await (simPackage).addObserver(this.theSimPackageCommandObserver);
                    }
                    Log.trace("Adding known simPackage " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimPackages.set(simPackage.getGemId(), simPackage);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simPackage);
                }
            }
        };
        Log.warn("0x12002: Could not load SimPackage with gemId " + gemId);
        return null;
    }

    _isLoadedSimPackage(gemId: number): boolean {
        return /* containsKey */this.knownSimPackages.has(gemId);
    }

    public async _doLoadAllSimPackageWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimPackage>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownSimPackages.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<SimPackage> = await CommandManager.executeCommand<any>(new LoadAllSimPackageWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<SimPackage> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver(this.theSimPackageCommandObserver)){
                            await item.addObserver(this.theSimPackageCommandObserver);
                        }
                        Log.trace("Adding known SimPackage " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownSimPackages.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load SimPackage batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<SimPackage> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownSimPackages.has(gemID)){
                    await result.add(/* get */this.knownSimPackages.get(gemID));
                }
            }
        }
        return result;
    }

    _doSimPackageBuilderFromId(gemId: number): SimPackageBuilder {
        return new SimPackageBuilder(gemId);
    }

    _doSimPackageDeSerBuilder(): SimPackageDeSerBuilder {
        return null;
    }

    async _doAddWithScopeSimPackage(o: SimPackage, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new SimPackage_create(o))).asStatusResult();
        }
        Log.trace("Adding known simPackage " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownSimPackages.set(o.getGemId(), o);
        if ((this.loadedSimPackageList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimPackageList).add(o);
        }
        if (!await o.containsObserver(this.theSimPackageCommandObserver)){
            await o.addObserver(this.theSimPackageCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifySimPackageAdded(o, scope));
    }

    public async _doDeleteSimPackage$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new SimPackage_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownSimPackages.delete(gemId);
        if ((this.loadedSimPackageList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimPackageList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifySimPackageDeleted(gemId));
        return true;
    }

    public async _doDeleteSimPackage(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimPackage$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimPackage$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetSimulatedTwinSure(gemId: number): Promise<SimulatedTwin> {
        const opt: (SimulatedTwin | null) = await this._doSimulatedTwinOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SimulatedTwin with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSimulatedTwinList(): Promise<GemList<SimulatedTwin>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimulatedTwinList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimulatedTwin_get_filtered())).asListResult();
            const list: GemListBuilder<SimulatedTwin> = new SimulatedTwinGemList(res.get());
            this.loadedSimulatedTwinList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulatedTwinList);

});
    }

    async _doGetFilteredSimulatedTwinList(filter: string): Promise<GemList<SimulatedTwin>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimulatedTwinList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimulatedTwin_get_filtered(filter))).asListResult();
            const list: GemListBuilder<SimulatedTwin> = new SimulatedTwinGemList(res.get());
            this.loadedSimulatedTwinList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulatedTwinList);

});
    }

    async _doSimulatedTwinOpt(gemId: number): Promise<(SimulatedTwin | null)> {
        if (/* containsKey */this.knownSimulatedTwins.has(gemId)){
            return /* get */this.knownSimulatedTwins.get(gemId);
        }
        {
            const commandResult: CommandResult<SimulatedTwin> = await CommandManager.executeCommand<any>(new SimulatedTwin_get(gemId));
            if (/* containsKey */this.knownSimulatedTwins.has(gemId)){
                return /* get */this.knownSimulatedTwins.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimulatedTwin> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simulatedTwin: SimulatedTwin = res.get();
                    if (!await (simulatedTwin).containsObserver(this.theSimulatedTwinCommandObserver)){
                        await (simulatedTwin).addObserver(this.theSimulatedTwinCommandObserver);
                    }
                    Log.trace("Adding known simulatedTwin " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimulatedTwins.set(simulatedTwin.getGemId(), simulatedTwin);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simulatedTwin);
                }
            }
        };
        Log.warn("0x12002: Could not load SimulatedTwin with gemId " + gemId);
        return null;
    }

    _isLoadedSimulatedTwin(gemId: number): boolean {
        return /* containsKey */this.knownSimulatedTwins.has(gemId);
    }

    public async _doLoadAllSimulatedTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimulatedTwin>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownSimulatedTwins.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<SimulatedTwin> = await CommandManager.executeCommand<any>(new LoadAllSimulatedTwinWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<SimulatedTwin> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver(this.theSimulatedTwinCommandObserver)){
                            await item.addObserver(this.theSimulatedTwinCommandObserver);
                        }
                        Log.trace("Adding known SimulatedTwin " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownSimulatedTwins.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load SimulatedTwin batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<SimulatedTwin> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownSimulatedTwins.has(gemID)){
                    await result.add(/* get */this.knownSimulatedTwins.get(gemID));
                }
            }
        }
        return result;
    }

    _doSimulatedTwinBuilderFromId(gemId: number): SimulatedTwinBuilder {
        return new SimulatedTwinBuilder(gemId);
    }

    _doSimulatedTwinDeSerBuilder(): SimulatedTwinDeSerBuilder {
        return null;
    }

    async _doAddWithScopeSimulatedTwin(o: SimulatedTwin, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new SimulatedTwin_create(o))).asStatusResult();
        }
        Log.trace("Adding known simulatedTwin " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownSimulatedTwins.set(o.getGemId(), o);
        if ((this.loadedSimulatedTwinList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulatedTwinList).add(o);
        }
        if (!await o.containsObserver(this.theSimulatedTwinCommandObserver)){
            await o.addObserver(this.theSimulatedTwinCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifySimulatedTwinAdded(o, scope));
    }

    public async _doDeleteSimulatedTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new SimulatedTwin_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownSimulatedTwins.delete(gemId);
        if ((this.loadedSimulatedTwinList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulatedTwinList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifySimulatedTwinDeleted(gemId));
        return true;
    }

    public async _doDeleteSimulatedTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimulatedTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimulatedTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetSimulatedActivitySampleSure(gemId: number): Promise<SimulatedActivitySample> {
        const opt: (SimulatedActivitySample | null) = await this._doSimulatedActivitySampleOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load SimulatedActivitySample with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSimulatedActivitySampleList(): Promise<GemList<SimulatedActivitySample>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimulatedActivitySampleList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimulatedActivitySample_get_filtered())).asListResult();
            const list: GemListBuilder<SimulatedActivitySample> = new SimulatedActivitySampleGemList(res.get());
            this.loadedSimulatedActivitySampleList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulatedActivitySampleList);

});
    }

    async _doGetFilteredSimulatedActivitySampleList(filter: string): Promise<GemList<SimulatedActivitySample>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSimulatedActivitySampleList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new SimulatedActivitySample_get_filtered(filter))).asListResult();
            const list: GemListBuilder<SimulatedActivitySample> = new SimulatedActivitySampleGemList(res.get());
            this.loadedSimulatedActivitySampleList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulatedActivitySampleList);

});
    }

    async _doSimulatedActivitySampleOpt(gemId: number): Promise<(SimulatedActivitySample | null)> {
        if (/* containsKey */this.knownSimulatedActivitySamples.has(gemId)){
            return /* get */this.knownSimulatedActivitySamples.get(gemId);
        }
        {
            const commandResult: CommandResult<SimulatedActivitySample> = await CommandManager.executeCommand<any>(new SimulatedActivitySample_get(gemId));
            if (/* containsKey */this.knownSimulatedActivitySamples.has(gemId)){
                return /* get */this.knownSimulatedActivitySamples.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<SimulatedActivitySample> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const simulatedActivitySample: SimulatedActivitySample = res.get();
                    if (!await (simulatedActivitySample).containsObserver(this.theSimulatedActivitySampleCommandObserver)){
                        await (simulatedActivitySample).addObserver(this.theSimulatedActivitySampleCommandObserver);
                    }
                    Log.trace("Adding known simulatedActivitySample " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSimulatedActivitySamples.set(simulatedActivitySample.getGemId(), simulatedActivitySample);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(simulatedActivitySample);
                }
            }
        };
        Log.warn("0x12002: Could not load SimulatedActivitySample with gemId " + gemId);
        return null;
    }

    _isLoadedSimulatedActivitySample(gemId: number): boolean {
        return /* containsKey */this.knownSimulatedActivitySamples.has(gemId);
    }

    public async _doLoadAllSimulatedActivitySampleWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimulatedActivitySample>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownSimulatedActivitySamples.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<SimulatedActivitySample> = await CommandManager.executeCommand<any>(new LoadAllSimulatedActivitySampleWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<SimulatedActivitySample> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver(this.theSimulatedActivitySampleCommandObserver)){
                            await item.addObserver(this.theSimulatedActivitySampleCommandObserver);
                        }
                        Log.trace("Adding known SimulatedActivitySample " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownSimulatedActivitySamples.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load SimulatedActivitySample batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<SimulatedActivitySample> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownSimulatedActivitySamples.has(gemID)){
                    await result.add(/* get */this.knownSimulatedActivitySamples.get(gemID));
                }
            }
        }
        return result;
    }

    _doSimulatedActivitySampleBuilderFromId(gemId: number): SimulatedActivitySampleBuilder {
        return new SimulatedActivitySampleBuilder(gemId);
    }

    _doSimulatedActivitySampleDeSerBuilder(): SimulatedActivitySampleDeSerBuilder {
        return null;
    }

    async _doAddWithScopeSimulatedActivitySample(o: SimulatedActivitySample, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new SimulatedActivitySample_create(o))).asStatusResult();
        }
        Log.trace("Adding known simulatedActivitySample " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownSimulatedActivitySamples.set(o.getGemId(), o);
        if ((this.loadedSimulatedActivitySampleList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulatedActivitySampleList).add(o);
        }
        if (!await o.containsObserver(this.theSimulatedActivitySampleCommandObserver)){
            await o.addObserver(this.theSimulatedActivitySampleCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifySimulatedActivitySampleAdded(o, scope));
    }

    public async _doDeleteSimulatedActivitySample$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new SimulatedActivitySample_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownSimulatedActivitySamples.delete(gemId);
        if ((this.loadedSimulatedActivitySampleList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSimulatedActivitySampleList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifySimulatedActivitySampleDeleted(gemId));
        return true;
    }

    public async _doDeleteSimulatedActivitySample(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimulatedActivitySample$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimulatedActivitySample$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetOptimizationRequestSure(gemId: number): Promise<OptimizationRequest> {
        const opt: (OptimizationRequest | null) = await this._doOptimizationRequestOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load OptimizationRequest with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetOptimizationRequestList(): Promise<GemList<OptimizationRequest>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedOptimizationRequestList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new OptimizationRequest_get_filtered())).asListResult();
            const list: GemListBuilder<OptimizationRequest> = new OptimizationRequestGemList(res.get());
            this.loadedOptimizationRequestList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedOptimizationRequestList);

});
    }

    async _doGetFilteredOptimizationRequestList(filter: string): Promise<GemList<OptimizationRequest>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedOptimizationRequestList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new OptimizationRequest_get_filtered(filter))).asListResult();
            const list: GemListBuilder<OptimizationRequest> = new OptimizationRequestGemList(res.get());
            this.loadedOptimizationRequestList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedOptimizationRequestList);

});
    }

    async _doOptimizationRequestOpt(gemId: number): Promise<(OptimizationRequest | null)> {
        if (/* containsKey */this.knownOptimizationRequests.has(gemId)){
            return /* get */this.knownOptimizationRequests.get(gemId);
        }
        {
            const commandResult: CommandResult<OptimizationRequest> = await CommandManager.executeCommand<any>(new OptimizationRequest_get(gemId));
            if (/* containsKey */this.knownOptimizationRequests.has(gemId)){
                return /* get */this.knownOptimizationRequests.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<OptimizationRequest> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const optimizationRequest: OptimizationRequest = res.get();
                    if (!await (optimizationRequest).containsObserver(this.theOptimizationRequestCommandObserver)){
                        await (optimizationRequest).addObserver(this.theOptimizationRequestCommandObserver);
                    }
                    Log.trace("Adding known optimizationRequest " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownOptimizationRequests.set(optimizationRequest.getGemId(), optimizationRequest);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(optimizationRequest);
                }
            }
        };
        Log.warn("0x12002: Could not load OptimizationRequest with gemId " + gemId);
        return null;
    }

    _isLoadedOptimizationRequest(gemId: number): boolean {
        return /* containsKey */this.knownOptimizationRequests.has(gemId);
    }

    public async _doLoadAllOptimizationRequestWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<OptimizationRequest>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownOptimizationRequests.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<OptimizationRequest> = await CommandManager.executeCommand<any>(new LoadAllOptimizationRequestWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<OptimizationRequest> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver(this.theOptimizationRequestCommandObserver)){
                            await item.addObserver(this.theOptimizationRequestCommandObserver);
                        }
                        Log.trace("Adding known OptimizationRequest " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownOptimizationRequests.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load OptimizationRequest batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<OptimizationRequest> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownOptimizationRequests.has(gemID)){
                    await result.add(/* get */this.knownOptimizationRequests.get(gemID));
                }
            }
        }
        return result;
    }

    _doOptimizationRequestBuilderFromId(gemId: number): OptimizationRequestBuilder {
        return new OptimizationRequestBuilder(gemId);
    }

    _doOptimizationRequestDeSerBuilder(): OptimizationRequestDeSerBuilder {
        return null;
    }

    async _doAddWithScopeOptimizationRequest(o: OptimizationRequest, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new OptimizationRequest_create(o))).asStatusResult();
        }
        Log.trace("Adding known optimizationRequest " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownOptimizationRequests.set(o.getGemId(), o);
        if ((this.loadedOptimizationRequestList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedOptimizationRequestList).add(o);
        }
        if (!await o.containsObserver(this.theOptimizationRequestCommandObserver)){
            await o.addObserver(this.theOptimizationRequestCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifyOptimizationRequestAdded(o, scope));
    }

    public async _doDeleteOptimizationRequest$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new OptimizationRequest_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownOptimizationRequests.delete(gemId);
        if ((this.loadedOptimizationRequestList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedOptimizationRequestList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifyOptimizationRequestDeleted(gemId));
        return true;
    }

    public async _doDeleteOptimizationRequest(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteOptimizationRequest$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteOptimizationRequest$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doCreateOptimizationRequest_Suggestions(ownerGemID: number, size: number, initialIDs: IUMLPList<number>): Promise<GemList<Suggestion>> {
        const list: GemList<Suggestion> = FtdtManager.createOptimizationRequest_SuggestionsBuilder(ownerGemID, /* emptyList */new UMLPArrayList());
        await list._internal_add(0, initialIDs);
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));
    }

    _doCreateOptimizationRequest_SuggestionsBuilder(ownerGemID: number, initialIds: IUMLPList<number>): GemList<Suggestion> {
        return new OptimizationRequest_SuggestionsGemList(ownerGemID);
    }

    async _doGetSuggestionSure(gemId: number): Promise<Suggestion> {
        const opt: (Suggestion | null) = await this._doSuggestionOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load Suggestion with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetSuggestionList(): Promise<GemList<Suggestion>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSuggestionList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new Suggestion_get_filtered())).asListResult();
            const list: GemListBuilder<Suggestion> = new SuggestionGemList(res.get());
            this.loadedSuggestionList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSuggestionList);

});
    }

    async _doGetFilteredSuggestionList(filter: string): Promise<GemList<Suggestion>> {
        return await this.mutex.runExclusive(async () => {
        if ((this.loadedSuggestionList == null)){
            const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new Suggestion_get_filtered(filter))).asListResult();
            const list: GemListBuilder<Suggestion> = new SuggestionGemList(res.get());
            this.loadedSuggestionList = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build())));
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSuggestionList);

});
    }

    async _doSuggestionOpt(gemId: number): Promise<(Suggestion | null)> {
        if (/* containsKey */this.knownSuggestions.has(gemId)){
            return /* get */this.knownSuggestions.get(gemId);
        }
        {
            const commandResult: CommandResult<Suggestion> = await CommandManager.executeCommand<any>(new Suggestion_get(gemId));
            if (/* containsKey */this.knownSuggestions.has(gemId)){
                return /* get */this.knownSuggestions.get(gemId);
            }
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<Suggestion> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const suggestion: Suggestion = res.get();
                    if (!await (suggestion).containsObserver(this.theSuggestionCommandObserver)){
                        await (suggestion).addObserver(this.theSuggestionCommandObserver);
                    }
                    Log.trace("Adding known suggestion " + gemId, LogUtil.getLoggerName());
                    /* put */this.knownSuggestions.set(suggestion.getGemId(), suggestion);
                    return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(suggestion);
                }
            }
        };
        Log.warn("0x12002: Could not load Suggestion with gemId " + gemId);
        return null;
    }

    _isLoadedSuggestion(gemId: number): boolean {
        return /* containsKey */this.knownSuggestions.has(gemId);
    }

    public async _doLoadAllSuggestionWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<Suggestion>> {
        const newGemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        const longs: Array<number> = /* keySet */[...this.knownSuggestions.keys()];
        for await(let gemID of (await gemIDs)) {
                        {
                if (!/* contains */((longs).indexOf(<any>(gemID)) >= 0)){
                    await newGemIDs.add(gemID);
                }
            }
        }
        if (!newGemIDs.isEmpty()){
            const commandResult: CommandResult<Suggestion> = await CommandManager.executeCommand<any>(new LoadAllSuggestionWithIDs(newGemIDs));
            if (commandResult.isListResult()){
                const items: IUMLPList<Suggestion> = commandResult.asListResult().get();
                for await(let item of (await items)) {
                                        {
                        if (!await item.containsObserver(this.theSuggestionCommandObserver)){
                            await item.addObserver(this.theSuggestionCommandObserver);
                        }
                        Log.trace("Adding known Suggestion " + item.getGemId(), LogUtil.getLoggerName());
                        /* put */this.knownSuggestions.set(item.getGemId(), item);
                    }
                }
            } else {
                Log.error("0xCL001 Could not load Suggestion batch. Expected ListResult.");
            }
        }
        const result: IUMLPList<Suggestion> = <any>(new UMLPArrayList());
        for await(let gemID of (await gemIDs)) {
                        {
                if (/* containsKey */this.knownSuggestions.has(gemID)){
                    await result.add(/* get */this.knownSuggestions.get(gemID));
                }
            }
        }
        return result;
    }

    _doSuggestionBuilderFromId(gemId: number): SuggestionBuilder {
        return new SuggestionBuilder(gemId);
    }

    _doSuggestionDeSerBuilder(): SuggestionDeSerBuilder {
        return null;
    }

    async _doAddWithScopeSuggestion(o: Suggestion, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const res: StatusResult = (await CommandManager.executeCommand<any>(new Suggestion_create(o))).asStatusResult();
        }
        Log.trace("Adding known suggestion " + o.getGemId(), LogUtil.getLoggerName());
        /* put */this.knownSuggestions.set(o.getGemId(), o);
        if ((this.loadedSuggestionList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSuggestionList).add(o);
        }
        if (!await o.containsObserver(this.theSuggestionCommandObserver)){
            await o.addObserver(this.theSuggestionCommandObserver);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.maybeNotifySuggestionAdded(o, scope));
    }

    public async _doDeleteSuggestion$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        if (NotificationScope["_$wrappers"][scope].contains(NotificationScope.GLOBAL)){
            const status: StatusResult = (await CommandManager.executeCommand<any>(new Suggestion_delete(gemId))).asStatusResult();
            if (!await status.wasSuccessful()){
                return false;
            }
        }
        /* remove */this.knownSuggestions.delete(gemId);
        if ((this.loadedSuggestionList != null)){
            await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.loadedSuggestionList).removeIdSure(gemId);
        }
        this.ftdtObservers.forEach(async (obs) => await obs.notifySuggestionDeleted(gemId));
        return true;
    }

    public async _doDeleteSuggestion(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSuggestion$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSuggestion$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    async _doGetOptimizationServiceSure(gemId: number): Promise<OptimizationService> {
        const opt: (OptimizationService | null) = await this._doOptimizationServiceOpt(gemId);
        if ((opt == null)){
            Log.error("0x12001: Could not load OptimizationService with gemId " + gemId);
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
    }

    async _doGetOptimizationServiceList(): Promise<GemList<OptimizationService>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new OptimizationService_get_filtered())).asListResult();
        const list: GemListBuilder<OptimizationService> = new OptimizationServiceGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doGetFilteredOptimizationServiceList(filter: string): Promise<GemList<OptimizationService>> {
        return await this.mutex.runExclusive(async () => {
        const res: ListResult<number, IUMLPList<number>> = (await CommandManager.executeCommand<any>(new OptimizationService_get_filtered(filter))).asListResult();
        const list: GemListBuilder<OptimizationService> = new OptimizationServiceGemList(res.get());
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await list.build()));

});
    }

    async _doOptimizationServiceOpt(gemId: number): Promise<(OptimizationService | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })((await this._doGetOptimizationService()));
    }

    async _doGetOptimizationService(): Promise<OptimizationService> {
        if ((this.optimizationServiceInstance == null)){
            const commandResult: CommandResult<OptimizationService> = await CommandManager.executeCommand<any>(new OptimizationService_get(-1));
            if (commandResult.isSimpleResult()){
                const res: SimpleResult<OptimizationService> = commandResult.asSimpleResult();
                if (await res.isSuccessful()){
                    const optimizationService: OptimizationService = res.get();
                    if (!await (optimizationService).containsObserver(this.theOptimizationServiceCommandObserver)){
                        await (optimizationService).addObserver(this.theOptimizationServiceCommandObserver);
                    }
                    Log.trace("Setting instance of optimizationService ", LogUtil.getLoggerName());
                    this.optimizationServiceInstance = ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(optimizationService);
                }
            }
        }
        return ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.optimizationServiceInstance);
    }

    public async _doLoadAllOptimizationServiceWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<OptimizationService>> {
        const idSet: Array<number> = <any>([]);
        for await(let id of (await gemIDs)) {
                        {
                /* add */((s, e) => { if(s.indexOf(e)==-1) { s.push(e); return true; } else { return false; } })(idSet, id);
            }
        }
        const result: IUMLPList<OptimizationService> = <any>(new UMLPArrayList());
        for await(let item of (await await this._doGetOptimizationServiceList())) {
                        {
                if (/* contains */((idSet).indexOf(<any>(item.getGemId())) >= 0)){
                    await result.add(item);
                }
            }
        }
        return result;
    }

    _doOptimizationServiceBuilderFromId(gemId: number): OptimizationServiceBuilder {
        return new OptimizationServiceBuilder(gemId);
    }

    _doOptimizationServiceDeSerBuilder(): OptimizationServiceDeSerBuilder {
        return null;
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
}
FtdtManagerClientImpl["__class"] = "ftdt.FtdtManagerClientImpl";




import { SimulationServiceDeSerBuilder } from 'ftdt/SimulationServiceDeSerBuilder';


import { SimulationServiceBuilder } from 'ftdt/SimulationServiceBuilder';


import { OptimizationServiceDeSerBuilder } from 'ftdt/OptimizationServiceDeSerBuilder';


import { OptimizationServiceBuilder } from 'ftdt/OptimizationServiceBuilder';


import { SuggestionDeSerBuilder } from 'ftdt/SuggestionDeSerBuilder';


import { SuggestionBuilder } from 'ftdt/SuggestionBuilder';


import { OptimizationRequestDeSerBuilder } from 'ftdt/OptimizationRequestDeSerBuilder';


import { OptimizationRequestBuilder } from 'ftdt/OptimizationRequestBuilder';


import { SimulatedActivitySampleDeSerBuilder } from 'ftdt/SimulatedActivitySampleDeSerBuilder';


import { SimulatedActivitySampleBuilder } from 'ftdt/SimulatedActivitySampleBuilder';


import { SimulatedTwinDeSerBuilder } from 'ftdt/SimulatedTwinDeSerBuilder';


import { SimulatedTwinBuilder } from 'ftdt/SimulatedTwinBuilder';


import { SimPackageDeSerBuilder } from 'ftdt/SimPackageDeSerBuilder';


import { SimPackageBuilder } from 'ftdt/SimPackageBuilder';


import { MachineResultDeSerBuilder } from 'ftdt/MachineResultDeSerBuilder';


import { MachineResultBuilder } from 'ftdt/MachineResultBuilder';


import { SimulationParametersDeSerBuilder } from 'ftdt/SimulationParametersDeSerBuilder';


import { SimulationParametersBuilder } from 'ftdt/SimulationParametersBuilder';


import { SimulationRunDeSerBuilder } from 'ftdt/SimulationRunDeSerBuilder';


import { SimulationRunBuilder } from 'ftdt/SimulationRunBuilder';


import { ActivitySampleDeSerBuilder } from 'ftdt/ActivitySampleDeSerBuilder';


import { ActivitySampleBuilder } from 'ftdt/ActivitySampleBuilder';


import { HighBaySnapshotDeSerBuilder } from 'ftdt/HighBaySnapshotDeSerBuilder';


import { HighBaySnapshotBuilder } from 'ftdt/HighBaySnapshotBuilder';


import { MultiProcessingSnapshotDeSerBuilder } from 'ftdt/MultiProcessingSnapshotDeSerBuilder';


import { MultiProcessingSnapshotBuilder } from 'ftdt/MultiProcessingSnapshotBuilder';


import { ConveyorBeltSnapshotDeSerBuilder } from 'ftdt/ConveyorBeltSnapshotDeSerBuilder';


import { ConveyorBeltSnapshotBuilder } from 'ftdt/ConveyorBeltSnapshotBuilder';


import { VacuumGripperSnapshotDeSerBuilder } from 'ftdt/VacuumGripperSnapshotDeSerBuilder';


import { VacuumGripperSnapshotBuilder } from 'ftdt/VacuumGripperSnapshotBuilder';


import { SortingLineSnapshotDeSerBuilder } from 'ftdt/SortingLineSnapshotDeSerBuilder';


import { SortingLineSnapshotBuilder } from 'ftdt/SortingLineSnapshotBuilder';


import { HighBayTwinDeSerBuilder } from 'ftdt/HighBayTwinDeSerBuilder';


import { HighBayTwinBuilder } from 'ftdt/HighBayTwinBuilder';


import { MultiProcessingTwinDeSerBuilder } from 'ftdt/MultiProcessingTwinDeSerBuilder';


import { MultiProcessingTwinBuilder } from 'ftdt/MultiProcessingTwinBuilder';


import { ConveyorBeltTwinDeSerBuilder } from 'ftdt/ConveyorBeltTwinDeSerBuilder';


import { ConveyorBeltTwinBuilder } from 'ftdt/ConveyorBeltTwinBuilder';


import { VacuumGripperTwinDeSerBuilder } from 'ftdt/VacuumGripperTwinDeSerBuilder';


import { VacuumGripperTwinBuilder } from 'ftdt/VacuumGripperTwinBuilder';


import { SortingLineTwinDeSerBuilder } from 'ftdt/SortingLineTwinDeSerBuilder';


import { SortingLineTwinBuilder } from 'ftdt/SortingLineTwinBuilder';


import { HighBayData } from 'ftdt/HighBayData';


import { MultiProcessingData } from 'ftdt/MultiProcessingData';


import { ConveyorBeltData } from 'ftdt/ConveyorBeltData';


import { VacuumGripperData } from 'ftdt/VacuumGripperData';


import { SortingLineData } from 'ftdt/SortingLineData';


import { MachineData } from 'ftdt/MachineData';


import { SimulationService } from 'ftdt/SimulationService';


import { OptimizationService } from 'ftdt/OptimizationService';


import { OptimizationRequest } from 'ftdt/OptimizationRequest';


import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';


import { SimulatedTwin } from 'ftdt/SimulatedTwin';


import { SimPackage } from 'ftdt/SimPackage';


import { SimulationParameters } from 'ftdt/SimulationParameters';


import { SimulationRun } from 'ftdt/SimulationRun';


import { ActivitySample } from 'ftdt/ActivitySample';


import { HighBaySnapshot } from 'ftdt/HighBaySnapshot';


import { MultiProcessingSnapshot } from 'ftdt/MultiProcessingSnapshot';


import { ConveyorBeltSnapshot } from 'ftdt/ConveyorBeltSnapshot';


import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';


import { SortingLineSnapshot } from 'ftdt/SortingLineSnapshot';


import { HighBayTwin } from 'ftdt/HighBayTwin';


import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';


import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';


import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';


import { SortingLineTwin } from 'ftdt/SortingLineTwin';


import { VacuumGripperTwinGemList } from 'ftdt/gemlists/VacuumGripperTwinGemList';


import { VacuumGripperSnapshotGemList } from 'ftdt/gemlists/VacuumGripperSnapshotGemList';


import { VacuumGripperDataGemList } from 'ftdt/gemlists/VacuumGripperDataGemList';


import { SuggestionGemList } from 'ftdt/gemlists/SuggestionGemList';


import { SortingLineTwinGemList } from 'ftdt/gemlists/SortingLineTwinGemList';


import { SortingLineSnapshotGemList } from 'ftdt/gemlists/SortingLineSnapshotGemList';


import { SortingLineDataGemList } from 'ftdt/gemlists/SortingLineDataGemList';


import { SimulationServiceGemList } from 'ftdt/gemlists/SimulationServiceGemList';


import { SimulationRun_ResultsGemList } from 'ftdt/gemlists/SimulationRun_ResultsGemList';


import { SimulationRunGemList } from 'ftdt/gemlists/SimulationRunGemList';


import { SimulationParametersGemList } from 'ftdt/gemlists/SimulationParametersGemList';


import { SimulatedTwinGemList } from 'ftdt/gemlists/SimulatedTwinGemList';


import { SimulatedActivitySampleGemList } from 'ftdt/gemlists/SimulatedActivitySampleGemList';


import { SimPackageGemList } from 'ftdt/gemlists/SimPackageGemList';


import { OptimizationServiceGemList } from 'ftdt/gemlists/OptimizationServiceGemList';


import { OptimizationRequest_SuggestionsGemList } from 'ftdt/gemlists/OptimizationRequest_SuggestionsGemList';


import { OptimizationRequestGemList } from 'ftdt/gemlists/OptimizationRequestGemList';


import { MultiProcessingTwinGemList } from 'ftdt/gemlists/MultiProcessingTwinGemList';


import { MultiProcessingSnapshotGemList } from 'ftdt/gemlists/MultiProcessingSnapshotGemList';


import { MultiProcessingDataGemList } from 'ftdt/gemlists/MultiProcessingDataGemList';


import { MachineResultGemList } from 'ftdt/gemlists/MachineResultGemList';


import { MachineDataGemList } from 'ftdt/gemlists/MachineDataGemList';


import { HighBayTwinGemList } from 'ftdt/gemlists/HighBayTwinGemList';


import { HighBaySnapshotGemList } from 'ftdt/gemlists/HighBaySnapshotGemList';


import { HighBayDataGemList } from 'ftdt/gemlists/HighBayDataGemList';


import { ConveyorBeltTwinGemList } from 'ftdt/gemlists/ConveyorBeltTwinGemList';


import { ConveyorBeltSnapshotGemList } from 'ftdt/gemlists/ConveyorBeltSnapshotGemList';


import { ConveyorBeltDataGemList } from 'ftdt/gemlists/ConveyorBeltDataGemList';


import { ActivitySampleGemList } from 'ftdt/gemlists/ActivitySampleGemList';


import { VacuumGripperTwin_get_filtered } from 'ftdt/commands/VacuumGripperTwin_get_filtered';


import { VacuumGripperTwin_get } from 'ftdt/commands/VacuumGripperTwin_get';


import { VacuumGripperTwin_delete } from 'ftdt/commands/VacuumGripperTwin_delete';


import { VacuumGripperTwin_create } from 'ftdt/commands/VacuumGripperTwin_create';


import { VacuumGripperSnapshot_get_filtered } from 'ftdt/commands/VacuumGripperSnapshot_get_filtered';


import { VacuumGripperSnapshot_get } from 'ftdt/commands/VacuumGripperSnapshot_get';


import { VacuumGripperSnapshot_delete } from 'ftdt/commands/VacuumGripperSnapshot_delete';


import { VacuumGripperSnapshot_create } from 'ftdt/commands/VacuumGripperSnapshot_create';


import { VacuumGripperData_get_filtered } from 'ftdt/commands/VacuumGripperData_get_filtered';


import { VacuumGripperData_get } from 'ftdt/commands/VacuumGripperData_get';


import { Suggestion_get_filtered } from 'ftdt/commands/Suggestion_get_filtered';


import { Suggestion_get } from 'ftdt/commands/Suggestion_get';


import { Suggestion_delete } from 'ftdt/commands/Suggestion_delete';


import { Suggestion_create } from 'ftdt/commands/Suggestion_create';


import { SortingLineTwin_get_filtered } from 'ftdt/commands/SortingLineTwin_get_filtered';


import { SortingLineTwin_get } from 'ftdt/commands/SortingLineTwin_get';


import { SortingLineTwin_delete } from 'ftdt/commands/SortingLineTwin_delete';


import { SortingLineTwin_create } from 'ftdt/commands/SortingLineTwin_create';


import { SortingLineSnapshot_get_filtered } from 'ftdt/commands/SortingLineSnapshot_get_filtered';


import { SortingLineSnapshot_get } from 'ftdt/commands/SortingLineSnapshot_get';


import { SortingLineSnapshot_delete } from 'ftdt/commands/SortingLineSnapshot_delete';


import { SortingLineSnapshot_create } from 'ftdt/commands/SortingLineSnapshot_create';


import { SortingLineData_get_filtered } from 'ftdt/commands/SortingLineData_get_filtered';


import { SortingLineData_get } from 'ftdt/commands/SortingLineData_get';


import { SimulationService_get_filtered } from 'ftdt/commands/SimulationService_get_filtered';


import { SimulationService_get } from 'ftdt/commands/SimulationService_get';


import { SimulationService_delete } from 'ftdt/commands/SimulationService_delete';


import { SimulationService_create } from 'ftdt/commands/SimulationService_create';


import { SimulationRun_get_filtered } from 'ftdt/commands/SimulationRun_get_filtered';


import { SimulationRun_get } from 'ftdt/commands/SimulationRun_get';


import { SimulationRun_delete } from 'ftdt/commands/SimulationRun_delete';


import { SimulationRun_create } from 'ftdt/commands/SimulationRun_create';


import { SimulationParameters_get_filtered } from 'ftdt/commands/SimulationParameters_get_filtered';


import { SimulationParameters_get } from 'ftdt/commands/SimulationParameters_get';


import { SimulationParameters_delete } from 'ftdt/commands/SimulationParameters_delete';


import { SimulationParameters_create } from 'ftdt/commands/SimulationParameters_create';


import { SimulatedTwin_get_filtered } from 'ftdt/commands/SimulatedTwin_get_filtered';


import { SimulatedTwin_get } from 'ftdt/commands/SimulatedTwin_get';


import { SimulatedTwin_delete } from 'ftdt/commands/SimulatedTwin_delete';


import { SimulatedTwin_create } from 'ftdt/commands/SimulatedTwin_create';


import { SimulatedActivitySample_get_filtered } from 'ftdt/commands/SimulatedActivitySample_get_filtered';


import { SimulatedActivitySample_get } from 'ftdt/commands/SimulatedActivitySample_get';


import { SimulatedActivitySample_delete } from 'ftdt/commands/SimulatedActivitySample_delete';


import { SimulatedActivitySample_create } from 'ftdt/commands/SimulatedActivitySample_create';


import { SimPackage_get_filtered } from 'ftdt/commands/SimPackage_get_filtered';


import { SimPackage_get } from 'ftdt/commands/SimPackage_get';


import { SimPackage_delete } from 'ftdt/commands/SimPackage_delete';


import { SimPackage_create } from 'ftdt/commands/SimPackage_create';


import { OptimizationService_get_filtered } from 'ftdt/commands/OptimizationService_get_filtered';


import { OptimizationService_get } from 'ftdt/commands/OptimizationService_get';


import { OptimizationService_delete } from 'ftdt/commands/OptimizationService_delete';


import { OptimizationService_create } from 'ftdt/commands/OptimizationService_create';


import { OptimizationRequest_get_filtered } from 'ftdt/commands/OptimizationRequest_get_filtered';


import { OptimizationRequest_get } from 'ftdt/commands/OptimizationRequest_get';


import { OptimizationRequest_delete } from 'ftdt/commands/OptimizationRequest_delete';


import { OptimizationRequest_create } from 'ftdt/commands/OptimizationRequest_create';


import { MultiProcessingTwin_get_filtered } from 'ftdt/commands/MultiProcessingTwin_get_filtered';


import { MultiProcessingTwin_get } from 'ftdt/commands/MultiProcessingTwin_get';


import { MultiProcessingTwin_delete } from 'ftdt/commands/MultiProcessingTwin_delete';


import { MultiProcessingTwin_create } from 'ftdt/commands/MultiProcessingTwin_create';


import { MultiProcessingSnapshot_get_filtered } from 'ftdt/commands/MultiProcessingSnapshot_get_filtered';


import { MultiProcessingSnapshot_get } from 'ftdt/commands/MultiProcessingSnapshot_get';


import { MultiProcessingSnapshot_delete } from 'ftdt/commands/MultiProcessingSnapshot_delete';


import { MultiProcessingSnapshot_create } from 'ftdt/commands/MultiProcessingSnapshot_create';


import { MultiProcessingData_get_filtered } from 'ftdt/commands/MultiProcessingData_get_filtered';


import { MultiProcessingData_get } from 'ftdt/commands/MultiProcessingData_get';


import { MachineResult_get_filtered } from 'ftdt/commands/MachineResult_get_filtered';


import { MachineResult_get } from 'ftdt/commands/MachineResult_get';


import { MachineResult_delete } from 'ftdt/commands/MachineResult_delete';


import { MachineResult_create } from 'ftdt/commands/MachineResult_create';


import { MachineData_get_filtered } from 'ftdt/commands/MachineData_get_filtered';


import { MachineData_get } from 'ftdt/commands/MachineData_get';


import { LoadAllVacuumGripperTwinWithIDs } from 'ftdt/commands/LoadAllVacuumGripperTwinWithIDs';


import { LoadAllVacuumGripperSnapshotWithIDs } from 'ftdt/commands/LoadAllVacuumGripperSnapshotWithIDs';


import { LoadAllVacuumGripperDataWithIDs } from 'ftdt/commands/LoadAllVacuumGripperDataWithIDs';


import { LoadAllSuggestionWithIDs } from 'ftdt/commands/LoadAllSuggestionWithIDs';


import { LoadAllSortingLineTwinWithIDs } from 'ftdt/commands/LoadAllSortingLineTwinWithIDs';


import { LoadAllSortingLineSnapshotWithIDs } from 'ftdt/commands/LoadAllSortingLineSnapshotWithIDs';


import { LoadAllSortingLineDataWithIDs } from 'ftdt/commands/LoadAllSortingLineDataWithIDs';


import { LoadAllSimulationServiceWithIDs } from 'ftdt/commands/LoadAllSimulationServiceWithIDs';


import { LoadAllSimulationRunWithIDs } from 'ftdt/commands/LoadAllSimulationRunWithIDs';


import { LoadAllSimulationParametersWithIDs } from 'ftdt/commands/LoadAllSimulationParametersWithIDs';


import { LoadAllSimulatedTwinWithIDs } from 'ftdt/commands/LoadAllSimulatedTwinWithIDs';


import { LoadAllSimulatedActivitySampleWithIDs } from 'ftdt/commands/LoadAllSimulatedActivitySampleWithIDs';


import { LoadAllSimPackageWithIDs } from 'ftdt/commands/LoadAllSimPackageWithIDs';


import { LoadAllOptimizationServiceWithIDs } from 'ftdt/commands/LoadAllOptimizationServiceWithIDs';


import { LoadAllOptimizationRequestWithIDs } from 'ftdt/commands/LoadAllOptimizationRequestWithIDs';


import { LoadAllMultiProcessingTwinWithIDs } from 'ftdt/commands/LoadAllMultiProcessingTwinWithIDs';


import { LoadAllMultiProcessingSnapshotWithIDs } from 'ftdt/commands/LoadAllMultiProcessingSnapshotWithIDs';


import { LoadAllMultiProcessingDataWithIDs } from 'ftdt/commands/LoadAllMultiProcessingDataWithIDs';


import { LoadAllMachineResultWithIDs } from 'ftdt/commands/LoadAllMachineResultWithIDs';


import { LoadAllMachineDataWithIDs } from 'ftdt/commands/LoadAllMachineDataWithIDs';


import { LoadAllHighBayTwinWithIDs } from 'ftdt/commands/LoadAllHighBayTwinWithIDs';


import { LoadAllHighBaySnapshotWithIDs } from 'ftdt/commands/LoadAllHighBaySnapshotWithIDs';


import { LoadAllHighBayDataWithIDs } from 'ftdt/commands/LoadAllHighBayDataWithIDs';


import { LoadAllConveyorBeltTwinWithIDs } from 'ftdt/commands/LoadAllConveyorBeltTwinWithIDs';


import { LoadAllConveyorBeltSnapshotWithIDs } from 'ftdt/commands/LoadAllConveyorBeltSnapshotWithIDs';


import { LoadAllConveyorBeltDataWithIDs } from 'ftdt/commands/LoadAllConveyorBeltDataWithIDs';


import { LoadAllActivitySampleWithIDs } from 'ftdt/commands/LoadAllActivitySampleWithIDs';


import { HighBayTwin_get_filtered } from 'ftdt/commands/HighBayTwin_get_filtered';


import { HighBayTwin_get } from 'ftdt/commands/HighBayTwin_get';


import { HighBayTwin_delete } from 'ftdt/commands/HighBayTwin_delete';


import { HighBayTwin_create } from 'ftdt/commands/HighBayTwin_create';


import { HighBaySnapshot_get_filtered } from 'ftdt/commands/HighBaySnapshot_get_filtered';


import { HighBaySnapshot_get } from 'ftdt/commands/HighBaySnapshot_get';


import { HighBaySnapshot_delete } from 'ftdt/commands/HighBaySnapshot_delete';


import { HighBaySnapshot_create } from 'ftdt/commands/HighBaySnapshot_create';


import { HighBayData_get_filtered } from 'ftdt/commands/HighBayData_get_filtered';


import { HighBayData_get } from 'ftdt/commands/HighBayData_get';


import { GetFreeGemIdRequest } from 'ftdt/commands/GetFreeGemIdRequest';


import { ConveyorBeltTwin_get_filtered } from 'ftdt/commands/ConveyorBeltTwin_get_filtered';


import { ConveyorBeltTwin_get } from 'ftdt/commands/ConveyorBeltTwin_get';


import { ConveyorBeltTwin_delete } from 'ftdt/commands/ConveyorBeltTwin_delete';


import { ConveyorBeltTwin_create } from 'ftdt/commands/ConveyorBeltTwin_create';


import { ConveyorBeltSnapshot_get_filtered } from 'ftdt/commands/ConveyorBeltSnapshot_get_filtered';


import { ConveyorBeltSnapshot_get } from 'ftdt/commands/ConveyorBeltSnapshot_get';


import { ConveyorBeltSnapshot_delete } from 'ftdt/commands/ConveyorBeltSnapshot_delete';


import { ConveyorBeltSnapshot_create } from 'ftdt/commands/ConveyorBeltSnapshot_create';


import { ConveyorBeltData_get_filtered } from 'ftdt/commands/ConveyorBeltData_get_filtered';


import { ConveyorBeltData_get } from 'ftdt/commands/ConveyorBeltData_get';


import { ActivitySample_get_filtered } from 'ftdt/commands/ActivitySample_get_filtered';


import { ActivitySample_get } from 'ftdt/commands/ActivitySample_get';


import { ActivitySample_delete } from 'ftdt/commands/ActivitySample_delete';


import { ActivitySample_create } from 'ftdt/commands/ActivitySample_create';


import { VacuumGripperTwinCommandObserver } from 'ftdt/client/VacuumGripperTwinCommandObserver';


import { VacuumGripperSnapshotCommandObserver } from 'ftdt/client/VacuumGripperSnapshotCommandObserver';


import { SuggestionCommandObserver } from 'ftdt/client/SuggestionCommandObserver';


import { SortingLineTwinCommandObserver } from 'ftdt/client/SortingLineTwinCommandObserver';


import { SortingLineSnapshotCommandObserver } from 'ftdt/client/SortingLineSnapshotCommandObserver';


import { SimulationServiceCommandObserver } from 'ftdt/client/SimulationServiceCommandObserver';


import { SimulationRunCommandObserver } from 'ftdt/client/SimulationRunCommandObserver';


import { SimulationParametersCommandObserver } from 'ftdt/client/SimulationParametersCommandObserver';


import { SimulatedTwinCommandObserver } from 'ftdt/client/SimulatedTwinCommandObserver';


import { SimulatedActivitySampleCommandObserver } from 'ftdt/client/SimulatedActivitySampleCommandObserver';


import { SimPackageCommandObserver } from 'ftdt/client/SimPackageCommandObserver';


import { OptimizationServiceCommandObserver } from 'ftdt/client/OptimizationServiceCommandObserver';


import { OptimizationRequestCommandObserver } from 'ftdt/client/OptimizationRequestCommandObserver';


import { MultiProcessingTwinCommandObserver } from 'ftdt/client/MultiProcessingTwinCommandObserver';


import { MultiProcessingSnapshotCommandObserver } from 'ftdt/client/MultiProcessingSnapshotCommandObserver';


import { MachineResultCommandObserver } from 'ftdt/client/MachineResultCommandObserver';


import { HighBayTwinCommandObserver } from 'ftdt/client/HighBayTwinCommandObserver';


import { HighBaySnapshotCommandObserver } from 'ftdt/client/HighBaySnapshotCommandObserver';


import { ConveyorBeltTwinCommandObserver } from 'ftdt/client/ConveyorBeltTwinCommandObserver';


import { ConveyorBeltSnapshotCommandObserver } from 'ftdt/client/ConveyorBeltSnapshotCommandObserver';


import { ActivitySampleCommandObserver } from 'ftdt/client/ActivitySampleCommandObserver';


import { Suggestion } from 'ftdt/Suggestion';


import { MachineResult } from 'ftdt/MachineResult';

