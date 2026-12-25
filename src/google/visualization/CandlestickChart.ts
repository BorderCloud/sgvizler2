import {
    Chart,
    Logger,
    MESSAGES,
    Messages,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Candlestick chart visualization powered by Google Charts (`corechart` package).
 * @class google.visualization.CandlestickChart
 * @tutorial google_visualization_CandlestickChart
 * @memberof google.visualization
 */
export class CandlestickChart extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['corechart'] })
        CandlestickChart._isInit = true
    }

    public get icon (): string {
        return 'fas fa-chart-line'
    }

    public get label (): string {
        return 'CandlestickChart'
    }

    public get subtext (): string {
        return 'CandlestickChart'
    }

    public get classFullName (): string {
        return 'google.visualization.CandlestickChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_CandlestickChart.html'
    }

    /**
     * Renders a Google Charts CandlestickChart from SPARQL bindings.
     * Expected columns: x-axis label/value, low, open, close, high, optional role/tooltip.
     * @memberOf CandlestickChart
     * @returns {Promise<void>}
     * @param result
     */
    public draw (result: SparqlResultInterface): Promise<void> {
        const currentChart = this

        return new Promise((resolve, reject) => {
            if (!result?.results?.bindings || result.results.bindings.length === 0) {
                return reject(Messages.get(MESSAGES.ERROR_DATA_NOROW))
            }

            const containerNode = document.getElementById(currentChart.container.id)
            if (!containerNode) {
                return resolve()
            }

            const height = currentChart.height !== ''
                ? Tools.decodeFormatSize(currentChart.height)
                : 500

            const opt = Object.assign({
                // Styling for falling (hollow) and rising (filled) candlesticks.
                candlestick: {
                    fallingColor: { strokeWidth: 1, fill: '#ffffff', stroke: '#dc2626' },
                    risingColor: { strokeWidth: 1, fill: '#16a34a', stroke: '#15803d' }
                },
                // Bar group width options (e.g., { groupWidth: "70%" }).
                bar: {},
                // Legend placement options (e.g., { position: "none" }).
                legend: { position: 'none' },
                // Horizontal axis configuration.
                hAxis: {},
                // Vertical axis configuration.
                vAxis: {},
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!CandlestickChart._isInit) {
                CandlestickChart.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
                    const candlestickChart = new google.visualization.CandlestickChart(containerNode)
                    candlestickChart.draw(data.getDataTable(), opt)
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
