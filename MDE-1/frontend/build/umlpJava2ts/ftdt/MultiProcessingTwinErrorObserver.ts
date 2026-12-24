/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface MultiProcessingTwinErrorObserver {
    notifyGripperPositionInvalid(multiProcessingTwin: MultiProcessingTwin, msg: string);

    notifyTurntablePosVacuumInvalid(multiProcessingTwin: MultiProcessingTwin, msg: string);

    notifyTurntablePosBeltInvalid(multiProcessingTwin: MultiProcessingTwin, msg: string);

    notifyTurntablePosSawInvalid(multiProcessingTwin: MultiProcessingTwin, msg: string);

    notifySensOvenInvalid(multiProcessingTwin: MultiProcessingTwin, msg: string);

    notifyOvenLightInvalid(multiProcessingTwin: MultiProcessingTwin, msg: string);

    notifyCompressorOnInvalid(multiProcessingTwin: MultiProcessingTwin, msg: string);

    notifyMachineNameInvalid(multiProcessingTwin: MultiProcessingTwin, msg: string);

    notifyStateInvalid(multiProcessingTwin: MultiProcessingTwin, msg: string);

    notifyTimestampInvalid(multiProcessingTwin: MultiProcessingTwin, msg: string);
}



import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';

