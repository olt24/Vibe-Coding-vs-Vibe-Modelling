/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { Command } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { ValidationResult } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { ValidationMessage } from '@umlp/commonj2ts';
import { ValidationStatus } from '@umlp/commonj2ts';

export class SimulatedSample_create extends Command<void> {
    simulatedSample: SimulatedSample;

    public constructor(simulatedSample: SimulatedSample) {
        super("ftdt.commands.SimulatedSample_create");
        if (this.simulatedSample === undefined) { this.simulatedSample = null; }
        this.simulatedSample = simulatedSample;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeSimulatedSample(this.simulatedSample, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulatedSampleAccessPolicy = new SimulatedSampleAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.simulatedSample.getGemId()];
    }

    public getSimulatedSample(): SimulatedSample {
        return this.simulatedSample;
    }
}
SimulatedSample_create["__class"] = "ftdt.commands.SimulatedSample_create";




import { SimulatedSampleAccessPolicy } from 'ftdt/SimulatedSampleAccessPolicy';


import { SimulatedSample } from 'ftdt/SimulatedSample';


import { FtdtManager } from 'ftdt/FtdtManager';

