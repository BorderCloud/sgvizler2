import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Horizontal bar chart visualization powered by Google Charts (`corechart` / `bar` packages).
 * @class google.visualization.BarChart
 * @tutorial google_visualization_BarChart
 * @memberof google.visualization
 */
export class BarChart extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['corechart', 'bar'] })
        BarChart._isInit = true
    }

    public get icon (): string {
        return 'fa fa-align-left'
    }

    public get label (): string {
        return 'BarChart'
    }

    public get subtext (): string {
        return 'BarChart'
    }

    public get classFullName (): string {
        return 'google.visualization.BarChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_BarChart.html'
    }

    /**
     * Renders a Google Charts BarChart from SPARQL bindings.
     * @memberOf BarChart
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
                // Stacks bars within each group when true (e.g., true, "percent", or false).
                isStacked: false,
                // Plot area layout options (e.g., { left: 140, width: "60%" }).
                chartArea: {},
                // Horizontal axis configuration (e.g., { title: "Total Population", minValue: 0 }).
                hAxis: {},
                // Vertical axis configuration (e.g., { title: "City" }).
                vAxis: {},
                // Legend placement options (e.g., { position: "top" }).
                legend: {},
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!BarChart._isInit) {
                BarChart.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
                    const chart = new google.visualization.BarChart(containerNode)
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
