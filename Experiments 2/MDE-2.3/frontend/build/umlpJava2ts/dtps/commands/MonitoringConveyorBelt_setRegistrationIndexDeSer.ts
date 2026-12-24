/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringConveyorBelt_setRegistrationIndexDeSer extends CommandDeSer<MonitoringConveyorBelt_setRegistrationIndex> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringConveyorBelt_setRegistrationIndex | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringConveyorBelt_setRegistrationIndex(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["registrationIndex"]));
    }

    public buildJson(command: MonitoringConveyorBelt_setRegistrationIndex, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("registrationIndex", command.getRegistrationIndex());
    }
}
MonitoringConveyorBelt_setRegistrationIndexDeSer["__class"] = "dtps.commands.MonitoringConveyorBelt_setRegistrationIndexDeSer";




import { MonitoringConveyorBelt_setRegistrationIndex } from 'dtps/commands/MonitoringConveyorBelt_setRegistrationIndex';

