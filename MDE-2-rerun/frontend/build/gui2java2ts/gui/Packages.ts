/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimPackage } from 'ftdt/SimPackage';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Ordering the tracked packages. A package that is still being loaded has no values and is left out.
 * @class
 */
export class Packages {
    /**
     * A fresh list of the packages, the highest ID first.
     * @param {SimPackage[]} packages
     * @return {SimPackage[]}
     */
    public static async newestFirst(packages: Array<SimPackage>): Promise<Array<SimPackage>> {
        const ordered: Array<SimPackage> = <any>([]);
        if (packages != null){
            for(let index = 0; index < packages.length; index++) {
                let candidate = packages[index];
                {
                    if (candidate.getMachineName() != null){
                        let position: number = 0;
                        while((position < /* size */(<number>ordered.length) && /* get */ordered[position].getPackageId() > candidate.getPackageId())) {{
                            position++;
                        }};
                        /* add */ordered.splice(position, 0, candidate);
                    }
                }
            }
        }
        return ordered;
    }
}
Packages["__class"] = "gui.Packages";



