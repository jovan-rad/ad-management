import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { flushPromises } from '@vue/test-utils';
import DashboardView from '../DashboardView.vue';
import { StatisticsService} from '../../services/statistics';
import { AdStatistic } from '../../types';

vi.mock('../../services/statistics', () => ({
    StatisticsService: {
        getStatistics: vi.fn().mockResolvedValue([]),
    },
}));

describe('DashboardView', () => {
    const mockStatistics: AdStatistic[] = [
        {
            id: 1,
            title: 'Test Statistic',
            displays: 100,
            clicks: 1,
            ctr: 1,
        },
        {
            id: 2,
            title: 'Test Statistic 2',
            displays: 200,
            clicks: 100,
            ctr: 50,
        },
        {
            id: 3,
            title: 'Test Statistic 3',
            displays: 300,
            clicks: 150,
            ctr: 50,
        },
        {
            id: 4,
            title: 'Test Statistic 4',
            displays: 400,
            clicks: 10,
            ctr: 2.5,
        },
    ];

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders the component', () => {
        const wrapper = mount(DashboardView);
        expect(wrapper.exists()).toBe(true);
    });

    it('displays statistics correctly', async () => {
        (StatisticsService.getStatistics as any).mockResolvedValue(mockStatistics);

        const wrapper = mount(DashboardView);
        await flushPromises();
        
        expect(wrapper.findAll('tr').length).toBe(mockStatistics.length + 1);
    });

    it('fetches statistics error', async () => {
        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => { });
        (StatisticsService.getStatistics as any).mockRejectedValue(new Error('Test error'));

        mount(DashboardView);
        await flushPromises();

        expect(consoleSpy).toHaveBeenCalledWith('Error fetching statistics:', expect.any(Error));
        consoleSpy.mockRestore();
    });
});
