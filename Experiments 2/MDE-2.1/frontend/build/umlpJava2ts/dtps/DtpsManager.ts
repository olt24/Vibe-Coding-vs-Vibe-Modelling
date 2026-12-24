/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { LoadResult } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export abstract class DtpsManager {
    dtpsObservers: IUMLPList<DtpsObserver>;

    static instance: DtpsManager = null;

    public static initMe(dtpsManager: DtpsManager) {
        DtpsManager.instance = dtpsManager;
    }

    public static getSingleton(): DtpsManager {
        if (DtpsManager.instance == null){
            throw Object.defineProperty(new Error("Initialize this instance using a concrete implementation of DtpsManager."), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.UnsupportedOperationException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        return DtpsManager.instance;
    }

    static setInstance(instance: DtpsManager) {
        DtpsManager.instance = instance;
        DtpsBaseClassObjectMapper.init();
        DtpsCommandObjectMapper.init();
    }

    public static async getFreeGemId(): Promise<number> {
        return await DtpsManager.getSingleton()._doGetFreeGemId();
    }

    abstract _doGetFreeGemId(): Promise<number>;

    public static TESTING_clearCache() {
        DtpsManager.getSingleton()._TESTING_clearCache();
    }

    abstract _TESTING_clearCache();

    public static async addObserver(obs: DtpsObserver) {
        await DtpsManager.getSingleton()._addObserver(obs);
    }

    public async _addObserver(obs: DtpsObserver) {
        await this.dtpsObservers.add(obs);
    }

    public static async removeObserver(obs: DtpsObserver): Promise<boolean> {
        return await DtpsManager.getSingleton()._removeObserver(obs);
    }

    public async _removeObserver(obs: DtpsObserver): Promise<boolean> {
        return await this.dtpsObservers.removeElement(obs);
    }

    public abstract errorNotificationScope(): NotificationScope;

    public static async createGlobalStatsGem(gemId: number): Promise<Gem<GlobalStats>> {
        return await DtpsManager.getSingleton()._doCreateGlobalStatsGem(gemId);
    }

    async _doCreateGlobalStatsGem(gemId: number): Promise<Gem<GlobalStats>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (GlobalStats | null) = await this._doGlobalStatsOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getGlobalStatsSure(gemId: number): Promise<GlobalStats> {
        return await DtpsManager.getSingleton()._doGetGlobalStatsSure(gemId);
    }

    abstract _doGetGlobalStatsSure(gemId: number): Promise<GlobalStats>;

    public static isLoadedGlobalStats(gemId: number): boolean {
        return DtpsManager.getSingleton()._isLoadedGlobalStats(gemId);
    }

    abstract _isLoadedGlobalStats(gemId: number): boolean;

    public static async globalStatsOpt(gemId: number): Promise<(GlobalStats | null)> {
        return await DtpsManager.getSingleton()._doGlobalStatsOpt(gemId);
    }

    abstract _doGlobalStatsOpt(gemId: number): Promise<(GlobalStats | null)>;

    public static async getGlobalStatsList(): Promise<GemList<GlobalStats>> {
        return await DtpsManager.getSingleton()._doGetGlobalStatsList();
    }

    abstract _doGetGlobalStatsList(): Promise<GemList<GlobalStats>>;

    public static async getFilteredGlobalStatsList(filter: string): Promise<GemList<GlobalStats>> {
        return await DtpsManager.getSingleton()._doGetFilteredGlobalStatsList(filter);
    }

    abstract _doGetFilteredGlobalStatsList(filter: string): Promise<GemList<GlobalStats>>;

    public static async loadAllGlobalStatsWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<GlobalStats>> {
        return await DtpsManager.getSingleton()._doLoadAllGlobalStatsWithIDs(gemIDs);
    }

    abstract _doLoadAllGlobalStatsWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<GlobalStats>>;

    public static globalStatsBuilderFromId(gemId: number): GlobalStatsBuilder {
        return DtpsManager.getSingleton()._doGlobalStatsBuilderFromId(gemId);
    }

    abstract _doGlobalStatsBuilderFromId(gemId: number): GlobalStatsBuilder;

    public static async globalStatsBuilder(): Promise<GlobalStatsBuilder> {
        return await DtpsManager.getSingleton()._doGlobalStatsBuilder();
    }

    async _doGlobalStatsBuilder(): Promise<GlobalStatsBuilder> {
        return DtpsManager.getSingleton()._doGlobalStatsBuilderFromId((await this._doGetFreeGemId()));
    }

    public static globalStatsDeSerBuilder(): GlobalStatsDeSerBuilder {
        return DtpsManager.getSingleton()._doGlobalStatsDeSerBuilder();
    }

    abstract _doGlobalStatsDeSerBuilder(): GlobalStatsDeSerBuilder;

    public static async deleteGlobalStats$java_lang_Long(gemId: number): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteGlobalStats$java_lang_Long(gemId);
    }

    async _doDeleteGlobalStats$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteGlobalStats$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteGlobalStats$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteGlobalStats$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteGlobalStats(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await DtpsManager.deleteGlobalStats$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await DtpsManager.deleteGlobalStats$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteGlobalStats$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteGlobalStats(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteGlobalStats$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteGlobalStats$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addGlobalStats(globalStats: GlobalStats) {
        await DtpsManager.getSingleton()._doAddGlobalStats(globalStats);
    }

    async _doAddGlobalStats(o: GlobalStats) {
        await this._doAddWithScopeGlobalStats(o, NotificationScope.ALL);
    }

    public static async addWithScopeGlobalStats(globalStats: GlobalStats, scope: NotificationScope) {
        await DtpsManager.getSingleton()._doAddWithScopeGlobalStats(globalStats, scope);
    }

    abstract _doAddWithScopeGlobalStats(o: GlobalStats, scope: NotificationScope);

    public static async createMonitoringMachineGem(gemId: number): Promise<Gem<MonitoringMachine>> {
        return await DtpsManager.getSingleton()._doCreateMonitoringMachineGem(gemId);
    }

    async _doCreateMonitoringMachineGem(gemId: number): Promise<Gem<MonitoringMachine>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (MonitoringMachine | null) = await this._doMonitoringMachineOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getMonitoringMachineSure(gemId: number): Promise<MonitoringMachine> {
        return await DtpsManager.getSingleton()._doGetMonitoringMachineSure(gemId);
    }

    abstract _doGetMonitoringMachineSure(gemId: number): Promise<MonitoringMachine>;

    public static isLoadedMonitoringMachine(gemId: number): boolean {
        return DtpsManager.getSingleton()._isLoadedMonitoringMachine(gemId);
    }

    abstract _isLoadedMonitoringMachine(gemId: number): boolean;

    public static async monitoringMachineOpt(gemId: number): Promise<(MonitoringMachine | null)> {
        return await DtpsManager.getSingleton()._doMonitoringMachineOpt(gemId);
    }

    abstract _doMonitoringMachineOpt(gemId: number): Promise<(MonitoringMachine | null)>;

    public static async getMonitoringMachineList(): Promise<GemList<MonitoringMachine>> {
        return await DtpsManager.getSingleton()._doGetMonitoringMachineList();
    }

    abstract _doGetMonitoringMachineList(): Promise<GemList<MonitoringMachine>>;

    public static async getFilteredMonitoringMachineList(filter: string): Promise<GemList<MonitoringMachine>> {
        return await DtpsManager.getSingleton()._doGetFilteredMonitoringMachineList(filter);
    }

    abstract _doGetFilteredMonitoringMachineList(filter: string): Promise<GemList<MonitoringMachine>>;

    public static async loadAllMonitoringMachineWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringMachine>> {
        return await DtpsManager.getSingleton()._doLoadAllMonitoringMachineWithIDs(gemIDs);
    }

    abstract _doLoadAllMonitoringMachineWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringMachine>>;

    public static async createMonitoringSortingLineGem(gemId: number): Promise<Gem<MonitoringSortingLine>> {
        return await DtpsManager.getSingleton()._doCreateMonitoringSortingLineGem(gemId);
    }

    async _doCreateMonitoringSortingLineGem(gemId: number): Promise<Gem<MonitoringSortingLine>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (MonitoringSortingLine | null) = await this._doMonitoringSortingLineOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getMonitoringSortingLineSure(gemId: number): Promise<MonitoringSortingLine> {
        return await DtpsManager.getSingleton()._doGetMonitoringSortingLineSure(gemId);
    }

    abstract _doGetMonitoringSortingLineSure(gemId: number): Promise<MonitoringSortingLine>;

    public static isLoadedMonitoringSortingLine(gemId: number): boolean {
        return DtpsManager.getSingleton()._isLoadedMonitoringSortingLine(gemId);
    }

    abstract _isLoadedMonitoringSortingLine(gemId: number): boolean;

    public static async monitoringSortingLineOpt(gemId: number): Promise<(MonitoringSortingLine | null)> {
        return await DtpsManager.getSingleton()._doMonitoringSortingLineOpt(gemId);
    }

    abstract _doMonitoringSortingLineOpt(gemId: number): Promise<(MonitoringSortingLine | null)>;

    public static async getMonitoringSortingLineList(): Promise<GemList<MonitoringSortingLine>> {
        return await DtpsManager.getSingleton()._doGetMonitoringSortingLineList();
    }

    abstract _doGetMonitoringSortingLineList(): Promise<GemList<MonitoringSortingLine>>;

    public static async getFilteredMonitoringSortingLineList(filter: string): Promise<GemList<MonitoringSortingLine>> {
        return await DtpsManager.getSingleton()._doGetFilteredMonitoringSortingLineList(filter);
    }

    abstract _doGetFilteredMonitoringSortingLineList(filter: string): Promise<GemList<MonitoringSortingLine>>;

    public static async loadAllMonitoringSortingLineWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringSortingLine>> {
        return await DtpsManager.getSingleton()._doLoadAllMonitoringSortingLineWithIDs(gemIDs);
    }

    abstract _doLoadAllMonitoringSortingLineWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringSortingLine>>;

    public static monitoringSortingLineBuilderFromId(gemId: number): MonitoringSortingLineBuilder {
        return DtpsManager.getSingleton()._doMonitoringSortingLineBuilderFromId(gemId);
    }

    abstract _doMonitoringSortingLineBuilderFromId(gemId: number): MonitoringSortingLineBuilder;

    public static async monitoringSortingLineBuilder(): Promise<MonitoringSortingLineBuilder> {
        return await DtpsManager.getSingleton()._doMonitoringSortingLineBuilder();
    }

    async _doMonitoringSortingLineBuilder(): Promise<MonitoringSortingLineBuilder> {
        return DtpsManager.getSingleton()._doMonitoringSortingLineBuilderFromId((await this._doGetFreeGemId()));
    }

    public static monitoringSortingLineDeSerBuilder(): MonitoringSortingLineDeSerBuilder {
        return DtpsManager.getSingleton()._doMonitoringSortingLineDeSerBuilder();
    }

    abstract _doMonitoringSortingLineDeSerBuilder(): MonitoringSortingLineDeSerBuilder;

    public static async deleteMonitoringSortingLine$java_lang_Long(gemId: number): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteMonitoringSortingLine$java_lang_Long(gemId);
    }

    async _doDeleteMonitoringSortingLine$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteMonitoringSortingLine$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteMonitoringSortingLine$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteMonitoringSortingLine$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteMonitoringSortingLine(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await DtpsManager.deleteMonitoringSortingLine$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await DtpsManager.deleteMonitoringSortingLine$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteMonitoringSortingLine$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteMonitoringSortingLine(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteMonitoringSortingLine$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteMonitoringSortingLine$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addMonitoringSortingLine(monitoringSortingLine: MonitoringSortingLine) {
        await DtpsManager.getSingleton()._doAddMonitoringSortingLine(monitoringSortingLine);
    }

    async _doAddMonitoringSortingLine(o: MonitoringSortingLine) {
        await this._doAddWithScopeMonitoringSortingLine(o, NotificationScope.ALL);
    }

    public static async addWithScopeMonitoringSortingLine(monitoringSortingLine: MonitoringSortingLine, scope: NotificationScope) {
        await DtpsManager.getSingleton()._doAddWithScopeMonitoringSortingLine(monitoringSortingLine, scope);
    }

    abstract _doAddWithScopeMonitoringSortingLine(o: MonitoringSortingLine, scope: NotificationScope);

    public static async createMonitoringVacuumGripperGem(gemId: number): Promise<Gem<MonitoringVacuumGripper>> {
        return await DtpsManager.getSingleton()._doCreateMonitoringVacuumGripperGem(gemId);
    }

    async _doCreateMonitoringVacuumGripperGem(gemId: number): Promise<Gem<MonitoringVacuumGripper>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (MonitoringVacuumGripper | null) = await this._doMonitoringVacuumGripperOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getMonitoringVacuumGripperSure(gemId: number): Promise<MonitoringVacuumGripper> {
        return await DtpsManager.getSingleton()._doGetMonitoringVacuumGripperSure(gemId);
    }

    abstract _doGetMonitoringVacuumGripperSure(gemId: number): Promise<MonitoringVacuumGripper>;

    public static isLoadedMonitoringVacuumGripper(gemId: number): boolean {
        return DtpsManager.getSingleton()._isLoadedMonitoringVacuumGripper(gemId);
    }

    abstract _isLoadedMonitoringVacuumGripper(gemId: number): boolean;

    public static async monitoringVacuumGripperOpt(gemId: number): Promise<(MonitoringVacuumGripper | null)> {
        return await DtpsManager.getSingleton()._doMonitoringVacuumGripperOpt(gemId);
    }

    abstract _doMonitoringVacuumGripperOpt(gemId: number): Promise<(MonitoringVacuumGripper | null)>;

    public static async getMonitoringVacuumGripperList(): Promise<GemList<MonitoringVacuumGripper>> {
        return await DtpsManager.getSingleton()._doGetMonitoringVacuumGripperList();
    }

    abstract _doGetMonitoringVacuumGripperList(): Promise<GemList<MonitoringVacuumGripper>>;

    public static async getFilteredMonitoringVacuumGripperList(filter: string): Promise<GemList<MonitoringVacuumGripper>> {
        return await DtpsManager.getSingleton()._doGetFilteredMonitoringVacuumGripperList(filter);
    }

    abstract _doGetFilteredMonitoringVacuumGripperList(filter: string): Promise<GemList<MonitoringVacuumGripper>>;

    public static async loadAllMonitoringVacuumGripperWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringVacuumGripper>> {
        return await DtpsManager.getSingleton()._doLoadAllMonitoringVacuumGripperWithIDs(gemIDs);
    }

    abstract _doLoadAllMonitoringVacuumGripperWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringVacuumGripper>>;

    public static monitoringVacuumGripperBuilderFromId(gemId: number): MonitoringVacuumGripperBuilder {
        return DtpsManager.getSingleton()._doMonitoringVacuumGripperBuilderFromId(gemId);
    }

    abstract _doMonitoringVacuumGripperBuilderFromId(gemId: number): MonitoringVacuumGripperBuilder;

    public static async monitoringVacuumGripperBuilder(): Promise<MonitoringVacuumGripperBuilder> {
        return await DtpsManager.getSingleton()._doMonitoringVacuumGripperBuilder();
    }

    async _doMonitoringVacuumGripperBuilder(): Promise<MonitoringVacuumGripperBuilder> {
        return DtpsManager.getSingleton()._doMonitoringVacuumGripperBuilderFromId((await this._doGetFreeGemId()));
    }

    public static monitoringVacuumGripperDeSerBuilder(): MonitoringVacuumGripperDeSerBuilder {
        return DtpsManager.getSingleton()._doMonitoringVacuumGripperDeSerBuilder();
    }

    abstract _doMonitoringVacuumGripperDeSerBuilder(): MonitoringVacuumGripperDeSerBuilder;

    public static async deleteMonitoringVacuumGripper$java_lang_Long(gemId: number): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteMonitoringVacuumGripper$java_lang_Long(gemId);
    }

    async _doDeleteMonitoringVacuumGripper$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteMonitoringVacuumGripper$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteMonitoringVacuumGripper$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteMonitoringVacuumGripper$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteMonitoringVacuumGripper(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await DtpsManager.deleteMonitoringVacuumGripper$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await DtpsManager.deleteMonitoringVacuumGripper$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteMonitoringVacuumGripper$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteMonitoringVacuumGripper(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteMonitoringVacuumGripper$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteMonitoringVacuumGripper$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addMonitoringVacuumGripper(monitoringVacuumGripper: MonitoringVacuumGripper) {
        await DtpsManager.getSingleton()._doAddMonitoringVacuumGripper(monitoringVacuumGripper);
    }

    async _doAddMonitoringVacuumGripper(o: MonitoringVacuumGripper) {
        await this._doAddWithScopeMonitoringVacuumGripper(o, NotificationScope.ALL);
    }

    public static async addWithScopeMonitoringVacuumGripper(monitoringVacuumGripper: MonitoringVacuumGripper, scope: NotificationScope) {
        await DtpsManager.getSingleton()._doAddWithScopeMonitoringVacuumGripper(monitoringVacuumGripper, scope);
    }

    abstract _doAddWithScopeMonitoringVacuumGripper(o: MonitoringVacuumGripper, scope: NotificationScope);

    public static async createMonitoringConveyorBeltGem(gemId: number): Promise<Gem<MonitoringConveyorBelt>> {
        return await DtpsManager.getSingleton()._doCreateMonitoringConveyorBeltGem(gemId);
    }

    async _doCreateMonitoringConveyorBeltGem(gemId: number): Promise<Gem<MonitoringConveyorBelt>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (MonitoringConveyorBelt | null) = await this._doMonitoringConveyorBeltOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getMonitoringConveyorBeltSure(gemId: number): Promise<MonitoringConveyorBelt> {
        return await DtpsManager.getSingleton()._doGetMonitoringConveyorBeltSure(gemId);
    }

    abstract _doGetMonitoringConveyorBeltSure(gemId: number): Promise<MonitoringConveyorBelt>;

    public static isLoadedMonitoringConveyorBelt(gemId: number): boolean {
        return DtpsManager.getSingleton()._isLoadedMonitoringConveyorBelt(gemId);
    }

    abstract _isLoadedMonitoringConveyorBelt(gemId: number): boolean;

    public static async monitoringConveyorBeltOpt(gemId: number): Promise<(MonitoringConveyorBelt | null)> {
        return await DtpsManager.getSingleton()._doMonitoringConveyorBeltOpt(gemId);
    }

    abstract _doMonitoringConveyorBeltOpt(gemId: number): Promise<(MonitoringConveyorBelt | null)>;

    public static async getMonitoringConveyorBeltList(): Promise<GemList<MonitoringConveyorBelt>> {
        return await DtpsManager.getSingleton()._doGetMonitoringConveyorBeltList();
    }

    abstract _doGetMonitoringConveyorBeltList(): Promise<GemList<MonitoringConveyorBelt>>;

    public static async getFilteredMonitoringConveyorBeltList(filter: string): Promise<GemList<MonitoringConveyorBelt>> {
        return await DtpsManager.getSingleton()._doGetFilteredMonitoringConveyorBeltList(filter);
    }

    abstract _doGetFilteredMonitoringConveyorBeltList(filter: string): Promise<GemList<MonitoringConveyorBelt>>;

    public static async loadAllMonitoringConveyorBeltWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringConveyorBelt>> {
        return await DtpsManager.getSingleton()._doLoadAllMonitoringConveyorBeltWithIDs(gemIDs);
    }

    abstract _doLoadAllMonitoringConveyorBeltWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringConveyorBelt>>;

    public static monitoringConveyorBeltBuilderFromId(gemId: number): MonitoringConveyorBeltBuilder {
        return DtpsManager.getSingleton()._doMonitoringConveyorBeltBuilderFromId(gemId);
    }

    abstract _doMonitoringConveyorBeltBuilderFromId(gemId: number): MonitoringConveyorBeltBuilder;

    public static async monitoringConveyorBeltBuilder(): Promise<MonitoringConveyorBeltBuilder> {
        return await DtpsManager.getSingleton()._doMonitoringConveyorBeltBuilder();
    }

    async _doMonitoringConveyorBeltBuilder(): Promise<MonitoringConveyorBeltBuilder> {
        return DtpsManager.getSingleton()._doMonitoringConveyorBeltBuilderFromId((await this._doGetFreeGemId()));
    }

    public static monitoringConveyorBeltDeSerBuilder(): MonitoringConveyorBeltDeSerBuilder {
        return DtpsManager.getSingleton()._doMonitoringConveyorBeltDeSerBuilder();
    }

    abstract _doMonitoringConveyorBeltDeSerBuilder(): MonitoringConveyorBeltDeSerBuilder;

    public static async deleteMonitoringConveyorBelt$java_lang_Long(gemId: number): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteMonitoringConveyorBelt$java_lang_Long(gemId);
    }

    async _doDeleteMonitoringConveyorBelt$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteMonitoringConveyorBelt$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteMonitoringConveyorBelt$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteMonitoringConveyorBelt$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteMonitoringConveyorBelt(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await DtpsManager.deleteMonitoringConveyorBelt$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await DtpsManager.deleteMonitoringConveyorBelt$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteMonitoringConveyorBelt$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteMonitoringConveyorBelt(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteMonitoringConveyorBelt$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteMonitoringConveyorBelt$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addMonitoringConveyorBelt(monitoringConveyorBelt: MonitoringConveyorBelt) {
        await DtpsManager.getSingleton()._doAddMonitoringConveyorBelt(monitoringConveyorBelt);
    }

    async _doAddMonitoringConveyorBelt(o: MonitoringConveyorBelt) {
        await this._doAddWithScopeMonitoringConveyorBelt(o, NotificationScope.ALL);
    }

    public static async addWithScopeMonitoringConveyorBelt(monitoringConveyorBelt: MonitoringConveyorBelt, scope: NotificationScope) {
        await DtpsManager.getSingleton()._doAddWithScopeMonitoringConveyorBelt(monitoringConveyorBelt, scope);
    }

    abstract _doAddWithScopeMonitoringConveyorBelt(o: MonitoringConveyorBelt, scope: NotificationScope);

    public static async createMonitoringMultiProcessingGem(gemId: number): Promise<Gem<MonitoringMultiProcessing>> {
        return await DtpsManager.getSingleton()._doCreateMonitoringMultiProcessingGem(gemId);
    }

    async _doCreateMonitoringMultiProcessingGem(gemId: number): Promise<Gem<MonitoringMultiProcessing>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (MonitoringMultiProcessing | null) = await this._doMonitoringMultiProcessingOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getMonitoringMultiProcessingSure(gemId: number): Promise<MonitoringMultiProcessing> {
        return await DtpsManager.getSingleton()._doGetMonitoringMultiProcessingSure(gemId);
    }

    abstract _doGetMonitoringMultiProcessingSure(gemId: number): Promise<MonitoringMultiProcessing>;

    public static isLoadedMonitoringMultiProcessing(gemId: number): boolean {
        return DtpsManager.getSingleton()._isLoadedMonitoringMultiProcessing(gemId);
    }

    abstract _isLoadedMonitoringMultiProcessing(gemId: number): boolean;

    public static async monitoringMultiProcessingOpt(gemId: number): Promise<(MonitoringMultiProcessing | null)> {
        return await DtpsManager.getSingleton()._doMonitoringMultiProcessingOpt(gemId);
    }

    abstract _doMonitoringMultiProcessingOpt(gemId: number): Promise<(MonitoringMultiProcessing | null)>;

    public static async getMonitoringMultiProcessingList(): Promise<GemList<MonitoringMultiProcessing>> {
        return await DtpsManager.getSingleton()._doGetMonitoringMultiProcessingList();
    }

    abstract _doGetMonitoringMultiProcessingList(): Promise<GemList<MonitoringMultiProcessing>>;

    public static async getFilteredMonitoringMultiProcessingList(filter: string): Promise<GemList<MonitoringMultiProcessing>> {
        return await DtpsManager.getSingleton()._doGetFilteredMonitoringMultiProcessingList(filter);
    }

    abstract _doGetFilteredMonitoringMultiProcessingList(filter: string): Promise<GemList<MonitoringMultiProcessing>>;

    public static async loadAllMonitoringMultiProcessingWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringMultiProcessing>> {
        return await DtpsManager.getSingleton()._doLoadAllMonitoringMultiProcessingWithIDs(gemIDs);
    }

    abstract _doLoadAllMonitoringMultiProcessingWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringMultiProcessing>>;

    public static monitoringMultiProcessingBuilderFromId(gemId: number): MonitoringMultiProcessingBuilder {
        return DtpsManager.getSingleton()._doMonitoringMultiProcessingBuilderFromId(gemId);
    }

    abstract _doMonitoringMultiProcessingBuilderFromId(gemId: number): MonitoringMultiProcessingBuilder;

    public static async monitoringMultiProcessingBuilder(): Promise<MonitoringMultiProcessingBuilder> {
        return await DtpsManager.getSingleton()._doMonitoringMultiProcessingBuilder();
    }

    async _doMonitoringMultiProcessingBuilder(): Promise<MonitoringMultiProcessingBuilder> {
        return DtpsManager.getSingleton()._doMonitoringMultiProcessingBuilderFromId((await this._doGetFreeGemId()));
    }

    public static monitoringMultiProcessingDeSerBuilder(): MonitoringMultiProcessingDeSerBuilder {
        return DtpsManager.getSingleton()._doMonitoringMultiProcessingDeSerBuilder();
    }

    abstract _doMonitoringMultiProcessingDeSerBuilder(): MonitoringMultiProcessingDeSerBuilder;

    public static async deleteMonitoringMultiProcessing$java_lang_Long(gemId: number): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteMonitoringMultiProcessing$java_lang_Long(gemId);
    }

    async _doDeleteMonitoringMultiProcessing$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteMonitoringMultiProcessing$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteMonitoringMultiProcessing$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteMonitoringMultiProcessing$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteMonitoringMultiProcessing(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await DtpsManager.deleteMonitoringMultiProcessing$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await DtpsManager.deleteMonitoringMultiProcessing$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteMonitoringMultiProcessing$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteMonitoringMultiProcessing(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteMonitoringMultiProcessing$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteMonitoringMultiProcessing$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addMonitoringMultiProcessing(monitoringMultiProcessing: MonitoringMultiProcessing) {
        await DtpsManager.getSingleton()._doAddMonitoringMultiProcessing(monitoringMultiProcessing);
    }

    async _doAddMonitoringMultiProcessing(o: MonitoringMultiProcessing) {
        await this._doAddWithScopeMonitoringMultiProcessing(o, NotificationScope.ALL);
    }

    public static async addWithScopeMonitoringMultiProcessing(monitoringMultiProcessing: MonitoringMultiProcessing, scope: NotificationScope) {
        await DtpsManager.getSingleton()._doAddWithScopeMonitoringMultiProcessing(monitoringMultiProcessing, scope);
    }

    abstract _doAddWithScopeMonitoringMultiProcessing(o: MonitoringMultiProcessing, scope: NotificationScope);

    public static async createMonitoringHighBayGem(gemId: number): Promise<Gem<MonitoringHighBay>> {
        return await DtpsManager.getSingleton()._doCreateMonitoringHighBayGem(gemId);
    }

    async _doCreateMonitoringHighBayGem(gemId: number): Promise<Gem<MonitoringHighBay>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (MonitoringHighBay | null) = await this._doMonitoringHighBayOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getMonitoringHighBaySure(gemId: number): Promise<MonitoringHighBay> {
        return await DtpsManager.getSingleton()._doGetMonitoringHighBaySure(gemId);
    }

    abstract _doGetMonitoringHighBaySure(gemId: number): Promise<MonitoringHighBay>;

    public static isLoadedMonitoringHighBay(gemId: number): boolean {
        return DtpsManager.getSingleton()._isLoadedMonitoringHighBay(gemId);
    }

    abstract _isLoadedMonitoringHighBay(gemId: number): boolean;

    public static async monitoringHighBayOpt(gemId: number): Promise<(MonitoringHighBay | null)> {
        return await DtpsManager.getSingleton()._doMonitoringHighBayOpt(gemId);
    }

    abstract _doMonitoringHighBayOpt(gemId: number): Promise<(MonitoringHighBay | null)>;

    public static async getMonitoringHighBayList(): Promise<GemList<MonitoringHighBay>> {
        return await DtpsManager.getSingleton()._doGetMonitoringHighBayList();
    }

    abstract _doGetMonitoringHighBayList(): Promise<GemList<MonitoringHighBay>>;

    public static async getFilteredMonitoringHighBayList(filter: string): Promise<GemList<MonitoringHighBay>> {
        return await DtpsManager.getSingleton()._doGetFilteredMonitoringHighBayList(filter);
    }

    abstract _doGetFilteredMonitoringHighBayList(filter: string): Promise<GemList<MonitoringHighBay>>;

    public static async loadAllMonitoringHighBayWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringHighBay>> {
        return await DtpsManager.getSingleton()._doLoadAllMonitoringHighBayWithIDs(gemIDs);
    }

    abstract _doLoadAllMonitoringHighBayWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MonitoringHighBay>>;

    public static monitoringHighBayBuilderFromId(gemId: number): MonitoringHighBayBuilder {
        return DtpsManager.getSingleton()._doMonitoringHighBayBuilderFromId(gemId);
    }

    abstract _doMonitoringHighBayBuilderFromId(gemId: number): MonitoringHighBayBuilder;

    public static async monitoringHighBayBuilder(): Promise<MonitoringHighBayBuilder> {
        return await DtpsManager.getSingleton()._doMonitoringHighBayBuilder();
    }

    async _doMonitoringHighBayBuilder(): Promise<MonitoringHighBayBuilder> {
        return DtpsManager.getSingleton()._doMonitoringHighBayBuilderFromId((await this._doGetFreeGemId()));
    }

    public static monitoringHighBayDeSerBuilder(): MonitoringHighBayDeSerBuilder {
        return DtpsManager.getSingleton()._doMonitoringHighBayDeSerBuilder();
    }

    abstract _doMonitoringHighBayDeSerBuilder(): MonitoringHighBayDeSerBuilder;

    public static async deleteMonitoringHighBay$java_lang_Long(gemId: number): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteMonitoringHighBay$java_lang_Long(gemId);
    }

    async _doDeleteMonitoringHighBay$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteMonitoringHighBay$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteMonitoringHighBay$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteMonitoringHighBay$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteMonitoringHighBay(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await DtpsManager.deleteMonitoringHighBay$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await DtpsManager.deleteMonitoringHighBay$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteMonitoringHighBay$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteMonitoringHighBay(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteMonitoringHighBay$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteMonitoringHighBay$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addMonitoringHighBay(monitoringHighBay: MonitoringHighBay) {
        await DtpsManager.getSingleton()._doAddMonitoringHighBay(monitoringHighBay);
    }

    async _doAddMonitoringHighBay(o: MonitoringHighBay) {
        await this._doAddWithScopeMonitoringHighBay(o, NotificationScope.ALL);
    }

    public static async addWithScopeMonitoringHighBay(monitoringHighBay: MonitoringHighBay, scope: NotificationScope) {
        await DtpsManager.getSingleton()._doAddWithScopeMonitoringHighBay(monitoringHighBay, scope);
    }

    abstract _doAddWithScopeMonitoringHighBay(o: MonitoringHighBay, scope: NotificationScope);

    public static async createSimulationGem(gemId: number): Promise<Gem<Simulation>> {
        return await DtpsManager.getSingleton()._doCreateSimulationGem(gemId);
    }

    async _doCreateSimulationGem(gemId: number): Promise<Gem<Simulation>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (Simulation | null) = await this._doSimulationOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSimulationSure(gemId: number): Promise<Simulation> {
        return await DtpsManager.getSingleton()._doGetSimulationSure(gemId);
    }

    abstract _doGetSimulationSure(gemId: number): Promise<Simulation>;

    public static isLoadedSimulation(gemId: number): boolean {
        return DtpsManager.getSingleton()._isLoadedSimulation(gemId);
    }

    abstract _isLoadedSimulation(gemId: number): boolean;

    public static async simulationOpt(gemId: number): Promise<(Simulation | null)> {
        return await DtpsManager.getSingleton()._doSimulationOpt(gemId);
    }

    abstract _doSimulationOpt(gemId: number): Promise<(Simulation | null)>;

    public static async getSimulationList(): Promise<GemList<Simulation>> {
        return await DtpsManager.getSingleton()._doGetSimulationList();
    }

    abstract _doGetSimulationList(): Promise<GemList<Simulation>>;

    public static async getFilteredSimulationList(filter: string): Promise<GemList<Simulation>> {
        return await DtpsManager.getSingleton()._doGetFilteredSimulationList(filter);
    }

    abstract _doGetFilteredSimulationList(filter: string): Promise<GemList<Simulation>>;

    public static async loadAllSimulationWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<Simulation>> {
        return await DtpsManager.getSingleton()._doLoadAllSimulationWithIDs(gemIDs);
    }

    abstract _doLoadAllSimulationWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<Simulation>>;

    public static simulationBuilderFromId(gemId: number): SimulationBuilder {
        return DtpsManager.getSingleton()._doSimulationBuilderFromId(gemId);
    }

    abstract _doSimulationBuilderFromId(gemId: number): SimulationBuilder;

    public static async simulationBuilder(): Promise<SimulationBuilder> {
        return await DtpsManager.getSingleton()._doSimulationBuilder();
    }

    async _doSimulationBuilder(): Promise<SimulationBuilder> {
        return DtpsManager.getSingleton()._doSimulationBuilderFromId((await this._doGetFreeGemId()));
    }

    public static simulationDeSerBuilder(): SimulationDeSerBuilder {
        return DtpsManager.getSingleton()._doSimulationDeSerBuilder();
    }

    abstract _doSimulationDeSerBuilder(): SimulationDeSerBuilder;

    public static async deleteSimulation$java_lang_Long(gemId: number): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSimulation$java_lang_Long(gemId);
    }

    async _doDeleteSimulation$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteSimulation$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteSimulation$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSimulation$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteSimulation(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await DtpsManager.deleteSimulation$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await DtpsManager.deleteSimulation$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteSimulation$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteSimulation(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimulation$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimulation$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addSimulation(simulation: Simulation) {
        await DtpsManager.getSingleton()._doAddSimulation(simulation);
    }

    async _doAddSimulation(o: Simulation) {
        await this._doAddWithScopeSimulation(o, NotificationScope.ALL);
    }

    public static async addWithScopeSimulation(simulation: Simulation, scope: NotificationScope) {
        await DtpsManager.getSingleton()._doAddWithScopeSimulation(simulation, scope);
    }

    abstract _doAddWithScopeSimulation(o: Simulation, scope: NotificationScope);

    public static async createSimulation_Slots(gemId: number, size: number, initialIds: IUMLPList<number>): Promise<GemList<SimMachine>> {
        return await DtpsManager.getSingleton()._doCreateSimulation_Slots(gemId, size, initialIds);
    }

    abstract _doCreateSimulation_Slots(gemId: number, size: number, initialIds: IUMLPList<number>): Promise<GemList<SimMachine>>;

    public static createSimulation_SlotsBuilder(gemListId: number, initialIds: IUMLPList<number>): GemList<SimMachine> {
        return DtpsManager.getSingleton()._doCreateSimulation_SlotsBuilder(gemListId, initialIds);
    }

    abstract _doCreateSimulation_SlotsBuilder(ownerGemID: number, initialIds: IUMLPList<number>): GemList<SimMachine>;

    public static async createSimConfigGem(gemId: number): Promise<Gem<SimConfig>> {
        return await DtpsManager.getSingleton()._doCreateSimConfigGem(gemId);
    }

    async _doCreateSimConfigGem(gemId: number): Promise<Gem<SimConfig>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (SimConfig | null) = await this._doSimConfigOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSimConfigSure(gemId: number): Promise<SimConfig> {
        return await DtpsManager.getSingleton()._doGetSimConfigSure(gemId);
    }

    abstract _doGetSimConfigSure(gemId: number): Promise<SimConfig>;

    public static isLoadedSimConfig(gemId: number): boolean {
        return DtpsManager.getSingleton()._isLoadedSimConfig(gemId);
    }

    abstract _isLoadedSimConfig(gemId: number): boolean;

    public static async simConfigOpt(gemId: number): Promise<(SimConfig | null)> {
        return await DtpsManager.getSingleton()._doSimConfigOpt(gemId);
    }

    abstract _doSimConfigOpt(gemId: number): Promise<(SimConfig | null)>;

    public static async getSimConfigList(): Promise<GemList<SimConfig>> {
        return await DtpsManager.getSingleton()._doGetSimConfigList();
    }

    abstract _doGetSimConfigList(): Promise<GemList<SimConfig>>;

    public static async getFilteredSimConfigList(filter: string): Promise<GemList<SimConfig>> {
        return await DtpsManager.getSingleton()._doGetFilteredSimConfigList(filter);
    }

    abstract _doGetFilteredSimConfigList(filter: string): Promise<GemList<SimConfig>>;

    public static async loadAllSimConfigWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimConfig>> {
        return await DtpsManager.getSingleton()._doLoadAllSimConfigWithIDs(gemIDs);
    }

    abstract _doLoadAllSimConfigWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimConfig>>;

    public static simConfigBuilderFromId(gemId: number): SimConfigBuilder {
        return DtpsManager.getSingleton()._doSimConfigBuilderFromId(gemId);
    }

    abstract _doSimConfigBuilderFromId(gemId: number): SimConfigBuilder;

    public static async simConfigBuilder(): Promise<SimConfigBuilder> {
        return await DtpsManager.getSingleton()._doSimConfigBuilder();
    }

    async _doSimConfigBuilder(): Promise<SimConfigBuilder> {
        return DtpsManager.getSingleton()._doSimConfigBuilderFromId((await this._doGetFreeGemId()));
    }

    public static simConfigDeSerBuilder(): SimConfigDeSerBuilder {
        return DtpsManager.getSingleton()._doSimConfigDeSerBuilder();
    }

    abstract _doSimConfigDeSerBuilder(): SimConfigDeSerBuilder;

    public static async deleteSimConfig$java_lang_Long(gemId: number): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSimConfig$java_lang_Long(gemId);
    }

    async _doDeleteSimConfig$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteSimConfig$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteSimConfig$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSimConfig$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteSimConfig(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await DtpsManager.deleteSimConfig$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await DtpsManager.deleteSimConfig$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteSimConfig$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteSimConfig(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimConfig$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimConfig$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addSimConfig(simConfig: SimConfig) {
        await DtpsManager.getSingleton()._doAddSimConfig(simConfig);
    }

    async _doAddSimConfig(o: SimConfig) {
        await this._doAddWithScopeSimConfig(o, NotificationScope.ALL);
    }

    public static async addWithScopeSimConfig(simConfig: SimConfig, scope: NotificationScope) {
        await DtpsManager.getSingleton()._doAddWithScopeSimConfig(simConfig, scope);
    }

    abstract _doAddWithScopeSimConfig(o: SimConfig, scope: NotificationScope);

    public static async createSimMachineGem(gemId: number): Promise<Gem<SimMachine>> {
        return await DtpsManager.getSingleton()._doCreateSimMachineGem(gemId);
    }

    async _doCreateSimMachineGem(gemId: number): Promise<Gem<SimMachine>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (SimMachine | null) = await this._doSimMachineOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSimMachineSure(gemId: number): Promise<SimMachine> {
        return await DtpsManager.getSingleton()._doGetSimMachineSure(gemId);
    }

    abstract _doGetSimMachineSure(gemId: number): Promise<SimMachine>;

    public static isLoadedSimMachine(gemId: number): boolean {
        return DtpsManager.getSingleton()._isLoadedSimMachine(gemId);
    }

    abstract _isLoadedSimMachine(gemId: number): boolean;

    public static async simMachineOpt(gemId: number): Promise<(SimMachine | null)> {
        return await DtpsManager.getSingleton()._doSimMachineOpt(gemId);
    }

    abstract _doSimMachineOpt(gemId: number): Promise<(SimMachine | null)>;

    public static async getSimMachineList(): Promise<GemList<SimMachine>> {
        return await DtpsManager.getSingleton()._doGetSimMachineList();
    }

    abstract _doGetSimMachineList(): Promise<GemList<SimMachine>>;

    public static async getFilteredSimMachineList(filter: string): Promise<GemList<SimMachine>> {
        return await DtpsManager.getSingleton()._doGetFilteredSimMachineList(filter);
    }

    abstract _doGetFilteredSimMachineList(filter: string): Promise<GemList<SimMachine>>;

    public static async loadAllSimMachineWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimMachine>> {
        return await DtpsManager.getSingleton()._doLoadAllSimMachineWithIDs(gemIDs);
    }

    abstract _doLoadAllSimMachineWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimMachine>>;

    public static async createSimSortingLineGem(gemId: number): Promise<Gem<SimSortingLine>> {
        return await DtpsManager.getSingleton()._doCreateSimSortingLineGem(gemId);
    }

    async _doCreateSimSortingLineGem(gemId: number): Promise<Gem<SimSortingLine>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (SimSortingLine | null) = await this._doSimSortingLineOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSimSortingLineSure(gemId: number): Promise<SimSortingLine> {
        return await DtpsManager.getSingleton()._doGetSimSortingLineSure(gemId);
    }

    abstract _doGetSimSortingLineSure(gemId: number): Promise<SimSortingLine>;

    public static isLoadedSimSortingLine(gemId: number): boolean {
        return DtpsManager.getSingleton()._isLoadedSimSortingLine(gemId);
    }

    abstract _isLoadedSimSortingLine(gemId: number): boolean;

    public static async simSortingLineOpt(gemId: number): Promise<(SimSortingLine | null)> {
        return await DtpsManager.getSingleton()._doSimSortingLineOpt(gemId);
    }

    abstract _doSimSortingLineOpt(gemId: number): Promise<(SimSortingLine | null)>;

    public static async getSimSortingLineList(): Promise<GemList<SimSortingLine>> {
        return await DtpsManager.getSingleton()._doGetSimSortingLineList();
    }

    abstract _doGetSimSortingLineList(): Promise<GemList<SimSortingLine>>;

    public static async getFilteredSimSortingLineList(filter: string): Promise<GemList<SimSortingLine>> {
        return await DtpsManager.getSingleton()._doGetFilteredSimSortingLineList(filter);
    }

    abstract _doGetFilteredSimSortingLineList(filter: string): Promise<GemList<SimSortingLine>>;

    public static async loadAllSimSortingLineWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimSortingLine>> {
        return await DtpsManager.getSingleton()._doLoadAllSimSortingLineWithIDs(gemIDs);
    }

    abstract _doLoadAllSimSortingLineWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimSortingLine>>;

    public static simSortingLineBuilderFromId(gemId: number): SimSortingLineBuilder {
        return DtpsManager.getSingleton()._doSimSortingLineBuilderFromId(gemId);
    }

    abstract _doSimSortingLineBuilderFromId(gemId: number): SimSortingLineBuilder;

    public static async simSortingLineBuilder(): Promise<SimSortingLineBuilder> {
        return await DtpsManager.getSingleton()._doSimSortingLineBuilder();
    }

    async _doSimSortingLineBuilder(): Promise<SimSortingLineBuilder> {
        return DtpsManager.getSingleton()._doSimSortingLineBuilderFromId((await this._doGetFreeGemId()));
    }

    public static simSortingLineDeSerBuilder(): SimSortingLineDeSerBuilder {
        return DtpsManager.getSingleton()._doSimSortingLineDeSerBuilder();
    }

    abstract _doSimSortingLineDeSerBuilder(): SimSortingLineDeSerBuilder;

    public static async deleteSimSortingLine$java_lang_Long(gemId: number): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSimSortingLine$java_lang_Long(gemId);
    }

    async _doDeleteSimSortingLine$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteSimSortingLine$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteSimSortingLine$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSimSortingLine$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteSimSortingLine(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await DtpsManager.deleteSimSortingLine$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await DtpsManager.deleteSimSortingLine$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteSimSortingLine$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteSimSortingLine(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimSortingLine$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimSortingLine$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addSimSortingLine(simSortingLine: SimSortingLine) {
        await DtpsManager.getSingleton()._doAddSimSortingLine(simSortingLine);
    }

    async _doAddSimSortingLine(o: SimSortingLine) {
        await this._doAddWithScopeSimSortingLine(o, NotificationScope.ALL);
    }

    public static async addWithScopeSimSortingLine(simSortingLine: SimSortingLine, scope: NotificationScope) {
        await DtpsManager.getSingleton()._doAddWithScopeSimSortingLine(simSortingLine, scope);
    }

    abstract _doAddWithScopeSimSortingLine(o: SimSortingLine, scope: NotificationScope);

    public static async createSimVacuumGripperGem(gemId: number): Promise<Gem<SimVacuumGripper>> {
        return await DtpsManager.getSingleton()._doCreateSimVacuumGripperGem(gemId);
    }

    async _doCreateSimVacuumGripperGem(gemId: number): Promise<Gem<SimVacuumGripper>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (SimVacuumGripper | null) = await this._doSimVacuumGripperOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSimVacuumGripperSure(gemId: number): Promise<SimVacuumGripper> {
        return await DtpsManager.getSingleton()._doGetSimVacuumGripperSure(gemId);
    }

    abstract _doGetSimVacuumGripperSure(gemId: number): Promise<SimVacuumGripper>;

    public static isLoadedSimVacuumGripper(gemId: number): boolean {
        return DtpsManager.getSingleton()._isLoadedSimVacuumGripper(gemId);
    }

    abstract _isLoadedSimVacuumGripper(gemId: number): boolean;

    public static async simVacuumGripperOpt(gemId: number): Promise<(SimVacuumGripper | null)> {
        return await DtpsManager.getSingleton()._doSimVacuumGripperOpt(gemId);
    }

    abstract _doSimVacuumGripperOpt(gemId: number): Promise<(SimVacuumGripper | null)>;

    public static async getSimVacuumGripperList(): Promise<GemList<SimVacuumGripper>> {
        return await DtpsManager.getSingleton()._doGetSimVacuumGripperList();
    }

    abstract _doGetSimVacuumGripperList(): Promise<GemList<SimVacuumGripper>>;

    public static async getFilteredSimVacuumGripperList(filter: string): Promise<GemList<SimVacuumGripper>> {
        return await DtpsManager.getSingleton()._doGetFilteredSimVacuumGripperList(filter);
    }

    abstract _doGetFilteredSimVacuumGripperList(filter: string): Promise<GemList<SimVacuumGripper>>;

    public static async loadAllSimVacuumGripperWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimVacuumGripper>> {
        return await DtpsManager.getSingleton()._doLoadAllSimVacuumGripperWithIDs(gemIDs);
    }

    abstract _doLoadAllSimVacuumGripperWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimVacuumGripper>>;

    public static simVacuumGripperBuilderFromId(gemId: number): SimVacuumGripperBuilder {
        return DtpsManager.getSingleton()._doSimVacuumGripperBuilderFromId(gemId);
    }

    abstract _doSimVacuumGripperBuilderFromId(gemId: number): SimVacuumGripperBuilder;

    public static async simVacuumGripperBuilder(): Promise<SimVacuumGripperBuilder> {
        return await DtpsManager.getSingleton()._doSimVacuumGripperBuilder();
    }

    async _doSimVacuumGripperBuilder(): Promise<SimVacuumGripperBuilder> {
        return DtpsManager.getSingleton()._doSimVacuumGripperBuilderFromId((await this._doGetFreeGemId()));
    }

    public static simVacuumGripperDeSerBuilder(): SimVacuumGripperDeSerBuilder {
        return DtpsManager.getSingleton()._doSimVacuumGripperDeSerBuilder();
    }

    abstract _doSimVacuumGripperDeSerBuilder(): SimVacuumGripperDeSerBuilder;

    public static async deleteSimVacuumGripper$java_lang_Long(gemId: number): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSimVacuumGripper$java_lang_Long(gemId);
    }

    async _doDeleteSimVacuumGripper$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteSimVacuumGripper$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteSimVacuumGripper$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSimVacuumGripper$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteSimVacuumGripper(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await DtpsManager.deleteSimVacuumGripper$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await DtpsManager.deleteSimVacuumGripper$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteSimVacuumGripper$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteSimVacuumGripper(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimVacuumGripper$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimVacuumGripper$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addSimVacuumGripper(simVacuumGripper: SimVacuumGripper) {
        await DtpsManager.getSingleton()._doAddSimVacuumGripper(simVacuumGripper);
    }

    async _doAddSimVacuumGripper(o: SimVacuumGripper) {
        await this._doAddWithScopeSimVacuumGripper(o, NotificationScope.ALL);
    }

    public static async addWithScopeSimVacuumGripper(simVacuumGripper: SimVacuumGripper, scope: NotificationScope) {
        await DtpsManager.getSingleton()._doAddWithScopeSimVacuumGripper(simVacuumGripper, scope);
    }

    abstract _doAddWithScopeSimVacuumGripper(o: SimVacuumGripper, scope: NotificationScope);

    public static async createSimConveyorBeltGem(gemId: number): Promise<Gem<SimConveyorBelt>> {
        return await DtpsManager.getSingleton()._doCreateSimConveyorBeltGem(gemId);
    }

    async _doCreateSimConveyorBeltGem(gemId: number): Promise<Gem<SimConveyorBelt>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (SimConveyorBelt | null) = await this._doSimConveyorBeltOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSimConveyorBeltSure(gemId: number): Promise<SimConveyorBelt> {
        return await DtpsManager.getSingleton()._doGetSimConveyorBeltSure(gemId);
    }

    abstract _doGetSimConveyorBeltSure(gemId: number): Promise<SimConveyorBelt>;

    public static isLoadedSimConveyorBelt(gemId: number): boolean {
        return DtpsManager.getSingleton()._isLoadedSimConveyorBelt(gemId);
    }

    abstract _isLoadedSimConveyorBelt(gemId: number): boolean;

    public static async simConveyorBeltOpt(gemId: number): Promise<(SimConveyorBelt | null)> {
        return await DtpsManager.getSingleton()._doSimConveyorBeltOpt(gemId);
    }

    abstract _doSimConveyorBeltOpt(gemId: number): Promise<(SimConveyorBelt | null)>;

    public static async getSimConveyorBeltList(): Promise<GemList<SimConveyorBelt>> {
        return await DtpsManager.getSingleton()._doGetSimConveyorBeltList();
    }

    abstract _doGetSimConveyorBeltList(): Promise<GemList<SimConveyorBelt>>;

    public static async getFilteredSimConveyorBeltList(filter: string): Promise<GemList<SimConveyorBelt>> {
        return await DtpsManager.getSingleton()._doGetFilteredSimConveyorBeltList(filter);
    }

    abstract _doGetFilteredSimConveyorBeltList(filter: string): Promise<GemList<SimConveyorBelt>>;

    public static async loadAllSimConveyorBeltWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimConveyorBelt>> {
        return await DtpsManager.getSingleton()._doLoadAllSimConveyorBeltWithIDs(gemIDs);
    }

    abstract _doLoadAllSimConveyorBeltWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimConveyorBelt>>;

    public static simConveyorBeltBuilderFromId(gemId: number): SimConveyorBeltBuilder {
        return DtpsManager.getSingleton()._doSimConveyorBeltBuilderFromId(gemId);
    }

    abstract _doSimConveyorBeltBuilderFromId(gemId: number): SimConveyorBeltBuilder;

    public static async simConveyorBeltBuilder(): Promise<SimConveyorBeltBuilder> {
        return await DtpsManager.getSingleton()._doSimConveyorBeltBuilder();
    }

    async _doSimConveyorBeltBuilder(): Promise<SimConveyorBeltBuilder> {
        return DtpsManager.getSingleton()._doSimConveyorBeltBuilderFromId((await this._doGetFreeGemId()));
    }

    public static simConveyorBeltDeSerBuilder(): SimConveyorBeltDeSerBuilder {
        return DtpsManager.getSingleton()._doSimConveyorBeltDeSerBuilder();
    }

    abstract _doSimConveyorBeltDeSerBuilder(): SimConveyorBeltDeSerBuilder;

    public static async deleteSimConveyorBelt$java_lang_Long(gemId: number): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSimConveyorBelt$java_lang_Long(gemId);
    }

    async _doDeleteSimConveyorBelt$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteSimConveyorBelt$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteSimConveyorBelt$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSimConveyorBelt$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteSimConveyorBelt(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await DtpsManager.deleteSimConveyorBelt$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await DtpsManager.deleteSimConveyorBelt$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteSimConveyorBelt$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteSimConveyorBelt(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimConveyorBelt$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimConveyorBelt$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addSimConveyorBelt(simConveyorBelt: SimConveyorBelt) {
        await DtpsManager.getSingleton()._doAddSimConveyorBelt(simConveyorBelt);
    }

    async _doAddSimConveyorBelt(o: SimConveyorBelt) {
        await this._doAddWithScopeSimConveyorBelt(o, NotificationScope.ALL);
    }

    public static async addWithScopeSimConveyorBelt(simConveyorBelt: SimConveyorBelt, scope: NotificationScope) {
        await DtpsManager.getSingleton()._doAddWithScopeSimConveyorBelt(simConveyorBelt, scope);
    }

    abstract _doAddWithScopeSimConveyorBelt(o: SimConveyorBelt, scope: NotificationScope);

    public static async createSimMultiProcessingGem(gemId: number): Promise<Gem<SimMultiProcessing>> {
        return await DtpsManager.getSingleton()._doCreateSimMultiProcessingGem(gemId);
    }

    async _doCreateSimMultiProcessingGem(gemId: number): Promise<Gem<SimMultiProcessing>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (SimMultiProcessing | null) = await this._doSimMultiProcessingOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSimMultiProcessingSure(gemId: number): Promise<SimMultiProcessing> {
        return await DtpsManager.getSingleton()._doGetSimMultiProcessingSure(gemId);
    }

    abstract _doGetSimMultiProcessingSure(gemId: number): Promise<SimMultiProcessing>;

    public static isLoadedSimMultiProcessing(gemId: number): boolean {
        return DtpsManager.getSingleton()._isLoadedSimMultiProcessing(gemId);
    }

    abstract _isLoadedSimMultiProcessing(gemId: number): boolean;

    public static async simMultiProcessingOpt(gemId: number): Promise<(SimMultiProcessing | null)> {
        return await DtpsManager.getSingleton()._doSimMultiProcessingOpt(gemId);
    }

    abstract _doSimMultiProcessingOpt(gemId: number): Promise<(SimMultiProcessing | null)>;

    public static async getSimMultiProcessingList(): Promise<GemList<SimMultiProcessing>> {
        return await DtpsManager.getSingleton()._doGetSimMultiProcessingList();
    }

    abstract _doGetSimMultiProcessingList(): Promise<GemList<SimMultiProcessing>>;

    public static async getFilteredSimMultiProcessingList(filter: string): Promise<GemList<SimMultiProcessing>> {
        return await DtpsManager.getSingleton()._doGetFilteredSimMultiProcessingList(filter);
    }

    abstract _doGetFilteredSimMultiProcessingList(filter: string): Promise<GemList<SimMultiProcessing>>;

    public static async loadAllSimMultiProcessingWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimMultiProcessing>> {
        return await DtpsManager.getSingleton()._doLoadAllSimMultiProcessingWithIDs(gemIDs);
    }

    abstract _doLoadAllSimMultiProcessingWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimMultiProcessing>>;

    public static simMultiProcessingBuilderFromId(gemId: number): SimMultiProcessingBuilder {
        return DtpsManager.getSingleton()._doSimMultiProcessingBuilderFromId(gemId);
    }

    abstract _doSimMultiProcessingBuilderFromId(gemId: number): SimMultiProcessingBuilder;

    public static async simMultiProcessingBuilder(): Promise<SimMultiProcessingBuilder> {
        return await DtpsManager.getSingleton()._doSimMultiProcessingBuilder();
    }

    async _doSimMultiProcessingBuilder(): Promise<SimMultiProcessingBuilder> {
        return DtpsManager.getSingleton()._doSimMultiProcessingBuilderFromId((await this._doGetFreeGemId()));
    }

    public static simMultiProcessingDeSerBuilder(): SimMultiProcessingDeSerBuilder {
        return DtpsManager.getSingleton()._doSimMultiProcessingDeSerBuilder();
    }

    abstract _doSimMultiProcessingDeSerBuilder(): SimMultiProcessingDeSerBuilder;

    public static async deleteSimMultiProcessing$java_lang_Long(gemId: number): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSimMultiProcessing$java_lang_Long(gemId);
    }

    async _doDeleteSimMultiProcessing$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteSimMultiProcessing$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteSimMultiProcessing$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSimMultiProcessing$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteSimMultiProcessing(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await DtpsManager.deleteSimMultiProcessing$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await DtpsManager.deleteSimMultiProcessing$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteSimMultiProcessing$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteSimMultiProcessing(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimMultiProcessing$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimMultiProcessing$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addSimMultiProcessing(simMultiProcessing: SimMultiProcessing) {
        await DtpsManager.getSingleton()._doAddSimMultiProcessing(simMultiProcessing);
    }

    async _doAddSimMultiProcessing(o: SimMultiProcessing) {
        await this._doAddWithScopeSimMultiProcessing(o, NotificationScope.ALL);
    }

    public static async addWithScopeSimMultiProcessing(simMultiProcessing: SimMultiProcessing, scope: NotificationScope) {
        await DtpsManager.getSingleton()._doAddWithScopeSimMultiProcessing(simMultiProcessing, scope);
    }

    abstract _doAddWithScopeSimMultiProcessing(o: SimMultiProcessing, scope: NotificationScope);

    public static async createSimHighBayGem(gemId: number): Promise<Gem<SimHighBay>> {
        return await DtpsManager.getSingleton()._doCreateSimHighBayGem(gemId);
    }

    async _doCreateSimHighBayGem(gemId: number): Promise<Gem<SimHighBay>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (SimHighBay | null) = await this._doSimHighBayOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSimHighBaySure(gemId: number): Promise<SimHighBay> {
        return await DtpsManager.getSingleton()._doGetSimHighBaySure(gemId);
    }

    abstract _doGetSimHighBaySure(gemId: number): Promise<SimHighBay>;

    public static isLoadedSimHighBay(gemId: number): boolean {
        return DtpsManager.getSingleton()._isLoadedSimHighBay(gemId);
    }

    abstract _isLoadedSimHighBay(gemId: number): boolean;

    public static async simHighBayOpt(gemId: number): Promise<(SimHighBay | null)> {
        return await DtpsManager.getSingleton()._doSimHighBayOpt(gemId);
    }

    abstract _doSimHighBayOpt(gemId: number): Promise<(SimHighBay | null)>;

    public static async getSimHighBayList(): Promise<GemList<SimHighBay>> {
        return await DtpsManager.getSingleton()._doGetSimHighBayList();
    }

    abstract _doGetSimHighBayList(): Promise<GemList<SimHighBay>>;

    public static async getFilteredSimHighBayList(filter: string): Promise<GemList<SimHighBay>> {
        return await DtpsManager.getSingleton()._doGetFilteredSimHighBayList(filter);
    }

    abstract _doGetFilteredSimHighBayList(filter: string): Promise<GemList<SimHighBay>>;

    public static async loadAllSimHighBayWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimHighBay>> {
        return await DtpsManager.getSingleton()._doLoadAllSimHighBayWithIDs(gemIDs);
    }

    abstract _doLoadAllSimHighBayWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimHighBay>>;

    public static simHighBayBuilderFromId(gemId: number): SimHighBayBuilder {
        return DtpsManager.getSingleton()._doSimHighBayBuilderFromId(gemId);
    }

    abstract _doSimHighBayBuilderFromId(gemId: number): SimHighBayBuilder;

    public static async simHighBayBuilder(): Promise<SimHighBayBuilder> {
        return await DtpsManager.getSingleton()._doSimHighBayBuilder();
    }

    async _doSimHighBayBuilder(): Promise<SimHighBayBuilder> {
        return DtpsManager.getSingleton()._doSimHighBayBuilderFromId((await this._doGetFreeGemId()));
    }

    public static simHighBayDeSerBuilder(): SimHighBayDeSerBuilder {
        return DtpsManager.getSingleton()._doSimHighBayDeSerBuilder();
    }

    abstract _doSimHighBayDeSerBuilder(): SimHighBayDeSerBuilder;

    public static async deleteSimHighBay$java_lang_Long(gemId: number): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSimHighBay$java_lang_Long(gemId);
    }

    async _doDeleteSimHighBay$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteSimHighBay$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteSimHighBay$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSimHighBay$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteSimHighBay(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await DtpsManager.deleteSimHighBay$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await DtpsManager.deleteSimHighBay$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteSimHighBay$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteSimHighBay(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimHighBay$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimHighBay$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addSimHighBay(simHighBay: SimHighBay) {
        await DtpsManager.getSingleton()._doAddSimHighBay(simHighBay);
    }

    async _doAddSimHighBay(o: SimHighBay) {
        await this._doAddWithScopeSimHighBay(o, NotificationScope.ALL);
    }

    public static async addWithScopeSimHighBay(simHighBay: SimHighBay, scope: NotificationScope) {
        await DtpsManager.getSingleton()._doAddWithScopeSimHighBay(simHighBay, scope);
    }

    abstract _doAddWithScopeSimHighBay(o: SimHighBay, scope: NotificationScope);

    public static async createSimMachineResultGem(gemId: number): Promise<Gem<SimMachineResult>> {
        return await DtpsManager.getSingleton()._doCreateSimMachineResultGem(gemId);
    }

    async _doCreateSimMachineResultGem(gemId: number): Promise<Gem<SimMachineResult>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (SimMachineResult | null) = await this._doSimMachineResultOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSimMachineResultSure(gemId: number): Promise<SimMachineResult> {
        return await DtpsManager.getSingleton()._doGetSimMachineResultSure(gemId);
    }

    abstract _doGetSimMachineResultSure(gemId: number): Promise<SimMachineResult>;

    public static isLoadedSimMachineResult(gemId: number): boolean {
        return DtpsManager.getSingleton()._isLoadedSimMachineResult(gemId);
    }

    abstract _isLoadedSimMachineResult(gemId: number): boolean;

    public static async simMachineResultOpt(gemId: number): Promise<(SimMachineResult | null)> {
        return await DtpsManager.getSingleton()._doSimMachineResultOpt(gemId);
    }

    abstract _doSimMachineResultOpt(gemId: number): Promise<(SimMachineResult | null)>;

    public static async getSimMachineResultList(): Promise<GemList<SimMachineResult>> {
        return await DtpsManager.getSingleton()._doGetSimMachineResultList();
    }

    abstract _doGetSimMachineResultList(): Promise<GemList<SimMachineResult>>;

    public static async getFilteredSimMachineResultList(filter: string): Promise<GemList<SimMachineResult>> {
        return await DtpsManager.getSingleton()._doGetFilteredSimMachineResultList(filter);
    }

    abstract _doGetFilteredSimMachineResultList(filter: string): Promise<GemList<SimMachineResult>>;

    public static async loadAllSimMachineResultWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimMachineResult>> {
        return await DtpsManager.getSingleton()._doLoadAllSimMachineResultWithIDs(gemIDs);
    }

    abstract _doLoadAllSimMachineResultWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimMachineResult>>;

    public static simMachineResultBuilderFromId(gemId: number): SimMachineResultBuilder {
        return DtpsManager.getSingleton()._doSimMachineResultBuilderFromId(gemId);
    }

    abstract _doSimMachineResultBuilderFromId(gemId: number): SimMachineResultBuilder;

    public static async simMachineResultBuilder(): Promise<SimMachineResultBuilder> {
        return await DtpsManager.getSingleton()._doSimMachineResultBuilder();
    }

    async _doSimMachineResultBuilder(): Promise<SimMachineResultBuilder> {
        return DtpsManager.getSingleton()._doSimMachineResultBuilderFromId((await this._doGetFreeGemId()));
    }

    public static simMachineResultDeSerBuilder(): SimMachineResultDeSerBuilder {
        return DtpsManager.getSingleton()._doSimMachineResultDeSerBuilder();
    }

    abstract _doSimMachineResultDeSerBuilder(): SimMachineResultDeSerBuilder;

    public static async deleteSimMachineResult$java_lang_Long(gemId: number): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSimMachineResult$java_lang_Long(gemId);
    }

    async _doDeleteSimMachineResult$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteSimMachineResult$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteSimMachineResult$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSimMachineResult$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteSimMachineResult(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await DtpsManager.deleteSimMachineResult$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await DtpsManager.deleteSimMachineResult$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteSimMachineResult$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteSimMachineResult(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimMachineResult$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimMachineResult$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addSimMachineResult(simMachineResult: SimMachineResult) {
        await DtpsManager.getSingleton()._doAddSimMachineResult(simMachineResult);
    }

    async _doAddSimMachineResult(o: SimMachineResult) {
        await this._doAddWithScopeSimMachineResult(o, NotificationScope.ALL);
    }

    public static async addWithScopeSimMachineResult(simMachineResult: SimMachineResult, scope: NotificationScope) {
        await DtpsManager.getSingleton()._doAddWithScopeSimMachineResult(simMachineResult, scope);
    }

    abstract _doAddWithScopeSimMachineResult(o: SimMachineResult, scope: NotificationScope);

    public static async getSimulationService(): Promise<SimulationService> {
        return await DtpsManager.getSingleton()._doGetSimulationService();
    }

    abstract _doGetSimulationService(): Promise<SimulationService>;

    public static async getSimulationServiceSure(gemid: number): Promise<SimulationService> {
        return await DtpsManager.getSimulationService();
    }

    public static async simulationServiceOpt(gemId: number): Promise<(SimulationService | null)> {
        return await DtpsManager.getSingleton()._doSimulationServiceOpt(gemId);
    }

    abstract _doSimulationServiceOpt(gemId: number): Promise<(SimulationService | null)>;

    public static async getSimulationServiceList(): Promise<GemList<SimulationService>> {
        return await DtpsManager.getSingleton()._doGetSimulationServiceList();
    }

    abstract _doGetSimulationServiceList(): Promise<GemList<SimulationService>>;

    public static async getFilteredSimulationServiceList(filter: string): Promise<GemList<SimulationService>> {
        return await DtpsManager.getSingleton()._doGetFilteredSimulationServiceList(filter);
    }

    abstract _doGetFilteredSimulationServiceList(filter: string): Promise<GemList<SimulationService>>;

    public static async loadAllSimulationServiceWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimulationService>> {
        return await DtpsManager.getSingleton()._doLoadAllSimulationServiceWithIDs(gemIDs);
    }

    abstract _doLoadAllSimulationServiceWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimulationService>>;

    public static simulationServiceBuilderFromId(gemId: number): SimulationServiceBuilder {
        return DtpsManager.getSingleton()._doSimulationServiceBuilderFromId(gemId);
    }

    abstract _doSimulationServiceBuilderFromId(gemId: number): SimulationServiceBuilder;

    public static addWithScopeSimulationService(simulationService: SimulationService, scope: NotificationScope) {
        throw Object.defineProperty(new Error("Adding element of singleton SimulationService"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
    }

    public static deleteSimulationService(gemId: number, scope: NotificationScope): boolean {
        throw Object.defineProperty(new Error("Deleting element of singleton SimulationService"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
    }

    public static async createScheduleGem(gemId: number): Promise<Gem<Schedule>> {
        return await DtpsManager.getSingleton()._doCreateScheduleGem(gemId);
    }

    async _doCreateScheduleGem(gemId: number): Promise<Gem<Schedule>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (Schedule | null) = await this._doScheduleOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getScheduleSure(gemId: number): Promise<Schedule> {
        return await DtpsManager.getSingleton()._doGetScheduleSure(gemId);
    }

    abstract _doGetScheduleSure(gemId: number): Promise<Schedule>;

    public static isLoadedSchedule(gemId: number): boolean {
        return DtpsManager.getSingleton()._isLoadedSchedule(gemId);
    }

    abstract _isLoadedSchedule(gemId: number): boolean;

    public static async scheduleOpt(gemId: number): Promise<(Schedule | null)> {
        return await DtpsManager.getSingleton()._doScheduleOpt(gemId);
    }

    abstract _doScheduleOpt(gemId: number): Promise<(Schedule | null)>;

    public static async getScheduleList(): Promise<GemList<Schedule>> {
        return await DtpsManager.getSingleton()._doGetScheduleList();
    }

    abstract _doGetScheduleList(): Promise<GemList<Schedule>>;

    public static async getFilteredScheduleList(filter: string): Promise<GemList<Schedule>> {
        return await DtpsManager.getSingleton()._doGetFilteredScheduleList(filter);
    }

    abstract _doGetFilteredScheduleList(filter: string): Promise<GemList<Schedule>>;

    public static async loadAllScheduleWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<Schedule>> {
        return await DtpsManager.getSingleton()._doLoadAllScheduleWithIDs(gemIDs);
    }

    abstract _doLoadAllScheduleWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<Schedule>>;

    public static scheduleBuilderFromId(gemId: number): ScheduleBuilder {
        return DtpsManager.getSingleton()._doScheduleBuilderFromId(gemId);
    }

    abstract _doScheduleBuilderFromId(gemId: number): ScheduleBuilder;

    public static async scheduleBuilder(): Promise<ScheduleBuilder> {
        return await DtpsManager.getSingleton()._doScheduleBuilder();
    }

    async _doScheduleBuilder(): Promise<ScheduleBuilder> {
        return DtpsManager.getSingleton()._doScheduleBuilderFromId((await this._doGetFreeGemId()));
    }

    public static scheduleDeSerBuilder(): ScheduleDeSerBuilder {
        return DtpsManager.getSingleton()._doScheduleDeSerBuilder();
    }

    abstract _doScheduleDeSerBuilder(): ScheduleDeSerBuilder;

    public static async deleteSchedule$java_lang_Long(gemId: number): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSchedule$java_lang_Long(gemId);
    }

    async _doDeleteSchedule$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteSchedule$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteSchedule$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await DtpsManager.getSingleton()._doDeleteSchedule$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteSchedule(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await DtpsManager.deleteSchedule$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await DtpsManager.deleteSchedule$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteSchedule$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteSchedule(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSchedule$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSchedule$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addSchedule(schedule: Schedule) {
        await DtpsManager.getSingleton()._doAddSchedule(schedule);
    }

    async _doAddSchedule(o: Schedule) {
        await this._doAddWithScopeSchedule(o, NotificationScope.ALL);
    }

    public static async addWithScopeSchedule(schedule: Schedule, scope: NotificationScope) {
        await DtpsManager.getSingleton()._doAddWithScopeSchedule(schedule, scope);
    }

    abstract _doAddWithScopeSchedule(o: Schedule, scope: NotificationScope);

    public static async getSchedulingService(): Promise<SchedulingService> {
        return await DtpsManager.getSingleton()._doGetSchedulingService();
    }

    abstract _doGetSchedulingService(): Promise<SchedulingService>;

    public static async getSchedulingServiceSure(gemid: number): Promise<SchedulingService> {
        return await DtpsManager.getSchedulingService();
    }

    public static async schedulingServiceOpt(gemId: number): Promise<(SchedulingService | null)> {
        return await DtpsManager.getSingleton()._doSchedulingServiceOpt(gemId);
    }

    abstract _doSchedulingServiceOpt(gemId: number): Promise<(SchedulingService | null)>;

    public static async getSchedulingServiceList(): Promise<GemList<SchedulingService>> {
        return await DtpsManager.getSingleton()._doGetSchedulingServiceList();
    }

    abstract _doGetSchedulingServiceList(): Promise<GemList<SchedulingService>>;

    public static async getFilteredSchedulingServiceList(filter: string): Promise<GemList<SchedulingService>> {
        return await DtpsManager.getSingleton()._doGetFilteredSchedulingServiceList(filter);
    }

    abstract _doGetFilteredSchedulingServiceList(filter: string): Promise<GemList<SchedulingService>>;

    public static async loadAllSchedulingServiceWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SchedulingService>> {
        return await DtpsManager.getSingleton()._doLoadAllSchedulingServiceWithIDs(gemIDs);
    }

    abstract _doLoadAllSchedulingServiceWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SchedulingService>>;

    public static schedulingServiceBuilderFromId(gemId: number): SchedulingServiceBuilder {
        return DtpsManager.getSingleton()._doSchedulingServiceBuilderFromId(gemId);
    }

    abstract _doSchedulingServiceBuilderFromId(gemId: number): SchedulingServiceBuilder;

    public static addWithScopeSchedulingService(schedulingService: SchedulingService, scope: NotificationScope) {
        throw Object.defineProperty(new Error("Adding element of singleton SchedulingService"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
    }

    public static deleteSchedulingService(gemId: number, scope: NotificationScope): boolean {
        throw Object.defineProperty(new Error("Deleting element of singleton SchedulingService"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
    }

    constructor() {
        this.dtpsObservers = <any>(new UMLPArrayList());
    }
}
DtpsManager["__class"] = "dtps.DtpsManager";




import { SchedulingServiceBuilder } from 'dtps/SchedulingServiceBuilder';


import { ScheduleDeSerBuilder } from 'dtps/ScheduleDeSerBuilder';


import { ScheduleBuilder } from 'dtps/ScheduleBuilder';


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


import { GlobalStatsDeSerBuilder } from 'dtps/GlobalStatsDeSerBuilder';


import { GlobalStatsBuilder } from 'dtps/GlobalStatsBuilder';


import { DtpsCommandObjectMapper } from 'dtps/DtpsCommandObjectMapper';


import { DtpsBaseClassObjectMapper } from 'dtps/DtpsBaseClassObjectMapper';


import { DtpsObserver } from 'dtps/DtpsObserver';


import { SimulationService } from 'dtps/SimulationService';


import { Simulation } from 'dtps/Simulation';


import { SimVacuumGripper } from 'dtps/SimVacuumGripper';


import { SimSortingLine } from 'dtps/SimSortingLine';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachine } from 'dtps/SimMachine';


import { SimHighBay } from 'dtps/SimHighBay';


import { SimConveyorBelt } from 'dtps/SimConveyorBelt';


import { SimConfig } from 'dtps/SimConfig';


import { SchedulingService } from 'dtps/SchedulingService';


import { Schedule } from 'dtps/Schedule';


import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';


import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MonitoringHighBay } from 'dtps/MonitoringHighBay';


import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';


import { GlobalStats } from 'dtps/GlobalStats';

