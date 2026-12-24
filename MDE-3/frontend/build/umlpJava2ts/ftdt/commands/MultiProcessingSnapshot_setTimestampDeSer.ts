/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_setTimestampDeSer extends CommandDeSer<MultiProcessingSnapshot_setTimestamp> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingSnapshot_setTimestamp | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingSnapshot_setTimestamp(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], ((await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof /* getMember */jsonObject["timestamp"] == "string") ? '\"' + /* getValue *//* getAsJsonString *//* getMember */jsonObject["timestamp"] + '\"' : /* toString *//* getMember */jsonObject["timestamp"], "java.time.LocalDateTime")) != null ? (await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof /* getMember */jsonObject["timestamp"] == "string") ? '\"' + /* getValue *//* getAsJsonString *//* getMember */jsonObject["timestamp"] + '\"' : /* toString *//* getMember */jsonObject["timestamp"], "java.time.LocalDateTime")) : null)));
    }

    public async buildJson(command: MultiProcessingSnapshot_setTimestamp, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.memberJson("timestamp", /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })((await FtdtBaseClassObjectMapper.serialize(command.getTimestamp(), "java.time.LocalDateTime"))));
    }
}
MultiProcessingSnapshot_setTimestampDeSer["__class"] = "ftdt.commands.MultiProcessingSnapshot_setTimestampDeSer";




import { MultiProcessingSnapshot_setTimestamp } from 'ftdt/commands/MultiProcessingSnapshot_setTimestamp';


import { FtdtBaseClassObjectMapper } from 'ftdt/FtdtBaseClassObjectMapper';

