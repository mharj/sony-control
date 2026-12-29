import {PATH, VER} from '.';
import type {JsonCallback} from '../../../lib/AbstractApi';

/**
 * https://developer.sony.com/develop/audio-control-api/api-references/api-overview-2#_setplaynextcontent_v1_0
 */
export function setPlayNextContent(output: string | undefined, callback: JsonCallback<void>) {
	return callback({path: PATH, method: 'setPlayNextContent', params: [{output: output || ''}], version: VER});
}
