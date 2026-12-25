import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Area chart visualization powered by Google Charts (`corechart` package).
 * @class google.visualization.AreaChart
 * @tutorial google_visualization_AreaChart
 * @memberof google.visualization
 */
export class AreaChart extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['corechart'] })
        AreaChart._isInit = true
    }

    public get icon (): string {
        return 'fas fa-chart-area'
    }

    public get label (): string {
        return 'AreaChart'
    }

    public get subtext (): string {
        return 'AreaChart'
    }

    public get classFullName (): string {
        return 'google.visualization.AreaChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_AreaChart.html'
    }

    /**
     * Renders a Google Charts AreaChart from SPARQL bindings.
     * @memberOf AreaChart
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
                // Stacks multiple series on top of each other when true (e.g., true, "percent", or false).
                isStacked: false,
                // Opacity of the shaded area beneath each series (0.0 to 1.0).
                areaOpacity: 0.35,
                // Stroke width of each series line in pixels.
                lineWidth: 2,
                // Legend placement: "top", "bottom", "right", "in", or "none".
                legend: { position: 'top' },
                // Horizontal axis configuration (e.g., { title: "Year" }).
                hAxis: {},
                // Vertical axis configuration (e.g., { minValue: 0 }).
                vAxis: {},
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!AreaChart._isInit) {
                AreaChart.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
                    const areaChart = new google.visualization.AreaChart(containerNode)
                    areaChart.draw(data.getDataTable(), opt)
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
