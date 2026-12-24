/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { DeSer } from '@umlp/commonj2ts';
import { BaseClassObjectMapper } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export class FtdtBaseClassObjectMapper extends BaseClassObjectMapper {
    public constructor() {
        super();
    }

    public static init() {
        const oldBaseDeSers: Map<string, DeSer<any>> = <any>(new Map());
        if (BaseClassObjectMapper.getInstance() != null){
            /* keySet */[...BaseClassObjectMapper.getInstance().getBaseDeSers().keys()].forEach(((oldBaseDeSers) => {
                return (k) => {
                    /* put */oldBaseDeSers.set(k, /* get */BaseClassObjectMapper.getInstance().getBaseDeSers().get(k));
                }
            })(oldBaseDeSers));
        }
        BaseClassObjectMapper.instance = new FtdtBaseClassObjectMapper();
        /* keySet */[...oldBaseDeSers.keys()].forEach(((oldBaseDeSers) => {
            return (oldKey) => {
                if (!/* containsKey */BaseClassObjectMapper.getInstance().getBaseDeSers().has(oldKey)){
                    /* put */BaseClassObjectMapper.getInstance().getBaseDeSers().set(oldKey, /* get */oldBaseDeSers.get(oldKey));
                }
            }
        })(oldBaseDeSers));
    }
}
FtdtBaseClassObjectMapper["__class"] = "ftdt.FtdtBaseClassObjectMapper";



