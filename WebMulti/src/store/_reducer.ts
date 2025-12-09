import { CombineReducers } from "../storeConfig";
import { SliceFetching } from "./slices/fetching";
import { SliceError } from "./slices/error";
import { SlicePersist } from "./slices/persist";
// import { SliceOperators } from "./slices/operators";
import { SliceOnline } from "./slices/online";
// import { SliceRouter } from "./slices/router";
import { SliceConfiguration } from "./slices/configuration";
import { Reducer as ReducerCharacters, NAME as NAME_CHARACTERS } from "./slices/characters";
import { Reducer as ReducerLocation, NAME as NAME_LOCATION } from "./slices/location";
import { Reducer as ReducerEpisode, NAME as NAME_EPISODE } from "./slices/Episodes";

export default CombineReducers({
    ...SliceFetching,
    ...SliceError,
    ...SlicePersist,
    // ...SliceOperators,
    ...SliceOnline,
    // ...SliceRouter,
    ...SliceConfiguration,
    [NAME_CHARACTERS]: ReducerCharacters,
     [NAME_LOCATION]: ReducerLocation,
      [NAME_EPISODE]: ReducerEpisode,
     
});