import {PATH, VER} from '.';
import type {JsonCallback} from '../../../lib/AbstractApi';

export type StorageListEntry = {
	deviceName: string;
	formattable: string;
	formatting: string;
	freeCapacityMB: number;
	isAvailable: string;
	mounted: string;
	permission: string;
	position: string;
	systemAreaCapacityMB: number;
	uri: string;
	volumeLabel: string;
	wholeCapacityMB: number;
};

export type GetStorageListParams_v1_1 = {
	uri: string;
};

export function getStorageList_v1_1(param: GetStorageListParams_v1_1, callback: JsonCallback<StorageListEntry[]>) {
	return callback({path: PATH, method: 'getStorageList', params: [param], version: VER});
}
