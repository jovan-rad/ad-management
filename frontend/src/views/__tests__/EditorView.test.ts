import { describe, it, expect, vi, beforeEach } from "vitest";
import { mount, flushPromises } from "@vue/test-utils";
import EditorView from "../EditorView.vue";
import { AdService } from "../../services/ad";

vi.mock("../../services/ad", () => ({
    AdService: {
        getAd: vi.fn(),
        trackImpression: vi.fn(),
        trackClick: vi.fn(),
        downloadAd: vi.fn(),
        createAd: vi.fn(),
    },
}));

describe("EditorView", () => {
    const mockResponse = { ad: { id: 1 }, html_url: "http://example.com" };

    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("renders the form correctly", () => {
        const wrapper = mount(EditorView);
        expect(wrapper.find("form").exists()).toBe(true);
        expect(wrapper.find("textarea").exists()).toBe(true);
        expect(wrapper.find('input[type="file"]').exists()).toBe(true);
    });

    it("handles form submission correctly", async () => {
        const mockFile = new File(["test"], "test.jpg", {
            type: "image/jpeg",
        });

        (AdService.createAd as any).mockResolvedValue(mockResponse);

        const wrapper = mount(EditorView);
        const form = wrapper.find("form");
        const contentInput = wrapper.find("textarea");
        const fileInput = wrapper.find('input[type="file"]');

        await contentInput.setValue("Test Content");

        Object.defineProperty(fileInput.element, "files", {
            value: [mockFile],
        });
        await fileInput.trigger("change");

        await form.trigger("submit");

        expect(AdService.createAd).toHaveBeenCalledWith(
            "Test Content",
            mockFile,
        );
    });

    it("handles form submission correctly", async () => {
        const mockFile = new File(["test"], "test.jpg", {
            type: "image/jpeg",
        });
        (AdService.createAd as any).mockImplementation(
            () => new Promise(() => mockResponse)
        );

        const wrapper = mount(EditorView);
        const form = wrapper.find("form");
        const contentInput = wrapper.find("textarea");
        const fileInput = wrapper.find('input[type="file"]');

        await contentInput.setValue("Test Content");
        Object.defineProperty(fileInput.element, "files", {
            value: [mockFile],
        });
        await fileInput.trigger("change");

        await form.trigger("submit");

        expect(AdService.createAd).toHaveBeenCalledWith(
            "Test Content",
            mockFile
        );

        expect(wrapper.find('button[type="submit"]').text()).toBe(
            "Creating..."
        );
        expect(
            wrapper.find('button[type="submit"]').attributes("disabled")
        ).toBeDefined();
    });

    it("handles submission errors", async () => {
        const mockFile = new File(["test"], "test.jpg", { type: "image/jpeg" });
        const consoleSpy = vi
            .spyOn(console, "error")
            .mockImplementation(() => {});
        (AdService.createAd as any).mockRejectedValue(new Error("Test error"));

        const wrapper = mount(EditorView);
        const form = wrapper.find("form");
        const contentInput = wrapper.find("textarea");
        const fileInput = wrapper.find('input[type="file"]');

        await contentInput.setValue("Test Content");
        Object.defineProperty(fileInput.element, "files", {
            value: [mockFile],
        });
        await fileInput.trigger("change");

        await form.trigger("submit");

        expect(consoleSpy).toHaveBeenCalledWith(
            "Error creating ad:",
            expect.any(Error)
        );
        consoleSpy.mockRestore();
    });

    it("remove image when clicking remove image button", async () => {
        const wrapper = mount(EditorView);
        const fileInput = wrapper.find('input[type="file"]');
        const mockFile = new File(["test"], "test.jpg", { type: "image/jpeg" });

        Object.defineProperty(fileInput.element, "files", {
            value: [mockFile],
        });
        await fileInput.trigger("change");

        expect((fileInput.element as HTMLInputElement).files).toBeDefined();

        const removeImageButton = wrapper.find('button[type="button"]');
        await removeImageButton.trigger("click");

        await wrapper.vm.$nextTick();
        await flushPromises();

        expect(wrapper.find("div.image-preview").exists()).toBe(false);
    });

    it("handles submitting empty form", async () => {
        const wrapper = mount(EditorView);
        const form = wrapper.find("form");

        await form.trigger("submit");

        expect(AdService.createAd).not.toHaveBeenCalled();
    });
});
