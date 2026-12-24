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

export class OptimizationService_create extends Command<void> {
    optimizationService: OptimizationService;

    public constructor(optimizationService: OptimizationService) {
        super("ftdt.commands.OptimizationService_create");
        if (this.optimizationService === undefined) { this.optimizationService = null; }
        this.optimizationService = optimizationService;
    }

    public async doAction(): Promise<StatusResult> {
        FtdtManager.addWithScopeOptimizationService(this.optimizationService, NotificationScope.LOCAL);
        return StatusResult.ok(this.getId());
    }

    public async checkAccessPolicy(): Promise<boolean> {
        const ap: OptimizationServiceAccessPolicy = new OptimizationServiceAccessPolicy();
        return ap.checkCreatePermission(this);
    }

    public getEffectedGemIds(): Array<number> {
        return [this.optimizationService.getGemId()];
    }

    public getOptimizationService(): OptimizationService {
        return this.optimizationService;
    }
}
OptimizationService_create["__class"] = "ftdt.commands.OptimizationService_create";




import { OptimizationServiceAccessPolicy } from 'ftdt/OptimizationServiceAccessPolicy';


import { OptimizationService } from 'ftdt/OptimizationService';


import { FtdtManager } from 'ftdt/FtdtManager';

