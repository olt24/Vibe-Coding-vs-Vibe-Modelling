/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
/**
 * The internal attributes of a slot's machine (SRS Table 5.1). Transitions change them (Table 4.1); no
 * result depends on them. A slot of a type without an attribute leaves it at its initial value.
 * @class
 */
export class SlotInternals {
    __itemGrabbed: boolean;

    __ovenLight: boolean;

    __itemInOven: boolean;

    __sawRunning: boolean;

    __turntablePosition: SlotInternals.Turntable;

    __itemOnCantilever: boolean;

    __cranePosition: SlotInternals.Crane;

    __storedItems: number;

    public itemGrabbed(): boolean {
        return this.__itemGrabbed;
    }

    public ovenLight(): boolean {
        return this.__ovenLight;
    }

    public itemInOven(): boolean {
        return this.__itemInOven;
    }

    public sawRunning(): boolean {
        return this.__sawRunning;
    }

    public turntablePosition(): SlotInternals.Turntable {
        return this.__turntablePosition;
    }

    public itemOnCantilever(): boolean {
        return this.__itemOnCantilever;
    }

    public cranePosition(): SlotInternals.Crane {
        return this.__cranePosition;
    }

    public storedItems(): number {
        return this.__storedItems;
    }

    copy(): SlotInternals {
        const copy: SlotInternals = new SlotInternals();
        copy.__itemGrabbed = this.__itemGrabbed;
        copy.__ovenLight = this.__ovenLight;
        copy.__itemInOven = this.__itemInOven;
        copy.__sawRunning = this.__sawRunning;
        copy.__turntablePosition = this.__turntablePosition;
        copy.__itemOnCantilever = this.__itemOnCantilever;
        copy.__cranePosition = this.__cranePosition;
        copy.__storedItems = this.__storedItems;
        return copy;
    }

    constructor() {
        if (this.__itemGrabbed === undefined) { this.__itemGrabbed = false; }
        if (this.__ovenLight === undefined) { this.__ovenLight = false; }
        if (this.__itemInOven === undefined) { this.__itemInOven = false; }
        if (this.__sawRunning === undefined) { this.__sawRunning = false; }
        this.__turntablePosition = SlotInternals.Turntable.VACUUM;
        if (this.__itemOnCantilever === undefined) { this.__itemOnCantilever = false; }
        this.__cranePosition = SlotInternals.Crane.HOME;
        if (this.__storedItems === undefined) { this.__storedItems = 0; }
    }
}
SlotInternals["__class"] = "dtps.simulation.SlotInternals";


export namespace SlotInternals {

    export enum Turntable {
        VACUUM, SAW, BELT
    }

    export enum Crane {
        HOME, CONVEYOR, RACK
    }
}



