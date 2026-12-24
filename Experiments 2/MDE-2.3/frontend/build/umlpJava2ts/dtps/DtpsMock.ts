/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GemList } from '@umlp/commonj2ts';
import { ReadOnlyGemList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { IUMLPList } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Completes the generated in-memory manager of the mock test setup. It leaves the list of an abstract
 * class unimplemented, although the database-backed manager and the clients support it.
 * @class
 * @extends DtpsMockTOP
 */
export class DtpsMock extends any {
    /**
     * Same as the database-backed manager: the union of the lists of the five machine classes.
     * @return {GemList}
     */
    async _doGetMonitoringMachineList(): Promise<GemList<MonitoringMachine>> {
        const ids: IUMLPList<number> = <any>(new UMLPArrayList(Array.from((await (async (__stream: Array<any>, __mapper: (__item: any) => any) => (await Promise.all(__stream.map(__mapper))).flatMap((__mapped: any) => __mapped == null ? [] : Array.isArray(__mapped) ? __mapped : [__mapped]))(((...__args) => __args.length === 1 && Array.isArray(__args[0]) ? __args[0] : __args)((await this._doGetMonitoringSortingLineList()), (await this._doGetMonitoringVacuumGripperList()), (await this._doGetMonitoringConveyorBeltList()), (await this._doGetMonitoringMultiProcessingList()), (await this._doGetMonitoringHighBayList())), async (list) => ((await GemListUtil.toArraySync(list))).map((instance$MonitoringMachine) => { return instance$MonitoringMachine.getGemId() }))))));
        return <any>(new ReadOnlyGemList<any>(/* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })((await new MonitoringMachineGemList(ids).build()))));
    }
}
DtpsMock["__class"] = "dtps.DtpsMock";




import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MonitoringMachineGemList } from 'dtps/gemlists/MonitoringMachineGemList';

