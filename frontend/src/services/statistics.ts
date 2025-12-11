import api from ".";
import { AdStatistic } from "../types";

export const StatisticsService = {
    getStatistics: async (): Promise<AdStatistic[]> => {
        const response = await api.get('/api/statistics');
        return response.data;
    },
};
