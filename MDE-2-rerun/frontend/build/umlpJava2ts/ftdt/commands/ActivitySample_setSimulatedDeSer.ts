/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ActivitySample_setSimulatedDeSer extends CommandDeSer<ActivitySample_setSimulated> {
    async fromJsonObject(jsonObject: any): Promise<(ActivitySample_setSimulated | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ActivitySample_setSimulated(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["simulated"]));
    }

    public buildJson(command: ActivitySample_setSimulated, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("simulated", command.isSimulated());
    }
}
ActivitySample_setSimulatedDeSer["__class"] = "ftdt.commands.ActivitySample_setSimulatedDeSer";




import { ActivitySample_setSimulated } from 'ftdt/commands/ActivitySample_setSimulated';

