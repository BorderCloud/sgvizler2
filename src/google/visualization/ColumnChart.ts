import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Vertical column chart visualization powered by Google Charts (`corechart` / `bar` packages).
 * @class google.visualization.ColumnChart
 * @tutorial google_visualization_ColumnChart
 * @memberof google.visualization
 */
export class ColumnChart extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['corechart', 'bar'] })
        ColumnChart._isInit = true
    }

    public get icon (): string {
        return 'fas fa-chart-bar'
    }

    public get label (): string {
        return 'ColumnChart'
    }

    public get subtext (): string {
        return 'ColumnChart'
    }

    public get classFullName (): string {
        return 'google.visualization.ColumnChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_ColumnChart.html'
    }

    /**
     * Renders a Google Charts ColumnChart from SPARQL bindings.
     * @memberOf ColumnChart
     * @returns {Promise<void>}
     * @param result
     */
    public draw (result: SparqlResultInterface): Promise<void> {
        const currentChart = this

        return new Promise((resolve, reject) => {
            const containerNode = document.getElementById(currentChart.container.id)
            if (!containerNode) {
                return resolve()
            }

            const height = currentChart.height !== ''
                ? Tools.decodeFormatSize(currentChart.height)
                : 500

            const opt = Object.assign({
                // Reverses the order of categories along the horizontal axis when true.
                reverseCategories: false,
                // Stacks multiple series vertically when true (e.g., true, "percent", or false).
                isStacked: false,
                // Horizontal axis configuration (e.g., { title: "Year" }).
                hAxis: {},
                // Vertical axis configuration (e.g., { minValue: 0 }).
                vAxis: {},
                // Legend placement options (e.g., { position: "top" }).
                legend: {},
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!ColumnChart._isInit) {
                ColumnChart.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
                    const columnChart = new google.visualization.ColumnChart(containerNode)
                    columnChart.draw(data.getDataTable(), opt)
                    resolve()
                } catch (error) {
                    Logger.displayFeedback(currentChart.container, MESSAGES.ERROR_CHART, [String(error)])
                    Logger.log(currentChart.container, 'Chart finished with error : ' + currentChart.container.id)
                    reject(error)
                }
            })
        })
    }
}
