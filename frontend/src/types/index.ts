export interface Ad {
    text: string;
    image_url: string;
    id: number;
}

export interface AdStatistic {
    id: number;
    title: string;
    displays: number;
    clicks: number;
    ctr: number;
}
