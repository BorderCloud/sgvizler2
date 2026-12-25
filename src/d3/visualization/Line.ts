import {
    Chart,
    SparqlResultInterface,
    Logger,
    Core
} from '../../sgvizler'

declare let d3: any

interface LinePoint {
    rawLabel: string
    xValue: number | Date
    yValue: number
    isDate: boolean
    series: string
}

/**
 * Line chart built with D3 v7 supporting time/year or numeric x-axes,
 * optional multi-series grouping, subtle gridlines, hover tooltips,
 * and responsive resizing.
 * @class d3.visualization.Line
 * @tutorial d3_visualization_Line
 * @memberof d3.visualization
 */
export class Line extends Chart {

    public get icon (): string {
        return 'fas fa-chart-line'
    }

    public get label (): string {
        return 'Line'
    }

    public get subtext (): string {
        return 'Line'
    }

    public get classFullName (): string {
        return 'd3.visualization.Line'
    }

    public get tutorialFilename (): string {
        return 'tutorial-d3_visualization_Line.html'
    }

    public constructor () {
        super()
        this.addScript(Core.path + 'lib/d3/dist/d3.min.js')
    }

    private static parseXValue (raw: string): { value: number | Date; isDate: boolean } {
        const trimmed = raw.trim()

        // Four-digit year (e.g., "2020" from SPARQL YEAR(?date))
        if (/^-?\d{4}$/.test(trimmed)) {
            const year = Number(trimmed)
            return { value: new Date(Date.UTC(year, 0, 1)), isDate: true }
        }

        // ISO date or datetime string
        const parsedTime = Date.parse(trimmed)
        if (!Number.isNaN(parsedTime) && /[-T:]/.test(trimmed)) {
            return { value: new Date(parsedTime), isDate: true }
        }

        // Numeric value
        const num = Number(trimmed)
        if (!Number.isNaN(num)) {
            return { value: num, isDate: false }
        }

        return { value: NaN, isDate: false }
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

                const xCol = cols[0]
                const yCol = cols[1]
                const seriesCol = cols[2]

                const points: LinePoint[] = []
                for (const row of rows) {
                    const xRaw = row[xCol]?.value
                    const yRaw = row[yCol]?.value
                    const yNum = Number(yRaw)

                    if (xRaw === undefined || yRaw === undefined || Number.isNaN(yNum)) {
                        Logger.logSimple(`Line: skipped row (${xCol}=${xRaw}, ${yCol}=${yRaw})`)
                        continue
                    }

                    const parsedX = Line.parseXValue(xRaw)
                    if (typeof parsedX.value === 'number' && Number.isNaN(parsedX.value)) {
                        Logger.logSimple(`Line: non-numeric/date x value (${xRaw})`)
                        continue
                    }

                    points.push({
                        rawLabel: xRaw,
                        xValue: parsedX.value,
                        yValue: yNum,
                        isDate: parsedX.isDate,
                        series: seriesCol ? (row[seriesCol]?.value ?? yCol) : yCol
                    })
                }

                if (points.length === 0) {
                    container.html('<div class="text-muted p-3">SPARQL result is not compatible with Line.</div>')
                    return resolve()
                }

                const opt = Object.assign({
                    // CSS width applied to the chart container (e.g., "100%").
                    width: currentChart.width || '100%',
                    // Total SVG height (CSS pixel length such as "440px"); falls back to currentChart.height or "440px".
                    height: currentChart.height !== '' ? currentChart.height : '440px',
                    // Chart title rendered above the plot area.
                    title: `${yCol} over ${xCol}`,
                    // Default stroke color for single-series lines (CSS color / hex).
                    strokeColor: '#1d4ed8',
                    // Stroke width in pixels for each line path.
                    strokeWidth: 2.25,
                    // Whether to smooth lines using d3.curveMonotoneX (false for straight segments).
                    smooth: true,
                    // Whether to draw circular markers on each data point.
                    showMarkers: true,
                    // Categorical D3 palette name used when a 3rd series column is provided.
                    colorScheme: 'schemeTableau10'
                }, currentChart.options)

                const useTimeScale = points.every(p => p.isDate)
                const seriesNames = Array.from(new Set(points.map(p => p.series)))
                const isMultiSeries = Boolean(seriesCol) && seriesNames.length > 1

                const grouped: Array<{ name: string; values: LinePoint[] }> = []
                for (const entry of Array.from(d3.group(points, (d: LinePoint) => d.series))) {
                    const [name, vals] = entry as [string, LinePoint[]]
                    const sorted = [...vals].sort((a, b) => useTimeScale
                        ? (a.xValue as Date).getTime() - (b.xValue as Date).getTime()
                        : Number(a.xValue) - Number(b.xValue))
                    grouped.push({ name, values: sorted })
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
                        : Math.max(containerNode.clientHeight || 380, 260)

                    const legendHeight = isMultiSeries ? 26 : 0
                    const margin = { top: 38 + legendHeight, right: 28, bottom: 44, left: 72 }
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

                    const palette = d3[opt.colorScheme] || d3.schemeTableau10
                    const colorScale = d3.scaleOrdinal().domain(seriesNames).range(palette)
                    const getSeriesColor = (name: string) => isMultiSeries ? colorScale(name) : opt.strokeColor

                    if (isMultiSeries) {
                        const legend = svg.append('g')
                            .attr('transform', `translate(${margin.left}, 40)`)

                        let cursorX = 0
                        grouped.forEach((s) => {
                            const item = legend.append('g').attr('transform', `translate(${cursorX}, 0)`)
                            item.append('line')
                                .attr('x1', 0).attr('y1', 0)
                                .attr('x2', 16).attr('y2', 0)
                                .attr('stroke', getSeriesColor(s.name))
                                .attr('stroke-width', 2.5)
                            const txt = item.append('text')
                                .attr('x', 22).attr('y', 4)
                                .attr('fill', '#334155')
                                .attr('font-size', '11px')
                                .text(s.name)
                            const bbox = (txt.node() as SVGTextElement | null)?.getBBox()
                            cursorX += (bbox ? bbox.width + 38 : 110)
                        })
                    }

                    const g = svg.append('g')
                        .attr('transform', `translate(${margin.left},${margin.top})`)

                    const xScale = useTimeScale
                        ? d3.scaleUtc()
                            .domain(d3.extent(points, (d: LinePoint) => d.xValue as Date))
                            .range([0, innerWidth])
                        : d3.scaleLinear()
                            .domain(d3.extent(points, (d: LinePoint) => Number(d.xValue)))
                            .nice()
                            .range([0, innerWidth])

                    const yMax = d3.max(points, (d: LinePoint) => d.yValue) ?? 0
                    const yMin = d3.min(points, (d: LinePoint) => d.yValue) ?? 0
                    const yPad = (yMax - yMin) * 0.08 || 1

                    const yScale = d3.scaleLinear()
                        .domain([Math.min(0, yMin - yPad * 0.2), yMax + yPad])
                        .nice()
                        .range([innerHeight, 0])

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

                    const curve = opt.smooth ? d3.curveMonotoneX : d3.curveLinear
                    const lineGen = d3.line()
                        .curve(curve)
                        .x((d: LinePoint) => xScale(d.xValue))
                        .y((d: LinePoint) => yScale(d.yValue))

                    grouped.forEach((s) => {
                        g.append('path')
                            .datum(s.values)
                            .attr('fill', 'none')
                            .attr('stroke', getSeriesColor(s.name))
                            .attr('stroke-width', Number(opt.strokeWidth) || 2.25)
                            .attr('stroke-linejoin', 'round')
                            .attr('stroke-linecap', 'round')
                            .attr('d', lineGen)
                    })

                    const xAxis = useTimeScale
                        ? d3.axisBottom(xScale).ticks(Math.min(points.length, 8)).tickFormat(d3.utcFormat('%Y'))
                        : d3.axisBottom(xScale).ticks(6)

                    g.append('g')
                        .attr('transform', `translate(0,${innerHeight})`)
                        .call(xAxis)
                        .selectAll('text')
                        .attr('fill', '#475569')
                        .attr('font-size', '11px')

                    g.append('g')
                        .call(d3.axisLeft(yScale).ticks(5).tickFormat(d3.format('~s')))
                        .selectAll('text')
                        .attr('fill', '#475569')
                        .attr('font-size', '11px')

                    const tooltip = container.append('div')
                        .attr('class', 'sgv-d3-tooltip')
                        .style('position', 'absolute')
                        .style('pointer-events', 'none')
                        .style('opacity', '0')
                        .style('background', 'rgba(15, 23, 42, 0.95)')
                        .style('color', '#f8fafc')
                        .style('padding', '7px 10px')
                        .style('border-radius', '6px')
                        .style('font-size', '12px')
                        .style('line-height', '1.45')
                        .style('box-shadow', '0 6px 16px rgba(0,0,0,0.18)')
                        .style('transition', 'opacity 120ms ease')

                    if (opt.showMarkers) {
                        g.selectAll('circle.sgv-line-pt')
                            .data(points)
                            .enter()
                            .append('circle')
                            .attr('class', 'sgv-line-pt')
                            .attr('cx', (d: LinePoint) => xScale(d.xValue))
                            .attr('cy', (d: LinePoint) => yScale(d.yValue))
                            .attr('r', 3.5)
                            .attr('fill', '#ffffff')
                            .attr('stroke', (d: LinePoint) => getSeriesColor(d.series))
                            .attr('stroke-width', 2)
                            .on('mouseenter',  (event: MouseEvent, d: LinePoint) => {
                                d3.select(this).attr('r', 5.5)
                                const [mx, my] = d3.pointer(event, containerNode)
                                const lines = [
                                    `<strong>${d.rawLabel}</strong>`,
                                    `${yCol}: ${d.yValue.toLocaleString('en-US')}`
                                ]
                                if (isMultiSeries) {
                                    lines.splice(1, 0, `Series: ${d.series}`)
                                }
                                tooltip
                                    .style('opacity', '1')
                                    .style('left', `${Math.min(mx + 14, totalWidth - 190)}px`)
                                    .style('top', `${Math.max(my - 42, 8)}px`)
                                    .html(lines.join('<br/>'))
                            })
                            .on('mouseleave',  () => {
                                d3.select(this).attr('r', 3.5)
                                tooltip.style('opacity', '0')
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
