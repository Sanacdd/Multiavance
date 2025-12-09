import { CreateReducer } from "../../../storeConfig";
import { INIT, Action } from "./_namespace";
import Fetcher from "./_fetchers";

export default CreateReducer(INIT, ({ addCase }) => {

    addCase(Action.cleanStore, (state) => ({
        ...state,
        ...INIT,
    }));
    addCase(Action.cleanEpisode, (state) => ({
        ...state,
        accionPlantilla: INIT.Episode,
    }));
    addCase(Fetcher.getAllEpisodes.fulfilled, (state, action) => ({
        ...state,
        Episodes: action.payload.Episodes,
        info: action.payload.info,
        error: action.payload.error,
    }));
    addCase(Fetcher.getEpisode.fulfilled, (state, action) => ({
        ...state,
        Episode: action.payload.Episode,
        error: action.payload.error,
    }));

});