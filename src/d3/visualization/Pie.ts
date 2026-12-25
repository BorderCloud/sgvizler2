import {
    Chart,
    SparqlResultInterface,
    Logger,
    Core
} from '../../sgvizler'

declare let d3: any

interface PieDatum {
    label: string
    value: number
}

/**
 * Pie and donut chart built with D3 v7 featuring responsive layout,
 * optional inner radius (donut), hover tooltips, legend, and slice labels.
 * @class d3.visualization.Pie
 * @tutorial d3_visualization_Pie
 * @memberof d3.visualization
 */
export class Pie extends Chart {

    public get icon (): string {
        return 'fas fa-chart-pie'
    }

    public get label (): string {
        return 'Pie'
    }

    public get subtext (): string {
        return 'Pie'
    }

    public get classFullName (): string {
        return 'd3.visualization.Pie'
    }

    public get tutorialFilename (): string {
        return 'tutorial-d3_visualization_Pie.html'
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
                const dataset: PieDatum[] = []

                for (const row of rows) {
                    const label = row[labelCol]?.value
                    const rawValue = row[valueCol]?.value
                    const count = Number(rawValue)

                    if (!label || rawValue === undefined || Number.isNaN(count) || count < 0) {
                        Logger.logSimple(`Pie: skipped row (${labelCol}=${label}, ${valueCol}=${rawValue})`)
                        continue
                    }

                    dataset.push({ label, value: count })
                }

                if (dataset.length === 0) {
                    container.html('<div class="text-muted p-3">SPARQL result is not compatible with Pie.</div>')
                    return resolve()
                }

                const opt = Object.assign({
                    // CSS width applied to the chart container (e.g., "100%").
                    width: currentChart.width || '100%',
                    // Total SVG height (CSS pixel length such as "420px"); falls back to currentChart.height or "420px".
                    height: currentChart.height !== '' ? currentChart.height : '420px',
                    // Chart title rendered above the pie/donut chart.
                    title: `${valueCol} by ${labelCol}`,
                    // Inner radius ratio (0 for a classic pie, e.g., 0.55 for a donut chart).
                    donutRatio: 0,
                    // Padding angle in radians between adjacent slices.
                    padAngle: 0.015,
                    // Categorical D3 color palette name (e.g., "schemeTableau10", "schemeSet2", "schemeCategory10").
                    colorScheme: 'schemeTableau10',
                    // Whether to display the side/bottom legend.
                    showLegend: true,
                    // Whether to show percentage labels inside sufficiently large slices.
                    showPercentages: true,
                    // Minimum slice angle (in radians) required to render an inside percentage label.
                    minLabelAngle: 0.35
                }, currentChart.options)

                const totalValue = d3.sum(dataset, (d: PieDatum) => d.value)
                if (totalValue <= 0) {
                    container.html('<div class="text-muted p-3">Total value is zero; nothing to render.</div>')
                    return resolve()
                }

                container.style('position', 'relative')
                container.style('width', opt.width)
                container.selectAll('*').remove()

                const render = () => {
                    container.selectAll('svg, .sgv-d3-tooltip').remove()

                    const totalWidth = Math.max(containerNode.clientWidth || 680, 320)
                    const parsedHeight = Number.parseFloat(String(opt.height))
                    const totalHeight = Number.isFinite(parsedHeight) && String(opt.height).includes('px')
                        ? parsedHeight
                        : Math.max(containerNode.clientHeight || 380, 280)

                    const titleSpace = opt.title ? 34 : 12
                    const showLegend = Boolean(opt.showLegend)
                    const legendWidth = showLegend && totalWidth >= 560 ? 190 : 0
                    const bottomLegendHeight = showLegend && legendWidth === 0 ? Math.min(dataset.length * 22 + 12, 140) : 0

                    const plotWidth = Math.max(totalWidth - legendWidth - 24, 160)
                    const plotHeight = Math.max(totalHeight - titleSpace - bottomLegendHeight - 16, 160)
                    const outerRadius = Math.max(Math.min(plotWidth, plotHeight) / 2 - 8, 40)

                    const ratio = Math.min(Math.max(Number(opt.donutRatio) || 0, 0), 0.85)
                    const innerRadius = outerRadius * ratio

                    const svg = container.append('svg')
                        .attr('width', totalWidth)
                        .attr('height', totalHeight)
                        .attr('viewBox', `0 0 ${totalWidth} ${totalHeight}`)
                        .style('display', 'block')
                        .style('font-family', 'system-ui, -apple-system, sans-serif')

                    if (opt.title) {
                        svg.append('text')
                            .attr('x', 16)
                            .attr('y', 22)
                            .attr('fill', '#0f172a')
                            .attr('font-size', '14px')
                            .attr('font-weight', '600')
                            .text(opt.title)
                    }

                    const palette = d3[opt.colorScheme] || d3.schemeTableau10
                    const colorScale = d3.scaleOrdinal()
                        .domain(dataset.map(d => d.label))
                        .range(palette)

                    const pieGen = d3.pie()
                        .value((d: PieDatum) => d.value)
                        .padAngle(Math.min(Math.max(Number(opt.padAngle) || 0, 0), 0.1))
                        .sort(null)

                    const arcGen = d3.arc()
                        .innerRadius(innerRadius)
                        .outerRadius(outerRadius)
                        .cornerRadius(3)

                    const hoverArcGen = d3.arc()
                        .innerRadius(innerRadius)
                        .outerRadius(outerRadius + 6)
                        .cornerRadius(3)

                    const chartGroup = svg.append('g')
                        .attr('transform', `translate(${16 + plotWidth / 2},${titleSpace + plotHeight / 2})`)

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

                    const arcs = pieGen(dataset)

                    const slices = chartGroup.selectAll('path.sgv-slice')
                        .data(arcs)
                        .enter()
                        .append('path')
                        .attr('class', 'sgv-slice')
                        .attr('d', arcGen)
                        .attr('fill', (d: any) => colorScale(d.data.label))
                        .attr('stroke', '#ffffff')
                        .attr('stroke-width', 1.5)
                        .style('cursor', 'pointer')

                    slices
                        .on('mouseenter', function (this: SVGPathElement, event: MouseEvent, d: any) {
                            d3.select(this)
                                .transition()
                                .duration(120)
                                .attr('d', hoverArcGen)

                            const pct = ((d.data.value / totalValue) * 100).toFixed(1)
                            const [mx, my] = d3.pointer(event, containerNode)
                            tooltip
                                .style('opacity', '1')
                                .style('left', `${Math.min(mx + 14, totalWidth - 195)}px`)
                                .style('top', `${Math.max(my - 42, 8)}px`)
                                .html(
                                    `<strong>${d.data.label}</strong><br/>` +
                                    `${valueCol}: ${d.data.value.toLocaleString('en-US')} (${pct}%)`
                                )
                        })
                        .on('mouseleave', function (this: SVGPathElement) {
                            d3.select(this)
                                .transition()
                                .duration(120)
                                .attr('d', arcGen)
                            tooltip.style('opacity', '0')
                        })

                    if (opt.showPercentages) {
                        const minAngle = Number(opt.minLabelAngle) || 0.35
                        chartGroup.selectAll('text.sgv-slice-pct')
                            .data(arcs.filter((d: any) => (d.endAngle - d.startAngle) >= minAngle))
                            .enter()
                            .append('text')
                            .attr('class', 'sgv-slice-pct')
                            .attr('transform', (d: any) => `translate(${arcGen.centroid(d)})`)
                            .attr('text-anchor', 'middle')
                            .attr('dy', '0.35em')
                            .attr('fill', '#ffffff')
                            .attr('font-size', '11px')
                            .attr('font-weight', '600')
                            .style('pointer-events', 'none')
                            .text((d: any) => `${Math.round((d.data.value / totalValue) * 100)}%`)
                    }

                    if (showLegend) {
                        const legendGroup = legendWidth > 0
                            ? svg.append('g').attr('transform', `translate(${totalWidth - legendWidth + 8},${titleSpace + 12})`)
                            : svg.append('g').attr('transform', `translate(16,${titleSpace + plotHeight + 16})`)

                        dataset.forEach((item, idx) => {
                            const row = legendGroup.append('g')
                                .attr('transform', legendWidth > 0
                                    ? `translate(0, ${idx * 24})`
                                    : `translate(${(idx % 2) * (totalWidth / 2 - 16)}, ${Math.floor(idx / 2) * 22})`)

                            row.append('rect')
                                .attr('width', 12)
                                .attr('height', 12)
                                .attr('rx', 2)
                                .attr('fill', colorScale(item.label))

                            const pct = ((item.value / totalValue) * 100).toFixed(1)
                            const maxChars = legendWidth > 0 ? 15 : 18
                            const shortLabel = item.label.length > maxChars
                                ? `${item.label.slice(0, maxChars - 1)}…`
                                : item.label

                            row.append('text')
                                .attr('x', 18)
                                .attr('y', 10)
                                .attr('fill', '#334155')
                                .attr('font-size', '11.5px')
                                .text(`${shortLabel} (${pct}%)`)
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
