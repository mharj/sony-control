import {PATH, VER} from '.';
import type {JsonCallback} from '../../../lib/AbstractApi';

export type IMethodType = readonly [method: string, inputTypes: string[], outputTypes: string[], version: string];

export function getGuideMethodTypes(apiVersion = '', callback: JsonCallback<IMethodType[]>) {
	return callback({path: PATH, method: 'getMethodTypes', params: [apiVersion], version: VER});
}
