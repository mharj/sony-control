import {PATH, VER} from '.';
import type {JsonCallback} from '../../../lib/AbstractApi';

export function getVersions(callback: JsonCallback<string[]>) {
	return callback({path: PATH, method: 'getVersions', params: [], version: VER});
}
