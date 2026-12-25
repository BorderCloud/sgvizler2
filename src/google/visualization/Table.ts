import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Interactive table visualization powered by Google Charts (`table` package).
 * @class google.visualization.Table
 * @tutorial google_visualization_Table
 * @memberof google.visualization
 */
export class Table extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['table'] })
        Table._isInit = true
    }

    public get icon (): string {
        return 'fa fa-table'
    }

    public get label (): string {
        return 'Table'
    }

    public get subtext (): string {
        return 'Table'
    }

    public get classFullName (): string {
        return 'google.visualization.Table'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_Table.html'
    }

    /**
     * Renders a Google Charts Table from SPARQL bindings.
     * @memberOf Table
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
                : '100%'

            const opt = Object.assign({
                // Passes raw SPARQL values into sgvizler2 Data conversion when true.
                raw: true,
                // Displays a leading 1-based row index column when true.
                showRowNumber: false,
                // Enables pagination ("enable", "event", or "disable").
                page: 'disable',
                // Number of rows displayed per page when pagination is enabled.
                pageSize: 10,
                // Initial column index to sort on (or undefined for unsorted).
                sortColumn: undefined,
                // Sorts ascending when true, descending when false.
                sortAscending: true,
                // Allows HTML markup inside cell values when true.
                allowHtml: false,
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to "100%").
                height
            }, currentChart.options)

            if (!Table._isInit) {
                Table.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result, opt.raw)
                    const table = new google.visualization.Table(containerNode)
                    table.draw(data.getDataTable(), opt)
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
