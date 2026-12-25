import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { Data } from '../Data'
import { API } from '../API'

declare let google: any

/**
 * Geographic chart visualization powered by Google Charts (`geochart` package),
 * supporting regions, markers, and text display modes.
 * @class google.visualization.GeoChart
 * @tutorial google_visualization_GeoChart
 * @memberof google.visualization
 */
export class GeoChart extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        // Loads the GeoChart package using the API key configured in sgvizler2.
        google.charts.load('current', { packages: ['geochart'], mapsApiKey: API.key })
        GeoChart._isInit = true
    }

    public get icon (): string {
        return 'fa fa-globe'
    }

    public get label (): string {
        return 'GeoChart'
    }

    public get subtext (): string {
        return 'GeoChart'
    }

    public get classFullName (): string {
        return 'google.visualization.GeoChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_GeoChart.html'
    }

    /**
     * Renders a Google Charts GeoChart from SPARQL bindings.
     * @memberOf GeoChart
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
                // Display mode: "regions", "markers", or "text".
                displayMode: 'regions',
                // Map region code (e.g., "world", "150" for Europe, "FR").
                region: 'world',
                // Color gradient settings when a numeric color column is present.
                colorAxis: {},
                // Background color outside rendered regions.
                backgroundColor: '#ffffff',
                // Color used for regions without data.
                datalessRegionColor: '#e2e8f0',
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            if (!GeoChart._isInit) {
                GeoChart.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const data = new Data(result)
                    const geochart = new google.visualization.GeoChart(containerNode)
                    geochart.draw(data.getDataTable(), opt)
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
