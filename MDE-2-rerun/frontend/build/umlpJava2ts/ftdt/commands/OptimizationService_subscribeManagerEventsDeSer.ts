/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { JsonPrinter } from '@umlp/commonj2ts';
import { CommandDeSer } from '@umlp/commonj2ts';

export class OptimizationService_subscribeManagerEventsDeSer extends CommandDeSer<OptimizationService_subscribeManagerEvents> {
    async fromJsonObject(jsonObject: any): Promise<(OptimizationService_subscribeManagerEvents | null)> {
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(new OptimizationService_subscribeManagerEvents());
    }

    public buildJson(command: OptimizationService_subscribeManagerEvents, jsonPrinter: JsonPrinter) {
        super.buildJson(command, jsonPrinter);
    }
}
OptimizationService_subscribeManagerEventsDeSer["__class"] = "ftdt.commands.OptimizationService_subscribeManagerEventsDeSer";




import { OptimizationService_subscribeManagerEvents } from 'ftdt/commands/OptimizationService_subscribeManagerEvents';

