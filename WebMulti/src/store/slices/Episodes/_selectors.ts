import { CreateSelector } from "../../../storeConfig";
import type { StoreState } from "../..";
import type { StoreEpisode } from "./_namespace";
import { NAME } from "./_namespace";

export default function Selector(store: StoreState): StoreEpisode.State {
    return store[NAME];
}

Selector.getEpisode = CreateSelector(Selector, (state) => state.Episode);
Selector.getAllEpisode = CreateSelector(Selector, (state) => state.Episode);
Selector.getError = CreateSelector(Selector, (state) => state.error);
Selector.getInfo = CreateSelector(Selector, (state) => state.info);