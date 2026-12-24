import {
    Chart,
    SparqlResultInterface,
    Logger,
    Core
} from '../../sgvizler'

declare let d3: any

interface AreaPoint {
    rawLabel: string
    xValue: number | Date
    yValue: number
    isDate: boolean
}

/**
 * AreaChart based on D3 v7 with gradient fill, crisp stroke,
 * subtle gridlines, interactive hover tooltip, and responsive sizing.
 * @class d3.visualization.AreaChart
 * @tutorial d3_visualization_AreaChart
 * @memberof d3.visualization
 */
export class AreaChart extends Chart {

    public get icon (): string {
        return 'fas fa-chart-area'
    }

    public get label (): string {
        return 'AreaChart'
    }

    public get subtext (): string {
        return 'AreaChart'
    }

    public get classFullName (): string {
        return 'd3.visualization.AreaChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-d3_visualization_AreaChart.html'
    }

    public constructor () {
        super()
        this.addScript(Core.path + 'lib/d3/dist/d3.min.js')
    }

    private static parseXValue (raw: string): { value: number | Date; isDate: boolean } {
        const trimmed = raw.trim()

        // Four-digit year (e.g., "2020" from a SPARQL SELECT (YEAR(?date) AS ?year))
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
                    container.html('<div class="text-muted p-3">Aucune donnée SPARQL à afficher.</div>')
                    return resolve()
                }

                const xCol = cols[0]
                const yCol = cols[1]
                const points: AreaPoint[] = []

                for (const row of rows) {
                    const xRaw = row[xCol]?.value
                    const yRaw = row[yCol]?.value
                    const yNum = Number(yRaw)

                    if (xRaw === undefined || yRaw === undefined || Number.isNaN(yNum)) {
                        Logger.logSimple(`AreaChart: ligne ignorée (${xCol}=${xRaw}, ${yCol}=${yRaw})`)
                        continue
                    }

                    const parsedX = AreaChart.parseXValue(xRaw)
                    if (typeof parsedX.value === 'number' && Number.isNaN(parsedX.value)) {
                        Logger.logSimple(`AreaChart: abscisse non numérique/date (${xRaw})`)
                        continue
                    }

                    points.push({
                        rawLabel: xRaw,
                        xValue: parsedX.value,
                        yValue: yNum,
                        isDate: parsedX.isDate
                    })
                }

                if (points.length === 0) {
                    container.html('<div class="text-muted p-3">Données SPARQL incompatibles avec AreaChart.</div>')
                    return resolve()
                }

                const useTimeScale = points.every(p => p.isDate)
                if (useTimeScale) {
                    points.sort((a, b) => (a.xValue as Date).getTime() - (b.xValue as Date).getTime())
                } else {
                    points.sort((a, b) => Number(a.xValue) - Number(b.xValue))
                }

                const opt = Object.assign({
                    // Total chart height (CSS length such as "420px"); falls back to currentChart.height or "420px".
                    height: currentChart.height !== '' ? currentChart.height : '420px',
                    // Stroke color of the top area line (CSS color / hex).
                    strokeColor: '#0f766e',
                    // Top stop color of the vertical area linear gradient (CSS color / hex).
                    gradientTop: '#14b8a6',
                    // Bottom stop color of the vertical area linear gradient (CSS color / hex).
                    gradientBottom: '#ccfbf1',
                    // Chart title rendered above the plot area.
                    title: `${yCol} selon ${xCol}`
                }, currentChart.options)

                container.style('position', 'relative')
                container.selectAll('*').remove()

                const render = () => {
                    container.selectAll('svg, .sgv-d3-tooltip').remove()

                    const totalWidth = Math.max(containerNode.clientWidth || 720, 320)
                    const parsedHeight = Number.parseFloat(String(opt.height))
                    const totalHeight = Number.isFinite(parsedHeight) && String(opt.height).includes('px')
                        ? parsedHeight
                        : Math.max(containerNode.clientHeight || 380, 260)

                    // Outer margins around the plotting area (in pixels) to fit title, axes, and labels.
                    const margin = { top: 36, right: 24, bottom: 44, left: 68 }
                    const innerWidth = Math.max(totalWidth - margin.left - margin.right, 120)
                    const innerHeight = Math.max(totalHeight - margin.top - margin.bottom, 120)

                    const uid = `${currentChart.container.id}-grad`
                    const svg = container.append('svg')
                        .attr('width', totalWidth)
                        .attr('height', totalHeight)
                        .attr('viewBox', `0 0 ${totalWidth} ${totalHeight}`)
                        .style('display', 'block')
                        .style('font-family', 'system-ui, -apple-system, sans-serif')

                    const defs = svg.append('defs')
                    const grad = defs.append('linearGradient')
                        .attr('id', uid)
                        // Vertical gradient direction: top (0%) to bottom (100%).
                        .attr('x1', '0%').attr('y1', '0%')
                        .attr('x2', '0%').attr('y2', '100%')

                    grad.append('stop')
                        .attr('offset', '0%')
                        .attr('stop-color', opt.gradientTop)
                        // Semi-transparent peak fill so gridlines stay readable.
                        .attr('stop-opacity', 0.45)

                    grad.append('stop')
                        .attr('offset', '100%')
                        .attr('stop-color', opt.gradientBottom)
                        // Fade to nearly transparent at the baseline.
                        .attr('stop-opacity', 0.02)

                    // Chart title
                    svg.append('text')
                        .attr('x', margin.left)
                        .attr('y', 20)
                        .attr('fill', '#0f172a')
                        .attr('font-size', '13px')
                        .attr('font-weight', '600')
                        .text(opt.title)

                    const g = svg.append('g')
                        .attr('transform', `translate(${margin.left},${margin.top})`)

                    const xScale = useTimeScale
                        ? d3.scaleUtc()
                            .domain(d3.extent(points, (d: AreaPoint) => d.xValue as Date))
                            .range([0, innerWidth])
                        : d3.scaleLinear()
                            .domain(d3.extent(points, (d: AreaPoint) => Number(d.xValue)))
                            .nice()
                            .range([0, innerWidth])

                    const yMax = d3.max(points, (d: AreaPoint) => d.yValue) ?? 0
                    const yMin = d3.min(points, (d: AreaPoint) => d.yValue) ?? 0
                    // 8% vertical headroom so peaks do not touch the top edge.
                    const yPad = (yMax - yMin) * 0.08 || 1

                    const yScale = d3.scaleLinear()
                        // Anchor baseline at 0 when possible, or slightly below yMin with padding.
                        .domain([Math.min(0, yMin - yPad * 0.2), yMax + yPad])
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

                    // Shaded area generator
                    const areaGen = d3.area()
                        // Monotone spline prevents artificial overshoot between data points.
                        .curve(d3.curveMonotoneX)
                        .x((d: AreaPoint) => xScale(d.xValue))
                        .y0(innerHeight)
                        .y1((d: AreaPoint) => yScale(d.yValue))

                    g.append('path')
                        .datum(points)
                        .attr('fill', `url(#${uid})`)
                        .attr('d', areaGen)

                    // Top stroke generator
                    const lineGen = d3.line()
                        .curve(d3.curveMonotoneX)
                        .x((d: AreaPoint) => xScale(d.xValue))
                        .y((d: AreaPoint) => yScale(d.yValue))

                    g.append('path')
                        .datum(points)
                        .attr('fill', 'none')
                        .attr('stroke', opt.strokeColor)
                        .attr('stroke-width', 2.25)
                        .attr('d', lineGen)

                    // Axes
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
                        // SI compact formatting (e.g., 100k, 1.2M) for y-axis ticks.
                        .call(d3.axisLeft(yScale).ticks(5).tickFormat(d3.format('~s')))
                        .selectAll('text')
                        .attr('fill', '#475569')
                        .attr('font-size', '11px')

                    // Floating HTML tooltip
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

                    // Data markers and hover interactions
                    g.selectAll('circle.sgv-pt')
                        .data(points)
                        .enter()
                        .append('circle')
                        .attr('class', 'sgv-pt')
                        .attr('cx', (d: AreaPoint) => xScale(d.xValue))
                        .attr('cy', (d: AreaPoint) => yScale(d.yValue))
                        .attr('r', 3.5)
                        .attr('fill', '#ffffff')
                        .attr('stroke', opt.strokeColor)
                        .attr('stroke-width', 2)
                        .on('mouseenter',  (event: MouseEvent, d: AreaPoint) => {
                            d3.select(this).attr('r', 5.5)
                            const [mx, my] = d3.pointer(event, containerNode)
                            tooltip
                                .style('opacity', '1')
                                .style('left', `${Math.min(mx + 12, totalWidth - 160)}px`)
                                .style('top', `${Math.max(my - 36, 8)}px`)
                                .html(`<strong>${d.rawLabel}</strong><br/>${yCol} : ${d.yValue.toLocaleString('fr-FR')}`)
                        })
                        .on('mouseleave',  () => {
                            d3.select(this).attr('r', 3.5)
                            tooltip.style('opacity', '0')
                        })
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
