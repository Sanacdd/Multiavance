export declare namespace Type {
    export type locationResponse = {
        info: Type.InfoType;
        result: Array<locationType>;
    }
    export type locationType = {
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