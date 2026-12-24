import {
    Core,
    Chart,
    SparqlResultInterface,
    MESSAGES,
    Logger,
    Tools
} from '../../sgvizler'

declare let $: any

/**
 * Interactive pivot table visualization backed by PivotTable.js,
 * supporting drag-and-drop UI toggling, D3/C3/Plotly/Google renderers,
 * and JSON option export via `newOptionsRaw`.
 * @class bordercloud.visualization.PivotTable
 * @memberof bordercloud.visualization
 */
export class PivotTable extends Chart {

    public constructor () {
        super()

        this.addCss(Core.path + 'lib/pivottable/dist/pivot.min.css')
        this.addCss(Core.path + 'lib/jquery-ui/dist/themes/base/jquery-ui.min.css')
        this.addCss(Core.path + 'lib/c3/c3.min.css')

        const dep = this.addScript(Core.path + 'lib/jquery-ui/dist/jquery-ui.min.js')
        const pivot = this.addScript(Core.path + 'lib/pivottable/dist/pivot.min.js', dep)

        const plotly = this.addScript(Core.path + 'lib/plotly.js/plotly.min.js', pivot)
        this.addScript(Core.path + 'lib/pivottable/dist/plotly_renderers.js', plotly)

        const d3 = this.addScript(Core.path + 'lib/d3/dist/d3.min.js', pivot)
        const c3 = this.addScript(Core.path + 'lib/c3/c3.min.js', d3)
        this.addScript(Core.path + 'lib/pivottable/dist/d3_renderers.js', d3)
        this.addScript(Core.path + 'lib/pivottable/dist/c3_renderers.js', c3)

        this.addScript(Core.path + 'lib/pivottable/dist/export_renderers.js', pivot)

        const gchart = this.addScript('https://www.gstatic.com/charts/loader.js', pivot)
        this.addScript(Core.path + 'lib/pivottable/dist/gchart_renderers.js', gchart)
        this.addScript(Core.path + 'lib/pivottable/dist/pivot.fr.min.js', pivot)
    }

    public get icon (): string {
        return 'fa fa-table'
    }

    public get label (): string {
        return 'PivotTable'
    }

    public get subtext (): string {
        return 'PivotTable'
    }

    public get classFullName (): string {
        return 'bordercloud.visualization.PivotTable'
    }

    public get tutorialFilename (): string {
        return 'tutorial-bordercloud_visualization_PivotTable.html'
    }

    /**
     * Draws an interactive PivotTable from SPARQL JSON bindings.
     * @param {SparqlResultInterface} result
     * @returns {Promise<void>}
     */
    public draw (result: SparqlResultInterface): Promise<void> {
        const currentChart = this

        return new Promise((resolve, reject) => {
            try {
                const containerNode = document.getElementById(currentChart.container.id)
                if (!containerNode) {
                    Logger.displayFeedback(currentChart.container, MESSAGES.ERROR_CHART_UNKNOWN, [currentChart.container.id])
                    return resolve()
                }

                const lang = currentChart.container.lang || 'en'
                const cols = result?.head?.vars ?? []
                const rows = result?.results?.bindings ?? []
                const idContainer = currentChart.container.id
                const idChart = `${idContainer}-pivot`
                const idSwitch = `${idContainer}-showUI`

                const divElement = document.createElement('div')
                divElement.setAttribute('id', idChart)
                containerNode.innerHTML = ''
                containerNode.appendChild(divElement)

                const dataset = rows.map((row: { [x: string]: { value: string | null } }) => {
                    const record: Record<string, string | null> = {}
                    for (const col of cols) {
                        record[col] = row?.[col] !== undefined ? row[col].value : null
                    }
                    return record
                })

                let parsedOptions: Record<string, any> = {}
                try {
                    if (currentChart.optionsRaw) {
                        parsedOptions = JSON.parse(currentChart.optionsRaw)
                    }
                } catch (e) {
                    Logger.logSimple(`PivotTable: invalid JSON optionsRaw (${e})`)
                    parsedOptions = {}
                }

                const defaultOptions = {
                    // Combined PivotTable.js renderers (table, charts, exports).
                    renderers: $.extend(
                        {},
                        $.pivotUtilities.renderers,
                        $.pivotUtilities.plotly_renderers,
                        $.pivotUtilities.d3_renderers,
                        $.pivotUtilities.c3_renderers,
                        $.pivotUtilities.gchart_renderers,
                        $.pivotUtilities.export_renderers
                    ),
                    // Dimensions forwarded to chart-based PivotTable renderers.
                    rendererOptions: {
                        width: Tools.sizeConvertInteger(currentChart.width),
                        height: Tools.sizeConvertInteger(currentChart.height)
                    },
                    // Controls whether the drag-and-drop configuration UI is visible.
                    showUI: true,
                    // Ordering strategy for row headers (e.g., "key_a_to_z", "value_z_to_a").
                    rowOrder: 'key_a_to_z',
                    // Default aggregation function name (e.g., "Count", "Sum", "Average").
                    aggregatorName: 'Count',
                    // Default renderer name (e.g., "Table", "Heatmap", "Multiple Pie Chart").
                    rendererName: 'Table'
                }

                const config = Object.assign({}, defaultOptions, parsedOptions, {
                    renderers: defaultOptions.renderers,
                    rendererOptions: Object.assign({}, defaultOptions.rendererOptions, parsedOptions.rendererOptions)
                })

                $(`#${idChart}`).pivotUI(dataset, config, true, lang)

                const isChecked = config.showUI !== false
                $(`#${idContainer}`).prepend(
                    `<div class="custom-control custom-switch float-right" style="z-index: 2; right: 0;">` +
                    `  <input type="checkbox" class="custom-control-input" id="${idSwitch}" ${isChecked ? 'checked' : ''}>` +
                    `  <label class="custom-control-label" for="${idSwitch}">UI</label>` +
                    `</div>`
                )

                $(`#${idSwitch}`).on('change', function (this: HTMLInputElement) {
                    const currentConfig = $(`#${idChart}`).data('pivotUIOptions') || {}
                    currentConfig.showUI = this.checked
                    $(`#${idChart}`).pivotUI(dataset, currentConfig, true, lang)
                })

                resolve()
            } catch (e) {
                reject(e)
            }
        })
    }

    /**
     * Exports the active PivotTable configuration subset as a JSON string.
     */
    public get newOptionsRaw (): string {
        const idChart = `${this.container.id}-pivot`
        const config = $(`#${idChart}`).data('pivotUIOptions')
        return JSON.stringify(
            config,
            ['rowOrder', 'rows', 'cols', 'aggregatorName', 'vals', 'rendererName', 'showUI']
        )
    }
}
