/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface MultiProcessingDataErrorObserver {
    notifyGripperPositionInvalid(multiProcessingData: MultiProcessingData, msg: string);

    notifyTurntablePosVacuumInvalid(multiProcessingData: MultiProcessingData, msg: string);

    notifyTurntablePosBeltInvalid(multiProcessingData: MultiProcessingData, msg: string);

    notifyTurntablePosSawInvalid(multiProcessingData: MultiProcessingData, msg: string);

    notifySensOvenInvalid(multiProcessingData: MultiProcessingData, msg: string);

    notifyOvenLightInvalid(multiProcessingData: MultiProcessingData, msg: string);

    notifyCompressorOnInvalid(multiProcessingData: MultiProcessingData, msg: string);

    notifyMachineNameInvalid(multiProcessingData: MultiProcessingData, msg: string);

    notifyStateInvalid(multiProcessingData: MultiProcessingData, msg: string);

    notifyTimestampInvalid(multiProcessingData: MultiProcessingData, msg: string);
}



import { MultiProcessingData } from 'ftdt/MultiProcessingData';

