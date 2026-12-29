import {PATH, VER} from '.';
import type {JsonCallback} from '../../../lib/AbstractApi';

export interface ISourceList {
	iconUrl: string;
	isBrowsable: boolean;
	isPlayable: boolean;
	meta: string;
	outputs: string[];
	playAction: string;
	protocols: string[];
	source: string;
	title: string;
	upnpOperationInfo?: {
		containerID: string;
		uuid: string;
	};
}
/**
 * https://developer.sony.com/develop/audio-control-api/api-references/api-overview-2#_getsourcelist_v1_2
 */
export function getSourceList(scheme: string, callback: JsonCallback<ISourceList[]>) {
	return callback({path: PATH, method: 'getSourceList', params: [{scheme}], version: VER});
}
