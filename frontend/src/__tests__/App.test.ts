import { flushPromises, mount } from "@vue/test-utils";
import App from "../App.vue";
import router from "../router";
import DashboardView from "../views/DashboardView.vue";
import EditorView from "../views/EditorView.vue";

vi.mock("../../services/statistics", () => ({
    StatisticsService: {
        getStatistics: vi.fn().mockResolvedValue([]),
    },
}));

describe("App", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("renders the app", () => {
        const wrapper = mount(App, {
            global: {
                plugins: [router],
            },
        });

        expect(wrapper.exists()).toBe(true);
        expect(wrapper.html()).toContain("Ad Tracker");
    });

    it("renders the dashboard view", async () => {
        const wrapper = mount(App, {
            global: {
                plugins: [router],
            },
        });

        await router.isReady();
        
        expect(wrapper.findComponent(DashboardView).exists()).toBe(true);

        wrapper.find("a[href='/app']").trigger("click");
        await router.isReady();

        expect(wrapper.findComponent(DashboardView).exists()).toBe(true);
    });

    it("renders the editor view", async () => {
        const wrapper = mount(App, {
            global: {
                plugins: [router],
            },
        });

        wrapper.find("a[href='/app/editor']").trigger("click");

        await router.isReady();

        await flushPromises();

        expect(wrapper.findComponent(EditorView).exists()).toBe(true);
    });
});
