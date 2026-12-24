/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_setTimeEndedDeSer extends CommandDeSer<SimulationRun_setTimeEnded> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_setTimeEnded | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_setTimeEnded(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* hasMember */(jsonObject["timeEnded"] != undefined && jsonObject["timeEnded"] != null) ? ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(((await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof /* getMember */jsonObject["timeEnded"] == "string") ? '\"' + /* getValue *//* getAsJsonString *//* getMember */jsonObject["timeEnded"] + '\"' : /* toString *//* getMember */jsonObject["timeEnded"], "java.time.LocalDateTime")) != null ? (await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof /* getMember */jsonObject["timeEnded"] == "string") ? '\"' + /* getValue *//* getAsJsonString *//* getMember */jsonObject["timeEnded"] + '\"' : /* toString *//* getMember */jsonObject["timeEnded"], "java.time.LocalDateTime")) : null)) : null));
    }

    public async buildJson(command: SimulationRun_setTimeEnded, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        if (command.isPresentTimeEnded())jsonPrinter.memberJson("timeEnded", /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })((await FtdtBaseClassObjectMapper.serialize(command.getTimeEnded(), "java.time.LocalDateTime"))));
    }
}
SimulationRun_setTimeEndedDeSer["__class"] = "ftdt.commands.SimulationRun_setTimeEndedDeSer";




import { SimulationRun_setTimeEnded } from 'ftdt/commands/SimulationRun_setTimeEnded';


import { FtdtBaseClassObjectMapper } from 'ftdt/FtdtBaseClassObjectMapper';

