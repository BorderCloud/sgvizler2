import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Trendline visualization powered by Google Charts (`corechart` package),
 * rendering a ScatterChart with linear, polynomial, or exponential regression overlays.
 * @class google.visualization.Trendline
 * @tutorial google_visualization_Trendline
 * @memberof google.visualization
 */
export class Trendline extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['corechart'] })
        Trendline._isInit = true
    }

    public get icon (): string {
        return 'fas fa-chart-line'
    }

    public get label (): string {
        return 'Trendline'
    }

    public get subtext (): string {
        return 'Trendline'
    }

    public get classFullName (): string {
        return 'google.visualization.Trendline'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_Trendline.html'
    }

    /**
     * Renders a Google Charts ScatterChart with trendlines from SPARQL bindings.
     * @memberOf Trendline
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
                // Series trendline definitions keyed by index (e.g., { 0: { type: "linear" } }).
                trendlines: { 0: {} },
                // Horizontal axis configuration (e.g., { title: "Year" }).
                hAxis: {},
                // Vertical axis configuration (e.g., { title: "Population" }).
                vAxis: {},
                // Legend placement options (e.g., { position: "top" }).
                legend: {},
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!Trendline._isInit) {
                Trendline.init()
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
