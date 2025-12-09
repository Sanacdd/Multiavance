export declare namespace Type {
    export type EpisodeResponse = {
        info: Type.InfoType;
        result: Array<EpisodeType>;
    }
    export type EpisodeType = {
        id: number;
        name: string;
        type: string;
        dimension: string;
        residents: Array<string>;
        url: string;
        created: string;
    }
    export type InfoType = {
        count: number;
        pages: number;
        next: string;
        prev: string;
    }
}