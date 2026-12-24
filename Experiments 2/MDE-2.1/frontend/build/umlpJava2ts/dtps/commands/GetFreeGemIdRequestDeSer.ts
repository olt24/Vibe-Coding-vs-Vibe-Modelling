/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class GetFreeGemIdRequestDeSer extends CommandDeSer<GetFreeGemIdRequest> {
    async fromJsonObject(jsonObject: any): Promise<(GetFreeGemIdRequest | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new GetFreeGemIdRequest());
    }
}
GetFreeGemIdRequestDeSer["__class"] = "dtps.commands.GetFreeGemIdRequestDeSer";




import { GetFreeGemIdRequest } from 'dtps/commands/GetFreeGemIdRequest';

