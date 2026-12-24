/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MachineResult_setOverheatingCounterDeSer extends CommandDeSer<MachineResult_setOverheatingCounter> {
    async fromJsonObject(jsonObject: any): Promise<(MachineResult_setOverheatingCounter | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MachineResult_setOverheatingCounter(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* getNumberAsInteger *//* getAsJsonNumber *//* getMember */jsonObject["overheatingCounter"]));
    }

    public buildJson(command: MachineResult_setOverheatingCounter, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("overheatingCounter", command.getOverheatingCounter());
    }
}
MachineResult_setOverheatingCounterDeSer["__class"] = "ftdt.commands.MachineResult_setOverheatingCounterDeSer";




import { MachineResult_setOverheatingCounter } from 'ftdt/commands/MachineResult_setOverheatingCounter';

