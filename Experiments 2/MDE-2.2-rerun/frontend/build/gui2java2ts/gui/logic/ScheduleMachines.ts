/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The machines schedules can name, by schedule key (Table 1.2). JSweet-safe.
 * @class
 */
export class ScheduleMachines {
    public static KEYS: string[]; public static KEYS_$LI$(): string[] { if (ScheduleMachines.KEYS == null) { ScheduleMachines.KEYS = ["sortingLine", "vacuumGripper1", "conveyorBelt", "vacuumGripper2", "multiProcessing", "highBay"]; }  return ScheduleMachines.KEYS; }

    static NAMES: string[]; public static NAMES_$LI$(): string[] { if (ScheduleMachines.NAMES == null) { ScheduleMachines.NAMES = ["SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1", "VacuumGripper #2", "MultiProcessingwithOven #1", "HighBay #1"]; }  return ScheduleMachines.NAMES; }

    public static isKey(key: string): boolean {
        for(let i: number = 0; i < ScheduleMachines.KEYS_$LI$().length; i++) {{
            if (ScheduleMachines.KEYS_$LI$()[i] === key){
                return true;
            }
        };}
        return false;
    }

    public static displayName(key: string): string {
        for(let i: number = 0; i < ScheduleMachines.KEYS_$LI$().length; i++) {{
            if (ScheduleMachines.KEYS_$LI$()[i] === key){
                return ScheduleMachines.NAMES_$LI$()[i];
            }
        };}
        return key;
    }
}
ScheduleMachines["__class"] = "gui.logic.ScheduleMachines";



