import {
    Chart,
    SparqlResultInterface,
    Logger,
    Core
} from '../../sgvizler'

declare let d3: any

interface BubbleDatum {
    label: string
    value: number
    secondaryValue?: number
    group?: string
}

/**
 * Packed bubble chart built with D3 v7 (d3.hierarchy + d3.pack),
 * supporting optional group coloring, secondary metric tooltips,
 * labels, and responsive resizing.
 * @class d3.visualization.BubbleChart
 * @tutorial d3_visualization_BubbleChart
 * @memberof d3.visualization
 */
export class BubbleChart extends Chart {

    public get icon (): string {
        return 'fas fa-circle-nodes'
    }

    public get label (): string {
        return 'BubbleChart'
    }

    public get subtext (): string {
        return 'BubbleChart'
    }

    public get classFullName (): string {
        return 'd3.visualization.BubbleChart'
    }

    public get tutorialFilename (): string {
        return 'tutorial-d3_visualization_BubbleChart.html'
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
                const primaryValueCol = cols[1]
                const secondaryValueCol = cols[2]
                const groupCol = cols[3]

                const opt = Object.assign({
                    // CSS width of the chart container (e.g., "100%").
                    width: currentChart.width || '100%',
                    // Total SVG height (CSS length such as "520px"); falls back to currentChart.height or "520px".
                    height: currentChart.height !== '' ? currentChart.height : '520px',
                    // Chart title rendered above the packed bubbles.
                    title: `${primaryValueCol} by ${labelCol}`,
                    // Spacing in pixels between adjacent bubbles in d3.pack().
                    bubblePadding: 4,
                    // Whether to render text labels inside bubbles large enough to fit them.
                    showLabels: true,
                    // Minimum bubble radius (in pixels) required to display its label.
                    minLabelRadius: 24,
                    // Categorical D3 color scheme name (e.g., "schemeTableau10", "schemeSet2", "schemeCategory10").
                    colorScheme: 'schemeTableau10',
                    // Fallback fill color when no group column is present.
                    defaultColor: '#2563eb'
                }, currentChart.options)

                // Deduplicate by label while keeping the first valid numeric row.
                const seen = new Set<string>()
                const dataset: BubbleDatum[] = []

                for (const row of rows) {
                    const label = row[labelCol]?.value
                    const rawPrimary = row[primaryValueCol]?.value
                    const value = Number(rawPrimary)

                    if (!label || rawPrimary === undefined || Number.isNaN(value) || value <= 0) {
                        Logger.logSimple(`BubbleChart: skipped row (${labelCol}=${label}, ${primaryValueCol}=${rawPrimary})`)
                        continue
                    }

                    if (seen.has(label)) {
                        continue
                    }
                    seen.add(label)

                    const secondaryRaw = secondaryValueCol ? row[secondaryValueCol]?.value : undefined
                    const secondaryNum = secondaryRaw !== undefined ? Number(secondaryRaw) : undefined

                    dataset.push({
                        label,
                        value,
                        secondaryValue: secondaryNum !== undefined && !Number.isNaN(secondaryNum) ? secondaryNum : undefined,
                        group: groupCol ? row[groupCol]?.value : undefined
                    })
                }

                if (dataset.length === 0) {
                    container.html('<div class="text-muted p-3">SPARQL result is not compatible with BubbleChart.</div>')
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
                        : Math.max(containerNode.clientHeight || 480, 320)

                    const titleHeight = opt.title ? 32 : 8
                    const packSize = Math.max(Math.min(totalWidth - 24, totalHeight - titleHeight - 16), 180)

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

                    const groups = Array.from(new Set(dataset.map(d => d.group).filter(Boolean))) as string[]
                    const palette = d3[opt.colorScheme] || d3.schemeTableau10
                    const colorScale = d3.scaleOrdinal().domain(groups).range(palette)

                    const root = d3.hierarchy({ children: dataset })
                        .sum((d: BubbleDatum) => d.value)
                        .sort((a: any, b: any) => (b.value ?? 0) - (a.value ?? 0))

                    const pack = d3.pack()
                        .size([packSize, packSize])
                        .padding(Number(opt.bubblePadding) || 4)

                    const leaves = pack(root).leaves()

                    const offsetX = (totalWidth - packSize) / 2
                    const offsetY = titleHeight + Math.max((totalHeight - titleHeight - packSize) / 2, 0)

                    const g = svg.append('g')
                        .attr('transform', `translate(${offsetX},${offsetY})`)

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

                    const nodes = g.selectAll('g.sgv-bubble')
                        .data(leaves)
                        .enter()
                        .append('g')
                        .attr('class', 'sgv-bubble')
                        .attr('transform', (d: any) => `translate(${d.x},${d.y})`)

                    nodes.append('circle')
                        .attr('r', (d: any) => d.r)
                        .attr('fill', (d: any) => d.data.group ? colorScale(d.data.group) : opt.defaultColor)
                        .attr('fill-opacity', 0.85)
                        .attr('stroke', '#ffffff')
                        .attr('stroke-width', 1.75)
                        .style('cursor', 'pointer')

                    if (opt.showLabels) {
                        nodes.filter((d: any) => d.r >= Number(opt.minLabelRadius))
                            .append('text')
                            .attr('text-anchor', 'middle')
                            .attr('dy', '0.35em')
                            .attr('fill', '#ffffff')
                            .attr('font-size', (d: any) => `${Math.max(10, Math.min(14, d.r / 3.2))}px`)
                            .attr('font-weight', '600')
                            .style('pointer-events', 'none')
                            .text((d: any) => {
                                const maxChars = Math.max(4, Math.floor(d.r / 4.2))
                                const txt = d.data.label as string
                                return txt.length > maxChars ? `${txt.slice(0, maxChars - 1)}…` : txt
                            })
                    }

                    nodes
                        .on('mouseenter', function (event: MouseEvent, d: any) {
                            d3.select(this).select('circle')
                                .attr('fill-opacity', 1)
                                .attr('stroke', '#0f172a')
                                .attr('stroke-width', 2.25)

                            const [mx, my] = d3.pointer(event, containerNode)
                            const lines = [
                                `<strong>${d.data.label}</strong>`,
                                `${primaryValueCol}: ${d.data.value.toLocaleString('en-US')}`
                            ]
                            if (secondaryValueCol && d.data.secondaryValue !== undefined) {
                                lines.push(`${secondaryValueCol}: ${d.data.secondaryValue.toLocaleString('en-US')}`)
                            }
                            if (d.data.group) {
                                lines.push(`${groupCol}: ${d.data.group}`)
                            }

                            tooltip
                                .style('opacity', '1')
                                .style('left', `${Math.min(mx + 14, totalWidth - 200)}px`)
                                .style('top', `${Math.max(my - 42, 8)}px`)
                                .html(lines.join('<br/>'))
                        })
                        .on('mouseleave', function () {
                            d3.select(this).select('circle')
                                .attr('fill-opacity', 0.85)
                                .attr('stroke', '#ffffff')
                                .attr('stroke-width', 1.75)
                            tooltip.style('opacity', '0')
                        })

                    // Compact legend when a group column is present
                    if (groups.length > 0) {
                        const legend = svg.append('g')
                            .attr('transform', `translate(${Math.max(totalWidth - 170, 16)}, 42)`)

                        groups.slice(0, 8).forEach((grp, idx) => {
                            const row = legend.append('g')
                                .attr('transform', `translate(0, ${idx * 20})`)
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
