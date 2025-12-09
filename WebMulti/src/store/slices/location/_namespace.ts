import type { Type as TypeModal } from './../../../Api/namespaces/modalError';
import type { Type as Typelocation } from './../../../Api/namespaces/locationType';
import { CreateActions } from "../../../storeConfig";


export const NAME = "locations";

export declare namespace Type {
    export type Characters = {
        locations: Array<Typelocation.LocationType>;
        location: Typelocation.LocationType | null;
        info: Typelocation.InfoType | null;
    }
}

export declare namespace StoreLocation {
    export type State = {
        location: Typelocation.LocationType | null;
        locations: Array<Typelocation.LocationType>;
        info: Typelocation.InfoType | null;
        error: TypeModal.ModalError;
    };
}

export const Action = CreateActions<{
    cleanlocation: void;
    cleanStore: void;
}>(NAME, ["cleanlocation", "cleanStore"]);


export const INIT: StoreLocation.State = {
    location: null,
    info: null,
    locations: [],
    error: {
        code: 0,
        message: ""
    },
};