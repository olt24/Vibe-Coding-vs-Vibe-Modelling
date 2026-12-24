/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GemList } from '@umlp/commonj2ts';
import { ReadOnlyGemList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { IUMLPList } from '@umlp/commonj2ts';

/**
 * In-memory manager of the generated mock test setup. The generator leaves list queries on abstract
 * classes unimplemented there; the database and client managers support them.
 * @class
 * @extends DtpsMockTOP
 */
export class DtpsMock extends any {
    /**
     * 
     * @return {GemList}
     */
    async _doGetSimMachineList(): Promise<GemList<SimMachine>> {
        const ids: IUMLPList<number> = <any>(new UMLPArrayList());
        await ids.addAll((await (await this._doGetSimSortingLineList()).getIDs()));
        await ids.addAll((await (await this._doGetSimVacuumGripperList()).getIDs()));
        await ids.addAll((await (await this._doGetSimConveyorBeltList()).getIDs()));
        await ids.addAll((await (await this._doGetSimMultiProcessingList()).getIDs()));
        await ids.addAll((await (await this._doGetSimHighBayList()).getIDs()));
        return <any>(new ReadOnlyGemList<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await new SimMachineGemList(ids).build()))));
    }

    /**
     * 
     * @return {GemList}
     */
    async _doGetMonitoringMachineList(): Promise<GemList<MonitoringMachine>> {
        const ids: IUMLPList<number> = <any>(new UMLPArrayList());
        await ids.addAll((await (await this._doGetMonitoringSortingLineList()).getIDs()));
        await ids.addAll((await (await this._doGetMonitoringVacuumGripperList()).getIDs()));
        await ids.addAll((await (await this._doGetMonitoringConveyorBeltList()).getIDs()));
        await ids.addAll((await (await this._doGetMonitoringMultiProcessingList()).getIDs()));
        await ids.addAll((await (await this._doGetMonitoringHighBayList()).getIDs()));
        return <any>(new ReadOnlyGemList<any>(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })((await new MonitoringMachineGemList(ids).build()))));
    }
}
DtpsMock["__class"] = "dtps.DtpsMock";




import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { SimMachine } from 'dtps/SimMachine';


import { SimMachineGemList } from 'dtps/gemlists/SimMachineGemList';


import { MonitoringMachineGemList } from 'dtps/gemlists/MonitoringMachineGemList';

