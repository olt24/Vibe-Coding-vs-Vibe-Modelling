/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class StopRunDeSer extends CommandDeSer<StopRun> {
    async fromJsonObject(jsonObject: any): Promise<(StopRun | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new StopRun());
    }

    public buildJson(command: StopRun, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
StopRunDeSer["__class"] = "ftdt.commands.StopRunDeSer";




import { StopRun } from 'ftdt/commands/StopRun';

