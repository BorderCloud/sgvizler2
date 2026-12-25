import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Interactive time-series annotation chart powered by Google Charts.
 * @class google.visualization.AnnotationChart
 * @tutorial google_visualization_AnnotationChart
 * @memberof google.visualization
 */
export class AnnotationChart extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['annotationchart'] })
        AnnotationChart._isInit = true
    }

    public get icon (): string {
        return 'fas fa-chart-line'
    }

    public get label (): string {
        return 'AnnotationChart'
    }

    public get subtext (): string {
        return 'AnnotationChart'
    }

    public get classFullName (): string {
        return 'google.visualization.AnnotationChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_AnnotationChart.html'
    }

    /**
     * Renders an AnnotationChart from SPARQL bindings.
     * Expected columns: date/datetime, numeric series value(s), optional annotation title/text.
     * @memberOf AnnotationChart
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
                // Shows annotation markers and text on the chart when string columns are provided.
                displayAnnotations: true,
                // Allows HTML tags inside annotation text cells.
                allowHtml: false,
                // Displays the bottom range selector and zoom timeline.
                displayRangeSelector: true,
                // Displays the legend of series names.
                displayLegendValues: true,
                // Date format used for the hover readout (e.g., "MMM dd, yyyy").
                dateFormat: 'MMM dd, yyyy',
                // Y-axis scale mode: "fixed" or "maximized".
                scaleType: 'fixed',
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!AnnotationChart._isInit) {
                AnnotationChart.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
                    const chart = new google.visualization.AnnotationChart(containerNode)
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
