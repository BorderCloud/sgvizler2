import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Timeline visualization powered by Google Charts (`timeline` package),
 * displaying intervals or events along a horizontal time axis.
 * @class google.visualization.Timeline
 * @tutorial google_visualization_Timeline
 * @memberof google.visualization
 */
export class Timeline extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['timeline'] })
        Timeline._isInit = true
    }

    public get icon (): string {
        return 'fa fa-tasks'
    }

    public get label (): string {
        return 'Timeline'
    }

    public get subtext (): string {
        return 'Timeline'
    }

    public get classFullName (): string {
        return 'google.visualization.Timeline'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_Timeline.html'
    }

    /**
     * Renders a Google Charts Timeline from SPARQL bindings.
     * Expected columns: row label, optional bar label, optional tooltip, start, end.
     * @memberOf Timeline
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
                // Timeline-specific layout options (e.g., { rowLabelStyle: { fontSize: 12 } }).
                timeline: {},
                // Draws vertical grid lines between timeline bars when false.
                avoidOverlappingGridLines: true,
                // Palette of colors assigned to timeline bars.
                colors: undefined,
                // Background color behind the timeline canvas.
                backgroundColor: '#ffffff',
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!Timeline._isInit) {
                Timeline.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
                    const timeline = new google.visualization.Timeline(containerNode)
                    timeline.draw(data.getDataTable(), opt)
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
