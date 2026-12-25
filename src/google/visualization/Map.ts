import {
    Chart, Logger, MESSAGES,
    SparqlResultInterface
} from '../../sgvizler'

import { Tools } from '../Tools'
import { API } from '../API'

declare let google: any

/**
 * Google Charts map visualization (deprecated in favor of leaflet.visualization.Map).
 * @class google.visualization.Map
 * @tutorial google_visualization_Map
 * @memberof google.visualization
 */
export class Map extends Chart {
    private static _isInit: boolean = false

    public constructor () {
        super()
        this.addScript('https://www.gstatic.com/charts/loader.js')
    }

    private static init () {
        // Google Maps package requires an API key configured in sgvizler2 (not a user's Google account).
        google.charts.load('current', { packages: ['map'], mapsApiKey: API.key })
        Map._isInit = true
    }

    public get icon (): string {
        return 'fa fa-map'
    }

    public get label (): string {
        return 'Map'
    }

    public get subtext (): string {
        return 'Map'
    }

    public get classFullName (): string {
        return 'google.visualization.Map'
    }

    public get tutorialFilename (): string {
        return 'tutorial-google_visualization_Map.html'
    }

    /**
     * Renders a Google Maps visualization from SPARQL coordinates.
     * Expected columns: latitude, longitude, optional title, description, link, image.
     * @memberOf Map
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

            let opt: any = Object.assign({
                // Shows a plain tooltip on marker hover.
                showTooltip: false,
                // Opens an HTML info window when clicking a marker.
                showInfoWindow: true,
                // Allows zooming with the mouse wheel.
                enableScrollWheel: true,
                // Container width decoded from sgvizler2 sizing rules.
                width: Tools.decodeFormatSize(currentChart.width),
                // Container height decoded from sgvizler2 sizing rules (defaults to 500).
                height
            }, currentChart.options)

            // Fallback marker icons when opening HTML files from file:// protocol.
            if (typeof location !== 'undefined' && location.origin.startsWith('file:')) {
                opt = Object.assign({
                    icons: {
                        default: {
                            normal: 'https://maps.google.com/mapfiles/ms/micons/red-dot.png',
                            selected: 'https://maps.google.com/mapfiles/ms/micons/blue-dot.png'
                        }
                    }
                }, opt)
            }

            if (!Map._isInit) {
                Map.init()
            }

            google.charts.setOnLoadCallback(() => {
                try {
                    const cols = result?.head?.vars ?? []
                    const rows = result?.results?.bindings ?? []

                    if (cols.length < 2) {
                        return reject(new Error(
                            'Parameters: latitude(xsd:decimal) longitude(xsd:decimal) [title] [description] [link] [image]'
                        ))
                    }

                    const data = new google.visualization.DataTable()
                    data.addColumn('number', 'Latitude')
                    data.addColumn('number', 'Longitude')
                    if (cols.length > 2) {
                        data.addColumn('string', 'Description')
                    }

                    const validRows: Array<[number, number, string?]> = []

                    for (const row of rows) {
                        const lat = Number.parseFloat(row[cols[0]]?.value ?? '')
                        const lon = Number.parseFloat(row[cols[1]]?.value ?? '')

                        if (Number.isNaN(lat) || Number.isNaN(lon)) {
                            Logger.logSimple(`Map: skipped invalid coordinates (${row[cols[0]]?.value}, ${row[cols[1]]?.value})`)
                            continue
                        }

                        if (cols.length === 2) {
                            validRows.push([lat, lon])
                            continue
                        }

                        const title = row[cols[2]]?.value ?? ''
                        const text = row[cols[3]]?.value ?? ''
                        const linkUrl = row[cols[4]]?.value ?? ''
                        const imgUrl = row[cols[5]]?.value ?? ''

                        const titleHtml = linkUrl
                            ? `<a href="${linkUrl}" target="_blank" rel="noopener noreferrer" style="font-size:large;font-weight:600;">${title || linkUrl}</a>`
                            : `<strong>${title}</strong>`

                        const imgHtml = imgUrl
                            ? `<img src="${imgUrl}" alt="${title}" style="float:right;margin:0 0 6px 8px;width:150px;border-radius:4px;"/>`
                            : ''

                        const textHtml = text
                            ? `<p style="margin:6px 0 0 0;">${text}</p>`
                            : ''

                        const description = `<div style="display:flow-root;min-width:180px;max-width:350px;">${titleHtml}${imgHtml}${textHtml}</div>`
                        validRows.push([lat, lon, description])
                    }

                    if (validRows.length === 0) {
                        containerNode.innerHTML = '<div class="text-muted p-3">No geographic results to display.</div>'
                        return resolve()
                    }

                    data.addRows(validRows)

                    const map = new google.visualization.Map(containerNode)
                    map.draw(data, opt)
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
