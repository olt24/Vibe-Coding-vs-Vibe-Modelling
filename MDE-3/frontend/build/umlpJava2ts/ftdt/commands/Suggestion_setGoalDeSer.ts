/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class Suggestion_setGoalDeSer extends CommandDeSer<Suggestion_setGoal> {
    async fromJsonObject(jsonObject: any): Promise<(Suggestion_setGoal | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new Suggestion_setGoal(/* getNumberAsLong *//* getAsJsonNumber *//* getMember */jsonObject["gemId"], /* Enum.valueOf */<any>Goal[/* getValue *//* getAsJsonString *//* getMember */jsonObject["goal"]]));
    }

    public buildJson(command: Suggestion_setGoal, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
        jsonPrinter.member("gemId", command.getGemId());
        jsonPrinter.member("goal", /* Enum.name */Goal[command.getGoal()]);
    }
}
Suggestion_setGoalDeSer["__class"] = "ftdt.commands.Suggestion_setGoalDeSer";




import { Suggestion_setGoal } from 'ftdt/commands/Suggestion_setGoal';


import { Goal } from 'ftdt/Goal';

