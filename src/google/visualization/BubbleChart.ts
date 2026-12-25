import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Bubble chart visualization powered by Google Charts (`corechart` package).
 * @class google.visualization.BubbleChart
 * @tutorial google_visualization_BubbleChart
 * @memberof google.visualization
 */
export class BubbleChart extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['corechart'] })
        BubbleChart._isInit = true
    }

    public get icon (): string {
        return 'fa fa-circle'
    }

    public get label (): string {
        return 'BubbleChart'
    }

    public get subtext (): string {
        return 'BubbleChart'
    }

    public get classFullName (): string {
        return 'google.visualization.BubbleChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_BubbleChart.html'
    }

    /**
     * Renders a Google Charts BubbleChart from SPARQL bindings.
     * Expected columns: id/label, X, Y, optional series/color, optional size.
     * @memberOf BubbleChart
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
                // Styling for text labels drawn inside each bubble (e.g., { fontSize: 12, color: "#333" }).
                bubble: {},
                // Gradient color axis options when column 3 is numeric.
                colorAxis: {},
                // Radius mapping options when column 4 is numeric.
                sizeAxis: {},
                // Horizontal axis configuration (e.g., { title: "GDP" }).
                hAxis: {},
                // Vertical axis configuration (e.g., { title: "Population" }).
                vAxis: {},
                // Legend placement options (e.g., { position: "right" }).
                legend: {},
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!BubbleChart._isInit) {
                BubbleChart.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
                    const chart = new google.visualization.BubbleChart(containerNode)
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
