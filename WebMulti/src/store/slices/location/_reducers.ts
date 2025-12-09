import { CreateReducer } from "../../../storeConfig";
import { INIT, Action } from "./_namespace";
import Fetcher from "./_fetchers";

export default CreateReducer(INIT, ({ addCase }) => {

    addCase(Action.cleanStore, (state) => ({
        ...state,
        ...INIT,
    }));
    addCase(Action.cleanlocation, (state) => ({
        ...state,
        accionPlantilla: INIT.location,
    }));
    addCase(Fetcher.getAllLocation.fulfilled, (state, action) => ({
        ...state,
        locations: action.payload.locations,
        info: action.payload.info,
        error: action.payload.error,
    }));
    addCase(Fetcher.getlocation.fulfilled, (state, action) => ({
        ...state,
        location: action.payload.location,
        error: action.payload.error,
    }));

});