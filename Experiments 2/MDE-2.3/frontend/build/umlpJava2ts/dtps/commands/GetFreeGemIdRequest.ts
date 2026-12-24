/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { SimpleResult } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';

export class GetFreeGemIdRequest extends Request<number> {
    public constructor() {
        super("dtps.commands.GetFreeGemIdRequest");
    }

    public async doAction(): Promise<SimpleResult<number>> {
        return <any>(new SimpleResult().createFromObject(this.getId(), await DtpsManager.getFreeGemId(), "java.lang.Long"));
    }

    public async checkAccessPolicy(): Promise<boolean> {
        return true;
    }
}
GetFreeGemIdRequest["__class"] = "dtps.commands.GetFreeGemIdRequest";




import { DtpsManager } from 'dtps/DtpsManager';

