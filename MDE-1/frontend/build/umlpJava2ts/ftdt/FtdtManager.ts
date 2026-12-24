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

export abstract class FtdtManager {
    ftdtObservers: IUMLPList<FtdtObserver>;

    static instance: FtdtManager = null;

    public static initMe(ftdtManager: FtdtManager) {
        FtdtManager.instance = ftdtManager;
    }

    public static getSingleton(): FtdtManager {
        if (FtdtManager.instance == null){
            throw Object.defineProperty(new Error("Initialize this instance using a concrete implementation of FtdtManager."), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.UnsupportedOperationException','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
        }
        return FtdtManager.instance;
    }

    static setInstance(instance: FtdtManager) {
        FtdtManager.instance = instance;
        FtdtBaseClassObjectMapper.init();
        FtdtCommandObjectMapper.init();
    }

    public static async getFreeGemId(): Promise<number> {
        return await FtdtManager.getSingleton()._doGetFreeGemId();
    }

    abstract _doGetFreeGemId(): Promise<number>;

    public static TESTING_clearCache() {
        FtdtManager.getSingleton()._TESTING_clearCache();
    }

    abstract _TESTING_clearCache();

    public static async addObserver(obs: FtdtObserver) {
        await FtdtManager.getSingleton()._addObserver(obs);
    }

    public async _addObserver(obs: FtdtObserver) {
        await this.ftdtObservers.add(obs);
    }

    public static async removeObserver(obs: FtdtObserver): Promise<boolean> {
        return await FtdtManager.getSingleton()._removeObserver(obs);
    }

    public async _removeObserver(obs: FtdtObserver): Promise<boolean> {
        return await this.ftdtObservers.removeElement(obs);
    }

    public abstract errorNotificationScope(): NotificationScope;

    public static async createMachineDataGem(gemId: number): Promise<Gem<MachineData>> {
        return await FtdtManager.getSingleton()._doCreateMachineDataGem(gemId);
    }

    async _doCreateMachineDataGem(gemId: number): Promise<Gem<MachineData>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (MachineData | null) = await this._doMachineDataOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getMachineDataSure(gemId: number): Promise<MachineData> {
        return await FtdtManager.getSingleton()._doGetMachineDataSure(gemId);
    }

    abstract _doGetMachineDataSure(gemId: number): Promise<MachineData>;

    public static isLoadedMachineData(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedMachineData(gemId);
    }

    abstract _isLoadedMachineData(gemId: number): boolean;

    public static async machineDataOpt(gemId: number): Promise<(MachineData | null)> {
        return await FtdtManager.getSingleton()._doMachineDataOpt(gemId);
    }

    abstract _doMachineDataOpt(gemId: number): Promise<(MachineData | null)>;

    public static async getMachineDataList(): Promise<GemList<MachineData>> {
        return await FtdtManager.getSingleton()._doGetMachineDataList();
    }

    abstract _doGetMachineDataList(): Promise<GemList<MachineData>>;

    public static async getFilteredMachineDataList(filter: string): Promise<GemList<MachineData>> {
        return await FtdtManager.getSingleton()._doGetFilteredMachineDataList(filter);
    }

    abstract _doGetFilteredMachineDataList(filter: string): Promise<GemList<MachineData>>;

    public static async loadAllMachineDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MachineData>> {
        return await FtdtManager.getSingleton()._doLoadAllMachineDataWithIDs(gemIDs);
    }

    abstract _doLoadAllMachineDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MachineData>>;

    public static async createSortingLineDataGem(gemId: number): Promise<Gem<SortingLineData>> {
        return await FtdtManager.getSingleton()._doCreateSortingLineDataGem(gemId);
    }

    async _doCreateSortingLineDataGem(gemId: number): Promise<Gem<SortingLineData>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (SortingLineData | null) = await this._doSortingLineDataOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSortingLineDataSure(gemId: number): Promise<SortingLineData> {
        return await FtdtManager.getSingleton()._doGetSortingLineDataSure(gemId);
    }

    abstract _doGetSortingLineDataSure(gemId: number): Promise<SortingLineData>;

    public static isLoadedSortingLineData(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedSortingLineData(gemId);
    }

    abstract _isLoadedSortingLineData(gemId: number): boolean;

    public static async sortingLineDataOpt(gemId: number): Promise<(SortingLineData | null)> {
        return await FtdtManager.getSingleton()._doSortingLineDataOpt(gemId);
    }

    abstract _doSortingLineDataOpt(gemId: number): Promise<(SortingLineData | null)>;

    public static async getSortingLineDataList(): Promise<GemList<SortingLineData>> {
        return await FtdtManager.getSingleton()._doGetSortingLineDataList();
    }

    abstract _doGetSortingLineDataList(): Promise<GemList<SortingLineData>>;

    public static async getFilteredSortingLineDataList(filter: string): Promise<GemList<SortingLineData>> {
        return await FtdtManager.getSingleton()._doGetFilteredSortingLineDataList(filter);
    }

    abstract _doGetFilteredSortingLineDataList(filter: string): Promise<GemList<SortingLineData>>;

    public static async loadAllSortingLineDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SortingLineData>> {
        return await FtdtManager.getSingleton()._doLoadAllSortingLineDataWithIDs(gemIDs);
    }

    abstract _doLoadAllSortingLineDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SortingLineData>>;

    public static async createVacuumGripperDataGem(gemId: number): Promise<Gem<VacuumGripperData>> {
        return await FtdtManager.getSingleton()._doCreateVacuumGripperDataGem(gemId);
    }

    async _doCreateVacuumGripperDataGem(gemId: number): Promise<Gem<VacuumGripperData>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (VacuumGripperData | null) = await this._doVacuumGripperDataOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getVacuumGripperDataSure(gemId: number): Promise<VacuumGripperData> {
        return await FtdtManager.getSingleton()._doGetVacuumGripperDataSure(gemId);
    }

    abstract _doGetVacuumGripperDataSure(gemId: number): Promise<VacuumGripperData>;

    public static isLoadedVacuumGripperData(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedVacuumGripperData(gemId);
    }

    abstract _isLoadedVacuumGripperData(gemId: number): boolean;

    public static async vacuumGripperDataOpt(gemId: number): Promise<(VacuumGripperData | null)> {
        return await FtdtManager.getSingleton()._doVacuumGripperDataOpt(gemId);
    }

    abstract _doVacuumGripperDataOpt(gemId: number): Promise<(VacuumGripperData | null)>;

    public static async getVacuumGripperDataList(): Promise<GemList<VacuumGripperData>> {
        return await FtdtManager.getSingleton()._doGetVacuumGripperDataList();
    }

    abstract _doGetVacuumGripperDataList(): Promise<GemList<VacuumGripperData>>;

    public static async getFilteredVacuumGripperDataList(filter: string): Promise<GemList<VacuumGripperData>> {
        return await FtdtManager.getSingleton()._doGetFilteredVacuumGripperDataList(filter);
    }

    abstract _doGetFilteredVacuumGripperDataList(filter: string): Promise<GemList<VacuumGripperData>>;

    public static async loadAllVacuumGripperDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<VacuumGripperData>> {
        return await FtdtManager.getSingleton()._doLoadAllVacuumGripperDataWithIDs(gemIDs);
    }

    abstract _doLoadAllVacuumGripperDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<VacuumGripperData>>;

    public static async createConveyorBeltDataGem(gemId: number): Promise<Gem<ConveyorBeltData>> {
        return await FtdtManager.getSingleton()._doCreateConveyorBeltDataGem(gemId);
    }

    async _doCreateConveyorBeltDataGem(gemId: number): Promise<Gem<ConveyorBeltData>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (ConveyorBeltData | null) = await this._doConveyorBeltDataOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getConveyorBeltDataSure(gemId: number): Promise<ConveyorBeltData> {
        return await FtdtManager.getSingleton()._doGetConveyorBeltDataSure(gemId);
    }

    abstract _doGetConveyorBeltDataSure(gemId: number): Promise<ConveyorBeltData>;

    public static isLoadedConveyorBeltData(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedConveyorBeltData(gemId);
    }

    abstract _isLoadedConveyorBeltData(gemId: number): boolean;

    public static async conveyorBeltDataOpt(gemId: number): Promise<(ConveyorBeltData | null)> {
        return await FtdtManager.getSingleton()._doConveyorBeltDataOpt(gemId);
    }

    abstract _doConveyorBeltDataOpt(gemId: number): Promise<(ConveyorBeltData | null)>;

    public static async getConveyorBeltDataList(): Promise<GemList<ConveyorBeltData>> {
        return await FtdtManager.getSingleton()._doGetConveyorBeltDataList();
    }

    abstract _doGetConveyorBeltDataList(): Promise<GemList<ConveyorBeltData>>;

    public static async getFilteredConveyorBeltDataList(filter: string): Promise<GemList<ConveyorBeltData>> {
        return await FtdtManager.getSingleton()._doGetFilteredConveyorBeltDataList(filter);
    }

    abstract _doGetFilteredConveyorBeltDataList(filter: string): Promise<GemList<ConveyorBeltData>>;

    public static async loadAllConveyorBeltDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<ConveyorBeltData>> {
        return await FtdtManager.getSingleton()._doLoadAllConveyorBeltDataWithIDs(gemIDs);
    }

    abstract _doLoadAllConveyorBeltDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<ConveyorBeltData>>;

    public static async createMultiProcessingDataGem(gemId: number): Promise<Gem<MultiProcessingData>> {
        return await FtdtManager.getSingleton()._doCreateMultiProcessingDataGem(gemId);
    }

    async _doCreateMultiProcessingDataGem(gemId: number): Promise<Gem<MultiProcessingData>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (MultiProcessingData | null) = await this._doMultiProcessingDataOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getMultiProcessingDataSure(gemId: number): Promise<MultiProcessingData> {
        return await FtdtManager.getSingleton()._doGetMultiProcessingDataSure(gemId);
    }

    abstract _doGetMultiProcessingDataSure(gemId: number): Promise<MultiProcessingData>;

    public static isLoadedMultiProcessingData(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedMultiProcessingData(gemId);
    }

    abstract _isLoadedMultiProcessingData(gemId: number): boolean;

    public static async multiProcessingDataOpt(gemId: number): Promise<(MultiProcessingData | null)> {
        return await FtdtManager.getSingleton()._doMultiProcessingDataOpt(gemId);
    }

    abstract _doMultiProcessingDataOpt(gemId: number): Promise<(MultiProcessingData | null)>;

    public static async getMultiProcessingDataList(): Promise<GemList<MultiProcessingData>> {
        return await FtdtManager.getSingleton()._doGetMultiProcessingDataList();
    }

    abstract _doGetMultiProcessingDataList(): Promise<GemList<MultiProcessingData>>;

    public static async getFilteredMultiProcessingDataList(filter: string): Promise<GemList<MultiProcessingData>> {
        return await FtdtManager.getSingleton()._doGetFilteredMultiProcessingDataList(filter);
    }

    abstract _doGetFilteredMultiProcessingDataList(filter: string): Promise<GemList<MultiProcessingData>>;

    public static async loadAllMultiProcessingDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MultiProcessingData>> {
        return await FtdtManager.getSingleton()._doLoadAllMultiProcessingDataWithIDs(gemIDs);
    }

    abstract _doLoadAllMultiProcessingDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MultiProcessingData>>;

    public static async createHighBayDataGem(gemId: number): Promise<Gem<HighBayData>> {
        return await FtdtManager.getSingleton()._doCreateHighBayDataGem(gemId);
    }

    async _doCreateHighBayDataGem(gemId: number): Promise<Gem<HighBayData>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (HighBayData | null) = await this._doHighBayDataOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getHighBayDataSure(gemId: number): Promise<HighBayData> {
        return await FtdtManager.getSingleton()._doGetHighBayDataSure(gemId);
    }

    abstract _doGetHighBayDataSure(gemId: number): Promise<HighBayData>;

    public static isLoadedHighBayData(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedHighBayData(gemId);
    }

    abstract _isLoadedHighBayData(gemId: number): boolean;

    public static async highBayDataOpt(gemId: number): Promise<(HighBayData | null)> {
        return await FtdtManager.getSingleton()._doHighBayDataOpt(gemId);
    }

    abstract _doHighBayDataOpt(gemId: number): Promise<(HighBayData | null)>;

    public static async getHighBayDataList(): Promise<GemList<HighBayData>> {
        return await FtdtManager.getSingleton()._doGetHighBayDataList();
    }

    abstract _doGetHighBayDataList(): Promise<GemList<HighBayData>>;

    public static async getFilteredHighBayDataList(filter: string): Promise<GemList<HighBayData>> {
        return await FtdtManager.getSingleton()._doGetFilteredHighBayDataList(filter);
    }

    abstract _doGetFilteredHighBayDataList(filter: string): Promise<GemList<HighBayData>>;

    public static async loadAllHighBayDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<HighBayData>> {
        return await FtdtManager.getSingleton()._doLoadAllHighBayDataWithIDs(gemIDs);
    }

    abstract _doLoadAllHighBayDataWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<HighBayData>>;

    public static async createSortingLineTwinGem(gemId: number): Promise<Gem<SortingLineTwin>> {
        return await FtdtManager.getSingleton()._doCreateSortingLineTwinGem(gemId);
    }

    async _doCreateSortingLineTwinGem(gemId: number): Promise<Gem<SortingLineTwin>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (SortingLineTwin | null) = await this._doSortingLineTwinOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSortingLineTwinSure(gemId: number): Promise<SortingLineTwin> {
        return await FtdtManager.getSingleton()._doGetSortingLineTwinSure(gemId);
    }

    abstract _doGetSortingLineTwinSure(gemId: number): Promise<SortingLineTwin>;

    public static isLoadedSortingLineTwin(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedSortingLineTwin(gemId);
    }

    abstract _isLoadedSortingLineTwin(gemId: number): boolean;

    public static async sortingLineTwinOpt(gemId: number): Promise<(SortingLineTwin | null)> {
        return await FtdtManager.getSingleton()._doSortingLineTwinOpt(gemId);
    }

    abstract _doSortingLineTwinOpt(gemId: number): Promise<(SortingLineTwin | null)>;

    public static async getSortingLineTwinList(): Promise<GemList<SortingLineTwin>> {
        return await FtdtManager.getSingleton()._doGetSortingLineTwinList();
    }

    abstract _doGetSortingLineTwinList(): Promise<GemList<SortingLineTwin>>;

    public static async getFilteredSortingLineTwinList(filter: string): Promise<GemList<SortingLineTwin>> {
        return await FtdtManager.getSingleton()._doGetFilteredSortingLineTwinList(filter);
    }

    abstract _doGetFilteredSortingLineTwinList(filter: string): Promise<GemList<SortingLineTwin>>;

    public static async loadAllSortingLineTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SortingLineTwin>> {
        return await FtdtManager.getSingleton()._doLoadAllSortingLineTwinWithIDs(gemIDs);
    }

    abstract _doLoadAllSortingLineTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SortingLineTwin>>;

    public static sortingLineTwinBuilderFromId(gemId: number): SortingLineTwinBuilder {
        return FtdtManager.getSingleton()._doSortingLineTwinBuilderFromId(gemId);
    }

    abstract _doSortingLineTwinBuilderFromId(gemId: number): SortingLineTwinBuilder;

    public static async sortingLineTwinBuilder(): Promise<SortingLineTwinBuilder> {
        return await FtdtManager.getSingleton()._doSortingLineTwinBuilder();
    }

    async _doSortingLineTwinBuilder(): Promise<SortingLineTwinBuilder> {
        return FtdtManager.getSingleton()._doSortingLineTwinBuilderFromId((await this._doGetFreeGemId()));
    }

    public static sortingLineTwinDeSerBuilder(): SortingLineTwinDeSerBuilder {
        return FtdtManager.getSingleton()._doSortingLineTwinDeSerBuilder();
    }

    abstract _doSortingLineTwinDeSerBuilder(): SortingLineTwinDeSerBuilder;

    public static async deleteSortingLineTwin$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteSortingLineTwin$java_lang_Long(gemId);
    }

    async _doDeleteSortingLineTwin$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteSortingLineTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteSortingLineTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteSortingLineTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteSortingLineTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteSortingLineTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteSortingLineTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteSortingLineTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteSortingLineTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSortingLineTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSortingLineTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addSortingLineTwin(sortingLineTwin: SortingLineTwin) {
        await FtdtManager.getSingleton()._doAddSortingLineTwin(sortingLineTwin);
    }

    async _doAddSortingLineTwin(o: SortingLineTwin) {
        await this._doAddWithScopeSortingLineTwin(o, NotificationScope.ALL);
    }

    public static async addWithScopeSortingLineTwin(sortingLineTwin: SortingLineTwin, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeSortingLineTwin(sortingLineTwin, scope);
    }

    abstract _doAddWithScopeSortingLineTwin(o: SortingLineTwin, scope: NotificationScope);

    public static async createVacuumGripperTwinGem(gemId: number): Promise<Gem<VacuumGripperTwin>> {
        return await FtdtManager.getSingleton()._doCreateVacuumGripperTwinGem(gemId);
    }

    async _doCreateVacuumGripperTwinGem(gemId: number): Promise<Gem<VacuumGripperTwin>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (VacuumGripperTwin | null) = await this._doVacuumGripperTwinOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getVacuumGripperTwinSure(gemId: number): Promise<VacuumGripperTwin> {
        return await FtdtManager.getSingleton()._doGetVacuumGripperTwinSure(gemId);
    }

    abstract _doGetVacuumGripperTwinSure(gemId: number): Promise<VacuumGripperTwin>;

    public static isLoadedVacuumGripperTwin(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedVacuumGripperTwin(gemId);
    }

    abstract _isLoadedVacuumGripperTwin(gemId: number): boolean;

    public static async vacuumGripperTwinOpt(gemId: number): Promise<(VacuumGripperTwin | null)> {
        return await FtdtManager.getSingleton()._doVacuumGripperTwinOpt(gemId);
    }

    abstract _doVacuumGripperTwinOpt(gemId: number): Promise<(VacuumGripperTwin | null)>;

    public static async getVacuumGripperTwinList(): Promise<GemList<VacuumGripperTwin>> {
        return await FtdtManager.getSingleton()._doGetVacuumGripperTwinList();
    }

    abstract _doGetVacuumGripperTwinList(): Promise<GemList<VacuumGripperTwin>>;

    public static async getFilteredVacuumGripperTwinList(filter: string): Promise<GemList<VacuumGripperTwin>> {
        return await FtdtManager.getSingleton()._doGetFilteredVacuumGripperTwinList(filter);
    }

    abstract _doGetFilteredVacuumGripperTwinList(filter: string): Promise<GemList<VacuumGripperTwin>>;

    public static async loadAllVacuumGripperTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<VacuumGripperTwin>> {
        return await FtdtManager.getSingleton()._doLoadAllVacuumGripperTwinWithIDs(gemIDs);
    }

    abstract _doLoadAllVacuumGripperTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<VacuumGripperTwin>>;

    public static vacuumGripperTwinBuilderFromId(gemId: number): VacuumGripperTwinBuilder {
        return FtdtManager.getSingleton()._doVacuumGripperTwinBuilderFromId(gemId);
    }

    abstract _doVacuumGripperTwinBuilderFromId(gemId: number): VacuumGripperTwinBuilder;

    public static async vacuumGripperTwinBuilder(): Promise<VacuumGripperTwinBuilder> {
        return await FtdtManager.getSingleton()._doVacuumGripperTwinBuilder();
    }

    async _doVacuumGripperTwinBuilder(): Promise<VacuumGripperTwinBuilder> {
        return FtdtManager.getSingleton()._doVacuumGripperTwinBuilderFromId((await this._doGetFreeGemId()));
    }

    public static vacuumGripperTwinDeSerBuilder(): VacuumGripperTwinDeSerBuilder {
        return FtdtManager.getSingleton()._doVacuumGripperTwinDeSerBuilder();
    }

    abstract _doVacuumGripperTwinDeSerBuilder(): VacuumGripperTwinDeSerBuilder;

    public static async deleteVacuumGripperTwin$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteVacuumGripperTwin$java_lang_Long(gemId);
    }

    async _doDeleteVacuumGripperTwin$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteVacuumGripperTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteVacuumGripperTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteVacuumGripperTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteVacuumGripperTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteVacuumGripperTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteVacuumGripperTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteVacuumGripperTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteVacuumGripperTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteVacuumGripperTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteVacuumGripperTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addVacuumGripperTwin(vacuumGripperTwin: VacuumGripperTwin) {
        await FtdtManager.getSingleton()._doAddVacuumGripperTwin(vacuumGripperTwin);
    }

    async _doAddVacuumGripperTwin(o: VacuumGripperTwin) {
        await this._doAddWithScopeVacuumGripperTwin(o, NotificationScope.ALL);
    }

    public static async addWithScopeVacuumGripperTwin(vacuumGripperTwin: VacuumGripperTwin, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeVacuumGripperTwin(vacuumGripperTwin, scope);
    }

    abstract _doAddWithScopeVacuumGripperTwin(o: VacuumGripperTwin, scope: NotificationScope);

    public static async createConveyorBeltTwinGem(gemId: number): Promise<Gem<ConveyorBeltTwin>> {
        return await FtdtManager.getSingleton()._doCreateConveyorBeltTwinGem(gemId);
    }

    async _doCreateConveyorBeltTwinGem(gemId: number): Promise<Gem<ConveyorBeltTwin>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (ConveyorBeltTwin | null) = await this._doConveyorBeltTwinOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getConveyorBeltTwinSure(gemId: number): Promise<ConveyorBeltTwin> {
        return await FtdtManager.getSingleton()._doGetConveyorBeltTwinSure(gemId);
    }

    abstract _doGetConveyorBeltTwinSure(gemId: number): Promise<ConveyorBeltTwin>;

    public static isLoadedConveyorBeltTwin(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedConveyorBeltTwin(gemId);
    }

    abstract _isLoadedConveyorBeltTwin(gemId: number): boolean;

    public static async conveyorBeltTwinOpt(gemId: number): Promise<(ConveyorBeltTwin | null)> {
        return await FtdtManager.getSingleton()._doConveyorBeltTwinOpt(gemId);
    }

    abstract _doConveyorBeltTwinOpt(gemId: number): Promise<(ConveyorBeltTwin | null)>;

    public static async getConveyorBeltTwinList(): Promise<GemList<ConveyorBeltTwin>> {
        return await FtdtManager.getSingleton()._doGetConveyorBeltTwinList();
    }

    abstract _doGetConveyorBeltTwinList(): Promise<GemList<ConveyorBeltTwin>>;

    public static async getFilteredConveyorBeltTwinList(filter: string): Promise<GemList<ConveyorBeltTwin>> {
        return await FtdtManager.getSingleton()._doGetFilteredConveyorBeltTwinList(filter);
    }

    abstract _doGetFilteredConveyorBeltTwinList(filter: string): Promise<GemList<ConveyorBeltTwin>>;

    public static async loadAllConveyorBeltTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<ConveyorBeltTwin>> {
        return await FtdtManager.getSingleton()._doLoadAllConveyorBeltTwinWithIDs(gemIDs);
    }

    abstract _doLoadAllConveyorBeltTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<ConveyorBeltTwin>>;

    public static conveyorBeltTwinBuilderFromId(gemId: number): ConveyorBeltTwinBuilder {
        return FtdtManager.getSingleton()._doConveyorBeltTwinBuilderFromId(gemId);
    }

    abstract _doConveyorBeltTwinBuilderFromId(gemId: number): ConveyorBeltTwinBuilder;

    public static async conveyorBeltTwinBuilder(): Promise<ConveyorBeltTwinBuilder> {
        return await FtdtManager.getSingleton()._doConveyorBeltTwinBuilder();
    }

    async _doConveyorBeltTwinBuilder(): Promise<ConveyorBeltTwinBuilder> {
        return FtdtManager.getSingleton()._doConveyorBeltTwinBuilderFromId((await this._doGetFreeGemId()));
    }

    public static conveyorBeltTwinDeSerBuilder(): ConveyorBeltTwinDeSerBuilder {
        return FtdtManager.getSingleton()._doConveyorBeltTwinDeSerBuilder();
    }

    abstract _doConveyorBeltTwinDeSerBuilder(): ConveyorBeltTwinDeSerBuilder;

    public static async deleteConveyorBeltTwin$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteConveyorBeltTwin$java_lang_Long(gemId);
    }

    async _doDeleteConveyorBeltTwin$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteConveyorBeltTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteConveyorBeltTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteConveyorBeltTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteConveyorBeltTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteConveyorBeltTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteConveyorBeltTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteConveyorBeltTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteConveyorBeltTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteConveyorBeltTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteConveyorBeltTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addConveyorBeltTwin(conveyorBeltTwin: ConveyorBeltTwin) {
        await FtdtManager.getSingleton()._doAddConveyorBeltTwin(conveyorBeltTwin);
    }

    async _doAddConveyorBeltTwin(o: ConveyorBeltTwin) {
        await this._doAddWithScopeConveyorBeltTwin(o, NotificationScope.ALL);
    }

    public static async addWithScopeConveyorBeltTwin(conveyorBeltTwin: ConveyorBeltTwin, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeConveyorBeltTwin(conveyorBeltTwin, scope);
    }

    abstract _doAddWithScopeConveyorBeltTwin(o: ConveyorBeltTwin, scope: NotificationScope);

    public static async createMultiProcessingTwinGem(gemId: number): Promise<Gem<MultiProcessingTwin>> {
        return await FtdtManager.getSingleton()._doCreateMultiProcessingTwinGem(gemId);
    }

    async _doCreateMultiProcessingTwinGem(gemId: number): Promise<Gem<MultiProcessingTwin>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (MultiProcessingTwin | null) = await this._doMultiProcessingTwinOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getMultiProcessingTwinSure(gemId: number): Promise<MultiProcessingTwin> {
        return await FtdtManager.getSingleton()._doGetMultiProcessingTwinSure(gemId);
    }

    abstract _doGetMultiProcessingTwinSure(gemId: number): Promise<MultiProcessingTwin>;

    public static isLoadedMultiProcessingTwin(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedMultiProcessingTwin(gemId);
    }

    abstract _isLoadedMultiProcessingTwin(gemId: number): boolean;

    public static async multiProcessingTwinOpt(gemId: number): Promise<(MultiProcessingTwin | null)> {
        return await FtdtManager.getSingleton()._doMultiProcessingTwinOpt(gemId);
    }

    abstract _doMultiProcessingTwinOpt(gemId: number): Promise<(MultiProcessingTwin | null)>;

    public static async getMultiProcessingTwinList(): Promise<GemList<MultiProcessingTwin>> {
        return await FtdtManager.getSingleton()._doGetMultiProcessingTwinList();
    }

    abstract _doGetMultiProcessingTwinList(): Promise<GemList<MultiProcessingTwin>>;

    public static async getFilteredMultiProcessingTwinList(filter: string): Promise<GemList<MultiProcessingTwin>> {
        return await FtdtManager.getSingleton()._doGetFilteredMultiProcessingTwinList(filter);
    }

    abstract _doGetFilteredMultiProcessingTwinList(filter: string): Promise<GemList<MultiProcessingTwin>>;

    public static async loadAllMultiProcessingTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MultiProcessingTwin>> {
        return await FtdtManager.getSingleton()._doLoadAllMultiProcessingTwinWithIDs(gemIDs);
    }

    abstract _doLoadAllMultiProcessingTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MultiProcessingTwin>>;

    public static multiProcessingTwinBuilderFromId(gemId: number): MultiProcessingTwinBuilder {
        return FtdtManager.getSingleton()._doMultiProcessingTwinBuilderFromId(gemId);
    }

    abstract _doMultiProcessingTwinBuilderFromId(gemId: number): MultiProcessingTwinBuilder;

    public static async multiProcessingTwinBuilder(): Promise<MultiProcessingTwinBuilder> {
        return await FtdtManager.getSingleton()._doMultiProcessingTwinBuilder();
    }

    async _doMultiProcessingTwinBuilder(): Promise<MultiProcessingTwinBuilder> {
        return FtdtManager.getSingleton()._doMultiProcessingTwinBuilderFromId((await this._doGetFreeGemId()));
    }

    public static multiProcessingTwinDeSerBuilder(): MultiProcessingTwinDeSerBuilder {
        return FtdtManager.getSingleton()._doMultiProcessingTwinDeSerBuilder();
    }

    abstract _doMultiProcessingTwinDeSerBuilder(): MultiProcessingTwinDeSerBuilder;

    public static async deleteMultiProcessingTwin$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteMultiProcessingTwin$java_lang_Long(gemId);
    }

    async _doDeleteMultiProcessingTwin$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteMultiProcessingTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteMultiProcessingTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteMultiProcessingTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteMultiProcessingTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteMultiProcessingTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteMultiProcessingTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteMultiProcessingTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteMultiProcessingTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteMultiProcessingTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteMultiProcessingTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addMultiProcessingTwin(multiProcessingTwin: MultiProcessingTwin) {
        await FtdtManager.getSingleton()._doAddMultiProcessingTwin(multiProcessingTwin);
    }

    async _doAddMultiProcessingTwin(o: MultiProcessingTwin) {
        await this._doAddWithScopeMultiProcessingTwin(o, NotificationScope.ALL);
    }

    public static async addWithScopeMultiProcessingTwin(multiProcessingTwin: MultiProcessingTwin, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeMultiProcessingTwin(multiProcessingTwin, scope);
    }

    abstract _doAddWithScopeMultiProcessingTwin(o: MultiProcessingTwin, scope: NotificationScope);

    public static async createHighBayTwinGem(gemId: number): Promise<Gem<HighBayTwin>> {
        return await FtdtManager.getSingleton()._doCreateHighBayTwinGem(gemId);
    }

    async _doCreateHighBayTwinGem(gemId: number): Promise<Gem<HighBayTwin>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (HighBayTwin | null) = await this._doHighBayTwinOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getHighBayTwinSure(gemId: number): Promise<HighBayTwin> {
        return await FtdtManager.getSingleton()._doGetHighBayTwinSure(gemId);
    }

    abstract _doGetHighBayTwinSure(gemId: number): Promise<HighBayTwin>;

    public static isLoadedHighBayTwin(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedHighBayTwin(gemId);
    }

    abstract _isLoadedHighBayTwin(gemId: number): boolean;

    public static async highBayTwinOpt(gemId: number): Promise<(HighBayTwin | null)> {
        return await FtdtManager.getSingleton()._doHighBayTwinOpt(gemId);
    }

    abstract _doHighBayTwinOpt(gemId: number): Promise<(HighBayTwin | null)>;

    public static async getHighBayTwinList(): Promise<GemList<HighBayTwin>> {
        return await FtdtManager.getSingleton()._doGetHighBayTwinList();
    }

    abstract _doGetHighBayTwinList(): Promise<GemList<HighBayTwin>>;

    public static async getFilteredHighBayTwinList(filter: string): Promise<GemList<HighBayTwin>> {
        return await FtdtManager.getSingleton()._doGetFilteredHighBayTwinList(filter);
    }

    abstract _doGetFilteredHighBayTwinList(filter: string): Promise<GemList<HighBayTwin>>;

    public static async loadAllHighBayTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<HighBayTwin>> {
        return await FtdtManager.getSingleton()._doLoadAllHighBayTwinWithIDs(gemIDs);
    }

    abstract _doLoadAllHighBayTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<HighBayTwin>>;

    public static highBayTwinBuilderFromId(gemId: number): HighBayTwinBuilder {
        return FtdtManager.getSingleton()._doHighBayTwinBuilderFromId(gemId);
    }

    abstract _doHighBayTwinBuilderFromId(gemId: number): HighBayTwinBuilder;

    public static async highBayTwinBuilder(): Promise<HighBayTwinBuilder> {
        return await FtdtManager.getSingleton()._doHighBayTwinBuilder();
    }

    async _doHighBayTwinBuilder(): Promise<HighBayTwinBuilder> {
        return FtdtManager.getSingleton()._doHighBayTwinBuilderFromId((await this._doGetFreeGemId()));
    }

    public static highBayTwinDeSerBuilder(): HighBayTwinDeSerBuilder {
        return FtdtManager.getSingleton()._doHighBayTwinDeSerBuilder();
    }

    abstract _doHighBayTwinDeSerBuilder(): HighBayTwinDeSerBuilder;

    public static async deleteHighBayTwin$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteHighBayTwin$java_lang_Long(gemId);
    }

    async _doDeleteHighBayTwin$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteHighBayTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteHighBayTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteHighBayTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteHighBayTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteHighBayTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteHighBayTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteHighBayTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteHighBayTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteHighBayTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteHighBayTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addHighBayTwin(highBayTwin: HighBayTwin) {
        await FtdtManager.getSingleton()._doAddHighBayTwin(highBayTwin);
    }

    async _doAddHighBayTwin(o: HighBayTwin) {
        await this._doAddWithScopeHighBayTwin(o, NotificationScope.ALL);
    }

    public static async addWithScopeHighBayTwin(highBayTwin: HighBayTwin, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeHighBayTwin(highBayTwin, scope);
    }

    abstract _doAddWithScopeHighBayTwin(o: HighBayTwin, scope: NotificationScope);

    public static async createSortingLineSnapshotGem(gemId: number): Promise<Gem<SortingLineSnapshot>> {
        return await FtdtManager.getSingleton()._doCreateSortingLineSnapshotGem(gemId);
    }

    async _doCreateSortingLineSnapshotGem(gemId: number): Promise<Gem<SortingLineSnapshot>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (SortingLineSnapshot | null) = await this._doSortingLineSnapshotOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSortingLineSnapshotSure(gemId: number): Promise<SortingLineSnapshot> {
        return await FtdtManager.getSingleton()._doGetSortingLineSnapshotSure(gemId);
    }

    abstract _doGetSortingLineSnapshotSure(gemId: number): Promise<SortingLineSnapshot>;

    public static isLoadedSortingLineSnapshot(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedSortingLineSnapshot(gemId);
    }

    abstract _isLoadedSortingLineSnapshot(gemId: number): boolean;

    public static async sortingLineSnapshotOpt(gemId: number): Promise<(SortingLineSnapshot | null)> {
        return await FtdtManager.getSingleton()._doSortingLineSnapshotOpt(gemId);
    }

    abstract _doSortingLineSnapshotOpt(gemId: number): Promise<(SortingLineSnapshot | null)>;

    public static async getSortingLineSnapshotList(): Promise<GemList<SortingLineSnapshot>> {
        return await FtdtManager.getSingleton()._doGetSortingLineSnapshotList();
    }

    abstract _doGetSortingLineSnapshotList(): Promise<GemList<SortingLineSnapshot>>;

    public static async getFilteredSortingLineSnapshotList(filter: string): Promise<GemList<SortingLineSnapshot>> {
        return await FtdtManager.getSingleton()._doGetFilteredSortingLineSnapshotList(filter);
    }

    abstract _doGetFilteredSortingLineSnapshotList(filter: string): Promise<GemList<SortingLineSnapshot>>;

    public static async loadAllSortingLineSnapshotWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SortingLineSnapshot>> {
        return await FtdtManager.getSingleton()._doLoadAllSortingLineSnapshotWithIDs(gemIDs);
    }

    abstract _doLoadAllSortingLineSnapshotWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SortingLineSnapshot>>;

    public static sortingLineSnapshotBuilderFromId(gemId: number): SortingLineSnapshotBuilder {
        return FtdtManager.getSingleton()._doSortingLineSnapshotBuilderFromId(gemId);
    }

    abstract _doSortingLineSnapshotBuilderFromId(gemId: number): SortingLineSnapshotBuilder;

    public static async sortingLineSnapshotBuilder(): Promise<SortingLineSnapshotBuilder> {
        return await FtdtManager.getSingleton()._doSortingLineSnapshotBuilder();
    }

    async _doSortingLineSnapshotBuilder(): Promise<SortingLineSnapshotBuilder> {
        return FtdtManager.getSingleton()._doSortingLineSnapshotBuilderFromId((await this._doGetFreeGemId()));
    }

    public static sortingLineSnapshotDeSerBuilder(): SortingLineSnapshotDeSerBuilder {
        return FtdtManager.getSingleton()._doSortingLineSnapshotDeSerBuilder();
    }

    abstract _doSortingLineSnapshotDeSerBuilder(): SortingLineSnapshotDeSerBuilder;

    public static async deleteSortingLineSnapshot$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteSortingLineSnapshot$java_lang_Long(gemId);
    }

    async _doDeleteSortingLineSnapshot$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteSortingLineSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteSortingLineSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteSortingLineSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteSortingLineSnapshot(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteSortingLineSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteSortingLineSnapshot$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteSortingLineSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteSortingLineSnapshot(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSortingLineSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSortingLineSnapshot$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addSortingLineSnapshot(sortingLineSnapshot: SortingLineSnapshot) {
        await FtdtManager.getSingleton()._doAddSortingLineSnapshot(sortingLineSnapshot);
    }

    async _doAddSortingLineSnapshot(o: SortingLineSnapshot) {
        await this._doAddWithScopeSortingLineSnapshot(o, NotificationScope.ALL);
    }

    public static async addWithScopeSortingLineSnapshot(sortingLineSnapshot: SortingLineSnapshot, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeSortingLineSnapshot(sortingLineSnapshot, scope);
    }

    abstract _doAddWithScopeSortingLineSnapshot(o: SortingLineSnapshot, scope: NotificationScope);

    public static async createVacuumGripperSnapshotGem(gemId: number): Promise<Gem<VacuumGripperSnapshot>> {
        return await FtdtManager.getSingleton()._doCreateVacuumGripperSnapshotGem(gemId);
    }

    async _doCreateVacuumGripperSnapshotGem(gemId: number): Promise<Gem<VacuumGripperSnapshot>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (VacuumGripperSnapshot | null) = await this._doVacuumGripperSnapshotOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getVacuumGripperSnapshotSure(gemId: number): Promise<VacuumGripperSnapshot> {
        return await FtdtManager.getSingleton()._doGetVacuumGripperSnapshotSure(gemId);
    }

    abstract _doGetVacuumGripperSnapshotSure(gemId: number): Promise<VacuumGripperSnapshot>;

    public static isLoadedVacuumGripperSnapshot(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedVacuumGripperSnapshot(gemId);
    }

    abstract _isLoadedVacuumGripperSnapshot(gemId: number): boolean;

    public static async vacuumGripperSnapshotOpt(gemId: number): Promise<(VacuumGripperSnapshot | null)> {
        return await FtdtManager.getSingleton()._doVacuumGripperSnapshotOpt(gemId);
    }

    abstract _doVacuumGripperSnapshotOpt(gemId: number): Promise<(VacuumGripperSnapshot | null)>;

    public static async getVacuumGripperSnapshotList(): Promise<GemList<VacuumGripperSnapshot>> {
        return await FtdtManager.getSingleton()._doGetVacuumGripperSnapshotList();
    }

    abstract _doGetVacuumGripperSnapshotList(): Promise<GemList<VacuumGripperSnapshot>>;

    public static async getFilteredVacuumGripperSnapshotList(filter: string): Promise<GemList<VacuumGripperSnapshot>> {
        return await FtdtManager.getSingleton()._doGetFilteredVacuumGripperSnapshotList(filter);
    }

    abstract _doGetFilteredVacuumGripperSnapshotList(filter: string): Promise<GemList<VacuumGripperSnapshot>>;

    public static async loadAllVacuumGripperSnapshotWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<VacuumGripperSnapshot>> {
        return await FtdtManager.getSingleton()._doLoadAllVacuumGripperSnapshotWithIDs(gemIDs);
    }

    abstract _doLoadAllVacuumGripperSnapshotWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<VacuumGripperSnapshot>>;

    public static vacuumGripperSnapshotBuilderFromId(gemId: number): VacuumGripperSnapshotBuilder {
        return FtdtManager.getSingleton()._doVacuumGripperSnapshotBuilderFromId(gemId);
    }

    abstract _doVacuumGripperSnapshotBuilderFromId(gemId: number): VacuumGripperSnapshotBuilder;

    public static async vacuumGripperSnapshotBuilder(): Promise<VacuumGripperSnapshotBuilder> {
        return await FtdtManager.getSingleton()._doVacuumGripperSnapshotBuilder();
    }

    async _doVacuumGripperSnapshotBuilder(): Promise<VacuumGripperSnapshotBuilder> {
        return FtdtManager.getSingleton()._doVacuumGripperSnapshotBuilderFromId((await this._doGetFreeGemId()));
    }

    public static vacuumGripperSnapshotDeSerBuilder(): VacuumGripperSnapshotDeSerBuilder {
        return FtdtManager.getSingleton()._doVacuumGripperSnapshotDeSerBuilder();
    }

    abstract _doVacuumGripperSnapshotDeSerBuilder(): VacuumGripperSnapshotDeSerBuilder;

    public static async deleteVacuumGripperSnapshot$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteVacuumGripperSnapshot$java_lang_Long(gemId);
    }

    async _doDeleteVacuumGripperSnapshot$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteVacuumGripperSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteVacuumGripperSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteVacuumGripperSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteVacuumGripperSnapshot(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteVacuumGripperSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteVacuumGripperSnapshot$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteVacuumGripperSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteVacuumGripperSnapshot(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteVacuumGripperSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteVacuumGripperSnapshot$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addVacuumGripperSnapshot(vacuumGripperSnapshot: VacuumGripperSnapshot) {
        await FtdtManager.getSingleton()._doAddVacuumGripperSnapshot(vacuumGripperSnapshot);
    }

    async _doAddVacuumGripperSnapshot(o: VacuumGripperSnapshot) {
        await this._doAddWithScopeVacuumGripperSnapshot(o, NotificationScope.ALL);
    }

    public static async addWithScopeVacuumGripperSnapshot(vacuumGripperSnapshot: VacuumGripperSnapshot, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeVacuumGripperSnapshot(vacuumGripperSnapshot, scope);
    }

    abstract _doAddWithScopeVacuumGripperSnapshot(o: VacuumGripperSnapshot, scope: NotificationScope);

    public static async createConveyorBeltSnapshotGem(gemId: number): Promise<Gem<ConveyorBeltSnapshot>> {
        return await FtdtManager.getSingleton()._doCreateConveyorBeltSnapshotGem(gemId);
    }

    async _doCreateConveyorBeltSnapshotGem(gemId: number): Promise<Gem<ConveyorBeltSnapshot>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (ConveyorBeltSnapshot | null) = await this._doConveyorBeltSnapshotOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getConveyorBeltSnapshotSure(gemId: number): Promise<ConveyorBeltSnapshot> {
        return await FtdtManager.getSingleton()._doGetConveyorBeltSnapshotSure(gemId);
    }

    abstract _doGetConveyorBeltSnapshotSure(gemId: number): Promise<ConveyorBeltSnapshot>;

    public static isLoadedConveyorBeltSnapshot(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedConveyorBeltSnapshot(gemId);
    }

    abstract _isLoadedConveyorBeltSnapshot(gemId: number): boolean;

    public static async conveyorBeltSnapshotOpt(gemId: number): Promise<(ConveyorBeltSnapshot | null)> {
        return await FtdtManager.getSingleton()._doConveyorBeltSnapshotOpt(gemId);
    }

    abstract _doConveyorBeltSnapshotOpt(gemId: number): Promise<(ConveyorBeltSnapshot | null)>;

    public static async getConveyorBeltSnapshotList(): Promise<GemList<ConveyorBeltSnapshot>> {
        return await FtdtManager.getSingleton()._doGetConveyorBeltSnapshotList();
    }

    abstract _doGetConveyorBeltSnapshotList(): Promise<GemList<ConveyorBeltSnapshot>>;

    public static async getFilteredConveyorBeltSnapshotList(filter: string): Promise<GemList<ConveyorBeltSnapshot>> {
        return await FtdtManager.getSingleton()._doGetFilteredConveyorBeltSnapshotList(filter);
    }

    abstract _doGetFilteredConveyorBeltSnapshotList(filter: string): Promise<GemList<ConveyorBeltSnapshot>>;

    public static async loadAllConveyorBeltSnapshotWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<ConveyorBeltSnapshot>> {
        return await FtdtManager.getSingleton()._doLoadAllConveyorBeltSnapshotWithIDs(gemIDs);
    }

    abstract _doLoadAllConveyorBeltSnapshotWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<ConveyorBeltSnapshot>>;

    public static conveyorBeltSnapshotBuilderFromId(gemId: number): ConveyorBeltSnapshotBuilder {
        return FtdtManager.getSingleton()._doConveyorBeltSnapshotBuilderFromId(gemId);
    }

    abstract _doConveyorBeltSnapshotBuilderFromId(gemId: number): ConveyorBeltSnapshotBuilder;

    public static async conveyorBeltSnapshotBuilder(): Promise<ConveyorBeltSnapshotBuilder> {
        return await FtdtManager.getSingleton()._doConveyorBeltSnapshotBuilder();
    }

    async _doConveyorBeltSnapshotBuilder(): Promise<ConveyorBeltSnapshotBuilder> {
        return FtdtManager.getSingleton()._doConveyorBeltSnapshotBuilderFromId((await this._doGetFreeGemId()));
    }

    public static conveyorBeltSnapshotDeSerBuilder(): ConveyorBeltSnapshotDeSerBuilder {
        return FtdtManager.getSingleton()._doConveyorBeltSnapshotDeSerBuilder();
    }

    abstract _doConveyorBeltSnapshotDeSerBuilder(): ConveyorBeltSnapshotDeSerBuilder;

    public static async deleteConveyorBeltSnapshot$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteConveyorBeltSnapshot$java_lang_Long(gemId);
    }

    async _doDeleteConveyorBeltSnapshot$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteConveyorBeltSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteConveyorBeltSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteConveyorBeltSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteConveyorBeltSnapshot(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteConveyorBeltSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteConveyorBeltSnapshot$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteConveyorBeltSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteConveyorBeltSnapshot(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteConveyorBeltSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteConveyorBeltSnapshot$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addConveyorBeltSnapshot(conveyorBeltSnapshot: ConveyorBeltSnapshot) {
        await FtdtManager.getSingleton()._doAddConveyorBeltSnapshot(conveyorBeltSnapshot);
    }

    async _doAddConveyorBeltSnapshot(o: ConveyorBeltSnapshot) {
        await this._doAddWithScopeConveyorBeltSnapshot(o, NotificationScope.ALL);
    }

    public static async addWithScopeConveyorBeltSnapshot(conveyorBeltSnapshot: ConveyorBeltSnapshot, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeConveyorBeltSnapshot(conveyorBeltSnapshot, scope);
    }

    abstract _doAddWithScopeConveyorBeltSnapshot(o: ConveyorBeltSnapshot, scope: NotificationScope);

    public static async createMultiProcessingSnapshotGem(gemId: number): Promise<Gem<MultiProcessingSnapshot>> {
        return await FtdtManager.getSingleton()._doCreateMultiProcessingSnapshotGem(gemId);
    }

    async _doCreateMultiProcessingSnapshotGem(gemId: number): Promise<Gem<MultiProcessingSnapshot>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (MultiProcessingSnapshot | null) = await this._doMultiProcessingSnapshotOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getMultiProcessingSnapshotSure(gemId: number): Promise<MultiProcessingSnapshot> {
        return await FtdtManager.getSingleton()._doGetMultiProcessingSnapshotSure(gemId);
    }

    abstract _doGetMultiProcessingSnapshotSure(gemId: number): Promise<MultiProcessingSnapshot>;

    public static isLoadedMultiProcessingSnapshot(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedMultiProcessingSnapshot(gemId);
    }

    abstract _isLoadedMultiProcessingSnapshot(gemId: number): boolean;

    public static async multiProcessingSnapshotOpt(gemId: number): Promise<(MultiProcessingSnapshot | null)> {
        return await FtdtManager.getSingleton()._doMultiProcessingSnapshotOpt(gemId);
    }

    abstract _doMultiProcessingSnapshotOpt(gemId: number): Promise<(MultiProcessingSnapshot | null)>;

    public static async getMultiProcessingSnapshotList(): Promise<GemList<MultiProcessingSnapshot>> {
        return await FtdtManager.getSingleton()._doGetMultiProcessingSnapshotList();
    }

    abstract _doGetMultiProcessingSnapshotList(): Promise<GemList<MultiProcessingSnapshot>>;

    public static async getFilteredMultiProcessingSnapshotList(filter: string): Promise<GemList<MultiProcessingSnapshot>> {
        return await FtdtManager.getSingleton()._doGetFilteredMultiProcessingSnapshotList(filter);
    }

    abstract _doGetFilteredMultiProcessingSnapshotList(filter: string): Promise<GemList<MultiProcessingSnapshot>>;

    public static async loadAllMultiProcessingSnapshotWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MultiProcessingSnapshot>> {
        return await FtdtManager.getSingleton()._doLoadAllMultiProcessingSnapshotWithIDs(gemIDs);
    }

    abstract _doLoadAllMultiProcessingSnapshotWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MultiProcessingSnapshot>>;

    public static multiProcessingSnapshotBuilderFromId(gemId: number): MultiProcessingSnapshotBuilder {
        return FtdtManager.getSingleton()._doMultiProcessingSnapshotBuilderFromId(gemId);
    }

    abstract _doMultiProcessingSnapshotBuilderFromId(gemId: number): MultiProcessingSnapshotBuilder;

    public static async multiProcessingSnapshotBuilder(): Promise<MultiProcessingSnapshotBuilder> {
        return await FtdtManager.getSingleton()._doMultiProcessingSnapshotBuilder();
    }

    async _doMultiProcessingSnapshotBuilder(): Promise<MultiProcessingSnapshotBuilder> {
        return FtdtManager.getSingleton()._doMultiProcessingSnapshotBuilderFromId((await this._doGetFreeGemId()));
    }

    public static multiProcessingSnapshotDeSerBuilder(): MultiProcessingSnapshotDeSerBuilder {
        return FtdtManager.getSingleton()._doMultiProcessingSnapshotDeSerBuilder();
    }

    abstract _doMultiProcessingSnapshotDeSerBuilder(): MultiProcessingSnapshotDeSerBuilder;

    public static async deleteMultiProcessingSnapshot$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteMultiProcessingSnapshot$java_lang_Long(gemId);
    }

    async _doDeleteMultiProcessingSnapshot$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteMultiProcessingSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteMultiProcessingSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteMultiProcessingSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteMultiProcessingSnapshot(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteMultiProcessingSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteMultiProcessingSnapshot$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteMultiProcessingSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteMultiProcessingSnapshot(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteMultiProcessingSnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteMultiProcessingSnapshot$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addMultiProcessingSnapshot(multiProcessingSnapshot: MultiProcessingSnapshot) {
        await FtdtManager.getSingleton()._doAddMultiProcessingSnapshot(multiProcessingSnapshot);
    }

    async _doAddMultiProcessingSnapshot(o: MultiProcessingSnapshot) {
        await this._doAddWithScopeMultiProcessingSnapshot(o, NotificationScope.ALL);
    }

    public static async addWithScopeMultiProcessingSnapshot(multiProcessingSnapshot: MultiProcessingSnapshot, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeMultiProcessingSnapshot(multiProcessingSnapshot, scope);
    }

    abstract _doAddWithScopeMultiProcessingSnapshot(o: MultiProcessingSnapshot, scope: NotificationScope);

    public static async createHighBaySnapshotGem(gemId: number): Promise<Gem<HighBaySnapshot>> {
        return await FtdtManager.getSingleton()._doCreateHighBaySnapshotGem(gemId);
    }

    async _doCreateHighBaySnapshotGem(gemId: number): Promise<Gem<HighBaySnapshot>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (HighBaySnapshot | null) = await this._doHighBaySnapshotOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getHighBaySnapshotSure(gemId: number): Promise<HighBaySnapshot> {
        return await FtdtManager.getSingleton()._doGetHighBaySnapshotSure(gemId);
    }

    abstract _doGetHighBaySnapshotSure(gemId: number): Promise<HighBaySnapshot>;

    public static isLoadedHighBaySnapshot(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedHighBaySnapshot(gemId);
    }

    abstract _isLoadedHighBaySnapshot(gemId: number): boolean;

    public static async highBaySnapshotOpt(gemId: number): Promise<(HighBaySnapshot | null)> {
        return await FtdtManager.getSingleton()._doHighBaySnapshotOpt(gemId);
    }

    abstract _doHighBaySnapshotOpt(gemId: number): Promise<(HighBaySnapshot | null)>;

    public static async getHighBaySnapshotList(): Promise<GemList<HighBaySnapshot>> {
        return await FtdtManager.getSingleton()._doGetHighBaySnapshotList();
    }

    abstract _doGetHighBaySnapshotList(): Promise<GemList<HighBaySnapshot>>;

    public static async getFilteredHighBaySnapshotList(filter: string): Promise<GemList<HighBaySnapshot>> {
        return await FtdtManager.getSingleton()._doGetFilteredHighBaySnapshotList(filter);
    }

    abstract _doGetFilteredHighBaySnapshotList(filter: string): Promise<GemList<HighBaySnapshot>>;

    public static async loadAllHighBaySnapshotWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<HighBaySnapshot>> {
        return await FtdtManager.getSingleton()._doLoadAllHighBaySnapshotWithIDs(gemIDs);
    }

    abstract _doLoadAllHighBaySnapshotWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<HighBaySnapshot>>;

    public static highBaySnapshotBuilderFromId(gemId: number): HighBaySnapshotBuilder {
        return FtdtManager.getSingleton()._doHighBaySnapshotBuilderFromId(gemId);
    }

    abstract _doHighBaySnapshotBuilderFromId(gemId: number): HighBaySnapshotBuilder;

    public static async highBaySnapshotBuilder(): Promise<HighBaySnapshotBuilder> {
        return await FtdtManager.getSingleton()._doHighBaySnapshotBuilder();
    }

    async _doHighBaySnapshotBuilder(): Promise<HighBaySnapshotBuilder> {
        return FtdtManager.getSingleton()._doHighBaySnapshotBuilderFromId((await this._doGetFreeGemId()));
    }

    public static highBaySnapshotDeSerBuilder(): HighBaySnapshotDeSerBuilder {
        return FtdtManager.getSingleton()._doHighBaySnapshotDeSerBuilder();
    }

    abstract _doHighBaySnapshotDeSerBuilder(): HighBaySnapshotDeSerBuilder;

    public static async deleteHighBaySnapshot$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteHighBaySnapshot$java_lang_Long(gemId);
    }

    async _doDeleteHighBaySnapshot$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteHighBaySnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteHighBaySnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteHighBaySnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteHighBaySnapshot(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteHighBaySnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteHighBaySnapshot$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteHighBaySnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteHighBaySnapshot(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteHighBaySnapshot$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteHighBaySnapshot$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addHighBaySnapshot(highBaySnapshot: HighBaySnapshot) {
        await FtdtManager.getSingleton()._doAddHighBaySnapshot(highBaySnapshot);
    }

    async _doAddHighBaySnapshot(o: HighBaySnapshot) {
        await this._doAddWithScopeHighBaySnapshot(o, NotificationScope.ALL);
    }

    public static async addWithScopeHighBaySnapshot(highBaySnapshot: HighBaySnapshot, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeHighBaySnapshot(highBaySnapshot, scope);
    }

    abstract _doAddWithScopeHighBaySnapshot(o: HighBaySnapshot, scope: NotificationScope);

    public static async createActivitySampleGem(gemId: number): Promise<Gem<ActivitySample>> {
        return await FtdtManager.getSingleton()._doCreateActivitySampleGem(gemId);
    }

    async _doCreateActivitySampleGem(gemId: number): Promise<Gem<ActivitySample>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (ActivitySample | null) = await this._doActivitySampleOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getActivitySampleSure(gemId: number): Promise<ActivitySample> {
        return await FtdtManager.getSingleton()._doGetActivitySampleSure(gemId);
    }

    abstract _doGetActivitySampleSure(gemId: number): Promise<ActivitySample>;

    public static isLoadedActivitySample(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedActivitySample(gemId);
    }

    abstract _isLoadedActivitySample(gemId: number): boolean;

    public static async activitySampleOpt(gemId: number): Promise<(ActivitySample | null)> {
        return await FtdtManager.getSingleton()._doActivitySampleOpt(gemId);
    }

    abstract _doActivitySampleOpt(gemId: number): Promise<(ActivitySample | null)>;

    public static async getActivitySampleList(): Promise<GemList<ActivitySample>> {
        return await FtdtManager.getSingleton()._doGetActivitySampleList();
    }

    abstract _doGetActivitySampleList(): Promise<GemList<ActivitySample>>;

    public static async getFilteredActivitySampleList(filter: string): Promise<GemList<ActivitySample>> {
        return await FtdtManager.getSingleton()._doGetFilteredActivitySampleList(filter);
    }

    abstract _doGetFilteredActivitySampleList(filter: string): Promise<GemList<ActivitySample>>;

    public static async loadAllActivitySampleWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<ActivitySample>> {
        return await FtdtManager.getSingleton()._doLoadAllActivitySampleWithIDs(gemIDs);
    }

    abstract _doLoadAllActivitySampleWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<ActivitySample>>;

    public static activitySampleBuilderFromId(gemId: number): ActivitySampleBuilder {
        return FtdtManager.getSingleton()._doActivitySampleBuilderFromId(gemId);
    }

    abstract _doActivitySampleBuilderFromId(gemId: number): ActivitySampleBuilder;

    public static async activitySampleBuilder(): Promise<ActivitySampleBuilder> {
        return await FtdtManager.getSingleton()._doActivitySampleBuilder();
    }

    async _doActivitySampleBuilder(): Promise<ActivitySampleBuilder> {
        return FtdtManager.getSingleton()._doActivitySampleBuilderFromId((await this._doGetFreeGemId()));
    }

    public static activitySampleDeSerBuilder(): ActivitySampleDeSerBuilder {
        return FtdtManager.getSingleton()._doActivitySampleDeSerBuilder();
    }

    abstract _doActivitySampleDeSerBuilder(): ActivitySampleDeSerBuilder;

    public static async deleteActivitySample$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteActivitySample$java_lang_Long(gemId);
    }

    async _doDeleteActivitySample$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteActivitySample$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteActivitySample$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteActivitySample$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteActivitySample(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteActivitySample$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteActivitySample$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteActivitySample$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteActivitySample(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteActivitySample$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteActivitySample$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addActivitySample(activitySample: ActivitySample) {
        await FtdtManager.getSingleton()._doAddActivitySample(activitySample);
    }

    async _doAddActivitySample(o: ActivitySample) {
        await this._doAddWithScopeActivitySample(o, NotificationScope.ALL);
    }

    public static async addWithScopeActivitySample(activitySample: ActivitySample, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeActivitySample(activitySample, scope);
    }

    abstract _doAddWithScopeActivitySample(o: ActivitySample, scope: NotificationScope);

    public static async createSimulationRunGem(gemId: number): Promise<Gem<SimulationRun>> {
        return await FtdtManager.getSingleton()._doCreateSimulationRunGem(gemId);
    }

    async _doCreateSimulationRunGem(gemId: number): Promise<Gem<SimulationRun>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (SimulationRun | null) = await this._doSimulationRunOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSimulationRunSure(gemId: number): Promise<SimulationRun> {
        return await FtdtManager.getSingleton()._doGetSimulationRunSure(gemId);
    }

    abstract _doGetSimulationRunSure(gemId: number): Promise<SimulationRun>;

    public static isLoadedSimulationRun(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedSimulationRun(gemId);
    }

    abstract _isLoadedSimulationRun(gemId: number): boolean;

    public static async simulationRunOpt(gemId: number): Promise<(SimulationRun | null)> {
        return await FtdtManager.getSingleton()._doSimulationRunOpt(gemId);
    }

    abstract _doSimulationRunOpt(gemId: number): Promise<(SimulationRun | null)>;

    public static async getSimulationRunList(): Promise<GemList<SimulationRun>> {
        return await FtdtManager.getSingleton()._doGetSimulationRunList();
    }

    abstract _doGetSimulationRunList(): Promise<GemList<SimulationRun>>;

    public static async getFilteredSimulationRunList(filter: string): Promise<GemList<SimulationRun>> {
        return await FtdtManager.getSingleton()._doGetFilteredSimulationRunList(filter);
    }

    abstract _doGetFilteredSimulationRunList(filter: string): Promise<GemList<SimulationRun>>;

    public static async loadAllSimulationRunWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimulationRun>> {
        return await FtdtManager.getSingleton()._doLoadAllSimulationRunWithIDs(gemIDs);
    }

    abstract _doLoadAllSimulationRunWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimulationRun>>;

    public static simulationRunBuilderFromId(gemId: number): SimulationRunBuilder {
        return FtdtManager.getSingleton()._doSimulationRunBuilderFromId(gemId);
    }

    abstract _doSimulationRunBuilderFromId(gemId: number): SimulationRunBuilder;

    public static async simulationRunBuilder(): Promise<SimulationRunBuilder> {
        return await FtdtManager.getSingleton()._doSimulationRunBuilder();
    }

    async _doSimulationRunBuilder(): Promise<SimulationRunBuilder> {
        return FtdtManager.getSingleton()._doSimulationRunBuilderFromId((await this._doGetFreeGemId()));
    }

    public static simulationRunDeSerBuilder(): SimulationRunDeSerBuilder {
        return FtdtManager.getSingleton()._doSimulationRunDeSerBuilder();
    }

    abstract _doSimulationRunDeSerBuilder(): SimulationRunDeSerBuilder;

    public static async deleteSimulationRun$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteSimulationRun$java_lang_Long(gemId);
    }

    async _doDeleteSimulationRun$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteSimulationRun$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteSimulationRun$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteSimulationRun$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteSimulationRun(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteSimulationRun$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteSimulationRun$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteSimulationRun$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteSimulationRun(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimulationRun$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimulationRun$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addSimulationRun(simulationRun: SimulationRun) {
        await FtdtManager.getSingleton()._doAddSimulationRun(simulationRun);
    }

    async _doAddSimulationRun(o: SimulationRun) {
        await this._doAddWithScopeSimulationRun(o, NotificationScope.ALL);
    }

    public static async addWithScopeSimulationRun(simulationRun: SimulationRun, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeSimulationRun(simulationRun, scope);
    }

    abstract _doAddWithScopeSimulationRun(o: SimulationRun, scope: NotificationScope);

    public static async createSimulationRun_Results(gemId: number, size: number, initialIds: IUMLPList<number>): Promise<GemList<MachineResult>> {
        return await FtdtManager.getSingleton()._doCreateSimulationRun_Results(gemId, size, initialIds);
    }

    abstract _doCreateSimulationRun_Results(gemId: number, size: number, initialIds: IUMLPList<number>): Promise<GemList<MachineResult>>;

    public static createSimulationRun_ResultsBuilder(gemListId: number, initialIds: IUMLPList<number>): GemList<MachineResult> {
        return FtdtManager.getSingleton()._doCreateSimulationRun_ResultsBuilder(gemListId, initialIds);
    }

    abstract _doCreateSimulationRun_ResultsBuilder(ownerGemID: number, initialIds: IUMLPList<number>): GemList<MachineResult>;

    public static async createSimulationParametersGem(gemId: number): Promise<Gem<SimulationParameters>> {
        return await FtdtManager.getSingleton()._doCreateSimulationParametersGem(gemId);
    }

    async _doCreateSimulationParametersGem(gemId: number): Promise<Gem<SimulationParameters>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (SimulationParameters | null) = await this._doSimulationParametersOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSimulationParametersSure(gemId: number): Promise<SimulationParameters> {
        return await FtdtManager.getSingleton()._doGetSimulationParametersSure(gemId);
    }

    abstract _doGetSimulationParametersSure(gemId: number): Promise<SimulationParameters>;

    public static isLoadedSimulationParameters(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedSimulationParameters(gemId);
    }

    abstract _isLoadedSimulationParameters(gemId: number): boolean;

    public static async simulationParametersOpt(gemId: number): Promise<(SimulationParameters | null)> {
        return await FtdtManager.getSingleton()._doSimulationParametersOpt(gemId);
    }

    abstract _doSimulationParametersOpt(gemId: number): Promise<(SimulationParameters | null)>;

    public static async getSimulationParametersList(): Promise<GemList<SimulationParameters>> {
        return await FtdtManager.getSingleton()._doGetSimulationParametersList();
    }

    abstract _doGetSimulationParametersList(): Promise<GemList<SimulationParameters>>;

    public static async getFilteredSimulationParametersList(filter: string): Promise<GemList<SimulationParameters>> {
        return await FtdtManager.getSingleton()._doGetFilteredSimulationParametersList(filter);
    }

    abstract _doGetFilteredSimulationParametersList(filter: string): Promise<GemList<SimulationParameters>>;

    public static async loadAllSimulationParametersWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimulationParameters>> {
        return await FtdtManager.getSingleton()._doLoadAllSimulationParametersWithIDs(gemIDs);
    }

    abstract _doLoadAllSimulationParametersWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimulationParameters>>;

    public static simulationParametersBuilderFromId(gemId: number): SimulationParametersBuilder {
        return FtdtManager.getSingleton()._doSimulationParametersBuilderFromId(gemId);
    }

    abstract _doSimulationParametersBuilderFromId(gemId: number): SimulationParametersBuilder;

    public static async simulationParametersBuilder(): Promise<SimulationParametersBuilder> {
        return await FtdtManager.getSingleton()._doSimulationParametersBuilder();
    }

    async _doSimulationParametersBuilder(): Promise<SimulationParametersBuilder> {
        return FtdtManager.getSingleton()._doSimulationParametersBuilderFromId((await this._doGetFreeGemId()));
    }

    public static simulationParametersDeSerBuilder(): SimulationParametersDeSerBuilder {
        return FtdtManager.getSingleton()._doSimulationParametersDeSerBuilder();
    }

    abstract _doSimulationParametersDeSerBuilder(): SimulationParametersDeSerBuilder;

    public static async deleteSimulationParameters$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteSimulationParameters$java_lang_Long(gemId);
    }

    async _doDeleteSimulationParameters$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteSimulationParameters$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteSimulationParameters$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteSimulationParameters$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteSimulationParameters(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteSimulationParameters$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteSimulationParameters$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteSimulationParameters$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteSimulationParameters(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimulationParameters$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimulationParameters$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addSimulationParameters(simulationParameters: SimulationParameters) {
        await FtdtManager.getSingleton()._doAddSimulationParameters(simulationParameters);
    }

    async _doAddSimulationParameters(o: SimulationParameters) {
        await this._doAddWithScopeSimulationParameters(o, NotificationScope.ALL);
    }

    public static async addWithScopeSimulationParameters(simulationParameters: SimulationParameters, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeSimulationParameters(simulationParameters, scope);
    }

    abstract _doAddWithScopeSimulationParameters(o: SimulationParameters, scope: NotificationScope);

    public static async createMachineResultGem(gemId: number): Promise<Gem<MachineResult>> {
        return await FtdtManager.getSingleton()._doCreateMachineResultGem(gemId);
    }

    async _doCreateMachineResultGem(gemId: number): Promise<Gem<MachineResult>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (MachineResult | null) = await this._doMachineResultOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getMachineResultSure(gemId: number): Promise<MachineResult> {
        return await FtdtManager.getSingleton()._doGetMachineResultSure(gemId);
    }

    abstract _doGetMachineResultSure(gemId: number): Promise<MachineResult>;

    public static isLoadedMachineResult(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedMachineResult(gemId);
    }

    abstract _isLoadedMachineResult(gemId: number): boolean;

    public static async machineResultOpt(gemId: number): Promise<(MachineResult | null)> {
        return await FtdtManager.getSingleton()._doMachineResultOpt(gemId);
    }

    abstract _doMachineResultOpt(gemId: number): Promise<(MachineResult | null)>;

    public static async getMachineResultList(): Promise<GemList<MachineResult>> {
        return await FtdtManager.getSingleton()._doGetMachineResultList();
    }

    abstract _doGetMachineResultList(): Promise<GemList<MachineResult>>;

    public static async getFilteredMachineResultList(filter: string): Promise<GemList<MachineResult>> {
        return await FtdtManager.getSingleton()._doGetFilteredMachineResultList(filter);
    }

    abstract _doGetFilteredMachineResultList(filter: string): Promise<GemList<MachineResult>>;

    public static async loadAllMachineResultWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MachineResult>> {
        return await FtdtManager.getSingleton()._doLoadAllMachineResultWithIDs(gemIDs);
    }

    abstract _doLoadAllMachineResultWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<MachineResult>>;

    public static machineResultBuilderFromId(gemId: number): MachineResultBuilder {
        return FtdtManager.getSingleton()._doMachineResultBuilderFromId(gemId);
    }

    abstract _doMachineResultBuilderFromId(gemId: number): MachineResultBuilder;

    public static async machineResultBuilder(): Promise<MachineResultBuilder> {
        return await FtdtManager.getSingleton()._doMachineResultBuilder();
    }

    async _doMachineResultBuilder(): Promise<MachineResultBuilder> {
        return FtdtManager.getSingleton()._doMachineResultBuilderFromId((await this._doGetFreeGemId()));
    }

    public static machineResultDeSerBuilder(): MachineResultDeSerBuilder {
        return FtdtManager.getSingleton()._doMachineResultDeSerBuilder();
    }

    abstract _doMachineResultDeSerBuilder(): MachineResultDeSerBuilder;

    public static async deleteMachineResult$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteMachineResult$java_lang_Long(gemId);
    }

    async _doDeleteMachineResult$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteMachineResult$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteMachineResult$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteMachineResult$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteMachineResult(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteMachineResult$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteMachineResult$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteMachineResult$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteMachineResult(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteMachineResult$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteMachineResult$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addMachineResult(machineResult: MachineResult) {
        await FtdtManager.getSingleton()._doAddMachineResult(machineResult);
    }

    async _doAddMachineResult(o: MachineResult) {
        await this._doAddWithScopeMachineResult(o, NotificationScope.ALL);
    }

    public static async addWithScopeMachineResult(machineResult: MachineResult, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeMachineResult(machineResult, scope);
    }

    abstract _doAddWithScopeMachineResult(o: MachineResult, scope: NotificationScope);

    public static async createSimPackageGem(gemId: number): Promise<Gem<SimPackage>> {
        return await FtdtManager.getSingleton()._doCreateSimPackageGem(gemId);
    }

    async _doCreateSimPackageGem(gemId: number): Promise<Gem<SimPackage>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (SimPackage | null) = await this._doSimPackageOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSimPackageSure(gemId: number): Promise<SimPackage> {
        return await FtdtManager.getSingleton()._doGetSimPackageSure(gemId);
    }

    abstract _doGetSimPackageSure(gemId: number): Promise<SimPackage>;

    public static isLoadedSimPackage(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedSimPackage(gemId);
    }

    abstract _isLoadedSimPackage(gemId: number): boolean;

    public static async simPackageOpt(gemId: number): Promise<(SimPackage | null)> {
        return await FtdtManager.getSingleton()._doSimPackageOpt(gemId);
    }

    abstract _doSimPackageOpt(gemId: number): Promise<(SimPackage | null)>;

    public static async getSimPackageList(): Promise<GemList<SimPackage>> {
        return await FtdtManager.getSingleton()._doGetSimPackageList();
    }

    abstract _doGetSimPackageList(): Promise<GemList<SimPackage>>;

    public static async getFilteredSimPackageList(filter: string): Promise<GemList<SimPackage>> {
        return await FtdtManager.getSingleton()._doGetFilteredSimPackageList(filter);
    }

    abstract _doGetFilteredSimPackageList(filter: string): Promise<GemList<SimPackage>>;

    public static async loadAllSimPackageWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimPackage>> {
        return await FtdtManager.getSingleton()._doLoadAllSimPackageWithIDs(gemIDs);
    }

    abstract _doLoadAllSimPackageWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimPackage>>;

    public static simPackageBuilderFromId(gemId: number): SimPackageBuilder {
        return FtdtManager.getSingleton()._doSimPackageBuilderFromId(gemId);
    }

    abstract _doSimPackageBuilderFromId(gemId: number): SimPackageBuilder;

    public static async simPackageBuilder(): Promise<SimPackageBuilder> {
        return await FtdtManager.getSingleton()._doSimPackageBuilder();
    }

    async _doSimPackageBuilder(): Promise<SimPackageBuilder> {
        return FtdtManager.getSingleton()._doSimPackageBuilderFromId((await this._doGetFreeGemId()));
    }

    public static simPackageDeSerBuilder(): SimPackageDeSerBuilder {
        return FtdtManager.getSingleton()._doSimPackageDeSerBuilder();
    }

    abstract _doSimPackageDeSerBuilder(): SimPackageDeSerBuilder;

    public static async deleteSimPackage$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteSimPackage$java_lang_Long(gemId);
    }

    async _doDeleteSimPackage$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteSimPackage$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteSimPackage$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteSimPackage$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteSimPackage(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteSimPackage$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteSimPackage$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteSimPackage$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteSimPackage(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimPackage$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimPackage$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addSimPackage(simPackage: SimPackage) {
        await FtdtManager.getSingleton()._doAddSimPackage(simPackage);
    }

    async _doAddSimPackage(o: SimPackage) {
        await this._doAddWithScopeSimPackage(o, NotificationScope.ALL);
    }

    public static async addWithScopeSimPackage(simPackage: SimPackage, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeSimPackage(simPackage, scope);
    }

    abstract _doAddWithScopeSimPackage(o: SimPackage, scope: NotificationScope);

    public static async createSimulatedTwinGem(gemId: number): Promise<Gem<SimulatedTwin>> {
        return await FtdtManager.getSingleton()._doCreateSimulatedTwinGem(gemId);
    }

    async _doCreateSimulatedTwinGem(gemId: number): Promise<Gem<SimulatedTwin>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (SimulatedTwin | null) = await this._doSimulatedTwinOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSimulatedTwinSure(gemId: number): Promise<SimulatedTwin> {
        return await FtdtManager.getSingleton()._doGetSimulatedTwinSure(gemId);
    }

    abstract _doGetSimulatedTwinSure(gemId: number): Promise<SimulatedTwin>;

    public static isLoadedSimulatedTwin(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedSimulatedTwin(gemId);
    }

    abstract _isLoadedSimulatedTwin(gemId: number): boolean;

    public static async simulatedTwinOpt(gemId: number): Promise<(SimulatedTwin | null)> {
        return await FtdtManager.getSingleton()._doSimulatedTwinOpt(gemId);
    }

    abstract _doSimulatedTwinOpt(gemId: number): Promise<(SimulatedTwin | null)>;

    public static async getSimulatedTwinList(): Promise<GemList<SimulatedTwin>> {
        return await FtdtManager.getSingleton()._doGetSimulatedTwinList();
    }

    abstract _doGetSimulatedTwinList(): Promise<GemList<SimulatedTwin>>;

    public static async getFilteredSimulatedTwinList(filter: string): Promise<GemList<SimulatedTwin>> {
        return await FtdtManager.getSingleton()._doGetFilteredSimulatedTwinList(filter);
    }

    abstract _doGetFilteredSimulatedTwinList(filter: string): Promise<GemList<SimulatedTwin>>;

    public static async loadAllSimulatedTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimulatedTwin>> {
        return await FtdtManager.getSingleton()._doLoadAllSimulatedTwinWithIDs(gemIDs);
    }

    abstract _doLoadAllSimulatedTwinWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimulatedTwin>>;

    public static simulatedTwinBuilderFromId(gemId: number): SimulatedTwinBuilder {
        return FtdtManager.getSingleton()._doSimulatedTwinBuilderFromId(gemId);
    }

    abstract _doSimulatedTwinBuilderFromId(gemId: number): SimulatedTwinBuilder;

    public static async simulatedTwinBuilder(): Promise<SimulatedTwinBuilder> {
        return await FtdtManager.getSingleton()._doSimulatedTwinBuilder();
    }

    async _doSimulatedTwinBuilder(): Promise<SimulatedTwinBuilder> {
        return FtdtManager.getSingleton()._doSimulatedTwinBuilderFromId((await this._doGetFreeGemId()));
    }

    public static simulatedTwinDeSerBuilder(): SimulatedTwinDeSerBuilder {
        return FtdtManager.getSingleton()._doSimulatedTwinDeSerBuilder();
    }

    abstract _doSimulatedTwinDeSerBuilder(): SimulatedTwinDeSerBuilder;

    public static async deleteSimulatedTwin$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteSimulatedTwin$java_lang_Long(gemId);
    }

    async _doDeleteSimulatedTwin$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteSimulatedTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteSimulatedTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteSimulatedTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteSimulatedTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteSimulatedTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteSimulatedTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteSimulatedTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteSimulatedTwin(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimulatedTwin$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimulatedTwin$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addSimulatedTwin(simulatedTwin: SimulatedTwin) {
        await FtdtManager.getSingleton()._doAddSimulatedTwin(simulatedTwin);
    }

    async _doAddSimulatedTwin(o: SimulatedTwin) {
        await this._doAddWithScopeSimulatedTwin(o, NotificationScope.ALL);
    }

    public static async addWithScopeSimulatedTwin(simulatedTwin: SimulatedTwin, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeSimulatedTwin(simulatedTwin, scope);
    }

    abstract _doAddWithScopeSimulatedTwin(o: SimulatedTwin, scope: NotificationScope);

    public static async createSimulatedActivitySampleGem(gemId: number): Promise<Gem<SimulatedActivitySample>> {
        return await FtdtManager.getSingleton()._doCreateSimulatedActivitySampleGem(gemId);
    }

    async _doCreateSimulatedActivitySampleGem(gemId: number): Promise<Gem<SimulatedActivitySample>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (SimulatedActivitySample | null) = await this._doSimulatedActivitySampleOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSimulatedActivitySampleSure(gemId: number): Promise<SimulatedActivitySample> {
        return await FtdtManager.getSingleton()._doGetSimulatedActivitySampleSure(gemId);
    }

    abstract _doGetSimulatedActivitySampleSure(gemId: number): Promise<SimulatedActivitySample>;

    public static isLoadedSimulatedActivitySample(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedSimulatedActivitySample(gemId);
    }

    abstract _isLoadedSimulatedActivitySample(gemId: number): boolean;

    public static async simulatedActivitySampleOpt(gemId: number): Promise<(SimulatedActivitySample | null)> {
        return await FtdtManager.getSingleton()._doSimulatedActivitySampleOpt(gemId);
    }

    abstract _doSimulatedActivitySampleOpt(gemId: number): Promise<(SimulatedActivitySample | null)>;

    public static async getSimulatedActivitySampleList(): Promise<GemList<SimulatedActivitySample>> {
        return await FtdtManager.getSingleton()._doGetSimulatedActivitySampleList();
    }

    abstract _doGetSimulatedActivitySampleList(): Promise<GemList<SimulatedActivitySample>>;

    public static async getFilteredSimulatedActivitySampleList(filter: string): Promise<GemList<SimulatedActivitySample>> {
        return await FtdtManager.getSingleton()._doGetFilteredSimulatedActivitySampleList(filter);
    }

    abstract _doGetFilteredSimulatedActivitySampleList(filter: string): Promise<GemList<SimulatedActivitySample>>;

    public static async loadAllSimulatedActivitySampleWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimulatedActivitySample>> {
        return await FtdtManager.getSingleton()._doLoadAllSimulatedActivitySampleWithIDs(gemIDs);
    }

    abstract _doLoadAllSimulatedActivitySampleWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimulatedActivitySample>>;

    public static simulatedActivitySampleBuilderFromId(gemId: number): SimulatedActivitySampleBuilder {
        return FtdtManager.getSingleton()._doSimulatedActivitySampleBuilderFromId(gemId);
    }

    abstract _doSimulatedActivitySampleBuilderFromId(gemId: number): SimulatedActivitySampleBuilder;

    public static async simulatedActivitySampleBuilder(): Promise<SimulatedActivitySampleBuilder> {
        return await FtdtManager.getSingleton()._doSimulatedActivitySampleBuilder();
    }

    async _doSimulatedActivitySampleBuilder(): Promise<SimulatedActivitySampleBuilder> {
        return FtdtManager.getSingleton()._doSimulatedActivitySampleBuilderFromId((await this._doGetFreeGemId()));
    }

    public static simulatedActivitySampleDeSerBuilder(): SimulatedActivitySampleDeSerBuilder {
        return FtdtManager.getSingleton()._doSimulatedActivitySampleDeSerBuilder();
    }

    abstract _doSimulatedActivitySampleDeSerBuilder(): SimulatedActivitySampleDeSerBuilder;

    public static async deleteSimulatedActivitySample$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteSimulatedActivitySample$java_lang_Long(gemId);
    }

    async _doDeleteSimulatedActivitySample$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteSimulatedActivitySample$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteSimulatedActivitySample$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteSimulatedActivitySample$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteSimulatedActivitySample(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteSimulatedActivitySample$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteSimulatedActivitySample$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteSimulatedActivitySample$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteSimulatedActivitySample(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSimulatedActivitySample$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSimulatedActivitySample$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addSimulatedActivitySample(simulatedActivitySample: SimulatedActivitySample) {
        await FtdtManager.getSingleton()._doAddSimulatedActivitySample(simulatedActivitySample);
    }

    async _doAddSimulatedActivitySample(o: SimulatedActivitySample) {
        await this._doAddWithScopeSimulatedActivitySample(o, NotificationScope.ALL);
    }

    public static async addWithScopeSimulatedActivitySample(simulatedActivitySample: SimulatedActivitySample, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeSimulatedActivitySample(simulatedActivitySample, scope);
    }

    abstract _doAddWithScopeSimulatedActivitySample(o: SimulatedActivitySample, scope: NotificationScope);

    public static async createOptimizationRequestGem(gemId: number): Promise<Gem<OptimizationRequest>> {
        return await FtdtManager.getSingleton()._doCreateOptimizationRequestGem(gemId);
    }

    async _doCreateOptimizationRequestGem(gemId: number): Promise<Gem<OptimizationRequest>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (OptimizationRequest | null) = await this._doOptimizationRequestOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getOptimizationRequestSure(gemId: number): Promise<OptimizationRequest> {
        return await FtdtManager.getSingleton()._doGetOptimizationRequestSure(gemId);
    }

    abstract _doGetOptimizationRequestSure(gemId: number): Promise<OptimizationRequest>;

    public static isLoadedOptimizationRequest(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedOptimizationRequest(gemId);
    }

    abstract _isLoadedOptimizationRequest(gemId: number): boolean;

    public static async optimizationRequestOpt(gemId: number): Promise<(OptimizationRequest | null)> {
        return await FtdtManager.getSingleton()._doOptimizationRequestOpt(gemId);
    }

    abstract _doOptimizationRequestOpt(gemId: number): Promise<(OptimizationRequest | null)>;

    public static async getOptimizationRequestList(): Promise<GemList<OptimizationRequest>> {
        return await FtdtManager.getSingleton()._doGetOptimizationRequestList();
    }

    abstract _doGetOptimizationRequestList(): Promise<GemList<OptimizationRequest>>;

    public static async getFilteredOptimizationRequestList(filter: string): Promise<GemList<OptimizationRequest>> {
        return await FtdtManager.getSingleton()._doGetFilteredOptimizationRequestList(filter);
    }

    abstract _doGetFilteredOptimizationRequestList(filter: string): Promise<GemList<OptimizationRequest>>;

    public static async loadAllOptimizationRequestWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<OptimizationRequest>> {
        return await FtdtManager.getSingleton()._doLoadAllOptimizationRequestWithIDs(gemIDs);
    }

    abstract _doLoadAllOptimizationRequestWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<OptimizationRequest>>;

    public static optimizationRequestBuilderFromId(gemId: number): OptimizationRequestBuilder {
        return FtdtManager.getSingleton()._doOptimizationRequestBuilderFromId(gemId);
    }

    abstract _doOptimizationRequestBuilderFromId(gemId: number): OptimizationRequestBuilder;

    public static async optimizationRequestBuilder(): Promise<OptimizationRequestBuilder> {
        return await FtdtManager.getSingleton()._doOptimizationRequestBuilder();
    }

    async _doOptimizationRequestBuilder(): Promise<OptimizationRequestBuilder> {
        return FtdtManager.getSingleton()._doOptimizationRequestBuilderFromId((await this._doGetFreeGemId()));
    }

    public static optimizationRequestDeSerBuilder(): OptimizationRequestDeSerBuilder {
        return FtdtManager.getSingleton()._doOptimizationRequestDeSerBuilder();
    }

    abstract _doOptimizationRequestDeSerBuilder(): OptimizationRequestDeSerBuilder;

    public static async deleteOptimizationRequest$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteOptimizationRequest$java_lang_Long(gemId);
    }

    async _doDeleteOptimizationRequest$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteOptimizationRequest$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteOptimizationRequest$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteOptimizationRequest$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteOptimizationRequest(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteOptimizationRequest$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteOptimizationRequest$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteOptimizationRequest$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteOptimizationRequest(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteOptimizationRequest$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteOptimizationRequest$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addOptimizationRequest(optimizationRequest: OptimizationRequest) {
        await FtdtManager.getSingleton()._doAddOptimizationRequest(optimizationRequest);
    }

    async _doAddOptimizationRequest(o: OptimizationRequest) {
        await this._doAddWithScopeOptimizationRequest(o, NotificationScope.ALL);
    }

    public static async addWithScopeOptimizationRequest(optimizationRequest: OptimizationRequest, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeOptimizationRequest(optimizationRequest, scope);
    }

    abstract _doAddWithScopeOptimizationRequest(o: OptimizationRequest, scope: NotificationScope);

    public static async createOptimizationRequest_Suggestions(gemId: number, size: number, initialIds: IUMLPList<number>): Promise<GemList<Suggestion>> {
        return await FtdtManager.getSingleton()._doCreateOptimizationRequest_Suggestions(gemId, size, initialIds);
    }

    abstract _doCreateOptimizationRequest_Suggestions(gemId: number, size: number, initialIds: IUMLPList<number>): Promise<GemList<Suggestion>>;

    public static createOptimizationRequest_SuggestionsBuilder(gemListId: number, initialIds: IUMLPList<number>): GemList<Suggestion> {
        return FtdtManager.getSingleton()._doCreateOptimizationRequest_SuggestionsBuilder(gemListId, initialIds);
    }

    abstract _doCreateOptimizationRequest_SuggestionsBuilder(ownerGemID: number, initialIds: IUMLPList<number>): GemList<Suggestion>;

    public static async createSuggestionGem(gemId: number): Promise<Gem<Suggestion>> {
        return await FtdtManager.getSingleton()._doCreateSuggestionGem(gemId);
    }

    async _doCreateSuggestionGem(gemId: number): Promise<Gem<Suggestion>> {
        if (gemId === -1)return <any>(new Gem<any>());
        return <any>(new Gem<any>(gemId, async () => {
            const optElem: (Suggestion | null) = await this._doSuggestionOpt(gemId);
            if ((optElem != null)){
                return new LoadResult<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(optElem));
            } else {
                return new LoadResult<any>(LoadingState.EMPTY);
            }
        }));
    }

    public static async getSuggestionSure(gemId: number): Promise<Suggestion> {
        return await FtdtManager.getSingleton()._doGetSuggestionSure(gemId);
    }

    abstract _doGetSuggestionSure(gemId: number): Promise<Suggestion>;

    public static isLoadedSuggestion(gemId: number): boolean {
        return FtdtManager.getSingleton()._isLoadedSuggestion(gemId);
    }

    abstract _isLoadedSuggestion(gemId: number): boolean;

    public static async suggestionOpt(gemId: number): Promise<(Suggestion | null)> {
        return await FtdtManager.getSingleton()._doSuggestionOpt(gemId);
    }

    abstract _doSuggestionOpt(gemId: number): Promise<(Suggestion | null)>;

    public static async getSuggestionList(): Promise<GemList<Suggestion>> {
        return await FtdtManager.getSingleton()._doGetSuggestionList();
    }

    abstract _doGetSuggestionList(): Promise<GemList<Suggestion>>;

    public static async getFilteredSuggestionList(filter: string): Promise<GemList<Suggestion>> {
        return await FtdtManager.getSingleton()._doGetFilteredSuggestionList(filter);
    }

    abstract _doGetFilteredSuggestionList(filter: string): Promise<GemList<Suggestion>>;

    public static async loadAllSuggestionWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<Suggestion>> {
        return await FtdtManager.getSingleton()._doLoadAllSuggestionWithIDs(gemIDs);
    }

    abstract _doLoadAllSuggestionWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<Suggestion>>;

    public static suggestionBuilderFromId(gemId: number): SuggestionBuilder {
        return FtdtManager.getSingleton()._doSuggestionBuilderFromId(gemId);
    }

    abstract _doSuggestionBuilderFromId(gemId: number): SuggestionBuilder;

    public static async suggestionBuilder(): Promise<SuggestionBuilder> {
        return await FtdtManager.getSingleton()._doSuggestionBuilder();
    }

    async _doSuggestionBuilder(): Promise<SuggestionBuilder> {
        return FtdtManager.getSingleton()._doSuggestionBuilderFromId((await this._doGetFreeGemId()));
    }

    public static suggestionDeSerBuilder(): SuggestionDeSerBuilder {
        return FtdtManager.getSingleton()._doSuggestionDeSerBuilder();
    }

    abstract _doSuggestionDeSerBuilder(): SuggestionDeSerBuilder;

    public static async deleteSuggestion$java_lang_Long(gemId: number): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteSuggestion$java_lang_Long(gemId);
    }

    async _doDeleteSuggestion$java_lang_Long(gemId: number): Promise<boolean> {
        return await this._doDeleteSuggestion$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, NotificationScope.ALL);
    }

    public static async deleteSuggestion$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> {
        return await FtdtManager.getSingleton()._doDeleteSuggestion$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
    }

    public static async deleteSuggestion(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await FtdtManager.deleteSuggestion$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await FtdtManager.deleteSuggestion$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public _doDeleteSuggestion$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId: number, scope: NotificationScope): Promise<boolean> { throw new Error('cannot invoke abstract overloaded method... check your argument(s) type(s)'); }

    public async _doDeleteSuggestion(gemId?: any, scope?: any): Promise<boolean> {
        if (((typeof gemId === 'number') || gemId === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this._doDeleteSuggestion$java_lang_Long$umlp_backendrte_common_NotificationScope(gemId, scope);
        } else if (((typeof gemId === 'number') || gemId === null) && scope === undefined) {
            return <any>await this._doDeleteSuggestion$java_lang_Long(gemId);
        } else throw new Error('invalid overload');
    }

    public static async addSuggestion(suggestion: Suggestion) {
        await FtdtManager.getSingleton()._doAddSuggestion(suggestion);
    }

    async _doAddSuggestion(o: Suggestion) {
        await this._doAddWithScopeSuggestion(o, NotificationScope.ALL);
    }

    public static async addWithScopeSuggestion(suggestion: Suggestion, scope: NotificationScope) {
        await FtdtManager.getSingleton()._doAddWithScopeSuggestion(suggestion, scope);
    }

    abstract _doAddWithScopeSuggestion(o: Suggestion, scope: NotificationScope);

    public static async getOptimizationService(): Promise<OptimizationService> {
        return await FtdtManager.getSingleton()._doGetOptimizationService();
    }

    abstract _doGetOptimizationService(): Promise<OptimizationService>;

    public static async getOptimizationServiceSure(gemid: number): Promise<OptimizationService> {
        return await FtdtManager.getOptimizationService();
    }

    public static async optimizationServiceOpt(gemId: number): Promise<(OptimizationService | null)> {
        return await FtdtManager.getSingleton()._doOptimizationServiceOpt(gemId);
    }

    abstract _doOptimizationServiceOpt(gemId: number): Promise<(OptimizationService | null)>;

    public static async getOptimizationServiceList(): Promise<GemList<OptimizationService>> {
        return await FtdtManager.getSingleton()._doGetOptimizationServiceList();
    }

    abstract _doGetOptimizationServiceList(): Promise<GemList<OptimizationService>>;

    public static async getFilteredOptimizationServiceList(filter: string): Promise<GemList<OptimizationService>> {
        return await FtdtManager.getSingleton()._doGetFilteredOptimizationServiceList(filter);
    }

    abstract _doGetFilteredOptimizationServiceList(filter: string): Promise<GemList<OptimizationService>>;

    public static async loadAllOptimizationServiceWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<OptimizationService>> {
        return await FtdtManager.getSingleton()._doLoadAllOptimizationServiceWithIDs(gemIDs);
    }

    abstract _doLoadAllOptimizationServiceWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<OptimizationService>>;

    public static optimizationServiceBuilderFromId(gemId: number): OptimizationServiceBuilder {
        return FtdtManager.getSingleton()._doOptimizationServiceBuilderFromId(gemId);
    }

    abstract _doOptimizationServiceBuilderFromId(gemId: number): OptimizationServiceBuilder;

    public static addWithScopeOptimizationService(optimizationService: OptimizationService, scope: NotificationScope) {
        throw Object.defineProperty(new Error("Adding element of singleton OptimizationService"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
    }

    public static deleteOptimizationService(gemId: number, scope: NotificationScope): boolean {
        throw Object.defineProperty(new Error("Deleting element of singleton OptimizationService"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
    }

    public static async getSimulationService(): Promise<SimulationService> {
        return await FtdtManager.getSingleton()._doGetSimulationService();
    }

    abstract _doGetSimulationService(): Promise<SimulationService>;

    public static async getSimulationServiceSure(gemid: number): Promise<SimulationService> {
        return await FtdtManager.getSimulationService();
    }

    public static async simulationServiceOpt(gemId: number): Promise<(SimulationService | null)> {
        return await FtdtManager.getSingleton()._doSimulationServiceOpt(gemId);
    }

    abstract _doSimulationServiceOpt(gemId: number): Promise<(SimulationService | null)>;

    public static async getSimulationServiceList(): Promise<GemList<SimulationService>> {
        return await FtdtManager.getSingleton()._doGetSimulationServiceList();
    }

    abstract _doGetSimulationServiceList(): Promise<GemList<SimulationService>>;

    public static async getFilteredSimulationServiceList(filter: string): Promise<GemList<SimulationService>> {
        return await FtdtManager.getSingleton()._doGetFilteredSimulationServiceList(filter);
    }

    abstract _doGetFilteredSimulationServiceList(filter: string): Promise<GemList<SimulationService>>;

    public static async loadAllSimulationServiceWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimulationService>> {
        return await FtdtManager.getSingleton()._doLoadAllSimulationServiceWithIDs(gemIDs);
    }

    abstract _doLoadAllSimulationServiceWithIDs(gemIDs: IUMLPList<number>): Promise<IUMLPList<SimulationService>>;

    public static simulationServiceBuilderFromId(gemId: number): SimulationServiceBuilder {
        return FtdtManager.getSingleton()._doSimulationServiceBuilderFromId(gemId);
    }

    abstract _doSimulationServiceBuilderFromId(gemId: number): SimulationServiceBuilder;

    public static addWithScopeSimulationService(simulationService: SimulationService, scope: NotificationScope) {
        throw Object.defineProperty(new Error("Adding element of singleton SimulationService"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
    }

    public static deleteSimulationService(gemId: number, scope: NotificationScope): boolean {
        throw Object.defineProperty(new Error("Deleting element of singleton SimulationService"), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.Exception'] });
    }

    constructor() {
        this.ftdtObservers = <any>(new UMLPArrayList());
    }
}
FtdtManager["__class"] = "ftdt.FtdtManager";




import { SimulationServiceBuilder } from 'ftdt/SimulationServiceBuilder';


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


import { FtdtCommandObjectMapper } from 'ftdt/FtdtCommandObjectMapper';


import { FtdtBaseClassObjectMapper } from 'ftdt/FtdtBaseClassObjectMapper';


import { FtdtObserver } from 'ftdt/FtdtObserver';


import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';


import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';


import { VacuumGripperData } from 'ftdt/VacuumGripperData';


import { Suggestion } from 'ftdt/Suggestion';


import { SortingLineTwin } from 'ftdt/SortingLineTwin';


import { SortingLineSnapshot } from 'ftdt/SortingLineSnapshot';


import { SortingLineData } from 'ftdt/SortingLineData';


import { SimulationService } from 'ftdt/SimulationService';


import { SimulationRun } from 'ftdt/SimulationRun';


import { SimulationParameters } from 'ftdt/SimulationParameters';


import { SimulatedTwin } from 'ftdt/SimulatedTwin';


import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';


import { SimPackage } from 'ftdt/SimPackage';


import { OptimizationService } from 'ftdt/OptimizationService';


import { OptimizationRequest } from 'ftdt/OptimizationRequest';


import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';


import { MultiProcessingSnapshot } from 'ftdt/MultiProcessingSnapshot';


import { MultiProcessingData } from 'ftdt/MultiProcessingData';


import { MachineResult } from 'ftdt/MachineResult';


import { MachineData } from 'ftdt/MachineData';


import { HighBayTwin } from 'ftdt/HighBayTwin';


import { HighBaySnapshot } from 'ftdt/HighBaySnapshot';


import { HighBayData } from 'ftdt/HighBayData';


import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';


import { ConveyorBeltSnapshot } from 'ftdt/ConveyorBeltSnapshot';


import { ConveyorBeltData } from 'ftdt/ConveyorBeltData';


import { ActivitySample } from 'ftdt/ActivitySample';

