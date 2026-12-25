import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Interval line chart visualization powered by Google Charts (`corechart` / `line` packages),
 * rendering confidence intervals or min/max margins around series.
 * @class google.visualization.IntervalChart
 * @tutorial google_visualization_IntervalChart
 * @memberof google.visualization
 */
export class IntervalChart extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['corechart', 'line'] })
        IntervalChart._isInit = true
    }

    public get icon (): string {
        return 'fas fa-chart-line'
    }

    public get label (): string {
        return 'Interval'
    }

    public get subtext (): string {
        return 'Interval'
    }

    public get classFullName (): string {
        return 'google.visualization.IntervalChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_IntervalChart.html'
    }

    /**
     * Renders an interval line chart from SPARQL bindings.
     * Columns from index 2 onward are assigned the Google Charts `interval` role.
     * @memberOf IntervalChart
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
                // Line smoothing mode: "none" or "function".
                curveType: 'none',
                // Main series stroke width in pixels.
                lineWidth: 2,
                // Interval rendering style: "line", "bar", "box", "stick", "point", or "area".
                intervals: { style: 'line' },
                // Legend placement: "top", "bottom", "right", "none".
                legend: { position: 'top' },
                // Horizontal axis configuration.
                hAxis: {},
                // Vertical axis configuration.
                vAxis: {},
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!IntervalChart._isInit) {
                IntervalChart.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
                    const cols = result?.head?.vars ?? []

                    for (let y = 2; y < cols.length; y++) {
                        data.setRole(y, 'interval')
                    }

                    const line = new google.visualization.LineChart(containerNode)
                    line.draw(data.getDataTable(), opt)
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
