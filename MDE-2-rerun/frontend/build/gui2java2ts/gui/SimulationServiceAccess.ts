/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { SimulationService } from 'ftdt/SimulationService';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The one way for components to get the {@code SimulationService}.
 * 
 * <p>In the browser, every call of {@code FtdtManager.getSimulationService()} made while the first
 * one is still loading starts a load of its own and gets a copy of its own, and only the copy loaded
 * last hears of later changes. Bindings that read the service when a page opens would therefore stay
 * as they were. The replacement below lets all callers share the first load; the Java body is what
 * runs in JVM tests, where each client has its own manager.
 * @class
 */
export class SimulationServiceAccess {
    public static async service(): Promise<SimulationService> {
        const holder = <any>SimulationServiceAccess; if (!holder.loading) { holder.loading = FtdtManager.getSimulationService(); holder.loading.catch(() => holder.loading = null); } return await holder.loading;
    }
}
SimulationServiceAccess["__class"] = "gui.SimulationServiceAccess";



