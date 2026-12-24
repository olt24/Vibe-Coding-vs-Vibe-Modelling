/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { ListResult } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class LoadAllSimulatedSampleWithIDs extends Request<SimulatedSample> {
    /*private*/ gemIDs: IUMLPList<number>;

    public constructor(gemIDs: IUMLPList<number>) {
        super("ftdt.commands.LoadAllSimulatedSampleWithIDs");
        if (this.gemIDs === undefined) { this.gemIDs = null; }
        this.gemIDs = gemIDs;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulatedSampleAccessPolicy = new SimulatedSampleAccessPolicy();
        return ap.checkReadPermission(this);
    }

    async doAction(): Promise<ListResult<SimulatedSample, IUMLPList<SimulatedSample>>> {
        const result: ListResult<SimulatedSample, IUMLPList<SimulatedSample>> = ListResult.of<any, any>(this.getId(), (await FtdtManager.loadAllSimulatedSampleWithIDs(this.getGemIDsList())), "ftdt.SimulatedSample");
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
LoadAllSimulatedSampleWithIDs["__class"] = "ftdt.commands.LoadAllSimulatedSampleWithIDs";




import { SimulatedSampleAccessPolicy } from 'ftdt/SimulatedSampleAccessPolicy';


import { SimulatedSample } from 'ftdt/SimulatedSample';


import { FtdtManager } from 'ftdt/FtdtManager';

