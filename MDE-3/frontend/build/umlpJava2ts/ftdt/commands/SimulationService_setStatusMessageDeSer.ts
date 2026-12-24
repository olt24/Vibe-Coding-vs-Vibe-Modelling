/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationService_setStatusMessageDeSer extends CommandDeSer<SimulationService_setStatusMessage> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationService_setStatusMessage | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationService_setStatusMessage(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["statusMessage"]));
    }

    public buildJson(command: SimulationService_setStatusMessage, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("statusMessage", command.getStatusMessage());
    }
}
SimulationService_setStatusMessageDeSer["__class"] = "ftdt.commands.SimulationService_setStatusMessageDeSer";




import { SimulationService_setStatusMessage } from 'ftdt/commands/SimulationService_setStatusMessage';

