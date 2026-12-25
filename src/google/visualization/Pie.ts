import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Pie and donut chart visualization powered by Google Charts (`corechart` package).
 * @class google.visualization.Pie
 * @tutorial google_visualization_Pie
 * @memberof google.visualization
 */
export class Pie extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['corechart'] })
        Pie._isInit = true
    }

    public get icon (): string {
        return 'fas fa-chart-pie'
    }

    public get label (): string {
        return 'Pie'
    }

    public get subtext (): string {
        return 'Pie'
    }

    public get classFullName (): string {
        return 'google.visualization.Pie'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_Pie.html'
    }

    /**
     * Renders a Google Charts PieChart from SPARQL bindings.
     * Expected columns: slice label, numeric value, optional role columns.
     * @memberOf Pie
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
                // Renders the pie chart in 3D perspective when true.
                is3D: false,
                // Inner cutout radius ratio for donut charts (0.0 to 1.0).
                pieHole: 0,
                // Starting angle in degrees for the first slice.
                pieStartAngle: 0,
                // Minimum slice share required before grouping smaller slices into "Other".
                sliceVisibilityThreshold: undefined,
                // Slice label mode: "percentage", "value", "label", or "none".
                pieSliceText: 'percentage',
                // Legend placement options (e.g., { position: "right" }).
                legend: {},
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!Pie._isInit) {
                Pie.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
                    const pieChart = new google.visualization.PieChart(containerNode)
                    pieChart.draw(data.getDataTable(), opt)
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
