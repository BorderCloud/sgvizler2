import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'

declare let google: any

/**
 * Hierarchical tree map visualization powered by Google Charts (`treemap` package),
 * sizing and coloring nested rectangles relative to parent and sibling nodes.
 * @class google.visualization.TreeMap
 * @tutorial google_visualization_TreeMap
 * @memberof google.visualization
 */
export class TreeMap extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        google.charts.load('current', { packages: ['treemap'] })
        TreeMap._isInit = true
    }

    public get icon (): string {
        return 'fas fa-chart-area'
    }

    public get label (): string {
        return 'TreeMap'
    }

    public get subtext (): string {
        return 'TreeMap'
    }

    public get classFullName (): string {
        return 'google.visualization.TreeMap'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_TreeMap.html'
    }

    /**
     * Renders a Google Charts TreeMap from SPARQL bindings.
     * Expected columns: node id, parent id (or UNDEF for root), size, optional color value.
     * @memberOf TreeMap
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
                // Color assigned to the minimum color-column value.
                minColor: '#f00',
                // Color assigned to the midpoint value between minColorValue and maxColorValue.
                midColor: '#ddd',
                // Color assigned to the maximum color-column value.
                maxColor: '#0d0',
                // Height in pixels of the header bar inside each node.
                headerHeight: 15,
                // Text color used for node headers and labels.
                fontColor: 'black',
                // Displays the color gradient legend bar when true.
                showScale: true,
                // Maximum depth of nested levels rendered at once.
                maxDepth: 1,
                // Maximum depth of drill-down hints displayed below the current view.
                maxPostDepth: 1,
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!TreeMap._isInit) {
                TreeMap.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
                    const treeMap = new google.visualization.TreeMap(containerNode)
                    treeMap.draw(data.getDataTable(), opt)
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
