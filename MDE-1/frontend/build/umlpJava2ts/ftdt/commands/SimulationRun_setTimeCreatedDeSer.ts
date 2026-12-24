/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SimulationRun_setTimeCreatedDeSer extends CommandDeSer<SimulationRun_setTimeCreated> {
    async fromJsonObject(jsonObject: any): Promise<(SimulationRun_setTimeCreated | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SimulationRun_setTimeCreated(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], ((await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof /* getMember */jsonObject["timeCreated"] == "string") ? '\"' + /* getValue *//* getAsJsonString *//* getMember */jsonObject["timeCreated"] + '\"' : /* toString *//* getMember */jsonObject["timeCreated"], "java.time.LocalDateTime")) != null ? (await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof /* getMember */jsonObject["timeCreated"] == "string") ? '\"' + /* getValue *//* getAsJsonString *//* getMember */jsonObject["timeCreated"] + '\"' : /* toString *//* getMember */jsonObject["timeCreated"], "java.time.LocalDateTime")) : null)));
    }

    public async buildJson(command: SimulationRun_setTimeCreated, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.memberJson("timeCreated", /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })((await FtdtBaseClassObjectMapper.serialize(command.getTimeCreated(), "java.time.LocalDateTime"))));
    }
}
SimulationRun_setTimeCreatedDeSer["__class"] = "ftdt.commands.SimulationRun_setTimeCreatedDeSer";




import { SimulationRun_setTimeCreated } from 'ftdt/commands/SimulationRun_setTimeCreated';


import { FtdtBaseClassObjectMapper } from 'ftdt/FtdtBaseClassObjectMapper';

