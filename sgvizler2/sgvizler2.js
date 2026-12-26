"use strict";
var sgvizler2 = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.ts
  var index_exports = {};
  __export(index_exports, {
    HOMEPAGE: () => HOMEPAGE,
    VERSION: () => VERSION,
    bordercloud: () => bordercloud,
    containerDraw: () => containerDraw,
    containerDrawAll: () => containerDrawAll,
    containerLoadAll: () => containerLoadAll,
    create: () => create,
    d3: () => d32,
    decodeHtml: () => decodeHtml,
    encodeHtml: () => encodeHtml,
    getChartDoc: () => getChartDoc,
    getChartOptions: () => getChartOptions,
    giveHTMLAndScript: () => giveHTMLAndScript,
    google: () => google2,
    leaflet: () => leaflet,
    selectDraw: () => selectDraw,
    selectDrawAll: () => selectDrawAll,
    sgvizler: () => sgvizler,
    showTabHtmlAndScript: () => showTabHtmlAndScript
  });

  // src/sgvizler.ts
  var sgvizler_exports = {};
  __export(sgvizler_exports, {
    CHART_PATTERN_OPTIONS: () => CHART_PATTERN_OPTIONS,
    CONTAINER_STATE: () => CONTAINER_STATE,
    Chart: () => Chart,
    Container: () => Container3,
    Core: () => Core,
    CssDependency: () => CssDependency,
    Dependency: () => Dependency3,
    EnvelopeWktLiteral: () => EnvelopeWktLiteral,
    ErrorWktLiteral: () => ErrorWktLiteral,
    LinestringWktLiteral: () => LinestringWktLiteral,
    Loader: () => Loader,
    LoadingIcon: () => LoadingIcon,
    Logger: () => Logger,
    MESSAGES: () => MESSAGES,
    Messages: () => Messages,
    MultiPolygonWktLiteral: () => MultiPolygonWktLiteral,
    PointWktLiteral: () => PointWktLiteral,
    PolygonWktLiteral: () => PolygonWktLiteral,
    Request: () => Request,
    SPARQL_RESULT: () => SPARQL_RESULT,
    ScriptDependency: () => ScriptDependency,
    Select: () => Select,
    SparqlError: () => SparqlError,
    SparqlTools: () => SparqlTools,
    Tools: () => Tools,
    WktLiteral: () => WktLiteral,
    visualization: () => visualization
  });

  // src/sgvizler/visualization.ts
  var visualization_exports = {};
  __export(visualization_exports, {
    Table: () => Table
  });

  // src/sgvizler/Chart.ts
  var CHART_PATTERN_OPTIONS = /* @__PURE__ */ ((CHART_PATTERN_OPTIONS2) => {
    CHART_PATTERN_OPTIONS2[CHART_PATTERN_OPTIONS2["EMPTY"] = 0] = "EMPTY";
    CHART_PATTERN_OPTIONS2[CHART_PATTERN_OPTIONS2["UNKNOWN"] = 1] = "UNKNOWN";
    CHART_PATTERN_OPTIONS2[CHART_PATTERN_OPTIONS2["VARIABLE"] = 2] = "VARIABLE";
    CHART_PATTERN_OPTIONS2[CHART_PATTERN_OPTIONS2["STYLE"] = 3] = "STYLE";
    CHART_PATTERN_OPTIONS2[CHART_PATTERN_OPTIONS2["CLASS"] = 4] = "CLASS";
    CHART_PATTERN_OPTIONS2[CHART_PATTERN_OPTIONS2["WIKI"] = 5] = "WIKI";
    CHART_PATTERN_OPTIONS2[CHART_PATTERN_OPTIONS2["OBJECT"] = 6] = "OBJECT";
    return CHART_PATTERN_OPTIONS2;
  })(CHART_PATTERN_OPTIONS || {});
  var Chart = class {
    /**
     * Constructor of all chart types created by
     * sgvizler.charts inherit from.
     * @memberof sgvizler.Chart
     * @constructor sgvizler.Chart
     */
    constructor() {
      /**
       * Give the options of chart
       * @property options
       * @memberof sgvizler.Chart
       * @public
       * @type {{}}
       */
      this.options = {};
      this._tabDependences = [];
      this._patternOptions = 0 /* EMPTY */;
      this._width = "";
      this._height = "";
      this._optionsRaw = "";
      this._class = "";
      this._style = "";
      this._width = "100%";
      this._isDone = false;
      let currentThis = this;
      Loader.on("loaded", () => {
        if (currentThis.container != null && !currentThis._isDone && currentThis.isLoadedAllDependencies() && currentThis._resultSparql !== null && currentThis._resultSparql !== void 0) {
          currentThis.doDraw();
        }
      });
    }
    async loadDependenciesAndDraw(result) {
      Logger.log(this.container, "Chart loaded dependencies : " + this.container.id);
      this._resultSparql = result;
      if (this.isLoadedAllDependencies()) {
        await this.doDraw();
      } else {
        await this.loadDependencies();
      }
    }
    async loadDependencies() {
      let promisesArray = [];
      for (let dep of this._tabDependences) {
        promisesArray.push(dep.load());
      }
      return Promise.all(promisesArray);
    }
    /**
     * Todo
     * @memberof sgvizler.Chart
     * @returns {CHART_PATTERN_OPTIONS}
     */
    get patternOptions() {
      return this._patternOptions;
    }
    /**
     * Todo
     * @memberof sgvizler.Chart
     * @returns {string}
     */
    get classHtml() {
      return this._class;
    }
    /**
     * Todo
     * @memberof sgvizler.Chart
     * @param {string} value
     */
    set classHtml(value) {
      this._class = value;
    }
    /**
     * Todo
     * @memberof sgvizler.Chart
     * @returns {string}
     */
    get style() {
      return this._style;
    }
    /**
     * Todo
     * @memberof sgvizler.Chart
     * @param {string} value
     */
    set style(value) {
      this._style = value;
    }
    /**
     *
     * @memberof sgvizler.Chart
     * @returns {Container}
     */
    get container() {
      return this._container;
    }
    /**
     * Todo
     * @memberof sgvizler.Chart
     * @param {Container} value
     */
    set container(value) {
      this._container = value;
    }
    /**
     * Todo
     * @memberof sgvizler.Chart
     * @returns {string}
     */
    get optionsRaw() {
      return this._optionsRaw;
    }
    /**
     * Todo
     * @memberof sgvizler.Chart
     * @param {string} value
     */
    set optionsRaw(value) {
      this._optionsRaw = value;
      this.doParseOptionsRaw();
    }
    /**
     * To read new options for interactive chart
     */
    get newOptionsRaw() {
      return this.optionsRaw;
    }
    /**
     * Todo
     * @memberof sgvizler.Chart
     * @returns {string}
     */
    get height() {
      return this._height;
    }
    /**
     * Todo
     * @memberof sgvizler.Chart
     * @param {string} value
     */
    set height(value) {
      this._height = value;
    }
    /**
     * Todo
     * @memberof sgvizler.Chart
     * @returns {string}
     */
    get width() {
      return this._width;
    }
    /**
     * Todo
     * @memberof sgvizler.Chart
     * @param {string} value
     */
    set width(value) {
      this._width = value;
    }
    /**
     * Todo
     * @memberof sgvizler.Chart
     * @returns {string}
     */
    getHTMLStyleOrClass() {
      let html = "";
      let opts = this.options;
      if (this._patternOptions === 4 /* CLASS */) {
        html = Object.keys(opts).map((property) => "${opts[property]}").join(" ");
        html = 'class="' + html + '"';
      }
      if (this._patternOptions === 3 /* STYLE */) {
        html = Object.keys(opts).map((property) => "${property}:${opts[property]}").join(";");
        html = 'style="' + html + '"';
      }
      return html;
    }
    addScript(url, loadBefore) {
      let dep = new ScriptDependency(url, loadBefore);
      this._tabDependences.push(dep);
      return dep;
    }
    addCss(url, loadBefore) {
      let dep = new CssDependency(url, loadBefore);
      this._tabDependences.push(dep);
      return dep;
    }
    isLoadedAllDependencies() {
      for (let dep of this._tabDependences) {
        if (!Loader.isLoaded(dep)) {
          return false;
        }
      }
      return true;
    }
    doDraw() {
      Logger.log(this.container, "Chart started : " + this._container.id);
      let currentThis = this;
      let isEmpty = false;
      if (currentThis._resultSparql === null || currentThis._resultSparql === void 0) {
        isEmpty = true;
      } else {
        let cols = currentThis._resultSparql.head.vars;
        let rows = currentThis._resultSparql.results.bindings;
        let noCols = cols.length;
        let noRows = rows.length;
        if (noCols === 0) {
          isEmpty = true;
        }
      }
      if (isEmpty) {
        Logger.displayFeedback(currentThis._container, 6 /* ERROR_DATA_EMPTY */);
        Logger.log(currentThis.container, "Chart finished with error : " + currentThis._container.id);
      } else {
        currentThis.draw(currentThis._resultSparql).then(
          function(valeur) {
            currentThis._isDone = true;
            Logger.log(currentThis.container, "Chart finished : " + currentThis._container.id);
            Logger.fireDoneEvent(currentThis._container);
          },
          function(error) {
            console.log(error);
            Logger.displayFeedback(currentThis._container, 3 /* ERROR_CHART */, [error]);
            Logger.log(currentThis.container, "Chart finished with error : " + currentThis._container.id);
          }
        );
      }
    }
    // noinspection JSValidateJSDoc
    // noinspection tslint
    /**
     * todo
     * @memberof sgvizler.Chart
     * @param {RegExp} patternOption
     * @param {CHART_PATTERN_OPTIONS} typePattern
     */
    execPattern(patternOption, typePattern) {
      let matchArray;
      let raw = this._optionsRaw;
      while ((matchArray = patternOption.exec(raw)) !== null) {
        Tools.assignProperty(this.options, matchArray[1], matchArray[2].trim());
        this._patternOptions = typePattern;
      }
    }
    /**
     * todo
     * @memberof sgvizler.Chart
     */
    doParseOptionsRaw() {
      let patternOption = /\|? *([^=]*) *= *([^=|]*)/iy;
      let patternStyle = /([^:]+):([^:;]+) *;?/iy;
      let patternClass = /([^ |;]+) ?/iy;
      let patternWiki = /\!? *([^=]*) *= *([^=!]*)/iy;
      let patternObject = /([^:{]+):([^:,}]+) *,?/iy;
      let raw = this._optionsRaw;
      if (raw === "") {
        this._patternOptions = 0 /* EMPTY */;
      } else {
        this._patternOptions = 1 /* UNKNOWN */;
      }
      if (this._optionsRaw.indexOf("{") === 0 && this.patternOptions === 1 /* UNKNOWN */) {
        this._patternOptions = 6 /* OBJECT */;
      }
      if (this._optionsRaw.indexOf("|") === -1 && this.patternOptions === 1 /* UNKNOWN */) {
        this.execPattern(patternWiki, 5 /* WIKI */);
      }
      if (this.patternOptions === 1 /* UNKNOWN */) {
        this.execPattern(patternOption, 2 /* VARIABLE */);
      }
      if (this.patternOptions === 1 /* UNKNOWN */) {
        this.execPattern(patternStyle, 3 /* STYLE */);
      }
      if (this.patternOptions === 1 /* UNKNOWN */) {
        let matchArray;
        let raw2 = this._optionsRaw;
        let i = 0;
        while ((matchArray = patternClass.exec(raw2)) !== null) {
          this.options["class" + i] = matchArray[2];
          this._patternOptions = 1 /* UNKNOWN */;
          i++;
        }
      }
      if (this.patternOptions === 1 /* UNKNOWN */) {
        Logger.displayFeedback(this.container, 1 /* ERROR_CHART_PATTERN_OPTION_UNKNOWN */, [this._optionsRaw]);
      } else if (this.patternOptions === 5 /* WIKI */ || this.patternOptions === 2 /* VARIABLE */ || this.patternOptions === 3 /* STYLE */) {
        if (this.options["width"] !== void 0) {
          this.width = this.options["width"];
        }
        if (this.options["height"] !== void 0) {
          this.height = this.options["height"];
        }
      }
    }
  };

  // src/sgvizler/visualization/Table.ts
  var Table = class _Table extends Chart {
    get icon() {
      return "fa fa-table";
    }
    get label() {
      return "Table";
    }
    get subtext() {
      return "simple table";
    }
    get classFullName() {
      return "sgvizler.visualization.Table";
    }
    get tutorialFilename() {
      return "tutorial-sgvizler_visualization_Table.html";
    }
    constructor() {
      super();
    }
    /**
     * Renders a standard HTML table from SPARQL bindings.
     * Available options:
     * - `headings`: boolean or `"true"` / `"false"` (default: `true`)
     * @memberOf Table
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        try {
          const opt = Object.assign({
            headings: true
          }, currentChart.options);
          const cols = result?.head?.vars ?? [];
          const rows = result?.results?.bindings ?? [];
          const showHeadings = opt.headings === true || opt.headings === "true";
          const styleOrClass = currentChart.getHTMLStyleOrClass();
          let html = `<table ${styleOrClass}>`;
          if (showHeadings && cols.length > 0) {
            html += "<thead><tr>";
            for (const col of cols) {
              html += `<th>${_Table.escapeHtml(col)}</th>`;
            }
            html += "</tr></thead>";
          }
          html += "<tbody>";
          if (rows.length === 0) {
            const colSpan = Math.max(cols.length, 1);
            html += `<tr><td colspan="${colSpan}">No results</td></tr>`;
          } else {
            for (const row of rows) {
              html += "<tr>";
              for (const col of cols) {
                const cellValue = row?.[col]?.value ?? "";
                html += `<td>${_Table.escapeHtml(String(cellValue))}</td>`;
              }
              html += "</tr>";
            }
          }
          html += "</tbody></table>";
          const container = document.getElementById(currentChart.container.id);
          if (container) {
            container.innerHTML = html;
          }
          return resolve();
        } catch (error) {
          return reject(error);
        }
      });
    }
    static escapeHtml(value) {
      return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
  };

  // src/sgvizler/Loader.ts
  var Loader = class _Loader {
    static {
      this._load = [];
    }
    static {
      this._loaded = [];
    }
    static {
      this._dependenciesToLoad = [];
    }
    static {
      this._pathScripts = "";
    }
    static {
      this._listCallEvent = [];
    }
    static on(event, fn) {
      if (event === "loaded") {
        _Loader._listCallEvent.push(fn);
      }
    }
    static detectRoot() {
      let resultXpath = document.evaluate(
        '//script[contains(@src,"sgvizler2.js")]/@src',
        document,
        null,
        XPathResult.STRING_TYPE,
        null
      );
      let srcScript = resultXpath.stringValue;
      let match = /^(.*)sgvizler2\.js$/.exec(srcScript);
      if (match) {
        _Loader._pathScripts = match[1];
      }
    }
    static isLoad(dep) {
      return _Loader._load.indexOf(dep.url) !== -1;
    }
    static isLoaded(dep) {
      return _Loader._loaded.indexOf(dep.url) !== -1;
    }
    static load(dep) {
      if (dep instanceof ScriptDependency) {
        _Loader.loadScript(dep);
      } else if (dep instanceof CssDependency) {
        _Loader.loadCss(dep);
      }
    }
    static fireEvent(event) {
      for (let call of _Loader._listCallEvent) {
        call(event);
      }
    }
    static checkDependenciesToLoad() {
      _Loader._dependenciesToLoad = _Loader._dependenciesToLoad.filter((v, i, a) => a.indexOf(v) === i);
      let len = _Loader._dependenciesToLoad.length;
      for (let i = 0; i < len; i++) {
        let dep = _Loader._dependenciesToLoad[i];
        if (dep === void 0 || _Loader.isLoaded(dep)) {
          delete this._dependenciesToLoad[i];
        }
      }
      _Loader._dependenciesToLoad.forEach((dep) => {
        if (dep instanceof ScriptDependency) {
          _Loader.loadScript(dep);
        } else if (dep instanceof ScriptDependency) {
          _Loader.loadCss(dep);
        }
      });
    }
    static getAbsoluteURL(url) {
      if (url.match(/^(\/\/|https?)/)) {
        return url;
      } else {
        return _Loader._pathScripts + url;
      }
    }
    static loadScript(dep) {
      let url = dep.url;
      return new Promise(function(resolve, reject) {
        if (dep.loadBefore && !dep.loadBefore.endDownload) {
          _Loader._dependenciesToLoad.push(dep);
          _Loader.load(dep.loadBefore);
          return resolve();
        }
        if (_Loader.isLoad(dep)) {
          return resolve();
        } else {
          _Loader._load.push(url);
        }
        Logger.logSimple("Loading : " + dep.url);
        let head = document.getElementsByTagName("head")[0];
        let script = document.createElement("script");
        script.type = "text/javascript";
        script.src = _Loader.getAbsoluteURL(url);
        script.onload = function() {
          _Loader._loaded.push(url);
          dep.callBack();
          _Loader.fireEvent("loaded");
          _Loader.checkDependenciesToLoad();
        };
        head.appendChild(script);
      });
    }
    static loadCss(dep) {
      let url = dep.url;
      return new Promise(function(resolve, reject) {
        if (dep.loadBefore && !dep.loadBefore.endDownload) {
          _Loader._dependenciesToLoad.push(dep);
          _Loader.load(dep.loadBefore);
          return resolve();
        }
        if (_Loader.isLoad(dep)) {
          return resolve();
        } else {
          _Loader._load.push(url);
        }
        let head = document.getElementsByTagName("head")[0];
        let link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = _Loader.getAbsoluteURL(url);
        link.onload = function() {
          _Loader._loaded.push(url);
          Logger.logSimple("Loaded : " + url);
          dep.callBack();
          _Loader.fireEvent("loaded");
          _Loader.checkDependenciesToLoad();
        };
        head.appendChild(link);
      });
    }
  };

  // src/sgvizler/Dependency.ts
  var Dependency3 = class {
    constructor(url, loadBefore) {
      this.url = url;
      this.loadBefore = loadBefore ? loadBefore : null;
      this.endDownload = false;
      this.startDownload = false;
    }
    load() {
      if (!this.isLoaded()) {
        this.startDownload = true;
        Logger.logSimple("Load started :" + this.url);
        Loader.load(this);
      }
    }
    isLoaded() {
      if (Loader.isLoaded(this)) {
        this.startDownload = true;
        this.endDownload = true;
      }
      return this.endDownload;
    }
    callBack() {
      this.endDownload = true;
      Logger.logSimple("Load ended :" + this.url);
    }
  };
  var ScriptDependency = class extends Dependency3 {
  };
  var CssDependency = class extends Dependency3 {
  };

  // src/sgvizler/SparqlError.ts
  var SparqlError = class {
    static getErrorMessageWithStatus200(xhr) {
      let patternWikidata = /MalformedQueryException: *(.*)/m;
      let errorWikidata = patternWikidata.exec(xhr.response);
      if (errorWikidata !== null) {
        return errorWikidata[1];
      }
      return xhr.response;
    }
    static getErrorWithOtherStatus(xhr, url) {
      let linkError = '<a href="' + url + '" target="_blank">See this error</a>';
      let message = "";
      if (xhr.status === 0) {
        if (xhr.statusText !== "") {
          message = xhr.statusText + "(" + xhr.status + ")";
        } else {
          message = "You need to allow running insecure content in your navigator or this SPARQL service doesn't exist or timed out or CORS violation or no Access-Control-Allow-Origin header set. (see console log)";
        }
      } else {
        message = xhr.statusText + "(" + xhr.status + ")";
      }
      return message + "<br/>\n" + linkError;
    }
  };

  // src/sgvizler/Select.ts
  var Select = class _Select {
    static {
      this.CLASS_NAME = "sgvizler-select";
    }
    static {
      this.classOfChartSelectedByDefault = "bordercloud.visualization.DataTable";
    }
    static {
      /**
       * Stores the charts
       */
      this.charts = [
        {
          // optgroup
          label: "bordercloud.visualization",
          charts: [
            "bordercloud.visualization.DataTable",
            "bordercloud.visualization.PivotTable"
          ]
        },
        // { // not ready
        //     // optgroup
        //     label: 'd3.visualization',
        //     charts: [
        //         /*'d3.visualization.AreaChart',
        //         'd3.visualization.BarChart',
        //         'd3.visualization.BubbleChart',
        //         'd3.visualization.ColumnChart',*/
        //         'd3.visualization.Line',
        //         'd3.visualization.Pie'
        //         /*,
        //         'd3.visualization.ScatterChart'
        //         */
        //     ]
        // },
        {
          // optgroup
          label: "leaflet.visualization",
          charts: [
            "leaflet.visualization.Map"
          ]
        },
        {
          // optgroup
          label: "google.visualization",
          charts: [
            "google.visualization.AnnotationChart",
            "google.visualization.AreaChart",
            "google.visualization.BarChart",
            "google.visualization.BubbleChart",
            "google.visualization.Calendar",
            "google.visualization.CandlestickChart",
            "google.visualization.ColumnChart",
            "google.visualization.ComboChart",
            "google.visualization.GeoChart",
            "google.visualization.Histogram",
            "google.visualization.IntervalChart",
            "google.visualization.LineChart",
            "google.visualization.Map",
            // 'google.visualization.OrgChart',
            "google.visualization.Pie",
            "google.visualization.ScatterChart",
            "google.visualization.SteppedAreaChart",
            "google.visualization.Table",
            "google.visualization.Trendline",
            "google.visualization.Timeline",
            "google.visualization.TreeMap"
          ]
        },
        {
          // optgroup
          label: "sgvizler.visualization",
          charts: [
            "sgvizler.visualization.Table"
          ]
        }
      ];
    }
    /**
     *
     * @param {string} elementID
     * @returns {Promise<void>}
     */
    static async drawWithElementId(elementID) {
      let element = document.getElementById(elementID);
      if (element) {
        await _Select.draw(element);
      }
    }
    /**
     *
     * @param {Element} element
     * @param options
     * @returns {Promise<void>}
     */
    static async draw(element, options) {
      let nodesOption = _Select.getSelectOptions(options);
      for (let node of nodesOption) {
        element.appendChild(node.cloneNode(true));
      }
    }
    /**
     * todo
     */
    static drawAll() {
      let nodesOption = _Select.getSelectOptions();
      let nodesSnapshot = document.evaluate(
        "//select[contains(@class, '" + _Select.CLASS_NAME + "')]",
        document,
        null,
        XPathResult.UNORDERED_NODE_SNAPSHOT_TYPE,
        null
      );
      for (let i = 0; i < nodesSnapshot.snapshotLength; i++) {
        for (let node of nodesOption) {
          nodesSnapshot.snapshotItem(i).appendChild(node.cloneNode(true));
        }
      }
    }
    /**
     * Build url of chart's doc
     * @param {string} classFullName
     * @param {string} pathDoc
     * @returns {string} absolute or relative URL
     */
    static getChartDoc(classFullName, pathDoc) {
      let chartClass = Tools.getObjectByPath(classFullName);
      let path = "";
      if (pathDoc !== void 0) {
        path = pathDoc;
      } else {
        path = Core.DOCPATH;
      }
      return path + chartClass.tutorialFilename;
    }
    static getSelectOptions(options) {
      let chartClass;
      let nodeOption;
      let nodeOptgroup;
      let attrLabel;
      let attrValue;
      let attrIcon;
      let attrSub;
      let attrSelected;
      let nodes = [];
      let classSelected = options && options.selected ? options.selected : this.classOfChartSelectedByDefault;
      for (let optgroup of this.charts) {
        nodeOptgroup = document.createElement("optgroup");
        attrLabel = document.createAttribute("label");
        attrLabel.value = optgroup.label;
        nodeOptgroup.setAttributeNode(attrLabel);
        for (let chart of optgroup.charts) {
          chartClass = Tools.getObjectByPath(chart);
          nodeOption = document.createElement("option");
          attrIcon = document.createAttribute("data-icon");
          attrIcon.value = chartClass.icon;
          attrSub = document.createAttribute("data-subtext");
          if (options.subtext === "classFullName") {
            attrSub.value = chartClass.classFullName;
          } else {
            attrSub.value = chartClass.subtext;
          }
          attrValue = document.createAttribute("value");
          attrValue.value = chartClass.classFullName;
          if (classSelected === chart) {
            attrSelected = document.createAttribute("selected");
            nodeOption.setAttributeNode(attrSelected);
          }
          nodeOption.text = chartClass.label;
          nodeOption.setAttributeNode(attrIcon);
          nodeOption.setAttributeNode(attrSub);
          nodeOption.setAttributeNode(attrValue);
          nodeOptgroup.appendChild(nodeOption);
        }
        nodes.push(nodeOptgroup);
      }
      return nodes;
    }
  };

  // src/sgvizler/Messages.ts
  var MESSAGES = /* @__PURE__ */ ((MESSAGES2) => {
    MESSAGES2[MESSAGES2["ERROR_CHART_UNKNOWN"] = 0] = "ERROR_CHART_UNKNOWN";
    MESSAGES2[MESSAGES2["ERROR_CHART_PATTERN_OPTION_UNKNOWN"] = 1] = "ERROR_CHART_PATTERN_OPTION_UNKNOWN";
    MESSAGES2[MESSAGES2["ERROR_REQUEST"] = 2] = "ERROR_REQUEST";
    MESSAGES2[MESSAGES2["ERROR_CHART"] = 3] = "ERROR_CHART";
    MESSAGES2[MESSAGES2["ERROR_DEPENDENCIES"] = 4] = "ERROR_DEPENDENCIES";
    MESSAGES2[MESSAGES2["ERROR_ENDPOINT_FORGOT"] = 5] = "ERROR_ENDPOINT_FORGOT";
    MESSAGES2[MESSAGES2["ERROR_DATA_EMPTY"] = 6] = "ERROR_DATA_EMPTY";
    MESSAGES2[MESSAGES2["ERROR_DATA_NOROW"] = 7] = "ERROR_DATA_NOROW";
    return MESSAGES2;
  })(MESSAGES || {});
  var Messages = class {
    static get(id, args) {
      let message = "";
      switch (id) {
        case 0 /* ERROR_CHART_UNKNOWN */:
          message = "The chart $0 does not exist.";
          break;
        case 1 /* ERROR_CHART_PATTERN_OPTION_UNKNOWN */:
          message = "The pattern of chart options is unknown : '$0'Use 'variable1=value1|variable1=value1' or for style 'width:100%;font:red;' or 'class1 class2'";
          break;
        case 2 /* ERROR_REQUEST */:
          message = "Sorry, the sparql server sent an error. </br> $0";
          break;
        case 3 /* ERROR_CHART */:
          message = "Sorry, the chart sent an error. </br> $0";
          break;
        case 4 /* ERROR_DEPENDENCIES */:
          message = "The chart dependencies sent an error. </br> $0";
          break;
        case 5 /* ERROR_ENDPOINT_FORGOT */:
          message = "The endpoint of Sparql service is forgotten (data-sgvizler-endpoint).";
          break;
        case 6 /* ERROR_DATA_EMPTY */:
          message = "The resquest sent null.";
          break;
        case 7 /* ERROR_DATA_NOROW */:
          message = "The resquest sent no row.";
          break;
      }
      if (args) {
        for (let i = 0, len = args.length; i < len; i++) {
          message = message.replace("$" + i, args[i]);
        }
      }
      return message;
    }
  };

  // src/sgvizler/Tools.ts
  var Tools = class _Tools {
    // noinspection JSValidateJSDoc
    /**
     * Gets the object located at `path` from `object`. `path`
     * is given in dot notation.
     * Search in first in the library and after in window object
     * @param {string} path
     * @param object
     * @returns { any }  or undefined
     */
    static getObjectByPath(path, object) {
      let i;
      let len;
      let segments = path.split(".");
      let cursor = object || index_exports;
      for (i = 0, len = segments.length; i < len; i += 1) {
        if (cursor === void 0) {
          break;
        }
        if (i < len - 1) {
          cursor = cursor[segments[i]];
        } else {
          try {
            cursor = new cursor[segments[i]]();
          } catch (e) {
            cursor = void 0;
          }
        }
      }
      if (cursor === void 0 && !object) {
        cursor = this.getObjectByPath(path, window);
      }
      return cursor;
    }
    static assignProperty(obj, path, value) {
      return _Tools.assignJSON(obj, _Tools.getJSONByPath(path, value));
    }
    // public static escapeHtml (str: string): string {
    //     let text = document.createTextNode(str)
    //     let div = document.createElement('div')
    //     div.appendChild(text)
    //     return div.innerHTML
    // }
    // public static decodeHtml (html: string): any {
    // //     let element = document.createElement('div')
    // //     element.innerHTML = html
    // //     return element.textContent
    // // }
    // // function decodeHTMLEntities(text) {
    // }
    static encodeHtml(str) {
      let buf = [];
      for (let i = str.length - 1; i >= 0; i--) {
        switch (str[i]) {
          case "&":
            buf.unshift("&amp;");
            break;
          case '"':
            buf.unshift("&quot;");
            break;
          case "'":
            buf.unshift("&apos;");
            break;
          case "<":
            buf.unshift("&lt;");
            break;
          case ">":
            buf.unshift("&gt;");
            break;
          // case '':
          //     buf.unshift(['&#', str.charCodeAt(i), ';'].join(''))
          //     break;
          default:
            buf.unshift(str[i]);
        }
      }
      return buf.join("");
    }
    static decodeHtml(str) {
      let text = str.replace(/&#(\d+);/g, function(match, dec) {
        return String.fromCharCode(dec);
      });
      text = text.replace(/(?:[^\S\r\n]|\u00a0)/g, function(match, dec) {
        return " ";
      });
      return text;
    }
    static getJSONByPath(path, value) {
      let json = "";
      let propertyName = "";
      let nextPath = "";
      if (path.length === 0 || !value) {
        return json;
      }
      let positionDot = path.search(/\./);
      if (positionDot === -1) {
        propertyName = path.trim();
        if (Number.isNaN(Number(value))) {
          let valueBoolean = _Tools.convertToBoolean(value);
          if (valueBoolean === void 0) {
            let str = JSON.stringify(String(value));
            str = str.substring(1, str.length - 1);
            json = '{"' + propertyName + '":"' + str + '"}';
          } else {
            json = '{"' + propertyName + '":' + value + "}";
          }
        } else {
          json = '{"' + propertyName + '":' + value + "}";
        }
      } else {
        propertyName = path.substring(0, positionDot);
        nextPath = path.substring(positionDot + 1, path.length);
        json = '{"' + propertyName.trim() + '": ' + _Tools.getJSONByPath(nextPath, value) + " }";
      }
      return json;
    }
    static assignJSON(obj, json) {
      _Tools.mergeInObject(obj, JSON.parse(json));
      return obj;
    }
    static convertToBoolean(input) {
      if (input.length <= 5) {
        try {
          return JSON.parse(input);
        } catch (e) {
          return void 0;
        }
      }
      return void 0;
    }
    // Convert to typescript : https://github.com/gmasmejean/recursiveAssign/blob/master/index.js
    static assign(ref, key, value) {
      if (_Tools.isPlainObject(value)) {
        if (!_Tools.isPlainObject(ref[key])) {
          ref[key] = {};
        }
        _Tools.mergeInObject(ref[key], value);
      } else {
        ref[key] = value;
      }
    }
    static mergeInObject(dest, data) {
      Object.keys(data).forEach((key) => {
        _Tools.assign(dest, key, data[key]);
      });
    }
    static isPlainObject(o) {
      return o !== void 0 && o.constructor !== void 0 && o.constructor.prototype === Object.prototype;
    }
    static sizeConvertInteger(x) {
      var val = x;
      if (typeof x !== "number") {
        val = parseInt(x.replace("px", ""), 10);
      }
      if (isNaN(val)) {
        return null;
      }
      return val;
    }
  };

  // src/sgvizler/Logger.ts
  var Logger = class _Logger {
    //Callback
    static done(callback) {
      this._doneCallEvent = callback;
      return this;
    }
    static fireDoneEvent(container) {
      container.loadingIcon.hide();
      if (this._doneCallEvent) {
        this._doneCallEvent(container.id);
      }
    }
    static fail(callback) {
      this._failCallEvent = callback;
      return this;
    }
    static fireFailEvent(container) {
      container.loadingIcon.hide();
      if (this._failCallEvent) {
        this._failCallEvent(container.id);
      }
    }
    static {
      /**
       * The timestamp for the load start of the current running
       * version of sgvizler. Used to calculate time elapse of
       * future events.
       */
      this._startTime = Date.now();
    }
    /**
     * Logs a message.
     * @method log
     * @protected
     * @param {string} message The message to log.
     */
    static log(container, message) {
      if (container.loglevel === 2) {
        console.log(this.elapsedTime() + "s: " + message);
      }
    }
    static logSimple(message) {
      console.log(this.elapsedTime() + "s: " + message);
    }
    /**
     * Todo
     * @param {Container} container
     * @param {MESSAGES} messageName
     * @param {Array<string>} args
     */
    static displayFeedback(container, messageName, args) {
      let message = Messages.get(messageName, args);
      if (container.loglevel === 2) {
        if (message) {
          let obj = document.getElementById(container.id);
          if (obj) {
            obj.innerHTML = "<p style='color:red'>" + message + "</p>";
          }
        }
      }
      _Logger.fireFailEvent(container);
    }
    /**
     * @method timeElapsed
     * @private
     * @return {number} The number of seconds elapsed since
     * this sgvizler got loaded.
     */
    static elapsedTime() {
      return (Date.now() - this._startTime) / 1e3;
    }
  };

  // src/sgvizler/Core.ts
  var Core = class {
    /**
     * todo
     * @returns {string}
     */
    static get path() {
      return this._path;
    }
    /**
     * todo
     * @param {string} value
     */
    static set path(value) {
      this._path = value;
    }
    static {
      /**
       * The version number of this sgvizler2.
       * @static
       * @readonly
       * @type {string} VERSION
       */
      this.VERSION = "0.0";
    }
    static {
      /**
       * sgvizler2's homepage.
       * @static
       * @readonly
       * @type {string} HOMEPAGE
       */
      this.HOMEPAGE = "https://bordercloud.github.io/sgvizler2/index.html";
    }
    static {
      /**
       * sgvizler2's docs path
       * @static
       * @readonly
       * @type {string} DOCPATH
       */
      this.DOCPATH = "https://bordercloud.github.io/sgvizler2/";
    }
    static {
      this._path = "";
    }
  };

  // src/sgvizler/SparqlTools.ts
  var SPARQL_RESULT = /* @__PURE__ */ ((SPARQL_RESULT2) => {
    SPARQL_RESULT2[SPARQL_RESULT2["xml"] = 0] = "xml";
    SPARQL_RESULT2[SPARQL_RESULT2["json"] = 1] = "json";
    SPARQL_RESULT2[SPARQL_RESULT2["jsonp"] = 2] = "jsonp";
    return SPARQL_RESULT2;
  })(SPARQL_RESULT || {});
  var SparqlTools = class {
    static getOutputLabel(id) {
      let str = "";
      switch (id) {
        case 0 /* xml */:
          str = "xml";
          break;
        case 1 /* json */:
          str = "json";
          break;
        case 2 /* jsonp */:
          str = "jsonp";
          break;
      }
      return str;
    }
    static getXMLHttpRequestResponseType(id) {
      let type = "";
      switch (id) {
        case 0 /* xml */:
          type = "";
          break;
        case 1 /* json */:
        case 2 /* jsonp */:
          type = "json";
          break;
      }
      return type;
    }
    static getHeaderAccept(id) {
      let str = "";
      switch (id) {
        case 0 /* xml */:
          str = "application/sparql-results+xml";
          break;
        case 1 /* json */:
        case 2 /* jsonp */:
          str = "application/sparql-results+json";
          break;
      }
      return str;
    }
    static convertString(label) {
      let result = 1 /* json */;
      switch (label) {
        case "xml":
          result = 0 /* xml */;
          break;
        case "json":
          result = 1 /* json */;
          break;
        case "jsonp":
          result = 2 /* jsonp */;
          break;
      }
      return result;
    }
  };

  // src/sgvizler/Request.ts
  var Request = class {
    constructor() {
      this._query = "";
      this._endpoint = "";
      this._endpointOutputFormat = 1 /* json */;
      this._method = "GET";
      this._queryParameter = "query";
      this.listeners = {};
    }
    // private _endpointResultsUrlPart: string
    // // private _chartPathFunction: string
    // private _endpointURL: string
    /**
     *
     * @returns {string}
     */
    get method() {
      return this._method;
    }
    /**
     *
     * @param {string} value
     */
    set method(value) {
      this._method = value;
    }
    /**
     *
     * @returns {Container}
     */
    get container() {
      return this._container;
    }
    /**
     *
     * @param {Container} value
     */
    set container(value) {
      this._container = value;
    }
    /**
     * Get query string.
     * @method query
     * @public
     * @return {string}
     */
    get query() {
      return this._query;
    }
    /**
     * Set query string.
     * @method query
     * @public
     * @chainable
     * @param value
     */
    set query(value) {
      this._query = value;
    }
    /**
     * Get endpoint URL.
     * @method endpointURL
     * @public
     * @return {string}
     */
    get endpoint() {
      return this._endpoint;
    }
    /**
     * Set endpoint URL.
     * @method endpointURL
     * @public
     * @chainable
     * @example
     *     sgvizler.endpointURL('http://sparql.dbpedia.org');
     *   sets this Query object's endpoint to DBpedia.
     * @param value
     */
    set endpoint(value) {
      this._endpoint = value;
    }
    /**
     * Get endpoint output format.
     * @method endpointOutputFormat
     * @public
     * @return {string}
     */
    get endpointOutputFormat() {
      return this._endpointOutputFormat;
    }
    /**
     * Set endpoint output format. Legal values are `'xml'`,
     * `'json'`, `'jsonp'`.
     * @method endpointOutputFormat
     * @public
     * @chainable
     * @param value
     */
    set endpointOutputFormat(value) {
      this._endpointOutputFormat = value;
    }
    /**
     * todo
     * @returns {string}
     */
    get queryParameter() {
      return this._queryParameter;
    }
    /**
     * todo
     * @param {string} value
     */
    set queryParameter(value) {
      this._queryParameter = value;
    }
    sendRequest() {
      let myRequest = this;
      return new Promise(function(resolve, reject) {
        let xhr = new XMLHttpRequest();
        let data;
        let url = myRequest.endpoint;
        if (myRequest.method.toLowerCase() === "get") {
          url += "?" + myRequest.queryParameter + "=" + encodeURIComponent(myRequest.query) + "&output=" + SparqlTools.getOutputLabel(myRequest.endpointOutputFormat);
        } else {
          data = myRequest.queryParameter + "=" + encodeURIComponent(myRequest.query);
        }
        xhr.open(myRequest.method, url, true);
        xhr.setRequestHeader("Accept", SparqlTools.getHeaderAccept(myRequest.endpointOutputFormat));
        xhr.onprogress = function(oEvent) {
          if (oEvent.lengthComputable) {
            let percentComplete = oEvent.loaded / oEvent.total * 100;
            console.log("onprogress" + percentComplete);
          } else {
          }
        };
        xhr.onload = function(options) {
          if (xhr.readyState === XMLHttpRequest.DONE) {
            if (xhr.status === 200) {
              resolve(JSON.parse(xhr.response));
            } else {
              reject(SparqlError.getErrorMessageWithStatus200(xhr));
            }
          }
        };
        xhr.onerror = () => reject(SparqlError.getErrorWithOtherStatus(xhr, url));
        if (data) {
          xhr.setRequestHeader("content-type", "application/x-www-form-urlencoded");
          xhr.send(data);
        } else {
          xhr.send();
        }
      });
    }
  };

  // src/sgvizler/Container.ts
  var CONTAINER_STATE = /* @__PURE__ */ ((CONTAINER_STATE2) => {
    CONTAINER_STATE2[CONTAINER_STATE2["FAILED"] = 0] = "FAILED";
    CONTAINER_STATE2[CONTAINER_STATE2["LOADED"] = 1] = "LOADED";
    CONTAINER_STATE2[CONTAINER_STATE2["LOADING"] = 2] = "LOADING";
    return CONTAINER_STATE2;
  })(CONTAINER_STATE || {});
  var Container3 = class _Container {
    /**
     * Collects values designated for sgvizler in the given.
     * See also property PREFIX.
     * @param {string} elementID The ID for which the attributes should be collected.
     */
    constructor(elementID) {
      this._lang = "en";
      this._chartOptions = "";
      this._chartName = "";
      this._loglevel = 0;
      this._id = "";
      let element = document.getElementById(elementID);
      if (element === null) {
        throw new Error("elementID unknown : " + elementID);
      }
      let self = _Container;
      this._state = 2 /* LOADING */;
      let elmAttrs = element.attributes;
      if (elmAttrs[self.LANG]) {
        this._lang = elmAttrs[self.LANG].value;
      }
      if (elmAttrs[self.LOG_LEVEL_ATTRIBUTE_NAME]) {
        this._loglevel = parseInt(elmAttrs[self.LOG_LEVEL_ATTRIBUTE_NAME].value, 10);
      }
      if (elmAttrs[self.CHART_ATTRIBUTE_NAME]) {
        this._chartName = elmAttrs[self.CHART_ATTRIBUTE_NAME].value;
        switch (this._chartName) {
          case "google.visualization.AnnotatedTimeLine":
          case "google.visualization.Gauge":
          case "google.visualization.ImageSparkLine":
          case "google.visualization.MotionChart":
          case "sgvizler.visualization.D3ForceGraph":
          case 'sgvizler.visualization.DefList"':
          case "sgvizler.visualization.DraculaGraph":
          case "sgvizler.visualization.List":
          case "sgvizler.visualization.Text":
          case "sgvizler.visualization.MapWKT": {
            console.warn("Sgvizler2 : " + this._chartName + " is deprecated. Please choose another chart.");
            this._chartName = "bordercloud.visualization.DataTable";
            break;
          }
          case "sgvizler.visualization.Map": {
            console.warn("Sgvizler2 : " + this._chartName + " is obsolete. Please choose leaflet.visualization.Map or another chart.");
            this._chartName = "leaflet.visualization.Map";
            break;
          }
          case "google.visualization.GeoMap": {
            console.warn("Sgvizler2 : " + this._chartName + " is obsolete. Please choose google.visualization.Map or another chart.");
            this._chartName = "google.visualization.Map";
            break;
          }
          case "google.visualization.PieChart": {
            console.warn("Sgvizler2 : " + this._chartName + " is obsolete. Please choose google.visualization.Pie or another chart.");
            this._chartName = "google.visualization.Pie";
            break;
          }
        }
      }
      if (elmAttrs[self.CHART_OPTION_ATTRIBUTE_NAME]) {
        this._chartOptions = Tools.decodeHtml(elmAttrs[self.CHART_OPTION_ATTRIBUTE_NAME].value);
      }
      let request = new Request();
      request.container = this;
      this._id = elementID;
      if (elmAttrs[self.QUERY_ATTRIBUTE_NAME]) {
        request.query = Tools.decodeHtml(elmAttrs[self.QUERY_ATTRIBUTE_NAME].value);
      }
      if (elmAttrs[self.ENDPOINT_ATTRIBUTE_NAME]) {
        request.endpoint = Tools.decodeHtml(elmAttrs[self.ENDPOINT_ATTRIBUTE_NAME].value);
      } else {
        this._state = 0 /* FAILED */;
        Logger.displayFeedback(this, 5 /* ERROR_ENDPOINT_FORGOT */);
        return;
      }
      if (elmAttrs[self.OUTPUT_FORMAT_ATTRIBUTE_NAME]) {
        request.endpointOutputFormat = SparqlTools.convertString(elmAttrs[self.OUTPUT_FORMAT_ATTRIBUTE_NAME].value);
      }
      if (elmAttrs[self.OUTPUT_METHOD_ATTRIBUTE_NAME]) {
        request.method = elmAttrs[self.OUTPUT_METHOD_ATTRIBUTE_NAME].value;
      }
      if (elmAttrs[self.QUERY_PARAMETER_ATTRIBUTE_NAME]) {
        request.queryParameter = elmAttrs[self.QUERY_PARAMETER_ATTRIBUTE_NAME].value;
      }
      this._request = request;
      let chart = Tools.getObjectByPath(this.chartName);
      if (chart === void 0) {
        this._state = 0 /* FAILED */;
        Logger.displayFeedback(this, 0 /* ERROR_CHART_UNKNOWN */, [this.chartName]);
      } else {
        chart.container = this;
        try {
          let element2 = $("#" + elementID);
          let widthCss = element2.css("width");
          let heightCss = element2.css("height");
          if (widthCss !== null) {
            chart.width = widthCss;
          }
          if (heightCss !== null && heightCss !== "0px") {
            chart.height = heightCss;
          }
        } catch (e) {
        }
        chart.optionsRaw = this._chartOptions;
        this._chart = chart;
      }
      this.saveRefOfContainer();
    }
    static {
      this.list = [];
    }
    static {
      this.LANG = "lang";
    }
    static {
      this.PREFIX = "data-sgvizler-";
    }
    static {
      this.QUERY_ATTRIBUTE_NAME = _Container.PREFIX + "query";
    }
    static {
      this.ENDPOINT_ATTRIBUTE_NAME = _Container.PREFIX + "endpoint";
    }
    static {
      this.OUTPUT_FORMAT_ATTRIBUTE_NAME = _Container.PREFIX + "endpoint-output-format";
    }
    static {
      this.QUERY_PARAMETER_ATTRIBUTE_NAME = _Container.PREFIX + "endpoint-query-parameter";
    }
    static {
      this.OUTPUT_METHOD_ATTRIBUTE_NAME = _Container.PREFIX + "endpoint-method";
    }
    static {
      this.CHART_ATTRIBUTE_NAME = _Container.PREFIX + "chart";
    }
    static {
      this.CHART_OPTION_ATTRIBUTE_NAME = _Container.PREFIX + "chart-options";
    }
    static {
      this.LOG_LEVEL_ATTRIBUTE_NAME = _Container.PREFIX + "log";
    }
    /**
     * Save the reference of container
     */
    saveRefOfContainer() {
      let index = -1;
      let len = _Container.list.length;
      for (let i = 0; i < len; i++) {
        let dep = _Container.list[i];
        if (this.id === _Container.list[i].id) {
          index = i;
        }
      }
      if (index != -1) {
        _Container.list[index] = this;
      } else {
        _Container.list.push(this);
      }
    }
    /**
     * Draws the sgvizler-containers with the given element id.
     * @method containerDraw
     * @param {string} elementID
     * @param options
     * @returns {Promise<void>}
     */
    static async drawWithElementId(elementID, options) {
      let container = new _Container(elementID);
      container._loadingIcon = new LoadingIcon(container);
      container.loadingIcon.show();
      Logger.log(container, "drawing id: " + elementID);
      await container.draw();
    }
    // noinspection JSValidateJSDoc
    /**
     * Draws all sgvizler-containers on page.
     * @returns {Promise<any>}
     */
    static drawAll() {
      let promisesArray = [];
      let ids = [];
      let iterator = document.evaluate(
        "//div[@" + _Container.PREFIX + "query]/@id",
        document,
        null,
        XPathResult.ANY_TYPE,
        null
      );
      let thisNode = iterator.iterateNext();
      while (thisNode) {
        ids.push(thisNode.value);
        thisNode = iterator.iterateNext();
      }
      for (let id of ids) {
        promisesArray.push(_Container.drawWithElementId(id));
      }
      return Promise.all(promisesArray);
    }
    static async loadDependenciesId(elementID, options) {
      let container = new _Container(elementID);
      Logger.log(container, "Load dependencies id: " + elementID);
      await container.loadDependencies();
    }
    static loadAllDependencies() {
      let promisesArray = [];
      let ids = [];
      let iterator = document.evaluate(
        "//div[@" + _Container.PREFIX + "query]/@id",
        document,
        null,
        XPathResult.ANY_TYPE,
        null
      );
      let thisNode = iterator.iterateNext();
      while (thisNode) {
        ids.push(thisNode.value);
        thisNode = iterator.iterateNext();
      }
      for (let id of ids) {
        promisesArray.push(_Container.loadDependenciesId(id));
      }
      return Promise.all(promisesArray);
    }
    /**
     *
     * @param {string} elementID
     * @param {string} endpoint
     * @param {string} query
     * @param {string} chartName
     * @param {string} options
     * @param {string} loglevel
     * @returns {string}
     */
    static create(elementID, endpoint, query, chartName, options, loglevel, output, method, parameter, lang) {
      let element = document.getElementById(elementID);
      if (element === null) {
        throw new Error("elementID unknown : " + elementID);
      }
      let self = _Container;
      let attrQuery = document.createAttribute(self.QUERY_ATTRIBUTE_NAME);
      let attrEndpoint = document.createAttribute(self.ENDPOINT_ATTRIBUTE_NAME);
      let attrChart = document.createAttribute(self.CHART_ATTRIBUTE_NAME);
      attrQuery.value = query;
      attrEndpoint.value = endpoint;
      attrChart.value = chartName;
      element.setAttributeNode(attrQuery);
      element.setAttributeNode(attrEndpoint);
      element.setAttributeNode(attrChart);
      if (options) {
        let attrOptions = document.createAttribute(self.CHART_OPTION_ATTRIBUTE_NAME);
        attrOptions.value = options;
        element.setAttributeNode(attrOptions);
      }
      if (loglevel) {
        let attrLevel = document.createAttribute(self.LOG_LEVEL_ATTRIBUTE_NAME);
        attrLevel.value = loglevel;
        element.setAttributeNode(attrLevel);
      }
      if (output) {
        let attrOutput = document.createAttribute(self.OUTPUT_FORMAT_ATTRIBUTE_NAME);
        attrOutput.value = output;
        element.setAttributeNode(attrOutput);
      }
      if (method) {
        let attrMethod = document.createAttribute(self.OUTPUT_METHOD_ATTRIBUTE_NAME);
        attrMethod.value = method;
        element.setAttributeNode(attrMethod);
      }
      if (parameter) {
        let attrQueryAttribut = document.createAttribute(self.QUERY_PARAMETER_ATTRIBUTE_NAME);
        attrQueryAttribut.value = parameter;
        element.setAttributeNode(attrQueryAttribut);
      }
      if (lang) {
        let attrQueryAttribut = document.createAttribute(self.LANG);
        attrQueryAttribut.value = lang;
        element.setAttributeNode(attrQueryAttribut);
      }
      return element.innerHTML;
    }
    /**
     *
     * @returns {string}
     */
    get id() {
      return this._id;
    }
    /**
     *
     * @returns {string}
     */
    get lang() {
      return this._lang;
    }
    /**
     * Get the name of chart object.
     * @returns {string}
     */
    get chartName() {
      return this._chartName;
    }
    /**
     * Get the loading icon of container.
     * @returns {string}
     */
    get loadingIcon() {
      return this._loadingIcon;
    }
    ///////////////////////////////////// OPTIONS
    /**
     *
     * @returns {string}
     */
    get chartOptions() {
      return this._chartOptions;
    }
    /**
     *
     * @returns {Chart}
     */
    get chart() {
      return this._chart;
    }
    /**
     *
     * @returns {Request}
     */
    get request() {
      return this._request;
    }
    /**
     *
     * @returns {number}
     */
    get loglevel() {
      return this._loglevel;
    }
    /**
     *
     * @returns {Promise<void>}
     */
    async draw() {
      let sparqlResult;
      if (this._state === 0 /* FAILED */) {
        return;
      }
      try {
        sparqlResult = await this.request.sendRequest();
      } catch (error) {
        console.log(error);
        Logger.displayFeedback(this, 2 /* ERROR_REQUEST */, [String(error)]);
        this._state = 0 /* FAILED */;
      }
      if (this._state === 0 /* FAILED */) {
        return;
      }
      let sparqlResultI = sparqlResult;
      if (sparqlResultI.head === void 0) {
        console.log(sparqlResultI);
        Logger.displayFeedback(this, 3 /* ERROR_CHART */, ["ERROR_head_undefined"]);
        this._state = 0 /* FAILED */;
      }
      try {
        this._chart.loadDependenciesAndDraw(sparqlResultI);
      } catch (error) {
        console.log(error);
        Logger.displayFeedback(this, 3 /* ERROR_CHART */, [String(error)]);
        this._state = 0 /* FAILED */;
      }
    }
    async loadDependencies() {
      try {
        await this._chart.loadDependencies();
      } catch (error) {
        console.log(error);
        Logger.displayFeedback(this, 4 /* ERROR_DEPENDENCIES */, [String(error)]);
        this._state = 0 /* FAILED */;
      }
    }
  };

  // src/sgvizler/LoadingIcon.ts
  var LoadingIcon = class _LoadingIcon {
    constructor(container) {
      this._rotation = 0;
      this._container = container;
    }
    static {
      this._imgWait = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEEAAABBCAYAAACO98lFAAAAAXNSR0IArs4c6QAAAAZiS0dEAP8A/wD/oL2nkwAAAAlwSFlzAAAOxAAADsQBlSsOGwAAAAd0SU1FB9sGDRIEDlVx9CwAAA9ASURBVHja7Vt7dFXVnf6+fW5yc0lCSICQF+j4FkWFaFFSGZlplUDRmemCjuNyqp2po85gRZAQxMXVqiSAxpHWTl0dx+k4dsRHfRWsj+IDSuvioSJWK4MP4JIAIZD3fe1v/rj3hiTcc27AhC7Xmp2VtXLv2edk729/v9e39yFOYFvw8/NyzUgzxTHmTgteSva9LgAEYIWnTVx14c59HzbM2d011OPiiQKgZs2k74OsIXFqarKCRByB4qjPwjYLu2xF9dZffKVBuOGnlVmF4/Q4wDlg30lmailQJK1uajz43ceu/6x7KMZohhqEwnF6lOQc4tgASKwQKUgk54wpKVq34Ofn5X7lmHD7mguqHOOs13EA0J8REAnqvU7bOnnVjB3hrwwTDMx4ajBWikya0vkBFtz21fIJQZhFF1d2AMgZlMEKEIEOa4tXzdi6f7CG6Tuemw7dXnyqMb5zSZXSKFcwEUItiuMLmfbtw5e1NSdBsHgpUiYnewmhiwQWEaLA4QBKQTh0iQzpmmXCLHJpHgMw80/ChI6akmoZPkDyFEgOAAOSkARCACzEuIAPBd2Tv2zvs6l7Z6+GU9hSaQCgpbCbuR0dZnTxiLNgzI0O8H2QxkIyGYAQJCO2RKyddP/MrZ+fMBDaakqnGgcrAH4NSq4aXQYrCSSVSAb2Avb+eFfnfxQ0tB70DqOYT+JmCmNthlBKAVa6sn7GlhdPiGNsqy39oTF8VUoAAAKuAABA8loiJKKUMCt9gdzP22tLr3W75ZF/2hytr95c19raPd5Sa6FEaHRlAwGCM/p///LwYNGgM6F9cUkdYWpSq3t88S01GVLEY9HOznmFDx465HXLopcn3QPwDjc/kXSQH9VN33w2AKwrCZ6c7cPvSRbDAqJ+K+Ffo3vwwjQEu4+bCe21pcsoU9N7dY/P4MjEL0DguqycwHsHa8rGed1SN33LEgn3pJKldEwQcFbqs9+H+0kWQxAMAHKKIf4nqwIfv116Z+VxgdBeM2YCgRp4UPK4MTEc5zfY2Hxb0VivfvXVm++E9EI6JiQYAty8+py85FcVqYTiCL0JQ44zPt+m9WXBK4+dCca8qtQKDnZLRJIyv9+/qWVRycmeXWOcay3a+rMhBUx+IKcIACzwm3QZ1pHp8LkN5XfdNGAQ2haV3ExyDDUAFhzVR50SmiU1WalJwEFAnX1rZRJWIlnsM+a/113mnqvUz9r8haH9katZ+KIBAOiORB5EXBaC0jk9URDVsG508LSMIGy6AVkGvFoD8QOS1NNHj8iqWnF7cVT2QnZFJ3Z3RSfGIvELbcROjktTBbtA0NsSoGRuQWHKRVNK/93TP1RvXSzgcDqziMbYDgDf2HffPhn8ovfq92eOIf1+P9ZljA5ttSWjCfMxiULPyYMk1S7wJ3n3hRYeizVsugFZZxWW3QdH11EYCZJRiytG1IVecdciKheAWNEfhrrpm02SX9gwNnguwW1yC3mCEiDp9im7gitdmUCrkkwAJJIEPR2O85xjBQAALnwE0bz60O3Rzq7TrXgLADjAXV73xOJ4iVBH7xAJKZICAACqdgU/sMDb9KjCIAjCtasr5gXcfYLjTHBdfAACCdlVucv2zi6qD33xpXSGBw8dyq8L/ShqO4pInNlaW3yJW9/mA82fCdjbO0SC3Hp0cRFfmqkclTChzBaM9nCMttTTZogVucsabxnMYDGi7nBLZyw63sCpd+uTVJS29GWCPSoihPaYDQLCGUI0Sc50BUEWXe61gNYcD/0H0opX7G8E47Nba0sv9SicXlFvJoiv9e8zGrAAdmQMasQ33X0CuNPFF9hY1P7LUEoPeffta4rGw5+6rmAMm4xSKhOabVQf9e+zH9tF4UCGqAYC4131hO5wZFtOINsSTIBjJRhSsgtHrGxKO8B1COZkVdhppKkieAak0QIFqygMPgft1ojMq9N2BzOu0KrlB0Nu1zqdtk+HsSBRg0DvLr9qayg9YxCjJwsIQWNcQWiJNR8oU+lmAReBCfuRxa/y6hr7hJQNZcHL6aAa4BUAzgacI0MgQYvfw8HTsTh+YyLdn0Qca18trCn4Zkv9YW8hCtYVoHd2tC+6uDI5kfgPPKYZ8KoLmfAp7a4gnL4K4QPzIn8dCPg3Ahgrq4aVdXsXpK6/XX7XbMfoISuMAuijTRpUTwxGxNr49Nf2mDeDCNrBNJea8ZX5FGCBp+ur39uerk8LCk05OWYARd3nnvLaqIbmPQD6VHlvld1Z5RhnOYUpsIQRhISulNCBBYp6Yc+uw387Bw1DsmMUz8VZJBAJq9Y17Fbk+iCckkkqkrT+mDTG9RXBFSTnEvD3ejh7pHCQApZU7QreO5SO06GulOVPGq7a4upbylUw0y117lPuxOLPDAiEdaODef4cPippNhN075dSSAmfoYeqQkMLwOzV52STLK+r3nyddw7gnXlCEMFQuNv5ZCAg0O/nawAmE1RadAlKerQqFPwBhridnJczNhrDAq8+G8qDfyFiPC3kyobEmNdOOxQ8lBGEDRV3vShiMvvV5UfCJijwvardS/8BQ98IdXfcP2v7Ae8+XOwJQGLo4a6OrgUZ9YTfli9tIDGTaWrzpGcFQMStvocT07Ri5vZGrw5vjQ1eRQd/6e5Vkax9MD1dmO4DwobiJafKmJukjJRaNTUU3OI1sPkvVo66LHh8mzvH0taVByt84C+RjrWpEtoBYfXgpbuDb2QUVZjt+xkBPz0oJWH/QYtFnjF9zcTqLEbibwQRG0oAVmO24yfX9Ew2vRhJWd0/ZU9wXkZ57a2S4HiQl8HNDHrSTj0zKxTsdLt+23PnjgXN+XXf2tYy1CworzjnFRET3FhgAWuhB6r2BD2dag9dHR9udKVUXyY873U9K8f/kOJ2SEPmGsz1F1SMfIXkVPQ33eRnKx2itdd9PXT38wOV3AnhokwsAIBYGOtdzeDlSXMozYhFo01DBcDrI+8oL6gYtYvA1D6KUW8ByOLNaBhjq0J3Px8EzK55CHgJuj4AWD9qYR7IwkwsgNA8bX+wPd2lhc+fmU9wJYgmOv5BT51fLawpGJYbqIV4Kwl/QkIGQPVsDUh6XMJPq0JL1wPA/ltHlQ4LZP8boAsuuoSfHJzc9e2i+pbDaUHo9jvZAavAkY1yV3/wB9dAnZV7GYCxkD63XeHBKJ6Y9P7l2cACEf9M0pc68ZVUe0Sx0UoPh3i4Yc7uI3VLa23+SIfZOwXkMHHOZVw2A/8FtFzp6hMGOK5mD8NalNQhHRPIcd3eC91QNqzskVBnplX3+wPlxnACqYkCDIEfJ8o1tcqyScZ+GrfxD/48dO+u9MPJawCQw5QylkjzZzXPLRo+ctXB1qNAcDr8ceUp5mkNFgAxIt2lBc+eV0xwSnL9hikeDrg9pqAoeiaArV4gJBOawwA+BPDksVKovab4fILXJpM79hZK/cP8lwD49VGOsetQcxctWyGv7XAB0NlpK7xA1rwjIqhGMDsr3z11dSJtC0vPHirH2VZbMhrG96ZSKX5PoksmNB9bnjY6zMCqMBx84bXrlNyaLF4/amF+Guv9Ts8BLdL4yEluz2nsbNwBB0uGrtDgMyQKiIQ0eLSXMT73jFF4yjXz6i1S+nKm9k+PjVBgE2dTQAEErnF7xOmrEAa4o7227OPWhaPOHKzJH543vKh9cenLBC/tYwb9ywixyRWEqt3Bx5UpWSKhLDOrj1PJio2xlD+1V5jcGJnuVTes3RG6m9Qpji/7/bba0h9+WQDaa8ZMcAJ570O8Qm4mndpAstEPPWsHWc1ThoOHFL79Yllw2JGbfIUUsnqn6wDwtcmT7nB7xpynEEdcfwUg25BL2mpL97UtLpvbNr9k/PbZyB5Q3TAbTsei0RPba0t/Rsd5n0A5k+Kwqz0DkYIV+z9JG4t7pLRRC/MZGPYu4/wzOB5FFPRA1a7gfAC4fU3l5YZYQ/ZIzonjNMBOG2m/YPlVH7e5rmBt2ZMk5vR6cjuAZgDvWqtXrNUWY7GzMdx0OMcHM4xFo3z+7AmOeAXI6aQqBA7rOUaQYSddssvzljXWeDLh6weWtzGO+V4AQBAtb3u99I6TEv847mPCCHpFEgDEKSY79xue4ml3+02SmqSUJ2cehHEAryLNjx3H2WiynabSvLLuokBZZ05Ozhc+ml/R8BYSZwAcxl5e21NYlGICVmYspQFgSij4nJWu8XSSBgg4Wd9L/GniQnobEvifXiAUNLQe7O6OVEJoPhLPk6ffiJ4TCV/2vIxICnw2f1njgQGBAABf3x18QlbzRYWPAuNIwXJaMvB3gUdvmgiSAfIXra38tdcARzU077GMzRJxqLcDGzRZSgCFMLsitwLpF9U1va3aE3xAMVwKYVtPxFDyJ7HFnTxbbFoARdLEa8Ypgbi8Zs0kz43c4cv2bbSKTAbwvz0nZAcFAImSYvH4ZbkPHtibUVRJy4i9wU1Tdi89z1pcJ2inqDZL2yHZUES4BwA6aRsBhtOdKTKp9xUM6xeuraz1BuLAHw8fwHmA3ukj6h43AgDBGGD/sWB50+8yVmoD1vNKgidnmZj/tZDvk97bbDUvT/ojwdNd/Ggq/SCsXgq3h7/bMGf7Qc+4v7js7wSsMsCxn1Dt2URGMxj/Tt59Ta8PqFz9sm3R2klBgUu9Xu+xvU6nCvamfXtbHnvs+s/CbnaaqANK74Uw1xC5Ak3yQGgmG4hL2NDZGptZ/PD+9gHX7F+2LXz+zHzjz2vNzNDEUf0kTE2S1hnLjaI+iMftLphom8KOXfk37+9L3XNoUUGhg5zLaZzplKYBPOmoUSdywU9l8cu49GTB8sZ3jlm4GBw2VD4B4uqBm2wvM0kmWLZ3OBSeiu2PXr/y79/v6H3fphuQddqI0vMdg5No6Fdcu9tauCmTRnFCQLhtzfkTs+n8TkQWMUgnYaUdHWqtXDVjRyuGsA3aO1APzHhvq4Bn3U6fHrtzl0Celsu8IgxxG9QXweqrt1xtpY2DBQSklg6x4ysFAgCwjdWw+kOmFzcysYAgLdkwmC98DblPSBM2Hwd5Te9JDSTFSx4XDAu8a3n15mU4AW1IXwlc9NKkShg+QeKMxIsa6cFIfU8BlniHscjVdd/athMnqJ2QF8Zr1kysFnmjEU6HYTGs8kBkAYiBbBO0D8JHhH2orvrdN3CCG0/kP7t59Tl52cNz8n2RaE5cPsdhLG7khNvDkdaH52xvx/+3P137P1CQBU4FOFvrAAAAAElFTkSuQmCC";
    }
    show() {
      let currentLoadingcon = this;
      let obj = document.getElementById(this._container.id);
      if (obj) {
        obj.innerHTML = "<canvas class='imageWait' style='position: relative;top: 50%;left: 50%;transform: translate(-50%, -50%);margin:100px auto;'></canvas>";
        let canvas = obj.getElementsByTagName("canvas")[0];
        let width = Tools.sizeConvertInteger(this._container.chart.width);
        let height = Tools.sizeConvertInteger(this._container.chart.height);
        canvas.setAttribute("width", width ? this._container.chart.width : "100");
        canvas.setAttribute("height", height ? this._container.chart.height : "100");
        var image = new Image();
        image.onload = function() {
          currentLoadingcon._processusWaiting = setInterval(function() {
            let ctx = canvas.getContext("2d");
            if (ctx) {
              let xcenter = ctx.canvas.width / 2, ycenter = ctx.canvas.height / 2, sourceWidth = 65, sourceHeight = 65;
              ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
              ctx.save();
              ctx.translate(xcenter, ycenter);
              currentLoadingcon._rotation += 2;
              ctx.rotate(currentLoadingcon._rotation * Math.PI / 64);
              ctx.drawImage(image, -sourceWidth / 2, -sourceHeight / 2);
              ctx.restore();
            }
          }, 20);
        };
        image.src = _LoadingIcon._imgWait;
      }
    }
    hide() {
      let obj = document.getElementById(this._container.id);
      if (obj) {
        let canvas = obj.getElementsByTagName("canvas")[0];
        if (canvas) {
          canvas.style.display = "none";
        }
      }
      clearInterval(this._processusWaiting);
    }
  };

  // src/sgvizler/WktLiteral.ts
  var WktLiteral = class {
    constructor(spatialReferenceSystem) {
      this.spatialReferenceSystem = spatialReferenceSystem ?? "http://www.wikidata.org/entity/Q42274";
    }
    static create(raw) {
      try {
        const regexPoint = /^(?:\s*<([^>]+)>\s+)?Point\s*\(([^\s]+) +([^\s]+)\)$/i;
        const resultPoint = raw.match(regexPoint);
        if (resultPoint != null) {
          return new PointWktLiteral(resultPoint[2], resultPoint[3], resultPoint[1]);
        }
        const regexLinestring = /^(?:\s*<([^>]+)>\s+)?Linestring\s*\((.+)\)$/i;
        const regexLonLatList = /([^\s,]+?)\s+([^\s,]+)/g;
        const resultLinestring = raw.match(regexLinestring);
        if (resultLinestring != null) {
          let resultLinestringList = resultLinestring[2].matchAll(regexLonLatList);
          const line = new LinestringWktLiteral(resultLinestring[1]);
          for (const match of resultLinestringList) {
            line.push(new PointWktLiteral(match[1], match[2], resultLinestring[1]));
          }
          return line;
        }
        const regexEnvelope = /^(?:\s*<([^>]+)>\s+)?Envelope\s*\(\s*([^\s,]+)\s*,\s*([^\s]+)\s*,\s*([^\s]+)\s*,\s*([^\s]+)\s*\)$/i;
        const resultEnvelope = raw.match(regexEnvelope);
        if (resultEnvelope != null) {
          return new EnvelopeWktLiteral(resultEnvelope[2], resultEnvelope[3], resultEnvelope[4], resultEnvelope[5], resultEnvelope[1]);
        }
        const regexPolygon = /^(?:\s*<([^>]+)>\s+)?Polygon\s*\(\(([^\(\)]+)\)\)$/i;
        const resultPolygon = raw.match(regexPolygon);
        if (resultPolygon != null) {
          let resultPolygonList = resultPolygon[2].matchAll(regexLonLatList);
          const polygon = new PolygonWktLiteral(resultPolygon[1]);
          for (const match of resultPolygonList) {
            polygon.push(new PointWktLiteral(match[1], match[2], resultPolygon[1]));
          }
          return polygon;
        }
        const regexMultiPolygon = /^(?:\s*<([^>]+)>\s+)?(?:MULTI)?POLYGON\s*\((.+)\)$/i;
        const regexPolygonList = /\(\(?(.+?)\)\)?/g;
        const resultMultiPolygon = raw.match(regexMultiPolygon);
        if (resultMultiPolygon != null) {
          let resultPolygonList = resultMultiPolygon[2].matchAll(regexPolygonList);
          const multipolygon = new MultiPolygonWktLiteral(resultMultiPolygon[1]);
          for (const matchPolygon of resultPolygonList) {
            let resultPointList = matchPolygon[1].matchAll(regexLonLatList);
            let polygon = new PolygonWktLiteral(resultMultiPolygon[1]);
            for (const match of resultPointList) {
              polygon.push(new PointWktLiteral(match[1], match[2], resultMultiPolygon[1]));
            }
            multipolygon.push(polygon);
          }
          return multipolygon;
        }
      } catch (e) {
        if (e instanceof ErrorWktLiteral) {
          throw new ErrorWktLiteral("Parsing error. " + e.message + ": " + raw);
        } else {
          throw e;
        }
      }
      throw new ErrorWktLiteral("Parsing error. Unknown syntax: " + raw);
    }
    static getNumber(value, parameterName) {
      if (typeof value === "number") {
        return value;
      } else {
        const valueNumber = parseFloat(value);
        if (!isNaN(valueNumber)) {
          return valueNumber;
        } else {
          throw new ErrorWktLiteral("Value " + value + " of " + parameterName + " is not a number");
        }
      }
    }
  };
  var PointWktLiteral = class _PointWktLiteral extends WktLiteral {
    constructor(long, lat, spatialReferenceSystem) {
      super(spatialReferenceSystem);
      this.long = WktLiteral.getNumber(long, "Point:longitude");
      this.lat = WktLiteral.getNumber(lat, "Point:latitude");
    }
    equals(obj) {
      if (obj instanceof _PointWktLiteral) {
        const p = obj;
        if (p.long === this.long && p.lat === this.lat) {
          return true;
        }
      }
      return false;
    }
  };
  var LinestringWktLiteral = class extends WktLiteral {
    constructor() {
      super(...arguments);
      this.points = [];
    }
    push(pointWktLiteral) {
      this.points.push(pointWktLiteral);
    }
  };
  var EnvelopeWktLiteral = class extends WktLiteral {
    constructor(minLong, maxLong, maxLat, minLat, spatialReferenceSystem) {
      super(spatialReferenceSystem);
      this.minLong = WktLiteral.getNumber(minLong, "Envelope:minLong");
      this.maxLong = WktLiteral.getNumber(maxLong, "Envelope:maxLong");
      this.maxLat = WktLiteral.getNumber(maxLat, "Envelope:maxLat");
      this.minLat = WktLiteral.getNumber(minLat, "Envelope:minLat");
    }
  };
  var PolygonWktLiteral = class extends WktLiteral {
    constructor() {
      super(...arguments);
      this.points = [];
    }
    push(pointWktLiteral) {
      this.points.push(pointWktLiteral);
    }
  };
  var MultiPolygonWktLiteral = class extends WktLiteral {
    constructor() {
      super(...arguments);
      this.polygons = [];
    }
    push(polygonWktLiteral) {
      this.polygons.push(polygonWktLiteral);
    }
  };
  var ErrorWktLiteral = class extends Error {
  };

  // src/sgvizler.ts
  var visualization = visualization_exports;

  // src/bordercloud.ts
  var bordercloud_exports = {};
  __export(bordercloud_exports, {
    visualization: () => visualization2
  });

  // src/bordercloud/visualization.ts
  var visualization_exports2 = {};
  __export(visualization_exports2, {
    DataTable: () => DataTable,
    PivotTable: () => PivotTable
  });

  // src/bordercloud/visualization/DataTable.ts
  var DataTable = class _DataTable extends Chart {
    constructor() {
      super();
      this.addCss(Core.path + "lib/datatables.net-bs5/css/dataTables.bootstrap5.min.css");
      this.addCss(Core.path + "lib/datatables.net-responsive-bs5/css/responsive.bootstrap5.min.css");
      this.addCss(Core.path + "lib/datatables.net-buttons-bs5/css/buttons.bootstrap5.min.css");
      const jqueryDataTables = this.addScript(Core.path + "lib/datatables.net/js/dataTables.min.js");
      const dataTablesBs5 = this.addScript(Core.path + "lib/datatables.net-bs5/js/dataTables.bootstrap5.min.js", jqueryDataTables);
      const dataTablesResponsive = this.addScript(Core.path + "lib/datatables.net-responsive/js/dataTables.responsive.min.js", dataTablesBs5);
      this.addScript(Core.path + "lib/datatables.net-responsive-bs5/js/responsive.bootstrap5.min.js", dataTablesResponsive);
      const dataTablesButtons = this.addScript(Core.path + "lib/datatables.net-buttons/js/dataTables.buttons.min.js", dataTablesBs5);
      const buttonsBs5 = this.addScript(Core.path + "lib/datatables.net-buttons-bs5/js/buttons.bootstrap5.min.js", dataTablesButtons);
      this.addScript(Core.path + "lib/jszip/jszip.min.js", buttonsBs5);
      const pdfmake = this.addScript(Core.path + "lib/pdfmake/pdfmake.min.js", buttonsBs5);
      this.addScript(Core.path + "lib/pdfmake/vfs_fonts.js", pdfmake);
      this.addScript(Core.path + "lib/datatables.net-buttons/js/buttons.html5.min.js", buttonsBs5);
      this.addScript(Core.path + "lib/datatables.net-buttons/js/buttons.print.min.js", buttonsBs5);
    }
    /**
     * Parses colStyle declarations (e.g., "col1_img_max-width:250px;col0_span_color:#F00")
     * into DataTables columnDefs renderers.
     */
    static buildColumnDefs(codeStyle, noCols) {
      const regex = / *col([0-9]+)_([a-zA-Z]+)_([^=;\n]*) */ig;
      let match;
      const datasetColumnsDefs = [];
      const colOptions = [];
      for (let c = 0; c < noCols; c++) {
        colOptions[c] = ["", ""];
      }
      while ((match = regex.exec(codeStyle)) !== null) {
        if (match.index === regex.lastIndex) {
          regex.lastIndex++;
        }
        const optionCol = Number.parseInt(match[1], 10);
        if (Number.isNaN(optionCol) || optionCol < 0 || optionCol >= noCols) {
          continue;
        }
        colOptions[optionCol][0 /* TAG */] = match[2].toLowerCase();
        colOptions[optionCol][1 /* STYLE */] += match[3] + ";";
      }
      for (let c = 0; c < noCols; c++) {
        let isModified = true;
        let renderer;
        switch (colOptions[c][0 /* TAG */]) {
          case "img":
            renderer = this.getFunctionColumnDefImg(colOptions[c][1 /* STYLE */]);
            break;
          case "span":
            renderer = this.getFunctionColumnDefSpan(colOptions[c][1 /* STYLE */]);
            break;
          case "video":
            renderer = this.getFunctionColumnDefVideo(colOptions[c][1 /* STYLE */]);
            break;
          default:
            isModified = false;
            renderer = this.getFunctionColumnDefDefault();
        }
        datasetColumnsDefs[c] = {
          targets: c,
          render: renderer,
          isModified
        };
      }
      return datasetColumnsDefs;
    }
    static getFunctionColumnDefDefault() {
      return (data) => data;
    }
    static getFunctionColumnDefImg(style) {
      return (data) => `<img src="${data}" style="${style}"/>`;
    }
    static getFunctionColumnDefVideo(style) {
      return (data) => {
        const value = String(data ?? "");
        if (value.includes("youtu")) {
          const embedUrl = value.replace("watch?v=", "embed/");
          return `<iframe style="${style}" src="${embedUrl}" frameborder="0" allowfullscreen></iframe>`;
        }
        if (value.includes("facebook")) {
          return `<iframe src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(value)}&show_text=0&width=560" style="border:none;overflow:hidden;${style}" scrolling="no" frameborder="0" allowfullscreen="true"></iframe>`;
        }
        if (value.includes("commons.wikimedia.org")) {
          return `<video controls style="${style}"><source src="${value}"></video>`;
        }
        return `<iframe style="${style}" src="${value}" frameborder="0" allowfullscreen></iframe>`;
      };
    }
    static getFunctionColumnDefSpan(style) {
      return (data) => `<span style="${style}">${data}</span>`;
    }
    get icon() {
      return "fa fa-table";
    }
    get label() {
      return "DataTable";
    }
    get subtext() {
      return "DataTable";
    }
    get classFullName() {
      return "bordercloud.visualization.DataTable";
    }
    get tutorialFilename() {
      return "tutorial-bordercloud_visualization_DataTable.html";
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
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          Logger.displayFeedback(currentChart.container, 0 /* ERROR_CHART_UNKNOWN */, [currentChart.container.id]);
          return resolve();
        }
        try {
          const optionsDateTime = { hour: "numeric", minute: "numeric", second: "numeric" };
          const lang = currentChart.container.lang || "en";
          const cols = result?.head?.vars ?? [];
          const rows = result?.results?.bindings ?? [];
          const noCols = cols.length;
          const noRows = rows.length;
          const idChart = `${currentChart.container.id}-datatable`;
          const opt = Object.assign({
            // CSS classes applied to the generated <table> element.
            class: "table table-striped table-bordered",
            // HTML cellspacing attribute on the table.
            cellspacing: "0",
            // Table width (CSS length such as "100%").
            width: "100%",
            // Per-column rendering rules (e.g., "col1_img_max-width:250px").
            colStyle: void 0
          }, currentChart.options);
          const rawColStyle = opt.colStyle ?? opt.colstyle;
          const datasetColumns = cols.map((col) => ({ title: col.replace("_", " ") }));
          const datasetColumnsDefs = rawColStyle !== void 0 ? _DataTable.buildColumnDefs(String(rawColStyle), noCols) : void 0;
          const dataset = [];
          for (let r = 0; r < noRows; r++) {
            const row = rows[r];
            const datasetRow = [];
            for (let c = 0; c < noCols; c++) {
              const cell = row?.[cols[c]];
              if (cell === void 0) {
                datasetRow[c] = "";
                continue;
              }
              const isModified = Boolean(datasetColumnsDefs?.[c]?.isModified);
              if (!isModified) {
                if (cell.type === "uri") {
                  datasetRow[c] = `<a href="${cell.value}" target="_blank" rel="noopener noreferrer">${cell.value}</a>`;
                } else {
                  switch (cell.datatype) {
                    case "http://www.w3.org/2001/XMLSchema#dateTime":
                      datasetRow[c] = new Date(cell.value).toLocaleDateString(lang, optionsDateTime);
                      break;
                    case "http://www.w3.org/2001/XMLSchema#date":
                      datasetRow[c] = new Date(cell.value).toLocaleDateString(lang);
                      break;
                    default:
                      datasetRow[c] = cell.value;
                  }
                }
              } else {
                datasetRow[c] = cell.value;
              }
            }
            dataset[r] = datasetRow;
          }
          const tableElement = document.createElement("table");
          tableElement.setAttribute("id", idChart);
          tableElement.setAttribute("class", String(opt.class));
          tableElement.setAttribute("cellspacing", String(opt.cellspacing));
          tableElement.setAttribute("width", String(opt.width));
          containerNode.innerHTML = "";
          containerNode.appendChild(tableElement);
          $.fn.dataTable.Buttons.defaults.dom.button.className = "btn btn-outline-dark btn-sm";
          $(`#${idChart}`).DataTable({
            ordering: true,
            data: dataset,
            columns: datasetColumns,
            columnDefs: datasetColumnsDefs,
            dom: "<'row'<'col'B><'col-auto'l><'col-sm-6'f>><'row'<'col-sm-12'tr>><'row'<'col-sm-5'i><'col-sm-7'p>>",
            buttons: [
              {
                extend: "csv",
                text: '<i class="fas fa-lg fa-file-csv align-text-bottom"></i>',
                titleAttr: "CSV"
              },
              {
                extend: "pdf",
                text: '<i class="fas fa-lg fa-file-pdf align-text-bottom"></i>',
                titleAttr: "PDF"
              },
              {
                extend: "print",
                text: '<i class="fas fa-lg fa-print align-text-bottom"></i>',
                titleAttr: "Print"
              }
            ],
            language: _DataTable.geti18n(lang)
          });
          resolve();
        } catch (e) {
          reject(e);
        }
      });
    }
    static geti18n(lang) {
      switch (lang) {
        case "fr":
          return {
            sProcessing: "Traitement en cours...",
            sSearch: "Rechercher&nbsp;:",
            sLengthMenu: "Afficher _MENU_ &eacute;l&eacute;ments",
            sInfo: "Affichage de l'&eacute;l&eacute;ment _START_ &agrave; _END_ sur _TOTAL_ &eacute;l&eacute;ments",
            sInfoEmpty: "Affichage de l'&eacute;l&eacute;ment 0 &agrave; 0 sur 0 &eacute;l&eacute;ment",
            sInfoFiltered: "(filtr&eacute; de _MAX_ &eacute;l&eacute;ments au total)",
            sInfoPostFix: "",
            sLoadingRecords: "Chargement en cours...",
            sZeroRecords: "Aucun &eacute;l&eacute;ment &agrave; afficher",
            sEmptyTable: "Aucune donn&eacute;e disponible dans le tableau",
            oPaginate: {
              sFirst: "Premier",
              sPrevious: "Pr&eacute;c&eacute;dent",
              sNext: "Suivant",
              sLast: "Dernier"
            },
            oAria: {
              sSortAscending: ": activer pour trier la colonne par ordre croissant",
              sSortDescending: ": activer pour trier la colonne par ordre d&eacute;croissant"
            }
          };
        default:
          return {
            sEmptyTable: "No data available in table",
            sInfo: "Showing _START_ to _END_ of _TOTAL_ entries",
            sInfoEmpty: "Showing 0 to 0 of 0 entries",
            sInfoFiltered: "(filtered from _MAX_ total entries)",
            sInfoPostFix: "",
            sInfoThousands: ",",
            sLengthMenu: "Show _MENU_ entries",
            sLoadingRecords: "Loading...",
            sProcessing: "Processing...",
            sSearch: "Search:",
            sZeroRecords: "No matching records found",
            oPaginate: {
              sFirst: "First",
              sLast: "Last",
              sNext: "Next",
              sPrevious: "Previous"
            },
            oAria: {
              sSortAscending: ": activate to sort column ascending",
              sSortDescending: ": activate to sort column descending"
            }
          };
      }
    }
  };

  // src/bordercloud/visualization/PivotTable.ts
  var PivotTable = class extends Chart {
    constructor() {
      super();
      this.addCss(Core.path + "lib/pivottable/dist/pivot.min.css");
      this.addCss(Core.path + "lib/jquery-ui/dist/themes/base/jquery-ui.min.css");
      this.addCss(Core.path + "lib/c3/c3.min.css");
      const dep = this.addScript(Core.path + "lib/jquery-ui/dist/jquery-ui.min.js");
      const pivot = this.addScript(Core.path + "lib/pivottable/dist/pivot.min.js", dep);
      const plotly = this.addScript(Core.path + "lib/plotly.js/plotly.min.js", pivot);
      this.addScript(Core.path + "lib/pivottable/dist/plotly_renderers.js", plotly);
      const d33 = this.addScript(Core.path + "lib/d3/dist/d3.min.js", pivot);
      const c3 = this.addScript(Core.path + "lib/c3/c3.min.js", d33);
      this.addScript(Core.path + "lib/pivottable/dist/d3_renderers.js", d33);
      this.addScript(Core.path + "lib/pivottable/dist/c3_renderers.js", c3);
      this.addScript(Core.path + "lib/pivottable/dist/export_renderers.js", pivot);
      const gchart = this.addScript("https://www.gstatic.com/charts/loader.js", pivot);
      this.addScript(Core.path + "lib/pivottable/dist/gchart_renderers.js", gchart);
      this.addScript(Core.path + "lib/pivottable/dist/pivot.fr.min.js", pivot);
    }
    get icon() {
      return "fa fa-table";
    }
    get label() {
      return "PivotTable";
    }
    get subtext() {
      return "PivotTable";
    }
    get classFullName() {
      return "bordercloud.visualization.PivotTable";
    }
    get tutorialFilename() {
      return "tutorial-bordercloud_visualization_PivotTable.html";
    }
    /**
     * Draws an interactive PivotTable from SPARQL JSON bindings.
     * @param {SparqlResultInterface} result
     * @returns {Promise<void>}
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        try {
          const containerNode = document.getElementById(currentChart.container.id);
          if (!containerNode) {
            Logger.displayFeedback(currentChart.container, 0 /* ERROR_CHART_UNKNOWN */, [currentChart.container.id]);
            return resolve();
          }
          const lang = currentChart.container.lang || "en";
          const cols = result?.head?.vars ?? [];
          const rows = result?.results?.bindings ?? [];
          const idContainer = currentChart.container.id;
          const idChart = `${idContainer}-pivot`;
          const idSwitch = `${idContainer}-showUI`;
          const divElement = document.createElement("div");
          divElement.setAttribute("id", idChart);
          containerNode.innerHTML = "";
          containerNode.appendChild(divElement);
          const dataset = rows.map((row) => {
            const record = {};
            for (const col of cols) {
              record[col] = row?.[col] !== void 0 ? row[col].value : null;
            }
            return record;
          });
          let parsedOptions = {};
          try {
            if (currentChart.optionsRaw) {
              parsedOptions = JSON.parse(currentChart.optionsRaw);
            }
          } catch (e) {
            Logger.logSimple(`PivotTable: invalid JSON optionsRaw (${e})`);
            parsedOptions = {};
          }
          const defaultOptions = {
            // Combined PivotTable.js renderers (table, charts, exports).
            renderers: $.extend(
              {},
              $.pivotUtilities.renderers,
              $.pivotUtilities.plotly_renderers,
              $.pivotUtilities.d3_renderers,
              $.pivotUtilities.c3_renderers,
              $.pivotUtilities.gchart_renderers,
              $.pivotUtilities.export_renderers
            ),
            // Dimensions forwarded to chart-based PivotTable renderers.
            rendererOptions: {
              width: Tools.sizeConvertInteger(currentChart.width),
              height: Tools.sizeConvertInteger(currentChart.height)
            },
            // Controls whether the drag-and-drop configuration UI is visible.
            showUI: true,
            // Ordering strategy for row headers (e.g., "key_a_to_z", "value_z_to_a").
            rowOrder: "key_a_to_z",
            // Default aggregation function name (e.g., "Count", "Sum", "Average").
            aggregatorName: "Count",
            // Default renderer name (e.g., "Table", "Heatmap", "Multiple Pie Chart").
            rendererName: "Table"
          };
          const config = Object.assign({}, defaultOptions, parsedOptions, {
            renderers: defaultOptions.renderers,
            rendererOptions: Object.assign({}, defaultOptions.rendererOptions, parsedOptions.rendererOptions)
          });
          $(`#${idChart}`).pivotUI(dataset, config, true, lang);
          const isChecked = config.showUI !== false;
          $(`#${idContainer}`).prepend(
            `<div class="custom-control custom-switch float-right" style="z-index: 2; right: 0;">  <input type="checkbox" class="custom-control-input" id="${idSwitch}" ${isChecked ? "checked" : ""}>  <label class="custom-control-label" for="${idSwitch}">UI</label></div>`
          );
          $(`#${idSwitch}`).on("change", function() {
            const currentConfig = $(`#${idChart}`).data("pivotUIOptions") || {};
            currentConfig.showUI = this.checked;
            $(`#${idChart}`).pivotUI(dataset, currentConfig, true, lang);
          });
          resolve();
        } catch (e) {
          reject(e);
        }
      });
    }
    /**
     * Exports the active PivotTable configuration subset as a JSON string.
     */
    get newOptionsRaw() {
      const idChart = `${this.container.id}-pivot`;
      const config = $(`#${idChart}`).data("pivotUIOptions");
      return JSON.stringify(
        config,
        ["rowOrder", "rows", "cols", "aggregatorName", "vals", "rendererName", "showUI"]
      );
    }
  };

  // src/bordercloud.ts
  var visualization2 = visualization_exports2;

  // src/google.ts
  var google_exports = {};
  __export(google_exports, {
    API: () => API,
    Data: () => Data,
    Tools: () => Tools2,
    visualization: () => visualization3
  });

  // src/google/visualization.ts
  var visualization_exports3 = {};
  __export(visualization_exports3, {
    AnnotationChart: () => AnnotationChart,
    AreaChart: () => AreaChart,
    BarChart: () => BarChart,
    BubbleChart: () => BubbleChart,
    Calendar: () => Calendar,
    CandlestickChart: () => CandlestickChart,
    ColumnChart: () => ColumnChart,
    ComboChart: () => ComboChart,
    GeoChart: () => GeoChart,
    Histogram: () => Histogram,
    IntervalChart: () => IntervalChart,
    LineChart: () => LineChart,
    Map: () => Map,
    OrgChart: () => OrgChart,
    Pie: () => Pie,
    ScatterChart: () => ScatterChart,
    SteppedAreaChart: () => SteppedAreaChart,
    Table: () => Table2,
    Timeline: () => Timeline,
    TreeMap: () => TreeMap,
    Trendline: () => Trendline
  });

  // src/google/Tools.ts
  var Tools2 = class {
    static decodeFormatSize(value) {
      let result = value;
      if (Number.isNaN(Number(value))) {
        let patternPercent = /%/gi;
        let patternPixel = /px/gi;
        if (result.search(patternPixel) >= 0) {
          result = result.replace("px", "");
          if (!Number.isNaN(Number(result))) {
            result = Number(result);
          }
        } else if (result.search(patternPercent) >= 0) {
        }
      }
      return result;
    }
  };

  // src/google/Data.ts
  var Data = class {
    constructor(result, raw = false) {
      if (raw) {
        this.convertResultRaw(result);
      } else {
        this.convertResult(result);
      }
    }
    setRole(col, role) {
      this._dataTable.setColumnProperty(col, "role", role);
    }
    getDataTable() {
      return this._dataTable;
    }
    convertResult(result) {
      let data = new google.visualization.DataTable();
      let cols = result.head.vars;
      let rows = result.results.bindings;
      let noCols = cols.length;
      let noRows = rows.length;
      for (let col of cols) {
        let colName = col.replace("_", " ");
        if (noRows > 0) {
          let type = rows[0][col] !== void 0 ? rows[0][col].datatype : "";
          if (type === "http://www.w3.org/2001/XMLSchema#decimal" || type === "http://www.w3.org/2001/XMLSchema#integer") {
            data.addColumn("number", colName);
          } else if (type === "http://www.w3.org/2001/XMLSchema#boolean") {
            data.addColumn("boolean", colName);
          } else if (type === "http://www.w3.org/2001/XMLSchema#date") {
            data.addColumn("date", colName);
          } else if (type === "http://www.w3.org/2001/XMLSchema#dateTime") {
            data.addColumn("datetime", colName);
          } else if (type === "http://www.w3.org/2001/XMLSchema#time") {
            data.addColumn("timeofday", colName);
          } else {
            data.addColumn("string", colName);
          }
        } else {
          data.addColumn("string", colName);
        }
      }
      if (noRows > 0) {
        data.addRows(noRows);
        let i = 0;
        for (let x = 0; x < noRows; x++) {
          for (let y = 0; y < noCols; y++) {
            let type = rows[x][cols[y]] !== void 0 && rows[x][cols[y]].hasOwnProperty("datatype") ? rows[x][cols[y]].datatype : "";
            if (type === "http://www.w3.org/2001/XMLSchema#integer") {
              data.setCell(x, y, parseInt(rows[x][cols[y]].value, 10));
            } else if (type === "http://www.w3.org/2001/XMLSchema#decimal" || type === "http://www.w3.org/2001/XMLSchema#float") {
              data.setCell(x, y, parseFloat(rows[x][cols[y]].value));
            } else if (type === "http://www.w3.org/2001/XMLSchema#boolean") {
              data.setCell(x, y, rows[x][cols[y]].value === "true" ? true : false);
            } else if (type === "http://www.w3.org/2001/XMLSchema#date") {
              data.setCell(x, y, new Date(rows[x][cols[y]].value));
            } else if (type === "http://www.w3.org/2001/XMLSchema#dateTime") {
              data.setCell(x, y, new Date(rows[x][cols[y]].value));
            } else if (type === "http://www.w3.org/2001/XMLSchema#time") {
              let time = new Date(rows[x][cols[y]].value);
              data.setCell(x, y, [time.getHours(), time.getHours(), time.getSeconds(), time.getMilliseconds()]);
            } else {
              if (rows[x][cols[y]] === void 0) {
                data.setCell(x, y, null);
              } else {
                data.setCell(x, y, rows[x][cols[y]].value);
              }
            }
          }
        }
      }
      this._dataTable = data;
    }
    convertResultRaw(result) {
      let data = new google.visualization.DataTable();
      let cols = result.head.vars;
      let rows = result.results.bindings;
      let noCols = cols.length;
      let noRows = rows.length;
      for (let col of cols) {
        data.addColumn("string", col);
      }
      if (noRows > 0) {
        data.addRows(noRows);
        let i = 0;
        for (let x = 0; x < noRows; x++) {
          for (let y = 0; y < noCols; y++) {
            if (rows[x][cols[y]] === void 0) {
              data.setCell(x, y, "");
            } else {
              data.setCell(x, y, rows[x][cols[y]].value.toString());
            }
          }
        }
      }
      this._dataTable = data;
    }
  };

  // src/google/visualization/AnnotationChart.ts
  var AnnotationChart = class _AnnotationChart extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["annotationchart"] });
      _AnnotationChart._isInit = true;
    }
    get icon() {
      return "fas fa-chart-line";
    }
    get label() {
      return "AnnotationChart";
    }
    get subtext() {
      return "AnnotationChart";
    }
    get classFullName() {
      return "google.visualization.AnnotationChart";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_AnnotationChart.html";
    }
    /**
     * Renders an AnnotationChart from SPARQL bindings.
     * Expected columns: date/datetime, numeric series value(s), optional annotation title/text.
     * @memberOf AnnotationChart
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Shows annotation markers and text on the chart when string columns are provided.
          displayAnnotations: true,
          // Allows HTML tags inside annotation text cells.
          allowHtml: false,
          // Displays the bottom range selector and zoom timeline.
          displayRangeSelector: true,
          // Displays the legend of series names.
          displayLegendValues: true,
          // Date format used for the hover readout (e.g., "MMM dd, yyyy").
          dateFormat: "MMM dd, yyyy",
          // Y-axis scale mode: "fixed" or "maximized".
          scaleType: "fixed",
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_AnnotationChart._isInit) {
          _AnnotationChart.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const chart = new google.visualization.AnnotationChart(containerNode);
            chart.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/AreaChart.ts
  var AreaChart = class _AreaChart extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["corechart"] });
      _AreaChart._isInit = true;
    }
    get icon() {
      return "fas fa-chart-area";
    }
    get label() {
      return "AreaChart";
    }
    get subtext() {
      return "AreaChart";
    }
    get classFullName() {
      return "google.visualization.AreaChart";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_AreaChart.html";
    }
    /**
     * Renders a Google Charts AreaChart from SPARQL bindings.
     * @memberOf AreaChart
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Stacks multiple series on top of each other when true (e.g., true, "percent", or false).
          isStacked: false,
          // Opacity of the shaded area beneath each series (0.0 to 1.0).
          areaOpacity: 0.35,
          // Stroke width of each series line in pixels.
          lineWidth: 2,
          // Legend placement: "top", "bottom", "right", "in", or "none".
          legend: { position: "top" },
          // Horizontal axis configuration (e.g., { title: "Year" }).
          hAxis: {},
          // Vertical axis configuration (e.g., { minValue: 0 }).
          vAxis: {},
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_AreaChart._isInit) {
          _AreaChart.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const areaChart = new google.visualization.AreaChart(containerNode);
            areaChart.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/BarChart.ts
  var BarChart = class _BarChart extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["corechart", "bar"] });
      _BarChart._isInit = true;
    }
    get icon() {
      return "fa fa-align-left";
    }
    get label() {
      return "BarChart";
    }
    get subtext() {
      return "BarChart";
    }
    get classFullName() {
      return "google.visualization.BarChart";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_BarChart.html";
    }
    /**
     * Renders a Google Charts BarChart from SPARQL bindings.
     * @memberOf BarChart
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Stacks bars within each group when true (e.g., true, "percent", or false).
          isStacked: false,
          // Plot area layout options (e.g., { left: 140, width: "60%" }).
          chartArea: {},
          // Horizontal axis configuration (e.g., { title: "Total Population", minValue: 0 }).
          hAxis: {},
          // Vertical axis configuration (e.g., { title: "City" }).
          vAxis: {},
          // Legend placement options (e.g., { position: "top" }).
          legend: {},
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_BarChart._isInit) {
          _BarChart.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const chart = new google.visualization.BarChart(containerNode);
            chart.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/BubbleChart.ts
  var BubbleChart = class _BubbleChart extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["corechart"] });
      _BubbleChart._isInit = true;
    }
    get icon() {
      return "fa fa-circle";
    }
    get label() {
      return "BubbleChart";
    }
    get subtext() {
      return "BubbleChart";
    }
    get classFullName() {
      return "google.visualization.BubbleChart";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_BubbleChart.html";
    }
    /**
     * Renders a Google Charts BubbleChart from SPARQL bindings.
     * Expected columns: id/label, X, Y, optional series/color, optional size.
     * @memberOf BubbleChart
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Styling for text labels drawn inside each bubble (e.g., { fontSize: 12, color: "#333" }).
          bubble: {},
          // Gradient color axis options when column 3 is numeric.
          colorAxis: {},
          // Radius mapping options when column 4 is numeric.
          sizeAxis: {},
          // Horizontal axis configuration (e.g., { title: "GDP" }).
          hAxis: {},
          // Vertical axis configuration (e.g., { title: "Population" }).
          vAxis: {},
          // Legend placement options (e.g., { position: "right" }).
          legend: {},
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_BubbleChart._isInit) {
          _BubbleChart.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const chart = new google.visualization.BubbleChart(containerNode);
            chart.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/Calendar.ts
  var Calendar = class _Calendar extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["calendar"] });
      _Calendar._isInit = true;
    }
    get icon() {
      return "fa fa-calendar";
    }
    get label() {
      return "Calendar";
    }
    get subtext() {
      return "Calendar";
    }
    get classFullName() {
      return "google.visualization.Calendar";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_Calendar.html";
    }
    /**
     * Renders a Google Charts Calendar from SPARQL bindings.
     * Expected columns: date/datetime, numeric value, optional tooltip role.
     * @memberOf Calendar
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Calendar cell styling options (e.g., { cellSize: 16, underYearSpace: 10 }).
          calendar: {},
          // Color scale configuration for numeric values (e.g., { minValue: 0, colors: ["#e0f2fe", "#0369a1"] }).
          colorAxis: {},
          // Styling for days without data (e.g., { backgroundColor: "#f8fafc", color: "#94a3b8" }).
          noDataPattern: {},
          // Tooltip rendering options (e.g., { isHtml: false }).
          tooltip: {},
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_Calendar._isInit) {
          _Calendar.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const calendar = new google.visualization.Calendar(containerNode);
            calendar.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/CandlestickChart.ts
  var CandlestickChart = class _CandlestickChart extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["corechart"] });
      _CandlestickChart._isInit = true;
    }
    get icon() {
      return "fas fa-chart-line";
    }
    get label() {
      return "CandlestickChart";
    }
    get subtext() {
      return "CandlestickChart";
    }
    get classFullName() {
      return "google.visualization.CandlestickChart";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_CandlestickChart.html";
    }
    /**
     * Renders a Google Charts CandlestickChart from SPARQL bindings.
     * Expected columns: x-axis label/value, low, open, close, high, optional role/tooltip.
     * @memberOf CandlestickChart
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        if (!result?.results?.bindings || result.results.bindings.length === 0) {
          return reject(Messages.get(7 /* ERROR_DATA_NOROW */));
        }
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Styling for falling (hollow) and rising (filled) candlesticks.
          candlestick: {
            fallingColor: { strokeWidth: 1, fill: "#ffffff", stroke: "#dc2626" },
            risingColor: { strokeWidth: 1, fill: "#16a34a", stroke: "#15803d" }
          },
          // Bar group width options (e.g., { groupWidth: "70%" }).
          bar: {},
          // Legend placement options (e.g., { position: "none" }).
          legend: { position: "none" },
          // Horizontal axis configuration.
          hAxis: {},
          // Vertical axis configuration.
          vAxis: {},
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_CandlestickChart._isInit) {
          _CandlestickChart.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const candlestickChart = new google.visualization.CandlestickChart(containerNode);
            candlestickChart.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/ColumnChart.ts
  var ColumnChart = class _ColumnChart extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["corechart", "bar"] });
      _ColumnChart._isInit = true;
    }
    get icon() {
      return "fas fa-chart-bar";
    }
    get label() {
      return "ColumnChart";
    }
    get subtext() {
      return "ColumnChart";
    }
    get classFullName() {
      return "google.visualization.ColumnChart";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_ColumnChart.html";
    }
    /**
     * Renders a Google Charts ColumnChart from SPARQL bindings.
     * @memberOf ColumnChart
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Reverses the order of categories along the horizontal axis when true.
          reverseCategories: false,
          // Stacks multiple series vertically when true (e.g., true, "percent", or false).
          isStacked: false,
          // Horizontal axis configuration (e.g., { title: "Year" }).
          hAxis: {},
          // Vertical axis configuration (e.g., { minValue: 0 }).
          vAxis: {},
          // Legend placement options (e.g., { position: "top" }).
          legend: {},
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_ColumnChart._isInit) {
          _ColumnChart.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const columnChart = new google.visualization.ColumnChart(containerNode);
            columnChart.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/ComboChart.ts
  var ComboChart = class _ComboChart extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["corechart"] });
      _ComboChart._isInit = true;
    }
    get icon() {
      return "fa fa-signal";
    }
    get label() {
      return "ComboChart";
    }
    get subtext() {
      return "ComboChart";
    }
    get classFullName() {
      return "google.visualization.ComboChart";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_ComboChart.html";
    }
    /**
     * Renders a Google Charts ComboChart from SPARQL bindings.
     * @memberOf ComboChart
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Default marker type for series: "bars", "line", "area", "candlesticks", or "steppedArea".
          seriesType: "bars",
          // Per-series overrides keyed by index (e.g., { 5: { type: "line" } }).
          series: {},
          // Horizontal axis configuration (e.g., { title: "Month" }).
          hAxis: {},
          // Vertical axis configuration (e.g., { title: "Value" }).
          vAxis: {},
          // Legend placement options (e.g., { position: "top" }).
          legend: {},
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_ComboChart._isInit) {
          _ComboChart.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const comboChart = new google.visualization.ComboChart(containerNode);
            comboChart.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/API.ts
  var API = class {
    /**
     * todo
     * @returns {string}
     */
    static get key() {
      return this._key;
    }
    /**
     * todo
     * @param {string} value
     */
    static set key(value) {
      this._key = value;
    }
    static {
      /**
       * todo
       * @type {string}
       * @private
       */
      this._key = "";
    }
  };

  // src/google/visualization/GeoChart.ts
  var GeoChart = class _GeoChart extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["geochart"], mapsApiKey: API.key });
      _GeoChart._isInit = true;
    }
    get icon() {
      return "fa fa-globe";
    }
    get label() {
      return "GeoChart";
    }
    get subtext() {
      return "GeoChart";
    }
    get classFullName() {
      return "google.visualization.GeoChart";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_GeoChart.html";
    }
    /**
     * Renders a Google Charts GeoChart from SPARQL bindings.
     * @memberOf GeoChart
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Display mode: "regions", "markers", or "text".
          displayMode: "regions",
          // Map region code (e.g., "world", "150" for Europe, "FR").
          region: "world",
          // Color gradient settings when a numeric color column is present.
          colorAxis: {},
          // Background color outside rendered regions.
          backgroundColor: "#ffffff",
          // Color used for regions without data.
          datalessRegionColor: "#e2e8f0",
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_GeoChart._isInit) {
          _GeoChart.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const geochart = new google.visualization.GeoChart(containerNode);
            geochart.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/Histogram.ts
  var Histogram = class _Histogram extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["corechart"] });
      _Histogram._isInit = true;
    }
    get icon() {
      return "fas fa-chart-area";
    }
    get label() {
      return "Histogram";
    }
    get subtext() {
      return "Histogram";
    }
    get classFullName() {
      return "google.visualization.Histogram";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_Histogram.html";
    }
    /**
     * Renders a Google Charts Histogram from SPARQL bindings.
     * @memberOf Histogram
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Binning and bucket styling (e.g., { bucketSize: 5, hideBucketItems: false }).
          histogram: {},
          // Series bar colors (e.g., ["#2563eb"]).
          colors: void 0,
          // Legend placement options (e.g., { position: "top" }).
          legend: {},
          // Horizontal axis (bin range) configuration.
          hAxis: {},
          // Vertical axis (frequency count) configuration.
          vAxis: {},
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_Histogram._isInit) {
          _Histogram.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const histogram = new google.visualization.Histogram(containerNode);
            histogram.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/IntervalChart.ts
  var IntervalChart = class _IntervalChart extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["corechart", "line"] });
      _IntervalChart._isInit = true;
    }
    get icon() {
      return "fas fa-chart-line";
    }
    get label() {
      return "Interval";
    }
    get subtext() {
      return "Interval";
    }
    get classFullName() {
      return "google.visualization.IntervalChart";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_IntervalChart.html";
    }
    /**
     * Renders an interval line chart from SPARQL bindings.
     * Columns from index 2 onward are assigned the Google Charts `interval` role.
     * @memberOf IntervalChart
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Line smoothing mode: "none" or "function".
          curveType: "none",
          // Main series stroke width in pixels.
          lineWidth: 2,
          // Interval rendering style: "line", "bar", "box", "stick", "point", or "area".
          intervals: { style: "line" },
          // Legend placement: "top", "bottom", "right", "none".
          legend: { position: "top" },
          // Horizontal axis configuration.
          hAxis: {},
          // Vertical axis configuration.
          vAxis: {},
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_IntervalChart._isInit) {
          _IntervalChart.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const cols = result?.head?.vars ?? [];
            for (let y = 2; y < cols.length; y++) {
              data.setRole(y, "interval");
            }
            const line = new google.visualization.LineChart(containerNode);
            line.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/LineChart.ts
  var LineChart = class _LineChart extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["corechart", "line"] });
      _LineChart._isInit = true;
    }
    get icon() {
      return "fas fa-chart-line";
    }
    get label() {
      return "Line";
    }
    get subtext() {
      return "Line";
    }
    get classFullName() {
      return "google.visualization.LineChart";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_LineChart.html";
    }
    /**
     * Renders a Google Charts LineChart from SPARQL bindings.
     * @memberOf LineChart
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Line smoothing mode: "none" (straight segments) or "function" (curved).
          curveType: "none",
          // Stroke width of each series line in pixels.
          lineWidth: 2,
          // Marker diameter on data points (0 hides markers).
          pointSize: 0,
          // Legend placement options (e.g., { position: "top" }).
          legend: { position: "top" },
          // Horizontal axis configuration.
          hAxis: {},
          // Vertical axis configuration.
          vAxis: {},
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_LineChart._isInit) {
          _LineChart.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const line = new google.visualization.LineChart(containerNode);
            line.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/Map.ts
  var Map = class _Map extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["map"], mapsApiKey: API.key });
      _Map._isInit = true;
    }
    get icon() {
      return "fa fa-map";
    }
    get label() {
      return "Map";
    }
    get subtext() {
      return "Map";
    }
    get classFullName() {
      return "google.visualization.Map";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_Map.html";
    }
    /**
     * Renders a Google Maps visualization from SPARQL coordinates.
     * Expected columns: latitude, longitude, optional title, description, link, image.
     * @memberOf Map
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        let opt = Object.assign({
          // Shows a plain tooltip on marker hover.
          showTooltip: false,
          // Opens an HTML info window when clicking a marker.
          showInfoWindow: true,
          // Allows zooming with the mouse wheel.
          enableScrollWheel: true,
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (typeof location !== "undefined" && location.origin.startsWith("file:")) {
          opt = Object.assign({
            icons: {
              default: {
                normal: "https://maps.google.com/mapfiles/ms/micons/red-dot.png",
                selected: "https://maps.google.com/mapfiles/ms/micons/blue-dot.png"
              }
            }
          }, opt);
        }
        if (!_Map._isInit) {
          _Map.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const cols = result?.head?.vars ?? [];
            const rows = result?.results?.bindings ?? [];
            if (cols.length < 2) {
              return reject(new Error(
                "Parameters: latitude(xsd:decimal) longitude(xsd:decimal) [title] [description] [link] [image]"
              ));
            }
            const data = new google.visualization.DataTable();
            data.addColumn("number", "Latitude");
            data.addColumn("number", "Longitude");
            if (cols.length > 2) {
              data.addColumn("string", "Description");
            }
            const validRows = [];
            for (const row of rows) {
              const lat = Number.parseFloat(row[cols[0]]?.value ?? "");
              const lon = Number.parseFloat(row[cols[1]]?.value ?? "");
              if (Number.isNaN(lat) || Number.isNaN(lon)) {
                Logger.logSimple(`Map: skipped invalid coordinates (${row[cols[0]]?.value}, ${row[cols[1]]?.value})`);
                continue;
              }
              if (cols.length === 2) {
                validRows.push([lat, lon]);
                continue;
              }
              const title = row[cols[2]]?.value ?? "";
              const text = row[cols[3]]?.value ?? "";
              const linkUrl = row[cols[4]]?.value ?? "";
              const imgUrl = row[cols[5]]?.value ?? "";
              const titleHtml = linkUrl ? `<a href="${linkUrl}" target="_blank" rel="noopener noreferrer" style="font-size:large;font-weight:600;">${title || linkUrl}</a>` : `<strong>${title}</strong>`;
              const imgHtml = imgUrl ? `<img src="${imgUrl}" alt="${title}" style="float:right;margin:0 0 6px 8px;width:150px;border-radius:4px;"/>` : "";
              const textHtml = text ? `<p style="margin:6px 0 0 0;">${text}</p>` : "";
              const description = `<div style="display:flow-root;min-width:180px;max-width:350px;">${titleHtml}${imgHtml}${textHtml}</div>`;
              validRows.push([lat, lon, description]);
            }
            if (validRows.length === 0) {
              containerNode.innerHTML = '<div class="text-muted p-3">No geographic results to display.</div>';
              return resolve();
            }
            data.addRows(validRows);
            const map = new google.visualization.Map(containerNode);
            map.draw(data, opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/OrgChart.ts
  var OrgChart = class _OrgChart extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["orgchart"] });
      _OrgChart._isInit = true;
    }
    get icon() {
      return "fa fa-sitemap";
    }
    get label() {
      return "OrgChart";
    }
    get subtext() {
      return "OrgChart";
    }
    get classFullName() {
      return "google.visualization.OrgChart";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_OrgChart.html";
    }
    /**
     * Renders an organizational chart from SPARQL results.
     * Expected columns: node id/label, optional parent/manager id, optional tooltip.
     * @memberOf OrgChart
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Allows HTML markup inside node values (e.g., formatted names or badges).
          allowHtml: true,
          // Node box size: "small", "medium", or "large".
          size: "medium",
          // Custom CSS class applied to every node cell.
          nodeClass: "",
          // Custom CSS class applied to the selected node cell.
          selectedNodeClass: "",
          // Symbol displayed on collapsed parent nodes (defaults to Google Charts' "▾").
          compactSymbol: "\u25BE",
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_OrgChart._isInit) {
          _OrgChart.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const orgChart = new google.visualization.OrgChart(containerNode);
            orgChart.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/Pie.ts
  var Pie = class _Pie extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["corechart"] });
      _Pie._isInit = true;
    }
    get icon() {
      return "fas fa-chart-pie";
    }
    get label() {
      return "Pie";
    }
    get subtext() {
      return "Pie";
    }
    get classFullName() {
      return "google.visualization.Pie";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_Pie.html";
    }
    /**
     * Renders a Google Charts PieChart from SPARQL bindings.
     * Expected columns: slice label, numeric value, optional role columns.
     * @memberOf Pie
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Renders the pie chart in 3D perspective when true.
          is3D: false,
          // Inner cutout radius ratio for donut charts (0.0 to 1.0).
          pieHole: 0,
          // Starting angle in degrees for the first slice.
          pieStartAngle: 0,
          // Minimum slice share required before grouping smaller slices into "Other".
          sliceVisibilityThreshold: void 0,
          // Slice label mode: "percentage", "value", "label", or "none".
          pieSliceText: "percentage",
          // Legend placement options (e.g., { position: "right" }).
          legend: {},
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_Pie._isInit) {
          _Pie.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const pieChart = new google.visualization.PieChart(containerNode);
            pieChart.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/ScatterChart.ts
  var ScatterChart = class _ScatterChart extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["corechart"] });
      _ScatterChart._isInit = true;
    }
    get icon() {
      return "fa fa-circle";
    }
    get label() {
      return "ScatterChart";
    }
    get subtext() {
      return "ScatterChart";
    }
    get classFullName() {
      return "google.visualization.ScatterChart";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_ScatterChart.html";
    }
    /**
     * Renders a Google Charts ScatterChart from SPARQL bindings.
     * @memberOf ScatterChart
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Opacity of data points (0.0 to 1.0).
          dataOpacity: 0.9,
          // Marker radius in pixels for scatter points.
          pointSize: 7,
          // Optional trendline definitions keyed by series index (e.g., { 0: { type: "linear" } }).
          trendlines: void 0,
          // Legend placement options (e.g., { position: "none" }).
          legend: {},
          // Horizontal axis configuration (e.g., { title: "Age", minValue: 0 }).
          hAxis: {},
          // Vertical axis configuration (e.g., { title: "Weight", minValue: 0 }).
          vAxis: {},
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_ScatterChart._isInit) {
          _ScatterChart.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const chart = new google.visualization.ScatterChart(containerNode);
            chart.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/SteppedAreaChart.ts
  var SteppedAreaChart = class _SteppedAreaChart extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["corechart"] });
      _SteppedAreaChart._isInit = true;
    }
    get icon() {
      return "fas fa-chart-area";
    }
    get label() {
      return "SteppedAreaChart";
    }
    get subtext() {
      return "SteppedAreaChart";
    }
    get classFullName() {
      return "google.visualization.SteppedAreaChart";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_SteppedAreaChart.html";
    }
    /**
     * Renders a Google Charts SteppedAreaChart from SPARQL bindings.
     * @memberOf SteppedAreaChart
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Stacks series vertically when true (e.g., true, "percent", or false).
          isStacked: false,
          // Fill opacity under each stepped series (0.0 to 1.0).
          areaOpacity: 0.35,
          // Connects step edges across missing or null values when true.
          connectSteps: true,
          // Legend placement options (e.g., { position: "bottom" }).
          legend: { position: "bottom" },
          // Horizontal axis configuration (e.g., { title: "Category" }).
          hAxis: {},
          // Vertical axis configuration (e.g., { minValue: 0 }).
          vAxis: {},
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_SteppedAreaChart._isInit) {
          _SteppedAreaChart.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const steppedAreaChart = new google.visualization.SteppedAreaChart(containerNode);
            steppedAreaChart.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/Table.ts
  var Table2 = class _Table extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["table"] });
      _Table._isInit = true;
    }
    get icon() {
      return "fa fa-table";
    }
    get label() {
      return "Table";
    }
    get subtext() {
      return "Table";
    }
    get classFullName() {
      return "google.visualization.Table";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_Table.html";
    }
    /**
     * Renders a Google Charts Table from SPARQL bindings.
     * @memberOf Table
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : "100%";
        const opt = Object.assign({
          // Passes raw SPARQL values into sgvizler2 Data conversion when true.
          raw: true,
          // Displays a leading 1-based row index column when true.
          showRowNumber: false,
          // Enables pagination ("enable", "event", or "disable").
          page: "disable",
          // Number of rows displayed per page when pagination is enabled.
          pageSize: 10,
          // Initial column index to sort on (or undefined for unsorted).
          sortColumn: void 0,
          // Sorts ascending when true, descending when false.
          sortAscending: true,
          // Allows HTML markup inside cell values when true.
          allowHtml: false,
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to "100%").
          height
        }, currentChart.options);
        if (!_Table._isInit) {
          _Table.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result, opt.raw);
            const table = new google.visualization.Table(containerNode);
            table.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/Timeline.ts
  var Timeline = class _Timeline extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["timeline"] });
      _Timeline._isInit = true;
    }
    get icon() {
      return "fa fa-tasks";
    }
    get label() {
      return "Timeline";
    }
    get subtext() {
      return "Timeline";
    }
    get classFullName() {
      return "google.visualization.Timeline";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_Timeline.html";
    }
    /**
     * Renders a Google Charts Timeline from SPARQL bindings.
     * Expected columns: row label, optional bar label, optional tooltip, start, end.
     * @memberOf Timeline
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Timeline-specific layout options (e.g., { rowLabelStyle: { fontSize: 12 } }).
          timeline: {},
          // Draws vertical grid lines between timeline bars when false.
          avoidOverlappingGridLines: true,
          // Palette of colors assigned to timeline bars.
          colors: void 0,
          // Background color behind the timeline canvas.
          backgroundColor: "#ffffff",
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_Timeline._isInit) {
          _Timeline.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const timeline = new google.visualization.Timeline(containerNode);
            timeline.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/TreeMap.ts
  var TreeMap = class _TreeMap extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["treemap"] });
      _TreeMap._isInit = true;
    }
    get icon() {
      return "fas fa-chart-area";
    }
    get label() {
      return "TreeMap";
    }
    get subtext() {
      return "TreeMap";
    }
    get classFullName() {
      return "google.visualization.TreeMap";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_TreeMap.html";
    }
    /**
     * Renders a Google Charts TreeMap from SPARQL bindings.
     * Expected columns: node id, parent id (or UNDEF for root), size, optional color value.
     * @memberOf TreeMap
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Color assigned to the minimum color-column value.
          minColor: "#f00",
          // Color assigned to the midpoint value between minColorValue and maxColorValue.
          midColor: "#ddd",
          // Color assigned to the maximum color-column value.
          maxColor: "#0d0",
          // Height in pixels of the header bar inside each node.
          headerHeight: 15,
          // Text color used for node headers and labels.
          fontColor: "black",
          // Displays the color gradient legend bar when true.
          showScale: true,
          // Maximum depth of nested levels rendered at once.
          maxDepth: 1,
          // Maximum depth of drill-down hints displayed below the current view.
          maxPostDepth: 1,
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_TreeMap._isInit) {
          _TreeMap.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const treeMap = new google.visualization.TreeMap(containerNode);
            treeMap.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google/visualization/Trendline.ts
  var Trendline = class _Trendline extends Chart {
    static {
      this._isInit = false;
    }
    constructor() {
      super();
      this.addScript("https://www.gstatic.com/charts/loader.js");
    }
    static init() {
      google.charts.load("current", { packages: ["corechart"] });
      _Trendline._isInit = true;
    }
    get icon() {
      return "fas fa-chart-line";
    }
    get label() {
      return "Trendline";
    }
    get subtext() {
      return "Trendline";
    }
    get classFullName() {
      return "google.visualization.Trendline";
    }
    get tutorialFilename() {
      return "tutorial-google_visualization_Trendline.html";
    }
    /**
     * Renders a Google Charts ScatterChart with trendlines from SPARQL bindings.
     * @memberOf Trendline
     * @returns {Promise<void>}
     * @param result
     */
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        const containerNode = document.getElementById(currentChart.container.id);
        if (!containerNode) {
          return resolve();
        }
        const height = currentChart.height !== "" ? Tools2.decodeFormatSize(currentChart.height) : 500;
        const opt = Object.assign({
          // Series trendline definitions keyed by index (e.g., { 0: { type: "linear" } }).
          trendlines: { 0: {} },
          // Horizontal axis configuration (e.g., { title: "Year" }).
          hAxis: {},
          // Vertical axis configuration (e.g., { title: "Population" }).
          vAxis: {},
          // Legend placement options (e.g., { position: "top" }).
          legend: {},
          // Container width decoded from sgvizler2 sizing rules.
          width: Tools2.decodeFormatSize(currentChart.width),
          // Container height decoded from sgvizler2 sizing rules (defaults to 500).
          height
        }, currentChart.options);
        if (!_Trendline._isInit) {
          _Trendline.init();
        }
        google.charts.setOnLoadCallback(() => {
          try {
            const data = new Data(result);
            const chart = new google.visualization.ScatterChart(containerNode);
            chart.draw(data.getDataTable(), opt);
            resolve();
          } catch (error) {
            Logger.displayFeedback(currentChart.container, 3 /* ERROR_CHART */, [String(error)]);
            Logger.log(currentChart.container, "Chart finished with error : " + currentChart.container.id);
            reject(error);
          }
        });
      });
    }
  };

  // src/google.ts
  var visualization3 = visualization_exports3;

  // src/d3.ts
  var d3_exports = {};
  __export(d3_exports, {
    visualization: () => visualization4
  });

  // src/d3/visualization.ts
  var visualization_exports4 = {};
  __export(visualization_exports4, {
    AreaChart: () => AreaChart2,
    BarChart: () => BarChart2,
    BubbleChart: () => BubbleChart2,
    ColumnChart: () => ColumnChart2,
    Line: () => Line,
    Pie: () => Pie2,
    ScatterChart: () => ScatterChart2
  });

  // src/d3/visualization/AreaChart.ts
  var AreaChart2 = class _AreaChart extends Chart {
    get icon() {
      return "fas fa-chart-area";
    }
    get label() {
      return "AreaChart";
    }
    get subtext() {
      return "AreaChart";
    }
    get classFullName() {
      return "d3.visualization.AreaChart";
    }
    get tutorialFilename() {
      return "tutorial-d3_visualization_AreaChart.html";
    }
    constructor() {
      super();
      this.addScript(Core.path + "lib/d3/dist/d3.min.js");
    }
    static parseXValue(raw) {
      const trimmed = raw.trim();
      if (/^-?\d{4}$/.test(trimmed)) {
        const year = Number(trimmed);
        return { value: new Date(Date.UTC(year, 0, 1)), isDate: true };
      }
      const parsedTime = Date.parse(trimmed);
      if (!Number.isNaN(parsedTime) && /[-T:]/.test(trimmed)) {
        return { value: new Date(parsedTime), isDate: true };
      }
      const num = Number(trimmed);
      if (!Number.isNaN(num)) {
        return { value: num, isDate: false };
      }
      return { value: NaN, isDate: false };
    }
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        try {
          const container = d3.select("#" + currentChart.container.id);
          const containerNode = container.node();
          if (!containerNode) {
            return resolve();
          }
          const cols = result?.head?.vars ?? [];
          const rows = result?.results?.bindings ?? [];
          if (cols.length < 2 || rows.length === 0) {
            container.html('<div class="text-muted p-3">Aucune donn\xE9e SPARQL \xE0 afficher.</div>');
            return resolve();
          }
          const xCol = cols[0];
          const yCol = cols[1];
          const points = [];
          for (const row of rows) {
            const xRaw = row[xCol]?.value;
            const yRaw = row[yCol]?.value;
            const yNum = Number(yRaw);
            if (xRaw === void 0 || yRaw === void 0 || Number.isNaN(yNum)) {
              Logger.logSimple(`AreaChart: ligne ignor\xE9e (${xCol}=${xRaw}, ${yCol}=${yRaw})`);
              continue;
            }
            const parsedX = _AreaChart.parseXValue(xRaw);
            if (typeof parsedX.value === "number" && Number.isNaN(parsedX.value)) {
              Logger.logSimple(`AreaChart: abscisse non num\xE9rique/date (${xRaw})`);
              continue;
            }
            points.push({
              rawLabel: xRaw,
              xValue: parsedX.value,
              yValue: yNum,
              isDate: parsedX.isDate
            });
          }
          if (points.length === 0) {
            container.html('<div class="text-muted p-3">Donn\xE9es SPARQL incompatibles avec AreaChart.</div>');
            return resolve();
          }
          const useTimeScale = points.every((p) => p.isDate);
          if (useTimeScale) {
            points.sort((a, b) => a.xValue.getTime() - b.xValue.getTime());
          } else {
            points.sort((a, b) => Number(a.xValue) - Number(b.xValue));
          }
          const opt = Object.assign({
            // Total chart height (CSS length such as "420px"); falls back to currentChart.height or "420px".
            height: currentChart.height !== "" ? currentChart.height : "420px",
            // Stroke color of the top area line (CSS color / hex).
            strokeColor: "#0f766e",
            // Top stop color of the vertical area linear gradient (CSS color / hex).
            gradientTop: "#14b8a6",
            // Bottom stop color of the vertical area linear gradient (CSS color / hex).
            gradientBottom: "#ccfbf1",
            // Chart title rendered above the plot area.
            title: `${yCol} selon ${xCol}`
          }, currentChart.options);
          container.style("position", "relative");
          container.selectAll("*").remove();
          const render = () => {
            container.selectAll("svg, .sgv-d3-tooltip").remove();
            const totalWidth = Math.max(containerNode.clientWidth || 720, 320);
            const parsedHeight = Number.parseFloat(String(opt.height));
            const totalHeight = Number.isFinite(parsedHeight) && String(opt.height).includes("px") ? parsedHeight : Math.max(containerNode.clientHeight || 380, 260);
            const margin = { top: 36, right: 24, bottom: 44, left: 68 };
            const innerWidth = Math.max(totalWidth - margin.left - margin.right, 120);
            const innerHeight = Math.max(totalHeight - margin.top - margin.bottom, 120);
            const uid = `${currentChart.container.id}-grad`;
            const svg = container.append("svg").attr("width", totalWidth).attr("height", totalHeight).attr("viewBox", `0 0 ${totalWidth} ${totalHeight}`).style("display", "block").style("font-family", "system-ui, -apple-system, sans-serif");
            const defs = svg.append("defs");
            const grad = defs.append("linearGradient").attr("id", uid).attr("x1", "0%").attr("y1", "0%").attr("x2", "0%").attr("y2", "100%");
            grad.append("stop").attr("offset", "0%").attr("stop-color", opt.gradientTop).attr("stop-opacity", 0.45);
            grad.append("stop").attr("offset", "100%").attr("stop-color", opt.gradientBottom).attr("stop-opacity", 0.02);
            svg.append("text").attr("x", margin.left).attr("y", 20).attr("fill", "#0f172a").attr("font-size", "13px").attr("font-weight", "600").text(opt.title);
            const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);
            const xScale = useTimeScale ? d3.scaleUtc().domain(d3.extent(points, (d) => d.xValue)).range([0, innerWidth]) : d3.scaleLinear().domain(d3.extent(points, (d) => Number(d.xValue))).nice().range([0, innerWidth]);
            const yMax = d3.max(points, (d) => d.yValue) ?? 0;
            const yMin = d3.min(points, (d) => d.yValue) ?? 0;
            const yPad = (yMax - yMin) * 0.08 || 1;
            const yScale = d3.scaleLinear().domain([Math.min(0, yMin - yPad * 0.2), yMax + yPad]).nice().range([innerHeight, 0]);
            g.append("g").attr("class", "grid").call(
              d3.axisLeft(yScale).ticks(5).tickSize(-innerWidth).tickFormat(() => "")
            ).selectAll("line").attr("stroke", "#e2e8f0").attr("stroke-dasharray", "3,3");
            g.selectAll(".grid .domain").remove();
            const areaGen = d3.area().curve(d3.curveMonotoneX).x((d) => xScale(d.xValue)).y0(innerHeight).y1((d) => yScale(d.yValue));
            g.append("path").datum(points).attr("fill", `url(#${uid})`).attr("d", areaGen);
            const lineGen = d3.line().curve(d3.curveMonotoneX).x((d) => xScale(d.xValue)).y((d) => yScale(d.yValue));
            g.append("path").datum(points).attr("fill", "none").attr("stroke", opt.strokeColor).attr("stroke-width", 2.25).attr("d", lineGen);
            const xAxis = useTimeScale ? d3.axisBottom(xScale).ticks(Math.min(points.length, 8)).tickFormat(d3.utcFormat("%Y")) : d3.axisBottom(xScale).ticks(6);
            g.append("g").attr("transform", `translate(0,${innerHeight})`).call(xAxis).selectAll("text").attr("fill", "#475569").attr("font-size", "11px");
            g.append("g").call(d3.axisLeft(yScale).ticks(5).tickFormat(d3.format("~s"))).selectAll("text").attr("fill", "#475569").attr("font-size", "11px");
            const tooltip = container.append("div").attr("class", "sgv-d3-tooltip").style("position", "absolute").style("pointer-events", "none").style("opacity", "0").style("background", "rgba(15, 23, 42, 0.94)").style("color", "#f8fafc").style("padding", "6px 10px").style("border-radius", "6px").style("font-size", "12px").style("box-shadow", "0 4px 12px rgba(0,0,0,0.15)").style("transition", "opacity 120ms ease");
            g.selectAll("circle.sgv-pt").data(points).enter().append("circle").attr("class", "sgv-pt").attr("cx", (d) => xScale(d.xValue)).attr("cy", (d) => yScale(d.yValue)).attr("r", 3.5).attr("fill", "#ffffff").attr("stroke", opt.strokeColor).attr("stroke-width", 2).on("mouseenter", (event, d) => {
              d3.select(this).attr("r", 5.5);
              const [mx, my] = d3.pointer(event, containerNode);
              tooltip.style("opacity", "1").style("left", `${Math.min(mx + 12, totalWidth - 160)}px`).style("top", `${Math.max(my - 36, 8)}px`).html(`<strong>${d.rawLabel}</strong><br/>${yCol} : ${d.yValue.toLocaleString("fr-FR")}`);
            }).on("mouseleave", () => {
              d3.select(this).attr("r", 3.5);
              tooltip.style("opacity", "0");
            });
          };
          render();
          if (typeof ResizeObserver !== "undefined") {
            const ro = new ResizeObserver(() => render());
            ro.observe(containerNode);
          }
          resolve();
        } catch (err) {
          reject(err);
        }
      });
    }
  };

  // src/d3/visualization/BarChart.ts
  var BarChart2 = class extends Chart {
    get icon() {
      return "far fa-chart-bar";
    }
    get label() {
      return "BarChart";
    }
    get subtext() {
      return "BarChart";
    }
    get classFullName() {
      return "d3.visualization.BarChart";
    }
    get tutorialFilename() {
      return "tutorial-d3_visualization_BarChart.html";
    }
    constructor() {
      super();
      this.addScript(Core.path + "lib/d3/dist/d3.min.js");
    }
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        try {
          const container = d3.select("#" + currentChart.container.id);
          const containerNode = container.node();
          if (!containerNode) {
            return resolve();
          }
          const cols = result?.head?.vars ?? [];
          const rows = result?.results?.bindings ?? [];
          if (cols.length < 2 || rows.length === 0) {
            container.html('<div class="text-muted p-3">No SPARQL data to display.</div>');
            return resolve();
          }
          const labelCol = cols[0];
          const valueCol = cols[1];
          const dataset = [];
          for (const row of rows) {
            const label = row[labelCol]?.value;
            const rawValue = row[valueCol]?.value;
            const count = Number(rawValue);
            if (label === void 0 || rawValue === void 0 || Number.isNaN(count)) {
              Logger.logSimple(`BarChart: skipped row (${labelCol}=${label}, ${valueCol}=${rawValue})`);
              continue;
            }
            dataset.push({ label, value: count });
          }
          if (dataset.length === 0) {
            container.html('<div class="text-muted p-3">SPARQL result is not compatible with BarChart.</div>');
            return resolve();
          }
          const opt = Object.assign({
            // CSS width of the chart container (e.g., "100%").
            width: currentChart.width || "100%",
            // Total SVG height (CSS length such as "420px"); falls back to currentChart.height or "420px".
            height: currentChart.height !== "" ? currentChart.height : "420px",
            // Chart title rendered above the plot area.
            title: `${valueCol} by ${labelCol}`,
            // Bar orientation: "vertical" (columns) or "horizontal" (bars).
            orientation: "vertical",
            // Fill color of the bars (CSS color / hex).
            barColor: "#2563eb",
            // Hover fill color for active bar feedback (CSS color / hex).
            hoverColor: "#1d4ed8",
            // Padding ratio between bands (0 to 1) passed to d3.scaleBand().padding().
            barPadding: 0.2,
            // Whether to display value labels next to/above each bar.
            showValues: false
          }, currentChart.options);
          const isHorizontal = String(opt.orientation).toLowerCase() === "horizontal";
          container.style("position", "relative");
          container.style("width", opt.width);
          container.selectAll("*").remove();
          const render = () => {
            container.selectAll("svg, .sgv-d3-tooltip").remove();
            const totalWidth = Math.max(containerNode.clientWidth || 720, 320);
            const parsedHeight = Number.parseFloat(String(opt.height));
            const totalHeight = Number.isFinite(parsedHeight) && String(opt.height).includes("px") ? parsedHeight : Math.max(containerNode.clientHeight || 380, 260);
            const margin = isHorizontal ? { top: 38, right: 48, bottom: 40, left: 110 } : { top: 38, right: 24, bottom: 56, left: 68 };
            const innerWidth = Math.max(totalWidth - margin.left - margin.right, 120);
            const innerHeight = Math.max(totalHeight - margin.top - margin.bottom, 120);
            const svg = container.append("svg").attr("width", totalWidth).attr("height", totalHeight).attr("viewBox", `0 0 ${totalWidth} ${totalHeight}`).style("display", "block").style("font-family", "system-ui, -apple-system, sans-serif");
            svg.append("text").attr("x", margin.left).attr("y", 22).attr("fill", "#0f172a").attr("font-size", "13px").attr("font-weight", "600").text(opt.title);
            const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);
            const maxVal = d3.max(dataset, (d) => d.value) ?? 0;
            const minVal = d3.min(dataset, (d) => d.value) ?? 0;
            const clampPadding = Math.min(Math.max(Number(opt.barPadding) || 0.2, 0), 0.8);
            const tooltip = container.append("div").attr("class", "sgv-d3-tooltip").style("position", "absolute").style("pointer-events", "none").style("opacity", "0").style("background", "rgba(15, 23, 42, 0.94)").style("color", "#f8fafc").style("padding", "6px 10px").style("border-radius", "6px").style("font-size", "12px").style("box-shadow", "0 4px 12px rgba(0,0,0,0.15)").style("transition", "opacity 120ms ease");
            if (isHorizontal) {
              const yScale = d3.scaleBand().domain(dataset.map((d) => d.label)).range([0, innerHeight]).padding(clampPadding);
              const xScale = d3.scaleLinear().domain([Math.min(0, minVal), maxVal * 1.08 || 1]).nice().range([0, innerWidth]);
              g.append("g").attr("class", "grid").call(
                d3.axisBottom(xScale).ticks(5).tickSize(innerHeight).tickFormat(() => "")
              ).selectAll("line").attr("stroke", "#e2e8f0").attr("stroke-dasharray", "3,3");
              g.selectAll(".grid .domain").remove();
              const bars = g.selectAll("rect.sgv-bar").data(dataset).enter().append("rect").attr("class", "sgv-bar").attr("x", (d) => xScale(Math.min(0, d.value))).attr("y", (d) => yScale(d.label)).attr("width", (d) => Math.abs(xScale(d.value) - xScale(0))).attr("height", yScale.bandwidth()).attr("rx", 3).attr("fill", opt.barColor);
              if (opt.showValues) {
                g.selectAll("text.sgv-val").data(dataset).enter().append("text").attr("class", "sgv-val").attr("x", (d) => xScale(d.value) + 6).attr("y", (d) => (yScale(d.label) ?? 0) + yScale.bandwidth() / 2 + 4).attr("fill", "#334155").attr("font-size", "11px").text((d) => d.value.toLocaleString("en-US"));
              }
              bars.on("mouseenter", (event, d) => {
                d3.select(this).attr("fill", opt.hoverColor);
                const [mx, my] = d3.pointer(event, containerNode);
                tooltip.style("opacity", "1").style("left", `${Math.min(mx + 12, totalWidth - 160)}px`).style("top", `${Math.max(my - 36, 8)}px`).html(`<strong>${d.label}</strong><br/>${valueCol}: ${d.value.toLocaleString("en-US")}`);
              }).on("mouseleave", () => {
                d3.select(this).attr("fill", opt.barColor);
                tooltip.style("opacity", "0");
              });
              g.append("g").call(d3.axisLeft(yScale)).selectAll("text").attr("fill", "#475569").attr("font-size", "11px");
              g.append("g").attr("transform", `translate(0,${innerHeight})`).call(d3.axisBottom(xScale).ticks(5).tickFormat(d3.format("~s"))).selectAll("text").attr("fill", "#475569").attr("font-size", "11px");
            } else {
              const xScale = d3.scaleBand().domain(dataset.map((d) => d.label)).range([0, innerWidth]).padding(clampPadding);
              const yScale = d3.scaleLinear().domain([Math.min(0, minVal), maxVal * 1.08 || 1]).nice().range([innerHeight, 0]);
              g.append("g").attr("class", "grid").call(
                d3.axisLeft(yScale).ticks(5).tickSize(-innerWidth).tickFormat(() => "")
              ).selectAll("line").attr("stroke", "#e2e8f0").attr("stroke-dasharray", "3,3");
              g.selectAll(".grid .domain").remove();
              const bars = g.selectAll("rect.sgv-bar").data(dataset).enter().append("rect").attr("class", "sgv-bar").attr("x", (d) => xScale(d.label)).attr("y", (d) => yScale(Math.max(0, d.value))).attr("width", xScale.bandwidth()).attr("height", (d) => Math.abs(yScale(d.value) - yScale(0))).attr("rx", 3).attr("fill", opt.barColor);
              if (opt.showValues) {
                g.selectAll("text.sgv-val").data(dataset).enter().append("text").attr("class", "sgv-val").attr("x", (d) => (xScale(d.label) ?? 0) + xScale.bandwidth() / 2).attr("y", (d) => yScale(d.value) - 6).attr("text-anchor", "middle").attr("fill", "#334155").attr("font-size", "11px").text((d) => d.value.toLocaleString("en-US"));
              }
              bars.on("mouseenter", (event, d) => {
                d3.select(this).attr("fill", opt.hoverColor);
                const [mx, my] = d3.pointer(event, containerNode);
                tooltip.style("opacity", "1").style("left", `${Math.min(mx + 12, totalWidth - 160)}px`).style("top", `${Math.max(my - 36, 8)}px`).html(`<strong>${d.label}</strong><br/>${valueCol}: ${d.value.toLocaleString("en-US")}`);
              }).on("mouseleave", () => {
                d3.select(this).attr("fill", opt.barColor);
                tooltip.style("opacity", "0");
              });
              const tickStride = Math.max(1, Math.ceil(dataset.length / 12));
              const tickLabels = dataset.map((d) => d.label).filter((_, idx) => idx % tickStride === 0);
              g.append("g").attr("transform", `translate(0,${innerHeight})`).call(d3.axisBottom(xScale).tickValues(tickLabels)).selectAll("text").attr("fill", "#475569").attr("font-size", "11px");
              g.append("g").call(d3.axisLeft(yScale).ticks(5).tickFormat(d3.format("~s"))).selectAll("text").attr("fill", "#475569").attr("font-size", "11px");
            }
          };
          render();
          if (typeof ResizeObserver !== "undefined") {
            const ro = new ResizeObserver(() => render());
            ro.observe(containerNode);
          }
          resolve();
        } catch (err) {
          reject(err);
        }
      });
    }
  };

  // src/d3/visualization/BubbleChart.ts
  var BubbleChart2 = class extends Chart {
    get icon() {
      return "fas fa-circle-nodes";
    }
    get label() {
      return "BubbleChart";
    }
    get subtext() {
      return "BubbleChart";
    }
    get classFullName() {
      return "d3.visualization.BubbleChart";
    }
    get tutorialFilename() {
      return "tutorial-d3_visualization_BubbleChart.html";
    }
    constructor() {
      super();
      this.addScript(Core.path + "lib/d3/dist/d3.min.js");
    }
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        try {
          const container = d3.select("#" + currentChart.container.id);
          const containerNode = container.node();
          if (!containerNode) {
            return resolve();
          }
          const cols = result?.head?.vars ?? [];
          const rows = result?.results?.bindings ?? [];
          if (cols.length < 2 || rows.length === 0) {
            container.html('<div class="text-muted p-3">No SPARQL data to display.</div>');
            return resolve();
          }
          const labelCol = cols[0];
          const primaryValueCol = cols[1];
          const secondaryValueCol = cols[2];
          const groupCol = cols[3];
          const opt = Object.assign({
            // CSS width of the chart container (e.g., "100%").
            width: currentChart.width || "100%",
            // Total SVG height (CSS length such as "520px"); falls back to currentChart.height or "520px".
            height: currentChart.height !== "" ? currentChart.height : "520px",
            // Chart title rendered above the packed bubbles.
            title: `${primaryValueCol} by ${labelCol}`,
            // Spacing in pixels between adjacent bubbles in d3.pack().
            bubblePadding: 4,
            // Whether to render text labels inside bubbles large enough to fit them.
            showLabels: true,
            // Minimum bubble radius (in pixels) required to display its label.
            minLabelRadius: 24,
            // Categorical D3 color scheme name (e.g., "schemeTableau10", "schemeSet2", "schemeCategory10").
            colorScheme: "schemeTableau10",
            // Fallback fill color when no group column is present.
            defaultColor: "#2563eb"
          }, currentChart.options);
          const seen = /* @__PURE__ */ new Set();
          const dataset = [];
          for (const row of rows) {
            const label = row[labelCol]?.value;
            const rawPrimary = row[primaryValueCol]?.value;
            const value = Number(rawPrimary);
            if (!label || rawPrimary === void 0 || Number.isNaN(value) || value <= 0) {
              Logger.logSimple(`BubbleChart: skipped row (${labelCol}=${label}, ${primaryValueCol}=${rawPrimary})`);
              continue;
            }
            if (seen.has(label)) {
              continue;
            }
            seen.add(label);
            const secondaryRaw = secondaryValueCol ? row[secondaryValueCol]?.value : void 0;
            const secondaryNum = secondaryRaw !== void 0 ? Number(secondaryRaw) : void 0;
            dataset.push({
              label,
              value,
              secondaryValue: secondaryNum !== void 0 && !Number.isNaN(secondaryNum) ? secondaryNum : void 0,
              group: groupCol ? row[groupCol]?.value : void 0
            });
          }
          if (dataset.length === 0) {
            container.html('<div class="text-muted p-3">SPARQL result is not compatible with BubbleChart.</div>');
            return resolve();
          }
          container.style("position", "relative");
          container.style("width", opt.width);
          container.selectAll("*").remove();
          const render = () => {
            container.selectAll("svg, .sgv-d3-tooltip").remove();
            const totalWidth = Math.max(containerNode.clientWidth || 720, 320);
            const parsedHeight = Number.parseFloat(String(opt.height));
            const totalHeight = Number.isFinite(parsedHeight) && String(opt.height).includes("px") ? parsedHeight : Math.max(containerNode.clientHeight || 480, 320);
            const titleHeight = opt.title ? 32 : 8;
            const packSize = Math.max(Math.min(totalWidth - 24, totalHeight - titleHeight - 16), 180);
            const svg = container.append("svg").attr("width", totalWidth).attr("height", totalHeight).attr("viewBox", `0 0 ${totalWidth} ${totalHeight}`).style("display", "block").style("font-family", "system-ui, -apple-system, sans-serif");
            if (opt.title) {
              svg.append("text").attr("x", 16).attr("y", 22).attr("fill", "#0f172a").attr("font-size", "14px").attr("font-weight", "600").text(opt.title);
            }
            const groups = Array.from(new Set(dataset.map((d) => d.group).filter(Boolean)));
            const palette = d3[opt.colorScheme] || d3.schemeTableau10;
            const colorScale = d3.scaleOrdinal().domain(groups).range(palette);
            const root = d3.hierarchy({ children: dataset }).sum((d) => d.value).sort((a, b) => (b.value ?? 0) - (a.value ?? 0));
            const pack = d3.pack().size([packSize, packSize]).padding(Number(opt.bubblePadding) || 4);
            const leaves = pack(root).leaves();
            const offsetX = (totalWidth - packSize) / 2;
            const offsetY = titleHeight + Math.max((totalHeight - titleHeight - packSize) / 2, 0);
            const g = svg.append("g").attr("transform", `translate(${offsetX},${offsetY})`);
            const tooltip = container.append("div").attr("class", "sgv-d3-tooltip").style("position", "absolute").style("pointer-events", "none").style("opacity", "0").style("background", "rgba(15, 23, 42, 0.95)").style("color", "#f8fafc").style("padding", "8px 11px").style("border-radius", "6px").style("font-size", "12px").style("line-height", "1.45").style("box-shadow", "0 6px 16px rgba(0,0,0,0.18)").style("transition", "opacity 120ms ease");
            const nodes = g.selectAll("g.sgv-bubble").data(leaves).enter().append("g").attr("class", "sgv-bubble").attr("transform", (d) => `translate(${d.x},${d.y})`);
            nodes.append("circle").attr("r", (d) => d.r).attr("fill", (d) => d.data.group ? colorScale(d.data.group) : opt.defaultColor).attr("fill-opacity", 0.85).attr("stroke", "#ffffff").attr("stroke-width", 1.75).style("cursor", "pointer");
            if (opt.showLabels) {
              nodes.filter((d) => d.r >= Number(opt.minLabelRadius)).append("text").attr("text-anchor", "middle").attr("dy", "0.35em").attr("fill", "#ffffff").attr("font-size", (d) => `${Math.max(10, Math.min(14, d.r / 3.2))}px`).attr("font-weight", "600").style("pointer-events", "none").text((d) => {
                const maxChars = Math.max(4, Math.floor(d.r / 4.2));
                const txt = d.data.label;
                return txt.length > maxChars ? `${txt.slice(0, maxChars - 1)}\u2026` : txt;
              });
            }
            nodes.on("mouseenter", (event, d) => {
              d3.select(this).select("circle").attr("fill-opacity", 1).attr("stroke", "#0f172a").attr("stroke-width", 2.25);
              const [mx, my] = d3.pointer(event, containerNode);
              const lines = [
                `<strong>${d.data.label}</strong>`,
                `${primaryValueCol}: ${d.data.value.toLocaleString("en-US")}`
              ];
              if (secondaryValueCol && d.data.secondaryValue !== void 0) {
                lines.push(`${secondaryValueCol}: ${d.data.secondaryValue.toLocaleString("en-US")}`);
              }
              if (d.data.group) {
                lines.push(`${groupCol}: ${d.data.group}`);
              }
              tooltip.style("opacity", "1").style("left", `${Math.min(mx + 14, totalWidth - 200)}px`).style("top", `${Math.max(my - 42, 8)}px`).html(lines.join("<br/>"));
            }).on("mouseleave", () => {
              d3.select(this).select("circle").attr("fill-opacity", 0.85).attr("stroke", "#ffffff").attr("stroke-width", 1.75);
              tooltip.style("opacity", "0");
            });
            if (groups.length > 0) {
              const legend = svg.append("g").attr("transform", `translate(${Math.max(totalWidth - 170, 16)}, 42)`);
              groups.slice(0, 8).forEach((grp, idx) => {
                const row = legend.append("g").attr("transform", `translate(0, ${idx * 20})`);
                row.append("circle").attr("r", 5).attr("cx", 5).attr("cy", 0).attr("fill", colorScale(grp));
                row.append("text").attr("x", 16).attr("y", 4).attr("fill", "#334155").attr("font-size", "11px").text(grp.length > 16 ? `${grp.slice(0, 15)}\u2026` : grp);
              });
            }
          };
          render();
          if (typeof ResizeObserver !== "undefined") {
            const ro = new ResizeObserver(() => render());
            ro.observe(containerNode);
          }
          resolve();
        } catch (err) {
          reject(err);
        }
      });
    }
  };

  // src/d3/visualization/ColumnChart.ts
  var ColumnChart2 = class extends Chart {
    get icon() {
      return "far fa-chart-bar";
    }
    get label() {
      return "ColumnChart";
    }
    get subtext() {
      return "ColumnChart";
    }
    get classFullName() {
      return "d3.visualization.ColumnChart";
    }
    get tutorialFilename() {
      return "tutorial-d3_visualization_ColumnChart.html";
    }
    constructor() {
      super();
      this.addScript(Core.path + "lib/d3/dist/d3.min.js");
    }
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        try {
          const container = d3.select("#" + currentChart.container.id);
          const containerNode = container.node();
          if (!containerNode) {
            return resolve();
          }
          const cols = result?.head?.vars ?? [];
          const rows = result?.results?.bindings ?? [];
          if (cols.length < 2 || rows.length === 0) {
            container.html('<div class="text-muted p-3">No SPARQL data to display.</div>');
            return resolve();
          }
          const labelCol = cols[0];
          const valueCol = cols[1];
          const groupCol = cols[2];
          const dataset = [];
          for (const row of rows) {
            const label = row[labelCol]?.value;
            const rawValue = row[valueCol]?.value;
            const count = Number(rawValue);
            if (label === void 0 || rawValue === void 0 || Number.isNaN(count)) {
              Logger.logSimple(`ColumnChart: skipped row (${labelCol}=${label}, ${valueCol}=${rawValue})`);
              continue;
            }
            dataset.push({
              label,
              value: count,
              group: groupCol ? row[groupCol]?.value : void 0
            });
          }
          if (dataset.length === 0) {
            container.html('<div class="text-muted p-3">SPARQL result is not compatible with ColumnChart.</div>');
            return resolve();
          }
          const opt = Object.assign({
            // CSS width applied to the chart container (e.g., "100%").
            width: currentChart.width || "100%",
            // Total SVG height (CSS pixel length such as "420px"); falls back to currentChart.height or "420px".
            height: currentChart.height !== "" ? currentChart.height : "420px",
            // Chart title rendered above the plotting area.
            title: `${valueCol} by ${labelCol}`,
            // Default column fill color when no 3rd grouping column is provided.
            columnColor: "#0284c7",
            // Highlight fill color applied when hovering a column.
            hoverColor: "#0369a1",
            // Categorical D3 palette name used when a 3rd grouping column is present.
            colorScheme: "schemeTableau10",
            // Padding ratio between columns (0 to 0.8) passed to d3.scaleBand().padding().
            columnPadding: 0.22,
            // Whether to display formatted numeric labels above each column.
            showValues: false,
            // Angle in degrees for rotating category labels on the x-axis (e.g., 0, -35, -45).
            labelAngle: -35
          }, currentChart.options);
          container.style("position", "relative");
          container.style("width", opt.width);
          container.selectAll("*").remove();
          const render = () => {
            container.selectAll("svg, .sgv-d3-tooltip").remove();
            const totalWidth = Math.max(containerNode.clientWidth || 720, 320);
            const parsedHeight = Number.parseFloat(String(opt.height));
            const totalHeight = Number.isFinite(parsedHeight) && String(opt.height).includes("px") ? parsedHeight : Math.max(containerNode.clientHeight || 380, 260);
            const angle = Number(opt.labelAngle) || 0;
            const bottomMargin = Math.abs(angle) > 0 ? 72 : 44;
            const margin = { top: 40, right: 24, bottom: bottomMargin, left: 72 };
            const innerWidth = Math.max(totalWidth - margin.left - margin.right, 120);
            const innerHeight = Math.max(totalHeight - margin.top - margin.bottom, 120);
            const svg = container.append("svg").attr("width", totalWidth).attr("height", totalHeight).attr("viewBox", `0 0 ${totalWidth} ${totalHeight}`).style("display", "block").style("font-family", "system-ui, -apple-system, sans-serif");
            svg.append("text").attr("x", margin.left).attr("y", 22).attr("fill", "#0f172a").attr("font-size", "14px").attr("font-weight", "600").text(opt.title);
            const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);
            const groups = Array.from(new Set(dataset.map((d) => d.group).filter(Boolean)));
            const palette = d3[opt.colorScheme] || d3.schemeTableau10;
            const colorScale = d3.scaleOrdinal().domain(groups).range(palette);
            const padding = Math.min(Math.max(Number(opt.columnPadding) || 0.22, 0), 0.8);
            const xScale = d3.scaleBand().domain(dataset.map((d) => d.label)).range([0, innerWidth]).padding(padding);
            const maxVal = d3.max(dataset, (d) => d.value) ?? 0;
            const minVal = d3.min(dataset, (d) => d.value) ?? 0;
            const yScale = d3.scaleLinear().domain([Math.min(0, minVal), maxVal * 1.1 || 1]).nice().range([innerHeight, 0]);
            g.append("g").attr("class", "grid").call(
              d3.axisLeft(yScale).ticks(5).tickSize(-innerWidth).tickFormat(() => "")
            ).selectAll("line").attr("stroke", "#e2e8f0").attr("stroke-dasharray", "3,3");
            g.selectAll(".grid .domain").remove();
            const tooltip = container.append("div").attr("class", "sgv-d3-tooltip").style("position", "absolute").style("pointer-events", "none").style("opacity", "0").style("background", "rgba(15, 23, 42, 0.95)").style("color", "#f8fafc").style("padding", "8px 11px").style("border-radius", "6px").style("font-size", "12px").style("line-height", "1.45").style("box-shadow", "0 6px 16px rgba(0,0,0,0.18)").style("transition", "opacity 120ms ease");
            const getFill = (d) => d.group ? colorScale(d.group) : opt.columnColor;
            const columns = g.selectAll("rect.sgv-col").data(dataset).enter().append("rect").attr("class", "sgv-col").attr("x", (d) => xScale(d.label)).attr("y", (d) => yScale(Math.max(0, d.value))).attr("width", xScale.bandwidth()).attr("height", (d) => Math.abs(yScale(d.value) - yScale(0))).attr("rx", 3).attr("fill", getFill).style("cursor", "pointer");
            if (opt.showValues && xScale.bandwidth() >= 18) {
              g.selectAll("text.sgv-col-val").data(dataset).enter().append("text").attr("class", "sgv-col-val").attr("x", (d) => (xScale(d.label) ?? 0) + xScale.bandwidth() / 2).attr("y", (d) => yScale(d.value) - 6).attr("text-anchor", "middle").attr("fill", "#334155").attr("font-size", "10px").text((d) => d.value.toLocaleString("en-US"));
            }
            columns.on("mouseenter", (event, d) => {
              d3.select(this).attr("fill", opt.hoverColor);
              const [mx, my] = d3.pointer(event, containerNode);
              const lines = [
                `<strong>${d.label}</strong>`,
                `${valueCol}: ${d.value.toLocaleString("en-US")}`
              ];
              if (d.group) {
                lines.push(`${groupCol}: ${d.group}`);
              }
              tooltip.style("opacity", "1").style("left", `${Math.min(mx + 14, totalWidth - 190)}px`).style("top", `${Math.max(my - 42, 8)}px`).html(lines.join("<br/>"));
            }).on("mouseleave", (_event, d) => {
              d3.select(this).attr("fill", getFill(d));
              tooltip.style("opacity", "0");
            });
            const tickStride = Math.max(1, Math.ceil(dataset.length / 18));
            const tickLabels = dataset.map((d) => d.label).filter((_, idx) => idx % tickStride === 0);
            const xAxisGroup = g.append("g").attr("transform", `translate(0,${innerHeight})`).call(d3.axisBottom(xScale).tickValues(tickLabels));
            xAxisGroup.selectAll("text").attr("fill", "#475569").attr("font-size", "11px").attr("text-anchor", angle !== 0 ? "end" : "middle").attr("transform", angle !== 0 ? `rotate(${angle})` : null).attr("dx", angle !== 0 ? "-0.4em" : "0").attr("dy", angle !== 0 ? "0.4em" : "0.85em");
            g.append("g").call(d3.axisLeft(yScale).ticks(5).tickFormat(d3.format("~s"))).selectAll("text").attr("fill", "#475569").attr("font-size", "11px");
            if (groups.length > 0) {
              const legend = svg.append("g").attr("transform", `translate(${margin.left + 12}, 14)`);
              legend.remove();
            }
          };
          render();
          if (typeof ResizeObserver !== "undefined") {
            const ro = new ResizeObserver(() => render());
            ro.observe(containerNode);
          }
          resolve();
        } catch (err) {
          reject(err);
        }
      });
    }
  };

  // src/d3/visualization/Line.ts
  var Line = class _Line extends Chart {
    get icon() {
      return "fas fa-chart-line";
    }
    get label() {
      return "Line";
    }
    get subtext() {
      return "Line";
    }
    get classFullName() {
      return "d3.visualization.Line";
    }
    get tutorialFilename() {
      return "tutorial-d3_visualization_Line.html";
    }
    constructor() {
      super();
      this.addScript(Core.path + "lib/d3/dist/d3.min.js");
    }
    static parseXValue(raw) {
      const trimmed = raw.trim();
      if (/^-?\d{4}$/.test(trimmed)) {
        const year = Number(trimmed);
        return { value: new Date(Date.UTC(year, 0, 1)), isDate: true };
      }
      const parsedTime = Date.parse(trimmed);
      if (!Number.isNaN(parsedTime) && /[-T:]/.test(trimmed)) {
        return { value: new Date(parsedTime), isDate: true };
      }
      const num = Number(trimmed);
      if (!Number.isNaN(num)) {
        return { value: num, isDate: false };
      }
      return { value: NaN, isDate: false };
    }
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        try {
          const container = d3.select("#" + currentChart.container.id);
          const containerNode = container.node();
          if (!containerNode) {
            return resolve();
          }
          const cols = result?.head?.vars ?? [];
          const rows = result?.results?.bindings ?? [];
          if (cols.length < 2 || rows.length === 0) {
            container.html('<div class="text-muted p-3">No SPARQL data to display.</div>');
            return resolve();
          }
          const xCol = cols[0];
          const yCol = cols[1];
          const seriesCol = cols[2];
          const points = [];
          for (const row of rows) {
            const xRaw = row[xCol]?.value;
            const yRaw = row[yCol]?.value;
            const yNum = Number(yRaw);
            if (xRaw === void 0 || yRaw === void 0 || Number.isNaN(yNum)) {
              Logger.logSimple(`Line: skipped row (${xCol}=${xRaw}, ${yCol}=${yRaw})`);
              continue;
            }
            const parsedX = _Line.parseXValue(xRaw);
            if (typeof parsedX.value === "number" && Number.isNaN(parsedX.value)) {
              Logger.logSimple(`Line: non-numeric/date x value (${xRaw})`);
              continue;
            }
            points.push({
              rawLabel: xRaw,
              xValue: parsedX.value,
              yValue: yNum,
              isDate: parsedX.isDate,
              series: seriesCol ? row[seriesCol]?.value ?? yCol : yCol
            });
          }
          if (points.length === 0) {
            container.html('<div class="text-muted p-3">SPARQL result is not compatible with Line.</div>');
            return resolve();
          }
          const opt = Object.assign({
            // CSS width applied to the chart container (e.g., "100%").
            width: currentChart.width || "100%",
            // Total SVG height (CSS pixel length such as "440px"); falls back to currentChart.height or "440px".
            height: currentChart.height !== "" ? currentChart.height : "440px",
            // Chart title rendered above the plot area.
            title: `${yCol} over ${xCol}`,
            // Default stroke color for single-series lines (CSS color / hex).
            strokeColor: "#1d4ed8",
            // Stroke width in pixels for each line path.
            strokeWidth: 2.25,
            // Whether to smooth lines using d3.curveMonotoneX (false for straight segments).
            smooth: true,
            // Whether to draw circular markers on each data point.
            showMarkers: true,
            // Categorical D3 palette name used when a 3rd series column is provided.
            colorScheme: "schemeTableau10"
          }, currentChart.options);
          const useTimeScale = points.every((p) => p.isDate);
          const seriesNames = Array.from(new Set(points.map((p) => p.series)));
          const isMultiSeries = Boolean(seriesCol) && seriesNames.length > 1;
          const grouped = [];
          for (const entry of Array.from(d3.group(points, (d) => d.series))) {
            const [name, vals] = entry;
            const sorted = [...vals].sort((a, b) => useTimeScale ? a.xValue.getTime() - b.xValue.getTime() : Number(a.xValue) - Number(b.xValue));
            grouped.push({ name, values: sorted });
          }
          container.style("position", "relative");
          container.style("width", opt.width);
          container.selectAll("*").remove();
          const render = () => {
            container.selectAll("svg, .sgv-d3-tooltip").remove();
            const totalWidth = Math.max(containerNode.clientWidth || 720, 320);
            const parsedHeight = Number.parseFloat(String(opt.height));
            const totalHeight = Number.isFinite(parsedHeight) && String(opt.height).includes("px") ? parsedHeight : Math.max(containerNode.clientHeight || 380, 260);
            const legendHeight = isMultiSeries ? 26 : 0;
            const margin = { top: 38 + legendHeight, right: 28, bottom: 44, left: 72 };
            const innerWidth = Math.max(totalWidth - margin.left - margin.right, 120);
            const innerHeight = Math.max(totalHeight - margin.top - margin.bottom, 120);
            const svg = container.append("svg").attr("width", totalWidth).attr("height", totalHeight).attr("viewBox", `0 0 ${totalWidth} ${totalHeight}`).style("display", "block").style("font-family", "system-ui, -apple-system, sans-serif");
            svg.append("text").attr("x", margin.left).attr("y", 22).attr("fill", "#0f172a").attr("font-size", "14px").attr("font-weight", "600").text(opt.title);
            const palette = d3[opt.colorScheme] || d3.schemeTableau10;
            const colorScale = d3.scaleOrdinal().domain(seriesNames).range(palette);
            const getSeriesColor = (name) => isMultiSeries ? colorScale(name) : opt.strokeColor;
            if (isMultiSeries) {
              const legend = svg.append("g").attr("transform", `translate(${margin.left}, 40)`);
              let cursorX = 0;
              grouped.forEach((s) => {
                const item = legend.append("g").attr("transform", `translate(${cursorX}, 0)`);
                item.append("line").attr("x1", 0).attr("y1", 0).attr("x2", 16).attr("y2", 0).attr("stroke", getSeriesColor(s.name)).attr("stroke-width", 2.5);
                const txt = item.append("text").attr("x", 22).attr("y", 4).attr("fill", "#334155").attr("font-size", "11px").text(s.name);
                const bbox = txt.node()?.getBBox();
                cursorX += bbox ? bbox.width + 38 : 110;
              });
            }
            const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);
            const xScale = useTimeScale ? d3.scaleUtc().domain(d3.extent(points, (d) => d.xValue)).range([0, innerWidth]) : d3.scaleLinear().domain(d3.extent(points, (d) => Number(d.xValue))).nice().range([0, innerWidth]);
            const yMax = d3.max(points, (d) => d.yValue) ?? 0;
            const yMin = d3.min(points, (d) => d.yValue) ?? 0;
            const yPad = (yMax - yMin) * 0.08 || 1;
            const yScale = d3.scaleLinear().domain([Math.min(0, yMin - yPad * 0.2), yMax + yPad]).nice().range([innerHeight, 0]);
            g.append("g").attr("class", "grid").call(
              d3.axisLeft(yScale).ticks(5).tickSize(-innerWidth).tickFormat(() => "")
            ).selectAll("line").attr("stroke", "#e2e8f0").attr("stroke-dasharray", "3,3");
            g.selectAll(".grid .domain").remove();
            const curve = opt.smooth ? d3.curveMonotoneX : d3.curveLinear;
            const lineGen = d3.line().curve(curve).x((d) => xScale(d.xValue)).y((d) => yScale(d.yValue));
            grouped.forEach((s) => {
              g.append("path").datum(s.values).attr("fill", "none").attr("stroke", getSeriesColor(s.name)).attr("stroke-width", Number(opt.strokeWidth) || 2.25).attr("stroke-linejoin", "round").attr("stroke-linecap", "round").attr("d", lineGen);
            });
            const xAxis = useTimeScale ? d3.axisBottom(xScale).ticks(Math.min(points.length, 8)).tickFormat(d3.utcFormat("%Y")) : d3.axisBottom(xScale).ticks(6);
            g.append("g").attr("transform", `translate(0,${innerHeight})`).call(xAxis).selectAll("text").attr("fill", "#475569").attr("font-size", "11px");
            g.append("g").call(d3.axisLeft(yScale).ticks(5).tickFormat(d3.format("~s"))).selectAll("text").attr("fill", "#475569").attr("font-size", "11px");
            const tooltip = container.append("div").attr("class", "sgv-d3-tooltip").style("position", "absolute").style("pointer-events", "none").style("opacity", "0").style("background", "rgba(15, 23, 42, 0.95)").style("color", "#f8fafc").style("padding", "7px 10px").style("border-radius", "6px").style("font-size", "12px").style("line-height", "1.45").style("box-shadow", "0 6px 16px rgba(0,0,0,0.18)").style("transition", "opacity 120ms ease");
            if (opt.showMarkers) {
              g.selectAll("circle.sgv-line-pt").data(points).enter().append("circle").attr("class", "sgv-line-pt").attr("cx", (d) => xScale(d.xValue)).attr("cy", (d) => yScale(d.yValue)).attr("r", 3.5).attr("fill", "#ffffff").attr("stroke", (d) => getSeriesColor(d.series)).attr("stroke-width", 2).on("mouseenter", (event, d) => {
                d3.select(this).attr("r", 5.5);
                const [mx, my] = d3.pointer(event, containerNode);
                const lines = [
                  `<strong>${d.rawLabel}</strong>`,
                  `${yCol}: ${d.yValue.toLocaleString("en-US")}`
                ];
                if (isMultiSeries) {
                  lines.splice(1, 0, `Series: ${d.series}`);
                }
                tooltip.style("opacity", "1").style("left", `${Math.min(mx + 14, totalWidth - 190)}px`).style("top", `${Math.max(my - 42, 8)}px`).html(lines.join("<br/>"));
              }).on("mouseleave", () => {
                d3.select(this).attr("r", 3.5);
                tooltip.style("opacity", "0");
              });
            }
          };
          render();
          if (typeof ResizeObserver !== "undefined") {
            const ro = new ResizeObserver(() => render());
            ro.observe(containerNode);
          }
          resolve();
        } catch (err) {
          reject(err);
        }
      });
    }
  };

  // src/d3/visualization/Pie.ts
  var Pie2 = class extends Chart {
    get icon() {
      return "fas fa-chart-pie";
    }
    get label() {
      return "Pie";
    }
    get subtext() {
      return "Pie";
    }
    get classFullName() {
      return "d3.visualization.Pie";
    }
    get tutorialFilename() {
      return "tutorial-d3_visualization_Pie.html";
    }
    constructor() {
      super();
      this.addScript(Core.path + "lib/d3/dist/d3.min.js");
    }
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        try {
          const container = d3.select("#" + currentChart.container.id);
          const containerNode = container.node();
          if (!containerNode) {
            return resolve();
          }
          const cols = result?.head?.vars ?? [];
          const rows = result?.results?.bindings ?? [];
          if (cols.length < 2 || rows.length === 0) {
            container.html('<div class="text-muted p-3">No SPARQL data to display.</div>');
            return resolve();
          }
          const labelCol = cols[0];
          const valueCol = cols[1];
          const dataset = [];
          for (const row of rows) {
            const label = row[labelCol]?.value;
            const rawValue = row[valueCol]?.value;
            const count = Number(rawValue);
            if (!label || rawValue === void 0 || Number.isNaN(count) || count < 0) {
              Logger.logSimple(`Pie: skipped row (${labelCol}=${label}, ${valueCol}=${rawValue})`);
              continue;
            }
            dataset.push({ label, value: count });
          }
          if (dataset.length === 0) {
            container.html('<div class="text-muted p-3">SPARQL result is not compatible with Pie.</div>');
            return resolve();
          }
          const opt = Object.assign({
            // CSS width applied to the chart container (e.g., "100%").
            width: currentChart.width || "100%",
            // Total SVG height (CSS pixel length such as "420px"); falls back to currentChart.height or "420px".
            height: currentChart.height !== "" ? currentChart.height : "420px",
            // Chart title rendered above the pie/donut chart.
            title: `${valueCol} by ${labelCol}`,
            // Inner radius ratio (0 for a classic pie, e.g., 0.55 for a donut chart).
            donutRatio: 0,
            // Padding angle in radians between adjacent slices.
            padAngle: 0.015,
            // Categorical D3 color palette name (e.g., "schemeTableau10", "schemeSet2", "schemeCategory10").
            colorScheme: "schemeTableau10",
            // Whether to display the side/bottom legend.
            showLegend: true,
            // Whether to show percentage labels inside sufficiently large slices.
            showPercentages: true,
            // Minimum slice angle (in radians) required to render an inside percentage label.
            minLabelAngle: 0.35
          }, currentChart.options);
          const totalValue = d3.sum(dataset, (d) => d.value);
          if (totalValue <= 0) {
            container.html('<div class="text-muted p-3">Total value is zero; nothing to render.</div>');
            return resolve();
          }
          container.style("position", "relative");
          container.style("width", opt.width);
          container.selectAll("*").remove();
          const render = () => {
            container.selectAll("svg, .sgv-d3-tooltip").remove();
            const totalWidth = Math.max(containerNode.clientWidth || 680, 320);
            const parsedHeight = Number.parseFloat(String(opt.height));
            const totalHeight = Number.isFinite(parsedHeight) && String(opt.height).includes("px") ? parsedHeight : Math.max(containerNode.clientHeight || 380, 280);
            const titleSpace = opt.title ? 34 : 12;
            const showLegend = Boolean(opt.showLegend);
            const legendWidth = showLegend && totalWidth >= 560 ? 190 : 0;
            const bottomLegendHeight = showLegend && legendWidth === 0 ? Math.min(dataset.length * 22 + 12, 140) : 0;
            const plotWidth = Math.max(totalWidth - legendWidth - 24, 160);
            const plotHeight = Math.max(totalHeight - titleSpace - bottomLegendHeight - 16, 160);
            const outerRadius = Math.max(Math.min(plotWidth, plotHeight) / 2 - 8, 40);
            const ratio = Math.min(Math.max(Number(opt.donutRatio) || 0, 0), 0.85);
            const innerRadius = outerRadius * ratio;
            const svg = container.append("svg").attr("width", totalWidth).attr("height", totalHeight).attr("viewBox", `0 0 ${totalWidth} ${totalHeight}`).style("display", "block").style("font-family", "system-ui, -apple-system, sans-serif");
            if (opt.title) {
              svg.append("text").attr("x", 16).attr("y", 22).attr("fill", "#0f172a").attr("font-size", "14px").attr("font-weight", "600").text(opt.title);
            }
            const palette = d3[opt.colorScheme] || d3.schemeTableau10;
            const colorScale = d3.scaleOrdinal().domain(dataset.map((d) => d.label)).range(palette);
            const pieGen = d3.pie().value((d) => d.value).padAngle(Math.min(Math.max(Number(opt.padAngle) || 0, 0), 0.1)).sort(null);
            const arcGen = d3.arc().innerRadius(innerRadius).outerRadius(outerRadius).cornerRadius(3);
            const hoverArcGen = d3.arc().innerRadius(innerRadius).outerRadius(outerRadius + 6).cornerRadius(3);
            const chartGroup = svg.append("g").attr("transform", `translate(${16 + plotWidth / 2},${titleSpace + plotHeight / 2})`);
            const tooltip = container.append("div").attr("class", "sgv-d3-tooltip").style("position", "absolute").style("pointer-events", "none").style("opacity", "0").style("background", "rgba(15, 23, 42, 0.95)").style("color", "#f8fafc").style("padding", "8px 11px").style("border-radius", "6px").style("font-size", "12px").style("line-height", "1.45").style("box-shadow", "0 6px 16px rgba(0,0,0,0.18)").style("transition", "opacity 120ms ease");
            const arcs = pieGen(dataset);
            const slices = chartGroup.selectAll("path.sgv-slice").data(arcs).enter().append("path").attr("class", "sgv-slice").attr("d", arcGen).attr("fill", (d) => colorScale(d.data.label)).attr("stroke", "#ffffff").attr("stroke-width", 1.5).style("cursor", "pointer");
            slices.on("mouseenter", function(event, d) {
              d3.select(this).transition().duration(120).attr("d", hoverArcGen);
              const pct = (d.data.value / totalValue * 100).toFixed(1);
              const [mx, my] = d3.pointer(event, containerNode);
              tooltip.style("opacity", "1").style("left", `${Math.min(mx + 14, totalWidth - 195)}px`).style("top", `${Math.max(my - 42, 8)}px`).html(
                `<strong>${d.data.label}</strong><br/>${valueCol}: ${d.data.value.toLocaleString("en-US")} (${pct}%)`
              );
            }).on("mouseleave", function() {
              d3.select(this).transition().duration(120).attr("d", arcGen);
              tooltip.style("opacity", "0");
            });
            if (opt.showPercentages) {
              const minAngle = Number(opt.minLabelAngle) || 0.35;
              chartGroup.selectAll("text.sgv-slice-pct").data(arcs.filter((d) => d.endAngle - d.startAngle >= minAngle)).enter().append("text").attr("class", "sgv-slice-pct").attr("transform", (d) => `translate(${arcGen.centroid(d)})`).attr("text-anchor", "middle").attr("dy", "0.35em").attr("fill", "#ffffff").attr("font-size", "11px").attr("font-weight", "600").style("pointer-events", "none").text((d) => `${Math.round(d.data.value / totalValue * 100)}%`);
            }
            if (showLegend) {
              const legendGroup = legendWidth > 0 ? svg.append("g").attr("transform", `translate(${totalWidth - legendWidth + 8},${titleSpace + 12})`) : svg.append("g").attr("transform", `translate(16,${titleSpace + plotHeight + 16})`);
              dataset.forEach((item, idx) => {
                const row = legendGroup.append("g").attr("transform", legendWidth > 0 ? `translate(0, ${idx * 24})` : `translate(${idx % 2 * (totalWidth / 2 - 16)}, ${Math.floor(idx / 2) * 22})`);
                row.append("rect").attr("width", 12).attr("height", 12).attr("rx", 2).attr("fill", colorScale(item.label));
                const pct = (item.value / totalValue * 100).toFixed(1);
                const maxChars = legendWidth > 0 ? 15 : 18;
                const shortLabel = item.label.length > maxChars ? `${item.label.slice(0, maxChars - 1)}\u2026` : item.label;
                row.append("text").attr("x", 18).attr("y", 10).attr("fill", "#334155").attr("font-size", "11.5px").text(`${shortLabel} (${pct}%)`);
              });
            }
          };
          render();
          if (typeof ResizeObserver !== "undefined") {
            const ro = new ResizeObserver(() => render());
            ro.observe(containerNode);
          }
          resolve();
        } catch (err) {
          reject(err);
        }
      });
    }
  };

  // src/d3/visualization/ScatterChart.ts
  var ScatterChart2 = class extends Chart {
    get icon() {
      return "fas fa-braille";
    }
    get label() {
      return "ScatterChart";
    }
    get subtext() {
      return "ScatterChart";
    }
    get classFullName() {
      return "d3.visualization.ScatterChart";
    }
    get tutorialFilename() {
      return "tutorial-d3_visualization_ScatterChart.html";
    }
    constructor() {
      super();
      this.addScript(Core.path + "lib/d3/dist/d3.min.js");
    }
    draw(result) {
      const currentChart = this;
      return new Promise((resolve, reject) => {
        try {
          const container = d3.select("#" + currentChart.container.id);
          const containerNode = container.node();
          if (!containerNode) {
            return resolve();
          }
          const cols = result?.head?.vars ?? [];
          const rows = result?.results?.bindings ?? [];
          if (cols.length < 3 || rows.length === 0) {
            container.html('<div class="text-muted p-3">No SPARQL data to display.</div>');
            return resolve();
          }
          const labelCol = cols[0];
          const xCol = cols[1];
          const yCol = cols[2];
          const groupCol = cols[3];
          const opt = Object.assign({
            // CSS width applied to the chart container (e.g., "100%").
            width: currentChart.width || "100%",
            // Total SVG height (CSS pixel length such as "500px"); falls back to currentChart.height or "500px".
            height: currentChart.height !== "" ? currentChart.height : "500px",
            // Chart title rendered above the plotting area.
            title: `${yCol} vs. ${xCol}`,
            // Scale type for the x-axis: "linear" or "log" (positive values required for log).
            xScaleType: "linear",
            // Scale type for the y-axis: "linear" or "log" (positive values required for log).
            yScaleType: "linear",
            // Circle radius in pixels for each plotted point.
            pointRadius: 5.5,
            // Categorical D3 palette name used when a 4th grouping column is provided.
            colorScheme: "schemeTableau10",
            // Fallback fill color when no grouping column is present.
            defaultColor: "#2563eb",
            // Whether to display short text labels next to each point.
            showLabels: false
          }, currentChart.options);
          const useLogX = String(opt.xScaleType).toLowerCase() === "log";
          const useLogY = String(opt.yScaleType).toLowerCase() === "log";
          const dataset = [];
          for (const row of rows) {
            const label = row[labelCol]?.value ?? "";
            const xVal = Number(row[xCol]?.value);
            const yVal = Number(row[yCol]?.value);
            if (Number.isNaN(xVal) || Number.isNaN(yVal)) {
              Logger.logSimple(`ScatterChart: skipped row (${labelCol}=${label}, ${xCol}=${row[xCol]?.value}, ${yCol}=${row[yCol]?.value})`);
              continue;
            }
            if (useLogX && xVal <= 0 || useLogY && yVal <= 0) {
              continue;
            }
            dataset.push({
              label,
              x: xVal,
              y: yVal,
              group: groupCol ? row[groupCol]?.value : void 0
            });
          }
          if (dataset.length === 0) {
            container.html('<div class="text-muted p-3">SPARQL result is not compatible with ScatterChart.</div>');
            return resolve();
          }
          container.style("position", "relative");
          container.style("width", opt.width);
          container.selectAll("*").remove();
          const render = () => {
            container.selectAll("svg, .sgv-d3-tooltip").remove();
            const totalWidth = Math.max(containerNode.clientWidth || 720, 320);
            const parsedHeight = Number.parseFloat(String(opt.height));
            const totalHeight = Number.isFinite(parsedHeight) && String(opt.height).includes("px") ? parsedHeight : Math.max(containerNode.clientHeight || 460, 280);
            const groups = Array.from(new Set(dataset.map((d) => d.group).filter(Boolean)));
            const hasLegend = groups.length > 0 && totalWidth >= 600;
            const rightMargin = hasLegend ? 170 : 28;
            const margin = { top: 40, right: rightMargin, bottom: 52, left: 76 };
            const innerWidth = Math.max(totalWidth - margin.left - margin.right, 120);
            const innerHeight = Math.max(totalHeight - margin.top - margin.bottom, 120);
            const svg = container.append("svg").attr("width", totalWidth).attr("height", totalHeight).attr("viewBox", `0 0 ${totalWidth} ${totalHeight}`).style("display", "block").style("font-family", "system-ui, -apple-system, sans-serif");
            svg.append("text").attr("x", margin.left).attr("y", 22).attr("fill", "#0f172a").attr("font-size", "14px").attr("font-weight", "600").text(opt.title);
            const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);
            const xExtent = d3.extent(dataset, (d) => d.x);
            const yExtent = d3.extent(dataset, (d) => d.y);
            const xScale = useLogX ? d3.scaleLog().domain([xExtent[0] * 0.9, xExtent[1] * 1.1]).range([0, innerWidth]) : d3.scaleLinear().domain(xExtent).nice().range([0, innerWidth]);
            const yScale = useLogY ? d3.scaleLog().domain([yExtent[0] * 0.9, yExtent[1] * 1.1]).range([innerHeight, 0]) : d3.scaleLinear().domain(yExtent).nice().range([innerHeight, 0]);
            const palette = d3[opt.colorScheme] || d3.schemeTableau10;
            const colorScale = d3.scaleOrdinal().domain(groups).range(palette);
            g.append("g").attr("class", "grid-y").call(d3.axisLeft(yScale).ticks(5).tickSize(-innerWidth).tickFormat(() => "")).selectAll("line").attr("stroke", "#e2e8f0").attr("stroke-dasharray", "3,3");
            g.selectAll(".grid-y .domain").remove();
            g.append("g").attr("class", "grid-x").attr("transform", `translate(0,${innerHeight})`).call(d3.axisBottom(xScale).ticks(5).tickSize(-innerHeight).tickFormat(() => "")).selectAll("line").attr("stroke", "#f1f5f9").attr("stroke-dasharray", "3,3");
            g.selectAll(".grid-x .domain").remove();
            const tooltip = container.append("div").attr("class", "sgv-d3-tooltip").style("position", "absolute").style("pointer-events", "none").style("opacity", "0").style("background", "rgba(15, 23, 42, 0.95)").style("color", "#f8fafc").style("padding", "8px 11px").style("border-radius", "6px").style("font-size", "12px").style("line-height", "1.45").style("box-shadow", "0 6px 16px rgba(0,0,0,0.18)").style("transition", "opacity 120ms ease");
            const radius = Number(opt.pointRadius) || 5.5;
            const dots = g.selectAll("circle.sgv-dot").data(dataset).enter().append("circle").attr("class", "sgv-dot").attr("cx", (d) => xScale(d.x)).attr("cy", (d) => yScale(d.y)).attr("r", radius).attr("fill", (d) => d.group ? colorScale(d.group) : opt.defaultColor).attr("fill-opacity", 0.82).attr("stroke", "#ffffff").attr("stroke-width", 1.5).style("cursor", "pointer");
            dots.on("mouseenter", function(event, d) {
              d3.select(this).attr("r", radius + 2.5).attr("fill-opacity", 1).attr("stroke", "#0f172a");
              const [mx, my] = d3.pointer(event, containerNode);
              const lines = [
                `<strong>${d.label || "Point"}</strong>`,
                `${xCol}: ${d.x.toLocaleString("en-US")}`,
                `${yCol}: ${d.y.toLocaleString("en-US")}`
              ];
              if (d.group) {
                lines.push(`${groupCol}: ${d.group}`);
              }
              tooltip.style("opacity", "1").style("left", `${Math.min(mx + 14, totalWidth - 205)}px`).style("top", `${Math.max(my - 48, 8)}px`).html(lines.join("<br/>"));
            }).on("mouseleave", function() {
              d3.select(this).attr("r", radius).attr("fill-opacity", 0.82).attr("stroke", "#ffffff");
              tooltip.style("opacity", "0");
            });
            if (opt.showLabels) {
              g.selectAll("text.sgv-dot-label").data(dataset).enter().append("text").attr("class", "sgv-dot-label").attr("x", (d) => xScale(d.x) + radius + 4).attr("y", (d) => yScale(d.y) + 3.5).attr("fill", "#334155").attr("font-size", "10px").style("pointer-events", "none").text((d) => d.label);
            }
            const xAxis = useLogX ? d3.axisBottom(xScale).ticks(5, "~s") : d3.axisBottom(xScale).ticks(6).tickFormat(d3.format("~s"));
            const yAxis = useLogY ? d3.axisLeft(yScale).ticks(5, "~s") : d3.axisLeft(yScale).ticks(5).tickFormat(d3.format("~s"));
            g.append("g").attr("transform", `translate(0,${innerHeight})`).call(xAxis).selectAll("text").attr("fill", "#475569").attr("font-size", "11px");
            g.append("g").call(yAxis).selectAll("text").attr("fill", "#475569").attr("font-size", "11px");
            svg.append("text").attr("x", margin.left + innerWidth / 2).attr("y", totalHeight - 10).attr("text-anchor", "middle").attr("fill", "#334155").attr("font-size", "12px").text(xCol);
            svg.append("text").attr("transform", `translate(16,${margin.top + innerHeight / 2}) rotate(-90)`).attr("text-anchor", "middle").attr("fill", "#334155").attr("font-size", "12px").text(yCol);
            if (hasLegend) {
              const legend = svg.append("g").attr("transform", `translate(${totalWidth - rightMargin + 16},${margin.top + 8})`);
              groups.slice(0, 10).forEach((grp, idx) => {
                const row = legend.append("g").attr("transform", `translate(0, ${idx * 22})`);
                row.append("circle").attr("r", 5).attr("cx", 5).attr("cy", 0).attr("fill", colorScale(grp));
                row.append("text").attr("x", 16).attr("y", 4).attr("fill", "#334155").attr("font-size", "11px").text(grp.length > 16 ? `${grp.slice(0, 15)}\u2026` : grp);
              });
            }
          };
          render();
          if (typeof ResizeObserver !== "undefined") {
            const ro = new ResizeObserver(() => render());
            ro.observe(containerNode);
          }
          resolve();
        } catch (err) {
          reject(err);
        }
      });
    }
  };

  // src/d3.ts
  var visualization4 = visualization_exports4;

  // src/leaflet.ts
  var leaflet_exports = {};
  __export(leaflet_exports, {
    API: () => API2,
    visualization: () => visualization5
  });

  // src/leaflet/visualization.ts
  var visualization_exports5 = {};
  __export(visualization_exports5, {
    Map: () => Map2
  });

  // src/leaflet/visualization/Map.ts
  var Map2 = class _Map extends Chart {
    constructor() {
      super();
      this._resizeObserver = null;
      this._leafletMap = null;
      this.addCss(Core.path + "lib/leaflet/dist/leaflet.css");
      this.addCss(Core.path + "lib/leaflet.markercluster/dist/MarkerCluster.Default.css");
      const dep = this.addScript(Core.path + "lib/leaflet/dist/leaflet.js");
      this.addScript(Core.path + "lib/leaflet.markercluster/dist/leaflet.markercluster.js", dep);
    }
    get icon() {
      return "fa fa-map";
    }
    get label() {
      return "Map";
    }
    get subtext() {
      return "Map";
    }
    get classFullName() {
      return "leaflet.visualization.Map";
    }
    get tutorialFilename() {
      return "tutorial-leaflet_visualization_Map.html";
    }
    /**
     * Renders a Leaflet map from SPARQL bindings.
     * @memberOf Map
     * @returns {Promise<void>}
     * @param result
     */
    async draw(result) {
      const currentChart = this;
      const cols = result?.head?.vars ?? [];
      const rows = result?.results?.bindings ?? [];
      const noCols = cols.length;
      const noRows = rows.length;
      const geoJsonCache = {};
      for (let i = 0; i < rows.length; i++) {
        const cell = rows[i]?.[cols[0]];
        if (cell && cell.type === "uri") {
          const mapUri = cell.value;
          try {
            if (mapUri.indexOf("commons.wikimedia.org/data/main/") === -1) {
              const raw = await _Map.makeRequest("GET", mapUri);
              geoJsonCache[i] = JSON.parse(raw);
            } else {
              const title = mapUri.substring(mapUri.lastIndexOf("/Data:") + 6);
              const urlRequest = "https://commons.wikimedia.org/w/api.php?format=json&formatversion=2&action=jsondata&title=" + encodeURIComponent(title) + "&origin=*";
              const raw = await _Map.makeRequest("GET", urlRequest);
              const payload = JSON.parse(raw);
              if (payload?.jsondata?.data) {
                geoJsonCache[i] = payload.jsondata.data;
              }
            }
          } catch (error) {
            console.error(error);
          }
        }
      }
      return new Promise((resolve, reject) => {
        let messageError = "";
        const messageErrorParameters = "Incorrect parameters. Expected columns: [ wktLiteral (geosparql:wktLiteral) | latitude longitude ] title (optional) description (optional) link (optional) image (optional).";
        const idChart = `${currentChart.container.id}-leaflet`;
        const element = document.getElementById(currentChart.container.id);
        if (!element) {
          return resolve();
        }
        if (currentChart._resizeObserver) {
          currentChart._resizeObserver.disconnect();
          currentChart._resizeObserver = null;
        }
        if (currentChart._leafletMap) {
          currentChart._leafletMap.remove();
          currentChart._leafletMap = null;
        }
        const height = currentChart.height !== "" ? currentChart.height : "500px";
        const opt = Object.assign({
          // Container width and height forwarded to the inner Leaflet wrapper.
          width: currentChart.width,
          height,
          // Default OpenStreetMap raster tile template (no API token required).
          tileLayerTemplate: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
          // Default attribution HTML when tileLayerAttribution is omitted.
          tileLayerAttributionHTML: '\xA9 <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap contributors</a>',
          // Custom attribution text (overrides tileLayerAttributionHTML when set).
          tileLayerAttribution: null,
          // Optional link wrapping tileLayerAttribution.
          tileLayerAttributionLink: null,
          // Maximum zoom supported by the tile provider.
          tileLayerMaxZoom: 19,
          // Tile dimension in pixels (standard Leaflet raster default).
          tileLayerTileSize: 256,
          // Zoom offset applied to tile requests.
          tileLayerZoomOffset: 0,
          // Flips Y-axis numbering for TMS tile services when true.
          tileLayerTms: false,
          // Fallback zoom level when fitting bounds is not possible.
          tileLayerZoom: 13
        }, currentChart.options);
        element.innerHTML = `<div id="${idChart}" style="width: ${opt.width}; height: ${opt.height};"></div>`;
        let tileAttributionFinal;
        if (opt.tileLayerAttribution != null) {
          tileAttributionFinal = opt.tileLayerAttributionLink != null ? `<a href="${opt.tileLayerAttributionLink}" target="_blank">${opt.tileLayerAttribution}</a>` : opt.tileLayerAttribution;
        } else {
          tileAttributionFinal = opt.tileLayerAttributionHTML;
        }
        const tileLayer = new L.tileLayer(opt.tileLayerTemplate, {
          attribution: tileAttributionFinal,
          tileSize: opt.tileLayerTileSize,
          zoomOffset: opt.tileLayerZoomOffset,
          maxZoom: opt.tileLayerMaxZoom,
          tms: opt.tileLayerTms
        });
        const map = L.map(idChart, { layers: [tileLayer] });
        currentChart._leafletMap = map;
        const markers = L.markerClusterGroup({
          chunkedLoading: true,
          spiderfyOnMaxZoom: true,
          showCoverageOnHover: true,
          zoomToBoundsOnClick: true
        });
        const groupArray = [];
        if (noCols < 1) {
          messageError = messageErrorParameters;
        } else {
          for (let r = 0; r < rows.length; r++) {
            const row = rows[r];
            const firstCell = row?.[cols[0]];
            if (!firstCell) {
              continue;
            }
            if (Object.prototype.hasOwnProperty.call(geoJsonCache, r)) {
              const geoJSON = L.geoJSON(geoJsonCache[r]);
              geoJSON.addTo(map);
              groupArray.push(geoJSON);
              continue;
            }
            const wktLiteralType = firstCell.datatype;
            if (wktLiteralType === "http://www.opengis.net/ont/geosparql#wktLiteral" || wktLiteralType === "http://www.openlinksw.com/schemas/virtrdf#Geometry") {
              try {
                const wktLiteral = WktLiteral.create(firstCell.value);
                if (wktLiteral instanceof PointWktLiteral) {
                  const pt = wktLiteral;
                  let marker = L.marker([pt.lat, pt.long]);
                  marker = _Map.readOtherParametersWithPoint(row, cols.slice(1), marker);
                  markers.addLayer(marker);
                  groupArray.push(marker);
                } else if (wktLiteral instanceof LinestringWktLiteral) {
                  const line = wktLiteral;
                  const latlngs = line.points.map((p) => [p.lat, p.long]);
                  let polyline = L.polyline(latlngs, { color: "red" });
                  polyline = _Map.readOtherParametersWithPoint(row, cols.slice(1), polyline);
                  polyline.addTo(map);
                  groupArray.push(polyline);
                } else if (wktLiteral instanceof EnvelopeWktLiteral) {
                  const env = wktLiteral;
                  const bounds = [[env.minLat, env.minLong], [env.maxLat, env.maxLong]];
                  let rectangle = L.rectangle(bounds, { color: "#ff7800", weight: 1 });
                  rectangle = _Map.readOtherParametersWithPoint(row, cols.slice(1), rectangle);
                  rectangle.addTo(map);
                  groupArray.push(rectangle);
                } else if (wktLiteral instanceof PolygonWktLiteral) {
                  const poly = wktLiteral;
                  const latlngs = poly.points.map((p) => [p.lat, p.long]);
                  let polygon = L.polygon(latlngs, { color: "green", weight: 1 });
                  polygon = _Map.readOtherParametersWithPoint(row, cols.slice(1), polygon);
                  polygon.addTo(map);
                  groupArray.push(polygon);
                } else if (wktLiteral instanceof MultiPolygonWktLiteral) {
                  const multi = wktLiteral;
                  for (const poly of multi.polygons) {
                    const latlngs = poly.points.map((p) => [p.lat, p.long]);
                    let polygon = L.polygon(latlngs, { color: "green", weight: 1 });
                    polygon = _Map.readOtherParametersWithPoint(row, cols.slice(1), polygon);
                    polygon.addTo(map);
                    groupArray.push(polygon);
                  }
                }
              } catch (e) {
                if (e instanceof ErrorWktLiteral) {
                  messageError = e.message;
                } else {
                  return reject(e);
                }
              }
            } else if (noCols >= 2 && row?.[cols[1]]) {
              const lat = parseFloat(firstCell.value);
              const long = parseFloat(row[cols[1]].value);
              if (!isNaN(lat) && !isNaN(long)) {
                let marker = L.marker([lat, long]);
                marker = _Map.readOtherParametersWithPoint(row, cols.slice(2), marker);
                markers.addLayer(marker);
                groupArray.push(marker);
              } else {
                messageError = messageErrorParameters;
              }
            } else {
              messageError = messageErrorParameters;
            }
          }
        }
        if (messageError !== "") {
          return reject(new Error(messageError));
        }
        if (noRows > 0 && groupArray.length > 0) {
          map.addLayer(markers);
          const group = L.featureGroup(groupArray);
          map.fitBounds(group.getBounds());
        } else {
          map.fitWorld({ reset: true }).zoomIn();
        }
        if (typeof ResizeObserver !== "undefined") {
          currentChart._resizeObserver = new ResizeObserver(() => {
            map.invalidateSize();
          });
          currentChart._resizeObserver.observe(element);
        }
        return resolve();
      });
    }
    static readOtherParametersWithPoint(row, cols, marker) {
      const title = row?.[cols[0]]?.value;
      const text = row?.[cols[1]]?.value;
      const link = row?.[cols[2]]?.value;
      const img = row?.[cols[3]]?.value;
      if (title === void 0 && text === void 0 && link === void 0 && img === void 0) {
        return marker;
      }
      if (img !== void 0) {
        if (title !== void 0 && text !== void 0 && link !== void 0) {
          marker.bindPopup(
            `<div style="display: flow-root;min-height:150px;"><a style='font-size: large;font-style: normal;' href='` + link + "' target='_blank'>" + title + `</a><div style="display: table-cell;vertical-align: top"><p style='margin: 0px'>` + text + `</p></div><div style="display: table-cell;"><a href='` + link + "' target='_blank'><img src='" + img + "' style='margin-left:5px;margin-bottom:5px;width:150px;float:right;'/></a></div></div>"
          );
        } else if (title !== void 0 && text !== void 0) {
          marker.bindPopup(
            `<div style="display: flow-root;min-height:150px;"><span style='font-size: large;font-style: normal;'>` + title + `</span><div style="display: table-cell;vertical-align: top"><p style='margin: 0px'>` + text + `</p></div><div style="display: table-cell;"><a href='` + img + "' target='_blank'><img src='" + img + "' style='margin-left:5px;margin-bottom:5px;width:150px;float:right;'/></a></div></div>"
          );
        } else if (title !== void 0 && link !== void 0) {
          marker.bindPopup(
            `<div style="display: flow-root;min-height:150px;"><a style='font-size: large;font-style: normal;' href='` + link + "' target='_blank'>" + title + `</a><div style="display: table-cell;"><a href='` + link + "' target='_blank'><img src='" + img + "' style='margin-left:5px;margin-bottom:5px;width:150px;float:right;'/></a></div></div>"
          );
        } else if (title !== void 0) {
          marker.bindPopup(
            `<div style="display: flow-root;min-height:150px;"><span style='font-size: large;font-style: normal;'>` + title + `</span><div style="display: table-cell;"><a href='` + img + "' target='_blank'><img src='" + img + "' style='margin-left:5px;margin-bottom:5px;width:150px;float:right;'/></a></div></div>"
          );
        } else {
          marker.bindPopup(
            `<div style="display: table-cell;"><a href='` + img + "' target='_blank'><img src='" + img + "' style='margin-left:5px;margin-bottom:5px;width:150px;float:right;'/></a></div>"
          );
        }
      } else {
        if (title !== void 0 && text !== void 0 && link !== void 0) {
          marker.bindPopup(
            "<a style='font-size: large;font-style: normal;' href='" + link + "' target='_blank'>" + title + "</a><p style='margin: 0px'>" + text + "</p>"
          );
        } else if (title !== void 0 && text !== void 0) {
          marker.bindPopup(
            "<span style='font-size: large;font-style: normal;'>" + title + "</span><p style='margin: 0px'>" + text + "</p>"
          );
        } else if (title !== void 0 && link !== void 0) {
          marker.bindPopup(
            "<a style='font-size: large;font-style: normal;' href='" + link + "' target='_blank'>" + title + "</a>"
          );
        } else if (title !== void 0) {
          marker.bindPopup(
            "<span style='font-size: large;font-style: normal;'>" + title + "</span>"
          );
        }
      }
      return marker;
    }
    static async makeRequest(method, url) {
      const response = await fetch(url, { method });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      return response.text();
    }
  };

  // src/leaflet/API.ts
  var API2 = class {
    static get osmAccessToken() {
      return this._osmAccessToken;
    }
    static set osmAccessToken(value) {
      this._osmAccessToken = value;
    }
    static {
      /**
       * todo
       * @type {string}
       * @private
       */
      this._osmAccessToken = "";
    }
  };

  // src/leaflet.ts
  var visualization5 = visualization_exports5;

  // src/index.ts
  var sgvizler = sgvizler_exports;
  var bordercloud = bordercloud_exports;
  var google2 = google_exports;
  var d32 = d3_exports;
  var leaflet = leaflet_exports;
  var VERSION = Core.VERSION;
  var HOMEPAGE = Core.HOMEPAGE;
  function containerLoadAll() {
    Container3.loadAllDependencies();
  }
  function readOptions(options) {
    if (options) {
      if (typeof options === "object") {
        google2.API.key = options.googleApiKey ? options.googleApiKey : "";
        leaflet.API.osmAccessToken = options.osmAccessToken ? options.osmAccessToken : "";
        if (options.path) {
          Core.path = options.path.endsWith("/") ? options.path : options.path + "/";
        } else {
          Core.path = "";
        }
      }
    }
  }
  function containerDraw(elementID, options) {
    readOptions(options);
    Container3.drawWithElementId(elementID);
    return Logger;
  }
  function containerDrawAll(options) {
    readOptions(options);
    Container3.drawAll();
    return Logger;
  }
  function selectDraw(elementID) {
    Select.drawWithElementId(elementID);
    return Logger;
  }
  function selectDrawAll() {
    Select.drawAll();
    return Logger;
  }
  function getChartDoc(className, pathDoc) {
    return Select.getChartDoc(className, pathDoc);
  }
  function getChartOptions(elementID) {
    let optionsChart = "";
    Container3.list.forEach(
      (container) => {
        if (container.id === elementID) {
          optionsChart = container.chart.newOptionsRaw;
        }
      }
    );
    return optionsChart;
  }
  function encodeHtml(str) {
    return Tools.encodeHtml(str);
  }
  function decodeHtml(str) {
    return Tools.decodeHtml(str);
  }
  function giveHTMLAndScript(idDivOfSgvizler, idHtmlOfSgvizler, idScriptOfSgvizler, options) {
    let div = document.getElementById(idDivOfSgvizler);
    let htmlDiv = document.getElementById(idHtmlOfSgvizler);
    let scriptDiv = document.getElementById(idScriptOfSgvizler);
    if (div) {
      if (htmlDiv) {
        htmlDiv.textContent = new XMLSerializer().serializeToString(div).replace(/&#10;/g, "\n").replace(/xmlns="http:\/\/www.w3.org\/1999\/xhtml"/g, "").replace(/ data-/gm, "\ndata-");
      }
      if (scriptDiv) {
        let script = '<script src="../browser/sgvizler2.js"><\/script>\n<script>\n';
        if (options) {
          script += 'var options = {\n             googleApiKey : "YOUR_GOOGLE_MAP_API_KEY",\n             //OpenStreetMap Access Token\n             // https://www.mapbox.com/\n             osmAccessToken:  "YOUR_OSM_ACCESS_TOKEN"\n};\n';
          script += `//Draw a chart
//sgvizler2.containerDraw('result',options);
//or
//$("#result").containerchart(options);

//Draw all Chart
sgvizler2.containerDrawAll(options);
`;
        } else {
          script += "//Draw a chart\n//sgvizler2.containerDraw('" + idDivOfSgvizler + `');
//or
//$("#` + idDivOfSgvizler + '").containerchart();\n\n//Draw all Chart\nsgvizler2.containerDrawAll();\n';
        }
        script += "<\/script>";
        scriptDiv.textContent = script;
      }
    }
  }
  function escapeHtml(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function copyTextToClipboard(text) {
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
  function renderCopyButton(id, value, label) {
    const encoded = encodeURIComponent(value);
    return '<button type="button" class="btn btn-sm btn-outline-secondary py-0 px-2 ms-2 sgv-copy-btn" data-copy-target="' + escapeHtml(id) + '" data-copy-value="' + encoded + '" title="Copier ' + escapeHtml(label) + '" aria-label="Copier ' + escapeHtml(label) + '"><i class="far fa-copy"></i></button>';
  }
  function bindCopyButtons(container) {
    container.querySelectorAll(".sgv-copy-btn").forEach((btn) => {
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
  function showTabHtmlAndScript(idDivOfSgvizler, options) {
    const $target = $("#" + idDivOfSgvizler);
    const rawEl = $target[0];
    const query = rawEl?.getAttribute("data-sgvizler-query")?.trim() || "";
    const endpoint = rawEl?.getAttribute("data-sgvizler-endpoint") || "";
    const chart = rawEl?.getAttribute("data-sgvizler-chart") || "";
    const format = rawEl?.getAttribute("data-sgvizler-output-format") || rawEl?.getAttribute("data-sgvizler-format") || options?.format || "";
    const chartOptions = rawEl?.getAttribute("data-sgvizler-chart-options") ?? null;
    const logLevel = rawEl?.getAttribute("data-sgvizler-log") || "";
    const lang = rawEl?.getAttribute("lang") || "";
    $target.before(
      '<ul class="nav nav-tabs" role="tablist" idDivOfSgvizler="' + idDivOfSgvizler + 'tab">\n    <li class="nav-item" role="presentation">\n        <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#' + idDivOfSgvizler + 'Tab" type="button" role="tab" aria-controls="' + idDivOfSgvizler + 'Tab" aria-selected="true">Result</button>\n    </li>\n    <li class="nav-item" role="presentation">\n        <button class="nav-link" data-bs-toggle="tab" data-bs-target="#' + idDivOfSgvizler + 'metaTab" type="button" role="tab" aria-controls="' + idDivOfSgvizler + 'metaTab" aria-selected="false">SPARQL &amp; Options</button>\n    </li>\n    <li class="nav-item" role="presentation">\n        <button class="nav-link" data-bs-toggle="tab" data-bs-target="#' + idDivOfSgvizler + 'htmlTab" type="button" role="tab" aria-controls="' + idDivOfSgvizler + 'htmlTab" aria-selected="false">HTML</button>\n    </li>\n    <li class="nav-item" role="presentation">\n        <button class="nav-link" data-bs-toggle="tab" data-bs-target="#' + idDivOfSgvizler + 'scriptTab" type="button" role="tab" aria-controls="' + idDivOfSgvizler + 'scriptTab" aria-selected="false">Javascript</button>\n    </li>\n</ul>\n<div class="tab-content">\n    <div class="tab-pane fade show active" id="' + idDivOfSgvizler + 'Tab" role="tabpanel" aria-labelledby="' + idDivOfSgvizler + 'Tab-tab">\n        <div id="' + idDivOfSgvizler + 'example" style="padding: 25px;"></div>\n    </div>\n    <div class="tab-pane fade" id="' + idDivOfSgvizler + 'metaTab" role="tabpanel" aria-labelledby="' + idDivOfSgvizler + 'metaTab-tab">\n        <div class="bg-light" style="padding: 25px;" id="' + idDivOfSgvizler + 'Meta"></div>\n    </div>\n    <div class="tab-pane fade" id="' + idDivOfSgvizler + 'htmlTab" role="tabpanel" aria-labelledby="' + idDivOfSgvizler + 'htmlTab-tab">\n        <div class="bg-light" style="padding: 25px;"><pre lang="html" id="' + idDivOfSgvizler + 'Html"></pre></div>\n    </div>\n    <div class="tab-pane fade" id="' + idDivOfSgvizler + 'scriptTab" role="tabpanel" aria-labelledby="' + idDivOfSgvizler + 'scriptTab-tab">\n        <div class="bg-light" style="padding: 25px;"><pre lang="html" id="' + idDivOfSgvizler + 'Script"></pre></div>\n    </div>\n</div>'
    );
    const element = $target.detach();
    $("#" + idDivOfSgvizler + "example").append(element);
    const hasChartOptions = chartOptions !== null && chartOptions !== "";
    const metaHtml = '<div class="mb-3">  <div class="d-flex align-items-center small text-body-secondary mb-2">    <span><strong>Endpoint</strong> : <code>' + escapeHtml(endpoint) + "</code></span>" + (endpoint ? renderCopyButton(idDivOfSgvizler + "-endpoint", endpoint, "Endpoint") : "") + '  </div>  <div class="d-flex align-items-center small text-body-secondary mb-2">    <span><strong>Chart</strong> : <code>' + escapeHtml(chart) + "</code></span>" + (chart ? renderCopyButton(idDivOfSgvizler + "-chart", chart, "Chart") : "") + "  </div>" + (format ? '  <div class="d-flex align-items-center small text-body-secondary mb-2">    <span><strong>Format</strong> : <code>' + escapeHtml(format) + "</code></span>" + renderCopyButton(idDivOfSgvizler + "-format", format, "Format") + "  </div>" : "") + (logLevel ? '  <div class="d-flex align-items-center small text-body-secondary mb-2">    <span><strong>Log</strong> : <code>' + escapeHtml(logLevel) + "</code></span>" + renderCopyButton(idDivOfSgvizler + "-log", logLevel, "Log") + "  </div>" : "") + (lang ? '  <div class="d-flex align-items-center small text-body-secondary mb-2">    <span><strong>Lang</strong> : <code>' + escapeHtml(lang) + "</code></span>" + renderCopyButton(idDivOfSgvizler + "-lang", lang, "Lang") + "  </div>" : "") + '  <div class="small text-body-secondary">    <div class="d-flex align-items-center">      <strong>Chart options</strong>' + (hasChartOptions ? renderCopyButton(idDivOfSgvizler + "-options", chartOptions, "Chart options") : "") + "    </div>" + (hasChartOptions ? '<pre class="bg-white border rounded p-2 mt-1 mb-0"><code>' + escapeHtml(chartOptions) + "</code></pre>" : "<div><em>(none)</em></div>") + '  </div></div><div>  <div class="d-flex align-items-center small fw-semibold mb-1">    <span>SPARQL Query</span>' + (query ? renderCopyButton(idDivOfSgvizler + "-query", query, "SPARQL Query") : "") + '  </div>  <pre class="bg-white border rounded p-2 mb-0" style="white-space: pre-wrap;"><code>' + escapeHtml(query) + "</code></pre></div>";
    const metaContainer = document.getElementById(idDivOfSgvizler + "Meta");
    if (metaContainer) {
      metaContainer.innerHTML = metaHtml;
      bindCopyButtons(metaContainer);
    }
    giveHTMLAndScript(idDivOfSgvizler, idDivOfSgvizler + "Html", idDivOfSgvizler + "Script", options);
  }
  function create(elementID, endpoint, query, chartName, options, loglevel, output, method, parameter, lang) {
    return Container3.create(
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
    );
  }
  jQuery.fn.extend(
    {
      selectchart: function(param, option) {
        let $this = this;
        let action = "render";
        if (param) {
          if (typeof param === "string") {
            action = param;
          } else if (typeof param === "object") {
            action = param.action ? param.action : action;
          }
        }
        return $this.each(function(index, obj) {
          if (index >= 0 && action === "render") {
            if (param && typeof param === "object") {
              Select.draw(obj, param);
            } else {
              Select.draw(obj);
            }
          }
        });
      },
      containerchart: function(param, option) {
        let $this = this;
        let action = "render";
        if (param) {
          if (typeof param === "string") {
            action = param;
          } else if (typeof param === "object") {
            action = param.action ? param.action : action;
          }
        }
        return $this.each(function(index, obj) {
          if (index >= 0 && action === "render") {
            if (param && typeof param === "object") {
              readOptions(param);
            }
            Container3.drawWithElementId($(obj).attr("id"));
          }
        });
      }
    }
  );
  Loader.detectRoot();
  return __toCommonJS(index_exports);
})();
globalThis.sgvizler2 = sgvizler2;
//# sourceMappingURL=sgvizler2.js.map
