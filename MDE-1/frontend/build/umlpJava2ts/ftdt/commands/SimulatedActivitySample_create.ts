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

export class SimulatedActivitySample_create extends Command<void> {
    simulatedActivitySample: SimulatedActivitySample;

    public constructor(simulatedActivitySample: SimulatedActivitySample) {
        super("ftdt.commands.SimulatedActivitySample_create");
        if (this.simulatedActivitySample === undefined) { this.simulatedActivitySample = null; }
        this.simulatedActivitySample = simulatedActivitySample;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeSimulatedActivitySample(this.simulatedActivitySample, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimulatedActivitySampleAccessPolicy = new SimulatedActivitySampleAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.simulatedActivitySample.getGemId()];
    }

    public getSimulatedActivitySample(): SimulatedActivitySample {
        return this.simulatedActivitySample;
    }
}
SimulatedActivitySample_create["__class"] = "ftdt.commands.SimulatedActivitySample_create";




import { SimulatedActivitySampleAccessPolicy } from 'ftdt/SimulatedActivitySampleAccessPolicy';


import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';


import { FtdtManager } from 'ftdt/FtdtManager';

