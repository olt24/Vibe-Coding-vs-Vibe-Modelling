/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MonitoringMultiProcessing_setRegistrationOrderDeSer extends CommandDeSer<MonitoringMultiProcessing_setRegistrationOrder> {
    async fromJsonObject(jsonObject: any): Promise<(MonitoringMultiProcessing_setRegistrationOrder | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MonitoringMultiProcessing_setRegistrationOrder(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["registrationOrder"]));
    }

    public buildJson(command: MonitoringMultiProcessing_setRegistrationOrder, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("registrationOrder", command.getRegistrationOrder());
    }
}
MonitoringMultiProcessing_setRegistrationOrderDeSer["__class"] = "dtps.commands.MonitoringMultiProcessing_setRegistrationOrderDeSer";




import { MonitoringMultiProcessing_setRegistrationOrder } from 'dtps/commands/MonitoringMultiProcessing_setRegistrationOrder';

