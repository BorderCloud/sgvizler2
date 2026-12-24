import {
    Chart,
    SparqlResultInterface,
    Core,
    WktLiteral,
    PointWktLiteral,
    PolygonWktLiteral,
    MultiPolygonWktLiteral,
    LinestringWktLiteral,
    EnvelopeWktLiteral,
    ErrorWktLiteral
} from '../../sgvizler'

declare let $: any
declare let L: any

/**
 * Interactive map visualization powered by Leaflet and MarkerCluster,
 * supporting latitude/longitude pairs, GeoSPARQL WKT literals, and GeoJSON/Commons URIs.
 * @class leaflet.visualization.Map
 * @tutorial leaflet_visualization_Map
 * @memberof leaflet.visualization
 */
export class Map extends Chart {
    private _resizeObserver: ResizeObserver | null = null
    private _leafletMap: any = null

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
        return 'leaflet.visualization.Map'
    }

    public get tutorialFilename (): string {
        return 'tutorial-leaflet_visualization_Map.html'
    }

    public constructor () {
        super()
        this.addCss(Core.path + 'lib/leaflet/dist/leaflet.css')
        this.addCss(Core.path + 'lib/leaflet.markercluster/dist/MarkerCluster.Default.css')

        const dep = this.addScript(Core.path + 'lib/leaflet/dist/leaflet.js')
        this.addScript(Core.path + 'lib/leaflet.markercluster/dist/leaflet.markercluster.js', dep)
    }

    /**
     * Renders a Leaflet map from SPARQL bindings.
     * @memberOf Map
     * @returns {Promise<void>}
     * @param result
     */
    public async draw (result: SparqlResultInterface): Promise<void> {
        const currentChart = this
        const cols = result?.head?.vars ?? []
        const rows = result?.results?.bindings ?? []
        const noCols = cols.length
        const noRows = rows.length

        const geoJsonCache: Record<number, any> = {}

        for (let i = 0; i < rows.length; i++) {
            const cell = rows[i]?.[cols[0]]
            if (cell && cell.type === 'uri') {
                const mapUri: string = cell.value
                try {
                    if (mapUri.indexOf('commons.wikimedia.org/data/main/') === -1) {
                        const raw = await Map.makeRequest('GET', mapUri)
                        geoJsonCache[i] = JSON.parse(raw)
                    } else {
                        const title = mapUri.substring(mapUri.lastIndexOf('/Data:') + 6)
                        const urlRequest =
                            'https://commons.wikimedia.org/w/api.php?format=json&formatversion=2&action=jsondata&title=' +
                            encodeURIComponent(title) +
                            '&origin=*'
                        const raw = await Map.makeRequest('GET', urlRequest)
                        const payload = JSON.parse(raw)
                        if (payload?.jsondata?.data) {
                            geoJsonCache[i] = payload.jsondata.data
                        }
                    }
                } catch (error) {
                    console.error(error)
                }
            }
        }

        return new Promise((resolve, reject) => {
            let messageError = ''
            const messageErrorParameters =
                'Incorrect parameters. Expected columns: ' +
                '[ wktLiteral (geosparql:wktLiteral) | latitude longitude ] ' +
                'title (optional) description (optional) link (optional) image (optional).'

            const idChart = `${currentChart.container.id}-leaflet`
            const element = document.getElementById(currentChart.container.id)

            if (!element) {
                return resolve()
            }

            if (currentChart._resizeObserver) {
                currentChart._resizeObserver.disconnect()
                currentChart._resizeObserver = null
            }

            if (currentChart._leafletMap) {
                currentChart._leafletMap.remove()
                currentChart._leafletMap = null
            }

            const height = currentChart.height !== '' ? currentChart.height : '500px'

            const opt = Object.assign({
                // Container width and height forwarded to the inner Leaflet wrapper.
                width: currentChart.width,
                height,
                // Default OpenStreetMap raster tile template (no API token required).
                tileLayerTemplate: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
                // Default attribution HTML when tileLayerAttribution is omitted.
                tileLayerAttributionHTML:
                    '© <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap contributors</a>',
                // Custom attribution text (overrides tileLayerAttributionHTML when set).
                tileLayerAttribution: null,
                // Optional link wrapping tileLayerAttribution.
                tileLayerAttributionLink: null,
                // Maximum zoom supported by the tile provider.
                tileLayerMaxZoom: 19,
                // Tile dimension in pixels (standard Leaflet raster default).
                tileLayerTileSize: 256,
                // Zoom offset applied to tile requests.
                tileLayerZoomOffset: 0,
                // Flips Y-axis numbering for TMS tile services when true.
                tileLayerTms: false,
                // Fallback zoom level when fitting bounds is not possible.
                tileLayerZoom: 13
            }, currentChart.options)

            element.innerHTML = `<div id="${idChart}" style="width: ${opt.width}; height: ${opt.height};"></div>`

            let tileAttributionFinal: string
            if (opt.tileLayerAttribution != null) {
                tileAttributionFinal = opt.tileLayerAttributionLink != null
                    ? `<a href="${opt.tileLayerAttributionLink}" target="_blank">${opt.tileLayerAttribution}</a>`
                    : opt.tileLayerAttribution
            } else {
                tileAttributionFinal = opt.tileLayerAttributionHTML
            }

            const tileLayer = new L.tileLayer(opt.tileLayerTemplate, {
                attribution: tileAttributionFinal,
                tileSize: opt.tileLayerTileSize,
                zoomOffset: opt.tileLayerZoomOffset,
                maxZoom: opt.tileLayerMaxZoom,
                tms: opt.tileLayerTms
            })

            const map = L.map(idChart, { layers: [tileLayer] })
            currentChart._leafletMap = map

            const markers = L.markerClusterGroup({
                chunkedLoading: true,
                spiderfyOnMaxZoom: true,
                showCoverageOnHover: true,
                zoomToBoundsOnClick: true
            })

            const groupArray: Array<any> = []

            if (noCols < 1) {
                messageError = messageErrorParameters
            } else {
                for (let r = 0; r < rows.length; r++) {
                    const row = rows[r]
                    const firstCell = row?.[cols[0]]
                    if (!firstCell) {
                        continue
                    }

                    if (Object.prototype.hasOwnProperty.call(geoJsonCache, r)) {
                        const geoJSON = L.geoJSON(geoJsonCache[r])
                        geoJSON.addTo(map)
                        groupArray.push(geoJSON)
                        continue
                    }

                    const wktLiteralType = firstCell.datatype
                    if (
                        wktLiteralType === 'http://www.opengis.net/ont/geosparql#wktLiteral' ||
                        wktLiteralType === 'http://www.openlinksw.com/schemas/virtrdf#Geometry'
                    ) {
                        try {
                            const wktLiteral = WktLiteral.create(firstCell.value)
                            if (wktLiteral instanceof PointWktLiteral) {
                                const pt = <PointWktLiteral>wktLiteral
                                let marker = L.marker([pt.lat, pt.long])
                                marker = Map.readOtherParametersWithPoint(row, cols.slice(1), marker)
                                markers.addLayer(marker)
                                groupArray.push(marker)
                            } else if (wktLiteral instanceof LinestringWktLiteral) {
                                const line = <LinestringWktLiteral>wktLiteral
                                const latlngs = line.points.map((p) => [p.lat, p.long])
                                let polyline = L.polyline(latlngs, { color: 'red' })
                                polyline = Map.readOtherParametersWithPoint(row, cols.slice(1), polyline)
                                polyline.addTo(map)
                                groupArray.push(polyline)
                            } else if (wktLiteral instanceof EnvelopeWktLiteral) {
                                const env = <EnvelopeWktLiteral>wktLiteral
                                const bounds = [[env.minLat, env.minLong], [env.maxLat, env.maxLong]]
                                let rectangle = L.rectangle(bounds, { color: '#ff7800', weight: 1 })
                                rectangle = Map.readOtherParametersWithPoint(row, cols.slice(1), rectangle)
                                rectangle.addTo(map)
                                groupArray.push(rectangle)
                            } else if (wktLiteral instanceof PolygonWktLiteral) {
                                const poly = <PolygonWktLiteral>wktLiteral
                                const latlngs = poly.points.map((p) => [p.lat, p.long])
                                let polygon = L.polygon(latlngs, { color: 'green', weight: 1 })
                                polygon = Map.readOtherParametersWithPoint(row, cols.slice(1), polygon)
                                polygon.addTo(map)
                                groupArray.push(polygon)
                            } else if (wktLiteral instanceof MultiPolygonWktLiteral) {
                                const multi = <MultiPolygonWktLiteral>wktLiteral
                                for (const poly of multi.polygons) {
                                    const latlngs = poly.points.map((p) => [p.lat, p.long])
                                    let polygon = L.polygon(latlngs, { color: 'green', weight: 1 })
                                    polygon = Map.readOtherParametersWithPoint(row, cols.slice(1), polygon)
                                    polygon.addTo(map)
                                    groupArray.push(polygon)
                                }
                            }
                        } catch (e) {
                            if (e instanceof ErrorWktLiteral) {
                                messageError = e.message
                            } else {
                                return reject(e)
                            }
                        }
                    } else if (noCols >= 2 && row?.[cols[1]]) {
                        const lat = parseFloat(firstCell.value)
                        const long = parseFloat(row[cols[1]].value)
                        if (!isNaN(lat) && !isNaN(long)) {
                            let marker = L.marker([lat, long])
                            marker = Map.readOtherParametersWithPoint(row, cols.slice(2), marker)
                            markers.addLayer(marker)
                            groupArray.push(marker)
                        } else {
                            messageError = messageErrorParameters
                        }
                    } else {
                        messageError = messageErrorParameters
                    }
                }
            }

            if (messageError !== '') {
                return reject(new Error(messageError))
            }

            if (noRows > 0 && groupArray.length > 0) {
                map.addLayer(markers)
                const group = L.featureGroup(groupArray)
                map.fitBounds(group.getBounds())
            } else {
                map.fitWorld({ reset: true }).zoomIn()
            }

            if (typeof ResizeObserver !== 'undefined') {
                currentChart._resizeObserver = new ResizeObserver(() => {
                    map.invalidateSize()
                })
                currentChart._resizeObserver.observe(element)
            }

            return resolve()
        })
    }

    private static readOtherParametersWithPoint (row: any, cols: string[], marker: any) {
        const title = row?.[cols[0]]?.value
        const text = row?.[cols[1]]?.value
        const link = row?.[cols[2]]?.value
        const img = row?.[cols[3]]?.value

        if (title === undefined && text === undefined && link === undefined && img === undefined) {
            return marker
        }

        if (img !== undefined) {
            if (title !== undefined && text !== undefined && link !== undefined) {
                marker.bindPopup(
                    '<div style="display: flow-root;min-height:150px;">' +
                    "<a style='font-size: large;font-style: normal;' href='" + link + "' target='_blank'>" + title + '</a>' +
                    '<div style="display: table-cell;vertical-align: top">' +
                    "<p style='margin: 0px'>" + text + '</p>' +
                    '</div>' +
                    '<div style="display: table-cell;">' +
                    "<a href='" + link + "' target='_blank'><img src='" + img + "' style='margin-left:5px;margin-bottom:5px;width:150px;float:right;'/></a>" +
                    '</div>' +
                    '</div>'
                )
            } else if (title !== undefined && text !== undefined) {
                marker.bindPopup(
                    '<div style="display: flow-root;min-height:150px;">' +
                    "<span style='font-size: large;font-style: normal;'>" + title + '</span>' +
                    '<div style="display: table-cell;vertical-align: top">' +
                    "<p style='margin: 0px'>" + text + '</p>' +
                    '</div>' +
                    '<div style="display: table-cell;">' +
                    "<a href='" + img + "' target='_blank'><img src='" + img + "' style='margin-left:5px;margin-bottom:5px;width:150px;float:right;'/></a>" +
                    '</div>' +
                    '</div>'
                )
            } else if (title !== undefined && link !== undefined) {
                marker.bindPopup(
                    '<div style="display: flow-root;min-height:150px;">' +
                    "<a style='font-size: large;font-style: normal;' href='" + link + "' target='_blank'>" + title + '</a>' +
                    '<div style="display: table-cell;">' +
                    "<a href='" + link + "' target='_blank'><img src='" + img + "' style='margin-left:5px;margin-bottom:5px;width:150px;float:right;'/></a>" +
                    '</div>' +
                    '</div>'
                )
            } else if (title !== undefined) {
                marker.bindPopup(
                    '<div style="display: flow-root;min-height:150px;">' +
                    "<span style='font-size: large;font-style: normal;'>" + title + '</span>' +
                    '<div style="display: table-cell;">' +
                    "<a href='" + img + "' target='_blank'><img src='" + img + "' style='margin-left:5px;margin-bottom:5px;width:150px;float:right;'/></a>" +
                    '</div>' +
                    '</div>'
                )
            } else {
                marker.bindPopup(
                    '<div style="display: table-cell;">' +
                    "<a href='" + img + "' target='_blank'><img src='" + img + "' style='margin-left:5px;margin-bottom:5px;width:150px;float:right;'/></a>" +
                    '</div>'
                )
            }
        } else {
            if (title !== undefined && text !== undefined && link !== undefined) {
                marker.bindPopup(
                    "<a style='font-size: large;font-style: normal;' href='" + link + "' target='_blank'>" + title + '</a>' +
                    "<p style='margin: 0px'>" + text + '</p>'
                )
            } else if (title !== undefined && text !== undefined) {
                marker.bindPopup(
                    "<span style='font-size: large;font-style: normal;'>" + title + '</span>' +
                    "<p style='margin: 0px'>" + text + '</p>'
                )
            } else if (title !== undefined && link !== undefined) {
                marker.bindPopup(
                    "<a style='font-size: large;font-style: normal;' href='" + link + "' target='_blank'>" + title + '</a>'
                )
            } else if (title !== undefined) {
                marker.bindPopup(
                    "<span style='font-size: large;font-style: normal;'>" + title + '</span>'
                )
            }
        }

        return marker
    }

    private static async makeRequest (method: string, url: string): Promise<string> {
        const response = await fetch(url, { method })
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`)
        }
        return response.text()
    }
}
