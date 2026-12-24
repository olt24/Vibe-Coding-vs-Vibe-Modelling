/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setSensTurntablePosVacuumDeSer extends CommandDeSer<MonitoringMultiProcessing_setSensTurntablePosVacuum> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setSensTurntablePosVacuum | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setSensTurntablePosVacuum(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonBoolean *//* getMember */jsonObject["sensTurntablePosVacuum"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setSensTurntablePosVacuum, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("sensTurntablePosVacuum", command.isSensTurntablePosVacuum());
    }
}
MonitoringMultiProcessing_setSensTurntablePosVacuumDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setSensTurntablePosVacuumDeSer";




import { MonitoringMultiProcessing_setSensTurntablePosVacuum } from 'dtps/commands/MonitoringMultiProcessing_setSensTurntablePosVacuum';

