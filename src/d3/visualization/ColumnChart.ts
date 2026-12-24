import {
    Chart,
    SparqlResultInterface,
    Logger,
    Core
} from '../../sgvizler'

declare let d3: any

interface ColumnDatum {
    label: string
    value: number
    group?: string
}

/**
 * Vertical column chart built with D3 v7 featuring band scales,
 * optional group coloring, subtle horizontal gridlines, hover tooltips,
 * value labels, and responsive resizing.
 * @class d3.visualization.ColumnChart
 * @tutorial d3_visualization_ColumnChart
 * @memberof d3.visualization
 */
export class ColumnChart extends Chart {

    public get icon (): string {
        return 'far fa-chart-bar'
    }

    public get label (): string {
        return 'ColumnChart'
    }

    public get subtext (): string {
        return 'ColumnChart'
    }

    public get classFullName (): string {
        return 'd3.visualization.ColumnChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-d3_visualization_ColumnChart.html'
    }

    public constructor () {
        super()
        this.addScript(Core.path + 'lib/d3/dist/d3.min.js')
    }

    public draw (result: SparqlResultInterface): Promise<void> {
        const currentChart = this

        return new Promise((resolve, reject) => {
            try {
                const container = d3.select('#' + currentChart.container.id)
                const containerNode = container.node() as HTMLElement | null
                if (!containerNode) {
                    return resolve()
                }

                const cols = result?.head?.vars ?? []
                const rows = result?.results?.bindings ?? []

                if (cols.length < 2 || rows.length === 0) {
                    container.html('<div class="text-muted p-3">No SPARQL data to display.</div>')
                    return resolve()
                }

                const labelCol = cols[0]
                const valueCol = cols[1]
                const groupCol = cols[2]

                const dataset: ColumnDatum[] = []
                for (const row of rows) {
                    const label = row[labelCol]?.value
                    const rawValue = row[valueCol]?.value
                    const count = Number(rawValue)

                    if (label === undefined || rawValue === undefined || Number.isNaN(count)) {
                        Logger.logSimple(`ColumnChart: skipped row (${labelCol}=${label}, ${valueCol}=${rawValue})`)
                        continue
                    }

                    dataset.push({
                        label,
                        value: count,
                        group: groupCol ? row[groupCol]?.value : undefined
                    })
                }

                if (dataset.length === 0) {
                    container.html('<div class="text-muted p-3">SPARQL result is not compatible with ColumnChart.</div>')
                    return resolve()
                }

                const opt = Object.assign({
                    // CSS width applied to the chart container (e.g., "100%").
                    width: currentChart.width || '100%',
                    // Total SVG height (CSS pixel length such as "420px"); falls back to currentChart.height or "420px".
                    height: currentChart.height !== '' ? currentChart.height : '420px',
                    // Chart title rendered above the plotting area.
                    title: `${valueCol} by ${labelCol}`,
                    // Default column fill color when no 3rd grouping column is provided.
                    columnColor: '#0284c7',
                    // Highlight fill color applied when hovering a column.
                    hoverColor: '#0369a1',
                    // Categorical D3 palette name used when a 3rd grouping column is present.
                    colorScheme: 'schemeTableau10',
                    // Padding ratio between columns (0 to 0.8) passed to d3.scaleBand().padding().
                    columnPadding: 0.22,
                    // Whether to display formatted numeric labels above each column.
                    showValues: false,
                    // Angle in degrees for rotating category labels on the x-axis (e.g., 0, -35, -45).
                    labelAngle: -35
                }, currentChart.options)

                container.style('position', 'relative')
                container.style('width', opt.width)
                container.selectAll('*').remove()

                const render = () => {
                    container.selectAll('svg, .sgv-d3-tooltip').remove()

                    const totalWidth = Math.max(containerNode.clientWidth || 720, 320)
                    const parsedHeight = Number.parseFloat(String(opt.height))
                    const totalHeight = Number.isFinite(parsedHeight) && String(opt.height).includes('px')
                        ? parsedHeight
                        : Math.max(containerNode.clientHeight || 380, 260)

                    const angle = Number(opt.labelAngle) || 0
                    const bottomMargin = Math.abs(angle) > 0 ? 72 : 44

                    // Margins around the plot area (in pixels) for title, rotated labels, and y-axis ticks.
                    const margin = { top: 40, right: 24, bottom: bottomMargin, left: 72 }
                    const innerWidth = Math.max(totalWidth - margin.left - margin.right, 120)
                    const innerHeight = Math.max(totalHeight - margin.top - margin.bottom, 120)

                    const svg = container.append('svg')
                        .attr('width', totalWidth)
                        .attr('height', totalHeight)
                        .attr('viewBox', `0 0 ${totalWidth} ${totalHeight}`)
                        .style('display', 'block')
                        .style('font-family', 'system-ui, -apple-system, sans-serif')

                    // Chart title
                    svg.append('text')
                        .attr('x', margin.left)
                        .attr('y', 22)
                        .attr('fill', '#0f172a')
                        .attr('font-size', '14px')
                        .attr('font-weight', '600')
                        .text(opt.title)

                    const g = svg.append('g')
                        .attr('transform', `translate(${margin.left},${margin.top})`)

                    const groups = Array.from(new Set(dataset.map(d => d.group).filter(Boolean))) as string[]
                    const palette = d3[opt.colorScheme] || d3.schemeTableau10
                    const colorScale = d3.scaleOrdinal().domain(groups).range(palette)

                    const padding = Math.min(Math.max(Number(opt.columnPadding) || 0.22, 0), 0.8)
                    const xScale = d3.scaleBand()
                        .domain(dataset.map(d => d.label))
                        .range([0, innerWidth])
                        .padding(padding)

                    const maxVal = d3.max(dataset, (d: ColumnDatum) => d.value) ?? 0
                    const minVal = d3.min(dataset, (d: ColumnDatum) => d.value) ?? 0
                    const yScale = d3.scaleLinear()
                        .domain([Math.min(0, minVal), maxVal * 1.1 || 1])
                        .nice()
                        .range([innerHeight, 0])

                    // Horizontal gridlines
                    g.append('g')
                        .attr('class', 'grid')
                        .call(
                            d3.axisLeft(yScale)
                                .ticks(5)
                                .tickSize(-innerWidth)
                                .tickFormat(() => '')
                        )
                        .selectAll('line')
                        .attr('stroke', '#e2e8f0')
                        .attr('stroke-dasharray', '3,3')

                    g.selectAll('.grid .domain').remove()

                    const tooltip = container.append('div')
                        .attr('class', 'sgv-d3-tooltip')
                        .style('position', 'absolute')
                        .style('pointer-events', 'none')
                        .style('opacity', '0')
                        .style('background', 'rgba(15, 23, 42, 0.95)')
                        .style('color', '#f8fafc')
                        .style('padding', '8px 11px')
                        .style('border-radius', '6px')
                        .style('font-size', '12px')
                        .style('line-height', '1.45')
                        .style('box-shadow', '0 6px 16px rgba(0,0,0,0.18)')
                        .style('transition', 'opacity 120ms ease')

                    const getFill = (d: ColumnDatum) => d.group ? colorScale(d.group) : opt.columnColor

                    const columns = g.selectAll('rect.sgv-col')
                        .data(dataset)
                        .enter()
                        .append('rect')
                        .attr('class', 'sgv-col')
                        .attr('x', (d: ColumnDatum) => xScale(d.label))
                        .attr('y', (d: ColumnDatum) => yScale(Math.max(0, d.value)))
                        .attr('width', xScale.bandwidth())
                        .attr('height', (d: ColumnDatum) => Math.abs(yScale(d.value) - yScale(0)))
                        .attr('rx', 3)
                        .attr('fill', getFill)
                        .style('cursor', 'pointer')

                    if (opt.showValues && xScale.bandwidth() >= 18) {
                        g.selectAll('text.sgv-col-val')
                            .data(dataset)
                            .enter()
                            .append('text')
                            .attr('class', 'sgv-col-val')
                            .attr('x', (d: ColumnDatum) => (xScale(d.label) ?? 0) + xScale.bandwidth() / 2)
                            .attr('y', (d: ColumnDatum) => yScale(d.value) - 6)
                            .attr('text-anchor', 'middle')
                            .attr('fill', '#334155')
                            .attr('font-size', '10px')
                            .text((d: ColumnDatum) => d.value.toLocaleString('en-US'))
                    }

                    columns
                        .on('mouseenter', function (event: MouseEvent, d: ColumnDatum) {
                            d3.select(this).attr('fill', opt.hoverColor)
                            const [mx, my] = d3.pointer(event, containerNode)
                            const lines = [
                                `<strong>${d.label}</strong>`,
                                `${valueCol}: ${d.value.toLocaleString('en-US')}`
                            ]
                            if (d.group) {
                                lines.push(`${groupCol}: ${d.group}`)
                            }

                            tooltip
                                .style('opacity', '1')
                                .style('left', `${Math.min(mx + 14, totalWidth - 190)}px`)
                                .style('top', `${Math.max(my - 42, 8)}px`)
                                .html(lines.join('<br/>'))
                        })
                        .on('mouseleave', function (_event: MouseEvent, d: ColumnDatum) {
                            d3.select(this).attr('fill', getFill(d))
                            tooltip.style('opacity', '0')
                        })

                    const tickStride = Math.max(1, Math.ceil(dataset.length / 18))
                    const tickLabels = dataset.map(d => d.label).filter((_, idx) => idx % tickStride === 0)

                    const xAxisGroup = g.append('g')
                        .attr('transform', `translate(0,${innerHeight})`)
                        .call(d3.axisBottom(xScale).tickValues(tickLabels))

                    xAxisGroup.selectAll('text')
                        .attr('fill', '#475569')
                        .attr('font-size', '11px')
                        .attr('text-anchor', angle !== 0 ? 'end' : 'middle')
                        .attr('transform', angle !== 0 ? `rotate(${angle})` : null)
                        .attr('dx', angle !== 0 ? '-0.4em' : '0')
                        .attr('dy', angle !== 0 ? '0.4em' : '0.85em')

                    g.append('g')
                        .call(d3.axisLeft(yScale).ticks(5).tickFormat(d3.format('~s')))
                        .selectAll('text')
                        .attr('fill', '#475569')
                        .attr('font-size', '11px')

                    if (groups.length > 0) {
                        const legend = svg.append('g')
                            .attr('transform', `translate(${margin.left + 12}, 14)`)
                        // Keep legend compact if title is shown
                        legend.remove()
                    }
                }

                render()

                if (typeof ResizeObserver !== 'undefined') {
                    const ro = new ResizeObserver(() => render())
                    ro.observe(containerNode)
                }

                resolve()
            } catch (err) {
                reject(err)
            }
        })
    }
}
