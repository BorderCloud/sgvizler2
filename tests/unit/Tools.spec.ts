import { beforeAll, describe, expect, it, vi } from "vitest";
import { sgvizler } from "../../src/index";

describe("ToolsTestSuite", () => {
    beforeAll(() => {
        // Garde minimal si src/index est évalué hors DOM complet
        const jqStub = Object.assign(
            vi.fn(() => jqStub),
            { fn: {} }
        );
        (globalThis as Record<string, unknown>).jQuery = jqStub;
        (globalThis as Record<string, unknown>).$ = jqStub;
    });

    it("Test function : getObjectByPath", () => {
        expect(
            sgvizler.Tools.getObjectByPath("sgvizler.visualization.Table")
        ).toBeInstanceOf(sgvizler.visualization.Table);
    });

    it("Test function : decodeHtml", () => {
        expect(
            sgvizler.Tools.decodeHtml("select * where &#123;?x&#160;?y&#160;?z . &#125; LIMIT 15")
        ).toBe("select * where {?x ?y ?z . } LIMIT 15");

        // const encoded = sgvizler.Tools.encodeHtml("select * where {?x ?y ?z . } LIMIT 15");
        // expect(encoded).toBe("select * where &#123;?x ?y ?z . &#125; LIMIT 15");
    });
});
