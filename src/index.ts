'use strict'

/** @module example */
import * as jqueryProxy from 'jquery'

// Namespace
import * as S from './sgvizler'
export const sgvizler = S

import * as bordercloudNS from './bordercloud'
export const bordercloud = bordercloudNS

import * as googleNS from './google'
export const google = googleNS

import * as d3NS from './d3'
export const d3 = d3NS

import * as leafletNS from './leaflet'
export const leaflet = leafletNS

/**
 * Todo
 * @const
 *
 */
export const VERSION: string = S.Core.VERSION

/**
 * Todo
 * @const
 */
export const HOMEPAGE: string = S.Core.HOMEPAGE

/**
 * Draws the sgvizler-containers with the given element id.
 *
 */
export function containerLoadAll () {
      S.Container.loadAllDependencies()
}

function readOptions (options: any) {
    if (options) {
        if (typeof options === 'object') {
            google.API.key = options.googleApiKey ? options.googleApiKey : ''
            leaflet.API.osmAccessToken = options.osmAccessToken ? options.osmAccessToken : ''
            if (options.path) {
                S.Core.path = options.path.endsWith('/') ? options.path :  options.path + '/'
            }else{
                S.Core.path = ''
            }
        }
    }
}

/**
 * Draws the sgvizler-containers with the given element id.
 * @param {string} elementID
 */
export function containerDraw (elementID: string,options: any): S.Logger {
   // S.Container.loadDependenciesId(elementID)
    readOptions(options)
    S.Container.drawWithElementId(elementID);
    return S.Logger
}

/**
 * Todo.
 */
export function containerDrawAll (options?: any) : S.Logger {
   // S.Container.loadAllDependencies()
    readOptions(options)
    S.Container.drawAll()
    return S.Logger
}

/**
 * Todo.
 */
export function selectDraw (elementID: string) : S.Logger {
    // S.Select.loadDependencies()
    S.Select.drawWithElementId(elementID)
    return S.Logger
}

/**
 * Todo.
 */
export function selectDrawAll () : S.Logger {
   // S.Select.loadDependencies()
    S.Select.drawAll()
    return S.Logger
}

/**
 * Todo.
 * @param {string} className
 * @param {string} pathDoc
 * @returns {string}
 */
export function getChartDoc (className: string,pathDoc?: string) {
    return S.Select.getChartDoc(className,pathDoc)
}

/**
 * Todo.
 * @param {string} className
 * @param {string} pathDoc
 * @returns {string}
 */
export function getChartOptions(elementID: string): S.Logger {
    let optionsChart = ""
    S.Container.list.forEach(
        (container) => {
            if(container.id === elementID) {
                optionsChart = container.chart.newOptionsRaw
            }
        }
    )
    return optionsChart
}

export function encodeHtml (str: string):string  {
    return S.Tools.encodeHtml(str)
}
export function decodeHtml (str: string):string  {
    return S.Tools.decodeHtml(str)
}

export function giveHTMLAndScript(idDivOfSgvizler: string,idHtmlOfSgvizler: string,idScriptOfSgvizler: string, options?: any){
    let div = document.getElementById(idDivOfSgvizler);
    let htmlDiv = document.getElementById(idHtmlOfSgvizler);
    let scriptDiv = document.getElementById(idScriptOfSgvizler);

    if(div){
        if(htmlDiv){
            htmlDiv.textContent = new XMLSerializer().serializeToString(div)
                .replace(/&#10;/g,"\n")
                .replace(/xmlns="http:\/\/www.w3.org\/1999\/xhtml"/g,"")
                .replace(/ data-/gm,"\ndata-");
        }
        if(scriptDiv){
            let script = "<script src=\"../browser/sgvizler2.js\"><\/script>\n" +
                "<script>\n" ;
            if (options) {
                script += "var options = {\n" +
                    "             googleApiKey : \"YOUR_GOOGLE_MAP_API_KEY\",\n" +
                    "             //OpenStreetMap Access Token\n" +
                    "             // https://www.mapbox.com/\n" +
                    "             osmAccessToken:  \"YOUR_OSM_ACCESS_TOKEN\"\n" +
                    "};\n";

                script += "//Draw a chart\n" +
                    "//sgvizler2.containerDraw('result',options);\n" +
                    "//or\n" +
                    "//$(\"#result\").containerchart(options);\n" +
                    "\n" +
                    "//Draw all Chart\n" +
                    "sgvizler2.containerDrawAll(options);\n";
            }else{
                script +=
                    "//Draw a chart\n" +
                    "//sgvizler2.containerDraw('"+idDivOfSgvizler+"');\n" +
                    "//or\n" +
                    "//$(\"#"+idDivOfSgvizler+"\").containerchart();\n"+
                    "\n" +
                    "//Draw all Chart\n" +
                    "sgvizler2.containerDrawAll();\n" ;
            }

            script +="<\/script>"
            scriptDiv.textContent = script;
        }
    }
}
//////
function escapeHtml(text: string): string {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function copyTextToClipboard(text: string): Promise<void> {
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        try {
            const ok = document.execCommand("copy");
            document.body.removeChild(textarea);
            ok ? resolve() : reject(new Error("execCommand copy failed"));
        } catch (err) {
            document.body.removeChild(textarea);
            reject(err);
        }
    });
}

function renderCopyButton(id: string, value: string, label: string): string {
    const encoded = encodeURIComponent(value);
    return (
        '<button type="button" class="btn btn-sm btn-outline-secondary py-0 px-2 ms-2 sgv-copy-btn" ' +
        'data-copy-target="' + escapeHtml(id) + '" ' +
        'data-copy-value="' + encoded + '" ' +
        'title="Copier ' + escapeHtml(label) + '" ' +
        'aria-label="Copier ' + escapeHtml(label) + '">' +
        '<i class="far fa-copy"></i>' +
        '</button>'
    );
}

function bindCopyButtons(container: HTMLElement) {
    container.querySelectorAll<HTMLButtonElement>(".sgv-copy-btn").forEach((btn) => {
        if (btn.dataset.bound === "1") return;
        btn.dataset.bound = "1";

        btn.addEventListener("click", async () => {
            const value = decodeURIComponent(btn.dataset.copyValue || "");
            const icon = btn.querySelector("i");
            try {
                await copyTextToClipboard(value);
                if (icon) {
                    icon.classList.remove("fa-copy");
                    icon.classList.add("fa-check", "text-success");
                }
                setTimeout(() => {
                    if (icon) {
                        icon.classList.remove("fa-check", "text-success");
                        icon.classList.add("fa-copy");
                    }
                }, 1500);
            } catch {
                if (icon) {
                    icon.classList.remove("fa-copy");
                    icon.classList.add("fa-times", "text-danger");
                }
                setTimeout(() => {
                    if (icon) {
                        icon.classList.remove("fa-times", "text-danger");
                        icon.classList.add("fa-copy");
                    }
                }, 1500);
            }
        });
    });
}

export function showTabHtmlAndScript(idDivOfSgvizler: string, options?: any) {
    const $target = $("#" + idDivOfSgvizler);
    const rawEl = $target[0];

    const query = rawEl?.getAttribute("data-sgvizler-query")?.trim() || "";
    const endpoint = rawEl?.getAttribute("data-sgvizler-endpoint") || "";
    const chart = rawEl?.getAttribute("data-sgvizler-chart") || "";
    const format =
        rawEl?.getAttribute("data-sgvizler-output-format") ||
        rawEl?.getAttribute("data-sgvizler-format") ||
        options?.format ||
        "";
    const chartOptions = rawEl?.getAttribute("data-sgvizler-chart-options") ?? null;
    const logLevel = rawEl?.getAttribute("data-sgvizler-log") || "";
    const lang = rawEl?.getAttribute("lang") || "";

    $target.before(
        '<ul class="nav nav-tabs" role="tablist" idDivOfSgvizler="' + idDivOfSgvizler + 'tab">\n' +
        '    <li class="nav-item" role="presentation">\n' +
        '        <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#' + idDivOfSgvizler + 'Tab" type="button" role="tab" aria-controls="' + idDivOfSgvizler + 'Tab" aria-selected="true">Result</button>\n' +
        '    </li>\n' +
        '    <li class="nav-item" role="presentation">\n' +
        '        <button class="nav-link" data-bs-toggle="tab" data-bs-target="#' + idDivOfSgvizler + 'metaTab" type="button" role="tab" aria-controls="' + idDivOfSgvizler + 'metaTab" aria-selected="false">SPARQL &amp; Options</button>\n' +
        '    </li>\n' +
        '    <li class="nav-item" role="presentation">\n' +
        '        <button class="nav-link" data-bs-toggle="tab" data-bs-target="#' + idDivOfSgvizler + 'htmlTab" type="button" role="tab" aria-controls="' + idDivOfSgvizler + 'htmlTab" aria-selected="false">HTML</button>\n' +
        '    </li>\n' +
        '    <li class="nav-item" role="presentation">\n' +
        '        <button class="nav-link" data-bs-toggle="tab" data-bs-target="#' + idDivOfSgvizler + 'scriptTab" type="button" role="tab" aria-controls="' + idDivOfSgvizler + 'scriptTab" aria-selected="false">Javascript</button>\n' +
        '    </li>\n' +
        '</ul>\n' +
        '<div class="tab-content">\n' +
        '    <div class="tab-pane fade show active" id="' + idDivOfSgvizler + 'Tab" role="tabpanel" aria-labelledby="' + idDivOfSgvizler + 'Tab-tab">\n' +
        '        <div id="' + idDivOfSgvizler + 'example" style="padding: 25px;"></div>\n' +
        '    </div>\n' +
        '    <div class="tab-pane fade" id="' + idDivOfSgvizler + 'metaTab" role="tabpanel" aria-labelledby="' + idDivOfSgvizler + 'metaTab-tab">\n' +
        '        <div class="bg-light" style="padding: 25px;" id="' + idDivOfSgvizler + 'Meta"></div>\n' +
        '    </div>\n' +
        '    <div class="tab-pane fade" id="' + idDivOfSgvizler + 'htmlTab" role="tabpanel" aria-labelledby="' + idDivOfSgvizler + 'htmlTab-tab">\n' +
        '        <div class="bg-light" style="padding: 25px;"><pre lang="html" id="' + idDivOfSgvizler + 'Html"></pre></div>\n' +
        '    </div>\n' +
        '    <div class="tab-pane fade" id="' + idDivOfSgvizler + 'scriptTab" role="tabpanel" aria-labelledby="' + idDivOfSgvizler + 'scriptTab-tab">\n' +
        '        <div class="bg-light" style="padding: 25px;"><pre lang="html" id="' + idDivOfSgvizler + 'Script"></pre></div>\n' +
        '    </div>\n' +
        '</div>'
    );

    const element = $target.detach();
    $("#" + idDivOfSgvizler + "example").append(element);

    const hasChartOptions = chartOptions !== null && chartOptions !== "";
    const metaHtml =
        '<div class="mb-3">' +
        '  <div class="d-flex align-items-center small text-body-secondary mb-2">' +
        '    <span><strong>Endpoint</strong> : <code>' + escapeHtml(endpoint) + '</code></span>' +
        (endpoint ? renderCopyButton(idDivOfSgvizler + "-endpoint", endpoint, "Endpoint") : "") +
        '  </div>' +
        '  <div class="d-flex align-items-center small text-body-secondary mb-2">' +
        '    <span><strong>Chart</strong> : <code>' + escapeHtml(chart) + '</code></span>' +
        (chart ? renderCopyButton(idDivOfSgvizler + "-chart", chart, "Chart") : "") +
        '  </div>' +
        (format
            ? '  <div class="d-flex align-items-center small text-body-secondary mb-2">' +
            '    <span><strong>Format</strong> : <code>' + escapeHtml(format) + '</code></span>' +
            renderCopyButton(idDivOfSgvizler + "-format", format, "Format") +
            '  </div>'
            : "") +
        (logLevel
            ? '  <div class="d-flex align-items-center small text-body-secondary mb-2">' +
            '    <span><strong>Log</strong> : <code>' + escapeHtml(logLevel) + '</code></span>' +
            renderCopyButton(idDivOfSgvizler + "-log", logLevel, "Log") +
            '  </div>'
            : "") +
        (lang
            ? '  <div class="d-flex align-items-center small text-body-secondary mb-2">' +
            '    <span><strong>Lang</strong> : <code>' + escapeHtml(lang) + '</code></span>' +
            renderCopyButton(idDivOfSgvizler + "-lang", lang, "Lang") +
            '  </div>'
            : "") +
        '  <div class="small text-body-secondary">' +
        '    <div class="d-flex align-items-center">' +
        '      <strong>Chart options</strong>' +
        (hasChartOptions ? renderCopyButton(idDivOfSgvizler + "-options", chartOptions, "Chart options") : "") +
        '    </div>' +
        (hasChartOptions
            ? '<pre class="bg-white border rounded p-2 mt-1 mb-0"><code>' + escapeHtml(chartOptions) + '</code></pre>'
            : '<div><em>(none)</em></div>') +
        '  </div>' +
        '</div>' +
        '<div>' +
        '  <div class="d-flex align-items-center small fw-semibold mb-1">' +
        '    <span>SPARQL Query</span>' +
        (query ? renderCopyButton(idDivOfSgvizler + "-query", query, "SPARQL Query") : "") +
        '  </div>' +
        '  <pre class="bg-white border rounded p-2 mb-0" style="white-space: pre-wrap;"><code>' + escapeHtml(query) + '</code></pre>' +
        '</div>';

    const metaContainer = document.getElementById(idDivOfSgvizler + "Meta");
    if (metaContainer) {
        metaContainer.innerHTML = metaHtml;
        bindCopyButtons(metaContainer);
    }

    giveHTMLAndScript(idDivOfSgvizler, idDivOfSgvizler + "Html", idDivOfSgvizler + "Script", options);
}
/////

/**
 * Todo
 * @param {string} elementID
 * @param {string} endpoint
 * @param {string} query
 * @param {string} chartName
 * @param {string} options
 * @param {string} loglevel
 * @returns {string}
 */
export function create (
    elementID: string,
    endpoint: string,
    query: string,
    chartName: string,
    options?: string,
    loglevel?: string,
    output?: string,
    method?: string,
    parameter?: string,
    lang?: string
) {
    return S.Container.create(
        elementID,
        endpoint,
        query,
        chartName,
        options,
        loglevel,
        output,
        method,
        parameter,
        lang
    )
}

/**
 * Todo
 */
declare global {
    interface JQuery<TElement> {

        /**
         * Todo selectchart
         * @param param
         * @param option
         * @returns {JQuery}
         */
        selectchart (param?: any,option?: any): JQuery<TElement>

        /**
         * todo containerchart
         * @param param
         * @param option
         * @returns {JQuery}
         */
        containerchart (param?: any,option?: any): JQuery<TElement>

    }
}

// noinspection JSPotentiallyInvalidConstructorUsage
jQuery.fn.extend(
    {
        selectchart : function (this: JQuery, param?: any,option?: any): JQuery {
            let $this = this
            let action = 'render'
            if (param) {
                if (typeof param === 'string') {
                    action = param
                } else if (typeof param === 'object') {
                    action = param.action ? param.action : action
                }
            }
            // Return the jQuery object for chaining.
            return $this.each(function (index: any,obj: any) {
                if (index >= 0 && action === 'render') {
                    if (param && typeof param === 'object') {
                        S.Select.draw(obj,param)
                    } else {
                        S.Select.draw(obj)
                    }
                }
            })
        },
        containerchart : function (this: JQuery, param?: any,option?: any): JQuery {
            let $this = this
            let action = 'render'
            if (param) {
                if (typeof param === 'string') {
                    action = param
                } else if (typeof param === 'object') {
                    action = param.action ? param.action : action
                }
            }
            // Return the jQuery object for chaining.
            return $this.each(function (index: any,obj: any) {
                if (index >= 0 && action === 'render') {
                    if (param && typeof param === 'object') {
                        readOptions(param)
                    }
                    S.Container.drawWithElementId($(obj).attr('id') as string)
                }
            })
        }
    }
)

S.Loader.detectRoot()
