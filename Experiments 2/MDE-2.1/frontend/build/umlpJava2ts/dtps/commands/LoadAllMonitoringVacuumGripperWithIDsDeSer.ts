/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class LoadAllMonitoringVacuumGripperWithIDsDeSer extends CommandDeSer<LoadAllMonitoringVacuumGripperWithIDs> {
    async fromJsonObject(jsonObject: any): Promise<(LoadAllMonitoringVacuumGripperWithIDs | null)> {
        const gemIDs: IUMLPList<number> = <any>(new UMLPArrayList());
        if (!/* isJsonObject */(typeof /* getMember */jsonObject["gemIDs"] == "object") && !/* isJsonArray */(Array.isArray(/* getMember */jsonObject["gemIDs"]))){
            return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new LoadAllMonitoringVacuumGripperWithIDs(<any>(new UMLPArrayList())));
        }
        if (/* isJsonArray */(Array.isArray(/* getMember */jsonObject["gemIDs"]))){
            for await(let jsonElement of (await /* getValues *//* getAsJsonArray *//* getMember */jsonObject["gemIDs"])) {
                                {
                    const l: number = parseFloat(/* getValue *//* getAsJsonString */jsonElement);
                    await gemIDs.add(l);
                }
            }
        } else {
            {
                let array = StringHelper.split(/* getValue *//* getAsJsonString *//* getAsJsonArray *//* getMember *//* getAsJsonObject *//* getMember */jsonObject["gemIDs"]["array"].get(0), ",");
                for(let index = 0; index < array.length; index++) {
                    let gemId = array[index];
                    {
                        await gemIDs.add(parseFloat(gemId));
                    }
                }
            }
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new LoadAllMonitoringVacuumGripperWithIDs(gemIDs));
    }

    public async buildJson(command: LoadAllMonitoringVacuumGripperWithIDs, printer: JsonPrinter) {
        super.buildJson(command, printer);
        const collect: IUMLPList<string> = <any>(new UMLPArrayList());
        for await(let l of (await command.getGemIDsList())) {
                        {
                const s: string = /* valueOf */String(l).toString();
                await collect.add(s);
            }
        }
        printer.member("gemIDs", collect);
    }
}
LoadAllMonitoringVacuumGripperWithIDsDeSer["__class"] = "dtps.commands.LoadAllMonitoringVacuumGripperWithIDsDeSer";




import { LoadAllMonitoringVacuumGripperWithIDs } from 'dtps/commands/LoadAllMonitoringVacuumGripperWithIDs';

