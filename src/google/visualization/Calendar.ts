import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Calendar heatmap visualization powered by Google Charts (`calendar` package).
 * @class google.visualization.Calendar
 * @tutorial google_visualization_Calendar
 * @memberof google.visualization
 */
export class Calendar extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['calendar'] })
        Calendar._isInit = true
    }

    public get icon (): string {
        return 'fa fa-calendar'
    }

    public get label (): string {
        return 'Calendar'
    }

    public get subtext (): string {
        return 'Calendar'
    }

    public get classFullName (): string {
        return 'google.visualization.Calendar'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_Calendar.html'
    }

    /**
     * Renders a Google Charts Calendar from SPARQL bindings.
     * Expected columns: date/datetime, numeric value, optional tooltip role.
     * @memberOf Calendar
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
                // Calendar cell styling options (e.g., { cellSize: 16, underYearSpace: 10 }).
                calendar: {},
                // Color scale configuration for numeric values (e.g., { minValue: 0, colors: ["#e0f2fe", "#0369a1"] }).
                colorAxis: {},
                // Styling for days without data (e.g., { backgroundColor: "#f8fafc", color: "#94a3b8" }).
                noDataPattern: {},
                // Tooltip rendering options (e.g., { isHtml: false }).
                tooltip: {},
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!Calendar._isInit) {
                Calendar.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
                    const calendar = new google.visualization.Calendar(containerNode)
                    calendar.draw(data.getDataTable(), opt)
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
