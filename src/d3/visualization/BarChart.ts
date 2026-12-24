import {
    Chart,
    SparqlResultInterface,
    Logger,
    Core
} from '../../sgvizler'

declare let d3: any

interface BarDatum {
    label: string
    value: number
}

/**
 * Horizontal or vertical bar chart built with D3 v7, supporting
 * linear/SI axis formatting, subtle gridlines, hover tooltips,
 * and responsive resizing.
 * @class d3.visualization.BarChart
 * @tutorial d3_visualization_BarChart
 * @memberof d3.visualization
 */
export class BarChart extends Chart {

    public get icon (): string {
        return 'far fa-chart-bar'
    }

    public get label (): string {
        return 'BarChart'
    }

    public get subtext (): string {
        return 'BarChart'
    }

    public get classFullName (): string {
        return 'd3.visualization.BarChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-d3_visualization_BarChart.html'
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
                const dataset: BarDatum[] = []

                for (const row of rows) {
                    const label = row[labelCol]?.value
                    const rawValue = row[valueCol]?.value
                    const count = Number(rawValue)

                    if (label === undefined || rawValue === undefined || Number.isNaN(count)) {
                        Logger.logSimple(`BarChart: skipped row (${labelCol}=${label}, ${valueCol}=${rawValue})`)
                        continue
                    }

                    dataset.push({ label, value: count })
                }

                if (dataset.length === 0) {
                    container.html('<div class="text-muted p-3">SPARQL result is not compatible with BarChart.</div>')
                    return resolve()
                }

                const opt = Object.assign({
                    // CSS width of the chart container (e.g., "100%").
                    width: currentChart.width || '100%',
                    // Total SVG height (CSS length such as "420px"); falls back to currentChart.height or "420px".
                    height: currentChart.height !== '' ? currentChart.height : '420px',
                    // Chart title rendered above the plot area.
                    title: `${valueCol} by ${labelCol}`,
                    // Bar orientation: "vertical" (columns) or "horizontal" (bars).
                    orientation: 'vertical',
                    // Fill color of the bars (CSS color / hex).
                    barColor: '#2563eb',
                    // Hover fill color for active bar feedback (CSS color / hex).
                    hoverColor: '#1d4ed8',
                    // Padding ratio between bands (0 to 1) passed to d3.scaleBand().padding().
                    barPadding: 0.2,
                    // Whether to display value labels next to/above each bar.
                    showValues: false
                }, currentChart.options)

                const isHorizontal = String(opt.orientation).toLowerCase() === 'horizontal'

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

                    // Margins around the plot area (in pixels) to accommodate labels and axes.
                    const margin = isHorizontal
                        ? { top: 38, right: 48, bottom: 40, left: 110 }
                        : { top: 38, right: 24, bottom: 56, left: 68 }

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
                        .attr('font-size', '13px')
                        .attr('font-weight', '600')
                        .text(opt.title)

                    const g = svg.append('g')
                        .attr('transform', `translate(${margin.left},${margin.top})`)

                    const maxVal = d3.max(dataset, (d: BarDatum) => d.value) ?? 0
                    const minVal = d3.min(dataset, (d: BarDatum) => d.value) ?? 0
                    const clampPadding = Math.min(Math.max(Number(opt.barPadding) || 0.2, 0), 0.8)

                    const tooltip = container.append('div')
                        .attr('class', 'sgv-d3-tooltip')
                        .style('position', 'absolute')
                        .style('pointer-events', 'none')
                        .style('opacity', '0')
                        .style('background', 'rgba(15, 23, 42, 0.94)')
                        .style('color', '#f8fafc')
                        .style('padding', '6px 10px')
                        .style('border-radius', '6px')
                        .style('font-size', '12px')
                        .style('box-shadow', '0 4px 12px rgba(0,0,0,0.15)')
                        .style('transition', 'opacity 120ms ease')

                    if (isHorizontal) {
                        const yScale = d3.scaleBand()
                            .domain(dataset.map(d => d.label))
                            .range([0, innerHeight])
                            .padding(clampPadding)

                        const xScale = d3.scaleLinear()
                            .domain([Math.min(0, minVal), maxVal * 1.08 || 1])
                            .nice()
                            .range([0, innerWidth])

                        // Vertical gridlines for horizontal bars
                        g.append('g')
                            .attr('class', 'grid')
                            .call(
                                d3.axisBottom(xScale)
                                    .ticks(5)
                                    .tickSize(innerHeight)
                                    .tickFormat(() => '')
                            )
                            .selectAll('line')
                            .attr('stroke', '#e2e8f0')
                            .attr('stroke-dasharray', '3,3')

                        g.selectAll('.grid .domain').remove()

                        const bars = g.selectAll('rect.sgv-bar')
                            .data(dataset)
                            .enter()
                            .append('rect')
                            .attr('class', 'sgv-bar')
                            .attr('x', (d: BarDatum) => xScale(Math.min(0, d.value)))
                            .attr('y', (d: BarDatum) => yScale(d.label))
                            .attr('width', (d: BarDatum) => Math.abs(xScale(d.value) - xScale(0)))
                            .attr('height', yScale.bandwidth())
                            .attr('rx', 3)
                            .attr('fill', opt.barColor)

                        if (opt.showValues) {
                            g.selectAll('text.sgv-val')
                                .data(dataset)
                                .enter()
                                .append('text')
                                .attr('class', 'sgv-val')
                                .attr('x', (d: BarDatum) => xScale(d.value) + 6)
                                .attr('y', (d: BarDatum) => (yScale(d.label) ?? 0) + yScale.bandwidth() / 2 + 4)
                                .attr('fill', '#334155')
                                .attr('font-size', '11px')
                                .text((d: BarDatum) => d.value.toLocaleString('en-US'))
                        }

                        bars
                            .on('mouseenter',  (event: MouseEvent, d: BarDatum) => {
                                d3.select(this).attr('fill', opt.hoverColor)
                                const [mx, my] = d3.pointer(event, containerNode)
                                tooltip
                                    .style('opacity', '1')
                                    .style('left', `${Math.min(mx + 12, totalWidth - 160)}px`)
                                    .style('top', `${Math.max(my - 36, 8)}px`)
                                    .html(`<strong>${d.label}</strong><br/>${valueCol}: ${d.value.toLocaleString('en-US')}`)
                            })
                            .on('mouseleave',  () => {
                                d3.select(this).attr('fill', opt.barColor)
                                tooltip.style('opacity', '0')
                            })

                        g.append('g')
                            .call(d3.axisLeft(yScale))
                            .selectAll('text')
                            .attr('fill', '#475569')
                            .attr('font-size', '11px')

                        g.append('g')
                            .attr('transform', `translate(0,${innerHeight})`)
                            .call(d3.axisBottom(xScale).ticks(5).tickFormat(d3.format('~s')))
                            .selectAll('text')
                            .attr('fill', '#475569')
                            .attr('font-size', '11px')
                    } else {
                        const xScale = d3.scaleBand()
                            .domain(dataset.map(d => d.label))
                            .range([0, innerWidth])
                            .padding(clampPadding)

                        const yScale = d3.scaleLinear()
                            .domain([Math.min(0, minVal), maxVal * 1.08 || 1])
                            .nice()
                            .range([innerHeight, 0])

                        // Horizontal gridlines for vertical bars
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

                        const bars = g.selectAll('rect.sgv-bar')
                            .data(dataset)
                            .enter()
                            .append('rect')
                            .attr('class', 'sgv-bar')
                            .attr('x', (d: BarDatum) => xScale(d.label))
                            .attr('y', (d: BarDatum) => yScale(Math.max(0, d.value)))
                            .attr('width', xScale.bandwidth())
                            .attr('height', (d: BarDatum) => Math.abs(yScale(d.value) - yScale(0)))
                            .attr('rx', 3)
                            .attr('fill', opt.barColor)

                        if (opt.showValues) {
                            g.selectAll('text.sgv-val')
                                .data(dataset)
                                .enter()
                                .append('text')
                                .attr('class', 'sgv-val')
                                .attr('x', (d: BarDatum) => (xScale(d.label) ?? 0) + xScale.bandwidth() / 2)
                                .attr('y', (d: BarDatum) => yScale(d.value) - 6)
                                .attr('text-anchor', 'middle')
                                .attr('fill', '#334155')
                                .attr('font-size', '11px')
                                .text((d: BarDatum) => d.value.toLocaleString('en-US'))
                        }

                        bars
                            .on('mouseenter',  (event: MouseEvent, d: BarDatum) => {
                                d3.select(this).attr('fill', opt.hoverColor)
                                const [mx, my] = d3.pointer(event, containerNode)
                                tooltip
                                    .style('opacity', '1')
                                    .style('left', `${Math.min(mx + 12, totalWidth - 160)}px`)
                                    .style('top', `${Math.max(my - 36, 8)}px`)
                                    .html(`<strong>${d.label}</strong><br/>${valueCol}: ${d.value.toLocaleString('en-US')}`)
                            })
                            .on('mouseleave',  () => {
                                d3.select(this).attr('fill', opt.barColor)
                                tooltip.style('opacity', '0')
                            })

                        const tickStride = Math.max(1, Math.ceil(dataset.length / 12))
                        const tickLabels = dataset.map(d => d.label).filter((_, idx) => idx % tickStride === 0)

                        g.append('g')
                            .attr('transform', `translate(0,${innerHeight})`)
                            .call(d3.axisBottom(xScale).tickValues(tickLabels))
                            .selectAll('text')
                            .attr('fill', '#475569')
                            .attr('font-size', '11px')

                        g.append('g')
                            .call(d3.axisLeft(yScale).ticks(5).tickFormat(d3.format('~s')))
                            .selectAll('text')
                            .attr('fill', '#475569')
                            .attr('font-size', '11px')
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
