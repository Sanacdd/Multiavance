import type { Type as TypeModal } from '../../../Api/namespaces/modalError';
import type { Type as TypeEpisode } from '../../../Api/namespaces/EpisodeType';
import { CreateActions } from "../../../storeConfig";


export const NAME = "Episodes";

export declare namespace Type {
    export type Episodes = {
        Episodes: Array<TypeEpisode.EpisodeType>;
        Episode: TypeEpisode.EpisodeType | null;
        info: TypeEpisode.InfoType | null;
    }
}

export declare namespace StoreEpisode {
    export type State = {
        Episode: TypeEpisode.EpisodeType | null;
        Episodes: Array<TypeEpisode.EpisodeType>;
        info: TypeEpisode.InfoType | null;
        error: TypeModal.ModalError;
    };
}

export const Action = CreateActions<{
    cleanEpisode: void;
    cleanStore: void;
}>(NAME, ["cleanEpisode", "cleanStore"]);


export const INIT: StoreEpisode.State = {
    Episode: null,
    info: null,
    Episodes: [],
    error: {
        code: 0,
        message: ""
    },
};