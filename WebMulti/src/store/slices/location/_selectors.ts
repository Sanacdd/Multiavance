import { CreateSelector } from "../../../storeConfig";
import type { StoreState } from "../..";
import type { StoreLocation } from "./_namespace";
import { NAME } from "./_namespace";

export default function Selector(store: StoreState): StoreLocation.State {
    return store[NAME];
}

Selector.getlocation = CreateSelector(Selector, (state) => state.location);
Selector.getAllLocation = CreateSelector(Selector, (state) => state.locations);
Selector.getError = CreateSelector(Selector, (state) => state.error);
Selector.getInfo = CreateSelector(Selector, (state) => state.info);