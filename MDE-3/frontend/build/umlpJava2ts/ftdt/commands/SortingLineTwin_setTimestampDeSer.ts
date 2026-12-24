/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class SortingLineTwin_setTimestampDeSer extends CommandDeSer<SortingLineTwin_setTimestamp> {
    async fromJsonObject(jsonObject: any): Promise<(SortingLineTwin_setTimestamp | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new SortingLineTwin_setTimestamp(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], ((await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof /* getMember */jsonObject["timestamp"] == "string") ? '\"' + /* getValue *//* getAsJsonString *//* getMember */jsonObject["timestamp"] + '\"' : /* toString *//* getMember */jsonObject["timestamp"], "java.time.LocalDateTime")) != null ? (await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof /* getMember */jsonObject["timestamp"] == "string") ? '\"' + /* getValue *//* getAsJsonString *//* getMember */jsonObject["timestamp"] + '\"' : /* toString *//* getMember */jsonObject["timestamp"], "java.time.LocalDateTime")) : null)));
    }

    public async buildJson(command: SortingLineTwin_setTimestamp, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.memberJson("timestamp", /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })((await FtdtBaseClassObjectMapper.serialize(command.getTimestamp(), "java.time.LocalDateTime"))));
    }
}
SortingLineTwin_setTimestampDeSer["__class"] = "ftdt.commands.SortingLineTwin_setTimestampDeSer";




import { SortingLineTwin_setTimestamp } from 'ftdt/commands/SortingLineTwin_setTimestamp';


import { FtdtBaseClassObjectMapper } from 'ftdt/FtdtBaseClassObjectMapper';

