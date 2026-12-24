/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { ListResult } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class LoadAllSimMultiProcessingWithIDs extends Request<SimMultiProcessing> {
    /*private*/ gemIDs: IUMLPList<number>;

    public constructor(gemIDs: IUMLPList<number>) {
        super("dtps.commands.LoadAllSimMultiProcessingWithIDs");
        if (this.gemIDs === undefined) { this.gemIDs = null; }
        this.gemIDs = gemIDs;
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimMultiProcessingAccessPolicy = new SimMultiProcessingAccessPolicy();
        return ap.checkReadPermission(this);
    }

    async doAction(): Promise<ListResult<SimMultiProcessing, IUMLPList<SimMultiProcessing>>> {
        const result: ListResult<SimMultiProcessing, IUMLPList<SimMultiProcessing>> = ListResult.of<any, any>(this.getId(), (await DtpsManager.loadAllSimMultiProcessingWithIDs(this.getGemIDsList())), "dtps.SimMultiProcessing");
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
LoadAllSimMultiProcessingWithIDs["__class"] = "dtps.commands.LoadAllSimMultiProcessingWithIDs";




import { SimMultiProcessingAccessPolicy } from 'dtps/SimMultiProcessingAccessPolicy';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { DtpsManager } from 'dtps/DtpsManager';

