/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface MultiProcessingSnapshotErrorObserver {
    notifyGripperPositionInvalid(multiProcessingSnapshot: MultiProcessingSnapshot, msg: string);

    notifyTurntablePosVacuumInvalid(multiProcessingSnapshot: MultiProcessingSnapshot, msg: string);

    notifyTurntablePosBeltInvalid(multiProcessingSnapshot: MultiProcessingSnapshot, msg: string);

    notifyTurntablePosSawInvalid(multiProcessingSnapshot: MultiProcessingSnapshot, msg: string);

    notifySensOvenInvalid(multiProcessingSnapshot: MultiProcessingSnapshot, msg: string);

    notifyOvenLightInvalid(multiProcessingSnapshot: MultiProcessingSnapshot, msg: string);

    notifyCompressorOnInvalid(multiProcessingSnapshot: MultiProcessingSnapshot, msg: string);

    notifyMachineNameInvalid(multiProcessingSnapshot: MultiProcessingSnapshot, msg: string);

    notifyStateInvalid(multiProcessingSnapshot: MultiProcessingSnapshot, msg: string);

    notifyTimestampInvalid(multiProcessingSnapshot: MultiProcessingSnapshot, msg: string);
}



import { MultiProcessingSnapshot } from 'ftdt/MultiProcessingSnapshot';

