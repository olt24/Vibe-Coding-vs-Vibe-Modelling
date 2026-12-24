/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class ActivitySample_setTimestampDeSer extends CommandDeSer<ActivitySample_setTimestamp> {
    async fromJsonObject(jsonObject: any): Promise<(ActivitySample_setTimestamp | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new ActivitySample_setTimestamp(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], ((await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof /* getMember */jsonObject["timestamp"] == "string") ? '\"' + /* getValue *//* getAsJsonString *//* getMember */jsonObject["timestamp"] + '\"' : /* toString *//* getMember */jsonObject["timestamp"], "java.time.LocalDateTime")) != null ? (await FtdtBaseClassObjectMapper.deserialize<Date>(/* isJsonString */(typeof /* getMember */jsonObject["timestamp"] == "string") ? '\"' + /* getValue *//* getAsJsonString *//* getMember */jsonObject["timestamp"] + '\"' : /* toString *//* getMember */jsonObject["timestamp"], "java.time.LocalDateTime")) : null)));
    }

    public async buildJson(command: ActivitySample_setTimestamp, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.memberJson("timestamp", /* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })((await FtdtBaseClassObjectMapper.serialize(command.getTimestamp(), "java.time.LocalDateTime"))));
    }
}
ActivitySample_setTimestampDeSer["__class"] = "ftdt.commands.ActivitySample_setTimestampDeSer";




import { ActivitySample_setTimestamp } from 'ftdt/commands/ActivitySample_setTimestamp';


import { FtdtBaseClassObjectMapper } from 'ftdt/FtdtBaseClassObjectMapper';

