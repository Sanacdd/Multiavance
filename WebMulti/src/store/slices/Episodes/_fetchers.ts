import type { Type as TypeError } from '../../../Api/namespaces/modalError';
import type { TypeUtilities } from "../../../utilities/TypeUtilities";
import type { Type as TypeEpisode } from '../../../Api/namespaces/EpisodeType';
import { CreateFetchers } from "../../../storeConfig";
import { NAME } from "./_namespace";
import { getData, saveData, updateData } from "../../../utilities/Utilities";
import { isError } from "../../../Api/utilsError";

export default CreateFetchers(NAME, {
    async getAllEpisodes(params: TypeUtilities) {
        const response = await getData(params);
        console.log(response);
        if (isError<TypeError.ModalError>(response?.error)) {
            return {
                Episodes: response?.data["results"] as unknown as Array<TypeEpisode.EpisodeType>,
                error: response?.error as TypeError.ModalError,
            };
        }
        return {
            Episodes: response?.data["results"] as unknown as Array<TypeEpisode.EpisodeType>,
            info: response?.data["info"] as unknown as TypeEpisode.InfoType,
            error: response?.error as TypeError.ModalError,
        };
    },
    async getEpisode(params: TypeUtilities) {
        const response = await getData(params);
        if (isError<TypeError.ModalError>(response?.error)) {
            return {
                Episode: response?.data["results"] as unknown as TypeEpisode.EpisodeType,
                error: response?.error as TypeError.ModalError,
            };
        }
        return {
            Episode: response?.data["results"] as unknown as TypeEpisode.EpisodeType,
            error: response?.error as TypeError.ModalError,
        };
    },
});