import { Chart } from '../Chart'
import { SparqlResultInterface } from '../SparqlResultInterface'

/**
 * Simple HTML table visualization for SPARQL result sets.
 * @class sgvizler.visualization.Table
 * @tutorial sgvizler_visualization_Table
 * @memberof sgvizler.visualization
 */
export class Table extends Chart {
    public get icon (): string {
        return 'fa fa-table'
    }

    public get label (): string {
        return 'Table'
    }

    public get subtext (): string {
        return 'simple table'
    }

    public get classFullName (): string {
        return 'sgvizler.visualization.Table'
    }

    public get tutorialFilename (): string {
        return 'tutorial-sgvizler_visualization_Table.html'
    }

    public constructor () {
        super()
    }

    /**
     * Renders a standard HTML table from SPARQL bindings.
     * Available options:
     * - `headings`: boolean or `"true"` / `"false"` (default: `true`)
     * @memberOf Table
     * @returns {Promise<void>}
     * @param result
     */
    public draw (result: SparqlResultInterface): Promise<void> {
        const currentChart = this

        return new Promise((resolve, reject) => {
            try {
                // Controls whether column headers (`<th>`) are rendered at the top of the table.
                const opt = Object.assign({
                    headings: true
                }, currentChart.options)

                const cols = result?.head?.vars ?? []
                const rows = result?.results?.bindings ?? []
                const showHeadings = opt.headings === true || opt.headings === 'true'

                const styleOrClass = currentChart.getHTMLStyleOrClass()
                let html = `<table ${styleOrClass}>`

                if (showHeadings && cols.length > 0) {
                    html += '<thead><tr>'
                    for (const col of cols) {
                        html += `<th>${Table.escapeHtml(col)}</th>`
                    }
                    html += '</tr></thead>'
                }

                html += '<tbody>'
                if (rows.length === 0) {
                    const colSpan = Math.max(cols.length, 1)
                    html += `<tr><td colspan="${colSpan}">No results</td></tr>`
                } else {
                    for (const row of rows) {
                        html += '<tr>'
                        for (const col of cols) {
                            const cellValue = row?.[col]?.value ?? ''
                            html += `<td>${Table.escapeHtml(String(cellValue))}</td>`
                        }
                        html += '</tr>'
                    }
                }
                html += '</tbody></table>'

                const container = document.getElementById(currentChart.container.id)
                if (container) {
                    container.innerHTML = html
                }

                return resolve()
            } catch (error) {
                return reject(error)
            }
        })
    }

    private static escapeHtml (value: string): string {
        return value
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;')
    }
}
