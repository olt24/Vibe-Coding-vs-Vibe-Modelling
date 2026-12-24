/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Schedule_createDeSer extends CommandDeSer<Schedule_create> {
    async fromJsonObject(jsonObject: any): Promise<(Schedule_create | null)> {
        const o: (Schedule | null) = await new ScheduleDeSer().deserialize(/* getObjectMember */jsonObject["schedule"]);
        if ((o == null)){
            return null;
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Schedule_create(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(o)));
    }

    public async buildJson(command: Schedule_create, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.memberJson("schedule", (await new ScheduleDeSer().serialize(command.getSchedule())));
    }
}
Schedule_createDeSer["__class"] = "dtps.commands.Schedule_createDeSer";




import { Schedule_create } from 'dtps/commands/Schedule_create';


import { ScheduleDeSer } from 'dtps/ScheduleDeSer';


import { Schedule } from 'dtps/Schedule';

