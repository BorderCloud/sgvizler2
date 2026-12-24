import { browser, $ } from '@wdio/globals';

const TUTORIAL_PAGES = [
    { name: 'lib_datatable', path: '/tutorial-bordercloud_visualization_DataTable.html', waitMs: 5000, checks: 'datatable', itonly: false },
    { name: 'lib_leaflet', path: '/tutorial-leaflet_visualization_Map.html', waitMs: 5000, itonly: false },
    // { name: 'lib_pivotTable', path: '/tutorial-bordercloud_visualization_PivotTable.html', waitMs: 30000, itonly: false },
    { name: 'lib_AnnotationChart', path: '/tutorial-google_visualization_AnnotationChart.html', waitMs: 5000, itonly: false },
    { name: 'lib_AreaChart', path: '/tutorial-google_visualization_AreaChart.html', waitMs: 5000, itonly: false },
    { name: 'lib_BarChart', path: '/tutorial-google_visualization_BarChart.html', waitMs: 5000, itonly: false },
    { name: 'lib_BubbleChart', path: '/tutorial-google_visualization_BubbleChart.html', waitMs: 5000, itonly: false },
    { name: 'lib_Calendar', path: '/tutorial-google_visualization_Calendar.html', waitMs: 20000, itonly: false },
    { name: 'lib_CandlestickChart', path: '/tutorial-google_visualization_CandlestickChart.html', waitMs: 5000, itonly: false },
    { name: 'lib_ColumnChart', path: '/tutorial-google_visualization_ColumnChart.html', waitMs: 5000, itonly: false },
    { name: 'lib_ComboChart', path: '/tutorial-google_visualization_ComboChart.html', waitMs: 5000, itonly: false },
    { name: 'lib_GeoChart', path: '/tutorial-google_visualization_GeoChart.html', waitMs: 5000, itonly: false },
    { name: 'lib_Histogram', path: '/tutorial-google_visualization_Histogram.html', waitMs: 5000, itonly: false },
    { name: 'lib_IntervalChart', path: '/tutorial-google_visualization_IntervalChart.html', waitMs: 5000, itonly: false },
    { name: 'lib_LineChart', path: '/tutorial-google_visualization_LineChart.html', waitMs: 5000, itonly: false },
    { name: 'lib_gMap', path: '/tutorial-google_visualization_Map.html', waitMs: 5000, itonly: false },
    { name: 'lib_Pie', path: '/tutorial-google_visualization_Pie.html', waitMs: 30000, itonly: false },
    { name: 'lib_ScatterChart', path: '/tutorial-google_visualization_ScatterChart.html', waitMs: 5000, itonly: false },
    { name: 'lib_SteppedAreaChart', path: '/tutorial-google_visualization_SteppedAreaChart.html', waitMs: 5000, itonly: false },
    { name: 'lib_gTable', path: '/tutorial-google_visualization_Table.html', waitMs: 5000, itonly: false },
    { name: 'lib_sTable', path: '/tutorial-sgvizler_visualization_Table.html', waitMs: 5000, itonly: false },
    { name: 'lib_Timeline', path: '/tutorial-google_visualization_Timeline.html', waitMs: 5000, itonly: false },
    { name: 'lib_TreeMap', path: '/tutorial-google_visualization_TreeMap.html', waitMs: 5000, itonly: false },
    { name: 'lib_Trendline', path: '/tutorial-google_visualization_Trendline.html', waitMs: 5000, itonly: false },
];

async function assertNoChartError() {
    const hasError = await browser.execute(() => {
        const html = document.documentElement.innerHTML;
        return /chart sent an error/gm.test(html);
    });
    expect(hasError).toBe(false);
}

describe('sgvizler2 Tests', () => {


    for (const page of TUTORIAL_PAGES) {
        const testFn = page.itonly ? it.only : it;

        testFn(page.name, async () => {
            await browser.url(page.path);

            if (page.checks === 'datatable') {
                const th3 = await $("//table[@id='result-datatable']/thead/tr/th[3]");
                await th3.waitForExist({ timeout: 5000 });
                expect(await th3.getText()).toContain('valueOrObject');

                const th1 = await $("//table[@id='result_2-datatable']/thead/tr/th[1]");
                await th1.waitForExist({ timeout: 5000 });
                expect(await th1.getText()).toContain('itemLabel');
            } else {
                await browser.pause(page.waitMs);
            }

            await assertNoChartError();
        });
    }
});
