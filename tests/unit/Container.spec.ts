import { beforeAll, describe, expect, it, vi } from "vitest";
import { Container } from "../../src/sgvizler/Container";
import { sgvizler } from "../../src/index";

describe("ContainerTestSuite", () => {
    //TODO

    // beforeAll(() => {
    //     // Garde minimal si src/index.ts ou Container est évalué hors DOM complet
    //     const jqStub = Object.assign(
    //         vi.fn(() => jqStub),
    //         { fn: {} }
    //     );
    //     (globalThis as Record<string, unknown>).jQuery = jqStub;
    //     (globalThis as Record<string, unknown>).$ = jqStub;
    // });

    it.todo("Create object container");
    // it("Create object container", () => {
    //     const c = new sgvizler.Container("test1_1");
    //     expect(c.request.endpoint).toBe("https://query.wikidata.org/sparql");
    //     expect(c.request.query).toBe("SELECT ?o ?p ?v WHERE { ?o ?p ?v } LIMIT 10");
    //     expect(c.chartName).toBe("sgvizler.visualization.Table");
    //     expect(c.chartOptions).toBe("Width:100%");
    //     expect(c.loglevel).toBe(2);
    // });
    //
    it.todo("Check log when there is a error");
    // it("Check log when there is a error", () => {
    //     const clog0 = new sgvizler.Container("test_log_0");
    //     const clog1 = new sgvizler.Container("test_log_1");
    //     const clog2 = new sgvizler.Container("test_log_2");
    //
    //     expect(document.getElementById(clog0.id)?.textContent).toBe("");
    //     expect(document.getElementById(clog1.id)?.textContent).toBe("");
    //     expect(document.getElementById(clog2.id)?.firstChild?.textContent).toBe(
    //         "The chart sgvizler.visualization.IMPOSSIBLE does not exist."
    //     );
    // });
    //

    it.todo("Read styles of container");
    // it.skip("Read styles of container", () => {
    //     // TODO : when JQUERY will be supported, remove the skip
    //     let container = new sgvizler.Container("test2_1");
    //     let chart = container.chart;
    //     expect(chart.width).toBe("150px");
    //     expect(chart.height).toBe("160px");
    //
    //     container = new sgvizler.Container("test2_2");
    //     chart = container.chart;
    //     expect(chart.width).toBe("200%");
    //     expect(chart.height).toBe("160px");
    // });
});
