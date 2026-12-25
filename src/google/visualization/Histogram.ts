import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Histogram chart visualization powered by Google Charts (`corechart` package),
 * grouping numeric values into equal-width bins.
 * @class google.visualization.Histogram
 * @tutorial google_visualization_Histogram
 * @memberof google.visualization
 */
export class Histogram extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['corechart'] })
        Histogram._isInit = true
    }

    public get icon (): string {
        return 'fas fa-chart-area'
    }

    public get label (): string {
        return 'Histogram'
    }

    public get subtext (): string {
        return 'Histogram'
    }

    public get classFullName (): string {
        return 'google.visualization.Histogram'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_Histogram.html'
    }

    /**
     * Renders a Google Charts Histogram from SPARQL bindings.
     * @memberOf Histogram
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
                // Binning and bucket styling (e.g., { bucketSize: 5, hideBucketItems: false }).
                histogram: {},
                // Series bar colors (e.g., ["#2563eb"]).
                colors: undefined,
                // Legend placement options (e.g., { position: "top" }).
                legend: {},
                // Horizontal axis (bin range) configuration.
                hAxis: {},
                // Vertical axis (frequency count) configuration.
                vAxis: {},
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!Histogram._isInit) {
                Histogram.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
                    const histogram = new google.visualization.Histogram(containerNode)
                    histogram.draw(data.getDataTable(), opt)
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
