/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBayTwin_subscribeManagerEventsDeSer extends CommandDeSer<HighBayTwin_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(HighBayTwin_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBayTwin_subscribeManagerEvents());
    }

    public buildJson(command: HighBayTwin_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
HighBayTwin_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.HighBayTwin_subscribeManagerEventsDeSer";




import { HighBayTwin_subscribeManagerEvents } from 'ftdt/commands/HighBayTwin_subscribeManagerEvents';

