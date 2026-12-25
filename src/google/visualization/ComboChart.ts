import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Combo chart visualization powered by Google Charts (`corechart` package),
 * allowing mixed series types (bars, line, area, candlesticks, steppedArea).
 * @class google.visualization.ComboChart
 * @tutorial google_visualization_ComboChart
 * @memberof google.visualization
 */
export class ComboChart extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['corechart'] })
        ComboChart._isInit = true
    }

    public get icon (): string {
        return 'fa fa-signal'
    }

    public get label (): string {
        return 'ComboChart'
    }

    public get subtext (): string {
        return 'ComboChart'
    }

    public get classFullName (): string {
        return 'google.visualization.ComboChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_ComboChart.html'
    }

    /**
     * Renders a Google Charts ComboChart from SPARQL bindings.
     * @memberOf ComboChart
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
                // Default marker type for series: "bars", "line", "area", "candlesticks", or "steppedArea".
                seriesType: 'bars',
                // Per-series overrides keyed by index (e.g., { 5: { type: "line" } }).
                series: {},
                // Horizontal axis configuration (e.g., { title: "Month" }).
                hAxis: {},
                // Vertical axis configuration (e.g., { title: "Value" }).
                vAxis: {},
                // Legend placement options (e.g., { position: "top" }).
                legend: {},
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!ComboChart._isInit) {
                ComboChart.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
                    const comboChart = new google.visualization.ComboChart(containerNode)
                    comboChart.draw(data.getDataTable(), opt)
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
