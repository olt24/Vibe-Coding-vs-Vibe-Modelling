/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
/**
 * What the commands of {@code SimulationService} ask of the backend. MontiGem also compiles command classes
 * into the browser application, together with everything they import, so they know runs only through this
 * class, which a browser can compile. The backend installs the implementation.
 * @class
 */
export abstract class RunActions {
    static __installed: RunActions = null;

    /**
     * Makes these the actions of the commands.
     * @param {RunActions} actions
     */
    public static install(actions: RunActions) {
        RunActions.__installed = actions;
    }

    public static installed(): RunActions {
        return RunActions.__installed;
    }

    /**
     * @return {boolean} whether a run was created and started from the parameters of the command
     * @param {StartSimulation} parameters
     */
    public abstract startRun(parameters: StartSimulation): Promise<boolean>;

    /**
     * @return {boolean} whether the run with this identifier exists, was running and is now asked to stop
     * @param {number} simulationGemId
     */
    public abstract stopRun(simulationGemId: number): Promise<boolean>;

    /**
     * @return {boolean} whether a new run was started from the ended run with this identifier
     * @param {number} simulationGemId
     */
    public abstract restartRun(simulationGemId: number): Promise<boolean>;
}
RunActions["__class"] = "dtps.RunActions";




import { StartSimulation } from 'dtps/commands/StartSimulation';

