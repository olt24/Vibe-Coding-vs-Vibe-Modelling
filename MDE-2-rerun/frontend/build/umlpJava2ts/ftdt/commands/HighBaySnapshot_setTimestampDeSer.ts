/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class HighBaySnapshot_setTimestampDeSer extends CommandDeSer<HighBaySnapshot_setTimestamp> {
    async fromJsonObject(jsonObject: any): Promise<(HighBaySnapshot_setTimestamp | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new HighBaySnapshot_setTimestamp(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], ((await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof /* getMember */jsonObject["timestamp"] == "string") ? '\"' + /* getValue *//* getAsJsonString *//* getMember */jsonObject["timestamp"] + '\"' : /* toString *//* getMember */jsonObject["timestamp"], "java.time.LocalDateTime")) != null ? (await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof /* getMember */jsonObject["timestamp"] == "string") ? '\"' + /* getValue *//* getAsJsonString *//* getMember */jsonObject["timestamp"] + '\"' : /* toString *//* getMember */jsonObject["timestamp"], "java.time.LocalDateTime")) : null)));
    }

    public async buildJson(command: HighBaySnapshot_setTimestamp, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.memberJson("timestamp", /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })((await FtdtBaseClassObjectMapper.serialize(command.getTimestamp(), "java.time.LocalDateTime"))));
    }
}
HighBaySnapshot_setTimestampDeSer["__class"] = "ftdt.commands.HighBaySnapshot_setTimestampDeSer";




import { HighBaySnapshot_setTimestamp } from 'ftdt/commands/HighBaySnapshot_setTimestamp';


import { FtdtBaseClassObjectMapper } from 'ftdt/FtdtBaseClassObjectMapper';

