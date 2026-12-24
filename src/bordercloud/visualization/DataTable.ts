import {
    Core,
    Chart,
    SparqlResultInterface,
    MESSAGES,
    Logger
} from '../../sgvizler'

declare let $: any

/**
 * Column style tuple indices parsed from colStyle options.
 * @readonly
 * @enum {number}
 */
enum DATATABLE_COL_OPTIONS {
    TAG,
    STYLE
}

/**
 * Interactive tabular visualization backed by DataTables.net (Bootstrap 5),
 * supporting CSV/PDF/print exports, i18n, and per-column HTML/media formatting.
 * @class bordercloud.visualization.DataTable
 * @memberof bordercloud.visualization
 */
export class DataTable extends Chart {

    public constructor () {
        super()
        this.addCss(Core.path + 'lib/datatables.net-bs5/css/dataTables.bootstrap5.min.css')
        this.addCss(Core.path + 'lib/datatables.net-responsive-bs5/css/responsive.bootstrap5.min.css')
        this.addCss(Core.path + 'lib/datatables.net-buttons-bs5/css/buttons.bootstrap5.min.css')

        const jqueryDataTables = this.addScript(Core.path + 'lib/datatables.net/js/dataTables.min.js')
        const dataTablesBs5 = this.addScript(Core.path + 'lib/datatables.net-bs5/js/dataTables.bootstrap5.min.js', jqueryDataTables)

        const dataTablesResponsive = this.addScript(Core.path + 'lib/datatables.net-responsive/js/dataTables.responsive.min.js', dataTablesBs5)
        this.addScript(Core.path + 'lib/datatables.net-responsive-bs5/js/responsive.bootstrap5.min.js', dataTablesResponsive)

        const dataTablesButtons = this.addScript(Core.path + 'lib/datatables.net-buttons/js/dataTables.buttons.min.js', dataTablesBs5)
        const buttonsBs5 = this.addScript(Core.path + 'lib/datatables.net-buttons-bs5/js/buttons.bootstrap5.min.js', dataTablesButtons)

        this.addScript(Core.path + 'lib/jszip/jszip.min.js', buttonsBs5)
        const pdfmake = this.addScript(Core.path + 'lib/pdfmake/pdfmake.min.js', buttonsBs5)
        this.addScript(Core.path + 'lib/pdfmake/vfs_fonts.js', pdfmake)
        this.addScript(Core.path + 'lib/datatables.net-buttons/js/buttons.html5.min.js', buttonsBs5)
        this.addScript(Core.path + 'lib/datatables.net-buttons/js/buttons.print.min.js', buttonsBs5)
    }

    /**
     * Parses colStyle declarations (e.g., "col1_img_max-width:250px;col0_span_color:#F00")
     * into DataTables columnDefs renderers.
     */
    private static buildColumnDefs (codeStyle: string, noCols: number): Array<any> {
        const regex = / *col([0-9]+)_([a-zA-Z]+)_([^=;\n]*) */ig
        let match: RegExpExecArray | null
        const datasetColumnsDefs: Array<any> = []
        const colOptions: string[][] = []

        for (let c = 0; c < noCols; c++) {
            colOptions[c] = ['', '']
        }

        while ((match = regex.exec(codeStyle)) !== null) {
            if (match.index === regex.lastIndex) {
                regex.lastIndex++
            }

            const optionCol = Number.parseInt(match[1], 10)
            if (Number.isNaN(optionCol) || optionCol < 0 || optionCol >= noCols) {
                continue
            }

            colOptions[optionCol][DATATABLE_COL_OPTIONS.TAG] = match[2].toLowerCase()
            colOptions[optionCol][DATATABLE_COL_OPTIONS.STYLE] += match[3] + ';'
        }

        for (let c = 0; c < noCols; c++) {
            let isModified = true
            let renderer: any

            switch (colOptions[c][DATATABLE_COL_OPTIONS.TAG]) {
                case 'img':
                    renderer = this.getFunctionColumnDefImg(colOptions[c][DATATABLE_COL_OPTIONS.STYLE])
                    break
                case 'span':
                    renderer = this.getFunctionColumnDefSpan(colOptions[c][DATATABLE_COL_OPTIONS.STYLE])
                    break
                case 'video':
                    renderer = this.getFunctionColumnDefVideo(colOptions[c][DATATABLE_COL_OPTIONS.STYLE])
                    break
                default:
                    isModified = false
                    renderer = this.getFunctionColumnDefDefault()
            }

            datasetColumnsDefs[c] = {
                targets: c,
                render: renderer,
                isModified
            }
        }

        return datasetColumnsDefs
    }

    private static getFunctionColumnDefDefault (): any {
        return (data: any) => data
    }

    private static getFunctionColumnDefImg (style: string): any {
        return (data: any) => `<img src="${data}" style="${style}"/>`
    }

    private static getFunctionColumnDefVideo (style: string): any {
        return (data: any) => {
            const value = String(data ?? '')
            if (value.includes('youtu')) {
                const embedUrl = value.replace('watch?v=', 'embed/')
                return `<iframe style="${style}" src="${embedUrl}" frameborder="0" allowfullscreen></iframe>`
            }
            if (value.includes('facebook')) {
                return `<iframe src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(value)}&show_text=0&width=560" style="border:none;overflow:hidden;${style}" scrolling="no" frameborder="0" allowfullscreen="true"></iframe>`
            }
            if (value.includes('commons.wikimedia.org')) {
                return `<video controls style="${style}"><source src="${value}"></video>`
            }
            return `<iframe style="${style}" src="${value}" frameborder="0" allowfullscreen></iframe>`
        }
    }

    private static getFunctionColumnDefSpan (style: string): any {
        return (data: any) => `<span style="${style}">${data}</span>`
    }

    public get icon (): string {
        return 'fa fa-table'
    }

    public get label (): string {
        return 'DataTable'
    }

    public get subtext (): string {
        return 'DataTable'
    }

    public get classFullName (): string {
        return 'bordercloud.visualization.DataTable'
    }

    public get tutorialFilename (): string {
        return 'tutorial-bordercloud_visualization_DataTable.html'
    }

    /**
     * Draws a DataTables-powered table from SPARQL JSON bindings.
     * Available options:
     * - 'class' :  css class (default: "table table-striped table-bordered")
     * - 'cellspacing'   : cellspacing of table  (default: "0")
     * - 'width'   :  width (default: "100%")
     * - 'colStyle'   :   (default: "")
     *
     * Example :
     * "colStyle=col2_img_max-width:250px;col2_img_border-radius:50%;col2_img_display:block;col2_img_margin:auto;col3_img_max-width:300px;col3_img_max-height:300px;col2_img_opacity:0.5"
     *     * @param {SparqlResultInterface} result
     * @returns {Promise<void>}
     */
    public draw (result: SparqlResultInterface): Promise<void> {
        const currentChart = this

        return new Promise((resolve, reject) => {
            const containerNode = document.getElementById(currentChart.container.id)
            if (!containerNode) {
                Logger.displayFeedback(currentChart.container, MESSAGES.ERROR_CHART_UNKNOWN, [currentChart.container.id])
                return resolve()
            }

            try {
                const optionsDateTime: Intl.DateTimeFormatOptions = { hour: 'numeric', minute: 'numeric', second: 'numeric' }
                const lang = currentChart.container.lang || 'en'
                const cols = result?.head?.vars ?? []
                const rows = result?.results?.bindings ?? []
                const noCols = cols.length
                const noRows = rows.length
                const idChart = `${currentChart.container.id}-datatable`

                const opt = Object.assign({
                    // CSS classes applied to the generated <table> element.
                    class: 'table table-striped table-bordered',
                    // HTML cellspacing attribute on the table.
                    cellspacing: '0',
                    // Table width (CSS length such as "100%").
                    width: '100%',
                    // Per-column rendering rules (e.g., "col1_img_max-width:250px").
                    colStyle: undefined
                }, currentChart.options)

                // Support lowercase "colstyle" for backward compatibility with older configs.
                const rawColStyle = opt.colStyle ?? (opt as any).colstyle
                const datasetColumns = cols.map((col: string) => ({ title: col.replace('_', ' ') }))
                const datasetColumnsDefs = rawColStyle !== undefined
                    ? DataTable.buildColumnDefs(String(rawColStyle), noCols)
                    : undefined

                const dataset: any[][] = []

                for (let r = 0; r < noRows; r++) {
                    const row = rows[r]
                    const datasetRow: any[] = []

                    for (let c = 0; c < noCols; c++) {
                        const cell = row?.[cols[c]]
                        if (cell === undefined) {
                            datasetRow[c] = ''
                            continue
                        }

                        const isModified = Boolean(datasetColumnsDefs?.[c]?.isModified)
                        if (!isModified) {
                            if (cell.type === 'uri') {
                                datasetRow[c] = `<a href="${cell.value}" target="_blank" rel="noopener noreferrer">${cell.value}</a>`
                            } else {
                                switch (cell.datatype) {
                                    case 'http://www.w3.org/2001/XMLSchema#dateTime':
                                        datasetRow[c] = (new Date(cell.value)).toLocaleDateString(lang, optionsDateTime)
                                        break
                                    case 'http://www.w3.org/2001/XMLSchema#date':
                                        datasetRow[c] = (new Date(cell.value)).toLocaleDateString(lang)
                                        break
                                    default:
                                        datasetRow[c] = cell.value
                                }
                            }
                        } else {
                            datasetRow[c] = cell.value
                        }
                    }

                    dataset[r] = datasetRow
                }

                const tableElement = document.createElement('table')
                tableElement.setAttribute('id', idChart)
                tableElement.setAttribute('class', String(opt.class))
                tableElement.setAttribute('cellspacing', String(opt.cellspacing))
                tableElement.setAttribute('width', String(opt.width))

                containerNode.innerHTML = ''
                containerNode.appendChild(tableElement)

                $.fn.dataTable.Buttons.defaults.dom.button.className = 'btn btn-outline-dark btn-sm'
                $(`#${idChart}`).DataTable({
                    ordering: true,
                    data: dataset,
                    columns: datasetColumns,
                    columnDefs: datasetColumnsDefs,
                    dom: "<'row'<'col'B><'col-auto'l><'col-sm-6'f>>" + "<'row'<'col-sm-12'tr>>" + "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                    buttons: [
                        {
                            extend: 'csv',
                            text: '<i class="fas fa-lg fa-file-csv align-text-bottom"></i>',
                            titleAttr: 'CSV'
                        },
                        {
                            extend: 'pdf',
                            text: '<i class="fas fa-lg fa-file-pdf align-text-bottom"></i>',
                            titleAttr: 'PDF'
                        },
                        {
                            extend: 'print',
                            text: '<i class="fas fa-lg fa-print align-text-bottom"></i>',
                            titleAttr: 'Print'
                        }
                    ],
                    language: DataTable.geti18n(lang)
                })

                resolve()
            } catch (e) {
                reject(e)
            }
        })
    }

    private static geti18n (lang: string): any {
        switch (lang) {
            case 'fr':
                return {
                    sProcessing: 'Traitement en cours...',
                    sSearch: 'Rechercher&nbsp;:',
                    sLengthMenu: 'Afficher _MENU_ &eacute;l&eacute;ments',
                    sInfo: "Affichage de l'&eacute;l&eacute;ment _START_ &agrave; _END_ sur _TOTAL_ &eacute;l&eacute;ments",
                    sInfoEmpty: "Affichage de l'&eacute;l&eacute;ment 0 &agrave; 0 sur 0 &eacute;l&eacute;ment",
                    sInfoFiltered: '(filtr&eacute; de _MAX_ &eacute;l&eacute;ments au total)',
                    sInfoPostFix: '',
                    sLoadingRecords: 'Chargement en cours...',
                    sZeroRecords: 'Aucun &eacute;l&eacute;ment &agrave; afficher',
                    sEmptyTable: 'Aucune donn&eacute;e disponible dans le tableau',
                    oPaginate: {
                        sFirst: 'Premier',
                        sPrevious: 'Pr&eacute;c&eacute;dent',
                        sNext: 'Suivant',
                        sLast: 'Dernier'
                    },
                    oAria: {
                        sSortAscending: ': activer pour trier la colonne par ordre croissant',
                        sSortDescending: ': activer pour trier la colonne par ordre d&eacute;croissant'
                    }
                }
            default:
                return {
                    sEmptyTable: 'No data available in table',
                    sInfo: 'Showing _START_ to _END_ of _TOTAL_ entries',
                    sInfoEmpty: 'Showing 0 to 0 of 0 entries',
                    sInfoFiltered: '(filtered from _MAX_ total entries)',
                    sInfoPostFix: '',
                    sInfoThousands: ',',
                    sLengthMenu: 'Show _MENU_ entries',
                    sLoadingRecords: 'Loading...',
                    sProcessing: 'Processing...',
                    sSearch: 'Search:',
                    sZeroRecords: 'No matching records found',
                    oPaginate: {
                        sFirst: 'First',
                        sLast: 'Last',
                        sNext: 'Next',
                        sPrevious: 'Previous'
                    },
                    oAria: {
                        sSortAscending: ': activate to sort column ascending',
                        sSortDescending: ': activate to sort column descending'
                    }
                }
        }
    }
}
