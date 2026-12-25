import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Scatter plot visualization powered by Google Charts (`corechart` package).
 * @class google.visualization.ScatterChart
 * @tutorial google_visualization_ScatterChart
 * @memberof google.visualization
 */
export class ScatterChart extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['corechart'] })
        ScatterChart._isInit = true
    }

    public get icon (): string {
        return 'fa fa-circle'
    }

    public get label (): string {
        return 'ScatterChart'
    }

    public get subtext (): string {
        return 'ScatterChart'
    }

    public get classFullName (): string {
        return 'google.visualization.ScatterChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_ScatterChart.html'
    }

    /**
     * Renders a Google Charts ScatterChart from SPARQL bindings.
     * @memberOf ScatterChart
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
                // Opacity of data points (0.0 to 1.0).
                dataOpacity: 0.9,
                // Marker radius in pixels for scatter points.
                pointSize: 7,
                // Optional trendline definitions keyed by series index (e.g., { 0: { type: "linear" } }).
                trendlines: undefined,
                // Legend placement options (e.g., { position: "none" }).
                legend: {},
                // Horizontal axis configuration (e.g., { title: "Age", minValue: 0 }).
                hAxis: {},
                // Vertical axis configuration (e.g., { title: "Weight", minValue: 0 }).
                vAxis: {},
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!ScatterChart._isInit) {
                ScatterChart.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
                    const chart = new google.visualization.ScatterChart(containerNode)
                    chart.draw(data.getDataTable(), opt)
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
