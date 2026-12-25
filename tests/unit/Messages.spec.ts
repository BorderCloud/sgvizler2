import { beforeAll, describe, expect, it, vi } from "vitest";
import { sgvizler } from "../../src/index";

describe("MessagesTestSuite", () => {
    beforeAll(() => {
        // Garde minimal si src/index est évalué hors DOM complet
        const jqStub = Object.assign(
            vi.fn(() => jqStub),
            { fn: {} }
        );
        (globalThis as Record<string, unknown>).jQuery = jqStub;
        (globalThis as Record<string, unknown>).$ = jqStub;
    });

    it("function get", () => {
        expect(
            sgvizler.Messages.get(sgvizler.MESSAGES.ERROR_CHART_UNKNOWN, ["Test.Chart"])
        ).toBe("The chart Test.Chart does not exist.");
    });
});
