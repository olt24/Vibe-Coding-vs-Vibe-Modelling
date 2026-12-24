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

export class HighBayTwin_create extends Command<void> {
    highBayTwin: HighBayTwin;

    public constructor(highBayTwin: HighBayTwin) {
        super("ftdt.commands.HighBayTwin_create");
        if (this.highBayTwin === undefined) { this.highBayTwin = null; }
        this.highBayTwin = highBayTwin;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeHighBayTwin(this.highBayTwin, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: HighBayTwinAccessPolicy = new HighBayTwinAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.highBayTwin.getGemId()];
    }

    public getHighBayTwin(): HighBayTwin {
        return this.highBayTwin;
    }
}
HighBayTwin_create["__class"] = "ftdt.commands.HighBayTwin_create";




import { HighBayTwinAccessPolicy } from 'ftdt/HighBayTwinAccessPolicy';


import { HighBayTwin } from 'ftdt/HighBayTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

