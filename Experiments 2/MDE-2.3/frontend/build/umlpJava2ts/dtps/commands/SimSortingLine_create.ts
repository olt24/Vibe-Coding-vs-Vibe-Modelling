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

export class SimSortingLine_create extends Command<void> {
    simSortingLine: SimSortingLine;

    public constructor(simSortingLine: SimSortingLine) {
        super("dtps.commands.SimSortingLine_create");
        if (this.simSortingLine === undefined) { this.simSortingLine = null; }
        this.simSortingLine = simSortingLine;
    }

    public async doAction(): Promise<StatusResult> {
        await DtpsManager.addWithScopeSimSortingLine(this.simSortingLine, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SimSortingLineAccessPolicy = new SimSortingLineAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.simSortingLine.getGemId()];
    }

    public getSimSortingLine(): SimSortingLine {
        return this.simSortingLine;
    }
}
SimSortingLine_create["__class"] = "dtps.commands.SimSortingLine_create";




import { SimSortingLineAccessPolicy } from 'dtps/SimSortingLineAccessPolicy';


import { SimSortingLine } from 'dtps/SimSortingLine';


import { DtpsManager } from 'dtps/DtpsManager';

