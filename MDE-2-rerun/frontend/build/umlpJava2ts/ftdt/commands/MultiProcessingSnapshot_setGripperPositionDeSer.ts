/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class MultiProcessingSnapshot_setGripperPositionDeSer extends CommandDeSer<MultiProcessingSnapshot_setGripperPosition> {
    async fromJsonObject(jsonObject: any): Promise<(MultiProcessingSnapshot_setGripperPosition | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new MultiProcessingSnapshot_setGripperPosition(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>GripperPosition[/* getValue *//* getAsJsonString *//* getMember */jsonObject["gripperPosition"]]));
    }

    public buildJson(command: MultiProcessingSnapshot_setGripperPosition, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("gripperPosition", /* Enum.name */GripperPosition[command.getGripperPosition()]);
    }
}
MultiProcessingSnapshot_setGripperPositionDeSer["__class"] = "ftdt.commands.MultiProcessingSnapshot_setGripperPositionDeSer";




import { MultiProcessingSnapshot_setGripperPosition } from 'ftdt/commands/MultiProcessingSnapshot_setGripperPosition';


import { GripperPosition } from 'ftdt/GripperPosition';

