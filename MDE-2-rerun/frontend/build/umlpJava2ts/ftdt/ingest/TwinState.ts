/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';

/**
 * The in-memory state of the six machines. Thread-safe: the thread that applies messages and the
 * threads that read only meet in the synchronized methods, and readers only receive copies.
 * @class
 */
export class TwinState {
    /*private*/ machines: Map<string, MachineValues>;

    /*private*/ __stateTransitions: Map<string, number>;

    /*private*/ changed: Array<string>;

    public constructor() {
        this.machines = <any>(new Map());
        this.__stateTransitions = <any>(new Map());
        this.changed = <any>([]);
        for await(let machineName of (await MachineCatalog.machineNames())) {
                        {
                /* put */this.machines.set(machineName, TwinState.initialValues(machineName));
                /* put */this.__stateTransitions.set(machineName, 0);
            }
        }
    }

    /*private*/ static initialValues(machineName: string): MachineValues {
        return (/* orElseThrow */(v => { if (v == null) throw new Error('value is null'); return v; })(MachineCatalog.typeOf(machineName)))case MachineCatalog.MachineType.SortingLinecase MachineCatalog.MachineType.VacuumGrippercase MachineCatalog.MachineType.ConveyorBeltcase MachineCatalog.MachineType.MultiProcessingcase MachineCatalog.MachineType.HighBay;
    }

    /**
     * A copy of the current values of a machine of Table 1.2.
     * @param {string} machineName
     * @return {MachineValues}
     */
    public values(machineName: string): MachineValues {
        return this.machine(machineName).copy();
    }

    /**
     * A copy of the values if the machine changed since the previous call, otherwise empty.
     * @param {string} machineName
     * @return {Optional}
     */
    public takeChanged(machineName: string): (MachineValues | null) {
        const machine: MachineValues = this.machine(machineName);
        return /* remove */(a => { let index = a.indexOf(machineName); if(index>=0) { a.splice(index, 1); return true; } else { return false; }})(this.changed) ? ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(machine.copy()) : null;
    }

    /**
     * Replaces the values of a machine with stored ones, as after a restart. This is neither a state
     * transition nor a change to be read.
     * @param {MachineValues} values
     */
    public resume(values: MachineValues) {
        const machineName: string = values.getMachineName();
        if ((<any>this.machine(machineName).constructor) !== (<any>values.constructor)){
            throw Object.defineProperty(new Error("Values of the wrong machine type for " + machineName), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        /* put */this.machines.set(machineName, values.copy());
        /* remove */(a => { let index = a.indexOf(machineName); if(index>=0) { a.splice(index, 1); return true; } else { return false; }})(this.changed);
    }

    /**
     * Reports a machine as changed again, for a reader that could not use what it took.
     * @param {string} machineName
     */
    public markChanged(machineName: string) {
        this.machine(machineName);
        /* add */((s, e) => { if(s.indexOf(e)==-1) { s.push(e); return true; } else { return false; } })(this.changed, machineName);
    }

    /**
     * How often the {@code state} of a machine has changed.
     * @param {string} machineName
     * @return {number}
     */
    public stateTransitions(machineName: string): number {
        this.machine(machineName);
        return /* get */this.__stateTransitions.get(machineName);
    }

    /**
     * Applies one message to a machine. If the change accepts the message, the timestamp, the
     * transition counter and the changed marker are updated.
     * 
     * @param {*} change modifies the values and tells whether the message is accepted; it must not
     * modify anything when it returns false or throws
     * @param {string} machineName
     * @param {Date} arrival
     * @return {boolean}
     */
    update(machineName: string, arrival: Date, change: (p1: MachineValues) => boolean): boolean {
        const machine: MachineValues = this.machine(machineName);
        const before: MachineState = machine.state;
        if (!(target => (typeof target === 'function') ? target(machine) : (<any>target).test(machine))(change)){
            return false;
        }
        machine.timestamp = arrival;
        if (machine.state !== before){
            this.__stateTransitions.merge(machineName, 1, (arg0,arg1) => { return Number.sum(arg0,arg1) });
        }
        /* add */((s, e) => { if(s.indexOf(e)==-1) { s.push(e); return true; } else { return false; } })(this.changed, machineName);
        return true;
    }

    /*private*/ machine(machineName: string): MachineValues {
        const machine: MachineValues = /* get */this.machines.get(machineName);
        if (machine == null){
            throw Object.defineProperty(new Error("Unknown machine: " + machineName), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.IllegalArgumentException','java.lang.Exception'] });
        }
        return machine;
    }
}
TwinState["__class"] = "ftdt.ingest.TwinState";




import { MachineCatalog } from 'ftdt/ingest/MachineCatalog';


import { MachineValues } from 'ftdt/ingest/MachineValues';


import { MachineState } from 'ftdt/MachineState';

