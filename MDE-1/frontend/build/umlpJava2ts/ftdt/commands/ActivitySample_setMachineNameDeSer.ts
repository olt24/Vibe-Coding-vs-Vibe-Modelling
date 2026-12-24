/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ActivitySample_setMachineNameDeSer extends CommandDeSer<ActivitySample_setMachineName> {
    async fromJsonObject(jsonObject: any): Promise<(ActivitySample_setMachineName | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ActivitySample_setMachineName(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["machineName"]));
    }

    public buildJson(command: ActivitySample_setMachineName, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("machineName", command.getMachineName());
    }
}
ActivitySample_setMachineNameDeSer["__class"] = "ftdt.commands.ActivitySample_setMachineNameDeSer";




import { ActivitySample_setMachineName } from 'ftdt/commands/ActivitySample_setMachineName';

