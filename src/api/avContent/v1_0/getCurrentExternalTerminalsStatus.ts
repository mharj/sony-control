import {PATH, VER} from '.';
import type {JsonCallback} from '../../../lib/AbstractApi';

export interface IExternalTerminalStatus {
	active: string;
	connection: string;
	iconUrl: string;
	label: string;
	meta: string;
	outputs: string[];
	title: string;
	uri: string;
}

/**
 * https://developer.sony.com/develop/audio-control-api/api-references/api-overview-2#_getcurrentexternalterminalsstatus_v1_0
 */
export function getCurrentExternalTerminalsStatus(callback: JsonCallback<IExternalTerminalStatus[]>) {
	return callback({path: PATH, method: 'getCurrentExternalTerminalsStatus', params: [], version: VER});
}
