/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringConveyorBelt_setNameDeSer extends CommandDeSer<MonitoringConveyorBelt_setName> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringConveyorBelt_setName | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringConveyorBelt_setName(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["name"]));
    }

    public buildJson(command: MonitoringConveyorBelt_setName, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("name", command.getName());
    }
}
MonitoringConveyorBelt_setNameDeSer["__class"] = "dtps.commands.MonitoringConveyorBelt_setNameDeSer";




import { MonitoringConveyorBelt_setName } from 'dtps/commands/MonitoringConveyorBelt_setName';

