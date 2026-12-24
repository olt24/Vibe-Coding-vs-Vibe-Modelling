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

export class SortingLineTwin_create extends Command<void> {
    sortingLineTwin: SortingLineTwin;

    public constructor(sortingLineTwin: SortingLineTwin) {
        super("ftdt.commands.SortingLineTwin_create");
        if (this.sortingLineTwin === undefined) { this.sortingLineTwin = null; }
        this.sortingLineTwin = sortingLineTwin;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeSortingLineTwin(this.sortingLineTwin, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SortingLineTwinAccessPolicy = new SortingLineTwinAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.sortingLineTwin.getGemId()];
    }

    public getSortingLineTwin(): SortingLineTwin {
        return this.sortingLineTwin;
    }
}
SortingLineTwin_create["__class"] = "ftdt.commands.SortingLineTwin_create";




import { SortingLineTwinAccessPolicy } from 'ftdt/SortingLineTwinAccessPolicy';


import { SortingLineTwin } from 'ftdt/SortingLineTwin';


import { FtdtManager } from 'ftdt/FtdtManager';

