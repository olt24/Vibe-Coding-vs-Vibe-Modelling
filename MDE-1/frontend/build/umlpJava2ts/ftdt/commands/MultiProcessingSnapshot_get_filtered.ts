/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { ListResult } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_get_filtered extends Request<number> {
    public constructor(filter?: any) {
        if (((typeof filter === 'string') || filter === null)) {
            let __args = arguments;
            super("ftdt.commands.MultiProcessingSnapshot_get_filtered", filter);
        } else if (filter === undefined) {
            let __args = arguments;
            super("ftdt.commands.MultiProcessingSnapshot_get_filtered");
        } else throw new Error('invalid overload');
    }

    public async doAction(): Promise<ListResult<number, IUMLPList<number>>> {
        if ((this.getFilter() != null)){
            return ListResult.of<any, any>(this.getId(), (await (await FtdtManager.getFilteredMultiProcessingSnapshotList(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(this.getFilter()))).getIDs()), "java.lang.Long");
        }
        return ListResult.of<any, any>(this.getId(), (await (await FtdtManager.getMultiProcessingSnapshotList()).getIDs()), "java.lang.Long");
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: MultiProcessingSnapshotAccessPolicy = new MultiProcessingSnapshotAccessPolicy();
        return ap.checkReadPermission(this);
    }
}
MultiProcessingSnapshot_get_filtered["__class"] = "ftdt.commands.MultiProcessingSnapshot_get_filtered";




import { MultiProcessingSnapshotAccessPolicy } from 'ftdt/MultiProcessingSnapshotAccessPolicy';


import { FtdtManager } from 'ftdt/FtdtManager';

