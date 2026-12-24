/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Schedule_setMachineDeSer extends CommandDeSer<Schedule_setMachine> {
    async fromJsonObject(jsonObject: any): Promise<(Schedule_setMachine | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Schedule_setMachine(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getValue *//* getAsJsonString *//* getMember */jsonObject["machine"]));
    }

    public buildJson(command: Schedule_setMachine, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("machine", command.getMachine());
    }
}
Schedule_setMachineDeSer["__class"] = "dtps.commands.Schedule_setMachineDeSer";




import { Schedule_setMachine } from 'dtps/commands/Schedule_setMachine';

