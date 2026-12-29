import {PATH, VER} from '.';
import type {JsonCallback} from '../../../lib/AbstractApi';

export type JsonString = string & {__jsonString: true};

export type JsonStringArray = `${JsonString}*` & {__jsonStringArray: true};

export type Arguments = JsonString;

export type Output = JsonString | JsonStringArray;

export type MethodType = [methodName: string, arguments: [Arguments] | [], output: [Output] | [], version: string];

export function getSystemMethodTypes(callback: JsonCallback<MethodType[]>) {
	return callback({path: PATH, method: 'getMethodTypes', params: [''], version: VER});
}
