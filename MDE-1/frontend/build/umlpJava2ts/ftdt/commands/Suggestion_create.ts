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

export class Suggestion_create extends Command<void> {
    suggestion: Suggestion;

    public constructor(suggestion: Suggestion) {
        super("ftdt.commands.Suggestion_create");
        if (this.suggestion === undefined) { this.suggestion = null; }
        this.suggestion = suggestion;
    }

    public async doAction(): Promise<StatusResult> {
        await FtdtManager.addWithScopeSuggestion(this.suggestion, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: SuggestionAccessPolicy = new SuggestionAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.suggestion.getGemId()];
    }

    public getSuggestion(): Suggestion {
        return this.suggestion;
    }
}
Suggestion_create["__class"] = "ftdt.commands.Suggestion_create";




import { SuggestionAccessPolicy } from 'ftdt/SuggestionAccessPolicy';


import { Suggestion } from 'ftdt/Suggestion';


import { FtdtManager } from 'ftdt/FtdtManager';

