import { describe, it, expect, vi, beforeEach } from 'vitest';
import { mount } from '@vue/test-utils';
import { flushPromises } from '@vue/test-utils';
import AdDisplayView from '../AdDisplayView.vue';
import { AdService } from '../../services/ad';
import { Ad } from '../../types';

vi.mock('../../services/ad', () => ({
    AdService: {
        getAd: vi.fn(),
        trackImpression: vi.fn(),
        trackClick: vi.fn(),
        downloadAd: vi.fn(),
    }
}));

vi.mock('vue-router', () => ({
    useRoute: () => ({
        params: { id: '1' },
    }),
}));

vi.stubGlobal('URL', {
    createObjectURL: vi.fn(() => 'blob:mock-url'),
    revokeObjectURL: vi.fn()
});

describe('AdDisplayView', () => {
    const mockAd: Ad = {
        id: 1,
        text: 'Test Content',
        image_url: 'http://example.com/test.jpg',
    };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders loading state initially', () => {
        const wrapper = mount(AdDisplayView);
        expect(wrapper.text()).toContain('Loading advertisement...');
    });

    it('renders ad content when loaded', async () => {
        (AdService.getAd as any).mockResolvedValue(mockAd);

        const wrapper = mount(AdDisplayView);

        await wrapper.vm.$nextTick();
        await flushPromises();

        expect(wrapper.find('h2').text()).toBe('Test Content');
        expect(wrapper.find('img').attributes('src')).toBe('http://example.com/test.jpg');
    });

    it('tracks impression on image load', async () => {
        (AdService.getAd as any).mockResolvedValue(mockAd);
        (AdService.trackImpression as any).mockResolvedValue({ data: { success: true } });

        const wrapper = mount(AdDisplayView);
        await wrapper.vm.$nextTick();
        await flushPromises();

        await wrapper.find('img').trigger('load');

        expect(AdService.trackImpression).toHaveBeenCalledWith(1);
    });

    it('handles impression error', async () => {
        (AdService.getAd as any).mockResolvedValue(mockAd);
        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => { });
        (AdService.trackImpression as any).mockRejectedValue(new Error('Test error'));

        const wrapper = mount(AdDisplayView);
        await wrapper.vm.$nextTick();
        await flushPromises();

        await wrapper.find('img').trigger('load');

        expect(consoleSpy).toHaveBeenCalledWith('Error tracking impression:', expect.any(Error));
        consoleSpy.mockRestore();
    });

    it('tracks click on image click', async () => {
        (AdService.getAd as any).mockResolvedValue(mockAd);
        (AdService.trackClick as any).mockResolvedValue({ data: { success: true } });

        const wrapper = mount(AdDisplayView);
        await wrapper.vm.$nextTick();
        await flushPromises();

        await wrapper.find('img').trigger('click');

        expect(AdService.trackClick).toHaveBeenCalledWith(1);
    });

    it('handles fetch error', async () => {
        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => { });
        (AdService.getAd as any).mockRejectedValue(new Error('Test error'));

        const wrapper = mount(AdDisplayView);
        await wrapper.vm.$nextTick();
        await flushPromises();

        expect(consoleSpy).toHaveBeenCalledWith('Error fetching ad:', expect.any(Error));
        expect(wrapper.text()).toContain('Loading advertisement...');
        consoleSpy.mockRestore();
    });

    it('handles tracking error', async () => {
        (AdService.getAd as any).mockResolvedValue(mockAd);
        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => { });
        (AdService.trackClick as any).mockRejectedValue(new Error('Test error'));

        const wrapper = mount(AdDisplayView);
        await wrapper.vm.$nextTick();
        await flushPromises();

        await wrapper.find('img').trigger('click');

        expect(consoleSpy).toHaveBeenCalledWith('Error tracking click:', expect.any(Error));
        consoleSpy.mockRestore();
    });

    it('handles download success', async () => {
        (AdService.getAd as any).mockResolvedValue(mockAd);
        (AdService.downloadAd as any).mockResolvedValue(new Blob());

        const wrapper = mount(AdDisplayView);
        await wrapper.vm.$nextTick();
        await flushPromises();

        await wrapper.find('button').trigger('click');

        expect(AdService.downloadAd).toHaveBeenCalledWith(1);
    });

    it('handles download error', async () => {
        (AdService.getAd as any).mockResolvedValue(mockAd);
        const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => { });
        (AdService.downloadAd as any).mockRejectedValue(new Error('Test error'));

        const wrapper = mount(AdDisplayView);
        await wrapper.vm.$nextTick();
        await flushPromises();

        await wrapper.find('button').trigger('click');

        expect(consoleSpy).toHaveBeenCalledWith('Error downloading files:', expect.any(Error));
    });
}); 