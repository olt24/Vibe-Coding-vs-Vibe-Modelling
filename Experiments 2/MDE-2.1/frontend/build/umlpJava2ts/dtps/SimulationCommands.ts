/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';

/**
 * The way from the generated commands to the backend's runs. The commands are translated for
 * the browser, so they may name only classes that exist there: this one and its handler
 * interface use scalars only. The backend installs a handler; in the browser there is none.
 * @class
 */
export class SimulationCommands {
    static __handler: SimulationCommands.Handler = null;

    public static install(newHandler: SimulationCommands.Handler) {
        SimulationCommands.__handler = newHandler;
    }

    public static handler(): SimulationCommands.Handler {
        return SimulationCommands.__handler;
    }
}
SimulationCommands["__class"] = "dtps.SimulationCommands";


export namespace SimulationCommands {

    /**
     * What the three commands ask for; each answers whether it did what was asked.
     * @class
     */
    export interface Handler {
        start(name: string, speed: number, all: boolean, machineKeys: string, errorChancePercent: number, nonRecoverablePercent: number, maxRetries: number, recoverySec: number, red: number, blue: number, packageOrder: string, seed: number, verboseLog: boolean): Promise<boolean>;

        stop(simulationGemId: number): Promise<boolean>;

        restart(simulationGemId: number): Promise<boolean>;
    }
}



