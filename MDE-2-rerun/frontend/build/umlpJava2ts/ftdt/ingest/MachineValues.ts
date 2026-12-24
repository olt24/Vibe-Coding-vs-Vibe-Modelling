/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';

/**
 * The values of one machine: the attributes of SRS Table 3.1 with their initial values. Only the
 * classes of this package change them; instances handed out by {@link TwinState} are copies. Other
 * packages build complete instances with the {@code of} methods.
 * @class
 */
export abstract class MachineValues {
    /*private*/ machineName: string;

    state: MachineState;

    /**
     * Arrival time of the last accepted message, null before the first one.
     */
    timestamp: Date;

    constructor(machineName: string) {
        if (this.machineName === undefined) { this.machineName = null; }
        this.state = MachineState.IDLE;
        if (this.timestamp === undefined) { this.timestamp = null; }
        this.machineName = machineName;
    }

    public getMachineName(): string {
        return this.machineName;
    }

    public getState(): MachineState {
        return this.state;
    }

    public getTimestamp(): Date {
        return this.timestamp;
    }

    setBase(state: MachineState, timestamp: Date) {
        this.state = state;
        this.timestamp = timestamp;
    }

    /**
     * Whether {@code state} and all type-specific attributes are equal; {@code timestamp} is ignored.
     * @param {MachineValues} other
     * @return {boolean}
     */
    public sameAttributes(other: MachineValues): boolean {
        return other != null && (<any>this.constructor) === (<any>other.constructor) && this.state === other.state && this.sameTypeAttributes(other);
    }

    /**
     * Compares the type-specific attributes with an instance of the same class.
     * @param {MachineValues} other
     * @return {boolean}
     */
    abstract sameTypeAttributes(other: MachineValues): boolean;

    /**
     * All attributes are primitives or immutable, so a shallow clone is a complete copy.
     * @return {MachineValues}
     */
    copy(): MachineValues {
        try {
            return <MachineValues>/* clone *//* clone */((o: any) => { let clone = Object.create(o); for(let p in o) { if (o.hasOwnProperty(p)) clone[p] = o[p]; } return clone; })(this);
        } catch(e) {
            throw Object.defineProperty(new Error(e.message), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Error','java.lang.Object','java.lang.AssertionError'] });
        }
    }
}
MachineValues["__class"] = "ftdt.ingest.MachineValues";


export namespace MachineValues {

    export class SortingLine extends MachineValues {
        conveyorRunning: boolean;

        colorPresent: Colour;

        ejectedToBranch: Branch;

        constructor(machineName: string) {
            super(machineName);
            if (this.conveyorRunning === undefined) { this.conveyorRunning = false; }
            this.colorPresent = Colour.NONE;
            this.ejectedToBranch = Branch.NONE;
        }

        public static of(machineName: string, state: MachineState, timestamp: Date, conveyorRunning: boolean, colorPresent: Colour, ejectedToBranch: Branch): MachineValues.SortingLine {
            const values: MachineValues.SortingLine = new MachineValues.SortingLine(machineName);
            (<MachineValues>values).setBase(state, timestamp);
            values.conveyorRunning = conveyorRunning;
            values.colorPresent = colorPresent;
            values.ejectedToBranch = ejectedToBranch;
            return values;
        }

        /**
         * 
         * @param {MachineValues} other
         * @return {boolean}
         */
        sameTypeAttributes(other: MachineValues): boolean {
            const o: MachineValues.SortingLine = <MachineValues.SortingLine>other;
            return this.conveyorRunning === o.conveyorRunning && this.colorPresent === o.colorPresent && this.ejectedToBranch === o.ejectedToBranch;
        }

        public isConveyorRunning(): boolean {
            return this.conveyorRunning;
        }

        public getColorPresent(): Colour {
            return this.colorPresent;
        }

        public getEjectedToBranch(): Branch {
            return this.ejectedToBranch;
        }
    }
    SortingLine["__class"] = "ftdt.ingest.MachineValues.SortingLine";


    export class VacuumGripper extends MachineValues {
        rotation: number;

        height: number;

        forward: number;

        constructor(machineName: string) {
            super(machineName);
            if (this.rotation === undefined) { this.rotation = 0; }
            if (this.height === undefined) { this.height = 0; }
            if (this.forward === undefined) { this.forward = 0; }
        }

        public static of(machineName: string, state: MachineState, timestamp: Date, rotation: number, height: number, forward: number): MachineValues.VacuumGripper {
            const values: MachineValues.VacuumGripper = new MachineValues.VacuumGripper(machineName);
            (<MachineValues>values).setBase(state, timestamp);
            values.rotation = rotation;
            values.height = height;
            values.forward = forward;
            return values;
        }

        /**
         * 
         * @param {MachineValues} other
         * @return {boolean}
         */
        sameTypeAttributes(other: MachineValues): boolean {
            const o: MachineValues.VacuumGripper = <MachineValues.VacuumGripper>other;
            return /* compare */(this.rotation - o.rotation) === 0 && this.height === o.height && this.forward === o.forward;
        }

        public getRotation(): number {
            return this.rotation;
        }

        public getHeight(): number {
            return this.height;
        }

        public getForward(): number {
            return this.forward;
        }
    }
    VacuumGripper["__class"] = "ftdt.ingest.MachineValues.VacuumGripper";


    export class ConveyorBelt extends MachineValues {
        forward: boolean;

        conveyorRunning: boolean;

        constructor(machineName: string) {
            super(machineName);
            if (this.forward === undefined) { this.forward = false; }
            if (this.conveyorRunning === undefined) { this.conveyorRunning = false; }
        }

        public static of(machineName: string, state: MachineState, timestamp: Date, forward: boolean, conveyorRunning: boolean): MachineValues.ConveyorBelt {
            const values: MachineValues.ConveyorBelt = new MachineValues.ConveyorBelt(machineName);
            (<MachineValues>values).setBase(state, timestamp);
            values.forward = forward;
            values.conveyorRunning = conveyorRunning;
            return values;
        }

        /**
         * 
         * @param {MachineValues} other
         * @return {boolean}
         */
        sameTypeAttributes(other: MachineValues): boolean {
            const o: MachineValues.ConveyorBelt = <MachineValues.ConveyorBelt>other;
            return this.forward === o.forward && this.conveyorRunning === o.conveyorRunning;
        }

        public isForward(): boolean {
            return this.forward;
        }

        public isConveyorRunning(): boolean {
            return this.conveyorRunning;
        }
    }
    ConveyorBelt["__class"] = "ftdt.ingest.MachineValues.ConveyorBelt";


    export class MultiProcessing extends MachineValues {
        gripperPosition: GripperPosition;

        turntablePosVacuum: boolean;

        turntablePosBelt: boolean;

        turntablePosSaw: boolean;

        sensOven: boolean;

        ovenLight: boolean;

        compressorOn: boolean;

        constructor(machineName: string) {
            super(machineName);
            this.gripperPosition = GripperPosition.NONE;
            if (this.turntablePosVacuum === undefined) { this.turntablePosVacuum = false; }
            if (this.turntablePosBelt === undefined) { this.turntablePosBelt = false; }
            if (this.turntablePosSaw === undefined) { this.turntablePosSaw = false; }
            if (this.sensOven === undefined) { this.sensOven = false; }
            if (this.ovenLight === undefined) { this.ovenLight = false; }
            if (this.compressorOn === undefined) { this.compressorOn = false; }
        }

        public static of(machineName: string, state: MachineState, timestamp: Date, gripperPosition: GripperPosition, turntablePosVacuum: boolean, turntablePosBelt: boolean, turntablePosSaw: boolean, sensOven: boolean, ovenLight: boolean, compressorOn: boolean): MachineValues.MultiProcessing {
            const values: MachineValues.MultiProcessing = new MachineValues.MultiProcessing(machineName);
            (<MachineValues>values).setBase(state, timestamp);
            values.gripperPosition = gripperPosition;
            values.turntablePosVacuum = turntablePosVacuum;
            values.turntablePosBelt = turntablePosBelt;
            values.turntablePosSaw = turntablePosSaw;
            values.sensOven = sensOven;
            values.ovenLight = ovenLight;
            values.compressorOn = compressorOn;
            return values;
        }

        /**
         * 
         * @param {MachineValues} other
         * @return {boolean}
         */
        sameTypeAttributes(other: MachineValues): boolean {
            const o: MachineValues.MultiProcessing = <MachineValues.MultiProcessing>other;
            return this.gripperPosition === o.gripperPosition && this.turntablePosVacuum === o.turntablePosVacuum && this.turntablePosBelt === o.turntablePosBelt && this.turntablePosSaw === o.turntablePosSaw && this.sensOven === o.sensOven && this.ovenLight === o.ovenLight && this.compressorOn === o.compressorOn;
        }

        public getGripperPosition(): GripperPosition {
            return this.gripperPosition;
        }

        public isTurntablePosVacuum(): boolean {
            return this.turntablePosVacuum;
        }

        public isTurntablePosBelt(): boolean {
            return this.turntablePosBelt;
        }

        public isTurntablePosSaw(): boolean {
            return this.turntablePosSaw;
        }

        public isSensOven(): boolean {
            return this.sensOven;
        }

        public isOvenLight(): boolean {
            return this.ovenLight;
        }

        public isCompressorOn(): boolean {
            return this.compressorOn;
        }
    }
    MultiProcessing["__class"] = "ftdt.ingest.MachineValues.MultiProcessing";


    export class HighBay extends MachineValues {
        cantileverForward: boolean;

        cantileverBackward: boolean;

        cantileverUp: boolean;

        cantileverDown: boolean;

        conveyorForward: boolean;

        conveyorBackward: boolean;

        horizontal: number;

        height: number;

        constructor(machineName: string) {
            super(machineName);
            if (this.cantileverForward === undefined) { this.cantileverForward = false; }
            if (this.cantileverBackward === undefined) { this.cantileverBackward = false; }
            if (this.cantileverUp === undefined) { this.cantileverUp = false; }
            if (this.cantileverDown === undefined) { this.cantileverDown = false; }
            if (this.conveyorForward === undefined) { this.conveyorForward = false; }
            if (this.conveyorBackward === undefined) { this.conveyorBackward = false; }
            if (this.horizontal === undefined) { this.horizontal = 0; }
            if (this.height === undefined) { this.height = 0; }
        }

        public static of(machineName: string, state: MachineState, timestamp: Date, cantileverForward: boolean, cantileverBackward: boolean, cantileverUp: boolean, cantileverDown: boolean, conveyorForward: boolean, conveyorBackward: boolean, horizontal: number, height: number): MachineValues.HighBay {
            const values: MachineValues.HighBay = new MachineValues.HighBay(machineName);
            (<MachineValues>values).setBase(state, timestamp);
            values.cantileverForward = cantileverForward;
            values.cantileverBackward = cantileverBackward;
            values.cantileverUp = cantileverUp;
            values.cantileverDown = cantileverDown;
            values.conveyorForward = conveyorForward;
            values.conveyorBackward = conveyorBackward;
            values.horizontal = horizontal;
            values.height = height;
            return values;
        }

        /**
         * 
         * @param {MachineValues} other
         * @return {boolean}
         */
        sameTypeAttributes(other: MachineValues): boolean {
            const o: MachineValues.HighBay = <MachineValues.HighBay>other;
            return this.cantileverForward === o.cantileverForward && this.cantileverBackward === o.cantileverBackward && this.cantileverUp === o.cantileverUp && this.cantileverDown === o.cantileverDown && this.conveyorForward === o.conveyorForward && this.conveyorBackward === o.conveyorBackward && this.horizontal === o.horizontal && this.height === o.height;
        }

        public isCantileverForward(): boolean {
            return this.cantileverForward;
        }

        public isCantileverBackward(): boolean {
            return this.cantileverBackward;
        }

        public isCantileverUp(): boolean {
            return this.cantileverUp;
        }

        public isCantileverDown(): boolean {
            return this.cantileverDown;
        }

        public isConveyorForward(): boolean {
            return this.conveyorForward;
        }

        public isConveyorBackward(): boolean {
            return this.conveyorBackward;
        }

        public getHorizontal(): number {
            return this.horizontal;
        }

        public getHeight(): number {
            return this.height;
        }
    }
    HighBay["__class"] = "ftdt.ingest.MachineValues.HighBay";

}




import { MachineState } from 'ftdt/MachineState';


import { GripperPosition } from 'ftdt/GripperPosition';


import { Colour } from 'ftdt/Colour';


import { Branch } from 'ftdt/Branch';

