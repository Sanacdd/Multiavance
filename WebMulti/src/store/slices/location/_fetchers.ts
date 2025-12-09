import type { Type as TypeError } from '../../../Api/namespaces/modalError';
import type { TypeUtilities } from "../../../utilities/TypeUtilities";
import type { Type as Typelocation } from '../../../Api/namespaces/locationType';
import { CreateFetchers } from "../../../storeConfig";
import { NAME } from "./_namespace";
import { getData, saveData, updateData } from "../../../utilities/Utilities";
import { isError } from "../../../Api/utilsError";

export default CreateFetchers(NAME, {
    async getAllLocation(params: TypeUtilities) {
        const response = await getData(params);
        console.log(response);
        if (isError<TypeError.ModalError>(response?.error)) {
            return {
                locations: response?.data["results"] as unknown as Array<Typelocation.LocationType>,
                error: response?.error as TypeError.ModalError,
            };
        }
        return {
            locations: response?.data["results"] as unknown as Array<Typelocation.LocationType>,
            info: response?.data["info"] as unknown as Typelocation.InfoType,
            error: response?.error as TypeError.ModalError,
        };
    },
    async getlocation(params: TypeUtilities) {
        const response = await getData(params);
        if (isError<TypeError.ModalError>(response?.error)) {
            return {
                location: response?.data["results"] as unknown as Typelocation.LocationType,
                error: response?.error as TypeError.ModalError,
            };
        }
        return {
            location: response?.data["results"] as unknown as Typelocation.LocationType,
            error: response?.error as TypeError.ModalError,
        };
    },
});