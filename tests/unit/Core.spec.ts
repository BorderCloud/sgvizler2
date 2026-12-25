import { beforeAll, describe, expect, it, vi } from "vitest";
import { Core } from "../../src/sgvizler/Core";
import { sgvizler } from "../../src/index";

describe("CoreTestSuite", () => {
    beforeAll(() => {
        // Garde minimal si src/index.ts ou Core est évalué hors DOM complet
        const jqStub = Object.assign(
            vi.fn(() => jqStub),
            { fn: {} }
        );
        (globalThis as Record<string, unknown>).jQuery = jqStub;
        (globalThis as Record<string, unknown>).$ = jqStub;
    });

    it("Core is an object", () => {
        const c = new sgvizler.Core();
        expect(typeof c).toBe("object");
    });
});
