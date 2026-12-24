/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { ListResult } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class LoadAllMonitoringHighBayWithIDs extends Request<MonitoringHighBay> {
    /*private*/ gemIDs: IUMLPList<number>;

    public constructor(gemIDs: IUMLPList<number>) {
        super("dtps.commands.LoadAllMonitoringHighBayWithIDs");
        if (this.gemIDs === undefined) { this.gemIDs = null; }
        this.gemIDs = gemIDs;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MonitoringHighBayAccessPolicy = new MonitoringHighBayAccessPolicy();
        return ap.checkReadPermission(this);
    }

    async doAction(): Promise<ListResult<MonitoringHighBay, IUMLPList<MonitoringHighBay>>> {
        const result: ListResult<MonitoringHighBay, IUMLPList<MonitoringHighBay>> = ListResult.of<any, any>(this.getId(), (await DtpsManager.loadAllMonitoringHighBayWithIDs(this.getGemIDsList())), "dtps.MonitoringHighBay");
        return result;
    }

    public async containsGemIDs(element: any): Promise<boolean> {
        return await this.getGemIDsList().contains(element);
    }

    public async containsAllGemIDs(collection: Array<any>): Promise<boolean> {
        return await this.getGemIDsList().containsAll(collection);
    }

    public isEmptyGemIDs(): boolean {
        return this.getGemIDsList().isEmpty();
    }

    public iteratorGemIDs(): any {
        return this.getGemIDsList().iterator();
    }

    public sizeGemIDs(): number {
        return this.getGemIDsList().size();
    }

    public async getGemIDs(index: number): Promise<number> {
        return await this.getGemIDsList().get(index);
    }

    public async indexOfGemIDs(element: any): Promise<number> {
        return await this.getGemIDsList().indexOf(element);
    }

    public async lastIndexOfGemIDs(element: any): Promise<number> {
        return await this.getGemIDsList().lastIndexOf(element);
    }

    public async equalsGemIDs(o: any): Promise<boolean> {
        return await this.getGemIDsList().equals(o);
    }

    public listIteratorGemIDs$(): any {
        return this.getGemIDsList().listIterator();
    }

    public listIteratorGemIDs$int(index: number): any {
        return this.getGemIDsList().listIterator(index);
    }

    public listIteratorGemIDs(index?: any): any {
        if (((typeof index === 'number') || index === null)) {
            return <any>this.listIteratorGemIDs$int(index);
        } else if (index === undefined) {
            return <any>this.listIteratorGemIDs$();
        } else throw new Error('invalid overload');
    }

    public subListGemIDs(start: number, end: number): IUMLPList<number> {
        return this.getGemIDsList().subList(start, end);
    }

    public getGemIDsList(): IUMLPList<number> {
        return this.gemIDs;
    }
}
LoadAllMonitoringHighBayWithIDs["__class"] = "dtps.commands.LoadAllMonitoringHighBayWithIDs";




import { MonitoringHighBayAccessPolicy } from 'dtps/MonitoringHighBayAccessPolicy';


import { MonitoringHighBay } from 'dtps/MonitoringHighBay';


import { DtpsManager } from 'dtps/DtpsManager';

