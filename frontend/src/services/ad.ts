import api from ".";
import type { Ad } from "../types";
export const AdService = {
    getAd: async (id: number): Promise<Ad> => {
        const response = await api.get(`/api/ads/${id}`);
        return response.data;
    },
    trackImpression: async (id: number) => {
        const response = await api.post(`/api/ads/${id}/track/impression`);
        return response.data;
    },
    trackClick: async (id: number) => {
        const response = await api.post(`/api/ads/${id}/track/click`);
        return response.data;
    },
    downloadAd: async (id: number) => {
        const response = await api.get(`/api/ads/${id}/download`, {
            responseType: "blob",
        });
        return response.data;
    },
    createAd: async (
        text: string,
        image: File,
    ): Promise<{ ad: Ad }> => {
        const response = await api.post(
            "/api/ads",
            { text, image },
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }
        );
        return response.data;
    },
};
