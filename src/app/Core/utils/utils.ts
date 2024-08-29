import * as _ from 'lodash';

export default class Utils {
    static clone(object: any | Array<any>): any {
        return _.cloneDeep(object);
    }
}