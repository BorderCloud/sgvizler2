import {
    Chart,
    SparqlResultInterface,
    Logger,
    Core
} from '../../sgvizler'

declare let d3: any

interface ScatterDatum {
    label: string
    x: number
    y: number
    group?: string
}

/**
 * Scatter plot built with D3 v7 supporting linear or logarithmic axes,
 * optional group coloring, hover tooltips, point labels, and responsive resizing.
 * @class d3.visualization.ScatterChart
 * @tutorial d3_visualization_ScatterChart
 * @memberof d3.visualization
 */
export class ScatterChart extends Chart {

    public get icon (): string {
        return 'fas fa-braille'
    }

    public get label (): string {
        return 'ScatterChart'
    }

    public get subtext (): string {
        return 'ScatterChart'
    }

    public get classFullName (): string {
        return 'd3.visualization.ScatterChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-d3_visualization_ScatterChart.html'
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

                if (cols.length < 3 || rows.length === 0) {
                    container.html('<div class="text-muted p-3">No SPARQL data to display.</div>')
                    return resolve()
                }

                const labelCol = cols[0]
                const xCol = cols[1]
                const yCol = cols[2]
                const groupCol = cols[3]

                const opt = Object.assign({
                    // CSS width applied to the chart container (e.g., "100%").
                    width: currentChart.width || '100%',
                    // Total SVG height (CSS pixel length such as "500px"); falls back to currentChart.height or "500px".
                    height: currentChart.height !== '' ? currentChart.height : '500px',
                    // Chart title rendered above the plotting area.
                    title: `${yCol} vs. ${xCol}`,
                    // Scale type for the x-axis: "linear" or "log" (positive values required for log).
                    xScaleType: 'linear',
                    // Scale type for the y-axis: "linear" or "log" (positive values required for log).
                    yScaleType: 'linear',
                    // Circle radius in pixels for each plotted point.
                    pointRadius: 5.5,
                    // Categorical D3 palette name used when a 4th grouping column is provided.
                    colorScheme: 'schemeTableau10',
                    // Fallback fill color when no grouping column is present.
                    defaultColor: '#2563eb',
                    // Whether to display short text labels next to each point.
                    showLabels: false
                }, currentChart.options)

                const useLogX = String(opt.xScaleType).toLowerCase() === 'log'
                const useLogY = String(opt.yScaleType).toLowerCase() === 'log'

                const dataset: ScatterDatum[] = []
                for (const row of rows) {
                    const label = row[labelCol]?.value ?? ''
                    const xVal = Number(row[xCol]?.value)
                    const yVal = Number(row[yCol]?.value)

                    if (Number.isNaN(xVal) || Number.isNaN(yVal)) {
                        Logger.logSimple(`ScatterChart: skipped row (${labelCol}=${label}, ${xCol}=${row[xCol]?.value}, ${yCol}=${row[yCol]?.value})`)
                        continue
                    }

                    if ((useLogX && xVal <= 0) || (useLogY && yVal <= 0)) {
                        continue
                    }

                    dataset.push({
                        label,
                        x: xVal,
                        y: yVal,
                        group: groupCol ? row[groupCol]?.value : undefined
                    })
                }

                if (dataset.length === 0) {
                    container.html('<div class="text-muted p-3">SPARQL result is not compatible with ScatterChart.</div>')
                    return resolve()
                }

                container.style('position', 'relative')
                container.style('width', opt.width)
                container.selectAll('*').remove()

                const render = () => {
                    container.selectAll('svg, .sgv-d3-tooltip').remove()

                    const totalWidth = Math.max(containerNode.clientWidth || 720, 320)
                    const parsedHeight = Number.parseFloat(String(opt.height))
                    const totalHeight = Number.isFinite(parsedHeight) && String(opt.height).includes('px')
                        ? parsedHeight
                        : Math.max(containerNode.clientHeight || 460, 280)

                    const groups = Array.from(new Set(dataset.map(d => d.group).filter(Boolean))) as string[]
                    const hasLegend = groups.length > 0 && totalWidth >= 600
                    const rightMargin = hasLegend ? 170 : 28

                    // Margins around the plot area (in pixels) for title, axes, and optional legend.
                    const margin = { top: 40, right: rightMargin, bottom: 52, left: 76 }
                    const innerWidth = Math.max(totalWidth - margin.left - margin.right, 120)
                    const innerHeight = Math.max(totalHeight - margin.top - margin.bottom, 120)

                    const svg = container.append('svg')
                        .attr('width', totalWidth)
                        .attr('height', totalHeight)
                        .attr('viewBox', `0 0 ${totalWidth} ${totalHeight}`)
                        .style('display', 'block')
                        .style('font-family', 'system-ui, -apple-system, sans-serif')

                    svg.append('text')
                        .attr('x', margin.left)
                        .attr('y', 22)
                        .attr('fill', '#0f172a')
                        .attr('font-size', '14px')
                        .attr('font-weight', '600')
                        .text(opt.title)

                    const g = svg.append('g')
                        .attr('transform', `translate(${margin.left},${margin.top})`)

                    const xExtent = d3.extent(dataset, (d: ScatterDatum) => d.x) as [number, number]
                    const yExtent = d3.extent(dataset, (d: ScatterDatum) => d.y) as [number, number]

                    const xScale = useLogX
                        ? d3.scaleLog().domain([xExtent[0] * 0.9, xExtent[1] * 1.1]).range([0, innerWidth])
                        : d3.scaleLinear().domain(xExtent).nice().range([0, innerWidth])

                    const yScale = useLogY
                        ? d3.scaleLog().domain([yExtent[0] * 0.9, yExtent[1] * 1.1]).range([innerHeight, 0])
                        : d3.scaleLinear().domain(yExtent).nice().range([innerHeight, 0])

                    const palette = d3[opt.colorScheme] || d3.schemeTableau10
                    const colorScale = d3.scaleOrdinal().domain(groups).range(palette)

                    // Subtle gridlines
                    g.append('g')
                        .attr('class', 'grid-y')
                        .call(d3.axisLeft(yScale).ticks(5).tickSize(-innerWidth).tickFormat(() => ''))
                        .selectAll('line')
                        .attr('stroke', '#e2e8f0')
                        .attr('stroke-dasharray', '3,3')
                    g.selectAll('.grid-y .domain').remove()

                    g.append('g')
                        .attr('class', 'grid-x')
                        .attr('transform', `translate(0,${innerHeight})`)
                        .call(d3.axisBottom(xScale).ticks(5).tickSize(-innerHeight).tickFormat(() => ''))
                        .selectAll('line')
                        .attr('stroke', '#f1f5f9')
                        .attr('stroke-dasharray', '3,3')
                    g.selectAll('.grid-x .domain').remove()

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

                    const radius = Number(opt.pointRadius) || 5.5

                    const dots = g.selectAll('circle.sgv-dot')
                        .data(dataset)
                        .enter()
                        .append('circle')
                        .attr('class', 'sgv-dot')
                        .attr('cx', (d: ScatterDatum) => xScale(d.x))
                        .attr('cy', (d: ScatterDatum) => yScale(d.y))
                        .attr('r', radius)
                        .attr('fill', (d: ScatterDatum) => d.group ? colorScale(d.group) : opt.defaultColor)
                        .attr('fill-opacity', 0.82)
                        .attr('stroke', '#ffffff')
                        .attr('stroke-width', 1.5)
                        .style('cursor', 'pointer')

                    dots
                        .on('mouseenter', function (this: SVGCircleElement, event: MouseEvent, d: ScatterDatum) {
                            d3.select(this)
                                .attr('r', radius + 2.5)
                                .attr('fill-opacity', 1)
                                .attr('stroke', '#0f172a')

                            const [mx, my] = d3.pointer(event, containerNode)
                            const lines = [
                                `<strong>${d.label || 'Point'}</strong>`,
                                `${xCol}: ${d.x.toLocaleString('en-US')}`,
                                `${yCol}: ${d.y.toLocaleString('en-US')}`
                            ]
                            if (d.group) {
                                lines.push(`${groupCol}: ${d.group}`)
                            }

                            tooltip
                                .style('opacity', '1')
                                .style('left', `${Math.min(mx + 14, totalWidth - 205)}px`)
                                .style('top', `${Math.max(my - 48, 8)}px`)
                                .html(lines.join('<br/>'))
                        })
                        .on('mouseleave', function (this: SVGCircleElement) {
                            d3.select(this)
                                .attr('r', radius)
                                .attr('fill-opacity', 0.82)
                                .attr('stroke', '#ffffff')
                            tooltip.style('opacity', '0')
                        })

                    if (opt.showLabels) {
                        g.selectAll('text.sgv-dot-label')
                            .data(dataset)
                            .enter()
                            .append('text')
                            .attr('class', 'sgv-dot-label')
                            .attr('x', (d: ScatterDatum) => xScale(d.x) + radius + 4)
                            .attr('y', (d: ScatterDatum) => yScale(d.y) + 3.5)
                            .attr('fill', '#334155')
                            .attr('font-size', '10px')
                            .style('pointer-events', 'none')
                            .text((d: ScatterDatum) => d.label)
                    }

                    const xAxis = useLogX
                        ? d3.axisBottom(xScale).ticks(5, '~s')
                        : d3.axisBottom(xScale).ticks(6).tickFormat(d3.format('~s'))
                    const yAxis = useLogY
                        ? d3.axisLeft(yScale).ticks(5, '~s')
                        : d3.axisLeft(yScale).ticks(5).tickFormat(d3.format('~s'))

                    g.append('g')
                        .attr('transform', `translate(0,${innerHeight})`)
                        .call(xAxis)
                        .selectAll('text')
                        .attr('fill', '#475569')
                        .attr('font-size', '11px')

                    g.append('g')
                        .call(yAxis)
                        .selectAll('text')
                        .attr('fill', '#475569')
                        .attr('font-size', '11px')

                    // Axis titles
                    svg.append('text')
                        .attr('x', margin.left + innerWidth / 2)
                        .attr('y', totalHeight - 10)
                        .attr('text-anchor', 'middle')
                        .attr('fill', '#334155')
                        .attr('font-size', '12px')
                        .text(xCol)

                    svg.append('text')
                        .attr('transform', `translate(16,${margin.top + innerHeight / 2}) rotate(-90)`)
                        .attr('text-anchor', 'middle')
                        .attr('fill', '#334155')
                        .attr('font-size', '12px')
                        .text(yCol)

                    if (hasLegend) {
                        const legend = svg.append('g')
                            .attr('transform', `translate(${totalWidth - rightMargin + 16},${margin.top + 8})`)

                        groups.slice(0, 10).forEach((grp, idx) => {
                            const row = legend.append('g').attr('transform', `translate(0, ${idx * 22})`)
                            row.append('circle')
                                .attr('r', 5)
                                .attr('cx', 5)
                                .attr('cy', 0)
                                .attr('fill', colorScale(grp))
                            row.append('text')
                                .attr('x', 16)
                                .attr('y', 4)
                                .attr('fill', '#334155')
                                .attr('font-size', '11px')
                                .text(grp.length > 16 ? `${grp.slice(0, 15)}…` : grp)
                        })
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
