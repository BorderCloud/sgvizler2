import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Line chart visualization powered by Google Charts (`corechart` / `line` packages).
 * @class google.visualization.LineChart
 * @tutorial google_visualization_LineChart
 * @memberof google.visualization
 */
export class LineChart extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['corechart', 'line'] })
        LineChart._isInit = true
    }

    public get icon (): string {
        return 'fas fa-chart-line'
    }

    public get label (): string {
        return 'Line'
    }

    public get subtext (): string {
        return 'Line'
    }

    public get classFullName (): string {
        return 'google.visualization.LineChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_LineChart.html'
    }

    /**
     * Renders a Google Charts LineChart from SPARQL bindings.
     * @memberOf LineChart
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
                // Line smoothing mode: "none" (straight segments) or "function" (curved).
                curveType: 'none',
                // Stroke width of each series line in pixels.
                lineWidth: 2,
                // Marker diameter on data points (0 hides markers).
                pointSize: 0,
                // Legend placement options (e.g., { position: "top" }).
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

            if (!LineChart._isInit) {
                LineChart.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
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
