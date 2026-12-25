import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Organizational chart built with Google Charts supporting HTML nodes,
 * manager/parent hierarchies, tooltips, and standard OrgChart options.
 * @class google.visualization.OrgChart
 * @tutorial google_visualization_OrgChart
 * @memberof google.visualization
 */
export class OrgChart extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['orgchart'] })
        OrgChart._isInit = true
    }

    public get icon (): string {
        return 'fa fa-sitemap'
    }

    public get label (): string {
        return 'OrgChart'
    }

    public get subtext (): string {
        return 'OrgChart'
    }

    public get classFullName (): string {
        return 'google.visualization.OrgChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_OrgChart.html'
    }

    /**
     * Renders an organizational chart from SPARQL results.
     * Expected columns: node id/label, optional parent/manager id, optional tooltip.
     * @memberOf OrgChart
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
                // Allows HTML markup inside node values (e.g., formatted names or badges).
                allowHtml: true,
                // Node box size: "small", "medium", or "large".
                size: 'medium',
                // Custom CSS class applied to every node cell.
                nodeClass: '',
                // Custom CSS class applied to the selected node cell.
                selectedNodeClass: '',
                // Symbol displayed on collapsed parent nodes (defaults to Google Charts' "▾").
                compactSymbol: '▾',
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!OrgChart._isInit) {
                OrgChart.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
                    const orgChart = new google.visualization.OrgChart(containerNode)
                    orgChart.draw(data.getDataTable(), opt)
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
