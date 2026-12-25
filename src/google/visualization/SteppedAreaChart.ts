import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Stepped area chart visualization powered by Google Charts (`corechart` package),
 * displaying discrete horizontal transitions with shaded fill beneath each series.
 * @class google.visualization.SteppedAreaChart
 * @tutorial google_visualization_SteppedAreaChart
 * @memberof google.visualization
 */
export class SteppedAreaChart extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['corechart'] })
        SteppedAreaChart._isInit = true
    }

    public get icon (): string {
        return 'fas fa-chart-area'
    }

    public get label (): string {
        return 'SteppedAreaChart'
    }

    public get subtext (): string {
        return 'SteppedAreaChart'
    }

    public get classFullName (): string {
        return 'google.visualization.SteppedAreaChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_SteppedAreaChart.html'
    }

    /**
     * Renders a Google Charts SteppedAreaChart from SPARQL bindings.
     * @memberOf SteppedAreaChart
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
                // Stacks series vertically when true (e.g., true, "percent", or false).
                isStacked: false,
                // Fill opacity under each stepped series (0.0 to 1.0).
                areaOpacity: 0.35,
                // Connects step edges across missing or null values when true.
                connectSteps: true,
                // Legend placement options (e.g., { position: "bottom" }).
                legend: { position: 'bottom' },
                // Horizontal axis configuration (e.g., { title: "Category" }).
                hAxis: {},
                // Vertical axis configuration (e.g., { minValue: 0 }).
                vAxis: {},
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!SteppedAreaChart._isInit) {
                SteppedAreaChart.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
                    const steppedAreaChart = new google.visualization.SteppedAreaChart(containerNode)
                    steppedAreaChart.draw(data.getDataTable(), opt)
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
