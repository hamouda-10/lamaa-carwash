var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// node_modules/.deno/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/_internal/utils.mjs
// @__NO_SIDE_EFFECTS__
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
__name(createNotImplementedError, "createNotImplementedError");
// @__NO_SIDE_EFFECTS__
function notImplemented(name) {
  const fn = /* @__PURE__ */ __name(() => {
    throw /* @__PURE__ */ createNotImplementedError(name);
  }, "fn");
  return Object.assign(fn, { __unenv__: true });
}
__name(notImplemented, "notImplemented");

// node_modules/.deno/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs
var _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
var _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
var nodeTiming = {
  name: "node",
  entryType: "node",
  startTime: 0,
  duration: 0,
  nodeStart: 0,
  v8Start: 0,
  bootstrapComplete: 0,
  environment: 0,
  loopStart: 0,
  loopExit: 0,
  idleTime: 0,
  uvMetricsInfo: {
    loopCount: 0,
    events: 0,
    eventsWaiting: 0
  },
  detail: void 0,
  toJSON() {
    return this;
  }
};
var PerformanceEntry = class {
  static {
    __name(this, "PerformanceEntry");
  }
  __unenv__ = true;
  detail;
  entryType = "event";
  name;
  startTime;
  constructor(name, options) {
    this.name = name;
    this.startTime = options?.startTime || _performanceNow();
    this.detail = options?.detail;
  }
  get duration() {
    return _performanceNow() - this.startTime;
  }
  toJSON() {
    return {
      name: this.name,
      entryType: this.entryType,
      startTime: this.startTime,
      duration: this.duration,
      detail: this.detail
    };
  }
};
var PerformanceMark = class PerformanceMark2 extends PerformanceEntry {
  static {
    __name(this, "PerformanceMark");
  }
  entryType = "mark";
  constructor() {
    super(...arguments);
  }
  get duration() {
    return 0;
  }
};
var PerformanceMeasure = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceMeasure");
  }
  entryType = "measure";
};
var PerformanceResourceTiming = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceResourceTiming");
  }
  entryType = "resource";
  serverTiming = [];
  connectEnd = 0;
  connectStart = 0;
  decodedBodySize = 0;
  domainLookupEnd = 0;
  domainLookupStart = 0;
  encodedBodySize = 0;
  fetchStart = 0;
  initiatorType = "";
  name = "";
  nextHopProtocol = "";
  redirectEnd = 0;
  redirectStart = 0;
  requestStart = 0;
  responseEnd = 0;
  responseStart = 0;
  secureConnectionStart = 0;
  startTime = 0;
  transferSize = 0;
  workerStart = 0;
  responseStatus = 0;
};
var PerformanceObserverEntryList = class {
  static {
    __name(this, "PerformanceObserverEntryList");
  }
  __unenv__ = true;
  getEntries() {
    return [];
  }
  getEntriesByName(_name, _type) {
    return [];
  }
  getEntriesByType(type) {
    return [];
  }
};
var Performance = class {
  static {
    __name(this, "Performance");
  }
  __unenv__ = true;
  timeOrigin = _timeOrigin;
  eventCounts = /* @__PURE__ */ new Map();
  _entries = [];
  _resourceTimingBufferSize = 0;
  navigation = void 0;
  timing = void 0;
  timerify(_fn, _options) {
    throw createNotImplementedError("Performance.timerify");
  }
  get nodeTiming() {
    return nodeTiming;
  }
  eventLoopUtilization() {
    return {};
  }
  markResourceTiming() {
    return new PerformanceResourceTiming("");
  }
  onresourcetimingbufferfull = null;
  now() {
    if (this.timeOrigin === _timeOrigin) {
      return _performanceNow();
    }
    return Date.now() - this.timeOrigin;
  }
  clearMarks(markName) {
    this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => e.entryType !== "mark");
  }
  clearMeasures(measureName) {
    this._entries = measureName ? this._entries.filter((e) => e.name !== measureName) : this._entries.filter((e) => e.entryType !== "measure");
  }
  clearResourceTimings() {
    this._entries = this._entries.filter((e) => e.entryType !== "resource" || e.entryType !== "navigation");
  }
  getEntries() {
    return this._entries;
  }
  getEntriesByName(name, type) {
    return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
  }
  getEntriesByType(type) {
    return this._entries.filter((e) => e.entryType === type);
  }
  mark(name, options) {
    const entry = new PerformanceMark(name, options);
    this._entries.push(entry);
    return entry;
  }
  measure(measureName, startOrMeasureOptions, endMark) {
    let start;
    let end;
    if (typeof startOrMeasureOptions === "string") {
      start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
      end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
    } else {
      start = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
      end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
    }
    const entry = new PerformanceMeasure(measureName, {
      startTime: start,
      detail: {
        start,
        end
      }
    });
    this._entries.push(entry);
    return entry;
  }
  setResourceTimingBufferSize(maxSize) {
    this._resourceTimingBufferSize = maxSize;
  }
  addEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.addEventListener");
  }
  removeEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.removeEventListener");
  }
  dispatchEvent(event) {
    throw createNotImplementedError("Performance.dispatchEvent");
  }
  toJSON() {
    return this;
  }
};
var PerformanceObserver = class {
  static {
    __name(this, "PerformanceObserver");
  }
  __unenv__ = true;
  static supportedEntryTypes = [];
  _callback = null;
  constructor(callback) {
    this._callback = callback;
  }
  takeRecords() {
    return [];
  }
  disconnect() {
    throw createNotImplementedError("PerformanceObserver.disconnect");
  }
  observe(options) {
    throw createNotImplementedError("PerformanceObserver.observe");
  }
  bind(fn) {
    return fn;
  }
  runInAsyncScope(fn, thisArg, ...args) {
    return fn.call(thisArg, ...args);
  }
  asyncId() {
    return 0;
  }
  triggerAsyncId() {
    return 0;
  }
  emitDestroy() {
    return this;
  }
};
var performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();

// node_modules/.deno/@cloudflare+unenv-preset@2.16.2/node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs
if (!("__unenv__" in performance)) {
  const proto = Performance.prototype;
  for (const key of Object.getOwnPropertyNames(proto)) {
    if (key !== "constructor" && !(key in performance)) {
      const desc = Object.getOwnPropertyDescriptor(proto, key);
      if (desc) {
        Object.defineProperty(performance, key, desc);
      }
    }
  }
}
globalThis.performance = performance;
globalThis.Performance = Performance;
globalThis.PerformanceEntry = PerformanceEntry;
globalThis.PerformanceMark = PerformanceMark;
globalThis.PerformanceMeasure = PerformanceMeasure;
globalThis.PerformanceObserver = PerformanceObserver;
globalThis.PerformanceObserverEntryList = PerformanceObserverEntryList;
globalThis.PerformanceResourceTiming = PerformanceResourceTiming;

// node_modules/.deno/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs
var hrtime = /* @__PURE__ */ Object.assign(/* @__PURE__ */ __name(function hrtime2(startTime) {
  const now = Date.now();
  const seconds = Math.trunc(now / 1e3);
  const nanos = now % 1e3 * 1e6;
  if (startTime) {
    let diffSeconds = seconds - startTime[0];
    let diffNanos = nanos - startTime[0];
    if (diffNanos < 0) {
      diffSeconds = diffSeconds - 1;
      diffNanos = 1e9 + diffNanos;
    }
    return [diffSeconds, diffNanos];
  }
  return [seconds, nanos];
}, "hrtime"), { bigint: /* @__PURE__ */ __name(function bigint() {
  return BigInt(Date.now() * 1e6);
}, "bigint") });

// node_modules/.deno/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/node/internal/process/process.mjs
import { EventEmitter } from "node:events";

// node_modules/.deno/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs
var ReadStream = class {
  static {
    __name(this, "ReadStream");
  }
  fd;
  isRaw = false;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  setRawMode(mode) {
    this.isRaw = mode;
    return this;
  }
};

// node_modules/.deno/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs
var WriteStream = class {
  static {
    __name(this, "WriteStream");
  }
  fd;
  columns = 80;
  rows = 24;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  clearLine(dir, callback) {
    callback && callback();
    return false;
  }
  clearScreenDown(callback) {
    callback && callback();
    return false;
  }
  cursorTo(x2, y2, callback) {
    callback && typeof callback === "function" && callback();
    return false;
  }
  moveCursor(dx, dy, callback) {
    callback && callback();
    return false;
  }
  getColorDepth(env2) {
    return 1;
  }
  hasColors(count, env2) {
    return false;
  }
  getWindowSize() {
    return [this.columns, this.rows];
  }
  write(str, encoding, cb) {
    if (str instanceof Uint8Array) {
      str = new TextDecoder().decode(str);
    }
    try {
      console.log(str);
    } catch {
    }
    cb && typeof cb === "function" && cb();
    return false;
  }
};

// node_modules/.deno/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/node/internal/process/node-version.mjs
var NODE_VERSION = "22.14.0";

// node_modules/.deno/unenv@2.0.0-rc.24/node_modules/unenv/dist/runtime/node/internal/process/process.mjs
var Process = class _Process extends EventEmitter {
  static {
    __name(this, "Process");
  }
  env;
  hrtime;
  nextTick;
  constructor(impl) {
    super();
    this.env = impl.env;
    this.hrtime = impl.hrtime;
    this.nextTick = impl.nextTick;
    for (const prop of [...Object.getOwnPropertyNames(_Process.prototype), ...Object.getOwnPropertyNames(EventEmitter.prototype)]) {
      const value = this[prop];
      if (typeof value === "function") {
        this[prop] = value.bind(this);
      }
    }
  }
  // --- event emitter ---
  emitWarning(warning, type, code2) {
    console.warn(`${code2 ? `[${code2}] ` : ""}${type ? `${type}: ` : ""}${warning}`);
  }
  emit(...args) {
    return super.emit(...args);
  }
  listeners(eventName) {
    return super.listeners(eventName);
  }
  // --- stdio (lazy initializers) ---
  #stdin;
  #stdout;
  #stderr;
  get stdin() {
    return this.#stdin ??= new ReadStream(0);
  }
  get stdout() {
    return this.#stdout ??= new WriteStream(1);
  }
  get stderr() {
    return this.#stderr ??= new WriteStream(2);
  }
  // --- cwd ---
  #cwd = "/";
  chdir(cwd2) {
    this.#cwd = cwd2;
  }
  cwd() {
    return this.#cwd;
  }
  // --- dummy props and getters ---
  arch = "";
  platform = "";
  argv = [];
  argv0 = "";
  execArgv = [];
  execPath = "";
  title = "";
  pid = 200;
  ppid = 100;
  get version() {
    return `v${NODE_VERSION}`;
  }
  get versions() {
    return { node: NODE_VERSION };
  }
  get allowedNodeEnvironmentFlags() {
    return /* @__PURE__ */ new Set();
  }
  get sourceMapsEnabled() {
    return false;
  }
  get debugPort() {
    return 0;
  }
  get throwDeprecation() {
    return false;
  }
  get traceDeprecation() {
    return false;
  }
  get features() {
    return {};
  }
  get release() {
    return {};
  }
  get connected() {
    return false;
  }
  get config() {
    return {};
  }
  get moduleLoadList() {
    return [];
  }
  constrainedMemory() {
    return 0;
  }
  availableMemory() {
    return 0;
  }
  uptime() {
    return 0;
  }
  resourceUsage() {
    return {};
  }
  // --- noop methods ---
  ref() {
  }
  unref() {
  }
  // --- unimplemented methods ---
  umask() {
    throw createNotImplementedError("process.umask");
  }
  getBuiltinModule() {
    return void 0;
  }
  getActiveResourcesInfo() {
    throw createNotImplementedError("process.getActiveResourcesInfo");
  }
  exit() {
    throw createNotImplementedError("process.exit");
  }
  reallyExit() {
    throw createNotImplementedError("process.reallyExit");
  }
  kill() {
    throw createNotImplementedError("process.kill");
  }
  abort() {
    throw createNotImplementedError("process.abort");
  }
  dlopen() {
    throw createNotImplementedError("process.dlopen");
  }
  setSourceMapsEnabled() {
    throw createNotImplementedError("process.setSourceMapsEnabled");
  }
  loadEnvFile() {
    throw createNotImplementedError("process.loadEnvFile");
  }
  disconnect() {
    throw createNotImplementedError("process.disconnect");
  }
  cpuUsage() {
    throw createNotImplementedError("process.cpuUsage");
  }
  setUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
  }
  hasUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
  }
  initgroups() {
    throw createNotImplementedError("process.initgroups");
  }
  openStdin() {
    throw createNotImplementedError("process.openStdin");
  }
  assert() {
    throw createNotImplementedError("process.assert");
  }
  binding() {
    throw createNotImplementedError("process.binding");
  }
  // --- attached interfaces ---
  permission = { has: /* @__PURE__ */ notImplemented("process.permission.has") };
  report = {
    directory: "",
    filename: "",
    signal: "SIGUSR2",
    compact: false,
    reportOnFatalError: false,
    reportOnSignal: false,
    reportOnUncaughtException: false,
    getReport: /* @__PURE__ */ notImplemented("process.report.getReport"),
    writeReport: /* @__PURE__ */ notImplemented("process.report.writeReport")
  };
  finalization = {
    register: /* @__PURE__ */ notImplemented("process.finalization.register"),
    unregister: /* @__PURE__ */ notImplemented("process.finalization.unregister"),
    registerBeforeExit: /* @__PURE__ */ notImplemented("process.finalization.registerBeforeExit")
  };
  memoryUsage = Object.assign(() => ({
    arrayBuffers: 0,
    rss: 0,
    external: 0,
    heapTotal: 0,
    heapUsed: 0
  }), { rss: /* @__PURE__ */ __name(() => 0, "rss") });
  // --- undefined props ---
  mainModule = void 0;
  domain = void 0;
  // optional
  send = void 0;
  exitCode = void 0;
  channel = void 0;
  getegid = void 0;
  geteuid = void 0;
  getgid = void 0;
  getgroups = void 0;
  getuid = void 0;
  setegid = void 0;
  seteuid = void 0;
  setgid = void 0;
  setgroups = void 0;
  setuid = void 0;
  // internals
  _events = void 0;
  _eventsCount = void 0;
  _exiting = void 0;
  _maxListeners = void 0;
  _debugEnd = void 0;
  _debugProcess = void 0;
  _fatalException = void 0;
  _getActiveHandles = void 0;
  _getActiveRequests = void 0;
  _kill = void 0;
  _preload_modules = void 0;
  _rawDebug = void 0;
  _startProfilerIdleNotifier = void 0;
  _stopProfilerIdleNotifier = void 0;
  _tickCallback = void 0;
  _disconnect = void 0;
  _handleQueue = void 0;
  _pendingMessage = void 0;
  _channel = void 0;
  _send = void 0;
  _linkedBinding = void 0;
};

// node_modules/.deno/@cloudflare+unenv-preset@2.16.2/node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs
var globalProcess = globalThis["process"];
var getBuiltinModule = globalProcess.getBuiltinModule;
var workerdProcess = getBuiltinModule("node:process");
var unenvProcess = new Process({
  env: globalProcess.env,
  hrtime,
  // `nextTick` is available from workerd process v1
  nextTick: workerdProcess.nextTick
});
var { exit, features, platform } = workerdProcess;
var {
  _channel,
  _debugEnd,
  _debugProcess,
  _disconnect,
  _events,
  _eventsCount,
  _exiting,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _handleQueue,
  _kill,
  _linkedBinding,
  _maxListeners,
  _pendingMessage,
  _preload_modules,
  _rawDebug,
  _send,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  arch,
  argv,
  argv0,
  assert,
  availableMemory,
  binding,
  channel,
  chdir,
  config,
  connected,
  constrainedMemory,
  cpuUsage,
  cwd,
  debugPort,
  disconnect,
  dlopen,
  domain,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exitCode,
  finalization,
  getActiveResourcesInfo,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getMaxListeners,
  getuid,
  hasUncaughtExceptionCaptureCallback,
  hrtime: hrtime3,
  initgroups,
  kill,
  listenerCount,
  listeners,
  loadEnvFile,
  mainModule,
  memoryUsage,
  moduleLoadList,
  nextTick,
  off,
  on,
  once,
  openStdin,
  permission,
  pid,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  reallyExit,
  ref,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  send,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setMaxListeners,
  setSourceMapsEnabled,
  setuid,
  setUncaughtExceptionCaptureCallback,
  sourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  throwDeprecation,
  title,
  traceDeprecation,
  umask,
  unref,
  uptime,
  version,
  versions
} = unenvProcess;
var _process = {
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  hasUncaughtExceptionCaptureCallback,
  setUncaughtExceptionCaptureCallback,
  loadEnvFile,
  sourceMapsEnabled,
  arch,
  argv,
  argv0,
  chdir,
  config,
  connected,
  constrainedMemory,
  availableMemory,
  cpuUsage,
  cwd,
  debugPort,
  dlopen,
  disconnect,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exit,
  finalization,
  features,
  getBuiltinModule,
  getActiveResourcesInfo,
  getMaxListeners,
  hrtime: hrtime3,
  kill,
  listeners,
  listenerCount,
  memoryUsage,
  nextTick,
  on,
  off,
  once,
  pid,
  platform,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  setMaxListeners,
  setSourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  title,
  throwDeprecation,
  traceDeprecation,
  umask,
  uptime,
  version,
  versions,
  // @ts-expect-error old API
  domain,
  initgroups,
  moduleLoadList,
  reallyExit,
  openStdin,
  assert,
  binding,
  send,
  exitCode,
  channel,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getuid,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setuid,
  permission,
  mainModule,
  _events,
  _eventsCount,
  _exiting,
  _maxListeners,
  _debugEnd,
  _debugProcess,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _kill,
  _preload_modules,
  _rawDebug,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  _disconnect,
  _handleQueue,
  _pendingMessage,
  _channel,
  _send,
  _linkedBinding
};
var process_default = _process;

// node_modules/.deno/wrangler@4.171.0/node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process
globalThis.process = process_default;

// edge/routes.ts
import crypto2 from "node:crypto";

// edge/static.ts
var STATIC = {
  "/admin-install.html": { "t": "text/html; charset=utf-8", "b": "PCFkb2N0eXBlIGh0bWw+CjxodG1sIGxhbmc9ImFyIiBkaXI9InJ0bCI+CjxoZWFkPgo8bWV0YSBjaGFyc2V0PSJ1dGYtOCI+CjxtZXRhIG5hbWU9InZpZXdwb3J0IiBjb250ZW50PSJ3aWR0aD1kZXZpY2Utd2lkdGgsaW5pdGlhbC1zY2FsZT0xLHZpZXdwb3J0LWZpdD1jb3ZlciI+Cjx0aXRsZT7Yq9io2ZHYqiDZhNmI2K3YqSDYqtit2YPZhSDZhNmF2LnYqSDZhdiv2YrZhtiq2YogfCBJbnN0YWxsIHRoZSBkYXNoYm9hcmQ8L3RpdGxlPgo8bWV0YSBuYW1lPSJ0aGVtZS1jb2xvciIgY29udGVudD0iIzI0MTU1MiI+CjxtZXRhIG5hbWU9InJvYm90cyIgY29udGVudD0ibm9pbmRleCI+CjxsaW5rIHJlbD0ibWFuaWZlc3QiIGhyZWY9Ii9hZG1pbi1tYW5pZmVzdC53ZWJtYW5pZmVzdCI+CjxsaW5rIHJlbD0iYXBwbGUtdG91Y2gtaWNvbiIgaHJlZj0iL2ltZy9hZG1pbi1hcHBsZS10b3VjaC0xODAucG5nIj4KPGxpbmsgcmVsPSJpY29uIiBocmVmPSIvaW1nL2FkbWluLWZhdmljb24tNDgucG5nIiBzaXplcz0iYW55Ij48c2NyaXB0PndpbmRvdy5fX2JpcD1udWxsO2FkZEV2ZW50TGlzdGVuZXIoImJlZm9yZWluc3RhbGxwcm9tcHQiLGZ1bmN0aW9uKGUpe2UucHJldmVudERlZmF1bHQoKTt3aW5kb3cuX19iaXA9ZTt9KTthZGRFdmVudExpc3RlbmVyKCJhcHBpbnN0YWxsZWQiLGZ1bmN0aW9uKCl7d2luZG93Ll9fYWRtaW5JbnN0YWxsZWQ9dHJ1ZTt3aW5kb3cuX19iaXA9bnVsbDt9KTs8L3NjcmlwdD4KPGxpbmsgcmVsPSJzdHlsZXNoZWV0IiBocmVmPSIvdmVuZG9yL2ZvbnRzL2NhaXJvLmNzcyI+CjxzY3JpcHQgZGVmZXIgc3JjPSIvYWRtaW4tcHdhLmpzIj48L3NjcmlwdD4KPHN0eWxlPgo6cm9vdHstLWJnOiMyNDE1NTI7LS1kZWVwOiM0NTI4ODM7LS1hY2NlbnQ6IzU2MzJhMzstLWFjY2VudDI6IzcwNDJjYzstLWluazojMTIyNjJmOy0tbXV0ZWQ6IzVmNzM3MzstLWxpbmU6I2UzZWNlZn0KKntib3gtc2l6aW5nOmJvcmRlci1ib3h9Cmh0bWwsYm9keXttYXJnaW46MDttYXgtd2lkdGg6MTAwJTtvdmVyZmxvdy14OmhpZGRlbn0KYm9keXtiYWNrZ3JvdW5kOiNmNWYyZmM7Zm9udC1mYW1pbHk6J0NhaXJvJywnSUJNIFBsZXggU2FucyBBcmFiaWMnLHN5c3RlbS11aSwtYXBwbGUtc3lzdGVtLCJTZWdvZSBVSSIsVGFob21hLEFyaWFsLHNhbnMtc2VyaWY7Y29sb3I6dmFyKC0taW5rKTtsaW5lLWhlaWdodDoxLjg7LXdlYmtpdC10ZXh0LXNpemUtYWRqdXN0OjEwMCV9CmhlYWRlcntwYWRkaW5nOmNhbGMoMThweCArIGVudihzYWZlLWFyZWEtaW5zZXQtdG9wKSkgMThweCAxNHB4O2NvbG9yOiNmZmZ9CmhlYWRlciAuYnJhbmR7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6MTBweDtmb250LXdlaWdodDo4MDA7Zm9udC1zaXplOjE5cHh9CmhlYWRlciAuYnJhbmQgaW1ne3dpZHRoOjQycHg7aGVpZ2h0OjQycHg7Ym9yZGVyLXJhZGl1czoxMnB4O2ZsZXg6MCAwIGF1dG99CmhlYWRlciBwe21hcmdpbjo2cHggMCAwO2NvbG9yOiNiN2Q1ZTQ7Zm9udC1zaXplOjEzLjVweH0KbWFpbnttYXgtd2lkdGg6NjIwcHg7bWFyZ2luOjAgYXV0bztwYWRkaW5nOjAgMTRweCBjYWxjKDM0cHggKyBlbnYoc2FmZS1hcmVhLWluc2V0LWJvdHRvbSkpfQouY2FyZHtiYWNrZ3JvdW5kOiNmZmY7Ym9yZGVyLXJhZGl1czoxOHB4O3BhZGRpbmc6MTZweDtib3gtc2hhZG93OjAgMTBweCAzMHB4IC0xOHB4IHJnYmEoNywzMiw0NiwuNSk7bWFyZ2luLWJvdHRvbToxMnB4fQoud2hlcmV7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6MTJweH0KLndoZXJlIC5pY297d2lkdGg6NDJweDtoZWlnaHQ6NDJweDtib3JkZXItcmFkaXVzOjEycHg7YmFja2dyb3VuZDojZWFmNmZkO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjtmbGV4OjAgMCBhdXRvfQoud2hlcmUgLmljbyBzdmd7d2lkdGg6MjRweDtoZWlnaHQ6MjRweH0KLndoZXJlIC5hcntmb250LXNpemU6MTcuNXB4O2ZvbnQtd2VpZ2h0OjgwMDtjb2xvcjp2YXIoLS1iZyk7bGluZS1oZWlnaHQ6MS41fQoud2hlcmUgLmVue2ZvbnQtc2l6ZToxM3B4O2NvbG9yOiM2YjdmODU7Zm9udC13ZWlnaHQ6NjAwO2RpcmVjdGlvbjpsdHI7dGV4dC1hbGlnbjpyaWdodDttYXJnaW4tdG9wOjNweH0KaDJ7Zm9udC1zaXplOjE3LjVweDttYXJnaW46MCAwIDZweDtjb2xvcjp2YXIoLS1iZyk7Zm9udC13ZWlnaHQ6ODAwfQpoMiAuZW57ZGlzcGxheTpibG9jaztmb250LXNpemU6MTNweDtjb2xvcjojNmI3Zjg1O2ZvbnQtd2VpZ2h0OjYwMDtkaXJlY3Rpb246bHRyO3RleHQtYWxpZ246cmlnaHQ7bWFyZ2luLXRvcDozcHh9Ci5zdGVwe2Rpc3BsYXk6ZmxleDtnYXA6MTJweDthbGlnbi1pdGVtczpmbGV4LXN0YXJ0O21hcmdpbjoyMHB4IDA7Zm9udC1zaXplOjE3cHg7Zm9udC13ZWlnaHQ6NzAwO2xpbmUtaGVpZ2h0OjEuNzU7Y29sb3I6IzE2MjkyZn0KLnN0ZXAgLm57ZmxleDowIDAgMzBweDtoZWlnaHQ6MzBweDtib3JkZXItcmFkaXVzOjUwJTtiYWNrZ3JvdW5kOnZhcigtLWFjY2VudCk7Y29sb3I6I2ZmZjtmb250LXNpemU6MTVweDtmb250LXdlaWdodDo4MDA7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO21hcmdpbi10b3A6MXB4O2JveC1zaGFkb3c6MCAzcHggOHB4IC00cHggcmdiYSgxMywxMjUsMTgwLC44KX0KLnN0ZXAgLnR4e21pbi13aWR0aDowfQouc2hvdHtkaXNwbGF5OmZsZXg7d2lkdGg6Zml0LWNvbnRlbnQ7bWF4LXdpZHRoOjEwMCU7YWxpZ24taXRlbXM6Y2VudGVyO2dhcDoxMHB4O21hcmdpbi10b3A6MTBweH0KLnNob3QgaW1ne3dpZHRoOjQ0cHg7aGVpZ2h0OjQ0cHg7ZmxleDowIDAgYXV0bztkaXNwbGF5OmJsb2NrO3BhZGRpbmc6OXB4O2JveC1zaXppbmc6Ym9yZGVyLWJveDsKICBiYWNrZ3JvdW5kOiNmZmY7Ym9yZGVyOjEuNXB4IHNvbGlkICNkN2U4ZjM7Ym9yZGVyLXJhZGl1czoxNHB4O29iamVjdC1maXQ6Y29udGFpbn0KLnNob3QgYntmb250LXNpemU6MTMuNXB4O2ZvbnQtd2VpZ2h0OjgwMDtjb2xvcjojMGQ1Yzg2O2xpbmUtaGVpZ2h0OjEuNH0KLnNob3QuaGkgaW1ne2JvcmRlcjoyLjVweCBzb2xpZCAjMTdhOWU2O2JveC1zaGFkb3c6MCAwIDAgNXB4IHJnYmEoMjMsMTY5LDIzMCwuMTYpLDAgNnB4IDE2cHggLThweCByZ2JhKDEzLDEyNSwxODAsLjYpfQouc2hvdC5oaSBie2NvbG9yOiMwYjRmNzN9Ci5zaG90IGJ7Zm9udC1zaXplOjEzLjVweDtmb250LXdlaWdodDo4MDA7Y29sb3I6IzBkNWM4NjtsaW5lLWhlaWdodDoxLjR9Ci5zaG90Lmhpe3BhZGRpbmc6NHB4IDZweDtib3JkZXItcmFkaXVzOjE0cHg7YmFja2dyb3VuZDojZWFmN2ZmO2JvcmRlcjoyLjVweCBzb2xpZCAjMTdhOWU2O2JveC1zaGFkb3c6MCAwIDAgNXB4IHJnYmEoMjMsMTY5LDIzMCwuMTYpLDAgNnB4IDE2cHggLThweCByZ2JhKDEzLDEyNSwxODAsLjYpfQouc2hvdC5oaSBie2NvbG9yOiMwYjRmNzN9Ci5pY29TdHJpcHtkaXNwbGF5OmdyaWQ7Z3JpZC10ZW1wbGF0ZS1jb2x1bW5zOnJlcGVhdCgyLG1pbm1heCgwLDFmcikpO2dhcDoxMHB4O21hcmdpbi10b3A6MTBweH0KLmljb1N0cmlwIC5pdHtkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2dhcDo5cHg7cGFkZGluZzo5cHggMTBweDtib3JkZXItcmFkaXVzOjEzcHg7YmFja2dyb3VuZDojZjdmYmZkO2JvcmRlcjoxLjVweCBzb2xpZCAjZTBlZGY0O21pbi13aWR0aDowfQouaWNvU3RyaXAgLml0IGltZ3t3aWR0aDozMHB4O2hlaWdodDozMHB4O2ZsZXg6MCAwIGF1dG99Ci5pY29TdHJpcCAuaXQgc3Bhbntmb250LXNpemU6MTIuNXB4O2ZvbnQtd2VpZ2h0OjgwMDtjb2xvcjojMGQ1Yzg2O2xpbmUtaGVpZ2h0OjEuMzU7bWluLXdpZHRoOjB9Ci5pY29TdHJpcCAuaXQuaGl7YmFja2dyb3VuZDojZWFmN2ZmO2JvcmRlcjoyLjVweCBzb2xpZCAjMTdhOWU2O2JveC1zaGFkb3c6MCAwIDAgNXB4IHJnYmEoMjMsMTY5LDIzMCwuMTQpfQpAbWVkaWEobWF4LXdpZHRoOjM4MHB4KXsuaWNvU3RyaXB7Z3JpZC10ZW1wbGF0ZS1jb2x1bW5zOjFmcn0uc2hvdCBie2ZvbnQtc2l6ZToxM3B4fX0KLnN0ZXAgLnR4IC5lbntkaXNwbGF5OmJsb2NrO2ZvbnQtc2l6ZToxM3B4O2NvbG9yOiM3YjhmOTU7Zm9udC13ZWlnaHQ6NjAwO2RpcmVjdGlvbjpsdHI7dGV4dC1hbGlnbjpyaWdodDtsaW5lLWhlaWdodDoxLjY7bWFyZ2luLXRvcDo2cHh9Ci5zaWN7d2lkdGg6MjNweDtoZWlnaHQ6MjNweDt2ZXJ0aWNhbC1hbGlnbjotNXB4O21hcmdpbjowIDRweH0KLmJ0bntkaXNwbGF5OmJsb2NrO3dpZHRoOjEwMCU7dGV4dC1hbGlnbjpjZW50ZXI7dGV4dC1kZWNvcmF0aW9uOm5vbmU7Ym9yZGVyOjA7Zm9udDppbmhlcml0O2ZvbnQtd2VpZ2h0OjgwMDtmb250LXNpemU6MTUuNXB4O3BhZGRpbmc6MTRweDtib3JkZXItcmFkaXVzOjE0cHg7Y3Vyc29yOnBvaW50ZXI7YmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLHZhcigtLWFjY2VudDIpLHZhcigtLWFjY2VudCkpO2NvbG9yOiNmZmZ9Ci5idG4uc2Vje2JhY2tncm91bmQ6I2ZmZjtjb2xvcjp2YXIoLS1hY2NlbnQpO2JvcmRlcjoxLjVweCBzb2xpZCAjY2ZlNmYxO21hcmdpbi10b3A6OXB4fQoubm90ZXtmb250LXNpemU6MTIuNXB4O2NvbG9yOiM4YTNiMDA7YmFja2dyb3VuZDojZmZmNGU1O2JvcmRlci1yYWRpdXM6MTJweDtwYWRkaW5nOjExcHggMTJweDtsaW5lLWhlaWdodDoxLjc7bWFyZ2luLXRvcDoxMHB4fQoubm90ZSAuZW57ZGlzcGxheTpibG9jaztkaXJlY3Rpb246bHRyO3RleHQtYWxpZ246cmlnaHQ7bWFyZ2luLXRvcDo0cHg7Y29sb3I6IzlhNWEyMH0KLm9re2ZvbnQtc2l6ZToxMi41cHg7Y29sb3I6IzBhNmIzZjtiYWNrZ3JvdW5kOiNlOGY3ZWU7Ym9yZGVyLXJhZGl1czoxMnB4O3BhZGRpbmc6MTFweCAxMnB4O2xpbmUtaGVpZ2h0OjEuNzttYXJnaW4tdG9wOjEwcHg7ZGlzcGxheTpub25lfQouZmluZXtmb250LXNpemU6MTIuNXB4O2NvbG9yOnZhcigtLW11dGVkKTtsaW5lLWhlaWdodDoxLjg7bWFyZ2luOjB9Ci5maW5lIC5lbntkaXNwbGF5OmJsb2NrO2RpcmVjdGlvbjpsdHI7dGV4dC1hbGlnbjpyaWdodDttYXJnaW4tdG9wOjNweH0KLmhvbWVCdG57cG9zaXRpb246Zml4ZWQ7ei1pbmRleDo0NTtib3R0b206Y2FsYygxNnB4ICsgZW52KHNhZmUtYXJlYS1pbnNldC1ib3R0b20pKTtpbnNldC1pbmxpbmUtc3RhcnQ6MTRweDsKICBkaXNwbGF5OmlubGluZS1mbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6OHB4O21pbi1oZWlnaHQ6NDhweDtwYWRkaW5nOjEwcHggMTZweDtib3JkZXItcmFkaXVzOjk5cHg7CiAgYmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCMxN2E5ZTYsIzBkN2RiNCk7Ym9yZGVyOjJweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LC44NSk7Y29sb3I6I2ZmZjt0ZXh0LWRlY29yYXRpb246bm9uZTsKICBmb250LXdlaWdodDo4MDA7Zm9udC1zaXplOjE0cHg7bWF4LXdpZHRoOmNhbGMoMTAwdncgLSAyOHB4KTtib3gtc2l6aW5nOmJvcmRlci1ib3g7CiAgYm94LXNoYWRvdzowIDEycHggMjhweCAtMTBweCByZ2JhKDAsMCwwLC42NSksMCAwIDAgNHB4IHJnYmEoMTMsMTI1LDE4MCwuMTgpfQouaG9tZUJ0biBzdmd7d2lkdGg6MThweDtoZWlnaHQ6MThweDtmbGV4OjAgMCBhdXRvfQouaG9tZUJ0biBzcGFue2Rpc3BsYXk6ZmxleDtmbGV4LWRpcmVjdGlvbjpjb2x1bW47bGluZS1oZWlnaHQ6MS4zNTttaW4td2lkdGg6MH0KLmhvbWVCdG4gLmVue2ZvbnQtc2l6ZToxMXB4O2NvbG9yOiNiN2Q1ZTQ7Zm9udC13ZWlnaHQ6NjAwO2RpcmVjdGlvbjpsdHI7dGV4dC1hbGlnbjpyaWdodH0KLmhvbWVCdG46YWN0aXZle2JhY2tncm91bmQ6cmdiYSgyNTUsMjU1LDI1NSwuMil9Ci5ob21lQnRue3RyYW5zaXRpb246dHJhbnNmb3JtIC4yMnMgZWFzZSxvcGFjaXR5IC4yMnMgZWFzZX0KLmhvbWVCdG4uYXdheXt0cmFuc2Zvcm06dHJhbnNsYXRlWSgxNDAlKTtvcGFjaXR5OjA7cG9pbnRlci1ldmVudHM6bm9uZX0KZm9vdGVye3RleHQtYWxpZ246Y2VudGVyO2NvbG9yOiM3ZDkyOTg7Zm9udC1zaXplOjEycHg7cGFkZGluZzo2cHggMTZweCBjYWxjKDI0cHggKyBlbnYoc2FmZS1hcmVhLWluc2V0LWJvdHRvbSkpfQpmb290ZXIgYXtjb2xvcjojMGQ3ZGI0O3RleHQtZGVjb3JhdGlvbjpub25lfQpAbWVkaWEobWF4LXdpZHRoOjM2MHB4KXsud2hlcmUgLmFye2ZvbnQtc2l6ZToxNi41cHh9LnN0ZXB7Zm9udC1zaXplOjE2cHh9fQouYWx0e21hcmdpbi10b3A6MTJweDtib3JkZXI6MXB4IHNvbGlkICNlM2VjZWY7Ym9yZGVyLXJhZGl1czoxMnB4O3BhZGRpbmc6MCAxMnB4O2JhY2tncm91bmQ6I2Y3ZmJmY30KLmFsdCBzdW1tYXJ5e2N1cnNvcjpwb2ludGVyO3BhZGRpbmc6MTFweCAwO2ZvbnQtc2l6ZToxMy41cHg7Zm9udC13ZWlnaHQ6ODAwO2NvbG9yOiMwZDdkYjQ7bGlzdC1zdHlsZTpub25lfQouYWx0IHN1bW1hcnk6Oi13ZWJraXQtZGV0YWlscy1tYXJrZXJ7ZGlzcGxheTpub25lfQouYWx0IHN1bW1hcnk6YmVmb3Jle2NvbnRlbnQ6Iu+8iyI7ZGlzcGxheTppbmxpbmUtYmxvY2s7bWFyZ2luLWlubGluZS1lbmQ6N3B4O2ZvbnQtd2VpZ2h0OjgwMH0KLmFsdFtvcGVuXSBzdW1tYXJ5OmJlZm9yZXtjb250ZW50OiLvvI0ifQouYWx0IHB7Zm9udC1zaXplOjEzcHg7Y29sb3I6IzJiM2Q0NTtsaW5lLWhlaWdodDoxLjg7bWFyZ2luOjAgMCAxMHB4fQouYWx0IHAuZW57ZGlyZWN0aW9uOmx0cjt0ZXh0LWFsaWduOnJpZ2h0O2NvbG9yOiM1ZjczNzM7Zm9udC1zaXplOjEyLjVweH0KQG1lZGlhKG1heC1oZWlnaHQ6NDgwcHgpewogIGhlYWRlcntwYWRkaW5nOjEycHggMTZweCAxMHB4fQogIGhlYWRlciAuYnJhbmR7Zm9udC1zaXplOjE3cHh9CiAgaGVhZGVyIHB7Zm9udC1zaXplOjEycHh9CiAgbWFpbntwYWRkaW5nLWJvdHRvbToxOHB4fQogIC5jYXJke3BhZGRpbmc6MTNweDttYXJnaW4tYm90dG9tOjlweH0KfQoKYm9keXtoZWlnaHQ6MTAwdmg7aGVpZ2h0OjEwMGR2aDtkaXNwbGF5OmdyaWQ7Z3JpZC10ZW1wbGF0ZS1yb3dzOm1pbm1heCgwLDFmcikgYXV0bztvdmVyZmxvdzpoaWRkZW59Ci5ndWlkZVNjcm9sbHttaW4td2lkdGg6MDtvdmVyZmxvdzphdXRvO292ZXJzY3JvbGwtYmVoYXZpb3IteTpjb250YWluO2JhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDE4MGRlZyx2YXIoLS1iZyksdmFyKC0tZGVlcCkgMjAwcHgsI2Y1ZjJmYyAyMDBweCk7fQouZ3VpZGVEb2Nre2Rpc3BsYXk6ZmxleDtqdXN0aWZ5LWNvbnRlbnQ6ZmxleC1zdGFydDttaW4td2lkdGg6MDttaW4taGVpZ2h0Ojc2cHg7YWxpZ24taXRlbXM6Y2VudGVyO3BhZGRpbmc6OHB4IDE0cHggY2FsYyg4cHggKyBlbnYoc2FmZS1hcmVhLWluc2V0LWJvdHRvbSkpO2JhY2tncm91bmQ6I2Y1ZjJmYztib3JkZXItdG9wOjFweCBzb2xpZCAjZTllMWZhO292ZXJmbG93OmhpZGRlbn0KLmd1aWRlRG9jayAuaG9tZUJ0bntwb3NpdGlvbjpyZWxhdGl2ZTtpbnNldDphdXRvO2JhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDEzNWRlZywjNzA0MmNjLCM0YzI5OTYpO2JveC1zaGFkb3c6MCA1cHggMTRweCAtNHB4ICMyNDE1NTI3MDtib3JkZXItY29sb3I6I2ZmZn0KLmd1aWRlRG9jayAuaG9tZUJ0bi5hd2F5e3Zpc2liaWxpdHk6aGlkZGVuO3RyYW5zaXRpb246dHJhbnNmb3JtIC4yMnMgZWFzZSxvcGFjaXR5IC4yMnMgZWFzZSx2aXNpYmlsaXR5IDBzIGxpbmVhciAuMjJzfQouaWNvU3RyaXAgLml0W2hpZGRlbl17ZGlzcGxheTpub25lfQouc2hvdCBpbWcsLmljb1N0cmlwIC5pdCBpbWd7d2lkdGg6NDRweDtoZWlnaHQ6NDRweDtvYmplY3QtZml0OmNvbnRhaW59Ci5zaG90IGltZ3twYWRkaW5nOjVweH0KLmJ0bjpmb2N1cy12aXNpYmxlLC5ob21lQnRuOmZvY3VzLXZpc2libGV7b3V0bGluZTozcHggc29saWQgIzg3NjZkYTtvdXRsaW5lLW9mZnNldDoycHh9CkBtZWRpYShwcmVmZXJzLXJlZHVjZWQtbW90aW9uOnJlZHVjZSl7Lmd1aWRlRG9jayAuaG9tZUJ0bnt0cmFuc2l0aW9uOm5vbmUhaW1wb3J0YW50fX0KPC9zdHlsZT4KPC9oZWFkPgo8Ym9keT4KPGRpdiBjbGFzcz0iZ3VpZGVTY3JvbGwiIGlkPSJndWlkZVNjcm9sbCI+CjxoZWFkZXI+CiAgPGRpdiBjbGFzcz0iYnJhbmQiPgogICAgPGltZyBzcmM9Ii9pbWcvYWRtaW4taWNvbi0xOTIucG5nIiBhbHQ9IiIgd2lkdGg9IjQyIiBoZWlnaHQ9IjQyIj4KICAgIDxzcGFuPtmE2YjYrdipINiq2K3Zg9mFINmE2YXYudipINmF2K/ZitmG2KrZijwvc3Bhbj4KICA8L2Rpdj4KICA8cD7Yq9io2ZHYqiDZhNmI2K3YqSDYp9mE2KrYrdmD2YUg2YjYp9mB2KrYrdmH2Kcg2LLZiiDYo9mKINiq2LfYqNmK2YI8YnI+PHNwYW4gc3R5bGU9ImRpcmVjdGlvbjpsdHI7ZGlzcGxheTppbmxpbmUtYmxvY2siPkluc3RhbGwgdGhlIGRhc2hib2FyZCBhbmQgb3BlbiBpdCBsaWtlIGFueSBhcHA8L3NwYW4+PC9wPgo8L2hlYWRlcj4KCjxtYWluPgogIDxkaXYgY2xhc3M9ImNhcmQgd2hlcmUiPgogICAgPGRpdiBjbGFzcz0iaWNvIiBpZD0iaWNvIj4KICAgICAgPHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzBkN2RiNCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGFyaWEtaGlkZGVuPSJ0cnVlIj48Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSI5Ii8+PHBhdGggZD0iTTMgMTJoMTgiLz48cGF0aCBkPSJNMTIgM2MzIDMuNSAzIDE0LjUgMCAxOCIvPjwvc3ZnPgogICAgPC9kaXY+CiAgICA8ZGl2IHN0eWxlPSJtaW4td2lkdGg6MCI+CiAgICAgIDxkaXYgY2xhc3M9ImFyIiBpZD0id2hlcmVBciI+2KzYp9ix2Yog2YXYudix2YHYqSDYp9mE2YXYqti12YHYreKApjwvZGl2PgogICAgICA8ZGl2IGNsYXNzPSJlbiIgaWQ9IndoZXJlRW4iPkRldGVjdGluZyB5b3VyIGJyb3dzZXLigKY8L2Rpdj4KICAgIDwvZGl2PgogIDwvZGl2PgoKICA8ZGl2IGNsYXNzPSJjYXJkIiBpZD0idGFwQ2FyZCI+CiAgICA8YnV0dG9uIGNsYXNzPSJidG4iIGlkPSJ0YXBCdG4iIHR5cGU9ImJ1dHRvbiI+2KvYqNmR2Kog2KfZhNiq2LfYqNmK2YIg2K/ZhNmI2YLYqtmKIMK3IEluc3RhbGwgbm93PC9idXR0b24+CiAgICA8cCBjbGFzcz0iZmluZSIgaWQ9InRhcEhpbnQiIHN0eWxlPSJtYXJnaW4tdG9wOjhweDt0ZXh0LWFsaWduOmNlbnRlciI+2YTZiCDYp9mE2LLYsdin2LEg2YXYtCDYtNi62KfZhNiMINin2LPYqtiu2K/ZhSDYrti32YjYp9iqINin2YTZhdiq2LXZgditINiq2K3Yqi48c3BhbiBjbGFzcz0iZW4iPklmIHRoZSBidXR0b24gZG9lcyBub3RoaW5nLCB1c2UgdGhlIGJyb3dzZXIgc3RlcHMgYmVsb3cuPC9zcGFuPjwvcD4KICAgIDxkaXYgY2xhc3M9Im9rIiBpZD0idGFwT2siPtiq2YUg2KfZhNiq2KvYqNmK2KouINmH2KrZhNin2YLZiiDYp9mE2KPZitmC2YjZhtipINi52YTZiSDYtNin2LTYqtmDLjxzcGFuIGNsYXNzPSJlbiI+SW5zdGFsbGVkLiBUaGUgaWNvbiBpcyBvbiB5b3VyIGhvbWUgc2NyZWVuLjwvc3Bhbj48L2Rpdj4KICA8L2Rpdj4KCiAgPGRpdiBjbGFzcz0iY2FyZCI+CiAgICA8aDI+2LTZg9mEINin2YTYo9mK2YLZiNmG2KfYqiDYp9mE2YTZiiDZh9iq2K/ZiNixINi52YTZitmH2Kc8c3BhbiBjbGFzcz0iZW4iPlRoZSBpY29ucyB0byBsb29rIGZvcjwvc3Bhbj48L2gyPgogICAgPGRpdiBjbGFzcz0iaWNvU3RyaXAiPgogICAgICA8ZGl2IGNsYXNzPSJpdCI+PGltZyBpZD0ibGVnZW5kU2hhcmUiIHNyYz0iL2ltZy9pbnN0YWxsL2lvcy1zaGFyZS5wbmc/dj0yIiBhbHQ9IlNoYXJlIj48c3Bhbj7YstixINin2YTZhdi02KfYsdmD2Kk8L3NwYW4+PC9kaXY+CiAgICAgIDxkaXYgY2xhc3M9Iml0Ij48aW1nIGlkPSJsZWdlbmRNZW51IiBzcmM9Ii9pbWcvaW5zdGFsbC9pb3MtZG90cy5wbmc/dj0yIiBhbHQ9Ik1lbnUiPjxzcGFuPtmC2KfYptmF2Kkg4ouuPC9zcGFuPjwvZGl2PgogICAgICA8ZGl2IGNsYXNzPSJpdCBoaSI+PGltZyBzcmM9Ii9pbWcvaW5zdGFsbC9jaHJvbWUtZGVza3RvcC1pbnN0YWxsLnBuZyIgYWx0PSJJbnN0YWxsIj48c3Bhbj7Yo9mK2YLZiNmG2Kkg2KfZhNiq2KvYqNmK2Kog2YHZiiDYtNix2YrYtyDYp9mE2LnZhtmI2KfZhjwvc3Bhbj48L2Rpdj4KICAgICAgPGRpdiBjbGFzcz0iaXQgaGkiPjxpbWcgaWQ9ImxlZ2VuZEhvbWUiIHNyYz0iL2ltZy9pbnN0YWxsL2lvcy1hZGRob21lLnBuZz92PTIiIGFsdD0iQWRkIHRvIEhvbWUgU2NyZWVuIj48c3Bhbj7Cq9il2LbYp9mB2Kkg2KXZhNmJINin2YTYtNin2LTYqSDYp9mE2LHYptmK2LPZitipwrs8L3NwYW4+PC9kaXY+CiAgICA8L2Rpdj4KICA8L2Rpdj4KCiAgPGRpdiBjbGFzcz0iY2FyZCI+CiAgICA8aDI+2KfZhNiu2LfZiNin2Ko8c3BhbiBjbGFzcz0iZW4iPlN0ZXBzPC9zcGFuPjwvaDI+CiAgICA8ZGl2IGlkPSJzdGVwcyI+PC9kaXY+CiAgICA8ZGV0YWlscyBjbGFzcz0iYWx0IiBpZD0iYWx0U2hhcmUiIHN0eWxlPSJkaXNwbGF5Om5vbmUiPgogICAgICA8c3VtbWFyeT7Zhdi0INmE2KfZgtmKINiy2LEg2KfZhNmF2LTYp9ix2YPYqdifIDxzcGFuIGxhbmc9ImVuIiBkaXI9Imx0ciI+Q2Fu4oCZdCBmaW5kIHRoZSBTaGFyZSBidXR0b24/PC9zcGFuPjwvc3VtbWFyeT4KICAgICAgPHA+2LnZhNmJINmG2LPYriDYotmK2YHZiNmGINin2YTYrNiv2YrYr9ipINiy2LEg2KfZhNmF2LTYp9ix2YPYqSDZhdmF2YPZhiDZitio2YLZiSDZgdmKINmF2YPYp9mGINiq2KfZhtmKOiDYrNmI2Ycg2YLYp9im2YXYqSDCq+KLr8K7INmB2YjZgiDYudmE2Ykg2YrZhdmK2YYg2LTYsdmK2Lcg2KfZhNi52YbZiNin2YbYjCDYo9mIINi52YTZiSDYtNix2YrYtyDYp9mE2LnZhtmI2KfZhiDZhtmB2LPZhyAo2K7YtdmI2LXYp9mLINmE2Ygg2KfZhNmF2YjYqNin2YrZhCDYqNin2YTYudix2LYpLiDYp9mE2LfYsdmK2YIg2KfZhNio2K/ZitmEOiDYr9mI2LMgwqvii6/CuyDihpAgwqvZhdi02KfYsdmD2KnCuyDihpAgwqvYpdi22KfZgdipINil2YTZiSDYp9mE2LTYp9i02Kkg2KfZhNix2KbZitiz2YrYqcK7LjwvcD4KICAgICAgPHAgY2xhc3M9ImVuIj5PbiBuZXdlciBpT1MgdGhlIFNoYXJlIGJ1dHRvbiBtYXkgbGl2ZSBlbHNld2hlcmU6IGluc2lkZSB0aGUg4oCc4ouv4oCdIG1lbnUgYXQgdGhlIHRvcCByaWdodCBvZiB0aGUgYWRkcmVzcyBiYXIsIG9yIG9uIHRoZSBhZGRyZXNzIGJhciBpdHNlbGYgKGVzcGVjaWFsbHkgaW4gbGFuZHNjYXBlKS4gQWx0ZXJuYXRpdmUgcGF0aDogdGFwIOKAnOKLr+KAnSDihpIg4oCcU2hhcmXigJ0g4oaSIOKAnEFkZCB0byBIb21lIFNjcmVlbuKAnS48L3A+CiAgICA8L2RldGFpbHM+CiAgICA8ZGl2IGNsYXNzPSJub3RlIiBpZD0ibm9UYXAiIHN0eWxlPSJkaXNwbGF5Om5vbmUiPgogICAgICDYp9mE2K7Yt9mI2KfYqiDYp9mE2YTZiiDZgdmI2YIg2KjYqtin2K7YryDZodmgINir2YjYp9mG2Yog2YjYrtmE2KfYtS4KICAgICAgPHNwYW4gY2xhc3M9ImVuIj5UaGUgc3RlcHMgYWJvdmUgdGFrZSAxMCBzZWNvbmRzLjwvc3Bhbj4KICAgIDwvZGl2PgogIDwvZGl2PgoKICA8ZGl2IGNsYXNzPSJjYXJkIj4KICAgIDxoMj7Yp9io2LnYqiDYp9mE2YTZitmG2YMg2YTZhtmB2LPZgzxzcGFuIGNsYXNzPSJlbiI+U2VuZCB0aGUgbGluayB0byB5b3Vyc2VsZjwvc3Bhbj48L2gyPgogICAgPHAgY2xhc3M9ImZpbmUiPtin2YbYs9iuINmE2YrZhtmDINmE2YjYrdipINin2YTYqtit2YPZhSDZiNin2YHYqtit2Ycg2YHZiiDYp9mE2YXYqti12YHYrSDYp9mE2YXZhtin2LPYqCDYudmE2Ykg2KzZh9in2LLZgy4KICAgICAgPHNwYW4gY2xhc3M9ImVuIj5Db3B5IHRoZSBkYXNoYm9hcmQgbGluayBhbmQgb3BlbiBpdCBpbiBhIHN1cHBvcnRlZCBicm93c2VyIG9uIHlvdXIgZGV2aWNlLjwvc3Bhbj48L3A+CiAgICA8YnV0dG9uIGNsYXNzPSJidG4gc2VjIiBpZD0iY29weUJ0biIgdHlwZT0iYnV0dG9uIj7Yp9mG2LPYriDYp9mE2YTZitmG2YMgwrcgQ29weSBsaW5rPC9idXR0b24+CiAgICA8YSBjbGFzcz0iYnRuIHNlYyIgaHJlZj0iLyIgc3R5bGU9Im1hcmdpbi10b3A6OXB4Ij7Ysdis2YjYuSDZhNmE2LTYp9i02Kkg2KfZhNix2KbZitiz2YrYqSDCtyBCYWNrIHRvIGhvbWU8L2E+CiAgPC9kaXY+CjwvbWFpbj4KCjxmb290ZXI+2YTZiNit2Kkg2KrYrdmD2YUg2YTZhdi52Kkg2YXYr9mK2YbYqtmKIMK3IDxhIGhyZWY9Ii8iPtmE2YjYrdipINin2YTYqtit2YPZhTwvYT48L2Zvb3Rlcj4KPC9kaXY+CjxkaXYgY2xhc3M9Imd1aWRlRG9jayI+CjxhIGNsYXNzPSJob21lQnRuIiBocmVmPSIvIiBhcmlhLWxhYmVsPSLYsdis2YjYuSDZhNmE2LTYp9i02Kkg2KfZhNix2KbZitiz2YrYqSDCtyBCYWNrIHRvIGhvbWUiPgogIDxzdmcgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyLjQiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgYXJpYS1oaWRkZW49InRydWUiPjxwYXRoIGQ9Ik05IDZsNiA2LTYgNiIvPjwvc3ZnPgogIDxzcGFuPtix2KzZiNi5INmE2YTYtNin2LTYqSDYp9mE2LHYptmK2LPZitipPHNwYW4gY2xhc3M9ImVuIj5CYWNrIHRvIGhvbWU8L3NwYW4+PC9zcGFuPgo8L2E+CjwvZGl2PgoKPHNjcmlwdD4KKGZ1bmN0aW9uKCl7CiAgdmFyIFNIQVJFPSc8c3ZnIGNsYXNzPSJzaWMiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMGQ3ZGI0IiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgYXJpYS1oaWRkZW49InRydWUiPjxwYXRoIGQ9Ik0xMiAzdjExIi8+PHBhdGggZD0iTTggNi41TDEyIDNsNCAzLjUiLz48cGF0aCBkPSJNNiAxMUg1YTIgMiAwIDAgMC0yIDJ2NmEyIDIgMCAwIDAgMiAyaDE0YTIgMiAwIDAgMCAyLTJ2LTZhMiAyIDAgMCAwLTItMmgtMSIvPjwvc3ZnPic7CiAgdmFyIERPVFM9JzxzdmcgY2xhc3M9InNpYyIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSIjMGQ3ZGI0IiBhcmlhLWhpZGRlbj0idHJ1ZSI+PGNpcmNsZSBjeD0iMTIiIGN5PSI1IiByPSIyIi8+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMiIvPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTkiIHI9IjIiLz48L3N2Zz4nOwogIHZhciBNRU5VPSc8c3ZnIGNsYXNzPSJzaWMiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMGQ3ZGI0IiBzdHJva2Utd2lkdGg9IjIuMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBhcmlhLWhpZGRlbj0idHJ1ZSI+PHBhdGggZD0iTTQgN2gxNiIvPjxwYXRoIGQ9Ik00IDEyaDE2Ii8+PHBhdGggZD0iTTQgMTdoMTYiLz48L3N2Zz4nOwogIHZhciBQTFVTPSc8c3ZnIGNsYXNzPSJzaWMiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMGQ3ZGI0IiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgYXJpYS1oaWRkZW49InRydWUiPjxyZWN0IHg9IjMiIHk9IjMiIHdpZHRoPSIxOCIgaGVpZ2h0PSIxOCIgcng9IjQiLz48cGF0aCBkPSJNMTIgOHY4Ii8+PHBhdGggZD0iTTggMTJoOCIvPjwvc3ZnPic7CiAgdmFyIENPTVBBU1M9JzxzdmcgY2xhc3M9InNpYyIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwZDdkYjQiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBhcmlhLWhpZGRlbj0idHJ1ZSI+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iOSIvPjxwYXRoIGQ9Ik0xNS41IDguNWwtMiA1LTUgMiAyLTV6Ii8+PC9zdmc+JzsKICB2YXIgQ09QWT0nPHN2ZyBjbGFzcz0ic2ljIiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzBkN2RiNCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGFyaWEtaGlkZGVuPSJ0cnVlIj48cmVjdCB4PSI5IiB5PSI5IiB3aWR0aD0iMTEiIGhlaWdodD0iMTEiIHJ4PSIyIi8+PHBhdGggZD0iTTUgMTVWNWEyIDIgMCAwIDEgMi0yaDgiLz48L3N2Zz4nOwogIHZhciBDSFJPTUU9JzxzdmcgY2xhc3M9InNpYyIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwZDdkYjQiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBhcmlhLWhpZGRlbj0idHJ1ZSI+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iOSIvPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjMuNSIvPjxwYXRoIGQ9Ik0xMiA4LjVoNy41Ii8+PHBhdGggZD0iTTkgMTMuNUw1LjIgMjAiLz48L3N2Zz4nOwogIHZhciBQSE9ORT0nPHN2ZyBjbGFzcz0ic2ljIiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzBkN2RiNCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGFyaWEtaGlkZGVuPSJ0cnVlIj48cmVjdCB4PSI2IiB5PSIyIiB3aWR0aD0iMTIiIGhlaWdodD0iMjAiIHJ4PSIzIi8+PHBhdGggZD0iTTExIDE4aDIiLz48L3N2Zz4nOwoKICB2YXIgdWEgPSBuYXZpZ2F0b3IudXNlckFnZW50IHx8ICcnOwogIHZhciBwbGF0ID0gbmF2aWdhdG9yLnBsYXRmb3JtIHx8ICcnOwogIHZhciBpT1MgPSAvaXBob25lfGlwYWR8aXBvZC9pLnRlc3QodWEpIHx8IChwbGF0ID09PSAnTWFjSW50ZWwnICYmIG5hdmlnYXRvci5tYXhUb3VjaFBvaW50cyA+IDEpOwogIHZhciBhbmRyb2lkID0gL2FuZHJvaWQvaS50ZXN0KHVhKTsKICB2YXIgc2Ftc3VuZyA9IC9TYW1zdW5nQnJvd3Nlci9pLnRlc3QodWEpOwogIHZhciBpb3NDaHJvbWUgPSAvQ3JpT1MvaS50ZXN0KHVhKSwgaW9zRkYgPSAvRnhpT1MvaS50ZXN0KHVhKSwgaW9zRWRnZSA9IC9FZGdpT1MvaS50ZXN0KHVhKSwgaW9zT3BlcmEgPSAvT1BpT1MvaS50ZXN0KHVhKTsKICB2YXIgaW9zT3RoZXIgPSBpT1MgJiYgKGlvc0Nocm9tZSB8fCBpb3NGRiB8fCBpb3NFZGdlIHx8IGlvc09wZXJhKTsKICB2YXIgaW5BcHAgPSBudWxsOwogIGlmICgvSW5zdGFncmFtL2kudGVzdCh1YSkpIGluQXBwID0gWyfYp9mG2LPYqtis2LHYp9mFJywnSW5zdGFncmFtJ107CiAgZWxzZSBpZiAoL0ZCQU58RkJBVnxGQl9JQUJ8RkI0QS9pLnRlc3QodWEpKSBpbkFwcCA9IFsn2YHZitiz2KjZiNmDJywnRmFjZWJvb2snXTsKICBlbHNlIGlmICgvV2hhdHNBcHAvaS50ZXN0KHVhKSkgaW5BcHAgPSBbJ9mI2KfYqtiz2KfYqCcsJ1doYXRzQXBwJ107CiAgZWxzZSBpZiAoL1Rpa1Rva3xCeXRlZGFuY2VXZWJ2aWV3fG11c2ljYWxfbHkvaS50ZXN0KHVhKSkgaW5BcHAgPSBbJ9iq2YrZgyDYqtmI2YMnLCdUaWtUb2snXTsKICBlbHNlIGlmICgvU25hcGNoYXQvaS50ZXN0KHVhKSkgaW5BcHAgPSBbJ9iz2YbYp9ioINi02KfYqicsJ1NuYXBjaGF0J107CiAgZWxzZSBpZiAoL1RlbGVncmFtL2kudGVzdCh1YSkpIGluQXBwID0gWyfYqtmK2YTZitis2LHYp9mFJywnVGVsZWdyYW0nXTsKICBlbHNlIGlmICgvTGlua2VkSW5BcHAvaS50ZXN0KHVhKSkgaW5BcHAgPSBbJ9mE2YrZhtmD2K/YpdmGJywnTGlua2VkSW4nXTsKICBlbHNlIGlmICgvVHdpdHRlci9pLnRlc3QodWEpKSBpbkFwcCA9IFsn2KXZg9izICjYqtmI2YrYqtixKScsJ1ggKFR3aXR0ZXIpJ107CiAgZWxzZSBpZiAoLzsgd3ZcKS9pLnRlc3QodWEpKSBpbkFwcCA9IFsn2YXYqti12YHYrSDYrNmI2Ycg2KrYt9io2YrZgicsJ2FuIGluLWFwcCBicm93c2VyJ107CgogIHZhciBuYW1lLCBzdGVwczsKICBmdW5jdGlvbiBTKGFyLCBlbiwgaWNvbiwgaWNvbkxhYmVsLCBoaSl7IHJldHVybiB7IGFyOiBhciwgZW46IGVuLCBpY29uOiBpY29uIHx8ICcnLCBpY29uTGFiZWw6IGljb25MYWJlbCB8fCAnJywgaGk6ICEhaGkgfTsgfQoKICBpZiAoaW5BcHApIHsKICAgIG5hbWUgPSBbICfYp9mG2Kog2YHYp9iq2K0g2YXZhiAnICsgaW5BcHBbMF0sICdZb3UgYXJlIGluICcgKyBpbkFwcFsxXSBdOwogICAgc3RlcHMgPSBbCiAgICAgIFMoJ9iv2YjYsyDYudmE2YkgJyArIERPVFMgKyAnICjYo9mIINiy2LHYp9ixINin2YTZhdi02KfYsdmD2KkpINmB2Yog2KfZhNmF2KrYtdmB2K0g2KfZhNmE2Yog2KzZiNmHINin2YTYqti32KjZitmC2Iwg2YjYp9iu2KrYp9ixIMKr2KfZgdiq2K0g2YHZiiDYp9mE2YXYqti12YHYrcK7LicsICdUYXAgJyArIERPVFMgKyAnIChvciBTaGFyZSkgaW5zaWRlIHRoZSBhcHAgYW5kIGNob29zZSDigJxPcGVuIGluIGJyb3dzZXLigJ0uJywgJycpLAogICAgICBTKCfYqNi52K8g2YXYpyDYp9mE2YXZiNmC2Lkg2YrZgdiq2K0g2YHZiiDYp9mE2YXYqti12YHYrdiMINin2LHYrNi5INmE2YTYrti32YjYp9iqINio2KrYp9i52Kkg2KfZhNmF2KrYtdmB2K0g2K/ZhyDYqtit2KouJywgJ09uY2UgaXQgb3BlbnMgaW4gdGhlIGJyb3dzZXIsIGZvbGxvdyB0aGUgc3RlcHMgZm9yIHRoYXQgYnJvd3NlciBiZWxvdy4nLCAnJyksCiAgICAgIFMoJ9mE2Ygg2YXZgdmK2LQgwqvYp9mB2KrYrSDZgdmKINin2YTZhdiq2LXZgditwrvYjCDYr9mI2LMgJyArIENPUFkgKyAnIMKr2KfZhtiz2K4g2KfZhNmE2YrZhtmDwrsg2KrYrdiqINmI2KfZgdiq2K3ZhyDZgdmKINiz2YHYp9ix2Yog2KPZiCDZg9ix2YjZhSDYqNmG2YHYs9mDLicsICdJZiB0aGVyZSBpcyBubyDigJxPcGVuIGluIGJyb3dzZXLigJ0sIHRhcCAnICsgQ09QWSArICcg4oCcQ29weSBsaW5r4oCdIGJlbG93IGFuZCBvcGVuIGl0IGluIFNhZmFyaSBvciBDaHJvbWUuJywgJycpCiAgICBdOwogIH0gZWxzZSBpZiAoaU9TKSB7CiAgICB2YXIgYm5hbWUgPSBpb3NDaHJvbWUgPyAn2YPYsdmI2YUnIDogaW9zRkYgPyAn2YHYp9mK2LHZgdmI2YPYsycgOiBpb3NFZGdlID8gJ9il2YrYr9isJyA6IGlvc09wZXJhID8gJ9ij2YjYqNix2KcnIDogJ9iz2YHYp9ix2YonOwogICAgdmFyIGJlbiA9IGlvc0Nocm9tZSA/ICdDaHJvbWUnIDogaW9zRkYgPyAnRmlyZWZveCcgOiBpb3NFZGdlID8gJ0VkZ2UnIDogaW9zT3BlcmEgPyAnT3BlcmEnIDogJ1NhZmFyaSc7CiAgICBuYW1lID0gWyfYp9mG2Kog2YHYp9iq2K0g2YXZhiAnICsgYm5hbWUgKyAnINi52YTZiSDYotmK2YHZiNmGJywgJ1lvdSBhcmUgaW4gJyArIGJlbiArICcgb24gaVBob25lJ107CiAgICBzdGVwcyA9IFsKICAgICAgUygn2K/ZiNizINi52YTZiSDYstixINin2YTZhdi02KfYsdmD2KkgJyArIFNIQVJFICsgJyDYp9mE2YTZiiDZgdmI2YIg2YHZiiDYtNix2YrYtyDYp9mE2YXYqti12YHYrSDigJQg2KzZhtioINi02LHZiti3INin2YTYudmG2YjYp9mGLicsICdUYXAgdGhlIFNoYXJlIGJ1dHRvbiAnICsgU0hBUkUgKyAnIGluIHRoZSB0b3AgdG9vbGJhciwgbmV4dCB0byB0aGUgYWRkcmVzcyBiYXIuJywgJ2lvcy1zaGFyZS5wbmcnLCAn2LLYsSDYp9mE2YXYtNin2LHZg9ipJywgMCksCiAgICAgIFMoJ9mB2Yog2YLYp9im2YXYqSDYp9mE2YXYtNin2LHZg9ip2Iwg2KfYs9it2Kgg2YTYqtit2Kog2YTYrdivINmF2Kcg2KrZhNin2YLZiiDCq9il2LbYp9mB2Kkg2KXZhNmJINin2YTYtNin2LTYqSDYp9mE2LHYptmK2LPZitipwrsuJywgJ0luIHRoZSBzaGFyZSBzaGVldCwgc2Nyb2xsIGRvd24gdW50aWwgeW91IHNlZSDigJxBZGQgdG8gSG9tZSBTY3JlZW7igJ0uJywgJ2lvcy1hZGRob21lLnBuZycsICfCq9il2LbYp9mB2Kkg2KXZhNmJINin2YTYtNin2LTYqSDYp9mE2LHYptmK2LPZitipwrsnLCAxKSwKICAgICAgUygn2K/ZiNizINi52YTZiSDCq9il2LbYp9mB2Kkg2KXZhNmJINin2YTYtNin2LTYqSDYp9mE2LHYptmK2LPZitipwrsg4oaQIMKr2KXYttin2YHYqcK7LiDYp9mE2KPZitmC2YjZhtipINmH2KrYuNmH2LEg2LnZhNmJINi02KfYtNiq2YMuJywgJ1RhcCDigJxBZGQgdG8gSG9tZSBTY3JlZW7igJ0g4oaSIOKAnEFkZOKAnS4gVGhlIGljb24gYXBwZWFycyBvbiB5b3VyIGhvbWUgc2NyZWVuLicsICdub25lJykKICAgIF07CiAgfSBlbHNlIGlmIChzYW1zdW5nKSB7CiAgICBuYW1lID0gWyfYp9mG2Kog2YHYp9iq2K0g2YXZhiDYs9in2YXYs9mI2YbYrCDYpdmG2KrYsdmG2Kog2LnZhNmJINij2YbYr9ix2YjZitivJywnWW91IGFyZSBpbiBTYW1zdW5nIEludGVybmV0IG9uIEFuZHJvaWQnXTsKICAgIHN0ZXBzID0gWwogICAgICBTKCfYr9mI2LMg2LnZhNmJINmC2KfYptmF2KkgJyArIE1FTlUgKyAnINiq2K3YqiDYudmE2Ykg2KfZhNmK2YXZitmGINmB2Yog2KfZhNmF2KrYtdmB2K0uJywgJ1RhcCB0aGUgJyArIE1FTlUgKyAnIG1lbnUgYXQgdGhlIGJvdHRvbSByaWdodC4nLCAnJyksCiAgICAgIFMoJ9in2K7Yqtin2LEgwqvYpdi22KfZgdipINi12YHYrdipINil2YTZicK7IOKGkCDCq9in2YTYtNin2LTYqSDYp9mE2LHYptmK2LPZitipwrsuJywgJ0Nob29zZSDigJxBZGQgcGFnZSB0b+KAnSDihpIg4oCcSG9tZSBzY3JlZW7igJ0uJywgJycpLAogICAgICBTKCfYr9mI2LMgwqvYpdi22KfZgdipwrsuINin2YTYo9mK2YLZiNmG2Kkg2YfYqti42YfYsSDYudmE2Ykg2LTYp9i02KrZgy4nLCAnVGFwIOKAnEFkZOKAnS4gVGhlIGljb24gYXBwZWFycyBvbiB5b3VyIGhvbWUgc2NyZWVuLicsICcnKQogICAgXTsKICB9IGVsc2UgaWYgKGFuZHJvaWQgJiYgL0Nocm9tZVwvL2kudGVzdCh1YSkgJiYgIS9FZGdBfE9QUnxGaXJlZm94L2kudGVzdCh1YSkpIHsKICAgIG5hbWUgPSBbJ9in2YbYqiDZgdin2KrYrSDZhdmGINmD2LHZiNmFINi52YTZiSDYo9mG2K/YsdmI2YrYrycsJ1lvdSBhcmUgaW4gQ2hyb21lIG9uIEFuZHJvaWQnXTsKICAgIHN0ZXBzID0gWwogICAgICBTKCfYr9mI2LMg2LnZhNmJINmC2KfYptmF2Kkg4ouuINis2YbYqCDYtNix2YrYtyDYp9mE2LnZhtmI2KfZhi4nLCAnVGFwIE1vcmUg4ouuIG5leHQgdG8gdGhlIGFkZHJlc3MgYmFyLicsICdjaHJvbWUtbWVudS5wbmcnLCAn2YLYp9im2YXYqSDii64nKSwKICAgICAgUygn2KfYrtiq2KfYsSDCq9in2YTYqtir2KjZitiqINmI2KXZhti02KfYoSDYp9iu2KrYtdin2LHCuy4g2YHZiiDYqNi52LYg2KfZhNmG2LPYriDZh9iq2YTYp9mC2YrZh9inINio2KfYs9mFIMKr2KXYttin2YHYqSDYpdmE2Ykg2KfZhNi02KfYtNipINin2YTYsdim2YrYs9mK2KnCuy4nLCAnQ2hvb3NlIOKAnEluc3RhbGwgYW5kIGNyZWF0ZSBzaG9ydGN1dOKAnS4gSW4gc29tZSB2ZXJzaW9ucywgbG9vayBmb3Ig4oCcQWRkIHRvIEhvbWUgc2NyZWVu4oCdLicsICdjaHJvbWUtYW5kcm9pZC1pbnN0YWxsLnBuZycsICfYp9mE2KrYq9io2YrYqiDZiNil2YbYtNin2KEg2KfYrtiq2LXYp9ixJywgdHJ1ZSksCiAgICAgIFMoJ9iv2YjYsyDCq9iq2KvYqNmK2KrCuy4g2YfYqtmE2KfZgtmKINij2YrZgtmI2YbYqSDZhNmI2K3YqSDYp9mE2KrYrdmD2YUg2YXYuSDYp9mE2KrYt9io2YrZgtin2KouJywgJ1RhcCDigJxJbnN0YWxs4oCdLiBZb3XigJlsbCBmaW5kIHRoZSBkYXNoYm9hcmQgaWNvbiB3aXRoIHlvdXIgYXBwcy4nLCAnbm9uZScpCiAgICBdOwogIH0gZWxzZSBpZiAoYW5kcm9pZCkgewogICAgbmFtZSA9IFsn2KfZgdiq2K0g2YTZiNit2Kkg2KfZhNiq2K3Zg9mFINmB2Yog2YPYsdmI2YUg2LnZhNmJINij2YbYr9ix2YjZitivJywnT3BlbiB0aGUgZGFzaGJvYXJkIGluIENocm9tZSBvbiBBbmRyb2lkJ107CiAgICBzdGVwcyA9IFtTKCfYr9mI2LMgwqvYp9mG2LPYriDYp9mE2YTZitmG2YPCuyDYqtit2Kog2YjYp9mB2KrYrdmHINmB2Yog2YPYsdmI2YXYjCDZiNio2LnYr9mH2Kcg2KfYqtio2Lkg2KfZhNiu2LfZiNin2Kog2KfZhNmE2Yog2YfYqti42YfYsS4nLCAnVGFwIOKAnENvcHkgbGlua+KAnSBiZWxvdywgb3BlbiBpdCBpbiBDaHJvbWUgYW5kIGZvbGxvdyB0aGUgc3RlcHMuJywgJ25vbmUnKV07CiAgfSBlbHNlIHsKICAgIHZhciBtYWMgPSAvTWFjL2kudGVzdChwbGF0IHx8ICcnKSB8fCAvTWFjaW50b3NoL2kudGVzdCh1YSk7CiAgICB2YXIgY2hyb21lID0gL0Nocm9tZVwvL2kudGVzdCh1YSkgJiYgIS9FZGdcLy9pLnRlc3QodWEpICYmICEvT1BSXC8vaS50ZXN0KHVhKTsKICAgIHZhciBlZGdlID0gL0VkZ1wvL2kudGVzdCh1YSk7CiAgICB2YXIgZmlyZWZveCA9IC9GaXJlZm94XC8vaS50ZXN0KHVhKTsKICAgIGlmIChtYWMgJiYgL1NhZmFyaS9pLnRlc3QodWEpICYmICFjaHJvbWUgJiYgIWVkZ2UgJiYgIWZpcmVmb3gpIHsKICAgICAgbmFtZSA9IFsn2KfZhtiqINmB2KfYqtitINmF2YYg2LPZgdin2LHZiiDYudmE2Ykg2YXYp9mDJywnWW91IGFyZSBpbiBTYWZhcmkgb24gTWFjJ107CiAgICAgIHN0ZXBzID0gWwogICAgICAgIFMoJ9mF2YYg2YLYp9im2YXYqSDCq0ZpbGXCuyDZgdmI2YIg2KfYrtiq2KfYsSDCq0FkZCB0byBEb2NrwrsuJywgJ0Zyb20gdGhlIEZpbGUgbWVudSBhdCB0aGUgdG9wIGNob29zZSDigJxBZGQgdG8gRG9ja+KAnS4nLCAnJyksCiAgICAgICAgUygn2K/ZiNizIMKrQWRkwrsuINin2YTYo9mK2YLZiNmG2Kkg2YfYqti42YfYsSDZgdmKINin2YTZgERvY2sg2YjYqtmB2KrYrSDYstmKINij2Yog2KrYt9io2YrZgi4nLCAnQ2xpY2sg4oCcQWRk4oCdLiBUaGUgaWNvbiBhcHBlYXJzIGluIHlvdXIgRG9jayBhbmQgb3BlbnMgbGlrZSBhbiBhcHAuJywgJycpLAogICAgICAgIFMoJ9mE2YggwqtBZGQgdG8gRG9ja8K7INmF2LQg2YXZiNis2YjYr9ip2Iwg2YXYudmG2KfZh9inINmG2LPYrtipINin2YTZhdin2YMg2YLYr9mK2YXYqSDigJQg2K3Yr9mR2Ksg2KfZhNmF2KfZgyDYo9mIINin2LPYqtiu2K/ZhSDZg9ix2YjZhS4nLCAnSWYg4oCcQWRkIHRvIERvY2vigJ0gaXMgbWlzc2luZywgeW91ciBtYWNPUyBpcyBvbGRlciDigJQgdXBkYXRlIGl0IG9yIHVzZSBDaHJvbWUuJywgJycpCiAgICAgIF07CiAgICB9IGVsc2UgaWYgKGNocm9tZSB8fCBlZGdlKSB7CiAgICAgIG5hbWUgPSBbJ9in2YbYqiDZgdin2KrYrSDZhdmGICcgKyAoZWRnZSA/ICfYpdmK2K/YrCcgOiAn2YPYsdmI2YUnKSArICcg2LnZhNmJINin2YTZg9mF2KjZitmI2KrYsScsICdZb3UgYXJlIGluICcgKyAoZWRnZSA/ICdFZGdlJyA6ICdDaHJvbWUnKSArICcgb24gZGVza3RvcCddOwogICAgICBzdGVwcyA9IFsKICAgICAgICBTKCfZhNmIINij2YrZgtmI2YbYqSDYp9mE2KrYq9io2YrYqiDYuNin2YfYsdipINmB2Yog2LTYsdmK2Lcg2KfZhNi52YbZiNin2YbYjCDYr9mI2LMg2LnZhNmK2YfYpyDZiNin2K7Yqtin2LEgwqvYqtir2KjZitiqwrsuJywgJ0lmIHRoZSBpbnN0YWxsIGljb24gYXBwZWFycyBpbiB0aGUgYWRkcmVzcyBiYXIsIGNsaWNrIGl0IGFuZCBjaG9vc2Ug4oCcSW5zdGFsbOKAnS4nLCAnY2hyb21lLWRlc2t0b3AtaW5zdGFsbC5wbmcnLCAn2KPZitmC2YjZhtipINin2YTYqtir2KjZitiqINmB2Yog2LTYsdmK2Lcg2KfZhNi52YbZiNin2YYnLCB0cnVlKSwKICAgICAgICBlZGdlCiAgICAgICAgICA/IFMoJ9ij2Ygg2YXZhiDZgtin2KbZhdipIMKr4oCmwrsg2KfYrtiq2KfYsSA8YmRpIGxhbmc9ImVuIj5BcHBzPC9iZGk+2Iwg2YjYqNi52K/Zh9inIDxiZGkgbGFuZz0iZW4iPkluc3RhbGwgdGhpcyBzaXRlIGFzIGFuIGFwcDwvYmRpPi4nLCAnT3Igb3BlbiB0aGUg4oCc4oCm4oCdIG1lbnUgYW5kIHNlbGVjdCBBcHBzIOKGkiBJbnN0YWxsIHRoaXMgc2l0ZSBhcyBhbiBhcHAuJywgJ25vbmUnKQogICAgICAgICAgOiBTKCfYo9mIINmF2YYg2YLYp9im2YXYqSDii64g2KfYrtiq2KfYsSA8YmRpIGxhbmc9ImVuIj5DYXN0LCBzYXZlLCBhbmQgc2hhcmU8L2JkaT7YjCDZiNio2LnYr9mH2KcgPGJkaSBsYW5nPSJlbiI+SW5zdGFsbCBwYWdlIGFzIGFwcDwvYmRpPi4nLCAnT3Igb3BlbiB0aGUg4ouuIG1lbnUgYW5kIHNlbGVjdCBDYXN0LCBzYXZlLCBhbmQgc2hhcmUg4oaSIEluc3RhbGwgcGFnZSBhcyBhcHAuJywgJ2Nocm9tZS1tZW51LnBuZycsICfZgtin2KbZhdipIOKLricpLAogICAgICAgIFMoJ9io2LnYryDYp9mE2KrYq9io2YrYqiDYp9mB2KrYrSDZhNmI2K3YqSDYp9mE2KrYrdmD2YUg2YXZhiDZgtin2KbZhdipINiq2LfYqNmK2YLYp9iqINin2YTZg9mF2KjZitmI2KrYsS4nLCAnQWZ0ZXIgaW5zdGFsbGluZywgb3BlbiB0aGUgZGFzaGJvYXJkIGZyb20geW91ciBjb21wdXRlcuKAmXMgYXBwIGxpc3QuJywgJ25vbmUnKQogICAgICBdOwogICAgfSBlbHNlIHsKICAgICAgbmFtZSA9IFsn2KfZhNiq2KvYqNmK2Kog2KjZitiq2YUg2YXZhiDZg9ix2YjZhSDYo9mIINil2YrYr9isINi52YTZiSDYp9mE2YPZhdio2YrZiNiq2LEnLCdJbnN0YWxsaW5nIHdvcmtzIGluIENocm9tZSBvciBFZGdlIG9uIGRlc2t0b3AnXTsKICAgICAgc3RlcHMgPSBbCiAgICAgICAgUygn2KfZgdiq2K0g2YbZgdizINin2YTZhNmK2YbZgyDZgdmKINmD2LHZiNmFINij2Ygg2KXZitiv2Kwg2LnZhNmJINin2YTZg9mF2KjZitmI2KrYsS4nLCAnT3BlbiB0aGUgc2FtZSBsaW5rIGluIENocm9tZSBvciBFZGdlIG9uIGRlc2t0b3AuJywgJycpLAogICAgICAgIFMoJ9ij2Ygg2KfZgdiq2K0g2KfZhNmF2YjZgti5INmF2YYg2YXZiNio2KfZitmE2YMgJyArIFBIT05FICsgJyDZiNmD2YXZkdmEINin2YTYrti32YjYp9iqINmH2YbYp9mDLicsICdPciBvcGVuIHRoZSBzaXRlIG9uIHlvdXIgcGhvbmUgJyArIFBIT05FICsgJyBhbmQgZm9sbG93IHRoZSBzdGVwcyB0aGVyZS4nLCAnJyksCiAgICAgICAgUygn2KPZiCDYr9mI2LMgJyArIENPUFkgKyAnIMKr2KfZhtiz2K4g2KfZhNmE2YrZhtmDwrsg2KrYrdiqINmI2KfYqNi52KrZhyDZhNmG2YHYs9mDLicsICdPciB0YXAgJyArIENPUFkgKyAnIOKAnENvcHkgbGlua+KAnSBiZWxvdyBhbmQgc2VuZCBpdCB0byB5b3Vyc2VsZi4nLCAnJykKICAgICAgXTsKICAgIH0KICB9CgogIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3aGVyZUFyJykudGV4dENvbnRlbnQgPSBuYW1lWzBdOwogIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd3aGVyZUVuJykudGV4dENvbnRlbnQgPSBuYW1lWzFdOwogIGZ1bmN0aW9uIGljb25Gb3Iocyl7CiAgICBpZiAocy5pY29uID09PSAnbm9uZScpIHJldHVybiBudWxsOwogICAgaWYgKHMuaWNvbikgcmV0dXJuIHsgZjogcy5pY29uLCBsOiBzLmljb25MYWJlbCwgaGk6IHMuaGkgfTsKICAgIHZhciB0ID0gcy5hcjsKICAgIGlmICgv2KXYttin2YHYqSDYpdmE2Ykg2KfZhNi02KfYtNipINin2YTYsdim2YrYs9mK2KkvLnRlc3QodCkpIHJldHVybiB7IGY6ICdob21lYWRkLnBuZycsIGw6ICfCq9il2LbYp9mB2Kkg2KXZhNmJINin2YTYtNin2LTYqSDYp9mE2LHYptmK2LPZitipwrsnLCBoaTogdHJ1ZSB9OwogICAgaWYgKC/YtNix2YrYtyDYp9mE2LnZhtmI2KfZhi8udGVzdCh0KSkgcmV0dXJuIHsgZjogJ2luc3RhbGwucG5nJywgbDogJ9ij2YrZgtmI2YbYqSDYp9mE2KrYq9io2YrYqiDZgdmKINi02LHZiti3INin2YTYudmG2YjYp9mGJywgaGk6IHRydWUgfTsKICAgIGlmICgv2KfZhNmF2LTYp9ix2YPYqS8udGVzdCh0KSkgcmV0dXJuIHsgZjogJ3NoYXJlLnBuZycsIGw6ICfYstixINin2YTZhdi02KfYsdmD2KknIH07CiAgICBpZiAoL+KLri8udGVzdCh0KSkgcmV0dXJuIHsgZjogJ2RvdHMucG5nJywgbDogJ9mC2KfYptmF2Kkg4ouuJyB9OwogICAgcmV0dXJuIG51bGw7CiAgfQogIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGVwcycpLmlubmVySFRNTCA9IHN0ZXBzLm1hcChmdW5jdGlvbihzLCBpKXsKICAgIHZhciBpYyA9IGljb25Gb3Iocyk7CiAgICB2YXIgc2hvdCA9IGljID8gJzxzcGFuIGNsYXNzPSJzaG90JyArIChpYy5oaSA/ICcgaGknIDogJycpICsgJyI+PGltZyBzcmM9Ii9pbWcvaW5zdGFsbC8nICsgaWMuZiArICc/dj0yIiBhbHQ9IiI+PGI+JyArIGljLmwgKyAnPC9iPjwvc3Bhbj4nIDogJyc7CiAgICByZXR1cm4gJzxkaXYgY2xhc3M9InN0ZXAiPjxzcGFuIGNsYXNzPSJuIj4nICsgKGkgKyAxKSArICc8L3NwYW4+PHNwYW4gY2xhc3M9InR4Ij4nICsgcy5hciArIHNob3QgKyAnPHNwYW4gY2xhc3M9ImVuIj4nICsgcy5lbiArICc8L3NwYW4+PC9zcGFuPjwvZGl2Pic7CiAgfSkuam9pbignJyk7CgogIGlmICghaU9TKSB7CiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGVnZW5kU2hhcmUnKS5wYXJlbnRFbGVtZW50LmhpZGRlbiA9IHRydWU7CiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGVnZW5kTWVudScpLnNyYyA9ICcvaW1nL2luc3RhbGwvY2hyb21lLW1lbnUucG5nJzsKICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZWdlbmRIb21lJykuc3JjID0gJy9pbWcvaW5zdGFsbC9jaHJvbWUtYW5kcm9pZC1pbnN0YWxsLnBuZyc7CiAgICBpZiAoIWFuZHJvaWQpIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZWdlbmRIb21lJykucGFyZW50RWxlbWVudC5oaWRkZW4gPSB0cnVlOwogIH0KICBpZiAoaU9TIHx8IGFuZHJvaWQpIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoJy5pY29TdHJpcCBpbWdbc3JjPSIvaW1nL2luc3RhbGwvY2hyb21lLWRlc2t0b3AtaW5zdGFsbC5wbmciXScpLnBhcmVudEVsZW1lbnQuaGlkZGVuID0gdHJ1ZTsKICB2YXIgbm9UYXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbm9UYXAnKTsKICBpZiAoaU9TKSB7IG5vVGFwLnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snOyB2YXIgYWx0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FsdFNoYXJlJyk7IGlmIChhbHQpIGFsdC5zdHlsZS5kaXNwbGF5ID0gJ2Jsb2NrJzsgfQogIGlmIChpbkFwcCkgeyB2YXIgc24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2FmYXJpTm90ZScpOyBpZiAoc24pIHNuLnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snOyB9CiAgaWYgKGlPUykgbm9UYXAuc3R5bGUuZGlzcGxheSA9ICdub25lJzsKCiAgdmFyIHRhcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0YXBCdG4nKSwgaGludCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0YXBIaW50JyksIG9rID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RhcE9rJyk7CiAgZnVuY3Rpb24gaW5zdGFsbGVkKCkgewogICAgdGFwLnRleHRDb250ZW50ID0gJ9in2YTYqti32KjZitmCINmF2KrYq9io2Kog4pyTIMK3IEFwcCBpbnN0YWxsZWQnOwogICAgaGludC50ZXh0Q29udGVudCA9ICfYp9mB2KrYrSDZhNmI2K3YqSDYp9mE2KrYrdmD2YUg2YXZhiDYo9mK2YLZiNmG2KrZh9inINi52YTZiSDYrNmH2KfYstmDLiDCtyBPcGVuIHRoZSBkYXNoYm9hcmQgZnJvbSBpdHMgYXBwIGljb24uJzsKICAgIG9rLnN0eWxlLmRpc3BsYXkgPSAnbm9uZSc7CiAgfQogIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdhcHBpbnN0YWxsZWQnLCBpbnN0YWxsZWQpOwogIGlmICh3aW5kb3cuX19hZG1pbkluc3RhbGxlZCB8fCBtYXRjaE1lZGlhKCcoZGlzcGxheS1tb2RlOiBzdGFuZGFsb25lKScpLm1hdGNoZXMgfHwgbmF2aWdhdG9yLnN0YW5kYWxvbmUpIGluc3RhbGxlZCgpOwogIGVsc2UgaWYgKHR5cGVvZiBuYXZpZ2F0b3IuZ2V0SW5zdGFsbGVkUmVsYXRlZEFwcHMgPT09ICdmdW5jdGlvbicpIG5hdmlnYXRvci5nZXRJbnN0YWxsZWRSZWxhdGVkQXBwcygpLnRoZW4oZnVuY3Rpb24oYXBwcyl7IGlmIChhcHBzLnNvbWUoZnVuY3Rpb24oYXBwKXsgcmV0dXJuIGFwcC5wbGF0Zm9ybSA9PT0gJ3dlYmFwcCcgJiYgKGFwcC5pZCA9PT0gbG9jYXRpb24ub3JpZ2luICsgJy8nIHx8IGFwcC5pZCA9PT0gJy8nIHx8IGFwcC51cmwgPT09IGxvY2F0aW9uLm9yaWdpbiArICcvYWRtaW4tbWFuaWZlc3Qud2VibWFuaWZlc3QnKTsgfSkpIGluc3RhbGxlZCgpOyB9KS5jYXRjaChmdW5jdGlvbigpe30pOwogIHRhcC5vbmNsaWNrID0gYXN5bmMgZnVuY3Rpb24oKXsKICAgIHZhciBldiA9IHdpbmRvdy5fX2JpcDsKICAgIGlmIChldikgewogICAgICB3aW5kb3cuX19iaXAgPSBudWxsOwogICAgICB0cnkgeyBhd2FpdCBldi5wcm9tcHQoKTsgcmV0dXJuOyB9IGNhdGNoIChfKSB7fQogICAgfQogICAgaWYgKHRhcC50ZXh0Q29udGVudC5pbmNsdWRlcygn4pyTJykpIHsgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2d1aWRlU2Nyb2xsJykuc2Nyb2xsVG8oe3RvcDowfSk7IHJldHVybjsgfQogICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0ZXBzJykuc2Nyb2xsSW50b1ZpZXcoe2Jsb2NrOidzdGFydCd9KTsKICB9OwogIChmdW5jdGlvbigpewogICAgdmFyIGhiID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLmhvbWVCdG4nKSwgc2Nyb2xsZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ3VpZGVTY3JvbGwnKSwgdDsKICAgIHNjcm9sbGVyLmFkZEV2ZW50TGlzdGVuZXIoJ3Njcm9sbCcsIGZ1bmN0aW9uKCl7CiAgICAgIGlmIChkb2N1bWVudC5hY3RpdmVFbGVtZW50ID09PSBoYikgcmV0dXJuOwogICAgICBoYi5jbGFzc0xpc3QuYWRkKCdhd2F5Jyk7CiAgICAgIGNsZWFyVGltZW91dCh0KTsKICAgICAgdCA9IHNldFRpbWVvdXQoZnVuY3Rpb24oKXsgaGIuY2xhc3NMaXN0LnJlbW92ZSgnYXdheScpOyB9LCA1NTApOwogICAgfSwge3Bhc3NpdmU6dHJ1ZX0pOwogIH0pKCk7CiAgdmFyIGNvcHlCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29weUJ0bicpOwogIGNvcHlCdG4ub25jbGljayA9IGZ1bmN0aW9uKCl7CiAgICB2YXIgbGluayA9IGxvY2F0aW9uLm9yaWdpbiArICcvJzsKICAgIHZhciBkb25lID0gZnVuY3Rpb24oKXsgY29weUJ0bi50ZXh0Q29udGVudCA9ICfYp9iq2YbYs9iuIOKckyDCtyBDb3BpZWQnOyBzZXRUaW1lb3V0KGZ1bmN0aW9uKCl7IGNvcHlCdG4udGV4dENvbnRlbnQgPSAn2KfZhtiz2K4g2KfZhNmE2YrZhtmDIMK3IENvcHkgbGluayc7IH0sIDIwMDApOyB9OwogICAgaWYgKG5hdmlnYXRvci5jbGlwYm9hcmQgJiYgbmF2aWdhdG9yLmNsaXBib2FyZC53cml0ZVRleHQpIG5hdmlnYXRvci5jbGlwYm9hcmQud3JpdGVUZXh0KGxpbmspLnRoZW4oZG9uZSwgZnVuY3Rpb24oKXsgd2luZG93LnByb21wdCgn2KfZhtiz2K4g2KfZhNmE2YrZhtmDIMK3IENvcHkgdGhlIGxpbmsnLCBsaW5rKTsgfSk7CiAgICBlbHNlIHdpbmRvdy5wcm9tcHQoJ9in2YbYs9iuINin2YTZhNmK2YbZgyDCtyBDb3B5IHRoZSBsaW5rJywgbGluayk7CiAgfTsKfSkoKTsKPC9zY3JpcHQ+CjwvYm9keT4KPC9odG1sPgo=" },
  "/admin-manifest.webmanifest": { "t": "application/manifest+json", "b": "ewogICJuYW1lIjogItmE2YjYrdipINiq2K3Zg9mFINmE2YXYudipINmF2K/ZitmG2KrZiiIsCiAgInNob3J0X25hbWUiOiAi2YTZiNit2Kkg2YTZhdi52KkiLAogICJzdGFydF91cmwiOiAiLyIsCiAgInNjb3BlIjogIi8iLAogICJkaXNwbGF5IjogInN0YW5kYWxvbmUiLAogICJkaXIiOiAicnRsIiwKICAibGFuZyI6ICJhciIsCiAgImJhY2tncm91bmRfY29sb3IiOiAiIzE2MTAzMCIsCiAgInRoZW1lX2NvbG9yIjogIiMxN2E5ZTYiLAogICJpY29ucyI6IFsKICAgIHsKICAgICAgInNyYyI6ICIvaW1nL2FkbWluLWljb24tMTkyLnBuZyIsCiAgICAgICJzaXplcyI6ICIxOTJ4MTkyIiwKICAgICAgInR5cGUiOiAiaW1hZ2UvcG5nIiwKICAgICAgInB1cnBvc2UiOiAiYW55IgogICAgfSwKICAgIHsKICAgICAgInNyYyI6ICIvaW1nL2FkbWluLWljb24tNTEyLnBuZyIsCiAgICAgICJzaXplcyI6ICI1MTJ4NTEyIiwKICAgICAgInR5cGUiOiAiaW1hZ2UvcG5nIiwKICAgICAgInB1cnBvc2UiOiAiYW55IG1hc2thYmxlIgogICAgfQogIF0sCiAgImlkIjogIi8iLAogICJkZXNjcmlwdGlvbiI6ICLYpdiv2KfYsdipINit2KzZiNiy2KfYqiDZiNi52YXZhNin2KEg2YTZhdi52Kkg2YXYr9mK2YbYqtmKLiIsCiAgInByZWZlcl9yZWxhdGVkX2FwcGxpY2F0aW9ucyI6IGZhbHNlLAogICJyZWxhdGVkX2FwcGxpY2F0aW9ucyI6IFsKICAgIHsKICAgICAgInBsYXRmb3JtIjogIndlYmFwcCIsCiAgICAgICJ1cmwiOiAiaHR0cHM6Ly9sYW1hYS1hZG1pbi5wYWdlcy5kZXYvYWRtaW4tbWFuaWZlc3Qud2VibWFuaWZlc3QiLAogICAgICAiaWQiOiAiLyIKICAgIH0KICBdCn0K" },
  "/admin-offline.html": { "t": "text/html; charset=utf-8", "b": "PCFkb2N0eXBlIGh0bWw+PGh0bWwgbGFuZz0iYXIiIGRpcj0icnRsIj48bWV0YSBjaGFyc2V0PSJ1dGYtOCI+PG1ldGEgbmFtZT0idmlld3BvcnQiIGNvbnRlbnQ9IndpZHRoPWRldmljZS13aWR0aCxpbml0aWFsLXNjYWxlPTEiPjxtZXRhIG5hbWU9InRoZW1lLWNvbG9yIiBjb250ZW50PSIjMjQxNTUyIj48dGl0bGU+2YTZiNit2Kkg2KrYrdmD2YUg2YTZhdi52Kkg2YXYr9mK2YbYqtmKPC90aXRsZT48c3R5bGU+Ym9keXtkaXNwbGF5OmdyaWQ7cGxhY2UtaXRlbXM6Y2VudGVyO21pbi1oZWlnaHQ6OTR2aDtiYWNrZ3JvdW5kOiMxNjEwMzA7Y29sb3I6I2ZmZjtmb250OjE4cHggc3lzdGVtLXVpO21hcmdpbjowfW1haW57cGFkZGluZzoyNHB4O21heC13aWR0aDozNGVtfWF7ZGlzcGxheTppbmxpbmUtYmxvY2s7Y29sb3I6I2U5ZDVmZjtwYWRkaW5nOjhweCAwfTwvc3R5bGU+PG1haW4+PGgxPtmF2YHZiti0INin2KrYtdin2YQg2KjYp9mE2KXZhtiq2LHZhtiqPC9oMT48cD7ZhNmI2K3YqSDYqtit2YPZhSDZhNmF2LnYqSDZhdiv2YrZhtiq2Yog2YXYrdiq2KfYrNipINil2YbYqtix2YbYqiDYudmE2LTYp9mGINiq2LnYsdi2INin2YTYqNmK2KfZhtin2KouINin2KrYtdmEINio2KfZhNil2YbYqtix2YbYqiDZiNis2LHYqCDYqtin2YbZii48L3A+PGEgaHJlZj0iLyI+2KzYsdmR2Kgg2KrYp9mG2Yo8L2E+PC9tYWluPjwvaHRtbD4K" },
  "/admin.html": { "t": "text/html; charset=utf-8", "b": "PCFkb2N0eXBlIGh0bWw+PGh0bWwgbGFuZz0iYXIiIGRpcj0icnRsIj48aGVhZD48bWV0YSBjaGFyc2V0PSJ1dGYtOCI+PG1ldGEgbmFtZT0idmlld3BvcnQiIGNvbnRlbnQ9IndpZHRoPWRldmljZS13aWR0aCxpbml0aWFsLXNjYWxlPTEsdmlld3BvcnQtZml0PWNvdmVyIj48bWV0YSBuYW1lPSJyb2JvdHMiIGNvbnRlbnQ9Im5vaW5kZXgiPjxtZXRhIG5hbWU9InRoZW1lLWNvbG9yIiBjb250ZW50PSIjMTdhOWU2Ij48bGluayByZWw9Im1hbmlmZXN0IiBocmVmPSIvYWRtaW4tbWFuaWZlc3Qud2VibWFuaWZlc3QiPjxzY3JpcHQ+d2luZG93Ll9fYmlwPW51bGw7d2luZG93LmFkZEV2ZW50TGlzdGVuZXIoImJlZm9yZWluc3RhbGxwcm9tcHQiLGZ1bmN0aW9uKGUpe2UucHJldmVudERlZmF1bHQoKTt3aW5kb3cuX19iaXA9ZTt9KTt3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigiYXBwaW5zdGFsbGVkIixmdW5jdGlvbigpe3dpbmRvdy5fX2FkbWluSW5zdGFsbGVkPXRydWU7d2luZG93Ll9fYmlwPW51bGw7fSk7PC9zY3JpcHQ+PGxpbmsgcmVsPSJpY29uIiB0eXBlPSJpbWFnZS9wbmciIHNpemVzPSI0OHg0OCIgaHJlZj0iL2ltZy9hZG1pbi1mYXZpY29uLTQ4LnBuZyI+PGxpbmsgcmVsPSJpY29uIiB0eXBlPSJpbWFnZS9wbmciIHNpemVzPSIzMngzMiIgaHJlZj0iL2ltZy9hZG1pbi1mYXZpY29uLTMyLnBuZyI+PGxpbmsgcmVsPSJpY29uIiB0eXBlPSJpbWFnZS9wbmciIHNpemVzPSIxNngxNiIgaHJlZj0iL2ltZy9hZG1pbi1mYXZpY29uLTE2LnBuZyI+PGxpbmsgcmVsPSJhcHBsZS10b3VjaC1pY29uIiBzaXplcz0iMTgweDE4MCIgaHJlZj0iL2ltZy9hZG1pbi1hcHBsZS10b3VjaC0xODAucG5nIj4KPHRpdGxlPtmE2YjYrdipINiq2K3Zg9mFINmE2YXYudipINmF2K/ZitmG2KrZijwvdGl0bGU+PGxpbmsgcmVsPSJzdHlsZXNoZWV0IiBocmVmPSIvdmVuZG9yL2ZvbnRzL2NhaXJvLmNzcyI+PGxpbmsgcmVsPSJzdHlsZXNoZWV0IiBocmVmPSIvdmVuZG9yL2xlYWZsZXQvbGVhZmxldC5jc3MiPjxsaW5rIHJlbD0ic3R5bGVzaGVldCIgaHJlZj0iL3N0eWxlLmNzcz92PTVkZGQ3M2RiZDciPjwvaGVhZD48Ym9keSBjbGFzcz0iYWRtaW5TaGVsbCI+CjxoZWFkZXIgY2xhc3M9InRvcCBhZG1pbkhlYWRlciI+CiAgPGRpdiBjbGFzcz0iYWRtaW5CcmFuZCI+PGEgaWQ9ImJyYW5kIiBjbGFzcz0iYnJhbmRsaW5rIiBocmVmPSIvIiB0aXRsZT0i2YTZiNit2Kkg2KrYrdmD2YUg2YTZhdi52Kkg2YXYr9mK2YbYqtmKIj48c3BhbiBjbGFzcz0iaWMiIGFyaWEtaGlkZGVuPSJ0cnVlIj48c3ZnIHdpZHRoPSIxZW0iIGhlaWdodD0iMWVtIiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCI+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMyIvPjxwYXRoIGQ9Ik0xOS40IDE1YTEuNiAxLjYgMCAwIDAgLjMgMS44bC4xLjFhMiAyIDAgMSAxLTIuOCAyLjhsLS4xLS4xYTEuNiAxLjYgMCAwIDAtMS44LS4zIDEuNiAxLjYgMCAwIDAtMSAxLjVWMjFhMiAyIDAgMSAxLTQgMHYtLjFhMS42IDEuNiAwIDAgMC0xLTEuNSAxLjYgMS42IDAgMCAwLTEuOC4zbC0uMS4xYTIgMiAwIDEgMS0yLjgtMi44bC4xLS4xYTEuNiAxLjYgMCAwIDAgLjMtMS44IDEuNiAxLjYgMCAwIDAtMS41LTFIM2EyIDIgMCAxIDEgMC00aC4xYTEuNiAxLjYgMCAwIDAgMS41LTEgMS42IDEuNiAwIDAgMC0uMy0xLjhsLS4xLS4xYTIgMiAwIDEgMSAyLjgtMi44bC4xLjFhMS42IDEuNiAwIDAgMCAxLjguM0g5YTEuNiAxLjYgMCAwIDAgMS0xLjVWM2EyIDIgMCAxIDEgNCAwdi4xYTEuNiAxLjYgMCAwIDAgMSAxLjUgMS42IDEuNiAwIDAgMCAxLjgtLjNsLjEtLjFhMiAyIDAgMSAxIDIuOCAyLjhsLS4xLjFhMS42IDEuNiAwIDAgMC0uMyAxLjhWOWExLjYgMS42IDAgMCAwIDEuNSAxSDIxYTIgMiAwIDEgMSAwIDRoLS4xYTEuNiAxLjYgMCAwIDAtMS41IDF6Ii8+PC9zdmc+PC9zcGFuPjxzcGFuIGNsYXNzPSJhZG1pblRpdGxlIj7ZhNmI2K3YqSDYqtit2YPZhSDZhNmF2LnYqSDZhdiv2YrZhtiq2Yo8L3NwYW4+PC9hPjxzcGFuIGlkPSJsaXZlIiB0aXRsZT0i2KjZitiq2K3Yr9irINmE2YjYrdiv2YciPjwvc3Bhbj48L2Rpdj4KICA8ZGl2IGNsYXNzPSJhZG1pbkhlYWRlckNvbnRyb2xzIj48c3BhbiBpZD0iYWRtaW5BY3RvciIgY2xhc3M9ImFkbWluQWN0b3IiPjwvc3Bhbj48ZGl2IGNsYXNzPSJhZG1pbkhlYWRlckJ1dHRvbnMiPjxhIGlkPSJhZG1pbkluc3RhbGwiIGNsYXNzPSJhZG1pbkluc3RhbGwgYWRtaW5QaWxsIiBocmVmPSIvaW5zdGFsbCI+2KvYqNmR2Kog2KfZhNiq2LfYqNmK2YI8L2E+PHNwYW4gaWQ9IndobyI+PC9zcGFuPjwvZGl2PjwvZGl2Pgo8L2hlYWRlcj48ZGl2IGlkPSJyb290Ij48L2Rpdj48ZGl2IGlkPSJtb2RhbCI+PC9kaXY+CjxzY3JpcHQgZGVmZXIgc3JjPSIvYWRtaW4tcHdhLmpzP3Y9ZWJmMjJiYTM2YiI+PC9zY3JpcHQ+PHNjcmlwdCBkZWZlciBzcmM9Ii92ZW5kb3IvbGVhZmxldC9sZWFmbGV0LmpzIj48L3NjcmlwdD48c2NyaXB0IGRlZmVyIHNyYz0iL3ZlbmRvci9xcmNvZGUuanMiPjwvc2NyaXB0PjxzY3JpcHQgZGVmZXIgc3JjPSIvYWRtaW4uanM/dj1lODllNzAzODE4Ij48L3NjcmlwdD48L2JvZHk+PC9odG1sPgo=" },
  "/index.html": { "t": "text/html; charset=utf-8", "b": "PCFkb2N0eXBlIGh0bWw+PGh0bWwgbGFuZz0iYXIiIGRpcj0icnRsIj48aGVhZD48bWV0YSBjaGFyc2V0PSJ1dGYtOCI+PG1ldGEgbmFtZT0idmlld3BvcnQiIGNvbnRlbnQ9IndpZHRoPWRldmljZS13aWR0aCxpbml0aWFsLXNjYWxlPTEsdmlld3BvcnQtZml0PWNvdmVyIj4KPHRpdGxlPtmE2YXYudipINmF2K/ZitmG2KrZiiB8INi62LPZitmEINi52LHYqNmK2KfYqiDZhNit2K8g2KjYp9ioINio2YrYqtmDPC90aXRsZT48bWV0YSBuYW1lPSJ0aGVtZS1jb2xvciIgY29udGVudD0iIzA3MjAyZSI+CjxsaW5rIHJlbD0ic3R5bGVzaGVldCIgaHJlZj0iL3ZlbmRvci9mb250cy9jYWlyby5jc3MiPgo8bGluayByZWw9InN0eWxlc2hlZXQiIGhyZWY9Ii92ZW5kb3IvbGVhZmxldC9sZWFmbGV0LmNzcyI+PGxpbmsgcmVsPSJzdHlsZXNoZWV0IiBocmVmPSIvc3R5bGUuY3NzP3Y9NWRkZDczZGJkNyI+CjxsaW5rIHJlbD0ibWFuaWZlc3QiIGhyZWY9Ii9tYW5pZmVzdC53ZWJtYW5pZmVzdCI+PHNjcmlwdD53aW5kb3cuX19iaXA9bnVsbDthZGRFdmVudExpc3RlbmVyKCJiZWZvcmVpbnN0YWxscHJvbXB0IixmdW5jdGlvbihlKXtlLnByZXZlbnREZWZhdWx0KCk7d2luZG93Ll9fYmlwPWU7fSk7YWRkRXZlbnRMaXN0ZW5lcigiYXBwaW5zdGFsbGVkIixmdW5jdGlvbigpe3dpbmRvdy5fX2FwcGluc3RhbGxlZD10cnVlO30pOzwvc2NyaXB0PjxsaW5rIHJlbD0iaWNvbiIgaHJlZj0iL2Zhdmljb24uaWNvIiBzaXplcz0iYW55Ij48bGluayByZWw9Imljb24iIHR5cGU9ImltYWdlL3BuZyIgc2l6ZXM9IjE2eDE2IiBocmVmPSIvaW1nL2Zhdmljb24tMTYucG5nIj48bGluayByZWw9Imljb24iIHR5cGU9ImltYWdlL3BuZyIgc2l6ZXM9IjMyeDMyIiBocmVmPSIvaW1nL2Zhdmljb24tMzIucG5nIj48bGluayByZWw9Imljb24iIHR5cGU9ImltYWdlL3BuZyIgc2l6ZXM9IjQ4eDQ4IiBocmVmPSIvaW1nL2Zhdmljb24tNDgucG5nIj48bGluayByZWw9ImFwcGxlLXRvdWNoLWljb24iIHNpemVzPSIxODB4MTgwIiBocmVmPSIvaW1nL2FwcGxlLXRvdWNoLWljb24ucG5nIj4KPG1ldGEgbmFtZT0iYXBwbGUtbW9iaWxlLXdlYi1hcHAtY2FwYWJsZSIgY29udGVudD0ieWVzIj48bWV0YSBuYW1lPSJhcHBsZS1tb2JpbGUtd2ViLWFwcC10aXRsZSIgY29udGVudD0i2YTZhdi52Kkg2YXYr9mK2YbYqtmKIj48bWV0YSBuYW1lPSJkZXNjcmlwdGlvbiIgY29udGVudD0i2LrYs9mK2YQg2LnYsdio2YrYp9iqINmE2K3YryDYqNin2Kgg2KfZhNio2YrYqiDYrNmI2Ycg2YXYr9mK2YbYqtmKLiDYp9iu2KrYp9ixINmF2YrYudin2K/YjCDYrdiv2K8g2YXZg9in2YbZg9iMINmI2KfYrdmG2Kcg2YbZiNi12YTZgy4iPjwvaGVhZD48Ym9keT4KCgo8dmlkZW8gY2xhc3M9ImJndmlkIiBpZD0iYmd2IiBtdXRlZCBsb29wIHBsYXlzaW5saW5lIHByZWxvYWQ9Im5vbmUiIHBvc3Rlcj0iL2ltZy9iZy1wb3N0ZXIud2VicCIgYXJpYS1oaWRkZW49InRydWUiIHRhYmluZGV4PSItMSI+PC92aWRlbz4KPGRpdiBjbGFzcz0idG9wIj48YSBocmVmPSIjIiBpZD0iYnJhbmRMaW5rIiBjbGFzcz0iYnJhbmRsaW5rIiBhcmlhLWxhYmVsPSLYp9mE2LHYptmK2LPZitipIj48aDEgaWQ9ImJyYW5kIj7ZhNmF2LnYqSDZhdiv2YrZhtiq2Yo8L2gxPjwvYT48ZGl2IGNsYXNzPSJ0b3BidG5zIj48YSBocmVmPSIjdHJhY2siIGlkPSJ0cmFja0xpbmsiPtiq2KfYqNi5INit2KzYstmDPC9hPjxidXR0b24gdHlwZT0iYnV0dG9uIiBpZD0icmV2c0J0biI+2KLYsdin2KEg2KfZhNi52YXZhNin2KE8L2J1dHRvbj48YnV0dG9uIHR5cGU9ImJ1dHRvbiIgaWQ9Imluc3RCdG5Ub3AiIGNsYXNzPSJpbnN0VG9wIiB0aXRsZT0i2KvYqNmR2Kog2KfZhNiq2LfYqNmK2YIiPtir2KjZkdiqINin2YTYqti32KjZitmCPC9idXR0b24+PHNwYW4gaWQ9InZpc2l0UGlsbCIgY2xhc3M9InZpc2l0UGlsbCBoaWRlIiB0aXRsZT0i2LLZiNin2LEg2KfZhNmG2YfYp9ix2K/YqSI+PHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgYXJpYS1oaWRkZW49InRydWUiPjxwYXRoIGQ9Ik0yIDEyczMuNS03IDEwLTcgMTAgNyAxMCA3LTMuNSA3LTEwIDdTMiAxMiAyIDEyeiIvPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjMiLz48L3N2Zz48YiBpZD0idmlzaXROIj7ZoDwvYj48L3NwYW4+PC9kaXY+PC9kaXY+CjxkaXYgaWQ9Imluc3RQYW5lbCIgY2xhc3M9Imluc3RQYW5lbCBoaWRlIiByb2xlPSJkaWFsb2ciIGFyaWEtbGFiZWw9Itiq2KvYqNmK2Kog2KfZhNiq2LfYqNmK2YIiPgogIDxiIGlkPSJpbnN0UGFuZWxUaXRsZSI+2KrYq9io2YrYqiDCq9mE2YXYudipINmF2K/ZitmG2KrZisK7INmD2KrYt9io2YrZgjwvYj4KICA8ZGl2IGlkPSJpbnN0UGFuZWxTdGVwcyI+PC9kaXY+CiAgPGEgY2xhc3M9Imluc3RQYW5lbExpbmsiIGhyZWY9Ii9pbnN0YWxsIj7YtdmB2K3YqSDYp9mE2KrYq9io2YrYqiDYqNin2YTYqtmB2LXZitmEIMK3IEZ1bGwgaW5zdGFsbCBndWlkZTwvYT4KPC9kaXY+CjxkaXYgY2xhc3M9Imhlcm8iPti62LPZitmEINi52LHYqNmK2KfYqiDYp9it2KrYsdin2YHZiiDZhNit2K8g2KjYp9ioINin2YTYqNmK2Kogwrcg2YXYr9mK2YbYqtmKPC9kaXY+CjxkaXYgY2xhc3M9IndyYXAiIGlkPSJhcHAiPjxkaXYgY2xhc3M9ImNhcmQiPtio2YbYrdmF2ZHZhOKApjwvZGl2PjwvZGl2Pgo8ZGl2IGNsYXNzPSJiYXIgaGlkZSIgaWQ9ImJhciI+PGRpdiBjbGFzcz0iaW4iPjxkaXYgY2xhc3M9InN1bSI+PHNwYW4gaWQ9InN1bVR4dCI+PC9zcGFuPjxzcGFuIGlkPSJzdW1QcmljZSI+PC9zcGFuPjwvZGl2PjxkaXYgY2xhc3M9InJvdyI+PGJ1dHRvbiBjbGFzcz0iYnRuIHNlYyBoaWRlIiBpZD0iYmFjayIgc3R5bGU9ImZsZXg6LjQiPtix2KzZiNi5PC9idXR0b24+PGJ1dHRvbiBjbGFzcz0iYnRuIiBpZD0ibmV4dCI+2KfZhNiq2KfZhNmKPC9idXR0b24+PC9kaXY+PC9kaXY+PC9kaXY+CjxzY3JpcHQgZGVmZXIgc3JjPSIvdmVuZG9yL2xlYWZsZXQvbGVhZmxldC5qcyI+PC9zY3JpcHQ+PHNjcmlwdCBkZWZlciBzcmM9Ii9hcHAuanM/dj1iODI1YWRhYjUxIj48L3NjcmlwdD48c2NyaXB0PmlmKCdzZXJ2aWNlV29ya2VyJyBpbiBuYXZpZ2F0b3Ipe2FkZEV2ZW50TGlzdGVuZXIoJ2xvYWQnLCgpPT57bmF2aWdhdG9yLnNlcnZpY2VXb3JrZXIucmVnaXN0ZXIoJy9zdy5qcycse3VwZGF0ZVZpYUNhY2hlOidub25lJ30pLnRoZW4ocj0+e3RyeXtyLnVwZGF0ZSgpfWNhdGNoKGUpe319KS5jYXRjaCgoKT0+e30pfSk7bGV0IGhhZENvbnRyb2xsZXI9ISFuYXZpZ2F0b3Iuc2VydmljZVdvcmtlci5jb250cm9sbGVyO25hdmlnYXRvci5zZXJ2aWNlV29ya2VyLmFkZEV2ZW50TGlzdGVuZXIoJ2NvbnRyb2xsZXJjaGFuZ2UnLCgpPT57aWYoaGFkQ29udHJvbGxlcil7aWYoIXNlc3Npb25TdG9yYWdlLmdldEl0ZW0oJ3N3X3JlbG9hZGVkJykpe3Nlc3Npb25TdG9yYWdlLnNldEl0ZW0oJ3N3X3JlbG9hZGVkJywnMScpO2xvY2F0aW9uLnJlbG9hZCgpO319aGFkQ29udHJvbGxlcj10cnVlO30pO308L3NjcmlwdD48ZGl2IGNsYXNzPSJjcmVkaXQiPtmB2YrYr9mK2Ygg2KfZhNiu2YTZgdmK2Kkg2YXZhiA8YSBocmVmPSJodHRwczovL21peGtpdC5jby9mcmVlLXN0b2NrLXZpZGVvL2Nhci13YXNoLyIgcmVsPSJub2ZvbGxvdyBub29wZW5lciI+TWl4a2l0PC9hPiAo2YXYrNin2YbZiikgwrcg2LXZiNix2Kkg2KfZhNmF2YjYqNin2YrZhDogPGEgaHJlZj0iaHR0cHM6Ly9jb21tb25zLndpa2ltZWRpYS5vcmcvd2lraS9GaWxlOk1vYmlsZV9XYXNoX3BhcnRuZXJfd2FzaGluZ19hX2Nhci5qcGciIHJlbD0ibm9mb2xsb3ciPkp1YW5hY29zdGE4NDwvYT4gwrcgQ0MgQlktU0EgNC4wPC9kaXY+CjwvYm9keT48L2h0bWw+Cg==" },
  "/install.html": { "t": "text/html; charset=utf-8", "b": "PCFkb2N0eXBlIGh0bWw+CjxodG1sIGxhbmc9ImFyIiBkaXI9InJ0bCI+CjxoZWFkPgo8bWV0YSBjaGFyc2V0PSJ1dGYtOCI+CjxtZXRhIG5hbWU9InZpZXdwb3J0IiBjb250ZW50PSJ3aWR0aD1kZXZpY2Utd2lkdGgsaW5pdGlhbC1zY2FsZT0xLHZpZXdwb3J0LWZpdD1jb3ZlciI+Cjx0aXRsZT7Yq9io2ZHYqiDYp9mE2KrYt9io2YrZgiB8IEluc3RhbGwgdGhlIGFwcCDigJQg2YTZhdi52Kkg2YXYr9mK2YbYqtmKPC90aXRsZT4KPG1ldGEgbmFtZT0idGhlbWUtY29sb3IiIGNvbnRlbnQ9IiMwNzIwMmUiPgo8bGluayByZWw9Imljb24iIGhyZWY9Ii9pbWcvZmF2aWNvbi5pY28iIHNpemVzPSJhbnkiPjxzY3JpcHQ+d2luZG93Ll9fYmlwPW51bGw7YWRkRXZlbnRMaXN0ZW5lcigiYmVmb3JlaW5zdGFsbHByb21wdCIsZnVuY3Rpb24oZSl7ZS5wcmV2ZW50RGVmYXVsdCgpO3dpbmRvdy5fX2JpcD1lO30pO2FkZEV2ZW50TGlzdGVuZXIoImFwcGluc3RhbGxlZCIsZnVuY3Rpb24oKXt3aW5kb3cuX19hcHBpbnN0YWxsZWQ9dHJ1ZTt9KTs8L3NjcmlwdD4KPGxpbmsgcmVsPSJzdHlsZXNoZWV0IiBocmVmPSIvdmVuZG9yL2ZvbnRzL2NhaXJvLmNzcyI+CjxzdHlsZT4KOnJvb3R7LS1iZzojMDcyMDJlOy0tZGVlcDojMGIyYzNkOy0tYWNjZW50OiMwZDdkYjQ7LS1hY2NlbnQyOiMxN2E5ZTY7LS1pbms6IzEyMjYyZjstLW11dGVkOiM1ZjczNzM7LS1saW5lOiNlM2VjZWZ9Cip7Ym94LXNpemluZzpib3JkZXItYm94fQpodG1sLGJvZHl7bWFyZ2luOjA7bWF4LXdpZHRoOjEwMCU7b3ZlcmZsb3cteDpoaWRkZW59CmJvZHl7YmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTgwZGVnLCMwNzIwMmUgMCwjMGIyYzNkIDIwMHB4LCNmMmY3ZjggMjAwcHgpO3BhZGRpbmctYm90dG9tOmNhbGMoMTMycHggKyBlbnYoc2FmZS1hcmVhLWluc2V0LWJvdHRvbSkpO2ZvbnQtZmFtaWx5OidDYWlybycsJ0lCTSBQbGV4IFNhbnMgQXJhYmljJyxzeXN0ZW0tdWksLWFwcGxlLXN5c3RlbSwiU2Vnb2UgVUkiLFRhaG9tYSxBcmlhbCxzYW5zLXNlcmlmO2NvbG9yOnZhcigtLWluayk7bGluZS1oZWlnaHQ6MS44Oy13ZWJraXQtdGV4dC1zaXplLWFkanVzdDoxMDAlfQpoZWFkZXJ7cGFkZGluZzpjYWxjKDE4cHggKyBlbnYoc2FmZS1hcmVhLWluc2V0LXRvcCkpIDE4cHggMTRweDtjb2xvcjojZmZmfQpoZWFkZXIgLmJyYW5ke2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjEwcHg7Zm9udC13ZWlnaHQ6ODAwO2ZvbnQtc2l6ZToxOXB4fQpoZWFkZXIgLmJyYW5kIHN2Z3t3aWR0aDoyNnB4O2hlaWdodDoyNnB4O2ZsZXg6MCAwIGF1dG99CmhlYWRlciBwe21hcmdpbjo2cHggMCAwO2NvbG9yOiNiN2Q1ZTQ7Zm9udC1zaXplOjEzLjVweH0KbWFpbnttYXgtd2lkdGg6NjIwcHg7bWFyZ2luOjAgYXV0bztwYWRkaW5nOjAgMTRweCBjYWxjKDM0cHggKyBlbnYoc2FmZS1hcmVhLWluc2V0LWJvdHRvbSkpfQouY2FyZHtiYWNrZ3JvdW5kOiNmZmY7Ym9yZGVyLXJhZGl1czoxOHB4O3BhZGRpbmc6MTZweDtib3gtc2hhZG93OjAgMTBweCAzMHB4IC0xOHB4IHJnYmEoNywzMiw0NiwuNSk7bWFyZ2luLWJvdHRvbToxMnB4fQoud2hlcmV7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6MTJweH0KLndoZXJlIC5pY297d2lkdGg6NDJweDtoZWlnaHQ6NDJweDtib3JkZXItcmFkaXVzOjEycHg7YmFja2dyb3VuZDojZWFmNmZkO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjtmbGV4OjAgMCBhdXRvfQoud2hlcmUgLmljbyBzdmd7d2lkdGg6MjRweDtoZWlnaHQ6MjRweH0KLndoZXJlIC5hcntmb250LXNpemU6MTcuNXB4O2ZvbnQtd2VpZ2h0OjgwMDtjb2xvcjp2YXIoLS1iZyk7bGluZS1oZWlnaHQ6MS41fQoud2hlcmUgLmVue2ZvbnQtc2l6ZToxM3B4O2NvbG9yOiM2YjdmODU7Zm9udC13ZWlnaHQ6NjAwO2RpcmVjdGlvbjpsdHI7dGV4dC1hbGlnbjpyaWdodDttYXJnaW4tdG9wOjNweH0KaDJ7Zm9udC1zaXplOjE3LjVweDttYXJnaW46MCAwIDZweDtjb2xvcjp2YXIoLS1iZyk7Zm9udC13ZWlnaHQ6ODAwfQpoMiAuZW57ZGlzcGxheTpibG9jaztmb250LXNpemU6MTNweDtjb2xvcjojNmI3Zjg1O2ZvbnQtd2VpZ2h0OjYwMDtkaXJlY3Rpb246bHRyO3RleHQtYWxpZ246cmlnaHQ7bWFyZ2luLXRvcDozcHh9Ci5zdGVwe2Rpc3BsYXk6ZmxleDtnYXA6MTJweDthbGlnbi1pdGVtczpmbGV4LXN0YXJ0O21hcmdpbjoyMHB4IDA7Zm9udC1zaXplOjE3cHg7Zm9udC13ZWlnaHQ6NzAwO2xpbmUtaGVpZ2h0OjEuNzU7Y29sb3I6IzE2MjkyZn0KLnN0ZXAgLm57ZmxleDowIDAgMzBweDtoZWlnaHQ6MzBweDtib3JkZXItcmFkaXVzOjUwJTtiYWNrZ3JvdW5kOnZhcigtLWFjY2VudCk7Y29sb3I6I2ZmZjtmb250LXNpemU6MTVweDtmb250LXdlaWdodDo4MDA7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO21hcmdpbi10b3A6MXB4O2JveC1zaGFkb3c6MCAzcHggOHB4IC00cHggcmdiYSgxMywxMjUsMTgwLC44KX0KLnN0ZXAgLnR4e21pbi13aWR0aDowfQouc2hvdHtkaXNwbGF5OmZsZXg7d2lkdGg6Zml0LWNvbnRlbnQ7bWF4LXdpZHRoOjEwMCU7YWxpZ24taXRlbXM6Y2VudGVyO2dhcDoxMHB4O21hcmdpbi10b3A6MTBweH0KLnNob3QgaW1ne3dpZHRoOjQ0cHg7aGVpZ2h0OjQ0cHg7ZmxleDowIDAgYXV0bztkaXNwbGF5OmJsb2NrO3BhZGRpbmc6OXB4O2JveC1zaXppbmc6Ym9yZGVyLWJveDsKICBiYWNrZ3JvdW5kOiNmZmY7Ym9yZGVyOjEuNXB4IHNvbGlkICNkN2U4ZjM7Ym9yZGVyLXJhZGl1czoxNHB4O29iamVjdC1maXQ6Y29udGFpbn0KLnNob3QgYntmb250LXNpemU6MTMuNXB4O2ZvbnQtd2VpZ2h0OjgwMDtjb2xvcjojMGQ1Yzg2O2xpbmUtaGVpZ2h0OjEuNH0KLnNob3QuaGkgaW1ne2JvcmRlcjoyLjVweCBzb2xpZCAjMTdhOWU2O2JveC1zaGFkb3c6MCAwIDAgNXB4IHJnYmEoMjMsMTY5LDIzMCwuMTYpLDAgNnB4IDE2cHggLThweCByZ2JhKDEzLDEyNSwxODAsLjYpfQouc2hvdC5oaSBie2NvbG9yOiMwYjRmNzN9Ci5zaG90IGJ7Zm9udC1zaXplOjEzLjVweDtmb250LXdlaWdodDo4MDA7Y29sb3I6IzBkNWM4NjtsaW5lLWhlaWdodDoxLjR9Ci5zaG90Lmhpe2JhY2tncm91bmQ6I2VhZjdmZjtib3JkZXI6Mi41cHggc29saWQgIzE3YTllNjtib3gtc2hhZG93OjAgMCAwIDVweCByZ2JhKDIzLDE2OSwyMzAsLjE2KSwwIDZweCAxNnB4IC04cHggcmdiYSgxMywxMjUsMTgwLC42KX0KLnNob3QuaGkgYntjb2xvcjojMGI0ZjczfQouaWNvU3RyaXB7ZGlzcGxheTpncmlkO2dyaWQtdGVtcGxhdGUtY29sdW1uczpyZXBlYXQoMixtaW5tYXgoMCwxZnIpKTtnYXA6MTBweDttYXJnaW4tdG9wOjEwcHh9Ci5pY29TdHJpcCAuaXR7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6OXB4O3BhZGRpbmc6OXB4IDEwcHg7Ym9yZGVyLXJhZGl1czoxM3B4O2JhY2tncm91bmQ6I2Y3ZmJmZDtib3JkZXI6MS41cHggc29saWQgI2UwZWRmNDttaW4td2lkdGg6MH0KLmljb1N0cmlwIC5pdCBpbWd7d2lkdGg6MzBweDtoZWlnaHQ6MzBweDtmbGV4OjAgMCBhdXRvfQouaWNvU3RyaXAgLml0IHNwYW57Zm9udC1zaXplOjEyLjVweDtmb250LXdlaWdodDo4MDA7Y29sb3I6IzBkNWM4NjtsaW5lLWhlaWdodDoxLjM1O21pbi13aWR0aDowfQouaWNvU3RyaXAgLml0Lmhpe2JhY2tncm91bmQ6I2VhZjdmZjtib3JkZXI6Mi41cHggc29saWQgIzE3YTllNjtib3gtc2hhZG93OjAgMCAwIDVweCByZ2JhKDIzLDE2OSwyMzAsLjE0KX0KQG1lZGlhKG1heC13aWR0aDozODBweCl7Lmljb1N0cmlwe2dyaWQtdGVtcGxhdGUtY29sdW1uczoxZnJ9LnNob3QgYntmb250LXNpemU6MTNweH19Ci5zdGVwIC50eCAuZW57ZGlzcGxheTpibG9jaztmb250LXNpemU6MTNweDtjb2xvcjojN2I4Zjk1O2ZvbnQtd2VpZ2h0OjYwMDtkaXJlY3Rpb246bHRyO3RleHQtYWxpZ246cmlnaHQ7bGluZS1oZWlnaHQ6MS42O21hcmdpbi10b3A6NnB4fQouc2lje3dpZHRoOjIzcHg7aGVpZ2h0OjIzcHg7dmVydGljYWwtYWxpZ246LTVweDttYXJnaW46MCA0cHh9Ci5idG57ZGlzcGxheTpibG9jazt3aWR0aDoxMDAlO3RleHQtYWxpZ246Y2VudGVyO3RleHQtZGVjb3JhdGlvbjpub25lO2JvcmRlcjowO2ZvbnQ6aW5oZXJpdDtmb250LXdlaWdodDo4MDA7Zm9udC1zaXplOjE1LjVweDtwYWRkaW5nOjE0cHg7Ym9yZGVyLXJhZGl1czoxNHB4O2N1cnNvcjpwb2ludGVyO2JhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDEzNWRlZyx2YXIoLS1hY2NlbnQyKSx2YXIoLS1hY2NlbnQpKTtjb2xvcjojZmZmfQouYnRuLnNlY3tiYWNrZ3JvdW5kOiNmZmY7Y29sb3I6dmFyKC0tYWNjZW50KTtib3JkZXI6MS41cHggc29saWQgI2NmZTZmMTttYXJnaW4tdG9wOjlweH0KLm5vdGV7Zm9udC1zaXplOjEyLjVweDtjb2xvcjojOGEzYjAwO2JhY2tncm91bmQ6I2ZmZjRlNTtib3JkZXItcmFkaXVzOjEycHg7cGFkZGluZzoxMXB4IDEycHg7bGluZS1oZWlnaHQ6MS43O21hcmdpbi10b3A6MTBweH0KLm5vdGUgLmVue2Rpc3BsYXk6YmxvY2s7ZGlyZWN0aW9uOmx0cjt0ZXh0LWFsaWduOnJpZ2h0O21hcmdpbi10b3A6NHB4O2NvbG9yOiM5YTVhMjB9Ci5va3tmb250LXNpemU6MTIuNXB4O2NvbG9yOiMwYTZiM2Y7YmFja2dyb3VuZDojZThmN2VlO2JvcmRlci1yYWRpdXM6MTJweDtwYWRkaW5nOjExcHggMTJweDtsaW5lLWhlaWdodDoxLjc7bWFyZ2luLXRvcDoxMHB4O2Rpc3BsYXk6bm9uZX0KLmZpbmV7Zm9udC1zaXplOjEyLjVweDtjb2xvcjp2YXIoLS1tdXRlZCk7bGluZS1oZWlnaHQ6MS44O21hcmdpbjowfQouZmluZSAuZW57ZGlzcGxheTpibG9jaztkaXJlY3Rpb246bHRyO3RleHQtYWxpZ246cmlnaHQ7bWFyZ2luLXRvcDozcHh9Ci5ob21lQnRue3Bvc2l0aW9uOmZpeGVkO3otaW5kZXg6NDU7Ym90dG9tOmNhbGMoMTZweCArIGVudihzYWZlLWFyZWEtaW5zZXQtYm90dG9tKSk7aW5zZXQtaW5saW5lLXN0YXJ0OjE0cHg7CiAgZGlzcGxheTppbmxpbmUtZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjhweDttaW4taGVpZ2h0OjQ4cHg7cGFkZGluZzoxMHB4IDE2cHg7Ym9yZGVyLXJhZGl1czo5OXB4OwogIGJhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDEzNWRlZywjMTdhOWU2LCMwZDdkYjQpO2JvcmRlcjoycHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwuODUpO2NvbG9yOiNmZmY7dGV4dC1kZWNvcmF0aW9uOm5vbmU7CiAgZm9udC13ZWlnaHQ6ODAwO2ZvbnQtc2l6ZToxNHB4O21heC13aWR0aDpjYWxjKDEwMHZ3IC0gMjhweCk7Ym94LXNpemluZzpib3JkZXItYm94OwogIGJveC1zaGFkb3c6MCAxMnB4IDI4cHggLTEwcHggcmdiYSgwLDAsMCwuNjUpLDAgMCAwIDRweCByZ2JhKDEzLDEyNSwxODAsLjE4KX0KLmhvbWVCdG4gc3Zne3dpZHRoOjE4cHg7aGVpZ2h0OjE4cHg7ZmxleDowIDAgYXV0b30KLmhvbWVCdG4gc3BhbntkaXNwbGF5OmZsZXg7ZmxleC1kaXJlY3Rpb246Y29sdW1uO2xpbmUtaGVpZ2h0OjEuMzU7bWluLXdpZHRoOjB9Ci5ob21lQnRuIC5lbntmb250LXNpemU6MTFweDtjb2xvcjojYjdkNWU0O2ZvbnQtd2VpZ2h0OjYwMDtkaXJlY3Rpb246bHRyO3RleHQtYWxpZ246cmlnaHR9Ci5ob21lQnRuOmFjdGl2ZXtiYWNrZ3JvdW5kOnJnYmEoMjU1LDI1NSwyNTUsLjIpfQouaG9tZUJ0bnt0cmFuc2l0aW9uOnRyYW5zZm9ybSAuMjJzIGVhc2Usb3BhY2l0eSAuMjJzIGVhc2V9Ci5ob21lQnRuLmF3YXl7dHJhbnNmb3JtOnRyYW5zbGF0ZVkoMTQwJSk7b3BhY2l0eTowO3BvaW50ZXItZXZlbnRzOm5vbmV9CmZvb3Rlcnt0ZXh0LWFsaWduOmNlbnRlcjtjb2xvcjojN2Q5Mjk4O2ZvbnQtc2l6ZToxMnB4O3BhZGRpbmc6NnB4IDE2cHggY2FsYygyNHB4ICsgZW52KHNhZmUtYXJlYS1pbnNldC1ib3R0b20pKX0KZm9vdGVyIGF7Y29sb3I6IzBkN2RiNDt0ZXh0LWRlY29yYXRpb246bm9uZX0KQG1lZGlhKG1heC13aWR0aDozNjBweCl7LndoZXJlIC5hcntmb250LXNpemU6MTYuNXB4fS5zdGVwe2ZvbnQtc2l6ZToxNnB4fX0KLmFsdHttYXJnaW4tdG9wOjEycHg7Ym9yZGVyOjFweCBzb2xpZCAjZTNlY2VmO2JvcmRlci1yYWRpdXM6MTJweDtwYWRkaW5nOjAgMTJweDtiYWNrZ3JvdW5kOiNmN2ZiZmN9Ci5hbHQgc3VtbWFyeXtjdXJzb3I6cG9pbnRlcjtwYWRkaW5nOjExcHggMDtmb250LXNpemU6MTMuNXB4O2ZvbnQtd2VpZ2h0OjgwMDtjb2xvcjojMGQ3ZGI0O2xpc3Qtc3R5bGU6bm9uZX0KLmFsdCBzdW1tYXJ5Ojotd2Via2l0LWRldGFpbHMtbWFya2Vye2Rpc3BsYXk6bm9uZX0KLmFsdCBzdW1tYXJ5OmJlZm9yZXtjb250ZW50OiLvvIsiO2Rpc3BsYXk6aW5saW5lLWJsb2NrO21hcmdpbi1pbmxpbmUtZW5kOjdweDtmb250LXdlaWdodDo4MDB9Ci5hbHRbb3Blbl0gc3VtbWFyeTpiZWZvcmV7Y29udGVudDoi77yNIn0KLmFsdCBwe2ZvbnQtc2l6ZToxM3B4O2NvbG9yOiMyYjNkNDU7bGluZS1oZWlnaHQ6MS44O21hcmdpbjowIDAgMTBweH0KLmFsdCBwLmVue2RpcmVjdGlvbjpsdHI7dGV4dC1hbGlnbjpyaWdodDtjb2xvcjojNWY3MzczO2ZvbnQtc2l6ZToxMi41cHh9CkBtZWRpYShtYXgtaGVpZ2h0OjQ4MHB4KXsKICBoZWFkZXJ7cGFkZGluZzoxMnB4IDE2cHggMTBweH0KICBoZWFkZXIgLmJyYW5ke2ZvbnQtc2l6ZToxN3B4fQogIGhlYWRlciBwe2ZvbnQtc2l6ZToxMnB4fQogIG1haW57cGFkZGluZy1ib3R0b206MThweH0KICAuY2FyZHtwYWRkaW5nOjEzcHg7bWFyZ2luLWJvdHRvbTo5cHh9Cn0KPC9zdHlsZT4KPC9oZWFkPgo8Ym9keT4KPGhlYWRlcj4KICA8ZGl2IGNsYXNzPSJicmFuZCI+CiAgICA8c3ZnIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJjdXJyZW50Q29sb3IiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBhcmlhLWhpZGRlbj0idHJ1ZSI+PHBhdGggZD0iTTEyIDN2MTIiLz48cGF0aCBkPSJNNyAxMGw1IDUgNS01Ii8+PHBhdGggZD0iTTUgMjFoMTQiLz48L3N2Zz4KICAgIDxzcGFuPtmE2YXYudipINmF2K/ZitmG2KrZijwvc3Bhbj4KICA8L2Rpdj4KICA8cD7Yq9io2ZHYqiDYp9mE2YXZiNmC2Lkg2LnZhNmJINi02KfYtNipINmF2YjYqNin2YrZhNmDIOKAlCDZitmB2KrYrSDYstmKINij2Yog2KrYt9io2YrZgjxicj48c3BhbiBzdHlsZT0iZGlyZWN0aW9uOmx0cjtkaXNwbGF5OmlubGluZS1ibG9jayI+QWRkIHRoZSBzaXRlIHRvIHlvdXIgaG9tZSBzY3JlZW4g4oCUIGl0IG9wZW5zIGxpa2UgYW4gYXBwPC9zcGFuPjwvcD4KPC9oZWFkZXI+Cgo8bWFpbj4KICA8ZGl2IGNsYXNzPSJjYXJkIHdoZXJlIj4KICAgIDxkaXYgY2xhc3M9ImljbyIgaWQ9ImljbyI+CiAgICAgIDxzdmcgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwZDdkYjQiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBhcmlhLWhpZGRlbj0idHJ1ZSI+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iOSIvPjxwYXRoIGQ9Ik0zIDEyaDE4Ii8+PHBhdGggZD0iTTEyIDNjMyAzLjUgMyAxNC41IDAgMTgiLz48L3N2Zz4KICAgIDwvZGl2PgogICAgPGRpdiBzdHlsZT0ibWluLXdpZHRoOjAiPgogICAgICA8ZGl2IGNsYXNzPSJhciIgaWQ9IndoZXJlQXIiPtis2KfYsdmKINmF2LnYsdmB2Kkg2KfZhNmF2KrYtdmB2K3igKY8L2Rpdj4KICAgICAgPGRpdiBjbGFzcz0iZW4iIGlkPSJ3aGVyZUVuIj5EZXRlY3RpbmcgeW91ciBicm93c2Vy4oCmPC9kaXY+CiAgICA8L2Rpdj4KICA8L2Rpdj4KCiAgPGRpdiBjbGFzcz0iY2FyZCIgaWQ9InNhZmFyaU5vdGUiIHN0eWxlPSJkaXNwbGF5Om5vbmUiPgogICAgPGgyPtin2YTYqtir2KjZitiqINi52YTZiSDYotmK2YHZiNmGINio2YrYqtmFINmF2YYg2YPYsdmI2YU8c3BhbiBjbGFzcz0iZW4iPk9uIGlQaG9uZSwgaW5zdGFsbCBmcm9tIENocm9tZTwvc3Bhbj48L2gyPgogICAgPHAgY2xhc3M9ImZpbmUiIGlkPSJzYWZhcmlOb3RlVHh0Ij7Yp9mE2KrYq9io2YrYqiDZhdi0INio2YrYqtmFINmF2YYg2KfZhNmF2KrYtdmB2K0g2KfZhNmE2Yog2KfZhtiqINmB2KfYqtitINmF2YbZhy4g2KfZhtiz2K4g2KfZhNmE2YrZhtmDINmI2KfZgdiq2K3ZhyDZgdmKINmD2LHZiNmFINi52YTZiSDYp9mE2KLZitmB2YjZhtiMINmI2KjYudiv2YfYpzog2LLYsSDYp9mE2YXYtNin2LHZg9ipIOKGkCDCq9il2LbYp9mB2Kkg2KXZhNmJINin2YTYtNin2LTYqSDYp9mE2LHYptmK2LPZitipwrsg4oaQIMKr2KXYttin2YHYqcK7LgogICAgICA8c3BhbiBjbGFzcz0iZW4iPkluc3RhbGxpbmcgZG9lcyBub3Qgd29yayBpbiB0aGlzIGJyb3dzZXIuIENvcHkgdGhlIGxpbmssIG9wZW4gaXQgaW4gQ2hyb21lIG9uIHlvdXIgaVBob25lLCB0aGVuOiBTaGFyZSDihpIg4oCcQWRkIHRvIEhvbWUgU2NyZWVu4oCdIOKGkiDigJxBZGTigJ0uPC9zcGFuPjwvcD4KICAgIDxidXR0b24gY2xhc3M9ImJ0biIgaWQ9ImNvcHlCdG4yIiB0eXBlPSJidXR0b24iPtin2YbYs9iuINin2YTZhNmK2YbZgyDCtyBDb3B5IGxpbms8L2J1dHRvbj4KICA8L2Rpdj4KCiAgPGRpdiBjbGFzcz0iY2FyZCIgaWQ9InRhcENhcmQiPgogICAgPGJ1dHRvbiBjbGFzcz0iYnRuIiBpZD0idGFwQnRuIiB0eXBlPSJidXR0b24iPtir2KjZkdiqINin2YTYqti32KjZitmCINiv2YTZiNmC2KrZiiDCtyBJbnN0YWxsIG5vdzwvYnV0dG9uPgogICAgPHAgY2xhc3M9ImZpbmUiIGlkPSJ0YXBIaW50IiBzdHlsZT0ibWFyZ2luLXRvcDo4cHg7dGV4dC1hbGlnbjpjZW50ZXIiPtmE2Ygg2KfZhNiy2LHYp9ixINmF2LQg2LTYutin2YTYjCDYp9iz2KrYrtiv2YUg2K7Yt9mI2KfYqiDYp9mE2YXYqti12YHYrSDYqtit2KouPHNwYW4gY2xhc3M9ImVuIj5JZiB0aGUgYnV0dG9uIGRvZXMgbm90aGluZywgdXNlIHRoZSBicm93c2VyIHN0ZXBzIGJlbG93Ljwvc3Bhbj48L3A+CiAgICA8ZGl2IGNsYXNzPSJvayIgaWQ9InRhcE9rIj7YqtmFINin2YTYqtir2KjZitiqLiDZh9iq2YTYp9mC2Yog2KfZhNij2YrZgtmI2YbYqSDYudmE2Ykg2LTYp9i02KrZgy48c3BhbiBjbGFzcz0iZW4iPkluc3RhbGxlZC4gVGhlIGljb24gaXMgb24geW91ciBob21lIHNjcmVlbi48L3NwYW4+PC9kaXY+CiAgPC9kaXY+CgogIDxkaXYgY2xhc3M9ImNhcmQiPgogICAgPGgyPti02YPZhCDYp9mE2KPZitmC2YjZhtin2Kog2KfZhNmE2Yog2YfYqtiv2YjYsSDYudmE2YrZh9inPHNwYW4gY2xhc3M9ImVuIj5UaGUgaWNvbnMgdG8gbG9vayBmb3I8L3NwYW4+PC9oMj4KICAgIDxkaXYgY2xhc3M9Imljb1N0cmlwIj4KICAgICAgPGRpdiBjbGFzcz0iaXQiPjxpbWcgc3JjPSIvaW1nL2luc3RhbGwvaW9zLXNoYXJlLnBuZz92PTIiIGFsdD0iU2hhcmUiPjxzcGFuPtiy2LEg2KfZhNmF2LTYp9ix2YPYqTwvc3Bhbj48L2Rpdj4KICAgICAgPGRpdiBjbGFzcz0iaXQiPjxpbWcgc3JjPSIvaW1nL2luc3RhbGwvaW9zLWRvdHMucG5nP3Y9MiIgYWx0PSJNZW51Ij48c3Bhbj7Zgtin2KbZhdipIOKLrjwvc3Bhbj48L2Rpdj4KICAgICAgPGRpdiBjbGFzcz0iaXQgaGkiPjxpbWcgc3JjPSIvaW1nL2luc3RhbGwvaW5zdGFsbC5wbmc/dj0yIiBhbHQ9Ikluc3RhbGwiPjxzcGFuPtij2YrZgtmI2YbYqSDYp9mE2KrYq9io2YrYqiDZgdmKINi02LHZiti3INin2YTYudmG2YjYp9mGPC9zcGFuPjwvZGl2PgogICAgICA8ZGl2IGNsYXNzPSJpdCBoaSI+PGltZyBzcmM9Ii9pbWcvaW5zdGFsbC9pb3MtYWRkaG9tZS5wbmc/dj0yIiBhbHQ9IkFkZCB0byBIb21lIFNjcmVlbiI+PHNwYW4+wqvYpdi22KfZgdipINil2YTZiSDYp9mE2LTYp9i02Kkg2KfZhNix2KbZitiz2YrYqcK7PC9zcGFuPjwvZGl2PgogICAgPC9kaXY+CiAgPC9kaXY+CgogIDxkaXYgY2xhc3M9ImNhcmQiPgogICAgPGgyPtin2YTYrti32YjYp9iqPHNwYW4gY2xhc3M9ImVuIj5TdGVwczwvc3Bhbj48L2gyPgogICAgPGRpdiBpZD0ic3RlcHMiPjwvZGl2PgogICAgPGRldGFpbHMgY2xhc3M9ImFsdCIgaWQ9ImFsdFNoYXJlIiBzdHlsZT0iZGlzcGxheTpub25lIj4KICAgICAgPHN1bW1hcnk+2YXYtCDZhNin2YLZiiDYstixINin2YTZhdi02KfYsdmD2KnYnyDCtyBDYW7igJl0IGZpbmQgdGhlIFNoYXJlIGJ1dHRvbj88L3N1bW1hcnk+CiAgICAgIDxwPti52YTZiSDZhtiz2K4g2KLZitmB2YjZhiDYp9mE2KzYr9mK2K/YqSDYstixINin2YTZhdi02KfYsdmD2Kkg2YXZhdmD2YYg2YrYqNmC2Ykg2YHZiiDZhdmD2KfZhiDYqtin2YbZijog2KzZiNmHINmC2KfYptmF2Kkgwqvii6/CuyDZgdmI2YIg2LnZhNmJINmK2YXZitmGINi02LHZiti3INin2YTYudmG2YjYp9mG2Iwg2KPZiCDYudmE2Ykg2LTYsdmK2Lcg2KfZhNi52YbZiNin2YYg2YbZgdiz2YcgKNiu2LXZiNi12KfZiyDZhNmIINin2YTZhdmI2KjYp9mK2YQg2KjYp9mE2LnYsdi2KS4g2KfZhNi32LHZitmCINin2YTYqNiv2YrZhDog2K/ZiNizIMKr4ouvwrsg4oaQIMKr2YXYtNin2LHZg9ipwrsg4oaQIMKr2KXYttin2YHYqSDYpdmE2Ykg2KfZhNi02KfYtNipINin2YTYsdim2YrYs9mK2KnCuy48L3A+CiAgICAgIDxwIGNsYXNzPSJlbiI+T24gbmV3ZXIgaU9TIHRoZSBTaGFyZSBidXR0b24gbWF5IGxpdmUgZWxzZXdoZXJlOiBpbnNpZGUgdGhlIOKAnOKLr+KAnSBtZW51IGF0IHRoZSB0b3AgcmlnaHQgb2YgdGhlIGFkZHJlc3MgYmFyLCBvciBvbiB0aGUgYWRkcmVzcyBiYXIgaXRzZWxmIChlc3BlY2lhbGx5IGluIGxhbmRzY2FwZSkuIEFsdGVybmF0aXZlIHBhdGg6IHRhcCDigJzii6/igJ0g4oaSIOKAnFNoYXJl4oCdIOKGkiDigJxBZGQgdG8gSG9tZSBTY3JlZW7igJ0uPC9wPgogICAgPC9kZXRhaWxzPgogICAgPGRpdiBjbGFzcz0ibm90ZSIgaWQ9Im5vVGFwIiBzdHlsZT0iZGlzcGxheTpub25lIj4KICAgICAg2KfZhNiu2LfZiNin2Kog2KfZhNmE2Yog2YHZiNmCINio2KrYp9iu2K8g2aHZoCDYq9mI2KfZhtmKINmI2K7ZhNin2LUuCiAgICAgIDxzcGFuIGNsYXNzPSJlbiI+VGhlIHN0ZXBzIGFib3ZlIHRha2UgMTAgc2Vjb25kcy48L3NwYW4+CiAgICA8L2Rpdj4KICA8L2Rpdj4KCiAgPGRpdiBjbGFzcz0iY2FyZCI+CiAgICA8aDI+2KfYqNi52Kog2KfZhNmE2YrZhtmDINmE2YbZgdiz2YM8c3BhbiBjbGFzcz0iZW4iPlNlbmQgdGhlIGxpbmsgdG8geW91cnNlbGY8L3NwYW4+PC9oMj4KICAgIDxwIGNsYXNzPSJmaW5lIj7Yp9mG2LPYriDYp9mE2YTZitmG2YMg2YjYp9mB2KrYrdmHINmB2Yog2YPYsdmI2YUg2LnZhNmJINin2YTYotmK2YHZiNmGINij2Ygg2KPZhtiv2LHZiNmK2K/YjCDZiNio2LnYr9mH2Kcg2YPZhdmR2YQg2KfZhNiu2LfZiNin2KouCiAgICAgIDxzcGFuIGNsYXNzPSJlbiI+Q29weSB0aGUgbGluayBhbmQgb3BlbiBpdCBpbiBDaHJvbWUgb24geW91ciBpUGhvbmUgb3IgQW5kcm9pZCwgdGhlbiBmb2xsb3cgdGhlIHN0ZXBzLjwvc3Bhbj48L3A+CiAgICA8YnV0dG9uIGNsYXNzPSJidG4gc2VjIiBpZD0iY29weUJ0biIgdHlwZT0iYnV0dG9uIj7Yp9mG2LPYriDYp9mE2YTZitmG2YMgwrcgQ29weSBsaW5rPC9idXR0b24+CiAgICA8YSBjbGFzcz0iYnRuIHNlYyIgaHJlZj0iLyIgc3R5bGU9Im1hcmdpbi10b3A6OXB4Ij7Ysdis2YjYuSDZhNmE2LTYp9i02Kkg2KfZhNix2KbZitiz2YrYqSDCtyBCYWNrIHRvIGhvbWU8L2E+CiAgPC9kaXY+CjwvbWFpbj4KCjxmb290ZXI+2YTZhdi52Kkg2YXYr9mK2YbYqtmKIOKAlCDZhdiv2YrZhtiq2YrYjCDYp9mE2YLYp9mH2LHYqSDCtyA8YSBocmVmPSIvIj7Yp9mE2LHYptmK2LPZitipPC9hPjwvZm9vdGVyPgoKPGEgY2xhc3M9ImhvbWVCdG4iIGhyZWY9Ii8iIGFyaWEtbGFiZWw9Itix2KzZiNi5INmE2YTYtNin2LTYqSDYp9mE2LHYptmK2LPZitipIMK3IEJhY2sgdG8gaG9tZSI+CiAgPHN2ZyB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iY3VycmVudENvbG9yIiBzdHJva2Utd2lkdGg9IjIuNCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBhcmlhLWhpZGRlbj0idHJ1ZSI+PHBhdGggZD0iTTkgNmw2IDYtNiA2Ii8+PC9zdmc+CiAgPHNwYW4+2LHYrNmI2Lkg2YTZhNi02KfYtNipINin2YTYsdim2YrYs9mK2Kk8c3BhbiBjbGFzcz0iZW4iPkJhY2sgdG8gaG9tZTwvc3Bhbj48L3NwYW4+CjwvYT4KCjxzY3JpcHQ+CihmdW5jdGlvbigpewogIHZhciBTSEFSRT0nPHN2ZyBjbGFzcz0ic2ljIiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzBkN2RiNCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGFyaWEtaGlkZGVuPSJ0cnVlIj48cGF0aCBkPSJNMTIgM3YxMSIvPjxwYXRoIGQ9Ik04IDYuNUwxMiAzbDQgMy41Ii8+PHBhdGggZD0iTTYgMTFINWEyIDIgMCAwIDAtMiAydjZhMiAyIDAgMCAwIDIgMmgxNGEyIDIgMCAwIDAgMi0ydi02YTIgMiAwIDAgMC0yLTJoLTEiLz48L3N2Zz4nOwogIHZhciBET1RTPSc8c3ZnIGNsYXNzPSJzaWMiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iIzBkN2RiNCIgYXJpYS1oaWRkZW49InRydWUiPjxjaXJjbGUgY3g9IjEyIiBjeT0iNSIgcj0iMiIvPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjIiLz48Y2lyY2xlIGN4PSIxMiIgY3k9IjE5IiByPSIyIi8+PC9zdmc+JzsKICB2YXIgTUVOVT0nPHN2ZyBjbGFzcz0ic2ljIiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzBkN2RiNCIgc3Ryb2tlLXdpZHRoPSIyLjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgYXJpYS1oaWRkZW49InRydWUiPjxwYXRoIGQ9Ik00IDdoMTYiLz48cGF0aCBkPSJNNCAxMmgxNiIvPjxwYXRoIGQ9Ik00IDE3aDE2Ii8+PC9zdmc+JzsKICB2YXIgUExVUz0nPHN2ZyBjbGFzcz0ic2ljIiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9Im5vbmUiIHN0cm9rZT0iIzBkN2RiNCIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGFyaWEtaGlkZGVuPSJ0cnVlIj48cmVjdCB4PSIzIiB5PSIzIiB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHJ4PSI0Ii8+PHBhdGggZD0iTTEyIDh2OCIvPjxwYXRoIGQ9Ik04IDEyaDgiLz48L3N2Zz4nOwogIHZhciBDT01QQVNTPSc8c3ZnIGNsYXNzPSJzaWMiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMGQ3ZGI0IiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgYXJpYS1oaWRkZW49InRydWUiPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjkiLz48cGF0aCBkPSJNMTUuNSA4LjVsLTIgNS01IDIgMi01eiIvPjwvc3ZnPic7CiAgdmFyIENPUFk9JzxzdmcgY2xhc3M9InNpYyIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwZDdkYjQiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBhcmlhLWhpZGRlbj0idHJ1ZSI+PHJlY3QgeD0iOSIgeT0iOSIgd2lkdGg9IjExIiBoZWlnaHQ9IjExIiByeD0iMiIvPjxwYXRoIGQ9Ik01IDE1VjVhMiAyIDAgMCAxIDItMmg4Ii8+PC9zdmc+JzsKICB2YXIgQ0hST01FPSc8c3ZnIGNsYXNzPSJzaWMiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMGQ3ZGI0IiBzdHJva2Utd2lkdGg9IjIiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgYXJpYS1oaWRkZW49InRydWUiPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjkiLz48Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIzLjUiLz48cGF0aCBkPSJNMTIgOC41aDcuNSIvPjxwYXRoIGQ9Ik05IDEzLjVMNS4yIDIwIi8+PC9zdmc+JzsKICB2YXIgUEhPTkU9JzxzdmcgY2xhc3M9InNpYyIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwZDdkYjQiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBhcmlhLWhpZGRlbj0idHJ1ZSI+PHJlY3QgeD0iNiIgeT0iMiIgd2lkdGg9IjEyIiBoZWlnaHQ9IjIwIiByeD0iMyIvPjxwYXRoIGQ9Ik0xMSAxOGgyIi8+PC9zdmc+JzsKCiAgdmFyIHVhID0gbmF2aWdhdG9yLnVzZXJBZ2VudCB8fCAnJzsKICB2YXIgcGxhdCA9IG5hdmlnYXRvci5wbGF0Zm9ybSB8fCAnJzsKICB2YXIgaU9TID0gL2lwaG9uZXxpcGFkfGlwb2QvaS50ZXN0KHVhKSB8fCAocGxhdCA9PT0gJ01hY0ludGVsJyAmJiBuYXZpZ2F0b3IubWF4VG91Y2hQb2ludHMgPiAxKTsKICB2YXIgYW5kcm9pZCA9IC9hbmRyb2lkL2kudGVzdCh1YSk7CiAgdmFyIHNhbXN1bmcgPSAvU2Ftc3VuZ0Jyb3dzZXIvaS50ZXN0KHVhKTsKICB2YXIgaW9zQ2hyb21lID0gL0NyaU9TL2kudGVzdCh1YSksIGlvc0ZGID0gL0Z4aU9TL2kudGVzdCh1YSksIGlvc0VkZ2UgPSAvRWRnaU9TL2kudGVzdCh1YSksIGlvc09wZXJhID0gL09QaU9TL2kudGVzdCh1YSk7CiAgdmFyIGlvc090aGVyID0gaU9TICYmIChpb3NDaHJvbWUgfHwgaW9zRkYgfHwgaW9zRWRnZSB8fCBpb3NPcGVyYSk7CiAgdmFyIGluQXBwID0gbnVsbDsKICBpZiAoL0luc3RhZ3JhbS9pLnRlc3QodWEpKSBpbkFwcCA9IFsn2KfZhtiz2KrYrNix2KfZhScsJ0luc3RhZ3JhbSddOwogIGVsc2UgaWYgKC9GQkFOfEZCQVZ8RkJfSUFCfEZCNEEvaS50ZXN0KHVhKSkgaW5BcHAgPSBbJ9mB2YrYs9io2YjZgycsJ0ZhY2Vib29rJ107CiAgZWxzZSBpZiAoL1doYXRzQXBwL2kudGVzdCh1YSkpIGluQXBwID0gWyfZiNin2KrYs9in2KgnLCdXaGF0c0FwcCddOwogIGVsc2UgaWYgKC9UaWtUb2t8Qnl0ZWRhbmNlV2Vidmlld3xtdXNpY2FsX2x5L2kudGVzdCh1YSkpIGluQXBwID0gWyfYqtmK2YMg2KrZiNmDJywnVGlrVG9rJ107CiAgZWxzZSBpZiAoL1NuYXBjaGF0L2kudGVzdCh1YSkpIGluQXBwID0gWyfYs9mG2KfYqCDYtNin2KonLCdTbmFwY2hhdCddOwogIGVsc2UgaWYgKC9UZWxlZ3JhbS9pLnRlc3QodWEpKSBpbkFwcCA9IFsn2KrZitmE2YrYrNix2KfZhScsJ1RlbGVncmFtJ107CiAgZWxzZSBpZiAoL0xpbmtlZEluQXBwL2kudGVzdCh1YSkpIGluQXBwID0gWyfZhNmK2YbZg9iv2KXZhicsJ0xpbmtlZEluJ107CiAgZWxzZSBpZiAoL1R3aXR0ZXIvaS50ZXN0KHVhKSkgaW5BcHAgPSBbJ9il2YPYsyAo2KrZiNmK2KrYsSknLCdYIChUd2l0dGVyKSddOwogIGVsc2UgaWYgKC87IHd2XCkvaS50ZXN0KHVhKSkgaW5BcHAgPSBbJ9mF2KrYtdmB2K0g2KzZiNmHINiq2LfYqNmK2YInLCdhbiBpbi1hcHAgYnJvd3NlciddOwoKICB2YXIgbmFtZSwgc3RlcHM7CiAgZnVuY3Rpb24gUyhhciwgZW4sIGljb24sIGljb25MYWJlbCwgaGkpeyByZXR1cm4geyBhcjogYXIsIGVuOiBlbiwgaWNvbjogaWNvbiB8fCAnJywgaWNvbkxhYmVsOiBpY29uTGFiZWwgfHwgJycsIGhpOiAhIWhpIH07IH0KCiAgaWYgKGluQXBwKSB7CiAgICBuYW1lID0gWyAn2KfZhtiqINmB2KfYqtitINmF2YYgJyArIGluQXBwWzBdLCAnWW91IGFyZSBpbiAnICsgaW5BcHBbMV0gXTsKICAgIHN0ZXBzID0gWwogICAgICBTKCfYr9mI2LMg2LnZhNmJICcgKyBET1RTICsgJyAo2KPZiCDYstix2KfYsSDYp9mE2YXYtNin2LHZg9ipKSDZgdmKINin2YTZhdiq2LXZgditINin2YTZhNmKINis2YjZhyDYp9mE2KrYt9io2YrZgtiMINmI2KfYrtiq2KfYsSDCq9in2YHYqtitINmB2Yog2KfZhNmF2KrYtdmB2K3Cuy4nLCAnVGFwICcgKyBET1RTICsgJyAob3IgU2hhcmUpIGluc2lkZSB0aGUgYXBwIGFuZCBjaG9vc2Ug4oCcT3BlbiBpbiBicm93c2Vy4oCdLicsICcnKSwKICAgICAgUygn2KjYudivINmF2Kcg2KfZhNmF2YjZgti5INmK2YHYqtitINmB2Yog2KfZhNmF2KrYtdmB2K3YjCDYp9ix2KzYuSDZhNmE2K7Yt9mI2KfYqiDYqNiq2KfYudipINin2YTZhdiq2LXZgditINiv2Ycg2KrYrdiqLicsICdPbmNlIGl0IG9wZW5zIGluIHRoZSBicm93c2VyLCBmb2xsb3cgdGhlIHN0ZXBzIGZvciB0aGF0IGJyb3dzZXIgYmVsb3cuJywgJycpLAogICAgICBTKCfZhNmIINmF2YHZiti0IMKr2KfZgdiq2K0g2YHZiiDYp9mE2YXYqti12YHYrcK72Iwg2K/ZiNizICcgKyBDT1BZICsgJyDCq9in2YbYs9iuINin2YTZhNmK2YbZg8K7INiq2K3YqiDZiNin2YHYqtit2Ycg2YHZiiDYs9mB2KfYsdmKINij2Ygg2YPYsdmI2YUg2KjZhtmB2LPZgy4nLCAnSWYgdGhlcmUgaXMgbm8g4oCcT3BlbiBpbiBicm93c2Vy4oCdLCB0YXAgJyArIENPUFkgKyAnIOKAnENvcHkgbGlua+KAnSBiZWxvdyBhbmQgb3BlbiBpdCBpbiBTYWZhcmkgb3IgQ2hyb21lLicsICcnKQogICAgXTsKICB9IGVsc2UgaWYgKGlPUykgewogICAgdmFyIGJuYW1lID0gaW9zQ2hyb21lID8gJ9mD2LHZiNmFJyA6IGlvc0ZGID8gJ9mB2KfZitix2YHZiNmD2LMnIDogaW9zRWRnZSA/ICfYpdmK2K/YrCcgOiBpb3NPcGVyYSA/ICfYo9mI2KjYsdinJyA6ICfYs9mB2KfYsdmKJzsKICAgIHZhciBiZW4gPSBpb3NDaHJvbWUgPyAnQ2hyb21lJyA6IGlvc0ZGID8gJ0ZpcmVmb3gnIDogaW9zRWRnZSA/ICdFZGdlJyA6IGlvc09wZXJhID8gJ09wZXJhJyA6ICdTYWZhcmknOwogICAgbmFtZSA9IFsn2KfZhtiqINmB2KfYqtitINmF2YYgJyArIGJuYW1lICsgJyDYudmE2Ykg2KLZitmB2YjZhicsICdZb3UgYXJlIGluICcgKyBiZW4gKyAnIG9uIGlQaG9uZSddOwogICAgc3RlcHMgPSBbCiAgICAgIFMoJ9iv2YjYsyDYudmE2Ykg2LLYsSDYp9mE2YXYtNin2LHZg9ipICcgKyBTSEFSRSArICcg2KfZhNmE2Yog2YHZiNmCINmB2Yog2LTYsdmK2Lcg2KfZhNmF2KrYtdmB2K0g4oCUINis2YbYqCDYtNix2YrYtyDYp9mE2LnZhtmI2KfZhi4nLCAnVGFwIHRoZSBTaGFyZSBidXR0b24gJyArIFNIQVJFICsgJyBpbiB0aGUgdG9wIHRvb2xiYXIsIG5leHQgdG8gdGhlIGFkZHJlc3MgYmFyLicsICdpb3Mtc2hhcmUucG5nJywgJ9iy2LEg2KfZhNmF2LTYp9ix2YPYqScsIDApLAogICAgICBTKCfZgdmKINmC2KfYptmF2Kkg2KfZhNmF2LTYp9ix2YPYqdiMINin2LPYrdioINmE2KrYrdiqINmE2K3YryDZhdinINiq2YTYp9mC2YogwqvYpdi22KfZgdipINil2YTZiSDYp9mE2LTYp9i02Kkg2KfZhNix2KbZitiz2YrYqcK7LicsICdJbiB0aGUgc2hhcmUgc2hlZXQsIHNjcm9sbCBkb3duIHVudGlsIHlvdSBzZWUg4oCcQWRkIHRvIEhvbWUgU2NyZWVu4oCdLicsICdpb3MtYWRkaG9tZS5wbmcnLCAnwqvYpdi22KfZgdipINil2YTZiSDYp9mE2LTYp9i02Kkg2KfZhNix2KbZitiz2YrYqcK7JywgMSksCiAgICAgIFMoJ9iv2YjYsyDYudmE2YkgwqvYpdi22KfZgdipINil2YTZiSDYp9mE2LTYp9i02Kkg2KfZhNix2KbZitiz2YrYqcK7IOKGkCDCq9il2LbYp9mB2KnCuy4g2KfZhNij2YrZgtmI2YbYqSDZh9iq2LjZh9ixINi52YTZiSDYtNin2LTYqtmDLicsICdUYXAg4oCcQWRkIHRvIEhvbWUgU2NyZWVu4oCdIOKGkiDigJxBZGTigJ0uIFRoZSBpY29uIGFwcGVhcnMgb24geW91ciBob21lIHNjcmVlbi4nLCAnbm9uZScpCiAgICBdOwogIH0gZWxzZSBpZiAoc2Ftc3VuZykgewogICAgbmFtZSA9IFsn2KfZhtiqINmB2KfYqtitINmF2YYg2LPYp9mF2LPZiNmG2Kwg2KXZhtiq2LHZhtiqINi52YTZiSDYo9mG2K/YsdmI2YrYrycsJ1lvdSBhcmUgaW4gU2Ftc3VuZyBJbnRlcm5ldCBvbiBBbmRyb2lkJ107CiAgICBzdGVwcyA9IFsKICAgICAgUygn2K/ZiNizINi52YTZiSDZgtin2KbZhdipICcgKyBNRU5VICsgJyDYqtit2Kog2LnZhNmJINin2YTZitmF2YrZhiDZgdmKINin2YTZhdiq2LXZgditLicsICdUYXAgdGhlICcgKyBNRU5VICsgJyBtZW51IGF0IHRoZSBib3R0b20gcmlnaHQuJywgJycpLAogICAgICBTKCfYp9iu2KrYp9ixIMKr2KXYttin2YHYqSDYtdmB2K3YqSDYpdmE2YnCuyDihpAgwqvYp9mE2LTYp9i02Kkg2KfZhNix2KbZitiz2YrYqcK7LicsICdDaG9vc2Ug4oCcQWRkIHBhZ2UgdG/igJ0g4oaSIOKAnEhvbWUgc2NyZWVu4oCdLicsICcnKSwKICAgICAgUygn2K/ZiNizIMKr2KXYttin2YHYqcK7LiDYp9mE2KPZitmC2YjZhtipINmH2KrYuNmH2LEg2LnZhNmJINi02KfYtNiq2YMuJywgJ1RhcCDigJxBZGTigJ0uIFRoZSBpY29uIGFwcGVhcnMgb24geW91ciBob21lIHNjcmVlbi4nLCAnJykKICAgIF07CiAgfSBlbHNlIGlmIChhbmRyb2lkKSB7CiAgICBuYW1lID0gWyfYp9mG2Kog2YHYp9iq2K0g2YXZhiDZg9ix2YjZhSDYudmE2Ykg2KPZhtiv2LHZiNmK2K8nLCdZb3UgYXJlIGluIENocm9tZSBvbiBBbmRyb2lkJ107CiAgICBzdGVwcyA9IFsKICAgICAgUygn2K/ZiNizINi52YTZiSDYstixINin2YTZhdi02KfYsdmD2KkgJyArIFNIQVJFICsgJyDYp9mE2YTZiiDZgdmI2YIg2YHZiiDYtNix2YrYtyDZg9ix2YjZhS4nLCAnVGFwIHRoZSBTaGFyZSBidXR0b24gJyArIFNIQVJFICsgJyBpbiBDaHJvbWXigJlzIHRvcCB0b29sYmFyLicsICcnKSwKICAgICAgUygn2KfYrtiq2KfYsSDCq9il2LbYp9mB2Kkg2KXZhNmJINin2YTYtNin2LTYqSDYp9mE2LHYptmK2LPZitipwrsuINmI2YTZiCDYstixINin2YTZhdi02KfYsdmD2Kkg2YXYtCDYuNin2YfYsSDYudmG2K/Zg9iMINiv2YjYsyAnICsgRE9UUyArICcg2YHZiNmCINi52YTZiSDZitmF2YrZhiDZg9ix2YjZhSDZiNin2K7Yqtin2LEg2YbZgdizINin2YTYrdin2KzYqSDZhdmGINin2YTZgtin2KbZhdipLicsICdDaG9vc2Ug4oCcQWRkIHRvIEhvbWUgc2NyZWVu4oCdLiBJZiB5b3UgZG9u4oCZdCBzZWUgYSBTaGFyZSBidXR0b24sIHRhcCAnICsgRE9UUyArICcgYXQgdGhlIHRvcCByaWdodCBhbmQgcGljayB0aGUgc2FtZSBvcHRpb24uJywgJycpLAogICAgICBTKCfYr9mI2LMgwqvYpdi22KfZgdipwrsg2KPZiCDCq9iq2KvYqNmK2KrCuy4g2KfZhNiq2LfYqNmK2YIg2YfZitmB2KrYrSDYqNi52K/Zh9inINmF2YYg2LrZitixINi02LHZiti3INin2YTZhdiq2LXZgditLicsICdUYXAg4oCcQWRk4oCdIG9yIOKAnEluc3RhbGzigJ0uIEl0IHRoZW4gb3BlbnMgd2l0aG91dCB0aGUgYnJvd3NlciBiYXIuJywgJycpCiAgICBdOwogIH0gZWxzZSB7CiAgICB2YXIgbWFjID0gL01hYy9pLnRlc3QocGxhdCB8fCAnJykgfHwgL01hY2ludG9zaC9pLnRlc3QodWEpOwogICAgdmFyIGNocm9tZSA9IC9DaHJvbWVcLy9pLnRlc3QodWEpICYmICEvRWRnXC8vaS50ZXN0KHVhKSAmJiAhL09QUlwvL2kudGVzdCh1YSk7CiAgICB2YXIgZWRnZSA9IC9FZGdcLy9pLnRlc3QodWEpOwogICAgdmFyIGZpcmVmb3ggPSAvRmlyZWZveFwvL2kudGVzdCh1YSk7CiAgICBpZiAobWFjICYmIC9TYWZhcmkvaS50ZXN0KHVhKSAmJiAhY2hyb21lICYmICFlZGdlICYmICFmaXJlZm94KSB7CiAgICAgIG5hbWUgPSBbJ9in2YbYqiDZgdin2KrYrSDZhdmGINiz2YHYp9ix2Yog2LnZhNmJINmF2KfZgycsJ1lvdSBhcmUgaW4gU2FmYXJpIG9uIE1hYyddOwogICAgICBzdGVwcyA9IFsKICAgICAgICBTKCfZhdmGINmC2KfYptmF2KkgwqtGaWxlwrsg2YHZiNmCINin2K7Yqtin2LEgwqtBZGQgdG8gRG9ja8K7LicsICdGcm9tIHRoZSBGaWxlIG1lbnUgYXQgdGhlIHRvcCBjaG9vc2Ug4oCcQWRkIHRvIERvY2vigJ0uJywgJycpLAogICAgICAgIFMoJ9iv2YjYsyDCq0FkZMK7LiDYp9mE2KPZitmC2YjZhtipINmH2KrYuNmH2LEg2YHZiiDYp9mE2YBEb2NrINmI2KrZgdiq2K0g2LLZiiDYo9mKINiq2LfYqNmK2YIuJywgJ0NsaWNrIOKAnEFkZOKAnS4gVGhlIGljb24gYXBwZWFycyBpbiB5b3VyIERvY2sgYW5kIG9wZW5zIGxpa2UgYW4gYXBwLicsICcnKSwKICAgICAgICBTKCfZhNmIIMKrQWRkIHRvIERvY2vCuyDZhdi0INmF2YjYrNmI2K/YqdiMINmF2LnZhtin2YfYpyDZhtiz2K7YqSDYp9mE2YXYp9mDINmC2K/ZitmF2Kkg4oCUINit2K/ZkdirINin2YTZhdin2YMg2KPZiCDYp9iz2KrYrtiv2YUg2YPYsdmI2YUuJywgJ0lmIOKAnEFkZCB0byBEb2Nr4oCdIGlzIG1pc3NpbmcsIHlvdXIgbWFjT1MgaXMgb2xkZXIg4oCUIHVwZGF0ZSBpdCBvciB1c2UgQ2hyb21lLicsICcnKQogICAgICBdOwogICAgfSBlbHNlIGlmIChjaHJvbWUgfHwgZWRnZSkgewogICAgICBuYW1lID0gWyfYp9mG2Kog2YHYp9iq2K0g2YXZhiAnICsgKGVkZ2UgPyAn2KXZitiv2KwnIDogJ9mD2LHZiNmFJykgKyAnINi52YTZiSDYp9mE2YPZhdio2YrZiNiq2LEnLCAnWW91IGFyZSBpbiAnICsgKGVkZ2UgPyAnRWRnZScgOiAnQ2hyb21lJykgKyAnIG9uIGRlc2t0b3AnXTsKICAgICAgc3RlcHMgPSBbCiAgICAgICAgUygn2K/ZiNizINiy2LHYp9ixIMKr2KvYqNmR2Kog2KfZhNiq2LfYqNmK2YLCuyDZgdmI2YIg2YHZiiDYp9mE2LXZgdit2KkgKNij2Ygg2KrYrdiqINmB2Yog2KfZhNi02LHZiti3KSDigJQg2KjZitmB2KrYrSDZhtin2YHYsNipINin2YTYqtir2KjZitiqINin2YTYsdiz2YXZitipLicsICdDbGljayB0aGUg4oCcSW5zdGFsbCBhcHDigJ0gYnV0dG9uIG9uIHRoZSBwYWdlIChvciBpbiB0aGUgYmFyIGJlbG93KSDigJQgaXQgb3BlbnMgdGhlIG9mZmljaWFsIGluc3RhbGwgZGlhbG9nLicsICcnKSwKICAgICAgICBTKCfZhNmIINin2YTYstix2KfYsSDZhdi0INi42KfZh9ixOiDYr9mI2LMgJyArIERPVFMgKyAnINmB2YjZgiDYudmE2Ykg2YrZhdmK2YYg2KfZhNmF2KrYtdmB2K0g4oaQIMKrQ2FzdCwgc2F2ZSBhbmQgc2hhcmXCuyAo2KPZiCDCq0FwcHPCuykg4oaQIMKrSW5zdGFsbCBwYWdlIGFzIGFwcMK7LicsICdJZiB0aGUgYnV0dG9uIGlzIG5vdCBzaG93bjogdGFwICcgKyBET1RTICsgJyBhdCB0aGUgdG9wIHJpZ2h0IOKGkiDigJxDYXN0LCBzYXZlIGFuZCBzaGFyZeKAnSAob3Ig4oCcQXBwc+KAnSkg4oaSIOKAnEluc3RhbGwgcGFnZSBhcyBhcHDigJ0uJywgJycpLAogICAgICAgIFMoJ9ij2Ygg2K/ZiNizINij2YrZgtmI2YbYqSDYp9mE2KrYq9io2YrYqiDYp9mE2LXYutmK2LHYqSDZgdmKINi02LHZiti3INin2YTYudmG2YjYp9mGICjYtNmD2YQg2LTYp9i02Kkg2LnZhNmK2YfYpyDYs9mH2YUpLicsICdPciBjbGljayB0aGUgc21hbGwgaW5zdGFsbCBpY29uIGluIHRoZSBhZGRyZXNzIGJhciAoYSBzY3JlZW4gd2l0aCBhbiBhcnJvdykuJywgJycpCiAgICAgIF07CiAgICB9IGVsc2UgewogICAgICBuYW1lID0gWyfYp9mE2KrYq9io2YrYqiDYqNmK2KrZhSDZhdmGINmD2LHZiNmFINij2Ygg2KXZitiv2Kwg2LnZhNmJINin2YTZg9mF2KjZitmI2KrYsScsJ0luc3RhbGxpbmcgd29ya3MgaW4gQ2hyb21lIG9yIEVkZ2Ugb24gZGVza3RvcCddOwogICAgICBzdGVwcyA9IFsKICAgICAgICBTKCfZgdin2YrYsdmB2YjZg9izINmI2LPZgdin2LHZiiDYudmE2Ykg2KfZhNmI2YrZhtiv2YjYsiDZhdi0INio2YrYq9io2ZHYqtmI2Kcg2YXZiNin2YLYuS4g2KfZgdiq2K0g2YbZgdizINin2YTZhNmK2YbZgyDZgdmKINmD2LHZiNmFINij2Ygg2KXZitiv2Kwg2LnZhNmJINin2YTZg9mF2KjZitmI2KrYsS4nLCAnRmlyZWZveCBhbmQgU2FmYXJpIG9uIFdpbmRvd3MgY2Fubm90IGluc3RhbGwgc2l0ZXMuIE9wZW4gdGhlIHNhbWUgbGluayBpbiBDaHJvbWUgb3IgRWRnZSBvbiBkZXNrdG9wLicsICcnKSwKICAgICAgICBTKCfYo9mIINin2YHYqtitINin2YTZhdmI2YLYuSDZhdmGINmF2YjYqNin2YrZhNmDICcgKyBQSE9ORSArICcg2YjZg9mF2ZHZhCDYp9mE2K7Yt9mI2KfYqiDZh9mG2KfZgy4nLCAnT3Igb3BlbiB0aGUgc2l0ZSBvbiB5b3VyIHBob25lICcgKyBQSE9ORSArICcgYW5kIGZvbGxvdyB0aGUgc3RlcHMgdGhlcmUuJywgJycpLAogICAgICAgIFMoJ9ij2Ygg2K/ZiNizICcgKyBDT1BZICsgJyDCq9in2YbYs9iuINin2YTZhNmK2YbZg8K7INiq2K3YqiDZiNin2KjYudiq2Ycg2YTZhtmB2LPZgy4nLCAnT3IgdGFwICcgKyBDT1BZICsgJyDigJxDb3B5IGxpbmvigJ0gYmVsb3cgYW5kIHNlbmQgaXQgdG8geW91cnNlbGYuJywgJycpCiAgICAgIF07CiAgICB9CiAgfQoKICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2hlcmVBcicpLnRleHRDb250ZW50ID0gbmFtZVswXTsKICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2hlcmVFbicpLnRleHRDb250ZW50ID0gbmFtZVsxXTsKICBmdW5jdGlvbiBpY29uRm9yKHMpewogICAgaWYgKHMuaWNvbiA9PT0gJ25vbmUnKSByZXR1cm4gbnVsbDsKICAgIGlmIChzLmljb24pIHJldHVybiB7IGY6IHMuaWNvbiwgbDogcy5pY29uTGFiZWwsIGhpOiBzLmhpIH07CiAgICB2YXIgdCA9IHMuYXI7CiAgICBpZiAoL9il2LbYp9mB2Kkg2KXZhNmJINin2YTYtNin2LTYqSDYp9mE2LHYptmK2LPZitipLy50ZXN0KHQpKSByZXR1cm4geyBmOiAnaG9tZWFkZC5wbmcnLCBsOiAnwqvYpdi22KfZgdipINil2YTZiSDYp9mE2LTYp9i02Kkg2KfZhNix2KbZitiz2YrYqcK7JywgaGk6IHRydWUgfTsKICAgIGlmICgv2LTYsdmK2Lcg2KfZhNi52YbZiNin2YYvLnRlc3QodCkpIHJldHVybiB7IGY6ICdpbnN0YWxsLnBuZycsIGw6ICfYo9mK2YLZiNmG2Kkg2KfZhNiq2KvYqNmK2Kog2YHZiiDYtNix2YrYtyDYp9mE2LnZhtmI2KfZhicsIGhpOiB0cnVlIH07CiAgICBpZiAoL9in2YTZhdi02KfYsdmD2KkvLnRlc3QodCkpIHJldHVybiB7IGY6ICdzaGFyZS5wbmcnLCBsOiAn2LLYsSDYp9mE2YXYtNin2LHZg9ipJyB9OwogICAgaWYgKC/ii64vLnRlc3QodCkpIHJldHVybiB7IGY6ICdkb3RzLnBuZycsIGw6ICfZgtin2KbZhdipIOKLricgfTsKICAgIHJldHVybiBudWxsOwogIH0KICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RlcHMnKS5pbm5lckhUTUwgPSBzdGVwcy5tYXAoZnVuY3Rpb24ocywgaSl7CiAgICB2YXIgaWMgPSBpY29uRm9yKHMpOwogICAgdmFyIHNob3QgPSBpYyA/ICc8c3BhbiBjbGFzcz0ic2hvdCcgKyAoaWMuaGkgPyAnIGhpJyA6ICcnKSArICciPjxpbWcgc3JjPSIvaW1nL2luc3RhbGwvJyArIGljLmYgKyAnP3Y9MiIgYWx0PSIiPjxiPicgKyBpYy5sICsgJzwvYj48L3NwYW4+JyA6ICcnOwogICAgcmV0dXJuICc8ZGl2IGNsYXNzPSJzdGVwIj48c3BhbiBjbGFzcz0ibiI+JyArIChpICsgMSkgKyAnPC9zcGFuPjxzcGFuIGNsYXNzPSJ0eCI+JyArIHMuYXIgKyBzaG90ICsgJzxzcGFuIGNsYXNzPSJlbiI+JyArIHMuZW4gKyAnPC9zcGFuPjwvc3Bhbj48L2Rpdj4nOwogIH0pLmpvaW4oJycpOwoKICB2YXIgbm9UYXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbm9UYXAnKTsKICBpZiAoaU9TKSB7IG5vVGFwLnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snOyB2YXIgYWx0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FsdFNoYXJlJyk7IGlmIChhbHQpIGFsdC5zdHlsZS5kaXNwbGF5ID0gJ2Jsb2NrJzsgfQogIGlmIChpbkFwcCkgeyB2YXIgc24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2FmYXJpTm90ZScpOyBpZiAoc24pIHNuLnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snOyB9CiAgaWYgKGlPUykgbm9UYXAuc3R5bGUuZGlzcGxheSA9ICdub25lJzsKCiAgdmFyIGRlZmVycmVkID0gd2luZG93Ll9fYmlwIHx8IG51bGw7CiAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2JlZm9yZWluc3RhbGxwcm9tcHQnLCBmdW5jdGlvbihlKXsgZS5wcmV2ZW50RGVmYXVsdCgpOyBkZWZlcnJlZCA9IGU7IHdpbmRvdy5fX2JpcCA9IGU7IH0pOwogIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdhcHBpbnN0YWxsZWQnLCBmdW5jdGlvbigpewogICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RhcENhcmQnKS5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnOwogICAgdmFyIG9rID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RhcE9rJyk7IG9rLnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snOwogIH0pOwogIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0YXBCdG4nKS5vbmNsaWNrID0gZnVuY3Rpb24oKXsKICAgIHZhciBldiA9IGRlZmVycmVkIHx8IHdpbmRvdy5fX2JpcDsKICAgIGlmICghZXYpIHsKICAgICAgdmFyIHN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0ZXBzJyk7CiAgICAgIGlmIChzdCkgc3Quc2Nyb2xsSW50b1ZpZXcoeyBiZWhhdmlvcjogJ3Ntb290aCcsIGJsb2NrOiAnc3RhcnQnIH0pOwogICAgICB2YXIgaGludCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0YXBIaW50Jyk7CiAgICAgIGlmIChoaW50KSBoaW50LnRleHRDb250ZW50ID0gJ9in2YTYqtir2KjZitiqINio2YrYqtmFINmF2YYg2YLYp9im2YXYqSDYp9mE2YXYqti12YHYrSDZhtmB2LPZhyDigJQg2KfZhNiu2LfZiNin2Kog2KrYrdiqINis2KfZh9iy2KkgwrcgSW5zdGFsbCBmcm9tIHRoZSBicm93c2Vy4oCZcyBvd24gbWVudSDigJQgdGhlIHN0ZXBzIGJlbG93IGFyZSByZWFkeSc7CiAgICAgIHJldHVybjsKICAgIH0KICAgIHZhciBkID0gZXY7IGRlZmVycmVkID0gbnVsbDsgd2luZG93Ll9fYmlwID0gbnVsbDsKICAgIGQucHJvbXB0KCk7CiAgICBpZiAoZC51c2VyQ2hvaWNlICYmIGQudXNlckNob2ljZS50aGVuKSBkLnVzZXJDaG9pY2UudGhlbihmdW5jdGlvbihjKXsgaWYgKGMgJiYgYy5vdXRjb21lID09PSAnYWNjZXB0ZWQnKSB7IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0YXBDYXJkJykuc3R5bGUuZGlzcGxheSA9ICdub25lJzsgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RhcE9rJykuc3R5bGUuZGlzcGxheSA9ICdibG9jayc7IH0gfSk7CiAgfTsKCgoKICBmdW5jdGlvbiB3aXJlQ29weShidG4pewogICAgaWYgKCFidG4pIHJldHVybjsKICAgIGJ0bi5vbmNsaWNrID0gZnVuY3Rpb24oKXsKICAgICAgdmFyIGxpbmsgPSBsb2NhdGlvbi5vcmlnaW4gKyAnLyc7CiAgICAgIHZhciBkb25lID0gZnVuY3Rpb24oKXsgYnRuLnRleHRDb250ZW50ID0gJ9in2KrZhtiz2K4g4pyTIMK3IENvcGllZCc7IHNldFRpbWVvdXQoZnVuY3Rpb24oKXsgYnRuLnRleHRDb250ZW50ID0gJ9in2YbYs9iuINin2YTZhNmK2YbZgyDCtyBDb3B5IGxpbmsnOyB9LCAyMDAwKTsgfTsKICAgICAgaWYgKG5hdmlnYXRvci5jbGlwYm9hcmQgJiYgbmF2aWdhdG9yLmNsaXBib2FyZC53cml0ZVRleHQpIG5hdmlnYXRvci5jbGlwYm9hcmQud3JpdGVUZXh0KGxpbmspLnRoZW4oZG9uZSwgZnVuY3Rpb24oKXsgd2luZG93LnByb21wdCgn2KfZhtiz2K4g2KfZhNmE2YrZhtmDIMK3IENvcHkgdGhlIGxpbmsnLCBsaW5rKTsgfSk7CiAgICAgIGVsc2Ugd2luZG93LnByb21wdCgn2KfZhtiz2K4g2KfZhNmE2YrZhtmDIMK3IENvcHkgdGhlIGxpbmsnLCBsaW5rKTsKICAgIH07CiAgfQogIHdpcmVDb3B5KGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb3B5QnRuMicpKTsKICAoZnVuY3Rpb24gaG9tZUJ0blNjcm9sbCgpewogICAgdmFyIGhiID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLmhvbWVCdG4nKTsgaWYgKCFoYikgcmV0dXJuOwogICAgdmFyIGxhc3QgPSB3aW5kb3cuc2Nyb2xsWSwgdCA9IG51bGw7CiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignc2Nyb2xsJywgZnVuY3Rpb24oKXsKICAgICAgdmFyIHkgPSB3aW5kb3cuc2Nyb2xsWSwgZCA9IHkgLSBsYXN0OyBsYXN0ID0geTsKICAgICAgaWYgKGQgPiA2KSBoYi5jbGFzc0xpc3QuYWRkKCdhd2F5Jyk7CiAgICAgIGVsc2UgaWYgKGQgPCAtNikgaGIuY2xhc3NMaXN0LnJlbW92ZSgnYXdheScpOwogICAgICBjbGVhclRpbWVvdXQodCk7CiAgICAgIHQgPSBzZXRUaW1lb3V0KGZ1bmN0aW9uKCl7IGhiLmNsYXNzTGlzdC5yZW1vdmUoJ2F3YXknKTsgfSwgNzAwKTsKICAgIH0sIHsgcGFzc2l2ZTogdHJ1ZSB9KTsKICB9KSgpOwoKICB2YXIgY29weUJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb3B5QnRuJyk7CiAgY29weUJ0bi5vbmNsaWNrID0gZnVuY3Rpb24oKXsKICAgIHZhciBsaW5rID0gbG9jYXRpb24ub3JpZ2luICsgJy8nOwogICAgdmFyIGRvbmUgPSBmdW5jdGlvbigpeyBjb3B5QnRuLnRleHRDb250ZW50ID0gJ9in2KrZhtiz2K4g4pyTIMK3IENvcGllZCc7IHNldFRpbWVvdXQoZnVuY3Rpb24oKXsgY29weUJ0bi50ZXh0Q29udGVudCA9ICfYp9mG2LPYriDYp9mE2YTZitmG2YMgwrcgQ29weSBsaW5rJzsgfSwgMjAwMCk7IH07CiAgICBpZiAobmF2aWdhdG9yLmNsaXBib2FyZCAmJiBuYXZpZ2F0b3IuY2xpcGJvYXJkLndyaXRlVGV4dCkgbmF2aWdhdG9yLmNsaXBib2FyZC53cml0ZVRleHQobGluaykudGhlbihkb25lLCBmdW5jdGlvbigpeyB3aW5kb3cucHJvbXB0KCfYp9mG2LPYriDYp9mE2YTZitmG2YMgwrcgQ29weSB0aGUgbGluaycsIGxpbmspOyB9KTsKICAgIGVsc2Ugd2luZG93LnByb21wdCgn2KfZhtiz2K4g2KfZhNmE2YrZhtmDIMK3IENvcHkgdGhlIGxpbmsnLCBsaW5rKTsKICB9Owp9KSgpOwo8L3NjcmlwdD4KPC9ib2R5Pgo8L2h0bWw+Cg==" },
  "/manifest.webmanifest": { "t": "application/manifest+json", "b": "ewogICJuYW1lIjogItmE2YXYudipINmF2K/ZitmG2KrZiiDigJQg2LrYs9mK2YQg2LnYsdio2YrYp9iqINmE2K3YryDYqNin2Kgg2KfZhNio2YrYqiIsCiAgInNob3J0X25hbWUiOiAi2YTZhdi52Kkg2YXYr9mK2YbYqtmKIiwKICAiZGVzY3JpcHRpb24iOiAi2LrYs9mK2YQg2LnYsdio2YrYp9iqINis2YjZhyDZhdiv2YrZhtiq2YrYjCDZhNit2K8g2KjYp9ioINin2YTYqNmK2KouIiwKICAibGFuZyI6ICJhciIsCiAgImRpciI6ICJydGwiLAogICJzdGFydF91cmwiOiAiLyIsCiAgInNjb3BlIjogIi8iLAogICJkaXNwbGF5IjogInN0YW5kYWxvbmUiLAogICJiYWNrZ3JvdW5kX2NvbG9yIjogIiMwNzE4MjIiLAogICJ0aGVtZV9jb2xvciI6ICIjMDcyMDJlIiwKICAiaWNvbnMiOiBbCiAgICB7CiAgICAgICJzcmMiOiAiL2ltZy9pY29uLTE5Mi5wbmciLAogICAgICAic2l6ZXMiOiAiMTkyeDE5MiIsCiAgICAgICJ0eXBlIjogImltYWdlL3BuZyIsCiAgICAgICJwdXJwb3NlIjogImFueSIKICAgIH0sCiAgICB7CiAgICAgICJzcmMiOiAiL2ltZy9pY29uLTUxMi5wbmciLAogICAgICAic2l6ZXMiOiAiNTEyeDUxMiIsCiAgICAgICJ0eXBlIjogImltYWdlL3BuZyIsCiAgICAgICJwdXJwb3NlIjogImFueSBtYXNrYWJsZSIKICAgIH0KICBdLAogICJpZCI6ICIvIiwKICAicHJlZmVyX3JlbGF0ZWRfYXBwbGljYXRpb25zIjogZmFsc2UsCiAgInJlbGF0ZWRfYXBwbGljYXRpb25zIjogWwogICAgewogICAgICAicGxhdGZvcm0iOiAid2ViYXBwIiwKICAgICAgInVybCI6ICJodHRwczovL2xhbWFhLWNhcndhc2gucGFnZXMuZGV2L21hbmlmZXN0LndlYm1hbmlmZXN0IiwKICAgICAgImlkIjogIi8iCiAgICB9CiAgXQp9Cg==" },
  "/offline.html": { "t": "text/html; charset=utf-8", "b": "PCFkb2N0eXBlIGh0bWw+PGh0bWwgbGFuZz0iYXIiIGRpcj0icnRsIj48bWV0YSBjaGFyc2V0PSJ1dGYtOCI+PG1ldGEgbmFtZT0idmlld3BvcnQiIGNvbnRlbnQ9IndpZHRoPWRldmljZS13aWR0aCxpbml0aWFsLXNjYWxlPTEiPjx0aXRsZT7ZhdmB2YrYtCDZhtiqIHwg2YTZhdi52Kkg2YXYr9mK2YbYqtmKPC90aXRsZT4KPGJvZHkgc3R5bGU9Im1hcmdpbjowO2ZvbnQtZmFtaWx5OidDYWlybycsc3lzdGVtLXVpLFRhaG9tYSxzYW5zLXNlcmlmO2JhY2tncm91bmQ6IzA3MjAyZTtjb2xvcjojZmZmO2Rpc3BsYXk6ZmxleDttaW4taGVpZ2h0OjEwMHZoO2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO3BhZGRpbmc6MjRweDt0ZXh0LWFsaWduOmNlbnRlciI+CjxkaXY+PGgxIHN0eWxlPSJmb250LXNpemU6MjBweDttYXJnaW46MCAwIDEwcHgiPtmF2YHZiti0INin2KrYtdin2YQg2KjYp9mE2YbYqjwvaDE+CjxwIHN0eWxlPSJjb2xvcjojYjdkNWU0O2xpbmUtaGVpZ2h0OjEuOTttYXJnaW46MCAwIDE4cHgiPtin2YHYqtitINin2YTZhtiqINmI2KzYsdmR2Kgg2KrYp9mG2YouPC9wPgo8YSBocmVmPSIvIiBzdHlsZT0iZGlzcGxheTppbmxpbmUtYmxvY2s7YmFja2dyb3VuZDojMTdhOWU2O2NvbG9yOiNmZmY7dGV4dC1kZWNvcmF0aW9uOm5vbmU7cGFkZGluZzoxMnB4IDIycHg7Ym9yZGVyLXJhZGl1czoxNHB4O2ZvbnQtd2VpZ2h0OjcwMCI+2KzYsdmR2Kgg2KrYp9mG2Yo8L2E+PC9kaXY+CjwvYm9keT48L2h0bWw+Cg==" },
  "/sw.js": { "t": "application/javascript; charset=utf-8", "b": "Ly8gc2VydmljZSB3b3JrZXIg4oCUINmG2LPYrtipINin2YTZg9in2LQg2Ygg2KfZhNiq2K3Yr9mK2KsKLy8g2KfZhNmC2KfYudiv2Kk6INin2YTYtNio2YPYqSDYp9mE2KPZiNmEINiv2KfZitmF2KfZi9iMINmI2KfZhNmD2KfYtCDZhNmE2LfZiNin2LHYpiDYqNizLiDYo9mKINmG2LPYrtipINmC2K/ZitmF2Kkg2KjYqtiq2YXYs9itINmF2Lkg2KfZhNiq2K3Yr9mK2KsuCmNvbnN0IFZFUlNJT04gPSAnbGFtYWEtMjAyNi0xMi0xOS0zJzsKY29uc3QgQURNSU4gPSAvXig/OlthLXowLTktXStcLik/KD86bGFtYWEtYWRtaW58YWRtaW4tbGFtYWF8bGFtYWEtYWRtKVwucGFnZXNcLmRldiQvLnRlc3QobG9jYXRpb24uaG9zdG5hbWUpOwpjb25zdCBDQUNIRSA9IEFETUlOID8gJ2xhbWFhLWFkbWluLXYxJyA6IFZFUlNJT047CmNvbnN0IE9GRkxJTkUgPSBBRE1JTiA/ICcvYWRtaW4tb2ZmbGluZS5odG1sJyA6ICcvb2ZmbGluZS5odG1sJzsKCnNlbGYuYWRkRXZlbnRMaXN0ZW5lcignaW5zdGFsbCcsIChlKSA9PiB7CiAgZS53YWl0VW50aWwoKGFzeW5jICgpID0+IHsKICAgIHRyeSB7IGNvbnN0IGMgPSBhd2FpdCBjYWNoZXMub3BlbihDQUNIRSk7IGF3YWl0IGMuYWRkQWxsKFtPRkZMSU5FXSk7IH0gY2F0Y2ggKGVycikgeyB9CiAgICBhd2FpdCBzZWxmLnNraXBXYWl0aW5nKCk7CiAgfSkoKSk7Cn0pOwoKc2VsZi5hZGRFdmVudExpc3RlbmVyKCdhY3RpdmF0ZScsIChlKSA9PiB7CiAgZS53YWl0VW50aWwoKGFzeW5jICgpID0+IHsKICAgIGNvbnN0IGtleXMgPSBhd2FpdCBjYWNoZXMua2V5cygpOwogICAgYXdhaXQgUHJvbWlzZS5hbGwoa2V5cy5maWx0ZXIoKGspID0+IGsuc3RhcnRzV2l0aCgnbGFtYWEtJykgJiYgayAhPT0gQ0FDSEUpLm1hcCgoaykgPT4gY2FjaGVzLmRlbGV0ZShrKSkpOwogICAgYXdhaXQgc2VsZi5jbGllbnRzLmNsYWltKCk7CiAgICBjb25zdCBjcyA9IGF3YWl0IHNlbGYuY2xpZW50cy5tYXRjaEFsbCh7IHR5cGU6ICd3aW5kb3cnIH0pOwogICAgY3MuZm9yRWFjaCgoYykgPT4geyB0cnkgeyBjLnBvc3RNZXNzYWdlKHsgdHlwZTogJ3N3LXVwZGF0ZWQnLCB2ZXJzaW9uOiBWRVJTSU9OIH0pOyB9IGNhdGNoIChlcnIpIHsgfSB9KTsKICB9KSgpKTsKfSk7CgpzZWxmLmFkZEV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLCAoZSkgPT4gewogIGlmIChlLmRhdGEgPT09ICdza2lwLXdhaXRpbmcnKSBzZWxmLnNraXBXYWl0aW5nKCk7Cn0pOwoKc2VsZi5hZGRFdmVudExpc3RlbmVyKCdwdXNoJywgKGUpID0+IHsKICBlLndhaXRVbnRpbCgoYXN5bmMgKCkgPT4gewogICAgbGV0IHQgPSAn2YTZhdi52Kkg2YXYr9mK2YbYqtmKJywgYiA9ICfZgdmK2Ycg2KrYrdiv2YrYqyDYudmE2Ykg2KfZhNit2KzZiNiy2KfYqic7CiAgICB0cnkgewogICAgICBjb25zdCByID0gYXdhaXQgZmV0Y2goJy9hcGkvYWRtaW4vcGVuZGluZycpOwogICAgICBjb25zdCBqID0gYXdhaXQgci5qc29uKCk7CiAgICAgIGlmIChqLmNvdW50KSB7IHQgPSAn2KrYrdmI2YrZhNin2Kog2YXYs9iq2YbZitipOiAnICsgai5jb3VudDsgYiA9IGouaXRlbXMuc2xpY2UoMCwgMikubWFwKChpKSA9PiBpLm5hbWUgKyAnIOKAlCAnICsgaS5wcmljZSArICcg2KzZhtmK2YcnKS5qb2luKCcgwrcgJyk7IH0KICAgIH0gY2F0Y2ggKGVycikgeyB9CiAgICBhd2FpdCBzZWxmLnJlZ2lzdHJhdGlvbi5zaG93Tm90aWZpY2F0aW9uKHQsIHsgYm9keTogYiwgaWNvbjogJy9pbWcvaWNvbi0xOTIucG5nJywgYmFkZ2U6ICcvaW1nL2ljb24tMTkyLnBuZycsIGRpcjogJ3J0bCcsIGxhbmc6ICdhcicsIGRhdGE6IHsgdXJsOiAnL2FkbWluJyB9IH0pOwogIH0pKCkpOwp9KTsKCnNlbGYuYWRkRXZlbnRMaXN0ZW5lcignbm90aWZpY2F0aW9uY2xpY2snLCAoZSkgPT4gewogIGUubm90aWZpY2F0aW9uLmNsb3NlKCk7CiAgZS53YWl0VW50aWwoc2VsZi5jbGllbnRzLm9wZW5XaW5kb3coJy9hZG1pbicpKTsKfSk7CgpzZWxmLmFkZEV2ZW50TGlzdGVuZXIoJ2ZldGNoJywgKGUpID0+IHsKICBjb25zdCByZXEgPSBlLnJlcXVlc3Q7CiAgaWYgKHJlcS5tZXRob2QgIT09ICdHRVQnKSByZXR1cm47CiAgY29uc3QgdXJsID0gbmV3IFVSTChyZXEudXJsKTsKICBpZiAodXJsLm9yaWdpbiAhPT0gbG9jYXRpb24ub3JpZ2luKSByZXR1cm47CiAgaWYgKHVybC5wYXRobmFtZSA9PT0gJy9hcGknIHx8IHVybC5wYXRobmFtZS5zdGFydHNXaXRoKCcvYXBpLycpKSByZXR1cm47IC8vINin2YTZgEFQSSDYr9in2YrZhdin2Ysg2YXZhiDYp9mE2LTYqNmD2KkKCiAgZS5yZXNwb25kV2l0aCgoYXN5bmMgKCkgPT4gewogICAgdHJ5IHsKICAgICAgY29uc3QgZnJlc2ggPSBhd2FpdCBmZXRjaChyZXEsIHJlcS5tb2RlID09PSAnbmF2aWdhdGUnID8geyBjYWNoZTogJ25vLXN0b3JlJyB9IDogdW5kZWZpbmVkKTsKICAgICAgaWYgKGZyZXNoICYmIGZyZXNoLm9rICYmICgoIUFETUlOICYmIHJlcS5tb2RlID09PSAnbmF2aWdhdGUnKSB8fCAvXC4oanN8Y3NzfHBuZ3x3ZWJwfGpwZ3xzdmd8d29mZjJ8aWNvKSQvLnRlc3QodXJsLnBhdGhuYW1lKSkpIHsKICAgICAgICB0cnkgeyBjb25zdCBjID0gYXdhaXQgY2FjaGVzLm9wZW4oQ0FDSEUpOyBjLnB1dChyZXEsIGZyZXNoLmNsb25lKCkpOyB9IGNhdGNoIChlcnIpIHsgfQogICAgICB9CiAgICAgIHJldHVybiBmcmVzaDsKICAgIH0gY2F0Y2ggKGVycikgewogICAgICBjb25zdCBoaXQgPSBhd2FpdCBjYWNoZXMubWF0Y2gocmVxKTsKICAgICAgaWYgKGhpdCkgcmV0dXJuIGhpdDsKICAgICAgaWYgKHJlcS5tb2RlID09PSAnbmF2aWdhdGUnKSB7CiAgICAgICAgY29uc3Qgb2ZmID0gYXdhaXQgY2FjaGVzLm1hdGNoKE9GRkxJTkUpOwogICAgICAgIGlmIChvZmYpIHJldHVybiBvZmY7CiAgICAgIH0KICAgICAgdGhyb3cgZXJyOwogICAgfQogIH0pKCkpOwp9KTsK" }
};
var CDN_ASSETS = new Set(["/admin-pwa.js","/admin.js","/app.js","/img/admin-apple-touch-180.png","/img/admin-favicon-16.png","/img/admin-favicon-32.png","/img/admin-favicon-48.png","/img/admin-icon-192.png","/img/admin-icon-512.png","/img/apple-touch-icon.png","/img/bg-portrait.webp","/img/bg-poster.webp","/img/bg-video.mp4","/img/bg.webp","/img/favicon-16.png","/img/favicon-32.png","/img/favicon-48.png","/img/favicon.ico","/img/icon-192.png","/img/icon-512.png","/img/install/chrome-android-install.png","/img/install/chrome-desktop-install.png","/img/install/chrome-menu.png","/img/install/dots.png","/img/install/homeadd.png","/img/install/install.png","/img/install/ios-addhome.png","/img/install/ios-dots.png","/img/install/ios-share.png","/img/install/share.png","/img/plate-guide.jpg","/style.css","/vendor/fonts/cairo-39475a8b.woff2","/vendor/fonts/cairo-93eb7989.woff2","/vendor/fonts/cairo-e0637723.woff2","/vendor/fonts/cairo.css","/vendor/leaflet/images/layers-2x.png","/vendor/leaflet/images/layers.png","/vendor/leaflet/images/marker-icon-2x.png","/vendor/leaflet/images/marker-icon.png","/vendor/leaflet/images/marker-shadow.png","/vendor/leaflet/leaflet.css","/vendor/leaflet/leaflet.js","/vendor/qrcode.js","/vendor/xlsx.full.min.js"]);

// edge/express.ts
var Res = class {
  static {
    __name(this, "Res");
  }
  statusCode = 200;
  headers = {};
  body = null;
  kind = "json";
  status(n) {
    this.statusCode = n;
    return this;
  }
  setHeader(k, v2) {
    this.headers[k.toLowerCase()] = v2;
    return this;
  }
  send(o) {
    this.body = typeof o === "string" ? o : JSON.stringify(o);
    if (!this.headers["content-type"]) this.headers["content-type"] = "text/plain; charset=utf-8";
    this.kind = "text";
    return this;
  }
  json(o) {
    this.headers["content-type"] = "application/json; charset=utf-8";
    this.body = JSON.stringify(o);
    this.kind = "json";
    return this;
  }
  sendFile(p2) {
    const name = "/" + String(p2).split("/").pop();
    const f = STATIC[name];
    if (!f) {
      this.statusCode = 404;
      this.body = "not found";
      this.kind = "text";
      return this;
    }
    this.headers["content-type"] = f.t;
    this.headers["cache-control"] = "public, max-age=300";
    this.body = Uint8Array.from(atob(f.b), (c) => c.charCodeAt(0));
    this.kind = "bin";
    return this;
  }
  toResponse() {
    const h = new Headers(this.headers);
    let b = this.body;
    if (this.kind === "json" && b === null) {
      b = "{}";
    }
    return new Response(b, { status: this.statusCode, headers: h });
  }
};
function match(route, path) {
  if (route === path) return {};
  const r = route.split("/"), p2 = path.split("/");
  if (r.length !== p2.length) return null;
  const params = {};
  for (let i = 0; i < r.length; i++) {
    if (r[i].startsWith(":")) params[r[i].slice(1)] = decodeURIComponent(p2[i]);
    else if (r[i] !== p2[i]) return null;
  }
  return params;
}
__name(match, "match");
function express() {
  const layers = [];
  const app2 = { layers };
  app2.disable = () => app2;
  app2.set = () => app2;
  app2.use = (a2, b) => {
    if (typeof a2 === "string") layers.push({ type: "mw", prefix: a2, fn: b });
    else layers.push({ type: "mw", prefix: "", fn: a2 });
    return app2;
  };
  for (const m2 of ["get", "post", "patch", "put", "delete"]) {
    app2[m2] = (path, ...hs) => {
      for (const p2 of Array.isArray(path) ? path : [path]) layers.push({ type: "route", method: m2, path: p2, hs });
      return app2;
    };
  }
  app2.handle = async (request) => {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";
    let body = {};
    if (request.method !== "GET" && request.method !== "HEAD") {
      const ct = request.headers.get("content-type") || "";
      const len = Number(request.headers.get("content-length") || 0);
      if (len > 25e5) {
        return new Response(JSON.stringify({ error: "\u0627\u0644\u0637\u0644\u0628 \u0643\u0628\u064A\u0631 \u0623\u0648\u064A" }), { status: 413, headers: { "content-type": "application/json; charset=utf-8" } });
      }
      const txt = await request.text();
      if (txt && ct.includes("json")) {
        try {
          body = JSON.parse(txt);
        } catch {
          body = {};
        }
      } else if (txt) body = Object.fromEntries(new URLSearchParams(txt));
    }
    const req = {
      method: request.method.toLowerCase(),
      path,
      url: url.pathname + url.search,
      headers: Object.fromEntries(request.headers),
      query: Object.fromEntries(url.searchParams),
      body,
      params: {},
      ip: request.headers.get("x-forwarded-for")?.split(",")[0].trim() || request.headers.get("cf-connecting-ip") || "0.0.0.0"
    };
    const res = new Res();
    const run = /* @__PURE__ */ __name(async (hs) => {
      let i = 0;
      const step = /* @__PURE__ */ __name(async () => {
        if (i >= hs.length) return;
        const h = hs[i++];
        if (h.length >= 3) {
          await new Promise((resolve, reject) => {
            let done = false;
            const nx = /* @__PURE__ */ __name((err) => {
              if (done) return;
              done = true;
              err ? reject(err) : resolve();
            }, "nx");
            try {
              const r = h(req, res, nx);
              if (r && r.then) r.then(() => {
                if (!done && res.body !== null) {
                  done = true;
                  resolve();
                }
              }).catch(reject);
              else if (!done && res.body !== null) {
                done = true;
                resolve();
              }
            } catch (e) {
              reject(e);
            }
          });
        } else {
          await h(req, res);
        }
        if (res.body !== null) return;
        await step();
      }, "step");
      await step();
    }, "run");
    for (const L of layers) {
      if (L.type === "mw") {
        if (L.prefix && !(path === L.prefix || path.startsWith(L.prefix + "/"))) continue;
        await run([L.fn]);
        if (res.body !== null) return res.toResponse();
      } else {
        if (L.method !== req.method) continue;
        const params = match(L.path, path);
        if (!params) continue;
        req.params = params;
        await run(L.hs);
        return res.toResponse();
      }
    }
    res.status(404);
    res.headers["content-type"] = "text/plain; charset=utf-8";
    res.body = "Not found";
    res.kind = "text";
    return res.toResponse();
  };
  return app2;
}
__name(express, "express");
express.json = (_o) => (req, _res, next) => next();

// node_modules/@neondatabase/serverless/index.mjs
var io = Object.create;
var Ce = Object.defineProperty;
var so = Object.getOwnPropertyDescriptor;
var oo = Object.getOwnPropertyNames;
var ao = Object.getPrototypeOf;
var uo = Object.prototype.hasOwnProperty;
var co = /* @__PURE__ */ __name((r, e, t) => e in r ? Ce(r, e, { enumerable: true, configurable: true, writable: true, value: t }) : r[e] = t, "co");
var a = /* @__PURE__ */ __name((r, e) => Ce(r, "name", { value: e, configurable: true }), "a");
var z = /* @__PURE__ */ __name((r, e) => () => (r && (e = r(r = 0)), e), "z");
var I = /* @__PURE__ */ __name((r, e) => () => (e || r((e = { exports: {} }).exports, e), e.exports), "I");
var se = /* @__PURE__ */ __name((r, e) => {
  for (var t in e)
    Ce(r, t, { get: e[t], enumerable: true });
}, "se");
var Tn = /* @__PURE__ */ __name((r, e, t, n) => {
  if (e && typeof e == "object" || typeof e == "function") for (let i of oo(e)) !uo.call(r, i) && i !== t && Ce(r, i, { get: /* @__PURE__ */ __name(() => e[i], "get"), enumerable: !(n = so(e, i)) || n.enumerable });
  return r;
}, "Tn");
var Te = /* @__PURE__ */ __name((r, e, t) => (t = r != null ? io(ao(r)) : {}, Tn(e || !r || !r.__esModule ? Ce(t, "default", {
  value: r,
  enumerable: true
}) : t, r)), "Te");
var O = /* @__PURE__ */ __name((r) => Tn(Ce({}, "__esModule", { value: true }), r), "O");
var _ = /* @__PURE__ */ __name((r, e, t) => co(r, typeof e != "symbol" ? e + "" : e, t), "_");
var Bn = I((st) => {
  "use strict";
  p();
  st.byteLength = lo;
  st.toByteArray = po;
  st.fromByteArray = go;
  var ae = [], re = [], ho = typeof Uint8Array < "u" ? Uint8Array : Array, Rt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  for (Ee = 0, In = Rt.length; Ee < In; ++Ee)
    ae[Ee] = Rt[Ee], re[Rt.charCodeAt(Ee)] = Ee;
  var Ee, In;
  re[45] = 62;
  re[95] = 63;
  function Pn(r) {
    var e = r.length;
    if (e % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var t = r.indexOf("=");
    t === -1 && (t = e);
    var n = t === e ? 0 : 4 - t % 4;
    return [t, n];
  }
  __name(Pn, "Pn");
  a(
    Pn,
    "getLens"
  );
  function lo(r) {
    var e = Pn(r), t = e[0], n = e[1];
    return (t + n) * 3 / 4 - n;
  }
  __name(lo, "lo");
  a(lo, "byteLength");
  function fo(r, e, t) {
    return (e + t) * 3 / 4 - t;
  }
  __name(fo, "fo");
  a(fo, "_byteLength");
  function po(r) {
    var e, t = Pn(r), n = t[0], i = t[1], s = new ho(fo(r, n, i)), o = 0, u = i > 0 ? n - 4 : n, c;
    for (c = 0; c < u; c += 4) e = re[r.charCodeAt(c)] << 18 | re[r.charCodeAt(c + 1)] << 12 | re[r.charCodeAt(c + 2)] << 6 | re[r.charCodeAt(c + 3)], s[o++] = e >> 16 & 255, s[o++] = e >> 8 & 255, s[o++] = e & 255;
    return i === 2 && (e = re[r.charCodeAt(c)] << 2 | re[r.charCodeAt(c + 1)] >> 4, s[o++] = e & 255), i === 1 && (e = re[r.charCodeAt(
      c
    )] << 10 | re[r.charCodeAt(c + 1)] << 4 | re[r.charCodeAt(c + 2)] >> 2, s[o++] = e >> 8 & 255, s[o++] = e & 255), s;
  }
  __name(po, "po");
  a(po, "toByteArray");
  function yo(r) {
    return ae[r >> 18 & 63] + ae[r >> 12 & 63] + ae[r >> 6 & 63] + ae[r & 63];
  }
  __name(yo, "yo");
  a(yo, "tripletToBase64");
  function mo(r, e, t) {
    for (var n, i = [], s = e; s < t; s += 3) n = (r[s] << 16 & 16711680) + (r[s + 1] << 8 & 65280) + (r[s + 2] & 255), i.push(yo(n));
    return i.join(
      ""
    );
  }
  __name(mo, "mo");
  a(mo, "encodeChunk");
  function go(r) {
    for (var e, t = r.length, n = t % 3, i = [], s = 16383, o = 0, u = t - n; o < u; o += s) i.push(mo(r, o, o + s > u ? u : o + s));
    return n === 1 ? (e = r[t - 1], i.push(ae[e >> 2] + ae[e << 4 & 63] + "==")) : n === 2 && (e = (r[t - 2] << 8) + r[t - 1], i.push(ae[e >> 10] + ae[e >> 4 & 63] + ae[e << 2 & 63] + "=")), i.join("");
  }
  __name(go, "go");
  a(go, "fromByteArray");
});
var Ln = I((Ft) => {
  p();
  Ft.read = function(r, e, t, n, i) {
    var s, o, u = i * 8 - n - 1, c = (1 << u) - 1, h = c >> 1, l = -7, d = t ? i - 1 : 0, b = t ? -1 : 1, C = r[e + d];
    for (d += b, s = C & (1 << -l) - 1, C >>= -l, l += u; l > 0; s = s * 256 + r[e + d], d += b, l -= 8) ;
    for (o = s & (1 << -l) - 1, s >>= -l, l += n; l > 0; o = o * 256 + r[e + d], d += b, l -= 8) ;
    if (s === 0) s = 1 - h;
    else {
      if (s === c) return o ? NaN : (C ? -1 : 1) * (1 / 0);
      o = o + Math.pow(2, n), s = s - h;
    }
    return (C ? -1 : 1) * o * Math.pow(2, s - n);
  };
  Ft.write = function(r, e, t, n, i, s) {
    var o, u, c, h = s * 8 - i - 1, l = (1 << h) - 1, d = l >> 1, b = i === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, C = n ? 0 : s - 1, B = n ? 1 : -1, Q = e < 0 || e === 0 && 1 / e < 0 ? 1 : 0;
    for (e = Math.abs(e), isNaN(e) || e === 1 / 0 ? (u = isNaN(e) ? 1 : 0, o = l) : (o = Math.floor(Math.log(e) / Math.LN2), e * (c = Math.pow(2, -o)) < 1 && (o--, c *= 2), o + d >= 1 ? e += b / c : e += b * Math.pow(2, 1 - d), e * c >= 2 && (o++, c /= 2), o + d >= l ? (u = 0, o = l) : o + d >= 1 ? (u = (e * c - 1) * Math.pow(
      2,
      i
    ), o = o + d) : (u = e * Math.pow(2, d - 1) * Math.pow(2, i), o = 0)); i >= 8; r[t + C] = u & 255, C += B, u /= 256, i -= 8) ;
    for (o = o << i | u, h += i; h > 0; r[t + C] = o & 255, C += B, o /= 256, h -= 8) ;
    r[t + C - B] |= Q * 128;
  };
});
var Kn = I((Le) => {
  "use strict";
  p();
  var Mt = Bn(), Pe = Ln(), Rn = typeof Symbol == "function" && typeof Symbol.for == "function" ? /* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom") : null;
  Le.Buffer = f;
  Le.SlowBuffer = vo;
  Le.INSPECT_MAX_BYTES = 50;
  var ot = 2147483647;
  Le.kMaxLength = ot;
  f.TYPED_ARRAY_SUPPORT = wo();
  !f.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
  function wo() {
    try {
      let r = new Uint8Array(1), e = { foo: a(function() {
        return 42;
      }, "foo") };
      return Object.setPrototypeOf(e, Uint8Array.prototype), Object.setPrototypeOf(
        r,
        e
      ), r.foo() === 42;
    } catch {
      return false;
    }
  }
  __name(wo, "wo");
  a(wo, "typedArraySupport");
  Object.defineProperty(
    f.prototype,
    "parent",
    { enumerable: true, get: a(function() {
      if (f.isBuffer(this)) return this.buffer;
    }, "get") }
  );
  Object.defineProperty(f.prototype, "offset", { enumerable: true, get: a(
    function() {
      if (f.isBuffer(this)) return this.byteOffset;
    },
    "get"
  ) });
  function le(r) {
    if (r > ot) throw new RangeError('The value "' + r + '" is invalid for option "size"');
    let e = new Uint8Array(
      r
    );
    return Object.setPrototypeOf(e, f.prototype), e;
  }
  __name(le, "le");
  a(le, "createBuffer");
  function f(r, e, t) {
    if (typeof r == "number") {
      if (typeof e == "string") throw new TypeError('The "string" argument must be of type string. Received type number');
      return Ot(r);
    }
    return kn(
      r,
      e,
      t
    );
  }
  __name(f, "f");
  a(f, "Buffer");
  f.poolSize = 8192;
  function kn(r, e, t) {
    if (typeof r == "string") return So(
      r,
      e
    );
    if (ArrayBuffer.isView(r)) return xo(r);
    if (r == null) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof r);
    if (ue(r, ArrayBuffer) || r && ue(r.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (ue(r, SharedArrayBuffer) || r && ue(r.buffer, SharedArrayBuffer)))
      return kt(r, e, t);
    if (typeof r == "number") throw new TypeError('The "value" argument must not be of type number. Received type number');
    let n = r.valueOf && r.valueOf();
    if (n != null && n !== r) return f.from(n, e, t);
    let i = Eo(r);
    if (i) return i;
    if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof r[Symbol.toPrimitive] == "function") return f.from(r[Symbol.toPrimitive]("string"), e, t);
    throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof r);
  }
  __name(kn, "kn");
  a(kn, "from");
  f.from = function(r, e, t) {
    return kn(r, e, t);
  };
  Object.setPrototypeOf(f.prototype, Uint8Array.prototype);
  Object.setPrototypeOf(
    f,
    Uint8Array
  );
  function Un(r) {
    if (typeof r != "number") throw new TypeError('"size" argument must be of type number');
    if (r < 0) throw new RangeError('The value "' + r + '" is invalid for option "size"');
  }
  __name(Un, "Un");
  a(Un, "assertSize");
  function bo(r, e, t) {
    return Un(r), r <= 0 ? le(r) : e !== void 0 ? typeof t == "string" ? le(r).fill(e, t) : le(r).fill(e) : le(r);
  }
  __name(bo, "bo");
  a(
    bo,
    "alloc"
  );
  f.alloc = function(r, e, t) {
    return bo(r, e, t);
  };
  function Ot(r) {
    return Un(r), le(
      r < 0 ? 0 : Nt(r) | 0
    );
  }
  __name(Ot, "Ot");
  a(Ot, "allocUnsafe");
  f.allocUnsafe = function(r) {
    return Ot(r);
  };
  f.allocUnsafeSlow = function(r) {
    return Ot(r);
  };
  function So(r, e) {
    if ((typeof e != "string" || e === "") && (e = "utf8"), !f.isEncoding(e)) throw new TypeError("Unknown encoding: " + e);
    let t = On(r, e) | 0, n = le(t), i = n.write(r, e);
    return i !== t && (n = n.slice(0, i)), n;
  }
  __name(So, "So");
  a(So, "fromString");
  function Dt(r) {
    let e = r.length < 0 ? 0 : Nt(r.length) | 0, t = le(e);
    for (let n = 0; n < e; n += 1) t[n] = r[n] & 255;
    return t;
  }
  __name(Dt, "Dt");
  a(Dt, "fromArrayLike");
  function xo(r) {
    if (ue(r, Uint8Array)) {
      let e = new Uint8Array(r);
      return kt(e.buffer, e.byteOffset, e.byteLength);
    }
    return Dt(r);
  }
  __name(xo, "xo");
  a(xo, "fromArrayView");
  function kt(r, e, t) {
    if (e < 0 || r.byteLength < e) throw new RangeError('"offset" is outside of buffer bounds');
    if (r.byteLength < e + (t || 0)) throw new RangeError('"length" is outside of buffer bounds');
    let n;
    return e === void 0 && t === void 0 ? n = new Uint8Array(
      r
    ) : t === void 0 ? n = new Uint8Array(r, e) : n = new Uint8Array(r, e, t), Object.setPrototypeOf(
      n,
      f.prototype
    ), n;
  }
  __name(kt, "kt");
  a(kt, "fromArrayBuffer");
  function Eo(r) {
    if (f.isBuffer(r)) {
      let e = Nt(
        r.length
      ) | 0, t = le(e);
      return t.length === 0 || r.copy(t, 0, 0, e), t;
    }
    if (r.length !== void 0)
      return typeof r.length != "number" || Qt(r.length) ? le(0) : Dt(r);
    if (r.type === "Buffer" && Array.isArray(r.data)) return Dt(r.data);
  }
  __name(Eo, "Eo");
  a(Eo, "fromObject");
  function Nt(r) {
    if (r >= ot) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + ot.toString(16) + " bytes");
    return r | 0;
  }
  __name(Nt, "Nt");
  a(Nt, "checked");
  function vo(r) {
    return +r != r && (r = 0), f.alloc(+r);
  }
  __name(vo, "vo");
  a(vo, "SlowBuffer");
  f.isBuffer = a(function(e) {
    return e != null && e._isBuffer === true && e !== f.prototype;
  }, "isBuffer");
  f.compare = a(function(e, t) {
    if (ue(e, Uint8Array) && (e = f.from(e, e.offset, e.byteLength)), ue(t, Uint8Array) && (t = f.from(t, t.offset, t.byteLength)), !f.isBuffer(e) || !f.isBuffer(t)) throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
    if (e === t) return 0;
    let n = e.length, i = t.length;
    for (let s = 0, o = Math.min(n, i); s < o; ++s) if (e[s] !== t[s]) {
      n = e[s], i = t[s];
      break;
    }
    return n < i ? -1 : i < n ? 1 : 0;
  }, "compare");
  f.isEncoding = a(function(e) {
    switch (String(e).toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "latin1":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return true;
      default:
        return false;
    }
  }, "isEncoding");
  f.concat = a(function(e, t) {
    if (!Array.isArray(e)) throw new TypeError('"list" argument must be an Array of Buffers');
    if (e.length === 0) return f.alloc(0);
    let n;
    if (t === void 0) for (t = 0, n = 0; n < e.length; ++n) t += e[n].length;
    let i = f.allocUnsafe(t), s = 0;
    for (n = 0; n < e.length; ++n) {
      let o = e[n];
      if (ue(o, Uint8Array)) s + o.length > i.length ? (f.isBuffer(
        o
      ) || (o = f.from(o)), o.copy(i, s)) : Uint8Array.prototype.set.call(i, o, s);
      else if (f.isBuffer(
        o
      )) o.copy(i, s);
      else throw new TypeError('"list" argument must be an Array of Buffers');
      s += o.length;
    }
    return i;
  }, "concat");
  function On(r, e) {
    if (f.isBuffer(r)) return r.length;
    if (ArrayBuffer.isView(r) || ue(r, ArrayBuffer)) return r.byteLength;
    if (typeof r != "string") throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof r);
    let t = r.length, n = arguments.length > 2 && arguments[2] === true;
    if (!n && t === 0) return 0;
    let i = false;
    for (; ; ) switch (e) {
      case "ascii":
      case "latin1":
      case "binary":
        return t;
      case "utf8":
      case "utf-8":
        return Ut(r).length;
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return t * 2;
      case "hex":
        return t >>> 1;
      case "base64":
        return Vn(r).length;
      default:
        if (i) return n ? -1 : Ut(r).length;
        e = ("" + e).toLowerCase(), i = true;
    }
  }
  __name(On, "On");
  a(On, "byteLength");
  f.byteLength = On;
  function _o(r, e, t) {
    let n = false;
    if ((e === void 0 || e < 0) && (e = 0), e > this.length || ((t === void 0 || t > this.length) && (t = this.length), t <= 0) || (t >>>= 0, e >>>= 0, t <= e)) return "";
    for (r || (r = "utf8"); ; ) switch (r) {
      case "hex":
        return Mo(
          this,
          e,
          t
        );
      case "utf8":
      case "utf-8":
        return qn(this, e, t);
      case "ascii":
        return Ro(
          this,
          e,
          t
        );
      case "latin1":
      case "binary":
        return Fo(this, e, t);
      case "base64":
        return Bo(
          this,
          e,
          t
        );
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return Do(this, e, t);
      default:
        if (n) throw new TypeError("Unknown encoding: " + r);
        r = (r + "").toLowerCase(), n = true;
    }
  }
  __name(_o, "_o");
  a(
    _o,
    "slowToString"
  );
  f.prototype._isBuffer = true;
  function ve(r, e, t) {
    let n = r[e];
    r[e] = r[t], r[t] = n;
  }
  __name(ve, "ve");
  a(ve, "swap");
  f.prototype.swap16 = a(function() {
    let e = this.length;
    if (e % 2 !== 0)
      throw new RangeError("Buffer size must be a multiple of 16-bits");
    for (let t = 0; t < e; t += 2) ve(this, t, t + 1);
    return this;
  }, "swap16");
  f.prototype.swap32 = a(function() {
    let e = this.length;
    if (e % 4 !== 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (let t = 0; t < e; t += 4) ve(this, t, t + 3), ve(this, t + 1, t + 2);
    return this;
  }, "swap32");
  f.prototype.swap64 = a(function() {
    let e = this.length;
    if (e % 8 !== 0) throw new RangeError(
      "Buffer size must be a multiple of 64-bits"
    );
    for (let t = 0; t < e; t += 8) ve(this, t, t + 7), ve(this, t + 1, t + 6), ve(this, t + 2, t + 5), ve(this, t + 3, t + 4);
    return this;
  }, "swap64");
  f.prototype.toString = a(function() {
    let e = this.length;
    return e === 0 ? "" : arguments.length === 0 ? qn(
      this,
      0,
      e
    ) : _o.apply(this, arguments);
  }, "toString");
  f.prototype.toLocaleString = f.prototype.toString;
  f.prototype.equals = a(function(e) {
    if (!f.isBuffer(e)) throw new TypeError(
      "Argument must be a Buffer"
    );
    return this === e ? true : f.compare(this, e) === 0;
  }, "equals");
  f.prototype.inspect = a(function() {
    let e = "", t = Le.INSPECT_MAX_BYTES;
    return e = this.toString(
      "hex",
      0,
      t
    ).replace(/(.{2})/g, "$1 ").trim(), this.length > t && (e += " ... "), "<Buffer " + e + ">";
  }, "inspect");
  Rn && (f.prototype[Rn] = f.prototype.inspect);
  f.prototype.compare = a(function(e, t, n, i, s) {
    if (ue(e, Uint8Array) && (e = f.from(e, e.offset, e.byteLength)), !f.isBuffer(e)) throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof e);
    if (t === void 0 && (t = 0), n === void 0 && (n = e ? e.length : 0), i === void 0 && (i = 0), s === void 0 && (s = this.length), t < 0 || n > e.length || i < 0 || s > this.length) throw new RangeError("out of range index");
    if (i >= s && t >= n) return 0;
    if (i >= s) return -1;
    if (t >= n) return 1;
    if (t >>>= 0, n >>>= 0, i >>>= 0, s >>>= 0, this === e) return 0;
    let o = s - i, u = n - t, c = Math.min(o, u), h = this.slice(i, s), l = e.slice(t, n);
    for (let d = 0; d < c; ++d)
      if (h[d] !== l[d]) {
        o = h[d], u = l[d];
        break;
      }
    return o < u ? -1 : u < o ? 1 : 0;
  }, "compare");
  function Nn(r, e, t, n, i) {
    if (r.length === 0) return -1;
    if (typeof t == "string" ? (n = t, t = 0) : t > 2147483647 ? t = 2147483647 : t < -2147483648 && (t = -2147483648), t = +t, Qt(t) && (t = i ? 0 : r.length - 1), t < 0 && (t = r.length + t), t >= r.length) {
      if (i) return -1;
      t = r.length - 1;
    } else if (t < 0) if (i) t = 0;
    else return -1;
    if (typeof e == "string" && (e = f.from(e, n)), f.isBuffer(e)) return e.length === 0 ? -1 : Fn(r, e, t, n, i);
    if (typeof e == "number") return e = e & 255, typeof Uint8Array.prototype.indexOf == "function" ? i ? Uint8Array.prototype.indexOf.call(r, e, t) : Uint8Array.prototype.lastIndexOf.call(r, e, t) : Fn(
      r,
      [e],
      t,
      n,
      i
    );
    throw new TypeError("val must be string, number or Buffer");
  }
  __name(Nn, "Nn");
  a(Nn, "bidirectionalIndexOf");
  function Fn(r, e, t, n, i) {
    let s = 1, o = r.length, u = e.length;
    if (n !== void 0 && (n = String(n).toLowerCase(), n === "ucs2" || n === "ucs-2" || n === "utf16le" || n === "utf-16le")) {
      if (r.length < 2 || e.length < 2) return -1;
      s = 2, o /= 2, u /= 2, t /= 2;
    }
    function c(l, d) {
      return s === 1 ? l[d] : l.readUInt16BE(d * s);
    }
    __name(c, "c");
    a(c, "read");
    let h;
    if (i) {
      let l = -1;
      for (h = t; h < o; h++) if (c(r, h) === c(e, l === -1 ? 0 : h - l)) {
        if (l === -1 && (l = h), h - l + 1 === u) return l * s;
      } else l !== -1 && (h -= h - l), l = -1;
    } else for (t + u > o && (t = o - u), h = t; h >= 0; h--) {
      let l = true;
      for (let d = 0; d < u; d++)
        if (c(r, h + d) !== c(e, d)) {
          l = false;
          break;
        }
      if (l) return h;
    }
    return -1;
  }
  __name(Fn, "Fn");
  a(Fn, "arrayIndexOf");
  f.prototype.includes = a(function(e, t, n) {
    return this.indexOf(e, t, n) !== -1;
  }, "includes");
  f.prototype.indexOf = a(function(e, t, n) {
    return Nn(this, e, t, n, true);
  }, "indexOf");
  f.prototype.lastIndexOf = a(function(e, t, n) {
    return Nn(this, e, t, n, false);
  }, "lastIndexOf");
  function Ao(r, e, t, n) {
    t = Number(t) || 0;
    let i = r.length - t;
    n ? (n = Number(n), n > i && (n = i)) : n = i;
    let s = e.length;
    n > s / 2 && (n = s / 2);
    let o;
    for (o = 0; o < n; ++o) {
      let u = parseInt(e.substr(o * 2, 2), 16);
      if (Qt(u))
        return o;
      r[t + o] = u;
    }
    return o;
  }
  __name(Ao, "Ao");
  a(Ao, "hexWrite");
  function Co(r, e, t, n) {
    return at(Ut(
      e,
      r.length - t
    ), r, t, n);
  }
  __name(Co, "Co");
  a(Co, "utf8Write");
  function To(r, e, t, n) {
    return at(No(e), r, t, n);
  }
  __name(To, "To");
  a(To, "asciiWrite");
  function Io(r, e, t, n) {
    return at(Vn(e), r, t, n);
  }
  __name(Io, "Io");
  a(Io, "base64Write");
  function Po(r, e, t, n) {
    return at(qo(e, r.length - t), r, t, n);
  }
  __name(Po, "Po");
  a(Po, "ucs2Write");
  f.prototype.write = a(function(e, t, n, i) {
    if (t === void 0) i = "utf8", n = this.length, t = 0;
    else if (n === void 0 && typeof t == "string") i = t, n = this.length, t = 0;
    else if (isFinite(t)) t = t >>> 0, isFinite(n) ? (n = n >>> 0, i === void 0 && (i = "utf8")) : (i = n, n = void 0);
    else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
    let s = this.length - t;
    if ((n === void 0 || n > s) && (n = s), e.length > 0 && (n < 0 || t < 0) || t > this.length) throw new RangeError(
      "Attempt to write outside buffer bounds"
    );
    i || (i = "utf8");
    let o = false;
    for (; ; ) switch (i) {
      case "hex":
        return Ao(this, e, t, n);
      case "utf8":
      case "utf-8":
        return Co(this, e, t, n);
      case "ascii":
      case "latin1":
      case "binary":
        return To(this, e, t, n);
      case "base64":
        return Io(
          this,
          e,
          t,
          n
        );
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return Po(this, e, t, n);
      default:
        if (o) throw new TypeError("Unknown encoding: " + i);
        i = ("" + i).toLowerCase(), o = true;
    }
  }, "write");
  f.prototype.toJSON = a(function() {
    return { type: "Buffer", data: Array.prototype.slice.call(this._arr || this, 0) };
  }, "toJSON");
  function Bo(r, e, t) {
    return e === 0 && t === r.length ? Mt.fromByteArray(r) : Mt.fromByteArray(r.slice(e, t));
  }
  __name(Bo, "Bo");
  a(Bo, "base64Slice");
  function qn(r, e, t) {
    t = Math.min(r.length, t);
    let n = [], i = e;
    for (; i < t; ) {
      let s = r[i], o = null, u = s > 239 ? 4 : s > 223 ? 3 : s > 191 ? 2 : 1;
      if (i + u <= t) {
        let c, h, l, d;
        switch (u) {
          case 1:
            s < 128 && (o = s);
            break;
          case 2:
            c = r[i + 1], (c & 192) === 128 && (d = (s & 31) << 6 | c & 63, d > 127 && (o = d));
            break;
          case 3:
            c = r[i + 1], h = r[i + 2], (c & 192) === 128 && (h & 192) === 128 && (d = (s & 15) << 12 | (c & 63) << 6 | h & 63, d > 2047 && (d < 55296 || d > 57343) && (o = d));
            break;
          case 4:
            c = r[i + 1], h = r[i + 2], l = r[i + 3], (c & 192) === 128 && (h & 192) === 128 && (l & 192) === 128 && (d = (s & 15) << 18 | (c & 63) << 12 | (h & 63) << 6 | l & 63, d > 65535 && d < 1114112 && (o = d));
        }
      }
      o === null ? (o = 65533, u = 1) : o > 65535 && (o -= 65536, n.push(o >>> 10 & 1023 | 55296), o = 56320 | o & 1023), n.push(o), i += u;
    }
    return Lo(n);
  }
  __name(qn, "qn");
  a(qn, "utf8Slice");
  var Mn = 4096;
  function Lo(r) {
    let e = r.length;
    if (e <= Mn) return String.fromCharCode.apply(String, r);
    let t = "", n = 0;
    for (; n < e; ) t += String.fromCharCode.apply(String, r.slice(n, n += Mn));
    return t;
  }
  __name(Lo, "Lo");
  a(Lo, "decodeCodePointsArray");
  function Ro(r, e, t) {
    let n = "";
    t = Math.min(r.length, t);
    for (let i = e; i < t; ++i) n += String.fromCharCode(r[i] & 127);
    return n;
  }
  __name(Ro, "Ro");
  a(Ro, "asciiSlice");
  function Fo(r, e, t) {
    let n = "";
    t = Math.min(r.length, t);
    for (let i = e; i < t; ++i) n += String.fromCharCode(r[i]);
    return n;
  }
  __name(Fo, "Fo");
  a(Fo, "latin1Slice");
  function Mo(r, e, t) {
    let n = r.length;
    (!e || e < 0) && (e = 0), (!t || t < 0 || t > n) && (t = n);
    let i = "";
    for (let s = e; s < t; ++s) i += Qo[r[s]];
    return i;
  }
  __name(Mo, "Mo");
  a(Mo, "hexSlice");
  function Do(r, e, t) {
    let n = r.slice(e, t), i = "";
    for (let s = 0; s < n.length - 1; s += 2) i += String.fromCharCode(n[s] + n[s + 1] * 256);
    return i;
  }
  __name(Do, "Do");
  a(Do, "utf16leSlice");
  f.prototype.slice = a(function(e, t) {
    let n = this.length;
    e = ~~e, t = t === void 0 ? n : ~~t, e < 0 ? (e += n, e < 0 && (e = 0)) : e > n && (e = n), t < 0 ? (t += n, t < 0 && (t = 0)) : t > n && (t = n), t < e && (t = e);
    let i = this.subarray(
      e,
      t
    );
    return Object.setPrototypeOf(i, f.prototype), i;
  }, "slice");
  function N(r, e, t) {
    if (r % 1 !== 0 || r < 0) throw new RangeError("offset is not uint");
    if (r + e > t) throw new RangeError(
      "Trying to access beyond buffer length"
    );
  }
  __name(N, "N");
  a(N, "checkOffset");
  f.prototype.readUintLE = f.prototype.readUIntLE = a(function(e, t, n) {
    e = e >>> 0, t = t >>> 0, n || N(e, t, this.length);
    let i = this[e], s = 1, o = 0;
    for (; ++o < t && (s *= 256); ) i += this[e + o] * s;
    return i;
  }, "readUIntLE");
  f.prototype.readUintBE = f.prototype.readUIntBE = a(function(e, t, n) {
    e = e >>> 0, t = t >>> 0, n || N(e, t, this.length);
    let i = this[e + --t], s = 1;
    for (; t > 0 && (s *= 256); ) i += this[e + --t] * s;
    return i;
  }, "readUIntBE");
  f.prototype.readUint8 = f.prototype.readUInt8 = a(function(e, t) {
    return e = e >>> 0, t || N(e, 1, this.length), this[e];
  }, "readUInt8");
  f.prototype.readUint16LE = f.prototype.readUInt16LE = a(function(e, t) {
    return e = e >>> 0, t || N(e, 2, this.length), this[e] | this[e + 1] << 8;
  }, "readUInt16LE");
  f.prototype.readUint16BE = f.prototype.readUInt16BE = a(function(e, t) {
    return e = e >>> 0, t || N(e, 2, this.length), this[e] << 8 | this[e + 1];
  }, "readUInt16BE");
  f.prototype.readUint32LE = f.prototype.readUInt32LE = a(function(e, t) {
    return e = e >>> 0, t || N(e, 4, this.length), (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + this[e + 3] * 16777216;
  }, "readUInt32LE");
  f.prototype.readUint32BE = f.prototype.readUInt32BE = a(function(e, t) {
    return e = e >>> 0, t || N(e, 4, this.length), this[e] * 16777216 + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]);
  }, "readUInt32BE");
  f.prototype.readBigUInt64LE = me(a(function(e) {
    e = e >>> 0, Be(e, "offset");
    let t = this[e], n = this[e + 7];
    (t === void 0 || n === void 0) && We(e, this.length - 8);
    let i = t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24, s = this[++e] + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + n * 2 ** 24;
    return BigInt(i) + (BigInt(s) << BigInt(32));
  }, "readBigUInt64LE"));
  f.prototype.readBigUInt64BE = me(a(function(e) {
    e = e >>> 0, Be(e, "offset");
    let t = this[e], n = this[e + 7];
    (t === void 0 || n === void 0) && We(e, this.length - 8);
    let i = t * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e], s = this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n;
    return (BigInt(
      i
    ) << BigInt(32)) + BigInt(s);
  }, "readBigUInt64BE"));
  f.prototype.readIntLE = a(function(e, t, n) {
    e = e >>> 0, t = t >>> 0, n || N(e, t, this.length);
    let i = this[e], s = 1, o = 0;
    for (; ++o < t && (s *= 256); )
      i += this[e + o] * s;
    return s *= 128, i >= s && (i -= Math.pow(2, 8 * t)), i;
  }, "readIntLE");
  f.prototype.readIntBE = a(function(e, t, n) {
    e = e >>> 0, t = t >>> 0, n || N(e, t, this.length);
    let i = t, s = 1, o = this[e + --i];
    for (; i > 0 && (s *= 256); ) o += this[e + --i] * s;
    return s *= 128, o >= s && (o -= Math.pow(2, 8 * t)), o;
  }, "readIntBE");
  f.prototype.readInt8 = a(function(e, t) {
    return e = e >>> 0, t || N(e, 1, this.length), this[e] & 128 ? (255 - this[e] + 1) * -1 : this[e];
  }, "readInt8");
  f.prototype.readInt16LE = a(function(e, t) {
    e = e >>> 0, t || N(e, 2, this.length);
    let n = this[e] | this[e + 1] << 8;
    return n & 32768 ? n | 4294901760 : n;
  }, "readInt16LE");
  f.prototype.readInt16BE = a(
    function(e, t) {
      e = e >>> 0, t || N(e, 2, this.length);
      let n = this[e + 1] | this[e] << 8;
      return n & 32768 ? n | 4294901760 : n;
    },
    "readInt16BE"
  );
  f.prototype.readInt32LE = a(function(e, t) {
    return e = e >>> 0, t || N(e, 4, this.length), this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24;
  }, "readInt32LE");
  f.prototype.readInt32BE = a(function(e, t) {
    return e = e >>> 0, t || N(e, 4, this.length), this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3];
  }, "readInt32BE");
  f.prototype.readBigInt64LE = me(a(function(e) {
    e = e >>> 0, Be(e, "offset");
    let t = this[e], n = this[e + 7];
    (t === void 0 || n === void 0) && We(
      e,
      this.length - 8
    );
    let i = this[e + 4] + this[e + 5] * 2 ** 8 + this[e + 6] * 2 ** 16 + (n << 24);
    return (BigInt(
      i
    ) << BigInt(32)) + BigInt(t + this[++e] * 2 ** 8 + this[++e] * 2 ** 16 + this[++e] * 2 ** 24);
  }, "readBigInt64LE"));
  f.prototype.readBigInt64BE = me(a(function(e) {
    e = e >>> 0, Be(e, "offset");
    let t = this[e], n = this[e + 7];
    (t === void 0 || n === void 0) && We(e, this.length - 8);
    let i = (t << 24) + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + this[++e];
    return (BigInt(i) << BigInt(32)) + BigInt(
      this[++e] * 2 ** 24 + this[++e] * 2 ** 16 + this[++e] * 2 ** 8 + n
    );
  }, "readBigInt64BE"));
  f.prototype.readFloatLE = a(function(e, t) {
    return e = e >>> 0, t || N(e, 4, this.length), Pe.read(
      this,
      e,
      true,
      23,
      4
    );
  }, "readFloatLE");
  f.prototype.readFloatBE = a(function(e, t) {
    return e = e >>> 0, t || N(e, 4, this.length), Pe.read(this, e, false, 23, 4);
  }, "readFloatBE");
  f.prototype.readDoubleLE = a(function(e, t) {
    return e = e >>> 0, t || N(e, 8, this.length), Pe.read(this, e, true, 52, 8);
  }, "readDoubleLE");
  f.prototype.readDoubleBE = a(function(e, t) {
    return e = e >>> 0, t || N(e, 8, this.length), Pe.read(this, e, false, 52, 8);
  }, "readDoubleBE");
  function Y(r, e, t, n, i, s) {
    if (!f.isBuffer(
      r
    )) throw new TypeError('"buffer" argument must be a Buffer instance');
    if (e > i || e < s) throw new RangeError('"value" argument is out of bounds');
    if (t + n > r.length) throw new RangeError(
      "Index out of range"
    );
  }
  __name(Y, "Y");
  a(Y, "checkInt");
  f.prototype.writeUintLE = f.prototype.writeUIntLE = a(function(e, t, n, i) {
    if (e = +e, t = t >>> 0, n = n >>> 0, !i) {
      let u = Math.pow(2, 8 * n) - 1;
      Y(
        this,
        e,
        t,
        n,
        u,
        0
      );
    }
    let s = 1, o = 0;
    for (this[t] = e & 255; ++o < n && (s *= 256); ) this[t + o] = e / s & 255;
    return t + n;
  }, "writeUIntLE");
  f.prototype.writeUintBE = f.prototype.writeUIntBE = a(function(e, t, n, i) {
    if (e = +e, t = t >>> 0, n = n >>> 0, !i) {
      let u = Math.pow(2, 8 * n) - 1;
      Y(this, e, t, n, u, 0);
    }
    let s = n - 1, o = 1;
    for (this[t + s] = e & 255; --s >= 0 && (o *= 256); ) this[t + s] = e / o & 255;
    return t + n;
  }, "writeUIntBE");
  f.prototype.writeUint8 = f.prototype.writeUInt8 = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || Y(this, e, t, 1, 255, 0), this[t] = e & 255, t + 1;
  }, "writeUInt8");
  f.prototype.writeUint16LE = f.prototype.writeUInt16LE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || Y(
      this,
      e,
      t,
      2,
      65535,
      0
    ), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
  }, "writeUInt16LE");
  f.prototype.writeUint16BE = f.prototype.writeUInt16BE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || Y(
      this,
      e,
      t,
      2,
      65535,
      0
    ), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
  }, "writeUInt16BE");
  f.prototype.writeUint32LE = f.prototype.writeUInt32LE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || Y(
      this,
      e,
      t,
      4,
      4294967295,
      0
    ), this[t + 3] = e >>> 24, this[t + 2] = e >>> 16, this[t + 1] = e >>> 8, this[t] = e & 255, t + 4;
  }, "writeUInt32LE");
  f.prototype.writeUint32BE = f.prototype.writeUInt32BE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || Y(this, e, t, 4, 4294967295, 0), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
  }, "writeUInt32BE");
  function Qn(r, e, t, n, i) {
    $n(
      e,
      n,
      i,
      r,
      t,
      7
    );
    let s = Number(e & BigInt(4294967295));
    r[t++] = s, s = s >> 8, r[t++] = s, s = s >> 8, r[t++] = s, s = s >> 8, r[t++] = s;
    let o = Number(e >> BigInt(32) & BigInt(4294967295));
    return r[t++] = o, o = o >> 8, r[t++] = o, o = o >> 8, r[t++] = o, o = o >> 8, r[t++] = o, t;
  }
  __name(Qn, "Qn");
  a(Qn, "wrtBigUInt64LE");
  function jn(r, e, t, n, i) {
    $n(e, n, i, r, t, 7);
    let s = Number(e & BigInt(4294967295));
    r[t + 7] = s, s = s >> 8, r[t + 6] = s, s = s >> 8, r[t + 5] = s, s = s >> 8, r[t + 4] = s;
    let o = Number(e >> BigInt(32) & BigInt(4294967295));
    return r[t + 3] = o, o = o >> 8, r[t + 2] = o, o = o >> 8, r[t + 1] = o, o = o >> 8, r[t] = o, t + 8;
  }
  __name(jn, "jn");
  a(jn, "wrtBigUInt64BE");
  f.prototype.writeBigUInt64LE = me(a(function(e, t = 0) {
    return Qn(this, e, t, BigInt(0), BigInt(
      "0xffffffffffffffff"
    ));
  }, "writeBigUInt64LE"));
  f.prototype.writeBigUInt64BE = me(a(function(e, t = 0) {
    return jn(this, e, t, BigInt(0), BigInt("0xffffffffffffffff"));
  }, "writeBigUInt64BE"));
  f.prototype.writeIntLE = a(function(e, t, n, i) {
    if (e = +e, t = t >>> 0, !i) {
      let c = Math.pow(
        2,
        8 * n - 1
      );
      Y(this, e, t, n, c - 1, -c);
    }
    let s = 0, o = 1, u = 0;
    for (this[t] = e & 255; ++s < n && (o *= 256); ) e < 0 && u === 0 && this[t + s - 1] !== 0 && (u = 1), this[t + s] = (e / o >> 0) - u & 255;
    return t + n;
  }, "writeIntLE");
  f.prototype.writeIntBE = a(function(e, t, n, i) {
    if (e = +e, t = t >>> 0, !i) {
      let c = Math.pow(
        2,
        8 * n - 1
      );
      Y(this, e, t, n, c - 1, -c);
    }
    let s = n - 1, o = 1, u = 0;
    for (this[t + s] = e & 255; --s >= 0 && (o *= 256); ) e < 0 && u === 0 && this[t + s + 1] !== 0 && (u = 1), this[t + s] = (e / o >> 0) - u & 255;
    return t + n;
  }, "writeIntBE");
  f.prototype.writeInt8 = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || Y(
      this,
      e,
      t,
      1,
      127,
      -128
    ), e < 0 && (e = 255 + e + 1), this[t] = e & 255, t + 1;
  }, "writeInt8");
  f.prototype.writeInt16LE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || Y(this, e, t, 2, 32767, -32768), this[t] = e & 255, this[t + 1] = e >>> 8, t + 2;
  }, "writeInt16LE");
  f.prototype.writeInt16BE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || Y(this, e, t, 2, 32767, -32768), this[t] = e >>> 8, this[t + 1] = e & 255, t + 2;
  }, "writeInt16BE");
  f.prototype.writeInt32LE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || Y(this, e, t, 4, 2147483647, -2147483648), this[t] = e & 255, this[t + 1] = e >>> 8, this[t + 2] = e >>> 16, this[t + 3] = e >>> 24, t + 4;
  }, "writeInt32LE");
  f.prototype.writeInt32BE = a(function(e, t, n) {
    return e = +e, t = t >>> 0, n || Y(this, e, t, 4, 2147483647, -2147483648), e < 0 && (e = 4294967295 + e + 1), this[t] = e >>> 24, this[t + 1] = e >>> 16, this[t + 2] = e >>> 8, this[t + 3] = e & 255, t + 4;
  }, "writeInt32BE");
  f.prototype.writeBigInt64LE = me(a(function(e, t = 0) {
    return Qn(this, e, t, -BigInt(
      "0x8000000000000000"
    ), BigInt("0x7fffffffffffffff"));
  }, "writeBigInt64LE"));
  f.prototype.writeBigInt64BE = me(a(function(e, t = 0) {
    return jn(this, e, t, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
  }, "writeBigInt64BE"));
  function Wn(r, e, t, n, i, s) {
    if (t + n > r.length) throw new RangeError("Index out of range");
    if (t < 0) throw new RangeError(
      "Index out of range"
    );
  }
  __name(Wn, "Wn");
  a(Wn, "checkIEEE754");
  function Hn(r, e, t, n, i) {
    return e = +e, t = t >>> 0, i || Wn(r, e, t, 4, 34028234663852886e22, -34028234663852886e22), Pe.write(
      r,
      e,
      t,
      n,
      23,
      4
    ), t + 4;
  }
  __name(Hn, "Hn");
  a(Hn, "writeFloat");
  f.prototype.writeFloatLE = a(function(e, t, n) {
    return Hn(
      this,
      e,
      t,
      true,
      n
    );
  }, "writeFloatLE");
  f.prototype.writeFloatBE = a(function(e, t, n) {
    return Hn(
      this,
      e,
      t,
      false,
      n
    );
  }, "writeFloatBE");
  function Gn(r, e, t, n, i) {
    return e = +e, t = t >>> 0, i || Wn(
      r,
      e,
      t,
      8,
      17976931348623157e292,
      -17976931348623157e292
    ), Pe.write(r, e, t, n, 52, 8), t + 8;
  }
  __name(Gn, "Gn");
  a(Gn, "writeDouble");
  f.prototype.writeDoubleLE = a(function(e, t, n) {
    return Gn(
      this,
      e,
      t,
      true,
      n
    );
  }, "writeDoubleLE");
  f.prototype.writeDoubleBE = a(function(e, t, n) {
    return Gn(
      this,
      e,
      t,
      false,
      n
    );
  }, "writeDoubleBE");
  f.prototype.copy = a(function(e, t, n, i) {
    if (!f.isBuffer(
      e
    )) throw new TypeError("argument should be a Buffer");
    if (n || (n = 0), !i && i !== 0 && (i = this.length), t >= e.length && (t = e.length), t || (t = 0), i > 0 && i < n && (i = n), i === n || e.length === 0 || this.length === 0) return 0;
    if (t < 0) throw new RangeError("targetStart out of bounds");
    if (n < 0 || n >= this.length) throw new RangeError("Index out of range");
    if (i < 0) throw new RangeError(
      "sourceEnd out of bounds"
    );
    i > this.length && (i = this.length), e.length - t < i - n && (i = e.length - t + n);
    let s = i - n;
    return this === e && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(t, n, i) : Uint8Array.prototype.set.call(e, this.subarray(n, i), t), s;
  }, "copy");
  f.prototype.fill = a(function(e, t, n, i) {
    if (typeof e == "string") {
      if (typeof t == "string" ? (i = t, t = 0, n = this.length) : typeof n == "string" && (i = n, n = this.length), i !== void 0 && typeof i != "string") throw new TypeError("encoding must be a string");
      if (typeof i == "string" && !f.isEncoding(i)) throw new TypeError("Unknown encoding: " + i);
      if (e.length === 1) {
        let o = e.charCodeAt(0);
        (i === "utf8" && o < 128 || i === "latin1") && (e = o);
      }
    } else typeof e == "number" ? e = e & 255 : typeof e == "boolean" && (e = Number(e));
    if (t < 0 || this.length < t || this.length < n) throw new RangeError("Out of range index");
    if (n <= t) return this;
    t = t >>> 0, n = n === void 0 ? this.length : n >>> 0, e || (e = 0);
    let s;
    if (typeof e == "number") for (s = t; s < n; ++s)
      this[s] = e;
    else {
      let o = f.isBuffer(e) ? e : f.from(e, i), u = o.length;
      if (u === 0) throw new TypeError(
        'The value "' + e + '" is invalid for argument "value"'
      );
      for (s = 0; s < n - t; ++s) this[s + t] = o[s % u];
    }
    return this;
  }, "fill");
  var Ie = {};
  function qt(r, e, t) {
    var n;
    Ie[r] = (n = class extends t {
      static {
        __name(this, "n");
      }
      constructor() {
        super(), Object.defineProperty(this, "message", {
          value: e.apply(this, arguments),
          writable: true,
          configurable: true
        }), this.name = `${this.name} [${r}]`, this.stack, delete this.name;
      }
      get code() {
        return r;
      }
      set code(s) {
        Object.defineProperty(this, "code", {
          configurable: true,
          enumerable: true,
          value: s,
          writable: true
        });
      }
      toString() {
        return `${this.name} [${r}]: ${this.message}`;
      }
    }, a(n, "NodeError"), n);
  }
  __name(qt, "qt");
  a(qt, "E");
  qt("ERR_BUFFER_OUT_OF_BOUNDS", function(r) {
    return r ? `${r} is outside of buffer bounds` : "Attempt to access memory outside buffer bounds";
  }, RangeError);
  qt("ERR_INVALID_ARG_TYPE", function(r, e) {
    return `The "${r}" argument must be of type number. Received type ${typeof e}`;
  }, TypeError);
  qt("ERR_OUT_OF_RANGE", function(r, e, t) {
    let n = `The value of "${r}" is out of range.`, i = t;
    return Number.isInteger(t) && Math.abs(t) > 2 ** 32 ? i = Dn(String(t)) : typeof t == "bigint" && (i = String(t), (t > BigInt(2) ** BigInt(32) || t < -(BigInt(2) ** BigInt(32))) && (i = Dn(i)), i += "n"), n += ` It must be ${e}. Received ${i}`, n;
  }, RangeError);
  function Dn(r) {
    let e = "", t = r.length, n = r[0] === "-" ? 1 : 0;
    for (; t >= n + 4; t -= 3) e = `_${r.slice(t - 3, t)}${e}`;
    return `${r.slice(
      0,
      t
    )}${e}`;
  }
  __name(Dn, "Dn");
  a(Dn, "addNumericalSeparator");
  function ko(r, e, t) {
    Be(e, "offset"), (r[e] === void 0 || r[e + t] === void 0) && We(e, r.length - (t + 1));
  }
  __name(ko, "ko");
  a(ko, "checkBounds");
  function $n(r, e, t, n, i, s) {
    if (r > t || r < e) {
      let o = typeof e == "bigint" ? "n" : "", u;
      throw s > 3 ? e === 0 || e === BigInt(0) ? u = `>= 0${o} and < 2${o} ** ${(s + 1) * 8}${o}` : u = `>= -(2${o} ** ${(s + 1) * 8 - 1}${o}) and < 2 ** ${(s + 1) * 8 - 1}${o}` : u = `>= ${e}${o} and <= ${t}${o}`, new Ie.ERR_OUT_OF_RANGE(
        "value",
        u,
        r
      );
    }
    ko(n, i, s);
  }
  __name($n, "$n");
  a($n, "checkIntBI");
  function Be(r, e) {
    if (typeof r != "number")
      throw new Ie.ERR_INVALID_ARG_TYPE(e, "number", r);
  }
  __name(Be, "Be");
  a(Be, "validateNumber");
  function We(r, e, t) {
    throw Math.floor(r) !== r ? (Be(r, t), new Ie.ERR_OUT_OF_RANGE(
      t || "offset",
      "an integer",
      r
    )) : e < 0 ? new Ie.ERR_BUFFER_OUT_OF_BOUNDS() : new Ie.ERR_OUT_OF_RANGE(t || "offset", `>= ${t ? 1 : 0} and <= ${e}`, r);
  }
  __name(We, "We");
  a(We, "boundsError");
  var Uo = /[^+/0-9A-Za-z-_]/g;
  function Oo(r) {
    if (r = r.split("=")[0], r = r.trim().replace(Uo, ""), r.length < 2) return "";
    for (; r.length % 4 !== 0; ) r = r + "=";
    return r;
  }
  __name(Oo, "Oo");
  a(Oo, "base64clean");
  function Ut(r, e) {
    e = e || 1 / 0;
    let t, n = r.length, i = null, s = [];
    for (let o = 0; o < n; ++o) {
      if (t = r.charCodeAt(o), t > 55295 && t < 57344) {
        if (!i) {
          if (t > 56319) {
            (e -= 3) > -1 && s.push(239, 191, 189);
            continue;
          } else if (o + 1 === n) {
            (e -= 3) > -1 && s.push(239, 191, 189);
            continue;
          }
          i = t;
          continue;
        }
        if (t < 56320) {
          (e -= 3) > -1 && s.push(
            239,
            191,
            189
          ), i = t;
          continue;
        }
        t = (i - 55296 << 10 | t - 56320) + 65536;
      } else i && (e -= 3) > -1 && s.push(
        239,
        191,
        189
      );
      if (i = null, t < 128) {
        if ((e -= 1) < 0) break;
        s.push(t);
      } else if (t < 2048) {
        if ((e -= 2) < 0) break;
        s.push(t >> 6 | 192, t & 63 | 128);
      } else if (t < 65536) {
        if ((e -= 3) < 0) break;
        s.push(t >> 12 | 224, t >> 6 & 63 | 128, t & 63 | 128);
      } else if (t < 1114112) {
        if ((e -= 4) < 0) break;
        s.push(t >> 18 | 240, t >> 12 & 63 | 128, t >> 6 & 63 | 128, t & 63 | 128);
      } else throw new Error("Invalid code point");
    }
    return s;
  }
  __name(Ut, "Ut");
  a(
    Ut,
    "utf8ToBytes"
  );
  function No(r) {
    let e = [];
    for (let t = 0; t < r.length; ++t) e.push(r.charCodeAt(
      t
    ) & 255);
    return e;
  }
  __name(No, "No");
  a(No, "asciiToBytes");
  function qo(r, e) {
    let t, n, i, s = [];
    for (let o = 0; o < r.length && !((e -= 2) < 0); ++o) t = r.charCodeAt(o), n = t >> 8, i = t % 256, s.push(i), s.push(n);
    return s;
  }
  __name(qo, "qo");
  a(qo, "utf16leToBytes");
  function Vn(r) {
    return Mt.toByteArray(Oo(r));
  }
  __name(Vn, "Vn");
  a(Vn, "base64ToBytes");
  function at(r, e, t, n) {
    let i;
    for (i = 0; i < n && !(i + t >= e.length || i >= r.length); ++i)
      e[i + t] = r[i];
    return i;
  }
  __name(at, "at");
  a(at, "blitBuffer");
  function ue(r, e) {
    return r instanceof e || r != null && r.constructor != null && r.constructor.name != null && r.constructor.name === e.name;
  }
  __name(ue, "ue");
  a(ue, "isInstance");
  function Qt(r) {
    return r !== r;
  }
  __name(Qt, "Qt");
  a(Qt, "numberIsNaN");
  var Qo = (function() {
    let r = "0123456789abcdef", e = new Array(256);
    for (let t = 0; t < 16; ++t) {
      let n = t * 16;
      for (let i = 0; i < 16; ++i) e[n + i] = r[t] + r[i];
    }
    return e;
  })();
  function me(r) {
    return typeof BigInt > "u" ? jo : r;
  }
  __name(me, "me");
  a(me, "defineBigIntMethod");
  function jo() {
    throw new Error("BigInt not supported");
  }
  __name(jo, "jo");
  a(jo, "BufferBigIntNotDefined");
});
var S;
var x;
var E;
var w;
var y;
var m;
var p = z(() => {
  "use strict";
  S = globalThis, x = globalThis.setImmediate ?? ((r) => setTimeout(
    r,
    0
  )), E = globalThis.clearImmediate ?? ((r) => clearTimeout(r)), w = globalThis.crypto ?? {};
  w.subtle ?? (w.subtle = {});
  y = typeof globalThis.Buffer == "function" && typeof globalThis.Buffer.allocUnsafe == "function" ? globalThis.Buffer : Kn().Buffer, m = globalThis.process ?? {};
  m.env ?? (m.env = {});
  try {
    m.nextTick(() => {
    });
  } catch {
    let e = Promise.resolve();
    m.nextTick = e.then.bind(e);
  }
});
var ge = I((nh, jt) => {
  "use strict";
  p();
  var Re = typeof Reflect == "object" ? Reflect : null, zn = Re && typeof Re.apply == "function" ? Re.apply : a(function(e, t, n) {
    return Function.prototype.apply.call(e, t, n);
  }, "ReflectApply"), ut;
  Re && typeof Re.ownKeys == "function" ? ut = Re.ownKeys : Object.getOwnPropertySymbols ? ut = a(function(e) {
    return Object.getOwnPropertyNames(
      e
    ).concat(Object.getOwnPropertySymbols(e));
  }, "ReflectOwnKeys") : ut = a(function(e) {
    return Object.getOwnPropertyNames(e);
  }, "ReflectOwnKeys");
  function Wo(r) {
    console && console.warn && console.warn(r);
  }
  __name(Wo, "Wo");
  a(Wo, "ProcessEmitWarning");
  var Zn = Number.isNaN || a(function(e) {
    return e !== e;
  }, "NumberIsNaN");
  function L() {
    L.init.call(this);
  }
  __name(L, "L");
  a(L, "EventEmitter");
  jt.exports = L;
  jt.exports.once = Vo;
  L.EventEmitter = L;
  L.prototype._events = void 0;
  L.prototype._eventsCount = 0;
  L.prototype._maxListeners = void 0;
  var Yn = 10;
  function ct(r) {
    if (typeof r != "function") throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof r);
  }
  __name(ct, "ct");
  a(ct, "checkListener");
  Object.defineProperty(L, "defaultMaxListeners", { enumerable: true, get: a(function() {
    return Yn;
  }, "get"), set: a(function(r) {
    if (typeof r != "number" || r < 0 || Zn(r)) throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + r + ".");
    Yn = r;
  }, "set") });
  L.init = function() {
    (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
  };
  L.prototype.setMaxListeners = a(
    function(e) {
      if (typeof e != "number" || e < 0 || Zn(e)) throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + e + ".");
      return this._maxListeners = e, this;
    },
    "setMaxListeners"
  );
  function Jn(r) {
    return r._maxListeners === void 0 ? L.defaultMaxListeners : r._maxListeners;
  }
  __name(Jn, "Jn");
  a(Jn, "_getMaxListeners");
  L.prototype.getMaxListeners = a(function() {
    return Jn(this);
  }, "getMaxListeners");
  L.prototype.emit = a(function(e) {
    for (var t = [], n = 1; n < arguments.length; n++) t.push(arguments[n]);
    var i = e === "error", s = this._events;
    if (s !== void 0) i = i && s.error === void 0;
    else if (!i) return false;
    if (i) {
      var o;
      if (t.length > 0 && (o = t[0]), o instanceof Error) throw o;
      var u = new Error("Unhandled error." + (o ? " (" + o.message + ")" : ""));
      throw u.context = o, u;
    }
    var c = s[e];
    if (c === void 0) return false;
    if (typeof c == "function") zn(c, this, t);
    else for (var h = c.length, l = ni(c, h), n = 0; n < h; ++n) zn(
      l[n],
      this,
      t
    );
    return true;
  }, "emit");
  function Xn(r, e, t, n) {
    var i, s, o;
    if (ct(t), s = r._events, s === void 0 ? (s = r._events = /* @__PURE__ */ Object.create(null), r._eventsCount = 0) : (s.newListener !== void 0 && (r.emit(
      "newListener",
      e,
      t.listener ? t.listener : t
    ), s = r._events), o = s[e]), o === void 0) o = s[e] = t, ++r._eventsCount;
    else if (typeof o == "function" ? o = s[e] = n ? [t, o] : [o, t] : n ? o.unshift(
      t
    ) : o.push(t), i = Jn(r), i > 0 && o.length > i && !o.warned) {
      o.warned = true;
      var u = new Error("Possible EventEmitter memory leak detected. " + o.length + " " + String(e) + " listeners added. Use emitter.setMaxListeners() to increase limit");
      u.name = "MaxListenersExceededWarning", u.emitter = r, u.type = e, u.count = o.length, Wo(u);
    }
    return r;
  }
  __name(Xn, "Xn");
  a(Xn, "_addListener");
  L.prototype.addListener = a(function(e, t) {
    return Xn(this, e, t, false);
  }, "addListener");
  L.prototype.on = L.prototype.addListener;
  L.prototype.prependListener = a(function(e, t) {
    return Xn(this, e, t, true);
  }, "prependListener");
  function Ho() {
    if (!this.fired) return this.target.removeListener(this.type, this.wrapFn), this.fired = true, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
  }
  __name(Ho, "Ho");
  a(
    Ho,
    "onceWrapper"
  );
  function ei(r, e, t) {
    var n = {
      fired: false,
      wrapFn: void 0,
      target: r,
      type: e,
      listener: t
    }, i = Ho.bind(n);
    return i.listener = t, n.wrapFn = i, i;
  }
  __name(ei, "ei");
  a(ei, "_onceWrap");
  L.prototype.once = a(function(e, t) {
    return ct(t), this.on(e, ei(this, e, t)), this;
  }, "once");
  L.prototype.prependOnceListener = a(function(e, t) {
    return ct(t), this.prependListener(e, ei(
      this,
      e,
      t
    )), this;
  }, "prependOnceListener");
  L.prototype.removeListener = a(
    function(e, t) {
      var n, i, s, o, u;
      if (ct(t), i = this._events, i === void 0) return this;
      if (n = i[e], n === void 0) return this;
      if (n === t || n.listener === t) --this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : (delete i[e], i.removeListener && this.emit("removeListener", e, n.listener || t));
      else if (typeof n != "function") {
        for (s = -1, o = n.length - 1; o >= 0; o--) if (n[o] === t || n[o].listener === t) {
          u = n[o].listener, s = o;
          break;
        }
        if (s < 0) return this;
        s === 0 ? n.shift() : Go(n, s), n.length === 1 && (i[e] = n[0]), i.removeListener !== void 0 && this.emit("removeListener", e, u || t);
      }
      return this;
    },
    "removeListener"
  );
  L.prototype.off = L.prototype.removeListener;
  L.prototype.removeAllListeners = a(function(e) {
    var t, n, i;
    if (n = this._events, n === void 0) return this;
    if (n.removeListener === void 0) return arguments.length === 0 ? (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0) : n[e] !== void 0 && (--this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : delete n[e]), this;
    if (arguments.length === 0) {
      var s = Object.keys(n), o;
      for (i = 0; i < s.length; ++i) o = s[i], o !== "removeListener" && this.removeAllListeners(o);
      return this.removeAllListeners(
        "removeListener"
      ), this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0, this;
    }
    if (t = n[e], typeof t == "function") this.removeListener(e, t);
    else if (t !== void 0) for (i = t.length - 1; i >= 0; i--) this.removeListener(e, t[i]);
    return this;
  }, "removeAllListeners");
  function ti(r, e, t) {
    var n = r._events;
    if (n === void 0) return [];
    var i = n[e];
    return i === void 0 ? [] : typeof i == "function" ? t ? [i.listener || i] : [i] : t ? $o(i) : ni(i, i.length);
  }
  __name(ti, "ti");
  a(ti, "_listeners");
  L.prototype.listeners = a(function(e) {
    return ti(this, e, true);
  }, "listeners");
  L.prototype.rawListeners = a(function(e) {
    return ti(this, e, false);
  }, "rawListeners");
  L.listenerCount = function(r, e) {
    return typeof r.listenerCount == "function" ? r.listenerCount(e) : ri.call(r, e);
  };
  L.prototype.listenerCount = ri;
  function ri(r) {
    var e = this._events;
    if (e !== void 0) {
      var t = e[r];
      if (typeof t == "function") return 1;
      if (t !== void 0) return t.length;
    }
    return 0;
  }
  __name(ri, "ri");
  a(ri, "listenerCount");
  L.prototype.eventNames = a(function() {
    return this._eventsCount > 0 ? ut(this._events) : [];
  }, "eventNames");
  function ni(r, e) {
    for (var t = new Array(e), n = 0; n < e; ++n) t[n] = r[n];
    return t;
  }
  __name(ni, "ni");
  a(ni, "arrayClone");
  function Go(r, e) {
    for (; e + 1 < r.length; e++) r[e] = r[e + 1];
    r.pop();
  }
  __name(Go, "Go");
  a(Go, "spliceOne");
  function $o(r) {
    for (var e = new Array(r.length), t = 0; t < e.length; ++t)
      e[t] = r[t].listener || r[t];
    return e;
  }
  __name($o, "$o");
  a($o, "unwrapListeners");
  function Vo(r, e) {
    return new Promise(
      function(t, n) {
        function i(o) {
          r.removeListener(e, s), n(o);
        }
        __name(i, "i");
        a(i, "errorListener");
        function s() {
          typeof r.removeListener == "function" && r.removeListener("error", i), t([].slice.call(
            arguments
          ));
        }
        __name(s, "s");
        a(s, "resolver"), ii(r, e, s, { once: true }), e !== "error" && Ko(r, i, { once: true });
      }
    );
  }
  __name(Vo, "Vo");
  a(Vo, "once");
  function Ko(r, e, t) {
    typeof r.on == "function" && ii(r, "error", e, t);
  }
  __name(Ko, "Ko");
  a(
    Ko,
    "addErrorHandlerIfEventEmitter"
  );
  function ii(r, e, t, n) {
    if (typeof r.on == "function")
      n.once ? r.once(e, t) : r.on(e, t);
    else if (typeof r.addEventListener == "function") r.addEventListener(
      e,
      a(/* @__PURE__ */ __name(function i(s) {
        n.once && r.removeEventListener(e, i), t(s);
      }, "i"), "wrapListener")
    );
    else
      throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof r);
  }
  __name(ii, "ii");
  a(ii, "eventTargetAgnosticAddListener");
});
var He = {};
se(He, { default: /* @__PURE__ */ __name(() => zo, "default") });
var zo;
var Ge = z(() => {
  "use strict";
  p();
  zo = {};
});
function $e(r) {
  let e = 1779033703, t = 3144134277, n = 1013904242, i = 2773480762, s = 1359893119, o = 2600822924, u = 528734635, c = 1541459225, h = 0, l = 0, d = [
    1116352408,
    1899447441,
    3049323471,
    3921009573,
    961987163,
    1508970993,
    2453635748,
    2870763221,
    3624381080,
    310598401,
    607225278,
    1426881987,
    1925078388,
    2162078206,
    2614888103,
    3248222580,
    3835390401,
    4022224774,
    264347078,
    604807628,
    770255983,
    1249150122,
    1555081692,
    1996064986,
    2554220882,
    2821834349,
    2952996808,
    3210313671,
    3336571891,
    3584528711,
    113926993,
    338241895,
    666307205,
    773529912,
    1294757372,
    1396182291,
    1695183700,
    1986661051,
    2177026350,
    2456956037,
    2730485921,
    2820302411,
    3259730800,
    3345764771,
    3516065817,
    3600352804,
    4094571909,
    275423344,
    430227734,
    506948616,
    659060556,
    883997877,
    958139571,
    1322822218,
    1537002063,
    1747873779,
    1955562222,
    2024104815,
    2227730452,
    2361852424,
    2428436474,
    2756734187,
    3204031479,
    3329325298
  ], b = a(
    (A, g) => A >>> g | A << 32 - g,
    "rrot"
  ), C = new Uint32Array(64), B = new Uint8Array(64), Q = a(() => {
    for (let R = 0, $ = 0; R < 16; R++, $ += 4) C[R] = B[$] << 24 | B[$ + 1] << 16 | B[$ + 2] << 8 | B[$ + 3];
    for (let R = 16; R < 64; R++) {
      let $ = b(C[R - 15], 7) ^ b(C[R - 15], 18) ^ C[R - 15] >>> 3, ce = b(C[R - 2], 17) ^ b(C[R - 2], 19) ^ C[R - 2] >>> 10;
      C[R] = C[R - 16] + $ + C[R - 7] + ce | 0;
    }
    let A = e, g = t, P = n, K = i, k = s, j = o, ee = u, oe = c;
    for (let R = 0; R < 64; R++) {
      let $ = b(
        k,
        6
      ) ^ b(k, 11) ^ b(k, 25), ce = k & j ^ ~k & ee, ye = oe + $ + ce + d[R] + C[R] | 0, Se = b(A, 2) ^ b(A, 13) ^ b(A, 22), je = A & g ^ A & P ^ g & P, he = Se + je | 0;
      oe = ee, ee = j, j = k, k = K + ye | 0, K = P, P = g, g = A, A = ye + he | 0;
    }
    e = e + A | 0, t = t + g | 0, n = n + P | 0, i = i + K | 0, s = s + k | 0, o = o + j | 0, u = u + ee | 0, c = c + oe | 0, l = 0;
  }, "process"), X = a((A) => {
    typeof A == "string" && (A = new TextEncoder().encode(A));
    for (let g = 0; g < A.length; g++) B[l++] = A[g], l === 64 && Q();
    h += A.length;
  }, "add"), de = a(() => {
    if (B[l++] = 128, l == 64 && Q(), l + 8 > 64) {
      for (; l < 64; ) B[l++] = 0;
      Q();
    }
    for (; l < 58; ) B[l++] = 0;
    let A = h * 8;
    B[l++] = A / 1099511627776 & 255, B[l++] = A / 4294967296 & 255, B[l++] = A >>> 24, B[l++] = A >>> 16 & 255, B[l++] = A >>> 8 & 255, B[l++] = A & 255, Q();
    let g = new Uint8Array(32);
    return g[0] = e >>> 24, g[1] = e >>> 16 & 255, g[2] = e >>> 8 & 255, g[3] = e & 255, g[4] = t >>> 24, g[5] = t >>> 16 & 255, g[6] = t >>> 8 & 255, g[7] = t & 255, g[8] = n >>> 24, g[9] = n >>> 16 & 255, g[10] = n >>> 8 & 255, g[11] = n & 255, g[12] = i >>> 24, g[13] = i >>> 16 & 255, g[14] = i >>> 8 & 255, g[15] = i & 255, g[16] = s >>> 24, g[17] = s >>> 16 & 255, g[18] = s >>> 8 & 255, g[19] = s & 255, g[20] = o >>> 24, g[21] = o >>> 16 & 255, g[22] = o >>> 8 & 255, g[23] = o & 255, g[24] = u >>> 24, g[25] = u >>> 16 & 255, g[26] = u >>> 8 & 255, g[27] = u & 255, g[28] = c >>> 24, g[29] = c >>> 16 & 255, g[30] = c >>> 8 & 255, g[31] = c & 255, g;
  }, "digest");
  return r === void 0 ? { add: X, digest: de } : (X(r), de());
}
__name($e, "$e");
var si = z(
  () => {
    "use strict";
    p();
    a($e, "sha256");
  }
);
var U;
var Ve;
var oi = z(() => {
  "use strict";
  p();
  U = class U2 {
    static {
      __name(this, "U");
    }
    constructor() {
      _(
        this,
        "_dataLength",
        0
      );
      _(this, "_bufferLength", 0);
      _(this, "_state", new Int32Array(4));
      _(
        this,
        "_buffer",
        new ArrayBuffer(68)
      );
      _(this, "_buffer8");
      _(this, "_buffer32");
      this._buffer8 = new Uint8Array(
        this._buffer,
        0,
        68
      ), this._buffer32 = new Uint32Array(this._buffer, 0, 17), this.start();
    }
    static hashByteArray(e, t = false) {
      return this.onePassHasher.start().appendByteArray(e).end(t);
    }
    static hashStr(e, t = false) {
      return this.onePassHasher.start().appendStr(e).end(t);
    }
    static hashAsciiStr(e, t = false) {
      return this.onePassHasher.start().appendAsciiStr(e).end(t);
    }
    static _hex(e) {
      let t = U2.hexChars, n = U2.hexOut, i, s, o, u;
      for (u = 0; u < 4; u += 1) for (s = u * 8, i = e[u], o = 0; o < 8; o += 2) n[s + 1 + o] = t.charAt(i & 15), i >>>= 4, n[s + 0 + o] = t.charAt(i & 15), i >>>= 4;
      return n.join("");
    }
    static _md5cycle(e, t) {
      let n = e[0], i = e[1], s = e[2], o = e[3];
      n += (i & s | ~i & o) + t[0] - 680876936 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[1] - 389564586 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[2] + 606105819 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[3] - 1044525330 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & s | ~i & o) + t[4] - 176418897 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[5] + 1200080426 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[6] - 1473231341 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[7] - 45705983 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & s | ~i & o) + t[8] + 1770035416 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[9] - 1958414417 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[10] - 42063 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[11] - 1990404162 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & s | ~i & o) + t[12] + 1804603682 | 0, n = (n << 7 | n >>> 25) + i | 0, o += (n & i | ~n & s) + t[13] - 40341101 | 0, o = (o << 12 | o >>> 20) + n | 0, s += (o & n | ~o & i) + t[14] - 1502002290 | 0, s = (s << 17 | s >>> 15) + o | 0, i += (s & o | ~s & n) + t[15] + 1236535329 | 0, i = (i << 22 | i >>> 10) + s | 0, n += (i & o | s & ~o) + t[1] - 165796510 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[6] - 1069501632 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[11] + 643717713 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[0] - 373897302 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i & o | s & ~o) + t[5] - 701558691 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[10] + 38016083 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[15] - 660478335 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[4] - 405537848 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i & o | s & ~o) + t[9] + 568446438 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[14] - 1019803690 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[3] - 187363961 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[8] + 1163531501 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i & o | s & ~o) + t[13] - 1444681467 | 0, n = (n << 5 | n >>> 27) + i | 0, o += (n & s | i & ~s) + t[2] - 51403784 | 0, o = (o << 9 | o >>> 23) + n | 0, s += (o & i | n & ~i) + t[7] + 1735328473 | 0, s = (s << 14 | s >>> 18) + o | 0, i += (s & n | o & ~n) + t[12] - 1926607734 | 0, i = (i << 20 | i >>> 12) + s | 0, n += (i ^ s ^ o) + t[5] - 378558 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[8] - 2022574463 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[11] + 1839030562 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[14] - 35309556 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (i ^ s ^ o) + t[1] - 1530992060 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[4] + 1272893353 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[7] - 155497632 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[10] - 1094730640 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (i ^ s ^ o) + t[13] + 681279174 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[0] - 358537222 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[3] - 722521979 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[6] + 76029189 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (i ^ s ^ o) + t[9] - 640364487 | 0, n = (n << 4 | n >>> 28) + i | 0, o += (n ^ i ^ s) + t[12] - 421815835 | 0, o = (o << 11 | o >>> 21) + n | 0, s += (o ^ n ^ i) + t[15] + 530742520 | 0, s = (s << 16 | s >>> 16) + o | 0, i += (s ^ o ^ n) + t[2] - 995338651 | 0, i = (i << 23 | i >>> 9) + s | 0, n += (s ^ (i | ~o)) + t[0] - 198630844 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[7] + 1126891415 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[14] - 1416354905 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[5] - 57434055 | 0, i = (i << 21 | i >>> 11) + s | 0, n += (s ^ (i | ~o)) + t[12] + 1700485571 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[3] - 1894986606 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[10] - 1051523 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[1] - 2054922799 | 0, i = (i << 21 | i >>> 11) + s | 0, n += (s ^ (i | ~o)) + t[8] + 1873313359 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[15] - 30611744 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[6] - 1560198380 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[13] + 1309151649 | 0, i = (i << 21 | i >>> 11) + s | 0, n += (s ^ (i | ~o)) + t[4] - 145523070 | 0, n = (n << 6 | n >>> 26) + i | 0, o += (i ^ (n | ~s)) + t[11] - 1120210379 | 0, o = (o << 10 | o >>> 22) + n | 0, s += (n ^ (o | ~i)) + t[2] + 718787259 | 0, s = (s << 15 | s >>> 17) + o | 0, i += (o ^ (s | ~n)) + t[9] - 343485551 | 0, i = (i << 21 | i >>> 11) + s | 0, e[0] = n + e[0] | 0, e[1] = i + e[1] | 0, e[2] = s + e[2] | 0, e[3] = o + e[3] | 0;
    }
    start() {
      return this._dataLength = 0, this._bufferLength = 0, this._state.set(U2.stateIdentity), this;
    }
    appendStr(e) {
      let t = this._buffer8, n = this._buffer32, i = this._bufferLength, s, o;
      for (o = 0; o < e.length; o += 1) {
        if (s = e.charCodeAt(o), s < 128) t[i++] = s;
        else if (s < 2048) t[i++] = (s >>> 6) + 192, t[i++] = s & 63 | 128;
        else if (s < 55296 || s > 56319) t[i++] = (s >>> 12) + 224, t[i++] = s >>> 6 & 63 | 128, t[i++] = s & 63 | 128;
        else {
          if (s = (s - 55296) * 1024 + (e.charCodeAt(++o) - 56320) + 65536, s > 1114111) throw new Error("Unicode standard supports code points up to U+10FFFF");
          t[i++] = (s >>> 18) + 240, t[i++] = s >>> 12 & 63 | 128, t[i++] = s >>> 6 & 63 | 128, t[i++] = s & 63 | 128;
        }
        i >= 64 && (this._dataLength += 64, U2._md5cycle(this._state, n), i -= 64, n[0] = n[16]);
      }
      return this._bufferLength = i, this;
    }
    appendAsciiStr(e) {
      let t = this._buffer8, n = this._buffer32, i = this._bufferLength, s, o = 0;
      for (; ; ) {
        for (s = Math.min(e.length - o, 64 - i); s--; ) t[i++] = e.charCodeAt(o++);
        if (i < 64) break;
        this._dataLength += 64, U2._md5cycle(
          this._state,
          n
        ), i = 0;
      }
      return this._bufferLength = i, this;
    }
    appendByteArray(e) {
      let t = this._buffer8, n = this._buffer32, i = this._bufferLength, s, o = 0;
      for (; ; ) {
        for (s = Math.min(e.length - o, 64 - i); s--; ) t[i++] = e[o++];
        if (i < 64) break;
        this._dataLength += 64, U2._md5cycle(
          this._state,
          n
        ), i = 0;
      }
      return this._bufferLength = i, this;
    }
    getState() {
      let e = this._state;
      return { buffer: String.fromCharCode.apply(null, Array.from(this._buffer8)), buflen: this._bufferLength, length: this._dataLength, state: [e[0], e[1], e[2], e[3]] };
    }
    setState(e) {
      let t = e.buffer, n = e.state, i = this._state, s;
      for (this._dataLength = e.length, this._bufferLength = e.buflen, i[0] = n[0], i[1] = n[1], i[2] = n[2], i[3] = n[3], s = 0; s < t.length; s += 1) this._buffer8[s] = t.charCodeAt(s);
    }
    end(e = false) {
      let t = this._bufferLength, n = this._buffer8, i = this._buffer32, s = (t >> 2) + 1;
      this._dataLength += t;
      let o = this._dataLength * 8;
      if (n[t] = 128, n[t + 1] = n[t + 2] = n[t + 3] = 0, i.set(U2.buffer32Identity.subarray(s), s), t > 55 && (U2._md5cycle(this._state, i), i.set(U2.buffer32Identity)), o <= 4294967295)
        i[14] = o;
      else {
        let u = o.toString(16).match(/(.*?)(.{0,8})$/);
        if (u === null) return;
        let c = parseInt(
          u[2],
          16
        ), h = parseInt(u[1], 16) || 0;
        i[14] = c, i[15] = h;
      }
      return U2._md5cycle(this._state, i), e ? this._state : U2._hex(this._state);
    }
  };
  a(U, "Md5"), _(U, "stateIdentity", new Int32Array(
    [1732584193, -271733879, -1732584194, 271733878]
  )), _(U, "buffer32Identity", new Int32Array(
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
  )), _(U, "hexChars", "0123456789abcdef"), _(U, "hexOut", []), _(U, "onePassHasher", new U());
  Ve = U;
});
var Wt = {};
se(Wt, { createHash: /* @__PURE__ */ __name(() => Zo, "createHash"), createHmac: /* @__PURE__ */ __name(() => Jo, "createHmac"), randomBytes: /* @__PURE__ */ __name(() => Yo, "randomBytes") });
function Yo(r) {
  return w.getRandomValues(y.alloc(r));
}
__name(Yo, "Yo");
function Zo(r) {
  if (r === "sha256") return { update: a(
    function(e) {
      return { digest: a(function() {
        return y.from($e(e));
      }, "digest") };
    },
    "update"
  ) };
  if (r === "md5") return { update: a(function(e) {
    return { digest: a(function() {
      return typeof e == "string" ? Ve.hashStr(e) : Ve.hashByteArray(e);
    }, "digest") };
  }, "update") };
  throw new Error(
    `Hash type '${r}' not supported`
  );
}
__name(Zo, "Zo");
function Jo(r, e) {
  if (r !== "sha256") throw new Error(
    `Only sha256 is supported (requested: '${r}')`
  );
  return { update: a(function(t) {
    return {
      digest: a(function() {
        typeof e == "string" && (e = new TextEncoder().encode(e)), typeof t == "string" && (t = new TextEncoder().encode(t));
        let n = e.length;
        if (n > 64) e = $e(e);
        else if (n < 64) {
          let c = new Uint8Array(64);
          c.set(e), e = c;
        }
        let i = new Uint8Array(64), s = new Uint8Array(
          64
        );
        for (let c = 0; c < 64; c++) i[c] = 54 ^ e[c], s[c] = 92 ^ e[c];
        let o = new Uint8Array(t.length + 64);
        o.set(i, 0), o.set(t, 64);
        let u = new Uint8Array(96);
        return u.set(s, 0), u.set(
          $e(o),
          64
        ), y.from($e(u));
      }, "digest")
    };
  }, "update") };
}
__name(Jo, "Jo");
var Ht = z(() => {
  "use strict";
  p();
  si();
  oi();
  a(Yo, "randomBytes");
  a(Zo, "createHash");
  a(Jo, "createHmac");
});
var $t = I((ai) => {
  "use strict";
  p();
  ai.parse = function(r, e) {
    return new Gt(r, e).parse();
  };
  var ht = class ht2 {
    static {
      __name(this, "ht");
    }
    constructor(e, t) {
      this.source = e, this.transform = t || Xo, this.position = 0, this.entries = [], this.recorded = [], this.dimension = 0;
    }
    isEof() {
      return this.position >= this.source.length;
    }
    nextCharacter() {
      var e = this.source[this.position++];
      return e === "\\" ? { value: this.source[this.position++], escaped: true } : { value: e, escaped: false };
    }
    record(e) {
      this.recorded.push(e);
    }
    newEntry(e) {
      var t;
      (this.recorded.length > 0 || e) && (t = this.recorded.join(""), t === "NULL" && !e && (t = null), t !== null && (t = this.transform(t)), this.entries.push(
        t
      ), this.recorded = []);
    }
    consumeDimensions() {
      if (this.source[0] === "[") for (; !this.isEof(); ) {
        var e = this.nextCharacter();
        if (e.value === "=") break;
      }
    }
    parse(e) {
      var t, n, i;
      for (this.consumeDimensions(); !this.isEof(); ) if (t = this.nextCharacter(), t.value === "{" && !i) this.dimension++, this.dimension > 1 && (n = new ht2(this.source.substr(this.position - 1), this.transform), this.entries.push(
        n.parse(true)
      ), this.position += n.position - 2);
      else if (t.value === "}" && !i) {
        if (this.dimension--, !this.dimension && (this.newEntry(), e)) return this.entries;
      } else t.value === '"' && !t.escaped ? (i && this.newEntry(true), i = !i) : t.value === "," && !i ? this.newEntry() : this.record(
        t.value
      );
      if (this.dimension !== 0) throw new Error("array dimension not balanced");
      return this.entries;
    }
  };
  a(ht, "ArrayParser");
  var Gt = ht;
  function Xo(r) {
    return r;
  }
  __name(Xo, "Xo");
  a(Xo, "identity");
});
var Vt = I((Sh, ui) => {
  p();
  var ea = $t();
  ui.exports = { create: a(function(r, e) {
    return { parse: a(
      function() {
        return ea.parse(r, e);
      },
      "parse"
    ) };
  }, "create") };
});
var li = I((vh, hi) => {
  "use strict";
  p();
  var ta = /(\d{1,})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})(\.\d{1,})?.*?( BC)?$/, ra = /^(\d{1,})-(\d{2})-(\d{2})( BC)?$/, na = /([Z+-])(\d{2})?:?(\d{2})?:?(\d{2})?/, ia = /^-?infinity$/;
  hi.exports = a(function(e) {
    if (ia.test(e)) return Number(e.replace("i", "I"));
    var t = ta.exec(e);
    if (!t) return sa(e) || null;
    var n = !!t[8], i = parseInt(t[1], 10);
    n && (i = ci(i));
    var s = parseInt(
      t[2],
      10
    ) - 1, o = t[3], u = parseInt(t[4], 10), c = parseInt(t[5], 10), h = parseInt(t[6], 10), l = t[7];
    l = l ? 1e3 * parseFloat(l) : 0;
    var d, b = oa(e);
    return b != null ? (d = new Date(Date.UTC(
      i,
      s,
      o,
      u,
      c,
      h,
      l
    )), Kt(i) && d.setUTCFullYear(i), b !== 0 && d.setTime(d.getTime() - b)) : (d = new Date(
      i,
      s,
      o,
      u,
      c,
      h,
      l
    ), Kt(i) && d.setFullYear(i)), d;
  }, "parseDate");
  function sa(r) {
    var e = ra.exec(r);
    if (e) {
      var t = parseInt(e[1], 10), n = !!e[4];
      n && (t = ci(t));
      var i = parseInt(
        e[2],
        10
      ) - 1, s = e[3], o = new Date(t, i, s);
      return Kt(t) && o.setFullYear(t), o;
    }
  }
  __name(sa, "sa");
  a(sa, "getDate");
  function oa(r) {
    if (r.endsWith("+00")) return 0;
    var e = na.exec(r.split(" ")[1]);
    if (e) {
      var t = e[1];
      if (t === "Z") return 0;
      var n = t === "-" ? -1 : 1, i = parseInt(e[2], 10) * 3600 + parseInt(
        e[3] || 0,
        10
      ) * 60 + parseInt(e[4] || 0, 10);
      return i * n * 1e3;
    }
  }
  __name(oa, "oa");
  a(oa, "timeZoneOffset");
  function ci(r) {
    return -(r - 1);
  }
  __name(ci, "ci");
  a(ci, "bcYearToNegativeYear");
  function Kt(r) {
    return r >= 0 && r < 100;
  }
  __name(Kt, "Kt");
  a(
    Kt,
    "is0To99"
  );
});
var pi = I((Ch, fi) => {
  p();
  fi.exports = ua;
  var aa = Object.prototype.hasOwnProperty;
  function ua(r) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var n in t) aa.call(
        t,
        n
      ) && (r[n] = t[n]);
    }
    return r;
  }
  __name(ua, "ua");
  a(ua, "extend");
});
var mi = I((Ph, yi) => {
  "use strict";
  p();
  var ca = pi();
  yi.exports = Fe;
  function Fe(r) {
    if (!(this instanceof Fe)) return new Fe(r);
    ca(this, xa(r));
  }
  __name(Fe, "Fe");
  a(Fe, "PostgresInterval");
  var ha = ["seconds", "minutes", "hours", "days", "months", "years"];
  Fe.prototype.toPostgres = function() {
    var r = ha.filter(this.hasOwnProperty, this);
    return this.milliseconds && r.indexOf("seconds") < 0 && r.push("seconds"), r.length === 0 ? "0" : r.map(function(e) {
      var t = this[e] || 0;
      return e === "seconds" && this.milliseconds && (t = (t + this.milliseconds / 1e3).toFixed(6).replace(
        /\.?0+$/,
        ""
      )), t + " " + e;
    }, this).join(" ");
  };
  var la = { years: "Y", months: "M", days: "D", hours: "H", minutes: "M", seconds: "S" }, fa = ["years", "months", "days"], pa = ["hours", "minutes", "seconds"];
  Fe.prototype.toISOString = Fe.prototype.toISO = function() {
    var r = fa.map(t, this).join(""), e = pa.map(t, this).join("");
    return "P" + r + "T" + e;
    function t(n) {
      var i = this[n] || 0;
      return n === "seconds" && this.milliseconds && (i = (i + this.milliseconds / 1e3).toFixed(6).replace(
        /0+$/,
        ""
      )), i + la[n];
    }
    __name(t, "t");
  };
  var zt = "([+-]?\\d+)", da = zt + "\\s+years?", ya = zt + "\\s+mons?", ma = zt + "\\s+days?", ga = "([+-])?([\\d]*):(\\d\\d):(\\d\\d)\\.?(\\d{1,6})?", wa = new RegExp([
    da,
    ya,
    ma,
    ga
  ].map(function(r) {
    return "(" + r + ")?";
  }).join("\\s*")), di = {
    years: 2,
    months: 4,
    days: 6,
    hours: 9,
    minutes: 10,
    seconds: 11,
    milliseconds: 12
  }, ba = ["hours", "minutes", "seconds", "milliseconds"];
  function Sa(r) {
    var e = r + "000000".slice(r.length);
    return parseInt(
      e,
      10
    ) / 1e3;
  }
  __name(Sa, "Sa");
  a(Sa, "parseMilliseconds");
  function xa(r) {
    if (!r) return {};
    var e = wa.exec(
      r
    ), t = e[8] === "-";
    return Object.keys(di).reduce(function(n, i) {
      var s = di[i], o = e[s];
      return !o || (o = i === "milliseconds" ? Sa(o) : parseInt(o, 10), !o) || (t && ~ba.indexOf(i) && (o *= -1), n[i] = o), n;
    }, {});
  }
  __name(xa, "xa");
  a(xa, "parse");
});
var wi = I((Rh, gi) => {
  "use strict";
  p();
  gi.exports = a(function(e) {
    if (/^\\x/.test(e)) return new y(
      e.substr(2),
      "hex"
    );
    for (var t = "", n = 0; n < e.length; ) if (e[n] !== "\\") t += e[n], ++n;
    else if (/[0-7]{3}/.test(e.substr(n + 1, 3))) t += String.fromCharCode(parseInt(e.substr(n + 1, 3), 8)), n += 4;
    else {
      for (var i = 1; n + i < e.length && e[n + i] === "\\"; ) i++;
      for (var s = 0; s < Math.floor(i / 2); ++s) t += "\\";
      n += Math.floor(i / 2) * 2;
    }
    return new y(t, "binary");
  }, "parseBytea");
});
var Ai = I((Dh, _i) => {
  p();
  var Ke = $t(), ze = Vt(), lt = li(), Si = mi(), xi = wi();
  function ft(r) {
    return a(function(t) {
      return t === null ? t : r(t);
    }, "nullAllowed");
  }
  __name(ft, "ft");
  a(ft, "allowNull");
  function Ei(r) {
    return r === null ? r : r === "TRUE" || r === "t" || r === "true" || r === "y" || r === "yes" || r === "on" || r === "1";
  }
  __name(Ei, "Ei");
  a(Ei, "parseBool");
  function Ea(r) {
    return r ? Ke.parse(r, Ei) : null;
  }
  __name(Ea, "Ea");
  a(Ea, "parseBoolArray");
  function va(r) {
    return parseInt(r, 10);
  }
  __name(va, "va");
  a(va, "parseBaseTenInt");
  function Yt(r) {
    return r ? Ke.parse(r, ft(va)) : null;
  }
  __name(Yt, "Yt");
  a(Yt, "parseIntegerArray");
  function _a(r) {
    return r ? Ke.parse(r, ft(function(e) {
      return vi(e).trim();
    })) : null;
  }
  __name(_a, "_a");
  a(_a, "parseBigIntegerArray");
  var Aa = a(function(r) {
    if (!r) return null;
    var e = ze.create(r, function(t) {
      return t !== null && (t = er(t)), t;
    });
    return e.parse();
  }, "parsePointArray"), Zt = a(function(r) {
    if (!r)
      return null;
    var e = ze.create(r, function(t) {
      return t !== null && (t = parseFloat(t)), t;
    });
    return e.parse();
  }, "parseFloatArray"), ne = a(function(r) {
    if (!r) return null;
    var e = ze.create(r);
    return e.parse();
  }, "parseStringArray"), Jt = a(function(r) {
    if (!r) return null;
    var e = ze.create(r, function(t) {
      return t !== null && (t = lt(t)), t;
    });
    return e.parse();
  }, "parseDateArray"), Ca = a(function(r) {
    if (!r) return null;
    var e = ze.create(r, function(t) {
      return t !== null && (t = Si(t)), t;
    });
    return e.parse();
  }, "parseIntervalArray"), Ta = a(function(r) {
    return r ? Ke.parse(r, ft(xi)) : null;
  }, "parseByteAArray"), Xt = a(function(r) {
    return parseInt(
      r,
      10
    );
  }, "parseInteger"), vi = a(function(r) {
    var e = String(r);
    return /^\d+$/.test(e) ? e : r;
  }, "parseBigInteger"), bi = a(
    function(r) {
      return r ? Ke.parse(r, ft(JSON.parse)) : null;
    },
    "parseJsonArray"
  ), er = a(function(r) {
    return r[0] !== "(" ? null : (r = r.substring(1, r.length - 1).split(","), { x: parseFloat(r[0]), y: parseFloat(r[1]) });
  }, "parsePoint"), Ia = a(function(r) {
    if (r[0] !== "<" && r[1] !== "(") return null;
    for (var e = "(", t = "", n = false, i = 2; i < r.length - 1; i++) {
      if (n || (e += r[i]), r[i] === ")") {
        n = true;
        continue;
      } else if (!n) continue;
      r[i] !== "," && (t += r[i]);
    }
    var s = er(e);
    return s.radius = parseFloat(t), s;
  }, "parseCircle"), Pa = a(function(r) {
    r(
      20,
      vi
    ), r(21, Xt), r(23, Xt), r(26, Xt), r(700, parseFloat), r(701, parseFloat), r(16, Ei), r(
      1082,
      lt
    ), r(1114, lt), r(1184, lt), r(600, er), r(651, ne), r(718, Ia), r(1e3, Ea), r(1001, Ta), r(
      1005,
      Yt
    ), r(1007, Yt), r(1028, Yt), r(1016, _a), r(1017, Aa), r(1021, Zt), r(1022, Zt), r(1231, Zt), r(1014, ne), r(1015, ne), r(1008, ne), r(1009, ne), r(1040, ne), r(1041, ne), r(1115, Jt), r(
      1182,
      Jt
    ), r(1185, Jt), r(1186, Si), r(1187, Ca), r(17, xi), r(114, JSON.parse.bind(JSON)), r(
      3802,
      JSON.parse.bind(JSON)
    ), r(199, bi), r(3807, bi), r(3907, ne), r(2951, ne), r(791, ne), r(
      1183,
      ne
    ), r(1270, ne);
  }, "init");
  _i.exports = { init: Pa };
});
var Ti = I((Oh, Ci) => {
  "use strict";
  p();
  var Z = 1e6;
  function Ba(r) {
    var e = r.readInt32BE(
      0
    ), t = r.readUInt32BE(4), n = "";
    e < 0 && (e = ~e + (t === 0), t = ~t + 1 >>> 0, n = "-");
    var i = "", s, o, u, c, h, l;
    {
      if (s = e % Z, e = e / Z >>> 0, o = 4294967296 * s + t, t = o / Z >>> 0, u = "" + (o - Z * t), t === 0 && e === 0) return n + u + i;
      for (c = "", h = 6 - u.length, l = 0; l < h; l++) c += "0";
      i = c + u + i;
    }
    {
      if (s = e % Z, e = e / Z >>> 0, o = 4294967296 * s + t, t = o / Z >>> 0, u = "" + (o - Z * t), t === 0 && e === 0) return n + u + i;
      for (c = "", h = 6 - u.length, l = 0; l < h; l++) c += "0";
      i = c + u + i;
    }
    {
      if (s = e % Z, e = e / Z >>> 0, o = 4294967296 * s + t, t = o / Z >>> 0, u = "" + (o - Z * t), t === 0 && e === 0) return n + u + i;
      for (c = "", h = 6 - u.length, l = 0; l < h; l++) c += "0";
      i = c + u + i;
    }
    return s = e % Z, o = 4294967296 * s + t, u = "" + o % Z, n + u + i;
  }
  __name(Ba, "Ba");
  a(Ba, "readInt8");
  Ci.exports = Ba;
});
var Ri = I((Qh, Li) => {
  p();
  var La = Ti(), F = a(function(r, e, t, n, i) {
    t = t || 0, n = n || false, i = i || function(C, B, Q) {
      return C * Math.pow(2, Q) + B;
    };
    var s = t >> 3, o = a(function(C) {
      return n ? ~C & 255 : C;
    }, "inv"), u = 255, c = 8 - t % 8;
    e < c && (u = 255 << 8 - e & 255, c = e), t && (u = u >> t % 8);
    var h = 0;
    t % 8 + e >= 8 && (h = i(0, o(r[s]) & u, c));
    for (var l = e + t >> 3, d = s + 1; d < l; d++) h = i(h, o(r[d]), 8);
    var b = (e + t) % 8;
    return b > 0 && (h = i(h, o(r[l]) >> 8 - b, b)), h;
  }, "parseBits"), Bi = a(function(r, e, t) {
    var n = Math.pow(2, t - 1) - 1, i = F(r, 1), s = F(r, t, 1);
    if (s === 0) return 0;
    var o = 1, u = a(function(h, l, d) {
      h === 0 && (h = 1);
      for (var b = 1; b <= d; b++) o /= 2, (l & 1 << d - b) > 0 && (h += o);
      return h;
    }, "parsePrecisionBits"), c = F(r, e, t + 1, false, u);
    return s == Math.pow(2, t + 1) - 1 ? c === 0 ? i === 0 ? 1 / 0 : -1 / 0 : NaN : (i === 0 ? 1 : -1) * Math.pow(2, s - n) * c;
  }, "parseFloatFromBits"), Ra = a(function(r) {
    return F(r, 1) == 1 ? -1 * (F(r, 15, 1, true) + 1) : F(r, 15, 1);
  }, "parseInt16"), Ii = a(function(r) {
    return F(r, 1) == 1 ? -1 * (F(
      r,
      31,
      1,
      true
    ) + 1) : F(r, 31, 1);
  }, "parseInt32"), Fa = a(function(r) {
    return Bi(r, 23, 8);
  }, "parseFloat32"), Ma = a(function(r) {
    return Bi(r, 52, 11);
  }, "parseFloat64"), Da = a(function(r) {
    var e = F(r, 16, 32);
    if (e == 49152) return NaN;
    for (var t = Math.pow(1e4, F(r, 16, 16)), n = 0, i = [], s = F(r, 16), o = 0; o < s; o++) n += F(r, 16, 64 + 16 * o) * t, t /= 1e4;
    var u = Math.pow(10, F(r, 16, 48));
    return (e === 0 ? 1 : -1) * Math.round(n * u) / u;
  }, "parseNumeric"), Pi = a(function(r, e) {
    var t = F(
      e,
      1
    ), n = F(e, 63, 1), i = new Date((t === 0 ? 1 : -1) * n / 1e3 + 9466848e5);
    return r || i.setTime(i.getTime() + i.getTimezoneOffset() * 6e4), i.usec = n % 1e3, i.getMicroSeconds = function() {
      return this.usec;
    }, i.setMicroSeconds = function(s) {
      this.usec = s;
    }, i.getUTCMicroSeconds = function() {
      return this.usec;
    }, i;
  }, "parseDate"), Ye = a(function(r) {
    for (var e = F(r, 32), t = F(r, 32, 32), n = F(r, 32, 64), i = 96, s = [], o = 0; o < e; o++) s[o] = F(r, 32, i), i += 32, i += 32;
    var u = a(function(h) {
      var l = F(r, 32, i);
      if (i += 32, l == 4294967295) return null;
      var d;
      if (h == 23 || h == 20) return d = F(r, l * 8, i), i += l * 8, d;
      if (h == 25) return d = r.toString(this.encoding, i >> 3, (i += l << 3) >> 3), d;
      console.log("ERROR: ElementType not implemented: " + h);
    }, "parseElement"), c = a(function(h, l) {
      var d = [], b;
      if (h.length > 1) {
        var C = h.shift();
        for (b = 0; b < C; b++) d[b] = c(h, l);
        h.unshift(
          C
        );
      } else for (b = 0; b < h[0]; b++) d[b] = u(l);
      return d;
    }, "parse");
    return c(s, n);
  }, "parseArray"), ka = a(function(r) {
    return r.toString("utf8");
  }, "parseText"), Ua = a(function(r) {
    return r === null ? null : F(r, 8) > 0;
  }, "parseBool"), Oa = a(function(r) {
    r(20, La), r(21, Ra), r(23, Ii), r(
      26,
      Ii
    ), r(1700, Da), r(700, Fa), r(701, Ma), r(16, Ua), r(1114, Pi.bind(null, false)), r(1184, Pi.bind(
      null,
      true
    )), r(1e3, Ye), r(1007, Ye), r(1016, Ye), r(1008, Ye), r(1009, Ye), r(25, ka);
  }, "init");
  Li.exports = { init: Oa };
});
var Mi = I((Hh, Fi) => {
  p();
  Fi.exports = {
    BOOL: 16,
    BYTEA: 17,
    CHAR: 18,
    INT8: 20,
    INT2: 21,
    INT4: 23,
    REGPROC: 24,
    TEXT: 25,
    OID: 26,
    TID: 27,
    XID: 28,
    CID: 29,
    JSON: 114,
    XML: 142,
    PG_NODE_TREE: 194,
    SMGR: 210,
    PATH: 602,
    POLYGON: 604,
    CIDR: 650,
    FLOAT4: 700,
    FLOAT8: 701,
    ABSTIME: 702,
    RELTIME: 703,
    TINTERVAL: 704,
    CIRCLE: 718,
    MACADDR8: 774,
    MONEY: 790,
    MACADDR: 829,
    INET: 869,
    ACLITEM: 1033,
    BPCHAR: 1042,
    VARCHAR: 1043,
    DATE: 1082,
    TIME: 1083,
    TIMESTAMP: 1114,
    TIMESTAMPTZ: 1184,
    INTERVAL: 1186,
    TIMETZ: 1266,
    BIT: 1560,
    VARBIT: 1562,
    NUMERIC: 1700,
    REFCURSOR: 1790,
    REGPROCEDURE: 2202,
    REGOPER: 2203,
    REGOPERATOR: 2204,
    REGCLASS: 2205,
    REGTYPE: 2206,
    UUID: 2950,
    TXID_SNAPSHOT: 2970,
    PG_LSN: 3220,
    PG_NDISTINCT: 3361,
    PG_DEPENDENCIES: 3402,
    TSVECTOR: 3614,
    TSQUERY: 3615,
    GTSVECTOR: 3642,
    REGCONFIG: 3734,
    REGDICTIONARY: 3769,
    JSONB: 3802,
    REGNAMESPACE: 4089,
    REGROLE: 4096
  };
});
var Xe = I((Je) => {
  p();
  var Na = Ai(), qa = Ri(), Qa = Vt(), ja = Mi();
  Je.getTypeParser = Wa;
  Je.setTypeParser = Ha;
  Je.arrayParser = Qa;
  Je.builtins = ja;
  var Ze = { text: {}, binary: {} };
  function Di(r) {
    return String(
      r
    );
  }
  __name(Di, "Di");
  a(Di, "noParse");
  function Wa(r, e) {
    return e = e || "text", Ze[e] && Ze[e][r] || Di;
  }
  __name(Wa, "Wa");
  a(
    Wa,
    "getTypeParser"
  );
  function Ha(r, e, t) {
    typeof e == "function" && (t = e, e = "text"), Ze[e][r] = t;
  }
  __name(Ha, "Ha");
  a(Ha, "setTypeParser");
  Na.init(function(r, e) {
    Ze.text[r] = e;
  });
  qa.init(function(r, e) {
    Ze.binary[r] = e;
  });
});
var et = I((zh, tr) => {
  "use strict";
  p();
  tr.exports = {
    host: "localhost",
    user: m.platform === "win32" ? m.env.USERNAME : m.env.USER,
    database: void 0,
    password: null,
    connectionString: void 0,
    port: 5432,
    rows: 0,
    binary: false,
    max: 10,
    idleTimeoutMillis: 3e4,
    client_encoding: "",
    ssl: false,
    application_name: void 0,
    fallback_application_name: void 0,
    options: void 0,
    parseInputDatesAsUTC: false,
    statement_timeout: false,
    lock_timeout: false,
    idle_in_transaction_session_timeout: false,
    query_timeout: false,
    connect_timeout: 0,
    keepalives: 1,
    keepalives_idle: 0
  };
  var Me = Xe(), Ga = Me.getTypeParser(
    20,
    "text"
  ), $a = Me.getTypeParser(1016, "text");
  tr.exports.__defineSetter__("parseInt8", function(r) {
    Me.setTypeParser(20, "text", r ? Me.getTypeParser(23, "text") : Ga), Me.setTypeParser(1016, "text", r ? Me.getTypeParser(1007, "text") : $a);
  });
});
var tt = I((Zh, Ui) => {
  "use strict";
  p();
  var Va = (Ht(), O(Wt)), Ka = et();
  function za(r) {
    var e = r.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    return '"' + e + '"';
  }
  __name(za, "za");
  a(za, "escapeElement");
  function ki(r) {
    for (var e = "{", t = 0; t < r.length; t++) t > 0 && (e = e + ","), r[t] === null || typeof r[t] > "u" ? e = e + "NULL" : Array.isArray(r[t]) ? e = e + ki(r[t]) : r[t] instanceof y ? e += "\\\\x" + r[t].toString("hex") : e += za(pt(r[t]));
    return e = e + "}", e;
  }
  __name(ki, "ki");
  a(ki, "arrayString");
  var pt = a(function(r, e) {
    if (r == null) return null;
    if (r instanceof y) return r;
    if (ArrayBuffer.isView(r)) {
      var t = y.from(r.buffer, r.byteOffset, r.byteLength);
      return t.length === r.byteLength ? t : t.slice(
        r.byteOffset,
        r.byteOffset + r.byteLength
      );
    }
    return r instanceof Date ? Ka.parseInputDatesAsUTC ? Ja(r) : Za(r) : Array.isArray(r) ? ki(r) : typeof r == "object" ? Ya(r, e) : r.toString();
  }, "prepareValue");
  function Ya(r, e) {
    if (r && typeof r.toPostgres == "function") {
      if (e = e || [], e.indexOf(r) !== -1) throw new Error('circular reference detected while preparing "' + r + '" for query');
      return e.push(r), pt(r.toPostgres(pt), e);
    }
    return JSON.stringify(r);
  }
  __name(Ya, "Ya");
  a(Ya, "prepareObject");
  function G(r, e) {
    for (r = "" + r; r.length < e; ) r = "0" + r;
    return r;
  }
  __name(G, "G");
  a(
    G,
    "pad"
  );
  function Za(r) {
    var e = -r.getTimezoneOffset(), t = r.getFullYear(), n = t < 1;
    n && (t = Math.abs(t) + 1);
    var i = G(t, 4) + "-" + G(r.getMonth() + 1, 2) + "-" + G(r.getDate(), 2) + "T" + G(r.getHours(), 2) + ":" + G(r.getMinutes(), 2) + ":" + G(r.getSeconds(), 2) + "." + G(
      r.getMilliseconds(),
      3
    );
    return e < 0 ? (i += "-", e *= -1) : i += "+", i += G(Math.floor(e / 60), 2) + ":" + G(e % 60, 2), n && (i += " BC"), i;
  }
  __name(Za, "Za");
  a(Za, "dateToString");
  function Ja(r) {
    var e = r.getUTCFullYear(), t = e < 1;
    t && (e = Math.abs(e) + 1);
    var n = G(e, 4) + "-" + G(r.getUTCMonth() + 1, 2) + "-" + G(r.getUTCDate(), 2) + "T" + G(r.getUTCHours(), 2) + ":" + G(r.getUTCMinutes(), 2) + ":" + G(r.getUTCSeconds(), 2) + "." + G(r.getUTCMilliseconds(), 3);
    return n += "+00:00", t && (n += " BC"), n;
  }
  __name(Ja, "Ja");
  a(Ja, "dateToStringUTC");
  function Xa(r, e, t) {
    return r = typeof r == "string" ? { text: r } : r, e && (typeof e == "function" ? r.callback = e : r.values = e), t && (r.callback = t), r;
  }
  __name(Xa, "Xa");
  a(Xa, "normalizeQueryConfig");
  var rr = a(function(r) {
    return Va.createHash("md5").update(r, "utf-8").digest("hex");
  }, "md5"), eu = a(function(r, e, t) {
    var n = rr(e + r), i = rr(y.concat([y.from(n), t]));
    return "md5" + i;
  }, "postgresMd5PasswordHash");
  Ui.exports = { prepareValue: a(function(e) {
    return pt(
      e
    );
  }, "prepareValueWrapper"), normalizeQueryConfig: Xa, postgresMd5PasswordHash: eu, md5: rr };
});
var ji = I((el, Qi) => {
  "use strict";
  p();
  var nr = (Ht(), O(Wt));
  function tu(r) {
    if (r.indexOf(
      "SCRAM-SHA-256"
    ) === -1) throw new Error("SASL: Only mechanism SCRAM-SHA-256 is currently supported");
    let e = nr.randomBytes(18).toString("base64");
    return { mechanism: "SCRAM-SHA-256", clientNonce: e, response: "n,,n=*,r=" + e, message: "SASLInitialResponse" };
  }
  __name(tu, "tu");
  a(tu, "startSession");
  function ru(r, e, t) {
    if (r.message !== "SASLInitialResponse") throw new Error(
      "SASL: Last message was not SASLInitialResponse"
    );
    if (typeof e != "string") throw new Error(
      "SASL: SCRAM-SERVER-FIRST-MESSAGE: client password must be a string"
    );
    if (typeof t != "string") throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: serverData must be a string");
    let n = su(t);
    if (n.nonce.startsWith(r.clientNonce)) {
      if (n.nonce.length === r.clientNonce.length) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce is too short");
    } else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce does not start with client nonce");
    var i = y.from(n.salt, "base64"), s = uu(
      e,
      i,
      n.iteration
    ), o = De(s, "Client Key"), u = au(o), c = "n=*,r=" + r.clientNonce, h = "r=" + n.nonce + ",s=" + n.salt + ",i=" + n.iteration, l = "c=biws,r=" + n.nonce, d = c + "," + h + "," + l, b = De(u, d), C = qi(
      o,
      b
    ), B = C.toString("base64"), Q = De(s, "Server Key"), X = De(Q, d);
    r.message = "SASLResponse", r.serverSignature = X.toString("base64"), r.response = l + ",p=" + B;
  }
  __name(ru, "ru");
  a(ru, "continueSession");
  function nu(r, e) {
    if (r.message !== "SASLResponse") throw new Error("SASL: Last message was not SASLResponse");
    if (typeof e != "string") throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: serverData must be a string");
    let { serverSignature: t } = ou(
      e
    );
    if (t !== r.serverSignature) throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature does not match");
  }
  __name(nu, "nu");
  a(nu, "finalizeSession");
  function iu(r) {
    if (typeof r != "string") throw new TypeError("SASL: text must be a string");
    return r.split("").map(
      (e, t) => r.charCodeAt(t)
    ).every((e) => e >= 33 && e <= 43 || e >= 45 && e <= 126);
  }
  __name(iu, "iu");
  a(iu, "isPrintableChars");
  function Oi(r) {
    return /^(?:[a-zA-Z0-9+/]{4})*(?:[a-zA-Z0-9+/]{2}==|[a-zA-Z0-9+/]{3}=)?$/.test(r);
  }
  __name(Oi, "Oi");
  a(Oi, "isBase64");
  function Ni(r) {
    if (typeof r != "string") throw new TypeError(
      "SASL: attribute pairs text must be a string"
    );
    return new Map(r.split(",").map((e) => {
      if (!/^.=/.test(e)) throw new Error("SASL: Invalid attribute pair entry");
      let t = e[0], n = e.substring(2);
      return [t, n];
    }));
  }
  __name(Ni, "Ni");
  a(Ni, "parseAttributePairs");
  function su(r) {
    let e = Ni(
      r
    ), t = e.get("r");
    if (t) {
      if (!iu(t)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce must only contain printable characters");
    } else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce missing");
    let n = e.get("s");
    if (n) {
      if (!Oi(n)) throw new Error(
        "SASL: SCRAM-SERVER-FIRST-MESSAGE: salt must be base64"
      );
    } else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt missing");
    let i = e.get("i");
    if (i) {
      if (!/^[1-9][0-9]*$/.test(i)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: invalid iteration count");
    } else throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: iteration missing");
    let s = parseInt(i, 10);
    return { nonce: t, salt: n, iteration: s };
  }
  __name(su, "su");
  a(su, "parseServerFirstMessage");
  function ou(r) {
    let t = Ni(r).get("v");
    if (t) {
      if (!Oi(t)) throw new Error("SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature must be base64");
    } else throw new Error(
      "SASL: SCRAM-SERVER-FINAL-MESSAGE: server signature is missing"
    );
    return { serverSignature: t };
  }
  __name(ou, "ou");
  a(ou, "parseServerFinalMessage");
  function qi(r, e) {
    if (!y.isBuffer(r)) throw new TypeError(
      "first argument must be a Buffer"
    );
    if (!y.isBuffer(e)) throw new TypeError("second argument must be a Buffer");
    if (r.length !== e.length) throw new Error("Buffer lengths must match");
    if (r.length === 0) throw new Error("Buffers cannot be empty");
    return y.from(r.map((t, n) => r[n] ^ e[n]));
  }
  __name(qi, "qi");
  a(qi, "xorBuffers");
  function au(r) {
    return nr.createHash(
      "sha256"
    ).update(r).digest();
  }
  __name(au, "au");
  a(au, "sha256");
  function De(r, e) {
    return nr.createHmac(
      "sha256",
      r
    ).update(e).digest();
  }
  __name(De, "De");
  a(De, "hmacSha256");
  function uu(r, e, t) {
    for (var n = De(
      r,
      y.concat([e, y.from([0, 0, 0, 1])])
    ), i = n, s = 0; s < t - 1; s++) n = De(r, n), i = qi(i, n);
    return i;
  }
  __name(uu, "uu");
  a(uu, "Hi");
  Qi.exports = { startSession: tu, continueSession: ru, finalizeSession: nu };
});
var ir = {};
se(ir, { join: /* @__PURE__ */ __name(() => cu, "join") });
function cu(...r) {
  return r.join("/");
}
__name(cu, "cu");
var sr = z(() => {
  "use strict";
  p();
  a(cu, "join");
});
var or = {};
se(or, { stat: /* @__PURE__ */ __name(() => hu, "stat") });
function hu(r, e) {
  e(new Error("No filesystem"));
}
__name(hu, "hu");
var ar = z(
  () => {
    "use strict";
    p();
    a(hu, "stat");
  }
);
var ur = {};
se(ur, { default: /* @__PURE__ */ __name(() => lu, "default") });
var lu;
var cr = z(() => {
  "use strict";
  p();
  lu = {};
});
var Wi = {};
se(Wi, { StringDecoder: /* @__PURE__ */ __name(() => hr, "StringDecoder") });
var lr;
var hr;
var Hi = z(() => {
  "use strict";
  p();
  lr = class lr {
    static {
      __name(this, "lr");
    }
    constructor(e) {
      _(this, "td");
      this.td = new TextDecoder(e);
    }
    write(e) {
      return this.td.decode(e, { stream: true });
    }
    end(e) {
      return this.td.decode(e);
    }
  };
  a(lr, "StringDecoder");
  hr = lr;
});
var Ki = I((hl, Vi) => {
  "use strict";
  p();
  var { Transform: fu } = (cr(), O(ur)), { StringDecoder: pu } = (Hi(), O(Wi)), we = /* @__PURE__ */ Symbol("last"), dt = /* @__PURE__ */ Symbol("decoder");
  function du(r, e, t) {
    let n;
    if (this.overflow) {
      if (n = this[dt].write(r).split(this.matcher), n.length === 1) return t();
      n.shift(), this.overflow = false;
    } else this[we] += this[dt].write(r), n = this[we].split(this.matcher);
    this[we] = n.pop();
    for (let i = 0; i < n.length; i++) try {
      $i(this, this.mapper(n[i]));
    } catch (s) {
      return t(
        s
      );
    }
    if (this.overflow = this[we].length > this.maxLength, this.overflow && !this.skipOverflow) {
      t(new Error("maximum buffer reached"));
      return;
    }
    t();
  }
  __name(du, "du");
  a(du, "transform");
  function yu(r) {
    if (this[we] += this[dt].end(), this[we]) try {
      $i(this, this.mapper(this[we]));
    } catch (e) {
      return r(e);
    }
    r();
  }
  __name(yu, "yu");
  a(yu, "flush");
  function $i(r, e) {
    e !== void 0 && r.push(e);
  }
  __name($i, "$i");
  a($i, "push");
  function Gi(r) {
    return r;
  }
  __name(Gi, "Gi");
  a(Gi, "noop");
  function mu(r, e, t) {
    switch (r = r || /\r?\n/, e = e || Gi, t = t || {}, arguments.length) {
      case 1:
        typeof r == "function" ? (e = r, r = /\r?\n/) : typeof r == "object" && !(r instanceof RegExp) && !r[Symbol.split] && (t = r, r = /\r?\n/);
        break;
      case 2:
        typeof r == "function" ? (t = e, e = r, r = /\r?\n/) : typeof e == "object" && (t = e, e = Gi);
    }
    t = Object.assign({}, t), t.autoDestroy = true, t.transform = du, t.flush = yu, t.readableObjectMode = true;
    let n = new fu(t);
    return n[we] = "", n[dt] = new pu("utf8"), n.matcher = r, n.mapper = e, n.maxLength = t.maxLength, n.skipOverflow = t.skipOverflow || false, n.overflow = false, n._destroy = function(i, s) {
      this._writableState.errorEmitted = false, s(i);
    }, n;
  }
  __name(mu, "mu");
  a(mu, "split");
  Vi.exports = mu;
});
var Zi = I((pl, fe) => {
  "use strict";
  p();
  var zi = (sr(), O(ir)), gu = (cr(), O(ur)).Stream, wu = Ki(), Yi = (Ge(), O(He)), bu = 5432, yt = m.platform === "win32", rt = m.stderr, Su = 56, xu = 7, Eu = 61440, vu = 32768;
  function _u(r) {
    return (r & Eu) == vu;
  }
  __name(_u, "_u");
  a(_u, "isRegFile");
  var ke = [
    "host",
    "port",
    "database",
    "user",
    "password"
  ], fr = ke.length, Au = ke[fr - 1];
  function pr() {
    var r = rt instanceof gu && rt.writable === true;
    if (r) {
      var e = Array.prototype.slice.call(arguments).concat(`
`);
      rt.write(Yi.format.apply(Yi, e));
    }
  }
  __name(pr, "pr");
  a(pr, "warn");
  Object.defineProperty(
    fe.exports,
    "isWin",
    { get: a(function() {
      return yt;
    }, "get"), set: a(function(r) {
      yt = r;
    }, "set") }
  );
  fe.exports.warnTo = function(r) {
    var e = rt;
    return rt = r, e;
  };
  fe.exports.getFileName = function(r) {
    var e = r || m.env, t = e.PGPASSFILE || (yt ? zi.join(e.APPDATA || "./", "postgresql", "pgpass.conf") : zi.join(e.HOME || "./", ".pgpass"));
    return t;
  };
  fe.exports.usePgPass = function(r, e) {
    return Object.prototype.hasOwnProperty.call(m.env, "PGPASSWORD") ? false : yt ? true : (e = e || "<unkn>", _u(r.mode) ? r.mode & (Su | xu) ? (pr('WARNING: password file "%s" has group or world access; permissions should be u=rw (0600) or less', e), false) : true : (pr('WARNING: password file "%s" is not a plain file', e), false));
  };
  var Cu = fe.exports.match = function(r, e) {
    return ke.slice(0, -1).reduce(function(t, n, i) {
      return i == 1 && Number(r[n] || bu) === Number(
        e[n]
      ) ? t && true : t && (e[n] === "*" || e[n] === r[n]);
    }, true);
  };
  fe.exports.getPassword = function(r, e, t) {
    var n, i = e.pipe(wu());
    function s(c) {
      var h = Tu(c);
      h && Iu(h) && Cu(r, h) && (n = h[Au], i.end());
    }
    __name(s, "s");
    a(s, "onLine");
    var o = a(function() {
      e.destroy(), t(n);
    }, "onEnd"), u = a(function(c) {
      e.destroy(), pr("WARNING: error on reading file: %s", c), t(void 0);
    }, "onErr");
    e.on("error", u), i.on("data", s).on("end", o).on("error", u);
  };
  var Tu = fe.exports.parseLine = function(r) {
    if (r.length < 11 || r.match(/^\s+#/)) return null;
    for (var e = "", t = "", n = 0, i = 0, s = 0, o = {}, u = false, c = a(function(l, d, b) {
      var C = r.substring(d, b);
      Object.hasOwnProperty.call(
        m.env,
        "PGPASS_NO_DEESCAPE"
      ) || (C = C.replace(/\\([:\\])/g, "$1")), o[ke[l]] = C;
    }, "addToObj"), h = 0; h < r.length - 1; h += 1) {
      if (e = r.charAt(h + 1), t = r.charAt(h), u = n == fr - 1, u) {
        c(n, i);
        break;
      }
      h >= 0 && e == ":" && t !== "\\" && (c(n, i, h + 1), i = h + 2, n += 1);
    }
    return o = Object.keys(o).length === fr ? o : null, o;
  }, Iu = fe.exports.isValidEntry = function(r) {
    for (var e = { 0: function(o) {
      return o.length > 0;
    }, 1: function(o) {
      return o === "*" ? true : (o = Number(o), isFinite(o) && o > 0 && o < 9007199254740992 && Math.floor(o) === o);
    }, 2: function(o) {
      return o.length > 0;
    }, 3: function(o) {
      return o.length > 0;
    }, 4: function(o) {
      return o.length > 0;
    } }, t = 0; t < ke.length; t += 1) {
      var n = e[t], i = r[ke[t]] || "", s = n(i);
      if (!s) return false;
    }
    return true;
  };
});
var Xi = I((gl, dr) => {
  "use strict";
  p();
  var ml = (sr(), O(ir)), Ji = (ar(), O(or)), mt = Zi();
  dr.exports = function(r, e) {
    var t = mt.getFileName();
    Ji.stat(t, function(n, i) {
      if (n || !mt.usePgPass(i, t)) return e(void 0);
      var s = Ji.createReadStream(t);
      mt.getPassword(
        r,
        s,
        e
      );
    });
  };
  dr.exports.warnTo = mt.warnTo;
});
var wt = I((bl, es) => {
  "use strict";
  p();
  var Pu = Xe();
  function gt(r) {
    this._types = r || Pu, this.text = {}, this.binary = {};
  }
  __name(gt, "gt");
  a(gt, "TypeOverrides");
  gt.prototype.getOverrides = function(r) {
    switch (r) {
      case "text":
        return this.text;
      case "binary":
        return this.binary;
      default:
        return {};
    }
  };
  gt.prototype.setTypeParser = function(r, e, t) {
    typeof e == "function" && (t = e, e = "text"), this.getOverrides(e)[r] = t;
  };
  gt.prototype.getTypeParser = function(r, e) {
    return e = e || "text", this.getOverrides(e)[r] || this._types.getTypeParser(r, e);
  };
  es.exports = gt;
});
var ts = {};
se(ts, { default: /* @__PURE__ */ __name(() => Bu, "default") });
var Bu;
var rs = z(() => {
  "use strict";
  p();
  Bu = {};
});
var ns = {};
se(ns, { parse: /* @__PURE__ */ __name(() => yr, "parse") });
function yr(r, e = false) {
  let { protocol: t } = new URL(r), n = "http:" + r.substring(t.length), {
    username: i,
    password: s,
    host: o,
    hostname: u,
    port: c,
    pathname: h,
    search: l,
    searchParams: d,
    hash: b
  } = new URL(n);
  s = decodeURIComponent(s), i = decodeURIComponent(
    i
  ), h = decodeURIComponent(h);
  let C = i + ":" + s, B = e ? Object.fromEntries(d.entries()) : l;
  return {
    href: r,
    protocol: t,
    auth: C,
    username: i,
    password: s,
    host: o,
    hostname: u,
    port: c,
    pathname: h,
    search: l,
    query: B,
    hash: b
  };
}
__name(yr, "yr");
var mr = z(() => {
  "use strict";
  p();
  a(yr, "parse");
});
var ss = I((Al, is) => {
  "use strict";
  p();
  var Lu = (mr(), O(ns)), gr = (ar(), O(or));
  function wr(r) {
    if (r.charAt(0) === "/") {
      var t = r.split(" ");
      return { host: t[0], database: t[1] };
    }
    var e = Lu.parse(/ |%[^a-f0-9]|%[a-f0-9][^a-f0-9]/i.test(r) ? encodeURI(r).replace(
      /\%25(\d\d)/g,
      "%$1"
    ) : r, true), t = e.query;
    for (var n in t) Array.isArray(t[n]) && (t[n] = t[n][t[n].length - 1]);
    var i = (e.auth || ":").split(":");
    if (t.user = i[0], t.password = i.splice(1).join(":"), t.port = e.port, e.protocol == "socket:") return t.host = decodeURI(e.pathname), t.database = e.query.db, t.client_encoding = e.query.encoding, t;
    t.host || (t.host = e.hostname);
    var s = e.pathname;
    if (!t.host && s && /^%2f/i.test(s)) {
      var o = s.split("/");
      t.host = decodeURIComponent(
        o[0]
      ), s = o.splice(1).join("/");
    }
    switch (s && s.charAt(0) === "/" && (s = s.slice(1) || null), t.database = s && decodeURI(s), (t.ssl === "true" || t.ssl === "1") && (t.ssl = true), t.ssl === "0" && (t.ssl = false), (t.sslcert || t.sslkey || t.sslrootcert || t.sslmode) && (t.ssl = {}), t.sslcert && (t.ssl.cert = gr.readFileSync(t.sslcert).toString()), t.sslkey && (t.ssl.key = gr.readFileSync(
      t.sslkey
    ).toString()), t.sslrootcert && (t.ssl.ca = gr.readFileSync(t.sslrootcert).toString()), t.sslmode) {
      case "disable": {
        t.ssl = false;
        break;
      }
      case "prefer":
      case "require":
      case "verify-ca":
      case "verify-full":
        break;
      case "no-verify": {
        t.ssl.rejectUnauthorized = false;
        break;
      }
    }
    return t;
  }
  __name(wr, "wr");
  a(wr, "parse");
  is.exports = wr;
  wr.parse = wr;
});
var bt = I((Il, us) => {
  "use strict";
  p();
  var Ru = (rs(), O(ts)), as = et(), os = ss().parse, V = a(
    function(r, e, t) {
      return t === void 0 ? t = m.env["PG" + r.toUpperCase()] : t === false || (t = m.env[t]), e[r] || t || as[r];
    },
    "val"
  ), Fu = a(function() {
    switch (m.env.PGSSLMODE) {
      case "disable":
        return false;
      case "prefer":
      case "require":
      case "verify-ca":
      case "verify-full":
        return true;
      case "no-verify":
        return { rejectUnauthorized: false };
    }
    return as.ssl;
  }, "readSSLConfigFromEnvironment"), Ue = a(
    function(r) {
      return "'" + ("" + r).replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "'";
    },
    "quoteParamValue"
  ), ie = a(function(r, e, t) {
    var n = e[t];
    n != null && r.push(t + "=" + Ue(n));
  }, "add"), Sr = class Sr {
    static {
      __name(this, "Sr");
    }
    constructor(e) {
      e = typeof e == "string" ? os(e) : e || {}, e.connectionString && (e = Object.assign({}, e, os(e.connectionString))), this.user = V("user", e), this.database = V("database", e), this.database === void 0 && (this.database = this.user), this.port = parseInt(
        V("port", e),
        10
      ), this.host = V("host", e), Object.defineProperty(this, "password", {
        configurable: true,
        enumerable: false,
        writable: true,
        value: V("password", e)
      }), this.binary = V("binary", e), this.options = V("options", e), this.ssl = typeof e.ssl > "u" ? Fu() : e.ssl, typeof this.ssl == "string" && this.ssl === "true" && (this.ssl = true), this.ssl === "no-verify" && (this.ssl = { rejectUnauthorized: false }), this.ssl && this.ssl.key && Object.defineProperty(this.ssl, "key", { enumerable: false }), this.client_encoding = V("client_encoding", e), this.replication = V("replication", e), this.isDomainSocket = !(this.host || "").indexOf("/"), this.application_name = V("application_name", e, "PGAPPNAME"), this.fallback_application_name = V("fallback_application_name", e, false), this.statement_timeout = V("statement_timeout", e, false), this.lock_timeout = V(
        "lock_timeout",
        e,
        false
      ), this.idle_in_transaction_session_timeout = V("idle_in_transaction_session_timeout", e, false), this.query_timeout = V("query_timeout", e, false), e.connectionTimeoutMillis === void 0 ? this.connect_timeout = m.env.PGCONNECT_TIMEOUT || 0 : this.connect_timeout = Math.floor(e.connectionTimeoutMillis / 1e3), e.keepAlive === false ? this.keepalives = 0 : e.keepAlive === true && (this.keepalives = 1), typeof e.keepAliveInitialDelayMillis == "number" && (this.keepalives_idle = Math.floor(e.keepAliveInitialDelayMillis / 1e3));
    }
    getLibpqConnectionString(e) {
      var t = [];
      ie(t, this, "user"), ie(t, this, "password"), ie(t, this, "port"), ie(t, this, "application_name"), ie(t, this, "fallback_application_name"), ie(t, this, "connect_timeout"), ie(
        t,
        this,
        "options"
      );
      var n = typeof this.ssl == "object" ? this.ssl : this.ssl ? { sslmode: this.ssl } : {};
      if (ie(t, n, "sslmode"), ie(t, n, "sslca"), ie(t, n, "sslkey"), ie(t, n, "sslcert"), ie(t, n, "sslrootcert"), this.database && t.push("dbname=" + Ue(this.database)), this.replication && t.push("replication=" + Ue(this.replication)), this.host && t.push("host=" + Ue(this.host)), this.isDomainSocket) return e(null, t.join(" "));
      this.client_encoding && t.push("client_encoding=" + Ue(this.client_encoding)), Ru.lookup(this.host, function(i, s) {
        return i ? e(i, null) : (t.push("hostaddr=" + Ue(s)), e(null, t.join(" ")));
      });
    }
  };
  a(Sr, "ConnectionParameters");
  var br = Sr;
  us.exports = br;
});
var ls = I((Ll, hs) => {
  "use strict";
  p();
  var Mu = Xe(), cs = /^([A-Za-z]+)(?: (\d+))?(?: (\d+))?/, Er = class Er {
    static {
      __name(this, "Er");
    }
    constructor(e, t) {
      this.command = null, this.rowCount = null, this.oid = null, this.rows = [], this.fields = [], this._parsers = void 0, this._types = t, this.RowCtor = null, this.rowAsArray = e === "array", this.rowAsArray && (this.parseRow = this._parseRowAsArray);
    }
    addCommandComplete(e) {
      var t;
      e.text ? t = cs.exec(e.text) : t = cs.exec(e.command), t && (this.command = t[1], t[3] ? (this.oid = parseInt(t[2], 10), this.rowCount = parseInt(t[3], 10)) : t[2] && (this.rowCount = parseInt(
        t[2],
        10
      )));
    }
    _parseRowAsArray(e) {
      for (var t = new Array(e.length), n = 0, i = e.length; n < i; n++) {
        var s = e[n];
        s !== null ? t[n] = this._parsers[n](s) : t[n] = null;
      }
      return t;
    }
    parseRow(e) {
      for (var t = {}, n = 0, i = e.length; n < i; n++) {
        var s = e[n], o = this.fields[n].name;
        s !== null ? t[o] = this._parsers[n](
          s
        ) : t[o] = null;
      }
      return t;
    }
    addRow(e) {
      this.rows.push(e);
    }
    addFields(e) {
      this.fields = e, this.fields.length && (this._parsers = new Array(e.length));
      for (var t = 0; t < e.length; t++) {
        var n = e[t];
        this._types ? this._parsers[t] = this._types.getTypeParser(n.dataTypeID, n.format || "text") : this._parsers[t] = Mu.getTypeParser(n.dataTypeID, n.format || "text");
      }
    }
  };
  a(Er, "Result");
  var xr = Er;
  hs.exports = xr;
});
var ys = I((Ml, ds) => {
  "use strict";
  p();
  var { EventEmitter: Du } = ge(), fs = ls(), ps = tt(), _r = class _r extends Du {
    static {
      __name(this, "_r");
    }
    constructor(e, t, n) {
      super(), e = ps.normalizeQueryConfig(e, t, n), this.text = e.text, this.values = e.values, this.rows = e.rows, this.types = e.types, this.name = e.name, this.binary = e.binary, this.portal = e.portal || "", this.callback = e.callback, this._rowMode = e.rowMode, m.domain && e.callback && (this.callback = m.domain.bind(e.callback)), this._result = new fs(this._rowMode, this.types), this._results = this._result, this.isPreparedStatement = false, this._canceledDueToError = false, this._promise = null;
    }
    requiresPreparation() {
      return this.name || this.rows ? true : !this.text || !this.values ? false : this.values.length > 0;
    }
    _checkForMultirow() {
      this._result.command && (Array.isArray(this._results) || (this._results = [this._result]), this._result = new fs(
        this._rowMode,
        this.types
      ), this._results.push(this._result));
    }
    handleRowDescription(e) {
      this._checkForMultirow(), this._result.addFields(e.fields), this._accumulateRows = this.callback || !this.listeners("row").length;
    }
    handleDataRow(e) {
      let t;
      if (!this._canceledDueToError) {
        try {
          t = this._result.parseRow(e.fields);
        } catch (n) {
          this._canceledDueToError = n;
          return;
        }
        this.emit("row", t, this._result), this._accumulateRows && this._result.addRow(t);
      }
    }
    handleCommandComplete(e, t) {
      this._checkForMultirow(), this._result.addCommandComplete(e), this.rows && t.sync();
    }
    handleEmptyQuery(e) {
      this.rows && e.sync();
    }
    handleError(e, t) {
      if (this._canceledDueToError && (e = this._canceledDueToError, this._canceledDueToError = false), this.callback) return this.callback(e);
      this.emit("error", e);
    }
    handleReadyForQuery(e) {
      if (this._canceledDueToError) return this.handleError(
        this._canceledDueToError,
        e
      );
      if (this.callback) try {
        this.callback(null, this._results);
      } catch (t) {
        m.nextTick(() => {
          throw t;
        });
      }
      this.emit("end", this._results);
    }
    submit(e) {
      if (typeof this.text != "string" && typeof this.name != "string") return new Error("A query must have either text or a name. Supplying neither is unsupported.");
      let t = e.parsedStatements[this.name];
      return this.text && t && this.text !== t ? new Error(`Prepared statements must be unique - '${this.name}' was used for a different statement`) : this.values && !Array.isArray(this.values) ? new Error("Query values must be an array") : (this.requiresPreparation() ? this.prepare(e) : e.query(this.text), null);
    }
    hasBeenParsed(e) {
      return this.name && e.parsedStatements[this.name];
    }
    handlePortalSuspended(e) {
      this._getRows(e, this.rows);
    }
    _getRows(e, t) {
      e.execute(
        { portal: this.portal, rows: t }
      ), t ? e.flush() : e.sync();
    }
    prepare(e) {
      this.isPreparedStatement = true, this.hasBeenParsed(e) || e.parse({ text: this.text, name: this.name, types: this.types });
      try {
        e.bind({ portal: this.portal, statement: this.name, values: this.values, binary: this.binary, valueMapper: ps.prepareValue });
      } catch (t) {
        this.handleError(t, e);
        return;
      }
      e.describe(
        { type: "P", name: this.portal || "" }
      ), this._getRows(e, this.rows);
    }
    handleCopyInResponse(e) {
      e.sendCopyFail("No source stream defined");
    }
    handleCopyData(e, t) {
    }
  };
  a(_r, "Query");
  var vr = _r;
  ds.exports = vr;
});
var ws = {};
se(ws, { Socket: /* @__PURE__ */ __name(() => _e, "Socket"), isIP: /* @__PURE__ */ __name(() => ku, "isIP") });
function ku(r) {
  return 0;
}
__name(ku, "ku");
var gs;
var ms;
var v;
var _e;
var St = z(() => {
  "use strict";
  p();
  gs = Te(ge(), 1);
  a(ku, "isIP");
  ms = /^[^.]+\./, v = class v2 extends gs.EventEmitter {
    static {
      __name(this, "v");
    }
    constructor() {
      super(...arguments);
      _(this, "opts", {});
      _(this, "connecting", false);
      _(this, "pending", true);
      _(this, "writable", true);
      _(this, "encrypted", false);
      _(this, "authorized", false);
      _(this, "destroyed", false);
      _(this, "ws", null);
      _(this, "writeBuffer");
      _(this, "tlsState", 0);
      _(
        this,
        "tlsRead"
      );
      _(this, "tlsWrite");
    }
    static get poolQueryViaFetch() {
      return v2.opts.poolQueryViaFetch ?? v2.defaults.poolQueryViaFetch;
    }
    static set poolQueryViaFetch(t) {
      v2.opts.poolQueryViaFetch = t;
    }
    static get fetchEndpoint() {
      return v2.opts.fetchEndpoint ?? v2.defaults.fetchEndpoint;
    }
    static set fetchEndpoint(t) {
      v2.opts.fetchEndpoint = t;
    }
    static get fetchConnectionCache() {
      return true;
    }
    static set fetchConnectionCache(t) {
      console.warn("The `fetchConnectionCache` option is deprecated (now always `true`)");
    }
    static get fetchFunction() {
      return v2.opts.fetchFunction ?? v2.defaults.fetchFunction;
    }
    static set fetchFunction(t) {
      v2.opts.fetchFunction = t;
    }
    static get webSocketConstructor() {
      return v2.opts.webSocketConstructor ?? v2.defaults.webSocketConstructor;
    }
    static set webSocketConstructor(t) {
      v2.opts.webSocketConstructor = t;
    }
    get webSocketConstructor() {
      return this.opts.webSocketConstructor ?? v2.webSocketConstructor;
    }
    set webSocketConstructor(t) {
      this.opts.webSocketConstructor = t;
    }
    static get wsProxy() {
      return v2.opts.wsProxy ?? v2.defaults.wsProxy;
    }
    static set wsProxy(t) {
      v2.opts.wsProxy = t;
    }
    get wsProxy() {
      return this.opts.wsProxy ?? v2.wsProxy;
    }
    set wsProxy(t) {
      this.opts.wsProxy = t;
    }
    static get coalesceWrites() {
      return v2.opts.coalesceWrites ?? v2.defaults.coalesceWrites;
    }
    static set coalesceWrites(t) {
      v2.opts.coalesceWrites = t;
    }
    get coalesceWrites() {
      return this.opts.coalesceWrites ?? v2.coalesceWrites;
    }
    set coalesceWrites(t) {
      this.opts.coalesceWrites = t;
    }
    static get useSecureWebSocket() {
      return v2.opts.useSecureWebSocket ?? v2.defaults.useSecureWebSocket;
    }
    static set useSecureWebSocket(t) {
      v2.opts.useSecureWebSocket = t;
    }
    get useSecureWebSocket() {
      return this.opts.useSecureWebSocket ?? v2.useSecureWebSocket;
    }
    set useSecureWebSocket(t) {
      this.opts.useSecureWebSocket = t;
    }
    static get forceDisablePgSSL() {
      return v2.opts.forceDisablePgSSL ?? v2.defaults.forceDisablePgSSL;
    }
    static set forceDisablePgSSL(t) {
      v2.opts.forceDisablePgSSL = t;
    }
    get forceDisablePgSSL() {
      return this.opts.forceDisablePgSSL ?? v2.forceDisablePgSSL;
    }
    set forceDisablePgSSL(t) {
      this.opts.forceDisablePgSSL = t;
    }
    static get disableSNI() {
      return v2.opts.disableSNI ?? v2.defaults.disableSNI;
    }
    static set disableSNI(t) {
      v2.opts.disableSNI = t;
    }
    get disableSNI() {
      return this.opts.disableSNI ?? v2.disableSNI;
    }
    set disableSNI(t) {
      this.opts.disableSNI = t;
    }
    static get pipelineConnect() {
      return v2.opts.pipelineConnect ?? v2.defaults.pipelineConnect;
    }
    static set pipelineConnect(t) {
      v2.opts.pipelineConnect = t;
    }
    get pipelineConnect() {
      return this.opts.pipelineConnect ?? v2.pipelineConnect;
    }
    set pipelineConnect(t) {
      this.opts.pipelineConnect = t;
    }
    static get subtls() {
      return v2.opts.subtls ?? v2.defaults.subtls;
    }
    static set subtls(t) {
      v2.opts.subtls = t;
    }
    get subtls() {
      return this.opts.subtls ?? v2.subtls;
    }
    set subtls(t) {
      this.opts.subtls = t;
    }
    static get pipelineTLS() {
      return v2.opts.pipelineTLS ?? v2.defaults.pipelineTLS;
    }
    static set pipelineTLS(t) {
      v2.opts.pipelineTLS = t;
    }
    get pipelineTLS() {
      return this.opts.pipelineTLS ?? v2.pipelineTLS;
    }
    set pipelineTLS(t) {
      this.opts.pipelineTLS = t;
    }
    static get rootCerts() {
      return v2.opts.rootCerts ?? v2.defaults.rootCerts;
    }
    static set rootCerts(t) {
      v2.opts.rootCerts = t;
    }
    get rootCerts() {
      return this.opts.rootCerts ?? v2.rootCerts;
    }
    set rootCerts(t) {
      this.opts.rootCerts = t;
    }
    wsProxyAddrForHost(t, n) {
      let i = this.wsProxy;
      if (i === void 0) throw new Error("No WebSocket proxy is configured. Please see https://github.com/neondatabase/serverless/blob/main/CONFIG.md#wsproxy-string--host-string-port-number--string--string");
      return typeof i == "function" ? i(t, n) : `${i}?address=${t}:${n}`;
    }
    setNoDelay() {
      return this;
    }
    setKeepAlive() {
      return this;
    }
    ref() {
      return this;
    }
    unref() {
      return this;
    }
    connect(t, n, i) {
      this.connecting = true, i && this.once("connect", i);
      let s = a(() => {
        this.connecting = false, this.pending = false, this.emit("connect"), this.emit("ready");
      }, "handleWebSocketOpen"), o = a((c, h = false) => {
        c.binaryType = "arraybuffer", c.addEventListener("error", (l) => {
          this.emit("error", l), this.emit("close");
        }), c.addEventListener("message", (l) => {
          if (this.tlsState === 0) {
            let d = y.from(l.data);
            this.emit(
              "data",
              d
            );
          }
        }), c.addEventListener("close", () => {
          this.emit("close");
        }), h ? s() : c.addEventListener(
          "open",
          s
        );
      }, "configureWebSocket"), u;
      try {
        u = this.wsProxyAddrForHost(n, typeof t == "string" ? parseInt(t, 10) : t);
      } catch (c) {
        this.emit("error", c), this.emit("close");
        return;
      }
      try {
        let h = (this.useSecureWebSocket ? "wss:" : "ws:") + "//" + u;
        if (this.webSocketConstructor !== void 0) this.ws = new this.webSocketConstructor(h), o(this.ws);
        else try {
          this.ws = new WebSocket(
            h
          ), o(this.ws);
        } catch {
          this.ws = new __unstable_WebSocket(h), o(this.ws);
        }
      } catch (c) {
        let l = (this.useSecureWebSocket ? "https:" : "http:") + "//" + u;
        fetch(l, { headers: { Upgrade: "websocket" } }).then((d) => {
          if (this.ws = d.webSocket, this.ws == null) throw c;
          this.ws.accept(), o(
            this.ws,
            true
          );
        }).catch((d) => {
          this.emit("error", new Error(`All attempts to open a WebSocket to connect to the database failed. Please refer to https://github.com/neondatabase/serverless/blob/main/CONFIG.md#websocketconstructor-typeof-websocket--undefined. Details: ${d.message}`)), this.emit("close");
        });
      }
    }
    async startTls(t) {
      if (this.subtls === void 0) throw new Error("For Postgres SSL connections, you must set `neonConfig.subtls` to the subtls library. See https://github.com/neondatabase/serverless/blob/main/CONFIG.md for more information.");
      this.tlsState = 1;
      let n = this.subtls.TrustedCert.fromPEM(this.rootCerts), i = new this.subtls.WebSocketReadQueue(this.ws), s = i.read.bind(
        i
      ), o = this.rawWrite.bind(this), [u, c] = await this.subtls.startTls(t, n, s, o, { useSNI: !this.disableSNI, expectPreData: this.pipelineTLS ? new Uint8Array([83]) : void 0 });
      this.tlsRead = u, this.tlsWrite = c, this.tlsState = 2, this.encrypted = true, this.authorized = true, this.emit(
        "secureConnection",
        this
      ), this.tlsReadLoop();
    }
    async tlsReadLoop() {
      for (; ; ) {
        let t = await this.tlsRead();
        if (t === void 0) break;
        {
          let n = y.from(t);
          this.emit("data", n);
        }
      }
    }
    rawWrite(t) {
      if (!this.coalesceWrites) {
        this.ws.send(t);
        return;
      }
      if (this.writeBuffer === void 0) this.writeBuffer = t, setTimeout(
        () => {
          this.ws.send(this.writeBuffer), this.writeBuffer = void 0;
        },
        0
      );
      else {
        let n = new Uint8Array(this.writeBuffer.length + t.length);
        n.set(this.writeBuffer), n.set(t, this.writeBuffer.length), this.writeBuffer = n;
      }
    }
    write(t, n = "utf8", i = (s) => {
    }) {
      return t.length === 0 ? (i(), true) : (typeof t == "string" && (t = y.from(t, n)), this.tlsState === 0 ? (this.rawWrite(t), i()) : this.tlsState === 1 ? this.once("secureConnection", () => {
        this.write(
          t,
          n,
          i
        );
      }) : (this.tlsWrite(t), i()), true);
    }
    end(t = y.alloc(0), n = "utf8", i = () => {
    }) {
      return this.write(t, n, () => {
        this.ws.close(), i();
      }), this;
    }
    destroy() {
      return this.destroyed = true, this.end();
    }
  };
  a(v, "Socket"), _(v, "defaults", {
    poolQueryViaFetch: false,
    fetchEndpoint: a((t, n, i) => {
      let s;
      return i?.jwtAuth ? s = t.replace(ms, "apiauth.") : s = t.replace(ms, "api."), "https://" + s + "/sql";
    }, "fetchEndpoint"),
    fetchConnectionCache: true,
    fetchFunction: void 0,
    webSocketConstructor: void 0,
    wsProxy: a((t) => t + "/v2", "wsProxy"),
    useSecureWebSocket: true,
    forceDisablePgSSL: true,
    coalesceWrites: true,
    pipelineConnect: "password",
    subtls: void 0,
    rootCerts: "",
    pipelineTLS: false,
    disableSNI: false
  }), _(v, "opts", {});
  _e = v;
});
var Xr = I((T) => {
  "use strict";
  p();
  Object.defineProperty(T, "__esModule", { value: true });
  T.NoticeMessage = T.DataRowMessage = T.CommandCompleteMessage = T.ReadyForQueryMessage = T.NotificationResponseMessage = T.BackendKeyDataMessage = T.AuthenticationMD5Password = T.ParameterStatusMessage = T.ParameterDescriptionMessage = T.RowDescriptionMessage = T.Field = T.CopyResponse = T.CopyDataMessage = T.DatabaseError = T.copyDone = T.emptyQuery = T.replicationStart = T.portalSuspended = T.noData = T.closeComplete = T.bindComplete = T.parseComplete = void 0;
  T.parseComplete = { name: "parseComplete", length: 5 };
  T.bindComplete = { name: "bindComplete", length: 5 };
  T.closeComplete = { name: "closeComplete", length: 5 };
  T.noData = { name: "noData", length: 5 };
  T.portalSuspended = { name: "portalSuspended", length: 5 };
  T.replicationStart = { name: "replicationStart", length: 4 };
  T.emptyQuery = { name: "emptyQuery", length: 4 };
  T.copyDone = { name: "copyDone", length: 4 };
  var Nr = class Nr extends Error {
    static {
      __name(this, "Nr");
    }
    constructor(e, t, n) {
      super(
        e
      ), this.length = t, this.name = n;
    }
  };
  a(Nr, "DatabaseError");
  var Ar = Nr;
  T.DatabaseError = Ar;
  var qr = class qr {
    static {
      __name(this, "qr");
    }
    constructor(e, t) {
      this.length = e, this.chunk = t, this.name = "copyData";
    }
  };
  a(qr, "CopyDataMessage");
  var Cr = qr;
  T.CopyDataMessage = Cr;
  var Qr = class Qr {
    static {
      __name(this, "Qr");
    }
    constructor(e, t, n, i) {
      this.length = e, this.name = t, this.binary = n, this.columnTypes = new Array(i);
    }
  };
  a(Qr, "CopyResponse");
  var Tr = Qr;
  T.CopyResponse = Tr;
  var jr = class jr {
    static {
      __name(this, "jr");
    }
    constructor(e, t, n, i, s, o, u) {
      this.name = e, this.tableID = t, this.columnID = n, this.dataTypeID = i, this.dataTypeSize = s, this.dataTypeModifier = o, this.format = u;
    }
  };
  a(jr, "Field");
  var Ir = jr;
  T.Field = Ir;
  var Wr = class Wr {
    static {
      __name(this, "Wr");
    }
    constructor(e, t) {
      this.length = e, this.fieldCount = t, this.name = "rowDescription", this.fields = new Array(
        this.fieldCount
      );
    }
  };
  a(Wr, "RowDescriptionMessage");
  var Pr = Wr;
  T.RowDescriptionMessage = Pr;
  var Hr = class Hr {
    static {
      __name(this, "Hr");
    }
    constructor(e, t) {
      this.length = e, this.parameterCount = t, this.name = "parameterDescription", this.dataTypeIDs = new Array(this.parameterCount);
    }
  };
  a(Hr, "ParameterDescriptionMessage");
  var Br = Hr;
  T.ParameterDescriptionMessage = Br;
  var Gr = class Gr {
    static {
      __name(this, "Gr");
    }
    constructor(e, t, n) {
      this.length = e, this.parameterName = t, this.parameterValue = n, this.name = "parameterStatus";
    }
  };
  a(Gr, "ParameterStatusMessage");
  var Lr = Gr;
  T.ParameterStatusMessage = Lr;
  var $r = class $r {
    static {
      __name(this, "$r");
    }
    constructor(e, t) {
      this.length = e, this.salt = t, this.name = "authenticationMD5Password";
    }
  };
  a($r, "AuthenticationMD5Password");
  var Rr = $r;
  T.AuthenticationMD5Password = Rr;
  var Vr = class Vr {
    static {
      __name(this, "Vr");
    }
    constructor(e, t, n) {
      this.length = e, this.processID = t, this.secretKey = n, this.name = "backendKeyData";
    }
  };
  a(
    Vr,
    "BackendKeyDataMessage"
  );
  var Fr = Vr;
  T.BackendKeyDataMessage = Fr;
  var Kr = class Kr {
    static {
      __name(this, "Kr");
    }
    constructor(e, t, n, i) {
      this.length = e, this.processId = t, this.channel = n, this.payload = i, this.name = "notification";
    }
  };
  a(Kr, "NotificationResponseMessage");
  var Mr = Kr;
  T.NotificationResponseMessage = Mr;
  var zr = class zr {
    static {
      __name(this, "zr");
    }
    constructor(e, t) {
      this.length = e, this.status = t, this.name = "readyForQuery";
    }
  };
  a(zr, "ReadyForQueryMessage");
  var Dr = zr;
  T.ReadyForQueryMessage = Dr;
  var Yr = class Yr {
    static {
      __name(this, "Yr");
    }
    constructor(e, t) {
      this.length = e, this.text = t, this.name = "commandComplete";
    }
  };
  a(Yr, "CommandCompleteMessage");
  var kr = Yr;
  T.CommandCompleteMessage = kr;
  var Zr = class Zr {
    static {
      __name(this, "Zr");
    }
    constructor(e, t) {
      this.length = e, this.fields = t, this.name = "dataRow", this.fieldCount = t.length;
    }
  };
  a(Zr, "DataRowMessage");
  var Ur = Zr;
  T.DataRowMessage = Ur;
  var Jr = class Jr {
    static {
      __name(this, "Jr");
    }
    constructor(e, t) {
      this.length = e, this.message = t, this.name = "notice";
    }
  };
  a(Jr, "NoticeMessage");
  var Or = Jr;
  T.NoticeMessage = Or;
});
var bs = I((xt) => {
  "use strict";
  p();
  Object.defineProperty(xt, "__esModule", { value: true });
  xt.Writer = void 0;
  var tn = class tn {
    static {
      __name(this, "tn");
    }
    constructor(e = 256) {
      this.size = e, this.offset = 5, this.headerPosition = 0, this.buffer = y.allocUnsafe(e);
    }
    ensure(e) {
      var t = this.buffer.length - this.offset;
      if (t < e) {
        var n = this.buffer, i = n.length + (n.length >> 1) + e;
        this.buffer = y.allocUnsafe(
          i
        ), n.copy(this.buffer);
      }
    }
    addInt32(e) {
      return this.ensure(4), this.buffer[this.offset++] = e >>> 24 & 255, this.buffer[this.offset++] = e >>> 16 & 255, this.buffer[this.offset++] = e >>> 8 & 255, this.buffer[this.offset++] = e >>> 0 & 255, this;
    }
    addInt16(e) {
      return this.ensure(2), this.buffer[this.offset++] = e >>> 8 & 255, this.buffer[this.offset++] = e >>> 0 & 255, this;
    }
    addCString(e) {
      if (!e) this.ensure(1);
      else {
        var t = y.byteLength(e);
        this.ensure(t + 1), this.buffer.write(
          e,
          this.offset,
          "utf-8"
        ), this.offset += t;
      }
      return this.buffer[this.offset++] = 0, this;
    }
    addString(e = "") {
      var t = y.byteLength(e);
      return this.ensure(t), this.buffer.write(e, this.offset), this.offset += t, this;
    }
    add(e) {
      return this.ensure(e.length), e.copy(this.buffer, this.offset), this.offset += e.length, this;
    }
    join(e) {
      if (e) {
        this.buffer[this.headerPosition] = e;
        let t = this.offset - (this.headerPosition + 1);
        this.buffer.writeInt32BE(t, this.headerPosition + 1);
      }
      return this.buffer.slice(e ? 0 : 5, this.offset);
    }
    flush(e) {
      var t = this.join(e);
      return this.offset = 5, this.headerPosition = 0, this.buffer = y.allocUnsafe(this.size), t;
    }
  };
  a(tn, "Writer");
  var en = tn;
  xt.Writer = en;
});
var xs = I((vt) => {
  "use strict";
  p();
  Object.defineProperty(vt, "__esModule", { value: true });
  vt.serialize = void 0;
  var rn = bs(), M = new rn.Writer(), Uu = a((r) => {
    M.addInt16(3).addInt16(
      0
    );
    for (let n of Object.keys(r)) M.addCString(n).addCString(r[n]);
    M.addCString("client_encoding").addCString("UTF8");
    var e = M.addCString("").flush(), t = e.length + 4;
    return new rn.Writer().addInt32(t).add(e).flush();
  }, "startup"), Ou = a(() => {
    let r = y.allocUnsafe(8);
    return r.writeInt32BE(8, 0), r.writeInt32BE(80877103, 4), r;
  }, "requestSsl"), Nu = a((r) => M.addCString(r).flush(112), "password"), qu = a(function(r, e) {
    return M.addCString(r).addInt32(
      y.byteLength(e)
    ).addString(e), M.flush(112);
  }, "sendSASLInitialResponseMessage"), Qu = a(
    function(r) {
      return M.addString(r).flush(112);
    },
    "sendSCRAMClientFinalMessage"
  ), ju = a(
    (r) => M.addCString(r).flush(81),
    "query"
  ), Ss = [], Wu = a((r) => {
    let e = r.name || "";
    e.length > 63 && (console.error("Warning! Postgres only supports 63 characters for query names."), console.error("You supplied %s (%s)", e, e.length), console.error("This can cause conflicts and silent errors executing queries"));
    let t = r.types || Ss;
    for (var n = t.length, i = M.addCString(e).addCString(r.text).addInt16(n), s = 0; s < n; s++) i.addInt32(t[s]);
    return M.flush(80);
  }, "parse"), Oe = new rn.Writer(), Hu = a(function(r, e) {
    for (let t = 0; t < r.length; t++) {
      let n = e ? e(r[t], t) : r[t];
      n == null ? (M.addInt16(0), Oe.addInt32(-1)) : n instanceof y ? (M.addInt16(1), Oe.addInt32(n.length), Oe.add(n)) : (M.addInt16(0), Oe.addInt32(y.byteLength(
        n
      )), Oe.addString(n));
    }
  }, "writeValues"), Gu = a((r = {}) => {
    let e = r.portal || "", t = r.statement || "", n = r.binary || false, i = r.values || Ss, s = i.length;
    return M.addCString(e).addCString(t), M.addInt16(s), Hu(i, r.valueMapper), M.addInt16(s), M.add(Oe.flush()), M.addInt16(n ? 1 : 0), M.flush(66);
  }, "bind"), $u = y.from([69, 0, 0, 0, 9, 0, 0, 0, 0, 0]), Vu = a((r) => {
    if (!r || !r.portal && !r.rows) return $u;
    let e = r.portal || "", t = r.rows || 0, n = y.byteLength(e), i = 4 + n + 1 + 4, s = y.allocUnsafe(1 + i);
    return s[0] = 69, s.writeInt32BE(i, 1), s.write(e, 5, "utf-8"), s[n + 5] = 0, s.writeUInt32BE(t, s.length - 4), s;
  }, "execute"), Ku = a((r, e) => {
    let t = y.allocUnsafe(16);
    return t.writeInt32BE(16, 0), t.writeInt16BE(1234, 4), t.writeInt16BE(5678, 6), t.writeInt32BE(
      r,
      8
    ), t.writeInt32BE(e, 12), t;
  }, "cancel"), nn = a(
    (r, e) => {
      let n = 4 + y.byteLength(e) + 1, i = y.allocUnsafe(1 + n);
      return i[0] = r, i.writeInt32BE(n, 1), i.write(e, 5, "utf-8"), i[n] = 0, i;
    },
    "cstringMessage"
  ), zu = M.addCString("P").flush(68), Yu = M.addCString("S").flush(68), Zu = a((r) => r.name ? nn(68, `${r.type}${r.name || ""}`) : r.type === "P" ? zu : Yu, "describe"), Ju = a(
    (r) => {
      let e = `${r.type}${r.name || ""}`;
      return nn(67, e);
    },
    "close"
  ), Xu = a((r) => M.add(r).flush(
    100
  ), "copyData"), ec = a((r) => nn(102, r), "copyFail"), Et = a((r) => y.from([r, 0, 0, 0, 4]), "codeOnlyBuffer"), tc = Et(72), rc = Et(83), nc = Et(88), ic = Et(99), sc = {
    startup: Uu,
    password: Nu,
    requestSsl: Ou,
    sendSASLInitialResponseMessage: qu,
    sendSCRAMClientFinalMessage: Qu,
    query: ju,
    parse: Wu,
    bind: Gu,
    execute: Vu,
    describe: Zu,
    close: Ju,
    flush: a(() => tc, "flush"),
    sync: a(
      () => rc,
      "sync"
    ),
    end: a(() => nc, "end"),
    copyData: Xu,
    copyDone: a(() => ic, "copyDone"),
    copyFail: ec,
    cancel: Ku
  };
  vt.serialize = sc;
});
var Es = I((_t) => {
  "use strict";
  p();
  Object.defineProperty(_t, "__esModule", { value: true });
  _t.BufferReader = void 0;
  var oc = y.allocUnsafe(0), on2 = class on {
    static {
      __name(this, "on");
    }
    constructor(e = 0) {
      this.offset = e, this.buffer = oc, this.encoding = "utf-8";
    }
    setBuffer(e, t) {
      this.offset = e, this.buffer = t;
    }
    int16() {
      let e = this.buffer.readInt16BE(this.offset);
      return this.offset += 2, e;
    }
    byte() {
      let e = this.buffer[this.offset];
      return this.offset++, e;
    }
    int32() {
      let e = this.buffer.readInt32BE(this.offset);
      return this.offset += 4, e;
    }
    string(e) {
      let t = this.buffer.toString(this.encoding, this.offset, this.offset + e);
      return this.offset += e, t;
    }
    cstring() {
      let e = this.offset, t = e;
      for (; this.buffer[t++] !== 0; ) ;
      return this.offset = t, this.buffer.toString(this.encoding, e, t - 1);
    }
    bytes(e) {
      let t = this.buffer.slice(this.offset, this.offset + e);
      return this.offset += e, t;
    }
  };
  a(on2, "BufferReader");
  var sn = on2;
  _t.BufferReader = sn;
});
var As = I((At) => {
  "use strict";
  p();
  Object.defineProperty(At, "__esModule", { value: true });
  At.Parser = void 0;
  var D = Xr(), ac = Es(), an = 1, uc = 4, vs = an + uc, _s = y.allocUnsafe(0), cn = class cn {
    static {
      __name(this, "cn");
    }
    constructor(e) {
      if (this.buffer = _s, this.bufferLength = 0, this.bufferOffset = 0, this.reader = new ac.BufferReader(), e?.mode === "binary") throw new Error("Binary mode not supported yet");
      this.mode = e?.mode || "text";
    }
    parse(e, t) {
      this.mergeBuffer(e);
      let n = this.bufferOffset + this.bufferLength, i = this.bufferOffset;
      for (; i + vs <= n; ) {
        let s = this.buffer[i], o = this.buffer.readUInt32BE(
          i + an
        ), u = an + o;
        if (u + i <= n) {
          let c = this.handlePacket(i + vs, s, o, this.buffer);
          t(c), i += u;
        } else
          break;
      }
      i === n ? (this.buffer = _s, this.bufferLength = 0, this.bufferOffset = 0) : (this.bufferLength = n - i, this.bufferOffset = i);
    }
    mergeBuffer(e) {
      if (this.bufferLength > 0) {
        let t = this.bufferLength + e.byteLength;
        if (t + this.bufferOffset > this.buffer.byteLength) {
          let i;
          if (t <= this.buffer.byteLength && this.bufferOffset >= this.bufferLength) i = this.buffer;
          else {
            let s = this.buffer.byteLength * 2;
            for (; t >= s; ) s *= 2;
            i = y.allocUnsafe(s);
          }
          this.buffer.copy(
            i,
            0,
            this.bufferOffset,
            this.bufferOffset + this.bufferLength
          ), this.buffer = i, this.bufferOffset = 0;
        }
        e.copy(this.buffer, this.bufferOffset + this.bufferLength), this.bufferLength = t;
      } else this.buffer = e, this.bufferOffset = 0, this.bufferLength = e.byteLength;
    }
    handlePacket(e, t, n, i) {
      switch (t) {
        case 50:
          return D.bindComplete;
        case 49:
          return D.parseComplete;
        case 51:
          return D.closeComplete;
        case 110:
          return D.noData;
        case 115:
          return D.portalSuspended;
        case 99:
          return D.copyDone;
        case 87:
          return D.replicationStart;
        case 73:
          return D.emptyQuery;
        case 68:
          return this.parseDataRowMessage(
            e,
            n,
            i
          );
        case 67:
          return this.parseCommandCompleteMessage(e, n, i);
        case 90:
          return this.parseReadyForQueryMessage(e, n, i);
        case 65:
          return this.parseNotificationMessage(
            e,
            n,
            i
          );
        case 82:
          return this.parseAuthenticationResponse(e, n, i);
        case 83:
          return this.parseParameterStatusMessage(e, n, i);
        case 75:
          return this.parseBackendKeyData(e, n, i);
        case 69:
          return this.parseErrorMessage(e, n, i, "error");
        case 78:
          return this.parseErrorMessage(
            e,
            n,
            i,
            "notice"
          );
        case 84:
          return this.parseRowDescriptionMessage(e, n, i);
        case 116:
          return this.parseParameterDescriptionMessage(e, n, i);
        case 71:
          return this.parseCopyInMessage(
            e,
            n,
            i
          );
        case 72:
          return this.parseCopyOutMessage(e, n, i);
        case 100:
          return this.parseCopyData(
            e,
            n,
            i
          );
        default:
          return new D.DatabaseError("received invalid response: " + t.toString(
            16
          ), n, "error");
      }
    }
    parseReadyForQueryMessage(e, t, n) {
      this.reader.setBuffer(e, n);
      let i = this.reader.string(1);
      return new D.ReadyForQueryMessage(t, i);
    }
    parseCommandCompleteMessage(e, t, n) {
      this.reader.setBuffer(e, n);
      let i = this.reader.cstring();
      return new D.CommandCompleteMessage(
        t,
        i
      );
    }
    parseCopyData(e, t, n) {
      let i = n.slice(e, e + (t - 4));
      return new D.CopyDataMessage(
        t,
        i
      );
    }
    parseCopyInMessage(e, t, n) {
      return this.parseCopyMessage(e, t, n, "copyInResponse");
    }
    parseCopyOutMessage(e, t, n) {
      return this.parseCopyMessage(e, t, n, "copyOutResponse");
    }
    parseCopyMessage(e, t, n, i) {
      this.reader.setBuffer(e, n);
      let s = this.reader.byte() !== 0, o = this.reader.int16(), u = new D.CopyResponse(t, i, s, o);
      for (let c = 0; c < o; c++) u.columnTypes[c] = this.reader.int16();
      return u;
    }
    parseNotificationMessage(e, t, n) {
      this.reader.setBuffer(
        e,
        n
      );
      let i = this.reader.int32(), s = this.reader.cstring(), o = this.reader.cstring();
      return new D.NotificationResponseMessage(t, i, s, o);
    }
    parseRowDescriptionMessage(e, t, n) {
      this.reader.setBuffer(e, n);
      let i = this.reader.int16(), s = new D.RowDescriptionMessage(t, i);
      for (let o = 0; o < i; o++) s.fields[o] = this.parseField();
      return s;
    }
    parseField() {
      let e = this.reader.cstring(), t = this.reader.int32(), n = this.reader.int16(), i = this.reader.int32(), s = this.reader.int16(), o = this.reader.int32(), u = this.reader.int16() === 0 ? "text" : "binary";
      return new D.Field(e, t, n, i, s, o, u);
    }
    parseParameterDescriptionMessage(e, t, n) {
      this.reader.setBuffer(
        e,
        n
      );
      let i = this.reader.int16(), s = new D.ParameterDescriptionMessage(t, i);
      for (let o = 0; o < i; o++) s.dataTypeIDs[o] = this.reader.int32();
      return s;
    }
    parseDataRowMessage(e, t, n) {
      this.reader.setBuffer(e, n);
      let i = this.reader.int16(), s = new Array(i);
      for (let o = 0; o < i; o++) {
        let u = this.reader.int32();
        s[o] = u === -1 ? null : this.reader.string(u);
      }
      return new D.DataRowMessage(
        t,
        s
      );
    }
    parseParameterStatusMessage(e, t, n) {
      this.reader.setBuffer(e, n);
      let i = this.reader.cstring(), s = this.reader.cstring();
      return new D.ParameterStatusMessage(t, i, s);
    }
    parseBackendKeyData(e, t, n) {
      this.reader.setBuffer(e, n);
      let i = this.reader.int32(), s = this.reader.int32();
      return new D.BackendKeyDataMessage(t, i, s);
    }
    parseAuthenticationResponse(e, t, n) {
      this.reader.setBuffer(
        e,
        n
      );
      let i = this.reader.int32(), s = { name: "authenticationOk", length: t };
      switch (i) {
        case 0:
          break;
        case 3:
          s.length === 8 && (s.name = "authenticationCleartextPassword");
          break;
        case 5:
          if (s.length === 12) {
            s.name = "authenticationMD5Password";
            let u = this.reader.bytes(4);
            return new D.AuthenticationMD5Password(t, u);
          }
          break;
        case 10:
          s.name = "authenticationSASL", s.mechanisms = [];
          let o;
          do
            o = this.reader.cstring(), o && s.mechanisms.push(o);
          while (o);
          break;
        case 11:
          s.name = "authenticationSASLContinue", s.data = this.reader.string(t - 8);
          break;
        case 12:
          s.name = "authenticationSASLFinal", s.data = this.reader.string(t - 8);
          break;
        default:
          throw new Error("Unknown authenticationOk message type " + i);
      }
      return s;
    }
    parseErrorMessage(e, t, n, i) {
      this.reader.setBuffer(e, n);
      let s = {}, o = this.reader.string(1);
      for (; o !== "\0"; ) s[o] = this.reader.cstring(), o = this.reader.string(1);
      let u = s.M, c = i === "notice" ? new D.NoticeMessage(
        t,
        u
      ) : new D.DatabaseError(u, t, i);
      return c.severity = s.S, c.code = s.C, c.detail = s.D, c.hint = s.H, c.position = s.P, c.internalPosition = s.p, c.internalQuery = s.q, c.where = s.W, c.schema = s.s, c.table = s.t, c.column = s.c, c.dataType = s.d, c.constraint = s.n, c.file = s.F, c.line = s.L, c.routine = s.R, c;
    }
  };
  a(cn, "Parser");
  var un = cn;
  At.Parser = un;
});
var hn = I((be) => {
  "use strict";
  p();
  Object.defineProperty(be, "__esModule", { value: true });
  be.DatabaseError = be.serialize = be.parse = void 0;
  var cc = Xr();
  Object.defineProperty(
    be,
    "DatabaseError",
    { enumerable: true, get: a(function() {
      return cc.DatabaseError;
    }, "get") }
  );
  var hc = xs();
  Object.defineProperty(be, "serialize", { enumerable: true, get: a(function() {
    return hc.serialize;
  }, "get") });
  var lc = As();
  function fc(r, e) {
    let t = new lc.Parser();
    return r.on("data", (n) => t.parse(n, e)), new Promise((n) => r.on("end", () => n()));
  }
  __name(fc, "fc");
  a(fc, "parse");
  be.parse = fc;
});
var Cs = {};
se(Cs, { connect: /* @__PURE__ */ __name(() => pc, "connect") });
function pc({ socket: r, servername: e }) {
  return r.startTls(e), r;
}
__name(pc, "pc");
var Ts = z(() => {
  "use strict";
  p();
  a(pc, "connect");
});
var pn = I((of, Bs) => {
  "use strict";
  p();
  var Is = (St(), O(ws)), dc = ge().EventEmitter, {
    parse: yc,
    serialize: q
  } = hn(), Ps = q.flush(), mc = q.sync(), gc = q.end(), fn = class fn extends dc {
    static {
      __name(this, "fn");
    }
    constructor(e) {
      super(), e = e || {}, this.stream = e.stream || new Is.Socket(), this._keepAlive = e.keepAlive, this._keepAliveInitialDelayMillis = e.keepAliveInitialDelayMillis, this.lastBuffer = false, this.parsedStatements = {}, this.ssl = e.ssl || false, this._ending = false, this._emitMessage = false;
      var t = this;
      this.on("newListener", function(n) {
        n === "message" && (t._emitMessage = true);
      });
    }
    connect(e, t) {
      var n = this;
      this._connecting = true, this.stream.setNoDelay(true), this.stream.connect(
        e,
        t
      ), this.stream.once("connect", function() {
        n._keepAlive && n.stream.setKeepAlive(
          true,
          n._keepAliveInitialDelayMillis
        ), n.emit("connect");
      });
      let i = a(function(s) {
        n._ending && (s.code === "ECONNRESET" || s.code === "EPIPE") || n.emit("error", s);
      }, "reportStreamError");
      if (this.stream.on("error", i), this.stream.on("close", function() {
        n.emit("end");
      }), !this.ssl) return this.attachListeners(this.stream);
      this.stream.once("data", function(s) {
        var o = s.toString("utf8");
        switch (o) {
          case "S":
            break;
          case "N":
            return n.stream.end(), n.emit("error", new Error("The server does not support SSL connections"));
          default:
            return n.stream.end(), n.emit("error", new Error("There was an error establishing an SSL connection"));
        }
        var u = (Ts(), O(Cs));
        let c = { socket: n.stream };
        n.ssl !== true && (Object.assign(
          c,
          n.ssl
        ), "key" in n.ssl && (c.key = n.ssl.key)), Is.isIP(t) === 0 && (c.servername = t);
        try {
          n.stream = u.connect(c);
        } catch (h) {
          return n.emit("error", h);
        }
        n.attachListeners(n.stream), n.stream.on("error", i), n.emit("sslconnect");
      });
    }
    attachListeners(e) {
      e.on("end", () => {
        this.emit("end");
      }), yc(e, (t) => {
        var n = t.name === "error" ? "errorMessage" : t.name;
        this._emitMessage && this.emit("message", t), this.emit(n, t);
      });
    }
    requestSsl() {
      this.stream.write(q.requestSsl());
    }
    startup(e) {
      this.stream.write(q.startup(e));
    }
    cancel(e, t) {
      this._send(q.cancel(e, t));
    }
    password(e) {
      this._send(q.password(e));
    }
    sendSASLInitialResponseMessage(e, t) {
      this._send(q.sendSASLInitialResponseMessage(
        e,
        t
      ));
    }
    sendSCRAMClientFinalMessage(e) {
      this._send(q.sendSCRAMClientFinalMessage(e));
    }
    _send(e) {
      return this.stream.writable ? this.stream.write(e) : false;
    }
    query(e) {
      this._send(q.query(
        e
      ));
    }
    parse(e) {
      this._send(q.parse(e));
    }
    bind(e) {
      this._send(q.bind(e));
    }
    execute(e) {
      this._send(q.execute(e));
    }
    flush() {
      this.stream.writable && this.stream.write(Ps);
    }
    sync() {
      this._ending = true, this._send(Ps), this._send(mc);
    }
    ref() {
      this.stream.ref();
    }
    unref() {
      this.stream.unref();
    }
    end() {
      if (this._ending = true, !this._connecting || !this.stream.writable) {
        this.stream.end();
        return;
      }
      return this.stream.write(gc, () => {
        this.stream.end();
      });
    }
    close(e) {
      this._send(q.close(e));
    }
    describe(e) {
      this._send(q.describe(e));
    }
    sendCopyFromChunk(e) {
      this._send(q.copyData(e));
    }
    endCopyFrom() {
      this._send(q.copyDone());
    }
    sendCopyFail(e) {
      this._send(q.copyFail(e));
    }
  };
  a(fn, "Connection");
  var ln = fn;
  Bs.exports = ln;
});
var Fs = I((hf, Rs) => {
  "use strict";
  p();
  var wc = ge().EventEmitter, cf = (Ge(), O(He)), bc = tt(), dn = ji(), Sc = Xi(), xc = wt(), Ec = bt(), Ls = ys(), vc = et(), _c = pn(), yn = class yn extends wc {
    static {
      __name(this, "yn");
    }
    constructor(e) {
      super(), this.connectionParameters = new Ec(e), this.user = this.connectionParameters.user, this.database = this.connectionParameters.database, this.port = this.connectionParameters.port, this.host = this.connectionParameters.host, Object.defineProperty(this, "password", { configurable: true, enumerable: false, writable: true, value: this.connectionParameters.password }), this.replication = this.connectionParameters.replication;
      var t = e || {};
      this._Promise = t.Promise || S.Promise, this._types = new xc(t.types), this._ending = false, this._connecting = false, this._connected = false, this._connectionError = false, this._queryable = true, this.connection = t.connection || new _c({ stream: t.stream, ssl: this.connectionParameters.ssl, keepAlive: t.keepAlive || false, keepAliveInitialDelayMillis: t.keepAliveInitialDelayMillis || 0, encoding: this.connectionParameters.client_encoding || "utf8" }), this.queryQueue = [], this.binary = t.binary || vc.binary, this.processID = null, this.secretKey = null, this.ssl = this.connectionParameters.ssl || false, this.ssl && this.ssl.key && Object.defineProperty(this.ssl, "key", { enumerable: false }), this._connectionTimeoutMillis = t.connectionTimeoutMillis || 0;
    }
    _errorAllQueries(e) {
      let t = a(
        (n) => {
          m.nextTick(() => {
            n.handleError(e, this.connection);
          });
        },
        "enqueueError"
      );
      this.activeQuery && (t(this.activeQuery), this.activeQuery = null), this.queryQueue.forEach(t), this.queryQueue.length = 0;
    }
    _connect(e) {
      var t = this, n = this.connection;
      if (this._connectionCallback = e, this._connecting || this._connected) {
        let i = new Error("Client has already been connected. You cannot reuse a client.");
        m.nextTick(() => {
          e(i);
        });
        return;
      }
      this._connecting = true, this.connectionTimeoutHandle, this._connectionTimeoutMillis > 0 && (this.connectionTimeoutHandle = setTimeout(() => {
        n._ending = true, n.stream.destroy(new Error("timeout expired"));
      }, this._connectionTimeoutMillis)), this.host && this.host.indexOf("/") === 0 ? n.connect(this.host + "/.s.PGSQL." + this.port) : n.connect(this.port, this.host), n.on("connect", function() {
        t.ssl ? n.requestSsl() : n.startup(t.getStartupConf());
      }), n.on("sslconnect", function() {
        n.startup(t.getStartupConf());
      }), this._attachListeners(n), n.once("end", () => {
        let i = this._ending ? new Error("Connection terminated") : new Error("Connection terminated unexpectedly");
        clearTimeout(this.connectionTimeoutHandle), this._errorAllQueries(i), this._ending || (this._connecting && !this._connectionError ? this._connectionCallback ? this._connectionCallback(i) : this._handleErrorEvent(i) : this._connectionError || this._handleErrorEvent(
          i
        )), m.nextTick(() => {
          this.emit("end");
        });
      });
    }
    connect(e) {
      if (e) {
        this._connect(e);
        return;
      }
      return new this._Promise((t, n) => {
        this._connect((i) => {
          i ? n(i) : t();
        });
      });
    }
    _attachListeners(e) {
      e.on("authenticationCleartextPassword", this._handleAuthCleartextPassword.bind(this)), e.on("authenticationMD5Password", this._handleAuthMD5Password.bind(this)), e.on("authenticationSASL", this._handleAuthSASL.bind(this)), e.on("authenticationSASLContinue", this._handleAuthSASLContinue.bind(this)), e.on("authenticationSASLFinal", this._handleAuthSASLFinal.bind(this)), e.on("backendKeyData", this._handleBackendKeyData.bind(this)), e.on("error", this._handleErrorEvent.bind(this)), e.on(
        "errorMessage",
        this._handleErrorMessage.bind(this)
      ), e.on("readyForQuery", this._handleReadyForQuery.bind(this)), e.on("notice", this._handleNotice.bind(this)), e.on("rowDescription", this._handleRowDescription.bind(this)), e.on("dataRow", this._handleDataRow.bind(this)), e.on("portalSuspended", this._handlePortalSuspended.bind(this)), e.on(
        "emptyQuery",
        this._handleEmptyQuery.bind(this)
      ), e.on("commandComplete", this._handleCommandComplete.bind(this)), e.on("parseComplete", this._handleParseComplete.bind(this)), e.on("copyInResponse", this._handleCopyInResponse.bind(this)), e.on("copyData", this._handleCopyData.bind(this)), e.on("notification", this._handleNotification.bind(this));
    }
    _checkPgPass(e) {
      let t = this.connection;
      typeof this.password == "function" ? this._Promise.resolve().then(
        () => this.password()
      ).then((n) => {
        if (n !== void 0) {
          if (typeof n != "string") {
            t.emit("error", new TypeError("Password must be a string"));
            return;
          }
          this.connectionParameters.password = this.password = n;
        } else this.connectionParameters.password = this.password = null;
        e();
      }).catch((n) => {
        t.emit("error", n);
      }) : this.password !== null ? e() : Sc(
        this.connectionParameters,
        (n) => {
          n !== void 0 && (this.connectionParameters.password = this.password = n), e();
        }
      );
    }
    _handleAuthCleartextPassword(e) {
      this._checkPgPass(() => {
        this.connection.password(this.password);
      });
    }
    _handleAuthMD5Password(e) {
      this._checkPgPass(() => {
        let t = bc.postgresMd5PasswordHash(
          this.user,
          this.password,
          e.salt
        );
        this.connection.password(t);
      });
    }
    _handleAuthSASL(e) {
      this._checkPgPass(() => {
        this.saslSession = dn.startSession(e.mechanisms), this.connection.sendSASLInitialResponseMessage(
          this.saslSession.mechanism,
          this.saslSession.response
        );
      });
    }
    _handleAuthSASLContinue(e) {
      dn.continueSession(this.saslSession, this.password, e.data), this.connection.sendSCRAMClientFinalMessage(
        this.saslSession.response
      );
    }
    _handleAuthSASLFinal(e) {
      dn.finalizeSession(
        this.saslSession,
        e.data
      ), this.saslSession = null;
    }
    _handleBackendKeyData(e) {
      this.processID = e.processID, this.secretKey = e.secretKey;
    }
    _handleReadyForQuery(e) {
      this._connecting && (this._connecting = false, this._connected = true, clearTimeout(this.connectionTimeoutHandle), this._connectionCallback && (this._connectionCallback(null, this), this._connectionCallback = null), this.emit("connect"));
      let { activeQuery: t } = this;
      this.activeQuery = null, this.readyForQuery = true, t && t.handleReadyForQuery(this.connection), this._pulseQueryQueue();
    }
    _handleErrorWhileConnecting(e) {
      if (!this._connectionError) {
        if (this._connectionError = true, clearTimeout(this.connectionTimeoutHandle), this._connectionCallback) return this._connectionCallback(e);
        this.emit("error", e);
      }
    }
    _handleErrorEvent(e) {
      if (this._connecting) return this._handleErrorWhileConnecting(e);
      this._queryable = false, this._errorAllQueries(e), this.emit("error", e);
    }
    _handleErrorMessage(e) {
      if (this._connecting)
        return this._handleErrorWhileConnecting(e);
      let t = this.activeQuery;
      if (!t) {
        this._handleErrorEvent(
          e
        );
        return;
      }
      this.activeQuery = null, t.handleError(e, this.connection);
    }
    _handleRowDescription(e) {
      this.activeQuery.handleRowDescription(e);
    }
    _handleDataRow(e) {
      this.activeQuery.handleDataRow(
        e
      );
    }
    _handlePortalSuspended(e) {
      this.activeQuery.handlePortalSuspended(this.connection);
    }
    _handleEmptyQuery(e) {
      this.activeQuery.handleEmptyQuery(this.connection);
    }
    _handleCommandComplete(e) {
      this.activeQuery.handleCommandComplete(e, this.connection);
    }
    _handleParseComplete(e) {
      this.activeQuery.name && (this.connection.parsedStatements[this.activeQuery.name] = this.activeQuery.text);
    }
    _handleCopyInResponse(e) {
      this.activeQuery.handleCopyInResponse(
        this.connection
      );
    }
    _handleCopyData(e) {
      this.activeQuery.handleCopyData(e, this.connection);
    }
    _handleNotification(e) {
      this.emit("notification", e);
    }
    _handleNotice(e) {
      this.emit("notice", e);
    }
    getStartupConf() {
      var e = this.connectionParameters, t = { user: e.user, database: e.database }, n = e.application_name || e.fallback_application_name;
      return n && (t.application_name = n), e.replication && (t.replication = "" + e.replication), e.statement_timeout && (t.statement_timeout = String(parseInt(
        e.statement_timeout,
        10
      ))), e.lock_timeout && (t.lock_timeout = String(parseInt(e.lock_timeout, 10))), e.idle_in_transaction_session_timeout && (t.idle_in_transaction_session_timeout = String(parseInt(
        e.idle_in_transaction_session_timeout,
        10
      ))), e.options && (t.options = e.options), t;
    }
    cancel(e, t) {
      if (e.activeQuery === t) {
        var n = this.connection;
        this.host && this.host.indexOf("/") === 0 ? n.connect(this.host + "/.s.PGSQL." + this.port) : n.connect(this.port, this.host), n.on("connect", function() {
          n.cancel(
            e.processID,
            e.secretKey
          );
        });
      } else e.queryQueue.indexOf(t) !== -1 && e.queryQueue.splice(e.queryQueue.indexOf(t), 1);
    }
    setTypeParser(e, t, n) {
      return this._types.setTypeParser(e, t, n);
    }
    getTypeParser(e, t) {
      return this._types.getTypeParser(e, t);
    }
    escapeIdentifier(e) {
      return '"' + e.replace(
        /"/g,
        '""'
      ) + '"';
    }
    escapeLiteral(e) {
      for (var t = false, n = "'", i = 0; i < e.length; i++) {
        var s = e[i];
        s === "'" ? n += s + s : s === "\\" ? (n += s + s, t = true) : n += s;
      }
      return n += "'", t === true && (n = " E" + n), n;
    }
    _pulseQueryQueue() {
      if (this.readyForQuery === true) if (this.activeQuery = this.queryQueue.shift(), this.activeQuery) {
        this.readyForQuery = false, this.hasExecuted = true;
        let e = this.activeQuery.submit(this.connection);
        e && m.nextTick(() => {
          this.activeQuery.handleError(e, this.connection), this.readyForQuery = true, this._pulseQueryQueue();
        });
      } else this.hasExecuted && (this.activeQuery = null, this.emit("drain"));
    }
    query(e, t, n) {
      var i, s, o, u, c;
      if (e == null) throw new TypeError("Client was passed a null or undefined query");
      return typeof e.submit == "function" ? (o = e.query_timeout || this.connectionParameters.query_timeout, s = i = e, typeof t == "function" && (i.callback = i.callback || t)) : (o = this.connectionParameters.query_timeout, i = new Ls(
        e,
        t,
        n
      ), i.callback || (s = new this._Promise((h, l) => {
        i.callback = (d, b) => d ? l(d) : h(b);
      }))), o && (c = i.callback, u = setTimeout(() => {
        var h = new Error("Query read timeout");
        m.nextTick(
          () => {
            i.handleError(h, this.connection);
          }
        ), c(h), i.callback = () => {
        };
        var l = this.queryQueue.indexOf(i);
        l > -1 && this.queryQueue.splice(l, 1), this._pulseQueryQueue();
      }, o), i.callback = (h, l) => {
        clearTimeout(u), c(h, l);
      }), this.binary && !i.binary && (i.binary = true), i._result && !i._result._types && (i._result._types = this._types), this._queryable ? this._ending ? (m.nextTick(() => {
        i.handleError(
          new Error("Client was closed and is not queryable"),
          this.connection
        );
      }), s) : (this.queryQueue.push(i), this._pulseQueryQueue(), s) : (m.nextTick(
        () => {
          i.handleError(new Error("Client has encountered a connection error and is not queryable"), this.connection);
        }
      ), s);
    }
    ref() {
      this.connection.ref();
    }
    unref() {
      this.connection.unref();
    }
    end(e) {
      if (this._ending = true, !this.connection._connecting) if (e) e();
      else return this._Promise.resolve();
      if (this.activeQuery || !this._queryable ? this.connection.stream.destroy() : this.connection.end(), e) this.connection.once("end", e);
      else return new this._Promise((t) => {
        this.connection.once("end", t);
      });
    }
  };
  a(yn, "Client");
  var Ct = yn;
  Ct.Query = Ls;
  Rs.exports = Ct;
});
var Us = I((pf, ks) => {
  "use strict";
  p();
  var Ac = ge().EventEmitter, Ms = a(function() {
  }, "NOOP"), Ds = a(
    (r, e) => {
      let t = r.findIndex(e);
      return t === -1 ? void 0 : r.splice(t, 1)[0];
    },
    "removeWhere"
  ), wn = class wn {
    static {
      __name(this, "wn");
    }
    constructor(e, t, n) {
      this.client = e, this.idleListener = t, this.timeoutId = n;
    }
  };
  a(wn, "IdleItem");
  var mn = wn, bn = class bn {
    static {
      __name(this, "bn");
    }
    constructor(e) {
      this.callback = e;
    }
  };
  a(bn, "PendingItem");
  var Ne = bn;
  function Cc() {
    throw new Error("Release called on client which has already been released to the pool.");
  }
  __name(Cc, "Cc");
  a(Cc, "throwOnDoubleRelease");
  function Tt(r, e) {
    if (e) return { callback: e, result: void 0 };
    let t, n, i = a(function(o, u) {
      o ? t(o) : n(u);
    }, "cb"), s = new r(function(o, u) {
      n = o, t = u;
    }).catch((o) => {
      throw Error.captureStackTrace(
        o
      ), o;
    });
    return { callback: i, result: s };
  }
  __name(Tt, "Tt");
  a(Tt, "promisify");
  function Tc(r, e) {
    return a(
      /* @__PURE__ */ __name(function t(n) {
        n.client = e, e.removeListener("error", t), e.on("error", () => {
          r.log("additional client error after disconnection due to error", n);
        }), r._remove(e), r.emit("error", n, e);
      }, "t"),
      "idleListener"
    );
  }
  __name(Tc, "Tc");
  a(Tc, "makeIdleListener");
  var Sn = class Sn extends Ac {
    static {
      __name(this, "Sn");
    }
    constructor(e, t) {
      super(), this.options = Object.assign({}, e), e != null && "password" in e && Object.defineProperty(
        this.options,
        "password",
        { configurable: true, enumerable: false, writable: true, value: e.password }
      ), e != null && e.ssl && e.ssl.key && Object.defineProperty(this.options.ssl, "key", { enumerable: false }), this.options.max = this.options.max || this.options.poolSize || 10, this.options.maxUses = this.options.maxUses || 1 / 0, this.options.allowExitOnIdle = this.options.allowExitOnIdle || false, this.options.maxLifetimeSeconds = this.options.maxLifetimeSeconds || 0, this.log = this.options.log || function() {
      }, this.Client = this.options.Client || t || It().Client, this.Promise = this.options.Promise || S.Promise, typeof this.options.idleTimeoutMillis > "u" && (this.options.idleTimeoutMillis = 1e4), this._clients = [], this._idle = [], this._expired = /* @__PURE__ */ new WeakSet(), this._pendingQueue = [], this._endCallback = void 0, this.ending = false, this.ended = false;
    }
    _isFull() {
      return this._clients.length >= this.options.max;
    }
    _pulseQueue() {
      if (this.log("pulse queue"), this.ended) {
        this.log("pulse queue ended");
        return;
      }
      if (this.ending) {
        this.log(
          "pulse queue on ending"
        ), this._idle.length && this._idle.slice().map((t) => {
          this._remove(
            t.client
          );
        }), this._clients.length || (this.ended = true, this._endCallback());
        return;
      }
      if (!this._pendingQueue.length) {
        this.log("no queued requests");
        return;
      }
      if (!this._idle.length && this._isFull()) return;
      let e = this._pendingQueue.shift();
      if (this._idle.length) {
        let t = this._idle.pop();
        clearTimeout(t.timeoutId);
        let n = t.client;
        n.ref && n.ref();
        let i = t.idleListener;
        return this._acquireClient(n, e, i, false);
      }
      if (!this._isFull()) return this.newClient(e);
      throw new Error("unexpected condition");
    }
    _remove(e) {
      let t = Ds(this._idle, (n) => n.client === e);
      t !== void 0 && clearTimeout(t.timeoutId), this._clients = this._clients.filter((n) => n !== e), e.end(), this.emit("remove", e);
    }
    connect(e) {
      if (this.ending) {
        let i = new Error("Cannot use a pool after calling end on the pool");
        return e ? e(i) : this.Promise.reject(
          i
        );
      }
      let t = Tt(this.Promise, e), n = t.result;
      if (this._isFull() || this._idle.length) {
        if (this._idle.length && m.nextTick(() => this._pulseQueue()), !this.options.connectionTimeoutMillis)
          return this._pendingQueue.push(new Ne(t.callback)), n;
        let i = a((u, c, h) => {
          clearTimeout(
            o
          ), t.callback(u, c, h);
        }, "queueCallback"), s = new Ne(i), o = setTimeout(() => {
          Ds(
            this._pendingQueue,
            (u) => u.callback === i
          ), s.timedOut = true, t.callback(new Error("timeout exceeded when trying to connect"));
        }, this.options.connectionTimeoutMillis);
        return this._pendingQueue.push(s), n;
      }
      return this.newClient(new Ne(t.callback)), n;
    }
    newClient(e) {
      let t = new this.Client(this.options);
      this._clients.push(t);
      let n = Tc(this, t);
      this.log("checking client timeout");
      let i, s = false;
      this.options.connectionTimeoutMillis && (i = setTimeout(() => {
        this.log("ending client due to timeout"), s = true, t.connection ? t.connection.stream.destroy() : t.end();
      }, this.options.connectionTimeoutMillis)), this.log("connecting new client"), t.connect((o) => {
        if (i && clearTimeout(i), t.on("error", n), o) this.log("client failed to connect", o), this._clients = this._clients.filter((u) => u !== t), s && (o.message = "Connection terminated due to connection timeout"), this._pulseQueue(), e.timedOut || e.callback(
          o,
          void 0,
          Ms
        );
        else {
          if (this.log("new client connected"), this.options.maxLifetimeSeconds !== 0) {
            let u = setTimeout(() => {
              this.log("ending client due to expired lifetime"), this._expired.add(t), this._idle.findIndex((h) => h.client === t) !== -1 && this._acquireClient(
                t,
                new Ne((h, l, d) => d()),
                n,
                false
              );
            }, this.options.maxLifetimeSeconds * 1e3);
            u.unref(), t.once(
              "end",
              () => clearTimeout(u)
            );
          }
          return this._acquireClient(t, e, n, true);
        }
      });
    }
    _acquireClient(e, t, n, i) {
      i && this.emit("connect", e), this.emit("acquire", e), e.release = this._releaseOnce(e, n), e.removeListener("error", n), t.timedOut ? i && this.options.verify ? this.options.verify(
        e,
        e.release
      ) : e.release() : i && this.options.verify ? this.options.verify(e, (s) => {
        if (s) return e.release(s), t.callback(s, void 0, Ms);
        t.callback(void 0, e, e.release);
      }) : t.callback(
        void 0,
        e,
        e.release
      );
    }
    _releaseOnce(e, t) {
      let n = false;
      return (i) => {
        n && Cc(), n = true, this._release(
          e,
          t,
          i
        );
      };
    }
    _release(e, t, n) {
      if (e.on("error", t), e._poolUseCount = (e._poolUseCount || 0) + 1, this.emit("release", n, e), n || this.ending || !e._queryable || e._ending || e._poolUseCount >= this.options.maxUses) {
        e._poolUseCount >= this.options.maxUses && this.log("remove expended client"), this._remove(e), this._pulseQueue();
        return;
      }
      if (this._expired.has(e)) {
        this.log("remove expired client"), this._expired.delete(e), this._remove(e), this._pulseQueue();
        return;
      }
      let s;
      this.options.idleTimeoutMillis && (s = setTimeout(() => {
        this.log("remove idle client"), this._remove(e);
      }, this.options.idleTimeoutMillis), this.options.allowExitOnIdle && s.unref()), this.options.allowExitOnIdle && e.unref(), this._idle.push(new mn(e, t, s)), this._pulseQueue();
    }
    query(e, t, n) {
      if (typeof e == "function") {
        let s = Tt(this.Promise, e);
        return x(function() {
          return s.callback(new Error("Passing a function as the first parameter to pool.query is not supported"));
        }), s.result;
      }
      typeof t == "function" && (n = t, t = void 0);
      let i = Tt(this.Promise, n);
      return n = i.callback, this.connect((s, o) => {
        if (s)
          return n(s);
        let u = false, c = a((h) => {
          u || (u = true, o.release(h), n(h));
        }, "onError");
        o.once("error", c), this.log("dispatching query");
        try {
          o.query(e, t, (h, l) => {
            if (this.log("query dispatched"), o.removeListener("error", c), !u) return u = true, o.release(h), h ? n(h) : n(
              void 0,
              l
            );
          });
        } catch (h) {
          return o.release(h), n(h);
        }
      }), i.result;
    }
    end(e) {
      if (this.log("ending"), this.ending) {
        let n = new Error("Called end on pool more than once");
        return e ? e(n) : this.Promise.reject(n);
      }
      this.ending = true;
      let t = Tt(this.Promise, e);
      return this._endCallback = t.callback, this._pulseQueue(), t.result;
    }
    get waitingCount() {
      return this._pendingQueue.length;
    }
    get idleCount() {
      return this._idle.length;
    }
    get expiredCount() {
      return this._clients.reduce((e, t) => e + (this._expired.has(t) ? 1 : 0), 0);
    }
    get totalCount() {
      return this._clients.length;
    }
  };
  a(Sn, "Pool");
  var gn = Sn;
  ks.exports = gn;
});
var Os = {};
se(Os, { default: /* @__PURE__ */ __name(() => Ic, "default") });
var Ic;
var Ns = z(() => {
  "use strict";
  p();
  Ic = {};
});
var qs = I((gf, Pc) => {
  Pc.exports = { name: "pg", version: "8.8.0", description: "PostgreSQL client - pure javascript & libpq with the same API", keywords: [
    "database",
    "libpq",
    "pg",
    "postgre",
    "postgres",
    "postgresql",
    "rdbms"
  ], homepage: "https://github.com/brianc/node-postgres", repository: { type: "git", url: "git://github.com/brianc/node-postgres.git", directory: "packages/pg" }, author: "Brian Carlson <brian.m.carlson@gmail.com>", main: "./lib", dependencies: {
    "buffer-writer": "2.0.0",
    "packet-reader": "1.0.0",
    "pg-connection-string": "^2.5.0",
    "pg-pool": "^3.5.2",
    "pg-protocol": "^1.5.0",
    "pg-types": "^2.1.0",
    pgpass: "1.x"
  }, devDependencies: { async: "2.6.4", bluebird: "3.5.2", co: "4.6.0", "pg-copy-streams": "0.3.0" }, peerDependencies: { "pg-native": ">=3.0.1" }, peerDependenciesMeta: {
    "pg-native": { optional: true }
  }, scripts: { test: "make test-all" }, files: ["lib", "SPONSORS.md"], license: "MIT", engines: { node: ">= 8.0.0" }, gitHead: "c99fb2c127ddf8d712500db2c7b9a5491a178655" };
});
var Ws = I((wf, js) => {
  "use strict";
  p();
  var Qs = ge().EventEmitter, Bc = (Ge(), O(He)), xn = tt(), qe = js.exports = function(r, e, t) {
    Qs.call(this), r = xn.normalizeQueryConfig(r, e, t), this.text = r.text, this.values = r.values, this.name = r.name, this.callback = r.callback, this.state = "new", this._arrayMode = r.rowMode === "array", this._emitRowEvents = false, this.on("newListener", function(n) {
      n === "row" && (this._emitRowEvents = true);
    }.bind(this));
  };
  Bc.inherits(
    qe,
    Qs
  );
  var Lc = { sqlState: "code", statementPosition: "position", messagePrimary: "message", context: "where", schemaName: "schema", tableName: "table", columnName: "column", dataTypeName: "dataType", constraintName: "constraint", sourceFile: "file", sourceLine: "line", sourceFunction: "routine" };
  qe.prototype.handleError = function(r) {
    var e = this.native.pq.resultErrorFields();
    if (e) for (var t in e) {
      var n = Lc[t] || t;
      r[n] = e[t];
    }
    this.callback ? this.callback(r) : this.emit("error", r), this.state = "error";
  };
  qe.prototype.then = function(r, e) {
    return this._getPromise().then(r, e);
  };
  qe.prototype.catch = function(r) {
    return this._getPromise().catch(r);
  };
  qe.prototype._getPromise = function() {
    return this._promise ? this._promise : (this._promise = new Promise(function(r, e) {
      this._once("end", r), this._once(
        "error",
        e
      );
    }.bind(this)), this._promise);
  };
  qe.prototype.submit = function(r) {
    this.state = "running";
    var e = this;
    this.native = r.native, r.native.arrayMode = this._arrayMode;
    var t = a(
      function(s, o, u) {
        if (r.native.arrayMode = false, x(function() {
          e.emit("_done");
        }), s) return e.handleError(s);
        e._emitRowEvents && (u.length > 1 ? o.forEach((c, h) => {
          c.forEach((l) => {
            e.emit(
              "row",
              l,
              u[h]
            );
          });
        }) : o.forEach(function(c) {
          e.emit("row", c, u);
        })), e.state = "end", e.emit(
          "end",
          u
        ), e.callback && e.callback(null, u);
      },
      "after"
    );
    if (m.domain && (t = m.domain.bind(
      t
    )), this.name) {
      this.name.length > 63 && (console.error("Warning! Postgres only supports 63 characters for query names."), console.error(
        "You supplied %s (%s)",
        this.name,
        this.name.length
      ), console.error("This can cause conflicts and silent errors executing queries"));
      var n = (this.values || []).map(xn.prepareValue);
      if (r.namedQueries[this.name]) {
        if (this.text && r.namedQueries[this.name] !== this.text) {
          let s = new Error(`Prepared statements must be unique - '${this.name}' was used for a different statement`);
          return t(s);
        }
        return r.native.execute(this.name, n, t);
      }
      return r.native.prepare(
        this.name,
        this.text,
        n.length,
        function(s) {
          return s ? t(s) : (r.namedQueries[e.name] = e.text, e.native.execute(e.name, n, t));
        }
      );
    } else if (this.values) {
      if (!Array.isArray(this.values)) {
        let s = new Error("Query values must be an array");
        return t(s);
      }
      var i = this.values.map(xn.prepareValue);
      r.native.query(this.text, i, t);
    } else r.native.query(this.text, t);
  };
});
var Vs = I((Ef, $s) => {
  "use strict";
  p();
  var Rc = (Ns(), O(Os)), Fc = wt(), xf = qs(), Hs = ge().EventEmitter, Mc = (Ge(), O(He)), Dc = bt(), Gs = Ws(), J = $s.exports = function(r) {
    Hs.call(this), r = r || {}, this._Promise = r.Promise || S.Promise, this._types = new Fc(r.types), this.native = new Rc({ types: this._types }), this._queryQueue = [], this._ending = false, this._connecting = false, this._connected = false, this._queryable = true;
    var e = this.connectionParameters = new Dc(
      r
    );
    this.user = e.user, Object.defineProperty(this, "password", {
      configurable: true,
      enumerable: false,
      writable: true,
      value: e.password
    }), this.database = e.database, this.host = e.host, this.port = e.port, this.namedQueries = {};
  };
  J.Query = Gs;
  Mc.inherits(J, Hs);
  J.prototype._errorAllQueries = function(r) {
    let e = a(
      (t) => {
        m.nextTick(() => {
          t.native = this.native, t.handleError(r);
        });
      },
      "enqueueError"
    );
    this._hasActiveQuery() && (e(this._activeQuery), this._activeQuery = null), this._queryQueue.forEach(e), this._queryQueue.length = 0;
  };
  J.prototype._connect = function(r) {
    var e = this;
    if (this._connecting) {
      m.nextTick(() => r(new Error("Client has already been connected. You cannot reuse a client.")));
      return;
    }
    this._connecting = true, this.connectionParameters.getLibpqConnectionString(function(t, n) {
      if (t) return r(
        t
      );
      e.native.connect(n, function(i) {
        if (i) return e.native.end(), r(i);
        e._connected = true, e.native.on("error", function(s) {
          e._queryable = false, e._errorAllQueries(s), e.emit("error", s);
        }), e.native.on("notification", function(s) {
          e.emit("notification", { channel: s.relname, payload: s.extra });
        }), e.emit("connect"), e._pulseQueryQueue(true), r();
      });
    });
  };
  J.prototype.connect = function(r) {
    if (r) {
      this._connect(r);
      return;
    }
    return new this._Promise(
      (e, t) => {
        this._connect((n) => {
          n ? t(n) : e();
        });
      }
    );
  };
  J.prototype.query = function(r, e, t) {
    var n, i, s, o, u;
    if (r == null) throw new TypeError("Client was passed a null or undefined query");
    if (typeof r.submit == "function") s = r.query_timeout || this.connectionParameters.query_timeout, i = n = r, typeof e == "function" && (r.callback = e);
    else if (s = this.connectionParameters.query_timeout, n = new Gs(r, e, t), !n.callback) {
      let c, h;
      i = new this._Promise((l, d) => {
        c = l, h = d;
      }), n.callback = (l, d) => l ? h(l) : c(d);
    }
    return s && (u = n.callback, o = setTimeout(() => {
      var c = new Error("Query read timeout");
      m.nextTick(() => {
        n.handleError(c, this.connection);
      }), u(c), n.callback = () => {
      };
      var h = this._queryQueue.indexOf(n);
      h > -1 && this._queryQueue.splice(h, 1), this._pulseQueryQueue();
    }, s), n.callback = (c, h) => {
      clearTimeout(o), u(c, h);
    }), this._queryable ? this._ending ? (n.native = this.native, m.nextTick(() => {
      n.handleError(
        new Error("Client was closed and is not queryable")
      );
    }), i) : (this._queryQueue.push(
      n
    ), this._pulseQueryQueue(), i) : (n.native = this.native, m.nextTick(() => {
      n.handleError(
        new Error("Client has encountered a connection error and is not queryable")
      );
    }), i);
  };
  J.prototype.end = function(r) {
    var e = this;
    this._ending = true, this._connected || this.once(
      "connect",
      this.end.bind(this, r)
    );
    var t;
    return r || (t = new this._Promise(function(n, i) {
      r = a((s) => s ? i(s) : n(), "cb");
    })), this.native.end(function() {
      e._errorAllQueries(new Error(
        "Connection terminated"
      )), m.nextTick(() => {
        e.emit("end"), r && r();
      });
    }), t;
  };
  J.prototype._hasActiveQuery = function() {
    return this._activeQuery && this._activeQuery.state !== "error" && this._activeQuery.state !== "end";
  };
  J.prototype._pulseQueryQueue = function(r) {
    if (this._connected && !this._hasActiveQuery()) {
      var e = this._queryQueue.shift();
      if (!e) {
        r || this.emit("drain");
        return;
      }
      this._activeQuery = e, e.submit(this);
      var t = this;
      e.once(
        "_done",
        function() {
          t._pulseQueryQueue();
        }
      );
    }
  };
  J.prototype.cancel = function(r) {
    this._activeQuery === r ? this.native.cancel(function() {
    }) : this._queryQueue.indexOf(r) !== -1 && this._queryQueue.splice(this._queryQueue.indexOf(r), 1);
  };
  J.prototype.ref = function() {
  };
  J.prototype.unref = function() {
  };
  J.prototype.setTypeParser = function(r, e, t) {
    return this._types.setTypeParser(r, e, t);
  };
  J.prototype.getTypeParser = function(r, e) {
    return this._types.getTypeParser(r, e);
  };
});
var En = I((Af, Ks) => {
  "use strict";
  p();
  Ks.exports = Vs();
});
var It = I((Tf, nt) => {
  "use strict";
  p();
  var kc = Fs(), Uc = et(), Oc = pn(), Nc = Us(), { DatabaseError: qc } = hn(), Qc = a((r) => {
    var e;
    return e = class extends Nc {
      static {
        __name(this, "e");
      }
      constructor(n) {
        super(n, r);
      }
    }, a(e, "BoundPool"), e;
  }, "poolFactory"), vn = a(function(r) {
    this.defaults = Uc, this.Client = r, this.Query = this.Client.Query, this.Pool = Qc(this.Client), this._pools = [], this.Connection = Oc, this.types = Xe(), this.DatabaseError = qc;
  }, "PG");
  typeof m.env.NODE_PG_FORCE_NATIVE < "u" ? nt.exports = new vn(En()) : (nt.exports = new vn(kc), Object.defineProperty(nt.exports, "native", { configurable: true, enumerable: false, get() {
    var r = null;
    try {
      r = new vn(En());
    } catch (e) {
      if (e.code !== "MODULE_NOT_FOUND") throw e;
    }
    return Object.defineProperty(nt.exports, "native", { value: r }), r;
  } }));
});
p();
var Bt = Te(It());
St();
p();
St();
mr();
var Zs = Te(tt());
var Js = Te(wt());
function jc(r) {
  return r instanceof y ? "\\x" + r.toString("hex") : r;
}
__name(jc, "jc");
a(jc, "encodeBuffersAsBytea");
var Pt = class Pt2 extends Error {
  static {
    __name(this, "Pt");
  }
  constructor(t) {
    super(t);
    _(
      this,
      "name",
      "NeonDbError"
    );
    _(this, "severity");
    _(this, "code");
    _(this, "detail");
    _(this, "hint");
    _(this, "position");
    _(this, "internalPosition");
    _(this, "internalQuery");
    _(this, "where");
    _(this, "schema");
    _(this, "table");
    _(this, "column");
    _(this, "dataType");
    _(
      this,
      "constraint"
    );
    _(this, "file");
    _(this, "line");
    _(this, "routine");
    _(this, "sourceError");
    "captureStackTrace" in Error && typeof Error.captureStackTrace == "function" && Error.captureStackTrace(this, Pt2);
  }
};
a(Pt, "NeonDbError");
var pe = Pt;
var zs = "transaction() expects an array of queries, or a function returning an array of queries";
var Wc = ["severity", "code", "detail", "hint", "position", "internalPosition", "internalQuery", "where", "schema", "table", "column", "dataType", "constraint", "file", "line", "routine"];
function Xs(r, {
  arrayMode: e,
  fullResults: t,
  fetchOptions: n,
  isolationLevel: i,
  readOnly: s,
  deferrable: o,
  queryCallback: u,
  resultCallback: c,
  authToken: h
} = {}) {
  if (!r) throw new Error("No database connection string was provided to `neon()`. Perhaps an environment variable has not been set?");
  let l;
  try {
    l = yr(r);
  } catch {
    throw new Error("Database connection string provided to `neon()` is not a valid URL. Connection string: " + String(r));
  }
  let { protocol: d, username: b, hostname: C, port: B, pathname: Q } = l;
  if (d !== "postgres:" && d !== "postgresql:" || !b || !C || !Q) throw new Error("Database connection string format for `neon()` should be: postgresql://user:password@host.tld/dbname?option=value");
  function X(A, ...g) {
    let P, K;
    if (typeof A == "string") P = A, K = g[1], g = g[0] ?? [];
    else {
      P = "";
      for (let j = 0; j < A.length; j++)
        P += A[j], j < g.length && (P += "$" + (j + 1));
    }
    g = g.map((j) => jc((0, Zs.prepareValue)(j)));
    let k = {
      query: P,
      params: g
    };
    return u && u(k), Hc(de, k, K);
  }
  __name(X, "X");
  a(X, "resolve"), X.transaction = async (A, g) => {
    if (typeof A == "function" && (A = A(X)), !Array.isArray(A)) throw new Error(zs);
    A.forEach(
      (k) => {
        if (k[Symbol.toStringTag] !== "NeonQueryPromise") throw new Error(zs);
      }
    );
    let P = A.map((k) => k.parameterizedQuery), K = A.map((k) => k.opts ?? {});
    return de(P, K, g);
  };
  async function de(A, g, P) {
    let { fetchEndpoint: K, fetchFunction: k } = _e, j = Array.isArray(A) ? { queries: A } : A, ee = n ?? {}, oe = e ?? false, R = t ?? false, $ = i, ce = s, ye = o;
    P !== void 0 && (P.fetchOptions !== void 0 && (ee = {
      ...ee,
      ...P.fetchOptions
    }), P.arrayMode !== void 0 && (oe = P.arrayMode), P.fullResults !== void 0 && (R = P.fullResults), P.isolationLevel !== void 0 && ($ = P.isolationLevel), P.readOnly !== void 0 && (ce = P.readOnly), P.deferrable !== void 0 && (ye = P.deferrable)), g !== void 0 && !Array.isArray(
      g
    ) && g.fetchOptions !== void 0 && (ee = { ...ee, ...g.fetchOptions });
    let Se = h;
    !Array.isArray(
      g
    ) && g?.authToken !== void 0 && (Se = g.authToken);
    let je = typeof K == "function" ? K(C, B, { jwtAuth: Se !== void 0 }) : K, he = { "Neon-Connection-String": r, "Neon-Raw-Text-Output": "true", "Neon-Array-Mode": "true" }, it = await Gc(Se);
    it && (he.Authorization = `Bearer ${it}`), Array.isArray(
      A
    ) && ($ !== void 0 && (he["Neon-Batch-Isolation-Level"] = $), ce !== void 0 && (he["Neon-Batch-Read-Only"] = String(ce)), ye !== void 0 && (he["Neon-Batch-Deferrable"] = String(ye)));
    let te;
    try {
      te = await (k ?? fetch)(je, {
        method: "POST",
        body: JSON.stringify(j),
        headers: he,
        ...ee
      });
    } catch (W) {
      let H = new pe(`Error connecting to database: ${W.message}`);
      throw H.sourceError = W, H;
    }
    if (te.ok) {
      let W = await te.json();
      if (Array.isArray(A)) {
        let H = W.results;
        if (!Array.isArray(H)) throw new pe("Neon internal error: unexpected result format");
        return H.map((Ae, xe) => {
          let Lt = g[xe] ?? {}, ro = Lt.arrayMode ?? oe, no = Lt.fullResults ?? R;
          return Ys(Ae, {
            arrayMode: ro,
            fullResults: no,
            parameterizedQuery: A[xe],
            resultCallback: c,
            types: Lt.types
          });
        });
      } else {
        let H = g ?? {}, Ae = H.arrayMode ?? oe, xe = H.fullResults ?? R;
        return Ys(
          W,
          { arrayMode: Ae, fullResults: xe, parameterizedQuery: A, resultCallback: c, types: H.types }
        );
      }
    } else {
      let { status: W } = te;
      if (W === 400) {
        let H = await te.json(), Ae = new pe(H.message);
        for (let xe of Wc)
          Ae[xe] = H[xe] ?? void 0;
        throw Ae;
      } else {
        let H = await te.text();
        throw new pe(`Server error (HTTP status ${W}): ${H}`);
      }
    }
  }
  __name(de, "de");
  return a(de, "execute"), X;
}
__name(Xs, "Xs");
a(Xs, "neon");
function Hc(r, e, t) {
  return { [Symbol.toStringTag]: "NeonQueryPromise", parameterizedQuery: e, opts: t, then: a(
    (n, i) => r(e, t).then(n, i),
    "then"
  ), catch: a((n) => r(e, t).catch(n), "catch"), finally: a((n) => r(
    e,
    t
  ).finally(n), "finally") };
}
__name(Hc, "Hc");
a(Hc, "createNeonQueryPromise");
function Ys(r, {
  arrayMode: e,
  fullResults: t,
  parameterizedQuery: n,
  resultCallback: i,
  types: s
}) {
  let o = new Js.default(
    s
  ), u = r.fields.map((l) => l.name), c = r.fields.map((l) => o.getTypeParser(l.dataTypeID)), h = e === true ? r.rows.map((l) => l.map((d, b) => d === null ? null : c[b](d))) : r.rows.map((l) => Object.fromEntries(
    l.map((d, b) => [u[b], d === null ? null : c[b](d)])
  ));
  return i && i(n, r, h, { arrayMode: e, fullResults: t }), t ? (r.viaNeonFetch = true, r.rowAsArray = e, r.rows = h, r._parsers = c, r._types = o, r) : h;
}
__name(Ys, "Ys");
a(Ys, "processQueryResult");
async function Gc(r) {
  if (typeof r == "string") return r;
  if (typeof r == "function") try {
    return await Promise.resolve(r());
  } catch (e) {
    let t = new pe("Error getting auth token.");
    throw e instanceof Error && (t = new pe(`Error getting auth token: ${e.message}`)), t;
  }
}
__name(Gc, "Gc");
a(Gc, "getAuthToken");
var to = Te(bt());
var Qe = Te(It());
var An = class An2 extends Bt.Client {
  static {
    __name(this, "An");
  }
  constructor(t) {
    super(t);
    this.config = t;
  }
  get neonConfig() {
    return this.connection.stream;
  }
  connect(t) {
    let { neonConfig: n } = this;
    n.forceDisablePgSSL && (this.ssl = this.connection.ssl = false), this.ssl && n.useSecureWebSocket && console.warn("SSL is enabled for both Postgres (e.g. ?sslmode=require in the connection string + forceDisablePgSSL = false) and the WebSocket tunnel (useSecureWebSocket = true). Double encryption will increase latency and CPU usage. It may be appropriate to disable SSL in the Postgres connection parameters or set forceDisablePgSSL = true.");
    let i = this.config?.host !== void 0 || this.config?.connectionString !== void 0 || m.env.PGHOST !== void 0, s = m.env.USER ?? m.env.USERNAME;
    if (!i && this.host === "localhost" && this.user === s && this.database === s && this.password === null) throw new Error(`No database host or connection string was set, and key parameters have default values (host: localhost, user: ${s}, db: ${s}, password: null). Is an environment variable missing? Alternatively, if you intended to connect with these parameters, please set the host to 'localhost' explicitly.`);
    let o = super.connect(t), u = n.pipelineTLS && this.ssl, c = n.pipelineConnect === "password";
    if (!u && !n.pipelineConnect) return o;
    let h = this.connection;
    if (u && h.on("connect", () => h.stream.emit("data", "S")), c) {
      h.removeAllListeners(
        "authenticationCleartextPassword"
      ), h.removeAllListeners("readyForQuery"), h.once(
        "readyForQuery",
        () => h.on("readyForQuery", this._handleReadyForQuery.bind(this))
      );
      let l = this.ssl ? "sslconnect" : "connect";
      h.on(l, () => {
        this._handleAuthCleartextPassword(), this._handleReadyForQuery();
      });
    }
    return o;
  }
  async _handleAuthSASLContinue(t) {
    let n = this.saslSession, i = this.password, s = t.data;
    if (n.message !== "SASLInitialResponse" || typeof i != "string" || typeof s != "string") throw new Error("SASL: protocol error");
    let o = Object.fromEntries(s.split(",").map((te) => {
      if (!/^.=/.test(te)) throw new Error("SASL: Invalid attribute pair entry");
      let W = te[0], H = te.substring(2);
      return [W, H];
    })), u = o.r, c = o.s, h = o.i;
    if (!u || !/^[!-+--~]+$/.test(u)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: nonce missing/unprintable");
    if (!c || !/^(?:[a-zA-Z0-9+/]{4})*(?:[a-zA-Z0-9+/]{2}==|[a-zA-Z0-9+/]{3}=)?$/.test(c)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: salt missing/not base64");
    if (!h || !/^[1-9][0-9]*$/.test(h)) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: missing/invalid iteration count");
    if (!u.startsWith(n.clientNonce)) throw new Error(
      "SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce does not start with client nonce"
    );
    if (u.length === n.clientNonce.length) throw new Error("SASL: SCRAM-SERVER-FIRST-MESSAGE: server nonce is too short");
    let l = parseInt(h, 10), d = y.from(c, "base64"), b = new TextEncoder(), C = b.encode(i), B = await w.subtle.importKey("raw", C, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]), Q = new Uint8Array(await w.subtle.sign("HMAC", B, y.concat([d, y.from(
      [0, 0, 0, 1]
    )]))), X = Q;
    for (var de = 0; de < l - 1; de++) Q = new Uint8Array(await w.subtle.sign(
      "HMAC",
      B,
      Q
    )), X = y.from(X.map((te, W) => X[W] ^ Q[W]));
    let A = X, g = await w.subtle.importKey(
      "raw",
      A,
      { name: "HMAC", hash: { name: "SHA-256" } },
      false,
      ["sign"]
    ), P = new Uint8Array(await w.subtle.sign("HMAC", g, b.encode("Client Key"))), K = await w.subtle.digest(
      "SHA-256",
      P
    ), k = "n=*,r=" + n.clientNonce, j = "r=" + u + ",s=" + c + ",i=" + l, ee = "c=biws,r=" + u, oe = k + "," + j + "," + ee, R = await w.subtle.importKey(
      "raw",
      K,
      { name: "HMAC", hash: { name: "SHA-256" } },
      false,
      ["sign"]
    );
    var $ = new Uint8Array(await w.subtle.sign("HMAC", R, b.encode(oe))), ce = y.from(P.map((te, W) => P[W] ^ $[W])), ye = ce.toString("base64");
    let Se = await w.subtle.importKey(
      "raw",
      A,
      { name: "HMAC", hash: { name: "SHA-256" } },
      false,
      ["sign"]
    ), je = await w.subtle.sign(
      "HMAC",
      Se,
      b.encode("Server Key")
    ), he = await w.subtle.importKey("raw", je, { name: "HMAC", hash: { name: "SHA-256" } }, false, ["sign"]);
    var it = y.from(await w.subtle.sign(
      "HMAC",
      he,
      b.encode(oe)
    ));
    n.message = "SASLResponse", n.serverSignature = it.toString("base64"), n.response = ee + ",p=" + ye, this.connection.sendSCRAMClientFinalMessage(this.saslSession.response);
  }
};
a(An, "NeonClient");
var _n = An;
function $c(r, e) {
  if (e) return {
    callback: e,
    result: void 0
  };
  let t, n, i = a(function(o, u) {
    o ? t(o) : n(u);
  }, "cb"), s = new r(function(o, u) {
    n = o, t = u;
  });
  return { callback: i, result: s };
}
__name($c, "$c");
a($c, "promisify");
var Cn = class Cn2 extends Bt.Pool {
  static {
    __name(this, "Cn");
  }
  constructor() {
    super(...arguments);
    _(this, "Client", _n);
    _(this, "hasFetchUnsupportedListeners", false);
  }
  on(t, n) {
    return t !== "error" && (this.hasFetchUnsupportedListeners = true), super.on(t, n);
  }
  query(t, n, i) {
    if (!_e.poolQueryViaFetch || this.hasFetchUnsupportedListeners || typeof t == "function")
      return super.query(t, n, i);
    typeof n == "function" && (i = n, n = void 0);
    let s = $c(
      this.Promise,
      i
    );
    i = s.callback;
    try {
      let o = new to.default(this.options), u = encodeURIComponent, c = encodeURI, h = `postgresql://${u(o.user)}:${u(o.password)}@${u(o.host)}/${c(o.database)}`, l = typeof t == "string" ? t : t.text, d = n ?? t.values ?? [];
      Xs(h, { fullResults: true, arrayMode: t.rowMode === "array" })(l, d, { types: t.types ?? this.options?.types }).then((C) => i(void 0, C)).catch((C) => i(
        C
      ));
    } catch (o) {
      i(o);
    }
    return s.result;
  }
};
a(Cn, "NeonPool");
var eo = Cn;
var export_ClientBase = Qe.ClientBase;
var export_Connection = Qe.Connection;
var export_DatabaseError = Qe.DatabaseError;
var export_Query = Qe.Query;
var export_defaults = Qe.defaults;
var export_types = Qe.types;

// edge/db.ts
_e.webSocketConstructor = WebSocket;
_e.poolQueryViaFetch = true;
var SCHEMA = `
CREATE TABLE IF NOT EXISTS settings(key text PRIMARY KEY, value jsonb NOT NULL);
CREATE TABLE IF NOT EXISTS services(id serial PRIMARY KEY, name text NOT NULL, description text DEFAULT '', duration_min int NOT NULL, base_price int NOT NULL, active boolean DEFAULT true, sort int DEFAULT 0);
CREATE TABLE IF NOT EXISTS vehicle_types(id serial PRIMARY KEY, name text NOT NULL, multiplier numeric NOT NULL DEFAULT 1, active boolean DEFAULT true, sort int DEFAULT 0);
CREATE TABLE IF NOT EXISTS addons(id serial PRIMARY KEY, name text NOT NULL, price int NOT NULL, duration_min int DEFAULT 0, active boolean DEFAULT true, sort int DEFAULT 0);
CREATE TABLE IF NOT EXISTS employees(id serial PRIMARY KEY, name text NOT NULL, phone text DEFAULT '', active boolean DEFAULT true, hours jsonb NOT NULL, days_off jsonb NOT NULL DEFAULT '[]');
CREATE TABLE IF NOT EXISTS roles(name text PRIMARY KEY, label text NOT NULL, permissions jsonb NOT NULL, builtin boolean DEFAULT false);
CREATE TABLE IF NOT EXISTS users(id serial PRIMARY KEY, username text UNIQUE NOT NULL, name text NOT NULL, role text NOT NULL REFERENCES roles(name), pass_hash text NOT NULL, active boolean DEFAULT true, employee_id int REFERENCES employees(id) ON DELETE SET NULL, perms jsonb, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS bookings(id serial PRIMARY KEY, code text UNIQUE NOT NULL, customer_name text NOT NULL, phone text NOT NULL, lat double precision NOT NULL, lon double precision NOT NULL, address text NOT NULL, service_id int REFERENCES services(id), service_name text NOT NULL, vehicle_id int REFERENCES vehicle_types(id), vehicle_name text NOT NULL, car_model text DEFAULT '', car_plate text DEFAULT '', addons jsonb DEFAULT '[]', price int NOT NULL, start_at timestamptz NOT NULL, end_at timestamptz NOT NULL, employee_id int REFERENCES employees(id) ON DELETE SET NULL, status text NOT NULL, payment_method text DEFAULT 'cod', payment_status text DEFAULT 'unpaid', hold_expires timestamptz, notes text DEFAULT '', created_at timestamptz DEFAULT now(), updated_at timestamptz DEFAULT now());
CREATE INDEX IF NOT EXISTS bookings_start ON bookings(start_at);
CREATE INDEX IF NOT EXISTS bookings_emp ON bookings(employee_id, start_at);
CREATE INDEX IF NOT EXISTS bookings_status_start ON bookings(status, start_at);
CREATE INDEX IF NOT EXISTS bookings_created ON bookings(created_at DESC);
CREATE INDEX IF NOT EXISTS bookings_phone ON bookings(phone);
CREATE INDEX IF NOT EXISTS bookings_code_lower ON bookings(lower(code));
CREATE INDEX IF NOT EXISTS notifications_status ON notifications(status, created_at DESC);
CREATE INDEX IF NOT EXISTS audit_at ON audit(at DESC);
CREATE INDEX IF NOT EXISTS visits_at ON visits(at DESC);
CREATE TABLE IF NOT EXISTS notifications(id serial PRIMARY KEY, booking_id int REFERENCES bookings(id) ON DELETE CASCADE, kind text, to_label text, to_phone text NOT NULL, message text NOT NULL, wa_link text NOT NULL, status text NOT NULL DEFAULT 'pending', provider_response text DEFAULT '', created_at timestamptz DEFAULT now(), sent_at timestamptz);
CREATE TABLE IF NOT EXISTS audit(id serial PRIMARY KEY, at timestamptz DEFAULT now(), user_name text, action text, detail text);
CREATE TABLE IF NOT EXISTS exports(id serial PRIMARY KEY, day text NOT NULL, kind text NOT NULL DEFAULT 'daily', bytes int NOT NULL DEFAULT 0, data jsonb NOT NULL, created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS visit_days(day text PRIMARY KEY, total int NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS visits(id bigserial PRIMARY KEY, at timestamptz DEFAULT now(), day text NOT NULL, vhash text NOT NULL, bucket bigint NOT NULL, ref text DEFAULT '', path text DEFAULT '');
CREATE UNIQUE INDEX IF NOT EXISTS visits_uniq ON visits(vhash, bucket);
CREATE INDEX IF NOT EXISTS visits_day ON visits(day);
CREATE TABLE IF NOT EXISTS push_subs(id serial PRIMARY KEY, endpoint text UNIQUE NOT NULL, p256dh text NOT NULL, auth text NOT NULL, user_name text DEFAULT '', created_at timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS coupons(code text PRIMARY KEY, kind text NOT NULL DEFAULT 'percent', value int NOT NULL, min_price int DEFAULT 0, max_uses int DEFAULT 0, used int DEFAULT 0, active boolean DEFAULT true, expires date, created_at timestamptz DEFAULT now());
`;
var pool;
async function init() {
  const url = Deno.env.get("DATABASE_URL");
  if (!url) throw new Error("DATABASE_URL missing");
  pool = new eo({ connectionString: url, max: 4 });
  return {
    kind: "postgres",
    query: /* @__PURE__ */ __name(async (s, p2) => (await pool.query(s, p2)).rows, "query"),
    tx: /* @__PURE__ */ __name(async (fn) => {
      const c = await pool.connect();
      try {
        await c.query("BEGIN");
        const r = await fn({ query: /* @__PURE__ */ __name(async (s, p2) => (await c.query(s, p2)).rows, "query") });
        await c.query("COMMIT");
        return r;
      } catch (e) {
        await c.query("ROLLBACK").catch(() => {
        });
        throw e;
      } finally {
        c.release();
      }
    }, "tx")
  };
}
__name(init, "init");

// edge/lib.ts
import crypto from "node:crypto";
var TZ = "Africa/Cairo";
var fmt = new Intl.DateTimeFormat("en-US", { timeZone: TZ, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
function parts(ms2) {
  const p2 = Object.fromEntries(fmt.formatToParts(new Date(ms2)).map((x2) => [x2.type, x2.value]));
  return p2;
}
__name(parts, "parts");
function tzOffsetMin(ms2) {
  const p2 = parts(ms2);
  return Math.round((Date.UTC(p2.year, p2.month - 1, p2.day, p2.hour, p2.minute, p2.second) - ms2) / 6e4);
}
__name(tzOffsetMin, "tzOffsetMin");
function localToUtc(dateStr, min) {
  const [y2, m2, d] = dateStr.split("-").map(Number);
  const g = Date.UTC(y2, m2 - 1, d, 0, min);
  const t = g - tzOffsetMin(g) * 6e4;
  return g - tzOffsetMin(t) * 6e4;
}
__name(localToUtc, "localToUtc");
function localDate(ms2) {
  const p2 = parts(ms2);
  return `${p2.year}-${p2.month}-${p2.day}`;
}
__name(localDate, "localDate");
function localMin(ms2) {
  const p2 = parts(ms2);
  return Number(p2.hour) * 60 + Number(p2.minute);
}
__name(localMin, "localMin");
function dow(dateStr) {
  return (/* @__PURE__ */ new Date(dateStr + "T12:00:00Z")).getUTCDay();
}
__name(dow, "dow");
function addDays(dateStr, n) {
  const d = /* @__PURE__ */ new Date(dateStr + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
__name(addDays, "addDays");
var hh = /* @__PURE__ */ __name((m2) => String(Math.floor(m2 / 60)).padStart(2, "0") + ":" + String(m2 % 60).padStart(2, "0"), "hh");
var enc = new TextEncoder();
var hex = /* @__PURE__ */ __name((buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join(""), "hex");
async function hashPw(pw) {
  const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
  const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(salt), iterations: 1e5, hash: "SHA-256" }, key, 256);
  return "pbkdf2$100000$" + salt + "$" + hex(bits);
}
__name(hashPw, "hashPw");
async function checkPw(pw, stored) {
  const [scheme, iterS, salt, h] = String(stored || "").split("$");
  if (scheme !== "pbkdf2" || !salt || !h) return false;
  const iter = Math.min(Number(iterS) || 1e5, 1e5);
  const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(salt), iterations: 1e5, hash: "SHA-256" }, key, 256);
  const a2 = hex(bits);
  if (a2.length !== h.length) return false;
  let diff = 0;
  for (let i = 0; i < a2.length; i++) diff |= a2.charCodeAt(i) ^ h.charCodeAt(i);
  return diff === 0;
}
__name(checkPw, "checkPw");
function normPhone(p2) {
  p2 = String(p2 || "").replace(/[\s\-()]/g, "").replace(/[٠-٩]/g, (d) => "\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(d));
  if (p2.startsWith("+20")) p2 = "0" + p2.slice(3);
  else if (p2.startsWith("0020")) p2 = "0" + p2.slice(4);
  else if (p2.startsWith("20") && p2.length === 12) p2 = "0" + p2.slice(2);
  return /^01[0125]\d{8}$/.test(p2) ? p2 : null;
}
__name(normPhone, "normPhone");
var waNum = /* @__PURE__ */ __name((p2) => "2" + p2, "waNum");
function waLink(phone, text) {
  return `https://wa.me/${waNum(phone)}?text=${encodeURIComponent(text)}`;
}
__name(waLink, "waLink");
function haversine(a2, b, c, d) {
  const R = 6371, r = Math.PI / 180;
  const x2 = Math.sin((c - a2) * r / 2) ** 2 + Math.cos(a2 * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x2));
}
__name(haversine, "haversine");
function code() {
  const a2 = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 6; i++) s += a2[crypto.randomInt(a2.length)];
  return s;
}
__name(code, "code");
var DAYS_AR = ["\u0627\u0644\u0623\u062D\u062F", "\u0627\u0644\u0627\u062B\u0646\u064A\u0646", "\u0627\u0644\u062A\u0644\u0627\u062A", "\u0627\u0644\u0623\u0631\u0628\u0639", "\u0627\u0644\u062E\u0645\u064A\u0633", "\u0627\u0644\u062C\u0645\u0639\u0629", "\u0627\u0644\u0633\u0628\u062A"];
function arDate(ms2) {
  const d = localDate(ms2);
  return `${DAYS_AR[dow(d)]} ${Number(d.slice(8))}/${Number(d.slice(5, 7))}`;
}
__name(arDate, "arDate");
function arTime(ms2) {
  const m2 = localMin(ms2);
  const h = Math.floor(m2 / 60), mm = String(m2 % 60).padStart(2, "0");
  const ap = h >= 12 ? "\u0645" : "\u0635";
  return `${(h + 11) % 12 + 1}:${mm} ${ap}`;
}
__name(arTime, "arTime");
var lib_default = { TZ, localToUtc, localDate, localMin, dow, addDays, hh, hashPw, checkPw, normPhone, waLink, haversine, code, arDate, arTime };

// edge/geo.ts
var WHEREIS = { "phases": [{ "n": "B1", "la": 30.101709, "lo": 31.637499 }, { "n": "B2", "la": 30.101726, "lo": 31.646553 }, { "n": "B7", "la": 30.087893, "lo": 31.64872 }, { "n": "B3", "la": 30.089237, "lo": 31.640117 }, { "n": "B10", "la": 30.083323, "lo": 31.660056 }, { "n": "B14", "la": 30.097912, "lo": 31.676843 }, { "n": "B15", "la": 30.089819, "lo": 31.67974 }, { "n": "B8", "la": 30.098892, "lo": 31.654396 }, { "n": "B12", "la": 30.079466, "lo": 31.676298 }], "groups": [{ "n": "71", "la": 30.085882, "lo": 31.64609 }, { "n": "74", "la": 30.089784, "lo": 31.646124 }, { "n": "14", "la": 30.101718, "lo": 31.634715 }, { "n": "21", "la": 30.099055, "lo": 31.645466 }, { "n": "104", "la": 30.079971, "lo": 31.661978 }, { "n": "66", "la": 30.080148, "lo": 31.646561 }, { "n": "64", "la": 30.079984, "lo": 31.642437 }] };
var ZONES = [
  { n: "\u0628\u0631\u064A\u0641\u0627\u062F\u0648", la: 30.0929, lo: 31.6671, r: 700 },
  { n: "\u0627\u0644\u062C\u0648\u0644\u0641", la: 30.0932, lo: 31.619, r: 900 },
  { n: "\u0630\u0627 \u0633\u0628\u0627\u064A\u0646", la: 30.1005, lo: 31.6636, r: 350 },
  { n: "\u0646\u0627\u062F\u064A \u0645\u062F\u064A\u0646\u062A\u064A", la: 30.0949, lo: 31.6414, r: 300 }
];

// edge/routes.ts
var app = express();
app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(express.json({ limit: "200kb" }));
var bootPromise = null;
function boot() {
  if (!bootPromise) bootPromise = (async () => {
    db = await init();
    await migrate();
    SECRET = (await getSettings()).session_secret;
  })().catch((e) => {
    bootPromise = null;
    throw e;
  });
  return bootPromise;
}
__name(boot, "boot");
app.use((req, res, next) => {
  boot().then(() => next(), next);
});
var db;
var ACTIVE = `('held','confirmed','on_the_way','in_progress')`;
var ALL_PERMS = {
  "bookings.view": "\u0639\u0631\u0636 \u0627\u0644\u062D\u062C\u0648\u0632\u0627\u062A",
  "bookings.manage": "\u062A\u063A\u064A\u064A\u0631 \u062D\u0627\u0644\u0629 \u0627\u0644\u062D\u062C\u0632",
  "bookings.assign": "\u062A\u0639\u064A\u064A\u0646 \u0627\u0644\u0641\u0646\u064A \u0639\u0644\u0649 \u0627\u0644\u062D\u062C\u0632",
  "bookings.cancel": "\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062D\u062C\u0648\u0632\u0627\u062A",
  "bookings.reschedule": "\u062A\u0623\u062C\u064A\u0644 \u0627\u0644\u062D\u062C\u0632 \u0644\u0645\u064A\u0639\u0627\u062F \u062A\u0627\u0646\u064A",
  "customers.phone": "\u0631\u0624\u064A\u0629 \u0623\u0631\u0642\u0627\u0645 \u0645\u0648\u0628\u0627\u064A\u0644 \u0627\u0644\u0639\u0645\u0644\u0627\u0621",
  "prices.view": "\u0631\u0624\u064A\u0629 \u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0648\u0627\u0644\u0625\u064A\u0631\u0627\u062F\u0627\u062A",
  "prices.edit": "\u062A\u0639\u062F\u064A\u0644 \u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u062E\u062F\u0645\u0627\u062A \u0648\u0627\u0644\u0625\u0636\u0627\u0641\u0627\u062A",
  "own_jobs": "\u0634\u063A\u0644 \u0627\u0644\u0641\u0646\u064A \u0627\u0644\u062E\u0627\u0635 \u0628\u064A\u0647 \u0628\u0633",
  "schedule.manage": "\u062C\u062F\u0648\u0644 \u0627\u0644\u0641\u0646\u064A\u064A\u0646 \u0648\u0627\u0644\u0645\u0648\u0627\u0639\u064A\u062F",
  "employees.manage": "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u0645\u0648\u0638\u0641\u064A\u0646 \u0648\u0627\u0644\u0641\u0646\u064A\u064A\u0646",
  "services.manage": "\u0625\u062F\u0627\u0631\u0629 \u0627\u0644\u062E\u062F\u0645\u0627\u062A \u0648\u0623\u0646\u0648\u0627\u0639 \u0627\u0644\u0639\u0631\u0628\u064A\u0627\u062A",
  "coupons.manage": "\u0623\u0643\u0648\u0627\u062F \u0627\u0644\u062E\u0635\u0645",
  "reviews.manage": "\u0622\u0631\u0627\u0621 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 (\u0625\u062E\u0641\u0627\u0621 \u062A\u0642\u064A\u064A\u0645)",
  "notifications.manage": "\u0625\u0631\u0633\u0627\u0644 \u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0648\u0627\u062A\u0633\u0627\u0628",
  "reports.view": "\u0627\u0644\u062A\u0642\u0627\u0631\u064A\u0631 \u0648\u0627\u0644\u0625\u064A\u0631\u0627\u062F\u0627\u062A",
  "visits.view": "\u0625\u062D\u0635\u0627\u0626\u064A\u0627\u062A \u0632\u0648\u0627\u0631 \u0627\u0644\u0645\u0648\u0642\u0639",
  "export.run": "\u062A\u0635\u062F\u064A\u0631 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u0646\u0633\u062E",
  "audit.view": "\u0633\u062C\u0644 \u0627\u0644\u062D\u0631\u0643\u0627\u062A",
  "settings.manage": "\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A",
  "users.manage": "\u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646 \u0648\u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0627\u062A"
};
var PERM_GROUPS = [
  ["\u0627\u0644\u062D\u062C\u0648\u0632\u0627\u062A", ["bookings.view", "bookings.manage", "bookings.assign", "bookings.cancel", "bookings.reschedule"]],
  ["\u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0648\u0627\u0644\u0623\u0633\u0639\u0627\u0631", ["customers.phone", "prices.view", "prices.edit"]],
  ["\u0627\u0644\u0634\u063A\u0644 \u0627\u0644\u0645\u064A\u062F\u0627\u0646\u064A", ["own_jobs", "schedule.manage"]],
  ["\u0627\u0644\u0625\u062F\u0627\u0631\u0629 \u0648\u0627\u0644\u062A\u0634\u063A\u064A\u0644", ["employees.manage", "services.manage", "coupons.manage", "reviews.manage", "notifications.manage"]],
  ["\u0627\u0644\u062A\u0642\u0627\u0631\u064A\u0631 \u0648\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A", ["reports.view", "visits.view", "export.run", "audit.view"]],
  ["\u0627\u0644\u0646\u0638\u0627\u0645", ["settings.manage", "users.manage"]]
];
var PERM_PRESETS = {
  full: ["bookings.view", "bookings.manage", "bookings.assign", "bookings.cancel", "bookings.reschedule", "customers.phone", "prices.view", "prices.edit", "schedule.manage", "employees.manage", "services.manage", "coupons.manage", "reviews.manage", "notifications.manage", "reports.view", "visits.view", "export.run", "audit.view"],
  manager: ["bookings.view", "bookings.manage", "bookings.assign", "bookings.cancel", "bookings.reschedule", "customers.phone", "prices.view", "schedule.manage", "employees.manage", "services.manage", "coupons.manage", "reviews.manage", "notifications.manage", "reports.view", "visits.view", "export.run", "audit.view"],
  dispatcher: ["bookings.view", "bookings.manage", "bookings.assign", "bookings.cancel", "bookings.reschedule", "customers.phone", "prices.view", "notifications.manage"],
  technician: ["own_jobs"],
  viewer: ["bookings.view", "prices.view", "reports.view"],
  none: []
};
var ROLES = [
  ["owner", "\u0635\u0627\u062D\u0628 \u0627\u0644\u0634\u0631\u0643\u0629", Object.keys(ALL_PERMS).filter((p2) => p2 !== "own_jobs")],
  ["manager", "\u0645\u062F\u064A\u0631", PERM_PRESETS.manager],
  ["dispatcher", "\u0645\u0646\u0633\u0642 \u062D\u062C\u0648\u0632\u0627\u062A", PERM_PRESETS.dispatcher],
  ["employee", "\u0641\u0646\u064A", ["own_jobs"]]
];
var DEFAULT_HOURS = { 0: [540, 1200], 1: [540, 1200], 2: [540, 1200], 3: [540, 1200], 4: [540, 1200], 5: [840, 1200], 6: [540, 1200] };
var DEFAULT_SETTINGS = {
  brand: "\u0644\u0645\u0639\u0629 \u0645\u062F\u064A\u0646\u062A\u064A",
  hold_minutes: 10,
  slot_step: 30,
  open_24h: true,
  work_from: 0,
  work_to: 1440,
  buffer_min: 30,
  lead_min: 120,
  max_days_ahead: 14,
  zone: { lat: 30.0917, lon: 31.6381, radius_km: 7, name: "\u0645\u062F\u064A\u0646\u062A\u064A" },
  manager_phone: "",
  public_whatsapp: "",
  terms: "\u0627\u0644\u062F\u0641\u0639 \u0643\u0627\u0634 \u0644\u0644\u0641\u0646\u064A \u0628\u0639\u062F \u0627\u0646\u062A\u0647\u0627\u0621 \u0627\u0644\u062E\u062F\u0645\u0629. \u0645\u0645\u0643\u0646 \u062A\u0644\u063A\u064A \u0623\u0648 \u062A\u0623\u062C\u0644 \u0644\u062D\u062F \u0633\u0627\u0639\u062A\u064A\u0646 \u0642\u0628\u0644 \u0627\u0644\u0645\u064A\u0639\u0627\u062F.",
  cancel_before_min: 120,
  instapay_address: "",
  instapay_name: "",
  instapay_link: ""
};
var AREA = {
  name: "\u0645\u062F\u064A\u0646\u062A\u064A",
  center: { lat: 30.0915, lon: 31.644 },
  // Full OpenStreetMap outline of Madinaty (relation/way 1103956339, fetched 2026-12-05),
  // unsimplified so the villas, golf area, Privado, service areas and the south and east
  // tips are all inside. Anything outside this ring is refused by the server.
  poly: [
    [30.093524, 31.588672],
    [30.096015, 31.606778],
    [30.101524, 31.610842],
    [30.103924, 31.60886],
    [30.107326, 31.611964],
    [30.110685, 31.62089],
    [30.112467, 31.624924],
    [30.113748, 31.628679],
    [30.114546, 31.63355],
    [30.115493, 31.639751],
    [30.116662, 31.644644],
    [30.116662, 31.64797],
    [30.115047, 31.654107],
    [30.113971, 31.65769],
    [30.110982, 31.664428],
    [30.10946, 31.668097],
    [30.109145, 31.682881],
    [30.109293, 31.686679],
    [30.104875, 31.686808],
    // east side: built residential/construction area runs east to ~31.6994
    // (OSM residential landuse + roads up to lat 30.1055); the bare OSM outline
    // way 1103956339 stepped west here and cut that area off.
    [30.1055, 31.69943],
    [30.079032, 31.69943],
    [30.079017, 31.687844],
    [30.079013, 31.685371],
    [30.078902, 31.675757],
    [30.078011, 31.675672],
    [30.07231, 31.675586],
    [30.07218, 31.668355],
    [30.072366, 31.655974],
    [30.072347, 31.642305],
    [30.07218, 31.626877],
    [30.066344, 31.62114],
    [30.066384, 31.606905],
    [30.072904, 31.603617],
    [30.080592, 31.59939],
    [30.082114, 31.597458],
    [30.084045, 31.591794],
    [30.085862, 31.589928]
  ]
};
var AREA_MSG = "\u0625\u062D\u0646\u0627 \u0628\u0646\u062E\u062F\u0645 \u062C\u0648\u0647 \u0645\u062F\u064A\u0646\u062A\u064A \u0628\u0633. \u0627\u0644\u0645\u0643\u0627\u0646 \u0627\u0644\u0644\u064A \u0627\u062E\u062A\u0631\u062A\u0647 \u0628\u0631\u0627 \u062D\u062F\u0648\u062F \u0645\u062F\u064A\u0646\u062A\u064A\u060C \u0641\u0645\u0634 \u0647\u0646\u0642\u062F\u0631 \u0646\u0648\u0635\u0644\u0643. \u062D\u0631\u0651\u0643 \u0627\u0644\u062F\u0628\u0648\u0633 \u0639\u0644\u0649 \u0645\u0643\u0627\u0646\u0643 \u062C\u0648\u0647 \u0645\u062F\u064A\u0646\u062A\u064A.";
var EDGE_M = 180;
function metersToPoly(lat, lon, p2) {
  const R = 6378137, rad = Math.PI / 180;
  const px = lon * rad * Math.cos(lat * rad) * R, py = lat * rad * R;
  let best = Infinity;
  for (let i = 0, j = p2.length - 1; i < p2.length; j = i++) {
    const ax = p2[j][1] * rad * Math.cos(lat * rad) * R, ay = p2[j][0] * rad * R;
    const bx = p2[i][1] * rad * Math.cos(lat * rad) * R, by = p2[i][0] * rad * R;
    const dx = bx - ax, dy = by - ay;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1)));
    const d = Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
    if (d < best) best = d;
  }
  return best;
}
__name(metersToPoly, "metersToPoly");
function inArea(lat, lon) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return false;
  const p2 = AREA.poly;
  let inside = false;
  for (let i = 0, j = p2.length - 1; i < p2.length; j = i++) {
    const yi = p2[i][0], xi = p2[i][1], yj = p2[j][0], xj = p2[j][1];
    if (yi > lat !== yj > lat && lon < (xj - xi) * (lat - yi) / (yj - yi) + xi) inside = !inside;
  }
  return inside || metersToPoly(lat, lon, p2) <= EDGE_M;
}
__name(inArea, "inArea");
var areaPayload = /* @__PURE__ */ __name(() => ({ name: AREA.name, center: AREA.center, poly: AREA.poly, msg: AREA_MSG }), "areaPayload");
async function getSettings(q = db) {
  const rows = await q.query("SELECT key,value FROM settings");
  const s = { ...DEFAULT_SETTINGS };
  for (const r of rows) s[r.key] = r.value;
  return s;
}
__name(getSettings, "getSettings");
async function setSetting(k, v2) {
  await db.query("INSERT INTO settings(key,value) VALUES($1,$2) ON CONFLICT(key) DO UPDATE SET value=EXCLUDED.value", [k, JSON.stringify(v2)]);
}
__name(setSetting, "setSetting");
async function migrate() {
  try {
    for (const stmt of SCHEMA.split(";\n").map((s) => s.trim()).filter(Boolean)) await db.query(stmt);
    for (const stmt of [
      "ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar text",
  "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS pay_proof text",
      "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS pay_ref text",
      "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS rating int",
      "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS review text",
      "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS reschedule_count int DEFAULT 0",
      "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS discount int DEFAULT 0",
      "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS coupon text",
      "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS district text",
      "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS grp text",
      "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS building text",
      "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS floor text",
      "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS apt text",
      "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS landmark text",
      "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS car_color text",
      "ALTER TABLE bookings ADD COLUMN IF NOT EXISTS review_hidden boolean DEFAULT false",
      "ALTER TABLE users ADD COLUMN IF NOT EXISTS email text",
      "ALTER TABLE users ADD COLUMN IF NOT EXISTS perms jsonb",
      "ALTER TABLE users ADD COLUMN IF NOT EXISTS pass_enc text",
      "ALTER TABLE users ADD COLUMN IF NOT EXISTS last_login_at timestamptz",
      "ALTER TABLE users ADD COLUMN IF NOT EXISTS last_seen_at timestamptz"
    ]) await db.query(stmt).catch(() => {
    });
    await db.query("CREATE EXTENSION IF NOT EXISTS btree_gist").catch(() => {
    });
    await db.query(`ALTER TABLE bookings ADD CONSTRAINT bookings_no_overlap EXCLUDE USING gist (employee_id WITH =, tstzrange(start_at, end_at) WITH &&) WHERE (status IN ('held','confirmed','on_the_way','in_progress'))`).catch(() => {
    });
  } catch (e) {
    console.error("migrate: ddl skipped", String(e).slice(0, 120));
  }
  for (const [n, l, p2] of ROLES) await db.query("INSERT INTO roles(name,label,permissions,builtin) VALUES($1,$2,$3,true) ON CONFLICT(name) DO NOTHING", [n, l, JSON.stringify(p2)]);
  if (!(await db.query("SELECT 1 FROM settings WHERE key='perms_v2'")).length) {
    for (const [n, , p2] of ROLES) if (n !== "owner") await db.query("UPDATE roles SET permissions=$1 WHERE name=$2 AND builtin", [JSON.stringify(p2), n]);
    await db.query("UPDATE roles SET permissions=$1 WHERE name=$2", [JSON.stringify(Object.keys(ALL_PERMS).filter((p2) => p2 !== "own_jobs")), "owner"]);
    await setSetting("perms_v2", true);
  }
  if (!(await db.query("SELECT 1 FROM settings WHERE key='session_secret'")).length) await setSetting("session_secret", crypto2.randomBytes(32).toString("hex"));
  if (!(await db.query("SELECT 1 FROM settings WHERE key=$1", ["seeded"])).length) {
    const sv = [["\u063A\u0633\u064A\u0644 \u062E\u0627\u0631\u062C\u064A", "\u0634\u0627\u0645\u0628\u0648 + \u0634\u0637\u0641 + \u062A\u0646\u0634\u064A\u0641 + \u062A\u0644\u0645\u064A\u0639 \u0627\u0644\u0632\u062C\u0627\u062C", 60, 180], ["\u063A\u0633\u064A\u0644 \u062F\u0627\u062E\u0644\u064A \u0648\u062E\u0627\u0631\u062C\u064A", "\u063A\u0633\u064A\u0644 \u062E\u0627\u0631\u062C\u064A + \u062A\u0646\u0638\u064A\u0641 \u062F\u0627\u062E\u0644\u064A \u0628\u0627\u0644\u0645\u0643\u0646\u0633\u0629 \u0648\u0627\u0644\u062A\u0646\u0634\u064A\u0641", 90, 300], ["\u063A\u0633\u064A\u0644 \u0648\u062A\u0644\u0645\u064A\u0639 (\u0648\u0627\u0643\u0633)", "\u063A\u0633\u064A\u0644 \u0643\u0627\u0645\u0644 + \u0648\u0627\u0643\u0633 \u062D\u0645\u0627\u064A\u0629 \u0644\u0644\u0628\u0648\u062F\u064A", 120, 500], ["\u062A\u0646\u0638\u064A\u0641 \u062F\u0627\u062E\u0644\u064A \u0639\u0645\u064A\u0642", "\u0641\u0631\u0634 \u0648\u0633\u0642\u0641 \u0648\u062A\u0627\u0628\u0644\u0648\u0647 \u0648\u0623\u0628\u0648\u0627\u0628 \u0628\u0627\u0644\u0628\u062E\u0627\u0631", 180, 800], ["\u0628\u0627\u0642\u0629 VIP \u0643\u0627\u0645\u0644\u0629", "\u063A\u0633\u064A\u0644 + \u0648\u0627\u0643\u0633 + \u062A\u0646\u0638\u064A\u0641 \u0639\u0645\u064A\u0642 + \u0645\u0639\u0637\u0631", 240, 1200]];
    for (let i = 0; i < sv.length; i++) await db.query("INSERT INTO services(name,description,duration_min,base_price,sort) VALUES($1,$2,$3,$4,$5)", [...sv[i], i]);
    const vt = [["\u0633\u064A\u062F\u0627\u0646 / \u0647\u0627\u062A\u0634\u0628\u0627\u0643", 1], ["SUV / \u0643\u0631\u0648\u0633 \u0623\u0648\u0641\u0631", 1.3], ["\u062F\u0641\u0639 \u0631\u0628\u0627\u0639\u064A \u0643\u0628\u064A\u0631 / \u0645\u064A\u0646\u064A \u0641\u0627\u0646", 1.6]];
    for (let i = 0; i < vt.length; i++) await db.query("INSERT INTO vehicle_types(name,multiplier,sort) VALUES($1,$2,$3)", [...vt[i], i]);
    const ad = [["\u062A\u0644\u0645\u064A\u0639 \u0627\u0644\u0643\u0627\u0648\u062A\u0634", 50, 10], ["\u0645\u0639\u0637\u0631 \u062F\u0627\u062E\u0644\u064A", 40, 5], ["\u062A\u0646\u0638\u064A\u0641 \u0627\u0644\u0645\u0648\u062A\u0648\u0631", 150, 30], ["\u0625\u0632\u0627\u0644\u0629 \u0634\u0639\u0631 \u0627\u0644\u062D\u064A\u0648\u0627\u0646\u0627\u062A", 120, 30]];
    for (let i = 0; i < ad.length; i++) await db.query("INSERT INTO addons(name,price,duration_min,sort) VALUES($1,$2,$3,$4)", [...ad[i], i]);
    for (const n of ["\u0641\u0631\u064A\u0642 \u0644\u0645\u0639\u0629 \u0661", "\u0641\u0631\u064A\u0642 \u0644\u0645\u0639\u0629 \u0662"]) await db.query("INSERT INTO employees(name,hours) VALUES($1,$2)", [n, JSON.stringify(DEFAULT_HOURS)]);
    await setSetting("manager_phone", process_default.env.MANAGER_PHONE || "");
    await setSetting("seeded", true);
  }
  const owner = process_default.env.OWNER_USERNAME || "owner";
  if (!(await db.query("SELECT 1 FROM users LIMIT 1")).length) {
    const pw = process_default.env.OWNER_PASSWORD;
    if (pw) {
      await db.query("INSERT INTO users(username,name,role,pass_hash,email) VALUES($1,$2,$3,$4,$5)", [owner, "\u0635\u0627\u062D\u0628 \u0627\u0644\u0634\u0631\u0643\u0629", "owner", await lib_default.hashPw(pw), process_default.env.OWNER_EMAIL || "hamoudaabdo689@gmail.com"]);
      console.log("owner created");
    } else console.log("NO OWNER: set OWNER_PASSWORD env to create the first owner");
  }
  await db.query("UPDATE users SET email='hamoudaabdo689@gmail.com' WHERE role='owner' AND (email IS NULL OR btrim(email)='')").catch(() => {
  });
  await db.query("UPDATE users SET email = lower(regexp_replace(split_part(username,'@',1),'[^a-zA-Z0-9_.-]','','g')) || '@lamaa.local' WHERE email IS NULL OR btrim(email)=''").catch(() => {
  });
  await db.query("UPDATE users u SET email = u.email || '.' || u.id FROM (SELECT id, row_number() OVER (PARTITION BY lower(btrim(email)) ORDER BY id) rn FROM users) t WHERE u.id = t.id AND t.rn > 1").catch(() => {
  });
  await db.query("CREATE UNIQUE INDEX IF NOT EXISTS users_email_uniq ON users (lower(btrim(email)))").catch((e) => console.error("email index skipped", String(e).slice(0, 100)));
}
__name(migrate, "migrate");
function priceFor(svc, veh, addons) {
  return Math.round(svc.base_price * Number(veh.multiplier) / 10) * 10 + addons.reduce((a2, x2) => a2 + x2.price, 0);
}
__name(priceFor, "priceFor");
async function loadQuote(q, { service_id, vehicle_id, addon_ids }) {
  const sid = Number(service_id), vid = Number(vehicle_id);
  if (!Number.isInteger(sid) || !Number.isInteger(vid)) return null;
  const svc = (await q.query("SELECT * FROM services WHERE id=$1 AND active", [sid]))[0];
  const veh = (await q.query("SELECT * FROM vehicle_types WHERE id=$1 AND active", [vid]))[0];
  if (!svc || !veh) return null;
  const ids = (Array.isArray(addon_ids) ? addon_ids : []).map(Number).filter(Number.isInteger);
  const addons = ids.length ? await q.query("SELECT * FROM addons WHERE active AND id = ANY($1::int[])", [ids]) : [];
  const duration = svc.duration_min + addons.reduce((a2, x2) => a2 + x2.duration_min, 0);
  return { svc, veh, addons, duration, price: priceFor(svc, veh, addons) };
}
__name(loadQuote, "loadQuote");
async function employeeBusy(q, empId, startMs, endMs, buf, excludeId) {
  const r = await q.query(
    `SELECT 1 FROM bookings WHERE employee_id=$1 AND status IN ${ACTIVE} AND (status<>'held' OR hold_expires>now()) AND id<>$4 AND start_at < $3 AND end_at > $2 LIMIT 1`,
    [empId, new Date(startMs - buf * 6e4), new Date(endMs + buf * 6e4), excludeId || 0]
  );
  return r.length > 0;
}
__name(employeeBusy, "employeeBusy");
function shopWindow(st) {
  if (!st || st.open_24h !== false) return [0, 1440];
  const a = Number(st.work_from), b = Number(st.work_to);
  const from = Number.isFinite(a) ? Math.max(0, Math.min(1439, a)) : 540;
  const to = Number.isFinite(b) ? Math.max(1, Math.min(1440, b)) : 1200;
  return to > from ? [from, to] : [540, 1200];
}
__name(shopWindow, "shopWindow");
function empWorks(emp, dateStr, startMs, endMs, open24) {
  if (open24) return true;
  if ((emp.days_off || []).includes(dateStr)) return false;
  const h = emp.hours[lib_default.dow(dateStr)];
  if (!h) return false;
  return startMs >= lib_default.localToUtc(dateStr, h[0]) && endMs <= lib_default.localToUtc(dateStr, h[1]);
}
__name(empWorks, "empWorks");
async function freeEmployees(q, st, startMs, endMs, excludeId) {
  const dateStr = lib_default.localDate(startMs);
  const emps = await q.query("SELECT * FROM employees WHERE active ORDER BY id");
  const out = [];
  const open24 = !st || st.open_24h !== false;
  for (const e of emps) if (empWorks(e, dateStr, startMs, endMs, open24) && !await employeeBusy(q, e.id, startMs, endMs, st.buffer_min, excludeId)) out.push(e);
  if (out.length > 1) {
    const cnt = await q.query(`SELECT employee_id, count(*)::int c FROM bookings WHERE status IN ${ACTIVE} AND start_at>=$1 AND start_at<$2 GROUP BY 1`, [new Date(lib_default.localToUtc(dateStr, 0)), new Date(lib_default.localToUtc(lib_default.addDays(dateStr, 1), 0))]);
    const m2 = Object.fromEntries(cnt.map((r) => [r.employee_id, r.c]));
    out.sort((a2, b) => (m2[a2.id] || 0) - (m2[b.id] || 0));
  }
  return out;
}
__name(freeEmployees, "freeEmployees");
async function slotsFor(dateStr, quote) {
  const st = await getSettings();
  const now = Date.now();
  const today = lib_default.localDate(now);
  if (dateStr < today || dateStr > lib_default.addDays(today, st.max_days_ahead)) return [];
  const emps = await db.query("SELECT * FROM employees WHERE active ORDER BY id");
  if (!emps.length) return [];
  const dayStart = lib_default.localToUtc(dateStr, 0), dayEnd = lib_default.localToUtc(lib_default.addDays(dateStr, 1), 0);
  const busy = await db.query(
    `SELECT employee_id, start_at, end_at FROM bookings WHERE status IN ${ACTIVE} AND (status<>'held' OR hold_expires>now()) AND start_at < $1 AND end_at > $2`,
    [new Date(dayEnd + 6 * 36e5), new Date(dayStart - 6 * 36e5)]
  );
  const busyBy = {};
  for (const b of busy) {
    (busyBy[b.employee_id] = busyBy[b.employee_id] || []).push([new Date(b.start_at).getTime(), new Date(b.end_at).getTime()]);
  }
  const mins = /* @__PURE__ */ new Set();
  const win = shopWindow(st), open24 = st.open_24h !== false;
  if (open24) {
    for (let m3 = win[0]; m3 + quote.duration <= win[1]; m3 += st.slot_step) mins.add(m3);
  } else {
    for (const e of emps) {
      const h = e.hours[lib_default.dow(dateStr)];
      if (h && !(e.days_off || []).includes(dateStr)) for (let m2 = Math.max(h[0], win[0]); m2 + quote.duration <= Math.min(h[1], win[1]); m2 += st.slot_step) mins.add(m2);
    }
  }
  const buf = st.buffer_min * 6e4;
  const out = [];
  for (const m2 of [...mins].sort((a2, b) => a2 - b)) {
    const s = lib_default.localToUtc(dateStr, m2), e = s + quote.duration * 6e4;
    if (s < now + st.lead_min * 6e4) continue;
    const free = emps.some((emp) => {
      if (!open24) {
        if ((emp.days_off || []).includes(dateStr)) return false;
        const h = emp.hours[lib_default.dow(dateStr)];
        if (!h || s < lib_default.localToUtc(dateStr, h[0]) || e > lib_default.localToUtc(dateStr, h[1])) return false;
      }
      const list = busyBy[emp.id] || [];
      return !list.some(([bs2, be]) => bs2 < e + buf && be > s - buf);
    });
    if (free) out.push({ time: lib_default.hh(m2), start: new Date(s).toISOString() });
  }
  return out;
}
__name(slotsFor, "slotsFor");
async function sendWhatsApp(phone, text, params) {
  const token = process_default.env.WHATSAPP_TOKEN, id = process_default.env.WHATSAPP_PHONE_ID;
  if (!token || !id) return null;
  const tplName = process_default.env.WHATSAPP_TEMPLATE;
  const payload = tplName && params ? { messaging_product: "whatsapp", to: "2" + phone, type: "template", template: { name: tplName, language: { code: process_default.env.WHATSAPP_TEMPLATE_LANG || "ar" }, components: [{ type: "body", parameters: params.map((v2) => ({ type: "text", text: String(v2 ?? "") })) }] } } : { messaging_product: "whatsapp", to: "2" + phone, type: "text", text: { body: text, preview_url: false } };
  try {
    const r = await fetch(`https://graph.facebook.com/v20.0/${id}/messages`, { method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    const j = await r.text();
    return { ok: r.ok, body: j.slice(0, 500) };
  } catch (e) {
    return { ok: false, body: String(e).slice(0, 300) };
  }
}
__name(sendWhatsApp, "sendWhatsApp");
function bookingText(b, title2, empName, st) {
  const pay = b.payment_status === "paid" ? "\u0645\u062F\u0641\u0648\u0639" : b.payment_method === "instapay" ? "\u0625\u0646\u0633\u062A\u0627 \u0628\u0627\u064A - \u0644\u0633\u0647 \u0628\u064A\u062A\u0631\u0627\u062C\u0639" : "\u0643\u0627\u0634 \u0639\u0646\u062F \u0627\u0644\u062E\u062F\u0645\u0629";
  const addons = (b.addons || []).map((a2) => a2.name).join("\u060C ");
  return [
    `${title2} #${b.code}`,
    `\u0627\u0644\u0627\u0633\u0645: ${b.customer_name}`,
    `\u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644: ${b.phone}`,
    `\u0627\u0644\u062E\u062F\u0645\u0629: ${b.service_name}${addons ? " + " + addons : ""}`,
    `\u0627\u0644\u0639\u0631\u0628\u064A\u0629: ${b.vehicle_name}${b.car_model ? " - " + b.car_model : ""}${b.car_plate ? " - " + b.car_plate : ""}`,
    `\u0627\u0644\u0645\u064A\u0639\u0627\u062F: ${lib_default.arDate(new Date(b.start_at).getTime())} \u0627\u0644\u0633\u0627\u0639\u0629 ${lib_default.arTime(new Date(b.start_at).getTime())}`,
    `\u0627\u0644\u0639\u0646\u0648\u0627\u0646: ${b.address}`,
    `\u0627\u0644\u0645\u0648\u0642\u0639: https://maps.google.com/?q=${b.lat},${b.lon}`,
    `\u0627\u0644\u0645\u0628\u0644\u063A: ${b.price} \u062C\u0646\u064A\u0647 (${pay})`,
    `\u0627\u0644\u0641\u0646\u064A: ${empName || "\u0644\u0633\u0647 \u0645\u062A\u0639\u064A\u0646\u0634"}`,
    b.notes ? `\u0645\u0644\u0627\u062D\u0638\u0627\u062A: ${b.notes}` : null
  ].filter(Boolean).join("\n");
}
__name(bookingText, "bookingText");
function customerText(b, st) {
  const pay = b.payment_status === "paid" ? "\u0645\u062F\u0641\u0648\u0639" : b.payment_status === "awaiting_check" ? "\u0625\u0646\u0633\u062A\u0627 \u0628\u0627\u064A \u2014 \u0645\u0633\u062A\u0646\u064A\u064A\u0646 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062A\u062D\u0648\u064A\u0644" : b.payment_method === "instapay" ? "\u0625\u0646\u0633\u062A\u0627 \u0628\u0627\u064A" : "\u0643\u0627\u0634 \u0644\u0644\u0641\u0646\u064A \u0628\u0639\u062F \u0627\u0644\u062E\u062F\u0645\u0629";
  const addons = (b.addons || []).map((a2) => a2.name).join("\u060C ");
  return [
    `${st.brand} \u2014 \u062D\u062C\u0632\u0643 \u0627\u062A\u0623\u0643\u062F`,
    `\u0643\u0648\u062F \u0627\u0644\u062D\u062C\u0632: ${b.code}`,
    `\u0627\u0644\u062E\u062F\u0645\u0629: ${b.service_name}${addons ? " + " + addons : ""}`,
    `\u0627\u0644\u0639\u0631\u0628\u064A\u0629: ${b.vehicle_name}${b.car_model ? " - " + b.car_model : ""}`,
    `\u0627\u0644\u0645\u064A\u0639\u0627\u062F: ${lib_default.arDate(new Date(b.start_at).getTime())} \u0627\u0644\u0633\u0627\u0639\u0629 ${lib_default.arTime(new Date(b.start_at).getTime())}`,
    `\u0627\u0644\u0639\u0646\u0648\u0627\u0646: ${b.address}`,
    `\u0627\u0644\u0645\u0628\u0644\u063A: ${b.price} \u062C\u0646\u064A\u0647 (${pay})`,
    `\u0644\u0648 \u0639\u0627\u064A\u0632 \u062A\u0623\u062C\u0644 \u0623\u0648 \u062A\u0644\u063A\u064A\u060C \u0627\u0641\u062A\u062D ${st.public_whatsapp ? "\u0648\u0627\u062A\u0633\u0627\u0628 " + st.public_whatsapp : "\u0644\u064A\u0646\u0643 \u0627\u0644\u0645\u0648\u0642\u0639"} \u0648\u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0644\u0643\u0648\u062F.`
  ].join("\n");
}
__name(customerText, "customerText");
async function notify(b, kind, title2) {
  const st = await getSettings();
  const emp = b.employee_id ? (await db.query("SELECT * FROM employees WHERE id=$1", [b.employee_id]))[0] : null;
  const text = bookingText(b, title2, emp && emp.name, st);
  const ctext = customerText(b, st);
  const targets = [];
  if (b.phone) targets.push(["\u0627\u0644\u0639\u0645\u064A\u0644", b.phone, ctext, [b.customer_name, b.code, b.service_name, lib_default.arDate(new Date(b.start_at).getTime()), lib_default.arTime(new Date(b.start_at).getTime()), b.address, String(b.price) + " \u062C\u0646\u064A\u0647"]]);
  if (st.manager_phone && lib_default.normPhone(st.manager_phone)) targets.push(["\u0627\u0644\u0645\u062F\u064A\u0631", lib_default.normPhone(st.manager_phone), text, null]);
  if (emp && emp.phone && lib_default.normPhone(emp.phone)) targets.push(["\u0627\u0644\u0641\u0646\u064A " + emp.name, lib_default.normPhone(emp.phone), text, null]);
  for (const [label, phone, msg, params] of targets) {
    const r = await sendWhatsApp(phone, msg, params);
    await db.query(
      "INSERT INTO notifications(booking_id,kind,to_label,to_phone,message,wa_link,status,provider_response,sent_at) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9)",
      [b.id, kind, label, phone, msg, lib_default.waLink(phone, msg), r ? r.ok ? "sent" : "failed" : "pending", r ? r.body : "", r && r.ok ? /* @__PURE__ */ new Date() : null]
    );
  }
}
__name(notify, "notify");
var b64u = /* @__PURE__ */ __name((buf) => Buffer.from(buf).toString("base64url"), "b64u");
async function vapid() {
  const st = await getSettings();
  if (st.vapid_priv && st.vapid_pub) return st;
  const kp = await crypto2.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  const pub = b64u(new Uint8Array(await crypto2.subtle.exportKey("raw", kp.publicKey)));
  const jwk = await crypto2.subtle.exportKey("jwk", kp.privateKey);
  await setSetting("vapid_pub", pub);
  await setSetting("vapid_priv", jwk);
  return { ...st, vapid_pub: pub, vapid_priv: jwk };
}
__name(vapid, "vapid");
async function sendPush(title2, body, url) {
  let subs;
  try {
    subs = await db.query("SELECT * FROM push_subs");
  } catch (e) {
    return 0;
  }
  if (!subs.length) return 0;
  const st = await vapid();
  let key;
  try {
    key = await crypto2.subtle.importKey("jwk", st.vapid_priv, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  } catch (e) {
    return 0;
  }
  let ok = 0;
  for (const sub of subs) {
    try {
      const aud = new URL(sub.endpoint).origin;
      const head = b64u(JSON.stringify({ typ: "JWT", alg: "ES256" }));
      const payload = b64u(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1e3) + 43200, sub: "mailto:owner@lamaa.app" }));
      const data = head + "." + payload;
      const sig = new Uint8Array(await crypto2.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, new TextEncoder().encode(data)));
      const jwt = data + "." + b64u(sig);
      const r = await fetch(sub.endpoint, { method: "POST", headers: { TTL: "86400", Urgency: "high", Authorization: `vapid t=${jwt}, k=${st.vapid_pub}` } });
      if (r.status === 404 || r.status === 410) {
        await db.query("DELETE FROM push_subs WHERE id=$1", [sub.id]);
      } else if (r.ok) ok++;
    } catch (e) {
    }
  }
  return ok;
}
__name(sendPush, "sendPush");
var SECRET;
function sign(o) {
  const p2 = Buffer.from(JSON.stringify(o)).toString("base64url");
  return p2 + "." + crypto2.createHmac("sha256", SECRET).update(p2).digest("base64url");
}
__name(sign, "sign");
function verify(t) {
  if (!t) return null;
  const [p2, s] = t.split(".");
  if (!p2 || !s) return null;
  const e = crypto2.createHmac("sha256", SECRET).update(p2).digest("base64url");
  if (e.length !== s.length || !crypto2.timingSafeEqual(Buffer.from(e), Buffer.from(s))) return null;
  const o = JSON.parse(Buffer.from(p2, "base64url").toString());
  return o.exp > Date.now() ? o : null;
}
__name(verify, "verify");
function cookie(req, n) {
  const m2 = (req.headers.cookie || "").split(/;\s*/).find((c) => c.startsWith(n + "="));
  return m2 ? decodeURIComponent(m2.slice(n.length + 1)) : null;
}
__name(cookie, "cookie");
var hits = /* @__PURE__ */ new Map();
function limit(key, max, winMs) {
  if (hits.size > 400) {
    const t = Date.now();
    for (const [k, v2] of hits) if (!v2.some((x2) => t - x2 < 36e5)) hits.delete(k);
  }
  const now = Date.now();
  const a2 = (hits.get(key) || []).filter((t) => now - t < winMs);
  a2.push(now);
  hits.set(key, a2);
  return a2.length > max;
}
__name(limit, "limit");
function cacheStore() {
  try { return (typeof caches !== "undefined" && caches.default) ? caches.default : null; } catch (e) { return null; }
}
__name(cacheStore, "cacheStore");
function configCacheKey() {
  return new Request("https://lamaa-cache.internal/api/config");
}
__name(configCacheKey, "configCacheKey");
async function purgeConfigCache(req) {
  const c = cacheStore();
  if (!c) return;
  try { await c.delete(configCacheKey()); } catch (e) { }
}
__name(purgeConfigCache, "purgeConfigCache");
function slotsCacheKey(req) {
  const b = req.body || {};
  const addons = Array.isArray(b.addons) ? b.addons.slice().sort().join(",") : "";
  const q = "?d=" + encodeURIComponent(String(b.date || "")) + "&s=" + encodeURIComponent(String(b.service_id || "")) + "&v=" + encodeURIComponent(String(b.vehicle_id || "")) + "&a=" + encodeURIComponent(addons);
  return new Request("https://lamaa-cache.internal/api/slots" + q);
}
__name(slotsCacheKey, "slotsCacheKey");
async function auth(req, res, next) {
  const s = verify(cookie(req, "sid"));
  if (!s) return res.status(401).json({ error: "\u0633\u062C\u0644 \u062F\u062E\u0648\u0644 \u0627\u0644\u0623\u0648\u0644" });
  const load = /* @__PURE__ */ __name(async (id) => (await db.query("SELECT u.*, r.permissions, r.label role_label FROM users u JOIN roles r ON r.name=u.role WHERE u.id=$1 AND u.active", [id]))[0], "load");
  let u = await load(s.uid);
  if (!u) return res.status(401).json({ error: "\u0627\u0644\u062D\u0633\u0627\u0628 \u0645\u0634 \u0634\u063A\u0627\u0644" });
  let acting = null;
  const va = verify(cookie(req, "sua"));
  if (va && va.t && u.role === "owner") {
    const t = await load(va.t);
    if (t) {
      acting = { id: u.id, name: u.name, username: u.username };
      u = t;
    }
  }
  const rmethod = String(req.method || "").toUpperCase();
  if (acting && rmethod !== "GET" && rmethod !== "HEAD") return res.status(403).json({ error: "\u0648\u0636\u0639 \u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u0644\u0644\u0639\u0631\u0636 \u0628\u0633. \u0627\u0631\u062C\u0639 \u0644\u062D\u0633\u0627\u0628\u0643 \u0639\u0634\u0627\u0646 \u062A\u0639\u062F\u0651\u0644 \u0623\u064A \u062D\u0627\u062C\u0629." });
  db.query("UPDATE users SET last_seen_at=now() WHERE id=$1 AND (last_seen_at IS NULL OR last_seen_at < now() - interval '60 seconds')", [u.id]).catch(() => {
  });
  const perms = u.role === "owner" ? Object.keys(ALL_PERMS).filter((p2) => p2 !== "own_jobs") : Array.isArray(u.perms) ? u.perms : u.permissions || [];
  req.user = { id: u.id, username: u.username, name: u.name, role: u.role, role_label: u.role_label, employee_id: u.employee_id, perms, acting_as: acting };
  next();
}
__name(auth, "auth");
var can = /* @__PURE__ */ __name((...perms) => (req, res, next) => perms.some((p2) => req.user.perms.includes(p2)) ? next() : res.status(403).json({ error: "\u0645\u0641\u064A\u0634 \u0635\u0644\u0627\u062D\u064A\u0629 \u0644\u0644\u0639\u0645\u0644\u064A\u0629 \u062F\u064A" }), "can");
var wrap = /* @__PURE__ */ __name((fn) => (req, res) => Promise.resolve(fn(req, res)).catch(async (e) => {
  console.error(e);
  try {
    await db.query("INSERT INTO audit(user_name,action,detail) VALUES($1,'error',$2)", [String((req.method || "") + " " + (req.originalUrl || req.url || "")), String(e && (e.stack || e.message) || e).slice(0, 600)]);
  } catch (e2) {
  }
  res.status(500).json({ error: "\u062D\u0635\u0644 \u062E\u0637\u0623 \u0641\u064A \u0627\u0644\u0633\u064A\u0631\u0641\u0631" });
}), "wrap");
var audit = /* @__PURE__ */ __name((u, a2, d) => db.query("INSERT INTO audit(user_name,action,detail) VALUES($1,$2,$3)", [u.username, a2, String(d).slice(0, 500)]).catch(() => {
}), "audit");
app.get("/healthz", (q, r) => r.json({ ok: true, db: db.kind }));
var cfgCache = null;
app.get("/api/health", wrap(async (req, res) => {
  const t0 = Date.now();
  try {
    await db.query("SELECT 1");
    res.json({ ok: true, db: true, ms: Date.now() - t0, t: Date.now() });
  } catch (e) {
    res.status(503).json({ ok: false, db: false, ms: Date.now() - t0 });
  }
}));
app.get("/api/config", wrap(async (req, res) => {
  const ck = configCacheKey(), cache = cacheStore();
  if (cache) {
    try {
      const hit = await cache.match(ck);
      if (hit) {
        res.setHeader("content-type", "application/json; charset=utf-8");
        res.setHeader("x-cfg-cache", "hit");
        res.setHeader("cache-control", "max-age=60");
        return res.send(await hit.text());
      }
    } catch (e) { }
  }
  if (cfgCache && Date.now() - cfgCache.at < 6e4) {
    res.setHeader("cache-control", "max-age=60");
    return res.json(cfgCache.body);
  }
  const [st, svcRows, vehRows, addRows] = await Promise.all([
    getSettings(),
    db.query("SELECT id,name,description,duration_min,base_price FROM services WHERE active ORDER BY sort,id"),
    db.query("SELECT id,name,multiplier::float multiplier FROM vehicle_types WHERE active ORDER BY sort,id"),
    db.query("SELECT id,name,price,duration_min FROM addons WHERE active ORDER BY sort,id")
  ]);
  const body = {
    brand: st.brand,
    zone: st.zone,
    area: areaPayload(),
    hold_minutes: st.hold_minutes,
    terms: st.terms,
    max_days_ahead: st.max_days_ahead,
    public_whatsapp: st.public_whatsapp || st.manager_phone || "",
    manager_phone: st.manager_phone || "",
    cancel_before_min: st.cancel_before_min,
    today: lib_default.localDate(Date.now()),
    google_client_id: st.google_login_enabled ? (st.google_client_id || process_default.env.GOOGLE_CLIENT_ID || "") : "",
    branches: (await branchesList()).filter((b) => b.active !== false).map((b) => ({ id: b.id, name: b.name, area: b.area || "", services: b.services || [] })),
    whereis: { ...WHEREIS, zones: ZONES },
    services: svcRows,
    vehicles: vehRows,
    addons: addRows,
    payment_methods: [
      { id: "cod", label: "\u0643\u0627\u0634 \u0644\u0644\u0641\u0646\u064A \u0628\u0639\u062F \u0627\u0644\u062E\u062F\u0645\u0629", enabled: true, note: "" },
      { id: "instapay", label: "\u0625\u0646\u0633\u062A\u0627 \u0628\u0627\u064A", enabled: !!st.instapay_address, address: st.instapay_address, holder: st.instapay_name, link: st.instapay_link || "", note: st.instapay_address ? "" : "\u0644\u0633\u0647 \u0645\u0634 \u0645\u0641\u0639\u0651\u0644" },
      { id: "online", label: "\u0628\u0637\u0627\u0642\u0629 / \u0645\u062D\u0641\u0638\u0629 \u0623\u0648\u0646\u0644\u0627\u064A\u0646", enabled: !!st.paymob_enabled, note: st.paymob_enabled ? "" : "\u0642\u0631\u064A\u0628\u0627\u064B" }
    ]
  };
  cfgCache = { at: Date.now(), body };
  if (cache) {
    try { await cache.put(ck, new Response(JSON.stringify(body), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "max-age=300" } })); } catch (e) { }
  }
  res.setHeader("cache-control", "max-age=60");
  res.json(body);
}));
app.post("/api/quote", wrap(async (req, res) => {
  const qt = await loadQuote(db, req.body);
  if (!qt) return res.status(400).json({ error: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u062E\u062F\u0645\u0629 \u0648\u0646\u0648\u0639 \u0627\u0644\u0639\u0631\u0628\u064A\u0629" });
  res.json({ price: qt.price, duration: qt.duration });
}));
app.post("/api/slots", wrap(async (req, res) => {
  const skKey = slotsCacheKey(req), skCache = cacheStore();
  if (skCache) {
    try {
      const hit = await skCache.match(skKey);
      if (hit) {
        res.setHeader("content-type", "application/json; charset=utf-8");
        res.setHeader("x-slots-cache", "hit");
        return res.send(await hit.text());
      }
    } catch (e) { }
  }
  if (limit("slots" + req.ip, 20, 1e4) || limit("slotsm" + req.ip, 60, 6e4)) return res.status(429).json({ error: "\u0627\u0633\u062A\u0646\u0649 \u0634\u0648\u064A\u0629 \u0648\u062C\u0631\u0628 \u062A\u0627\u0646\u064A" });
  const qt = await loadQuote(db, req.body);
  if (!qt || !/^\d{4}-\d{2}-\d{2}$/.test(req.body.date || "")) return res.status(400).json({ error: "\u0628\u064A\u0627\u0646\u0627\u062A \u0646\u0627\u0642\u0635\u0629" });
  const st0 = await db.query("SELECT count(*)::int AS n FROM employees WHERE active");
  const payload = { slots: await slotsFor(req.body.date, qt), price: qt.price, duration: qt.duration, no_staff: !(st0[0] && st0[0].n) };
  if (skCache) {
    try { await skCache.put(skKey, new Response(JSON.stringify(payload), { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "max-age=20" } })); } catch (e) { }
  }
  res.json(payload);
}));
async function couponFor(code2, price) {
  const c = String(code2 || "").trim().toUpperCase();
  if (!c) return { discount: 0, code: "", total: price };
  const row = (await db.query("SELECT * FROM coupons WHERE upper(code)=upper($1)", [c]))[0];
  if (!row || !row.active) return { error: "\u0627\u0644\u0643\u0648\u062F \u062F\u0647 \u0645\u0634 \u0634\u063A\u0627\u0644" };
  if (row.expires && new Date(row.expires) < new Date(lib_default.localDate(Date.now()))) return { error: "\u0627\u0644\u0643\u0648\u062F \u062F\u0647 \u0627\u0646\u062A\u0647\u062A \u0635\u0644\u0627\u062D\u064A\u062A\u0647" };
  if (row.max_uses && row.used >= row.max_uses) return { error: "\u0627\u0644\u0643\u0648\u062F \u062F\u0647 \u062E\u0644\u0635 \u0639\u062F\u062F \u0645\u0631\u0627\u062A\u0647" };
  if (price < (row.min_price || 0)) return { error: "\u0627\u0644\u0643\u0648\u062F \u062F\u0647 \u0644\u0644\u0637\u0644\u0628\u0627\u062A \u0645\u0646 " + row.min_price + " \u062C\u0646\u064A\u0647" };
  let d = row.kind === "percent" ? Math.round(price * Number(row.value) / 100) : Number(row.value);
  d = Math.max(0, Math.min(d, price));
  return { discount: d, code: row.code, total: price - d };
}
__name(couponFor, "couponFor");
app.post("/api/coupon", wrap(async (req, res) => {
  if (limit("cp" + req.ip, 30, 6e5)) return res.status(429).json({ error: "\u0627\u0633\u062A\u0646\u0649 \u0634\u0648\u064A\u0629 \u0648\u062C\u0631\u0628 \u062A\u0627\u0646\u064A" });
  const price = Math.max(0, Number(req.body.price) || 0);
  const r = await couponFor(req.body.code, price);
  if (r.error) return res.status(400).json({ error: r.error });
  res.json(r);
}));
function composeAddr(b, insideArea = false) {
  const d = String(b.district || "").trim().slice(0, 40);
  const g = String(b.grp || "").trim().slice(0, 20);
  const bl = String(b.building || "").trim().slice(0, 20);
  const fl = String(b.floor || "").trim().slice(0, 20);
  const ap = String(b.apt || "").trim().slice(0, 20);
  const lm = String(b.landmark || "").trim().slice(0, 120);
  const parts2 = [d, g ? "\u062C\u0631\u0648\u0628 " + g : "", bl ? "\u0639\u0645\u0627\u0631\u0629 " + bl : "", fl ? "\u062F\u0648\u0631 " + fl : "", ap ? "\u0634\u0642\u0629 " + ap : "", lm].filter(Boolean);
  const namedZone = !!d && !/^B\d+$/i.test(d);
  const ok = !!(bl && (g || namedZone || insideArea));
  return { ok, line: (parts2.length ? parts2.join(" \xB7 ") + " \xB7 " : "") + "\u0645\u062F\u064A\u0646\u062A\u064A" };
}
__name(composeAddr, "composeAddr");


/* ---------- branches ---------- */
async function branchesList() {
  const s = await getSettings();
  return Array.isArray(s.branches) ? s.branches : [];
}
__name(branchesList, "branchesList");
async function branchMap() {
  const rows = await db.query("SELECT key,value FROM settings WHERE key LIKE 'branch:%'");
  const m = {};
  for (const r of rows) m[String(r.key).slice(7)] = (r.value && r.value.b) || null;
  return m;
}
__name(branchMap, "branchMap");
function cleanBranch(b, keepId) {
  const id = keepId || String(b.id || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 20) || "b" + Date.now().toString(36);
  const svc = Array.isArray(b.services) ? b.services.map(Number).filter(Number.isInteger) : [];
  return {
    id,
    name: String(b.name || "").trim().slice(0, 60),
    area: String(b.area || "").trim().slice(0, 80),
    lat: Number(b.lat) || null,
    lon: Number(b.lon) || null,
    radius_km: Number(b.radius_km) || null,
    services: svc,
    active: b.active === void 0 ? true : !!b.active
  };
}
__name(cleanBranch, "cleanBranch");
app.get("/api/admin/branches", auth, can("settings.manage"), wrap(async (req, res) => res.json({ branches: await branchesList() })));
app.post("/api/admin/branches", auth, can("settings.manage"), wrap(async (req, res) => {
  const list = await branchesList();
  const b = cleanBranch(req.body || {});
  if (!b.name) return res.status(400).json({ error: "\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u0641\u0631\u0639" });
  if (list.some((x) => x.id === b.id)) return res.status(409).json({ error: "\u0627\u0644\u0641\u0631\u0639 \u0645\u0648\u062C\u0648\u062F" });
  list.push(b);
  await setSetting("branches", list);
  await purgeConfigCache(req);
  await audit(req.user, "branch.create", b.name);
  res.json({ ok: true, branch: b, branches: list });
}));
app.patch("/api/admin/branches/:id", auth, can("settings.manage"), wrap(async (req, res) => {
  const list = await branchesList();
  const i = list.findIndex((x) => x.id === req.params.id);
  if (i < 0) return res.status(404).json({ error: "\u0627\u0644\u0641\u0631\u0639 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F" });
  list[i] = cleanBranch({ ...list[i], ...(req.body || {}) }, list[i].id);
  await setSetting("branches", list);
  await purgeConfigCache(req);
  await audit(req.user, "branch.update", list[i].name);
  res.json({ ok: true, branch: list[i], branches: list });
}));
app.delete("/api/admin/branches/:id", auth, can("settings.manage"), wrap(async (req, res) => {
  const list = (await branchesList()).filter((x) => x.id !== req.params.id);
  await setSetting("branches", list);
  await purgeConfigCache(req);
  await audit(req.user, "branch.delete", req.params.id);
  res.json({ ok: true, branches: list });
}));
/* ---------- customer accounts ---------- */
async function ensureCustomerRole() {
  try { await db.query("INSERT INTO roles(name,label,permissions,builtin) VALUES('customer',$1,'[]'::jsonb,false) ON CONFLICT (name) DO NOTHING", ["\u0639\u0645\u064A\u0644"]); } catch (e) { }
}
__name(ensureCustomerRole, "ensureCustomerRole");
function custPhone(u) { try { return (u && u.perms && u.perms.phone) || ""; } catch (e) { return ""; } }
__name(custPhone, "custPhone");
function custAvatar(u) { return (u?.perms?.avatar || u?.perms?.gavatar) || ""; }
function avatarData(value) { return /^data:(image\/(?:png|jpeg|jpg|webp));base64,([A-Za-z0-9+/]+={0,2})$/.exec(value); }
function avatarGoogle(value) {
  try {
    const u = new URL(value);
    return u.protocol === "https:" && !u.username && !u.password && !u.port && /^lh[3-6]\.googleusercontent\.com$/.test(u.hostname) ? u.href : "";
  } catch (_) { return ""; }
}
function sendCustomerAvatar(res, u) {
  res.setHeader("cache-control", "private, no-store");
  const source = custAvatar(u);
  const upload = avatarData(source);
  if (upload && source.length <= 400000) {
    try {
      res.body = Uint8Array.from(atob(upload[2]), c => c.charCodeAt(0));
      res.setHeader("content-type", upload[1] === "image/jpg" ? "image/jpeg" : upload[1]);
      res.kind = "bin";
      return res;
    } catch (_) { }
  }
  const google = avatarGoogle(source);
  if (google) return res.status(302).setHeader("location", google).send("");
  return res.status(404).send("");
}
function bookingNameKey(v) { return String(v || "").trim().replace(/\s+/g, " ").toLowerCase(); }
function bookingAvatarMatch(booking, profiles) {
  return profiles.length === 1 && !!bookingNameKey(booking.customer_name) && bookingNameKey(booking.customer_name) === bookingNameKey(profiles[0].name) && Date.parse(profiles[0].created_at) <= Date.parse(booking.created_at);
}
function canSeeBookingAvatar(user) { return user.perms.includes("bookings.view") && user.perms.includes("customers.phone"); }

async function currentCustomer(req) {
  const t = verify(cookie(req, "cid"));
  if (!t || !t.cid) return null;
  const u = (await db.query("SELECT id,username,name,email,active,perms FROM users WHERE id=$1 AND role='customer'", [t.cid]))[0];
  if (!u || !u.active) return null;
  const av = custAvatar(u);
  return { id: u.id, name: u.name, email: u.email || (u.perms && u.perms.gemail) || "", phone: custPhone(u), avatar: av };
}
__name(currentCustomer, "currentCustomer");
function setCustCookie(res, id, days) {
  const d = Number(days) > 0 ? Number(days) : 1;
  res.setHeader("Set-Cookie", "cid=" + encodeURIComponent(sign({ cid: id, exp: Date.now() + d * 864e5 })) + "; HttpOnly; Path=/; Max-Age=" + d * 86400 + "; SameSite=Lax; Secure");
}
__name(setCustCookie, "setCustCookie");
async function verifyGoogle(credential) {
  const stG = await getSettings();
  const cid = stG.google_client_id || process_default.env.GOOGLE_CLIENT_ID;
  if (!cid) return { error: "\u0627\u0644\u062F\u062E\u0648\u0644 \u0628\u062C\u0648\u062C\u0644 \u0644\u0633\u0647 \u0645\u0634 \u0645\u0641\u0639\u0651\u0644" };
  const parts2 = String(credential || "").split(".");
  if (parts2.length !== 3) return { error: "\u062A\u0648\u0643\u0646 \u062C\u0648\u062C\u0644 \u063A\u0644\u0637" };
  let header, payload;
  try {
    header = JSON.parse(Buffer.from(parts2[0], "base64url").toString());
    payload = JSON.parse(Buffer.from(parts2[1], "base64url").toString());
  } catch (e) { return { error: "\u062A\u0648\u0643\u0646 \u062C\u0648\u062C\u0644 \u063A\u0644\u0637" }; }
  if (payload.aud !== cid) return { error: "\u062A\u0648\u0643\u0646 \u062C\u0648\u062C\u0644 \u0645\u0634 \u0644\u0644\u0645\u0648\u0642\u0639 \u062F\u0647" };
  if (!(payload.exp * 1000 > Date.now())) return { error: "\u062A\u0648\u0643\u0646 \u062C\u0648\u062C\u0644 \u0645\u0646\u062A\u0647\u064A" };
  if (payload.iss !== "accounts.google.com" && payload.iss !== "https://accounts.google.com") return { error: "\u062A\u0648\u0643\u0646 \u062C\u0648\u062C\u0644 \u063A\u0644\u0637" };
  try {
    const cr = await fetch("https://www.googleapis.com/oauth2/v3/certs");
    const jwks = await cr.json();
    const jwk = (jwks.keys || []).find((k) => k.kid === header.kid);
    if (!jwk) return { error: "\u0645\u0641\u062A\u0627\u062D \u062C\u0648\u062C\u0644 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F" };
    const key = await crypto.subtle.importKey("jwk", { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: "RS256", ext: true }, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const sig = Uint8Array.from(atob(parts2[2].replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
    const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, sig, enc.encode(parts2[0] + "." + parts2[1]));
    if (!ok) return { error: "\u062A\u0648\u0642\u064A\u0639 \u062C\u0648\u062C\u0644 \u063A\u0644\u0637" };
  } catch (e) { return { error: "\u0645\u0634 \u0642\u062F\u0631\u0646\u0627 \u0646\u062A\u0623\u0643\u062F \u0645\u0646 \u062C\u0648\u062C\u0644 \u062F\u0644\u0648\u0642\u062A\u064A" }; }
  return { email: String(payload.email || "").toLowerCase(), name: payload.name || "", sub: payload.sub, picture: payload.picture || "" };
}
__name(verifyGoogle, "verifyGoogle");
app.get("/api/customer/me", wrap(async (req, res) => {
  const c = await currentCustomer(req);
  const stg = await getSettings();
  const google = !!(stg.google_login_enabled && (stg.google_client_id || process_default.env.GOOGLE_CLIENT_ID));
  if (!c) return res.json({ customer: null, bookings: [], google });
  const rows = c.phone ? await db.query("SELECT code,customer_name,service_name,vehicle_name,car_model,car_plate,price,start_at,status,payment_status,address,created_at FROM bookings WHERE phone=$1 AND status<>'expired' ORDER BY start_at DESC LIMIT 50", [c.phone]) : [];
  res.json({ customer: c, bookings: rows, google });
}));
app.post("/api/customer/signup", wrap(async (req, res) => {
  if (limit("csup" + req.ip, 10, 36e5)) return res.status(429).json({ error: "\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0643\u062A\u064A\u0631\u060C \u0627\u0633\u062A\u0646\u0649 \u0634\u0648\u064A\u0629" });
  await ensureCustomerRole();
  const b = req.body || {};
  const email = String(b.email || "").trim().toLowerCase();
  const name = String(b.name || "").trim().slice(0, 80);
  const phone = lib_default.normPhone(b.phone);
  const pw = String(b.password || "");
  if (!/^[^@\s]+@[^@\s]+\.[a-zA-Z]{2,}$/.test(email)) return res.status(400).json({ error: "\u0627\u0643\u062A\u0628 \u0625\u064A\u0645\u064A\u0644 \u0635\u062D" });
  if (name.length < 2) return res.status(400).json({ error: "\u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0643" });
  if (!phone) return res.status(400).json({ error: "\u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644 \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 \u0645\u0635\u0631\u064A \u0635\u062D (\u0645\u062B\u0627\u0644 01012345678)" });
  if (pw.length < 8) return res.status(400).json({ error: "\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F 8 \u062D\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644" });
  const dup = await db.query("SELECT 1 FROM users WHERE lower(username)=$1 OR lower(coalesce(email,''))=$1", [email]);
  if (dup.length) return res.status(409).json({ error: "\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u062F\u0647 \u0645\u062A\u0633\u062C\u0644 \u0642\u0628\u0644 \u0643\u062F\u0647\u060C \u0627\u062F\u062E\u0644 \u0628\u064A\u0647" });
  const hash = await lib_default.hashPw(pw);
  const r = await db.query("INSERT INTO users(username,name,role,pass_hash,active,perms,email) VALUES($1,$2,'customer',$3,true,$4,$1) RETURNING id", [email, name, hash, JSON.stringify({ phone })]);
  const id = r[0].id;
  setCustCookie(res, id, b.remember ? 30 : 1);
  await audit({ name, username: email }, "customer.signup", email);
  res.json({ customer: { id, name, email, phone } });
}));
app.post("/api/customer/login", wrap(async (req, res) => {
  const b = req.body || {};
  const em = String(b.email || "").trim().toLowerCase();
  if (limit("clin" + req.ip, 20, 6e5) || limit("clin" + em, 10, 6e5)) return res.status(429).json({ error: "\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0643\u062A\u064A\u0631\u060C \u0627\u0633\u062A\u0646\u0649 10 \u062F\u0642\u0627\u064A\u0642" });
  const u = (await db.query("SELECT * FROM users WHERE role='customer' AND (lower(username)=$1 OR lower(coalesce(email,''))=$1)", [em]))[0];
  if (!u || !(await lib_default.checkPw(String(b.password || ""), u.pass_hash))) return res.status(401).json({ error: "\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u0623\u0648 \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u063A\u0644\u0637" });
  if (!u.active) return res.status(403).json({ error: "\u0627\u0644\u062D\u0633\u0627\u0628 \u0645\u062A\u0648\u0642\u0641\u060C \u0643\u0644\u0645\u0646\u0627" });
  setCustCookie(res, u.id, b.remember ? 30 : 1);
  db.query("UPDATE users SET last_login_at=now() WHERE id=$1", [u.id]).catch(() => { });
  res.json({ customer: { id: u.id, name: u.name, email: u.email || "", phone: custPhone(u) } });
}));
app.post("/api/customer/logout", wrap(async (req, res) => {
  res.setHeader("Set-Cookie", "cid=; HttpOnly; Path=/; Max-Age=0");
  res.json({ ok: true });
}));
app.post("/api/customer/password", wrap(async (req, res) => {
  const c = await currentCustomer(req);
  if (!c) return res.status(401).json({ error: "\u0633\u062C\u0644 \u062F\u062E\u0648\u0644 \u0627\u0644\u0623\u0648\u0644" });
  const u = (await db.query("SELECT * FROM users WHERE id=$1", [c.id]))[0];
  if (!u || !(await lib_default.checkPw(String((req.body || {}).old || ""), u.pass_hash))) return res.status(401).json({ error: "\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0627\u0644\u062D\u0627\u0644\u064A \u063A\u0644\u0637" });
  const np = String((req.body || {}).password || "");
  if (np.length < 8) return res.status(400).json({ error: "\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0627\u0644\u062C\u062F\u064A\u062F 8 \u062D\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644" });
  await db.query("UPDATE users SET pass_hash=$1 WHERE id=$2", [await lib_default.hashPw(np), c.id]);
  res.json({ ok: true });
}));
app.post("/api/customer/phone", wrap(async (req, res) => {
  const c = await currentCustomer(req);
  if (!c) return res.status(401).json({ error: "\u0633\u062C\u0644 \u062F\u062E\u0648\u0644 \u0627\u0644\u0623\u0648\u0644" });
  const phone = lib_default.normPhone((req.body || {}).phone);
  if (!phone) return res.status(400).json({ error: "\u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644 \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 \u0645\u0635\u0631\u064A \u0635\u062D" });
  await db.query("UPDATE users SET perms = coalesce(perms,'{}'::jsonb) || jsonb_build_object('phone',$1::text) WHERE id=$2", [phone, c.id]);
  res.json({ ok: true, phone });
}));
app.post("/api/customer/profile", wrap(async (req, res) => {
  const c = await currentCustomer(req);
  if (!c) return res.status(401).json({ error: "\u0644\u0627\u0632\u0645 \u062a\u062f\u062e\u0644 \u0627\u0644\u0623\u0648\u0644" });
  const b = req.body || {};
  const sets = [], vals = [];
  if (typeof b.name === "string") {
    const nm = b.name.trim().slice(0, 80);
    if (nm.length < 2) return res.status(400).json({ error: "\u0627\u0643\u062a\u0628 \u0627\u0633\u0645\u0643 (\u062d\u0631\u0641\u064a\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644)" });
    vals.push(nm); sets.push("name=$" + vals.length);
    sets.push("perms = coalesce(perms,'{}'::jsonb) || '{\"customName\":true}'::jsonb");
  }
  if (typeof b.avatar === "string") {
    const a = b.avatar.trim();
    if (a === "") { sets.push("perms = coalesce(perms,'{}'::jsonb) - 'avatar'"); }
    else {
      if (!/^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/.test(a)) return res.status(400).json({ error: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0645\u0634 \u0645\u0642\u0628\u0648\u0644\u0629" });
      if (a.length > 400000) return res.status(413).json({ error: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0628\u064a\u0631\u0629 \u0623\u0648\u064a" });
      vals.push(JSON.stringify({ avatar: a, customAvatar: true })); sets.push("perms = coalesce(perms,'{}'::jsonb) || $" + vals.length + "::jsonb");
    }
  }
  if (!sets.length) return res.status(400).json({ error: "\u0645\u0641\u064a\u0634 \u062d\u0627\u062c\u0629 \u0644\u0644\u062a\u0639\u062f\u064a\u0644" });

  vals.push(c.id);
  await db.query("UPDATE users SET " + sets.join(", ") + " WHERE id=$" + vals.length, vals);
  const fresh = await currentCustomer(req);
  res.json({ ok: true, customer: fresh });
}));
app.post("/api/customer/forgot", wrap(async (req, res) => {
  if (limit("cfg" + req.ip, 10, 6e5)) return res.status(429).json({ error: "\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0643\u062A\u064A\u0631\u060C \u0627\u0633\u062A\u0646\u0649 \u0634\u0648\u064A\u0629" });
  const em = String((req.body || {}).email || "").trim().toLowerCase();
  const st = await getSettings();
  const num = String(st.public_whatsapp || st.manager_phone || "").replace(/\D/g, "").replace(/^0/, "20");
  const txt = "\u0645\u0631\u062D\u0628\u0627\u060C \u0646\u0633\u064A\u062A \u0628\u0627\u0633\u0648\u0631\u062F \u062D\u0633\u0627\u0628\u064A \u0641\u064A " + (st.brand || "لمعة مدينتي") + (em ? " \u0648\u0627\u0644\u0625\u064A\u0645\u064A\u0644: " + em : "") + "\u060C \u0645\u0645\u0643\u0646 \u062A\u0639\u0645\u0644\u0648\u0644\u064A \u0628\u0627\u0633\u0648\u0631\u062F \u062C\u062F\u064A\u062F\u061F";
  res.json({ ok: true, whatsapp: num ? "https://wa.me/" + num + "?text=" + encodeURIComponent(txt) : "", has_phone: !!num });
}));
app.post("/api/customer/google", wrap(async (req, res) => {
  if (limit("cg" + req.ip, 20, 6e5)) return res.status(429).json({ error: "\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0643\u062A\u064A\u0631\u060C \u0627\u0633\u062A\u0646\u0649 \u0634\u0648\u064A\u0629" });
  await ensureCustomerRole();
  const g = await verifyGoogle((req.body || {}).credential);
  if (g.error) return res.status(400).json({ error: g.error });
  const u = await googleCustomer(g);
  if (!u.active) return res.status(403).json({ error: "\u0627\u0644\u062D\u0633\u0627\u0628 \u0645\u062A\u0648\u0642\u0641\u060C \u0643\u0644\u0645\u0646\u0627" });
  setCustCookie(res, u.id);
  res.json({ customer: { id: u.id, name: u.name, email: u.email || "", phone: custPhone(u) } });
}));
app.get("/api/admin/customers", auth, can("users.manage"), wrap(async (req, res) => {
  const q = String(req.query.q || "").trim().toLowerCase();
  const rows = await db.query("SELECT u.id,u.name,u.email,u.active,u.created_at,u.last_login_at,u.perms FROM users u WHERE u.role='customer'" + (q ? " AND (lower(u.name) LIKE $1 OR lower(coalesce(u.email,'')) LIKE $1 OR coalesce(u.perms->>'phone','') LIKE $1)" : "") + " ORDER BY u.id DESC LIMIT 300", q ? ["%" + q + "%"] : []);
  const phones = rows.map((r) => custPhone(r)).filter(Boolean);
  const stats = phones.length ? await db.query("SELECT phone, count(*)::int n, max(start_at) last FROM bookings WHERE phone = ANY($1) GROUP BY 1", [phones]) : [];
  const byPhone = {};
  for (const s of stats) byPhone[s.phone] = s;
  res.json({ customers: rows.map((r) => ({ id: r.id, name: r.name, email: r.email || "", phone: custPhone(r), avatar_url: custAvatar(r) ? `/api/admin/customers/${r.id}/avatar` : "", active: r.active, created_at: r.created_at, last_login_at: r.last_login_at, bookings: (byPhone[custPhone(r)] || {}).n || 0, last_booking: (byPhone[custPhone(r)] || {}).last || null })) });
}));
app.get("/api/admin/customers/:id", auth, can("users.manage"), wrap(async (req, res) => {
  const u = (await db.query("SELECT id,name,email,active,created_at,last_login_at,perms FROM users WHERE id=$1 AND role='customer'", [Number(req.params.id)]))[0];
  if (!u) return res.status(404).json({ error: "\u0627\u0644\u0639\u0645\u064A\u0644 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F" });
  const phone = custPhone(u);
  const bookings = phone ? await db.query("SELECT code,customer_name,service_name,vehicle_name,car_model,car_plate,price,start_at,status,payment_status,address,created_at FROM bookings WHERE phone=$1 ORDER BY start_at DESC LIMIT 100", [phone]) : [];
  const avatarUrl = custAvatar(u) ? `/api/admin/customers/${u.id}/avatar` : "";
  const samePhone = phone && avatarUrl ? await db.query("SELECT name,created_at FROM users WHERE role='customer' AND perms->>'phone'=$1 LIMIT 2", [phone]) : [];
  res.setHeader("cache-control", "private, no-store");
  res.json({ customer: { id: u.id, name: u.name, email: u.email || "", phone, avatar_url: avatarUrl, active: u.active, created_at: u.created_at, last_login_at: u.last_login_at }, bookings: bookings.map(b => ({ ...b, avatar_url: bookingAvatarMatch(b, samePhone) ? avatarUrl : "" })) });
}));
app.get("/api/admin/customers/:id/avatar", auth, can("users.manage"), wrap(async (req, res) => {
  if (!/^\d{1,10}$/.test(req.params.id)) return res.status(404).send("");
  const [u] = await db.query("SELECT perms FROM users WHERE id=$1 AND role='customer'", [Number(req.params.id)]);
  return sendCustomerAvatar(res, u);
}));
app.patch("/api/admin/customers/:id", auth, can("users.manage"), wrap(async (req, res) => {
  const id = Number(req.params.id);
  const u = (await db.query("SELECT id,name FROM users WHERE id=$1 AND role='customer'", [id]))[0];
  if (!u) return res.status(404).json({ error: "\u0627\u0644\u0639\u0645\u064A\u0644 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F" });
  if ((req.body || {}).active !== void 0) {
    await db.query("UPDATE users SET active=$1 WHERE id=$2", [!!req.body.active, id]);
    await audit(req.user, "customer." + (req.body.active ? "unblock" : "block"), u.name);
  }
  res.json({ ok: true });
}));
app.delete("/api/admin/customers/:id", auth, wrap(async (req, res) => {
  if (req.user.role !== "owner" || req.user.acting_as) return res.status(403).json({ error: "\u062d\u0630\u0641 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0644\u0635\u0627\u062d\u0628 \u0627\u0644\u0634\u0631\u0643\u0629 \u0628\u0633" });
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: "\u0631\u0642\u0645 \u063a\u0644\u0637" });
  const u = (await db.query("SELECT id,name,username FROM users WHERE id=$1 AND role='customer'", [id]))[0];
  if (!u) return res.status(404).json({ error: "\u0627\u0644\u0639\u0645\u064a\u0644 \u0645\u0634 \u0645\u0648\u062c\u0648\u062f" });
  const snap = await safetySnapshot("before_delete_customer");
  if (!snap || !snap.id) return res.status(503).json({ error: "\u0627\u0644\u0646\u0633\u062e\u0629 \u0627\u0644\u0627\u062d\u062a\u064a\u0627\u0637\u064a\u0629 \u0641\u0634\u0644\u062a\u060c \u0641\u0645\u0634 \u062d\u0630\u0641" });
  await db.query("DELETE FROM users WHERE id=$1 AND role='customer'", [id]);
  await audit(req.user, "customer.delete", `${u.name} \u00b7 \u0646\u0633\u062e\u0629 #${snap.id}`);
  res.json({ ok: true, id, snapshot: snap });
}));
app.post("/api/admin/customers/:id/reset-password", auth, can("users.manage"), wrap(async (req, res) => {
  const id = Number(req.params.id);
  const u = (await db.query("SELECT id,name FROM users WHERE id=$1 AND role='customer'", [id]))[0];
  if (!u) return res.status(404).json({ error: "\u0627\u0644\u0639\u0645\u064A\u0644 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F" });
  const np = genPassword();
  await db.query("UPDATE users SET pass_hash=$1 WHERE id=$2", [await lib_default.hashPw(np), id]);
  await audit(req.user, "customer.reset_password", u.name);
  res.json({ ok: true, password: np });
}));
app.post("/api/bookings", wrap(async (req, res) => {
  if (limit("book" + req.ip, 5, 6e5)) return res.status(429).json({ error: "\u062D\u062C\u0632\u062A \u0643\u062A\u064A\u0631 \u0641\u064A \u0648\u0642\u062A \u0642\u0635\u064A\u0631\u060C \u062C\u0631\u0628 \u0628\u0639\u062F \u0634\u0648\u064A\u0629" });
  const b = req.body;
  let phone = lib_default.normPhone(b.phone);
  const cAcc = await currentCustomer(req);
  if (cAcc && cAcc.phone) phone = cAcc.phone;
  const name = String(b.name || "").trim().slice(0, 80);
  const address = String(b.address || "").trim().slice(0, 300);
  const lat = Number(b.lat), lon = Number(b.lon);
  if (name.length < 2) return res.status(400).json({ error: "\u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0643" });
  const model = String(b.car_model || "").trim().slice(0, 60);
  const color = String(b.car_color || "").trim().slice(0, 30);
  if (model.length < 2) return res.status(400).json({ error: "اسم/موديل العربية مطلوب" });
  const plate = normPlate(b.car_plate);
  if (!plateOk(plate)) return res.status(400).json({ error: "رقم لوحة العربية مطلوب (حروف وأرقام)، مثال: أ ب ج 1234" });
  if (!phone) return res.status(400).json({ error: "\u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644 \u0644\u0627\u0632\u0645 \u064A\u0628\u0642\u0649 \u0645\u0635\u0631\u064A \u0635\u062D (\u0645\u062B\u0627\u0644 01012345678)" });
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return res.status(400).json({ error: "\u062D\u062F\u062F \u0645\u0643\u0627\u0646\u0643 \u0639\u0644\u0649 \u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0623\u0648\u0644" });
  const inside = inArea(lat, lon);
  const comp = composeAddr(b, inside);
  if (!comp.ok) return res.status(400).json({ error: "\u0627\u0643\u062A\u0628 \u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0648\u0627\u0644\u062C\u0631\u0648\u0628 \u0648\u0631\u0642\u0645 \u0627\u0644\u0639\u0645\u0627\u0631\u0629" });
  const fullAddr = comp.line + (address && address.length > 2 && comp.line.indexOf(address) === -1 ? " \xB7 " + address : "");
  const st = await getSettings();
  const areaStrict = st.area_strict !== false;
  if (!inside && areaStrict) return res.status(400).json({ error: AREA_MSG, outside_area: true, area: AREA.name });
  const start = Date.parse(b.start);
  if (!Number.isFinite(start)) return res.status(400).json({ error: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0645\u064A\u0639\u0627\u062F" });
  const qt = await loadQuote(db, b);
  if (!qt) return res.status(400).json({ error: "\u0627\u0644\u062E\u062F\u0645\u0629 \u0623\u0648 \u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0645\u0634 \u0645\u062A\u0627\u062D\u0629" });
  const dur0 = /* @__PURE__ */ __name(() => qt.duration * 6e4, "dur0");
  const end = start + dur0();
  const cp = await couponFor(b.coupon, qt.price);
  if (cp.error) return res.status(400).json({ error: cp.error });
  const finalPrice = cp.total;
  const emps = await db.query("SELECT * FROM employees WHERE active ORDER BY id");
  const open24b = st.open_24h !== false;
  const allBranches = await branchesList();
  const wantBranch = String(b.branch || "").trim();
  const branchObj = wantBranch ? allBranches.find((x) => x.id === wantBranch && x.active !== false) : null;
  if (wantBranch && !branchObj) return res.status(400).json({ error: "\u0627\u0644\u0641\u0631\u0639 \u062F\u0647 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F" });
  if (branchObj && Array.isArray(branchObj.services) && branchObj.services.length && !branchObj.services.includes(Number(qt.service_id || b.service_id))) return res.status(400).json({ error: "\u0627\u0644\u062E\u062F\u0645\u0629 \u062F\u064A \u0645\u0634 \u0645\u062A\u0627\u062D\u0629 \u0641\u064A \u0627\u0644\u0641\u0631\u0639 \u062F\u0647" });
  const eligible = emps.filter((e) => empWorks(e, lib_default.localDate(start), start, end, open24b)).map((e) => e.id);
  if (!eligible.length) return res.status(409).json({ error: "\u0627\u0644\u0645\u064A\u0639\u0627\u062F \u062F\u0647 \u0628\u0631\u0629 \u0645\u0648\u0627\u0639\u064A\u062F \u0634\u063A\u0644 \u0627\u0644\u0641\u0646\u064A\u064A\u0646" });
  const hold = new Date(Date.now() + st.hold_minutes * 6e4);
  let row = null, lastErr = null;
  for (let attempt = 0; attempt < 3 && !row; attempt++) {
    const c = lib_default.code();
    try {
      const r = await db.query(
        `INSERT INTO bookings(code,customer_name,phone,lat,lon,address,district,grp,building,floor,apt,landmark,service_id,service_name,vehicle_id,vehicle_name,car_model,car_plate,addons,price,start_at,end_at,employee_id,status,hold_expires,notes)
        SELECT $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,e.id,'held',$23,$24
        FROM employees e
        WHERE e.id = ANY($25::int[])
          AND NOT EXISTS (
            SELECT 1 FROM bookings b WHERE b.employee_id = e.id
              AND b.status IN ('held','confirmed','on_the_way','in_progress')
              AND (b.status <> 'held' OR b.hold_expires > now())
              AND b.start_at < ($22::timestamptz + ($26 || ' minutes')::interval)
              AND b.end_at > ($21::timestamptz - ($26 || ' minutes')::interval)
          )
        ORDER BY (SELECT count(*) FROM bookings x WHERE x.employee_id = e.id AND x.status IN ('held','confirmed','on_the_way','in_progress') AND x.start_at >= date_trunc('day', $21::timestamptz) AND x.start_at < date_trunc('day', $21::timestamptz) + interval '1 day')
        LIMIT 1
        RETURNING *`,
        [c, name, phone, lat, lon, fullAddr, String(b.district || "").slice(0, 40), String(b.grp || "").slice(0, 20), String(b.building || "").slice(0, 20), String(b.floor || "").slice(0, 20), String(b.apt || "").slice(0, 20), String(b.landmark || "").slice(0, 120), qt.svc.id, qt.svc.name, qt.veh.id, qt.veh.name, (color ? model + " · " + color : model), plate.slice(0, 20), JSON.stringify(qt.addons.map((a2) => ({ id: a2.id, name: a2.name, price: a2.price }))), finalPrice, new Date(start), new Date(end), hold, String(b.notes || "").slice(0, 300), eligible, String(st.buffer_min)]
      );
      row = r[0] || null;
    } catch (e) {
      lastErr = e;
      if (!/23P01|no_overlap|conflicting key/i.test(String(e))) break;
    }
  }
  if (!row) {
    if (lastErr && !/23P01|no_overlap|conflicting key/i.test(String(lastErr))) return res.status(500).json({ error: "\u062D\u0635\u0644 \u062E\u0637\u0623 \u0641\u064A \u0627\u0644\u0633\u064A\u0631\u0641\u0631\u060C \u062C\u0631\u0628 \u062A\u0627\u0646\u064A" });
    return res.status(409).json({ error: "\u0627\u0644\u0645\u064A\u0639\u0627\u062F \u062F\u0647 \u0627\u062A\u062D\u062C\u0632 \u0644\u0633\u0647\u060C \u0627\u062E\u062A\u0627\u0631 \u0645\u064A\u0639\u0627\u062F \u062A\u0627\u0646\u064A" });
  }
  if (branchObj) await setSetting("branch:" + row.id, { b: branchObj.id });
  if (color) await db.query("UPDATE bookings SET car_color=$2 WHERE id=$1", [row.id, color]).catch(() => {
  });
  if (row.coupon) await db.query("UPDATE coupons SET used=used+1 WHERE upper(code)=upper($1)", [row.coupon]).catch(() => {
  });
  res.json({ code: row.code, price: row.price, discount: row.discount || 0, coupon: row.coupon || "", hold_expires: row.hold_expires, start: row.start_at });
}));
async function publicBooking(code2, phone) {
  const b = (await db.query("SELECT b.*, e.name emp_name FROM bookings b LEFT JOIN employees e ON e.id=b.employee_id WHERE b.code=$1", [String(code2 || "").toUpperCase()]))[0];
  if (!b) return null;
  const ph = lib_default.normPhone(phone);
  if (!ph || ph !== b.phone) return null;
  if (b.status === "held" && new Date(b.hold_expires) < /* @__PURE__ */ new Date()) {
    await db.query("UPDATE bookings SET status='expired', updated_at=now() WHERE id=$1", [b.id]);
    b.status = "expired";
  }
  return b;
}
__name(publicBooking, "publicBooking");
function shapePublic(b) {
  return {
    code: b.code,
    status: b.status,
    name: b.customer_name,
    phone: b.phone,
    service: b.service_name,
    service_id: b.service_id,
    vehicle: b.vehicle_name,
    vehicle_id: b.vehicle_id,
    car_model: b.car_model,
    car_plate: b.car_plate,
    addons: b.addons,
    address: b.address,
    lat: b.lat,
    lon: b.lon,
    price: b.price,
    start: b.start_at,
    hold_expires: b.hold_expires,
    payment_method: b.payment_method,
    payment_status: b.payment_status,
    has_proof: !!b.pay_proof,
    rating: b.rating || 0,
    review: b.review || "",
    discount: b.discount || 0,
    coupon: b.coupon || "",
    employee: b.status === "held" ? null : b.emp_name,
    created_at: b.created_at
  };
}
__name(shapePublic, "shapePublic");
app.get("/api/bookings/:code", wrap(async (req, res) => {
  if (limit("look" + req.ip, 20, 1e4) || limit("lookm" + req.ip, 60, 6e4)) return res.status(429).json({ error: "\u0627\u0633\u062A\u0646\u0649 \u0634\u0648\u064A\u0629" });
  const b = await publicBooking(req.params.code, req.query.phone);
  if (!b) return res.status(404).json({ error: "\u0645\u0641\u064A\u0634 \u062D\u062C\u0632 \u0628\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u062F\u064A" });
  res.json(shapePublic(b));
}));
app.post("/api/bookings/:code/pay", wrap(async (req, res) => {
  const { phone, method } = req.body;
  const b = await publicBooking(req.params.code, phone);
  if (!b) return res.status(404).json({ error: "\u0627\u0644\u062D\u062C\u0632 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F" });
  if (b.status === "expired") return res.status(410).json({ error: "\u0627\u0644\u0648\u0642\u062A \u062E\u0644\u0635 \u0648\u0627\u0644\u0645\u064A\u0639\u0627\u062F \u0627\u062A\u0641\u0643. \u0627\u062D\u062C\u0632 \u0645\u0646 \u0627\u0644\u0623\u0648\u0644." });
  if (b.status !== "held") return res.json(shapePublic(b));
  const st = await getSettings();
  let pstat = "unpaid";
  let proof = null, ref2 = "";
  if (method === "instapay") {
    ref2 = String(req.body.reference || "").trim();
    if (!st.instapay_address) return res.status(400).json({ error: "\u0625\u0646\u0633\u062A\u0627 \u0628\u0627\u064A \u0644\u0633\u0647 \u0645\u0634 \u0645\u0641\u0639\u0651\u0644. \u0627\u062E\u062A\u0627\u0631 \u0643\u0627\u0634 \u0623\u0648 \u0643\u0644\u0645\u0646\u0627." });
    if (ref2.length < 4 || ref2.length > 40) return res.status(400).json({ error: "\u0627\u0643\u062A\u0628 \u0631\u0642\u0645 \u0627\u0644\u0639\u0645\u0644\u064A\u0629 \u0627\u0644\u0644\u064A \u0638\u0647\u0631 \u0628\u0639\u062F \u0627\u0644\u062A\u062D\u0648\u064A\u0644" });
    const raw = String(req.body.proof || "");
    if (!raw) return res.status(400).json({ error: "\u0627\u0631\u0641\u0639 \u0635\u0648\u0631\u0629 \u0627\u0644\u062A\u062D\u0648\u064A\u0644 \u0639\u0634\u0627\u0646 \u0646\u0631\u0627\u062C\u0639\u0647\u0627" });
    if (!/^data:image\/(png|jpe?g|webp);base64,[A-Za-z0-9+/=]+$/.test(raw)) return res.status(400).json({ error: "\u0627\u0644\u0645\u0644\u0641 \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 \u0635\u0648\u0631\u0629 (PNG \u0623\u0648 JPG)" });
    if (raw.length > 16e5) return res.status(400).json({ error: "\u0627\u0644\u0635\u0648\u0631\u0629 \u0643\u0628\u064A\u0631\u0629\u060C \u0627\u062E\u062A\u0627\u0631 \u0635\u0648\u0631\u0629 \u0623\u0635\u063A\u0631" });
    proof = raw;
    pstat = "awaiting_check";
  } else if (method !== "cod") return res.status(400).json({ error: "\u0627\u0644\u062F\u0641\u0639 \u0628\u0627\u0644\u0643\u0627\u0631\u062A \u0644\u0633\u0647 \u0645\u0634 \u0645\u0641\u0639\u0651\u0644\u060C \u0627\u062E\u062A\u0627\u0631 \u0643\u0627\u0634 \u0623\u0648 \u0625\u0646\u0633\u062A\u0627 \u0628\u0627\u064A" });
  const PROOF_RE = /^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/;
  if (proof) {
    if (typeof proof !== "string" || proof.length > 15e5 || !PROOF_RE.test(proof)) return res.status(400).json({ error: "\u0627\u0644\u0645\u0644\u0641 \u0644\u0627\u0632\u0645 \u064A\u0643\u0648\u0646 \u0635\u0648\u0631\u0629 PNG \u0623\u0648 JPG \u0648\u0623\u0642\u0644 \u0645\u0646 \u0661 \u0645\u064A\u062C\u0627" });
  }
  await db.query("UPDATE bookings SET status='confirmed', payment_method=$2, payment_status=$3, hold_expires=NULL, pay_proof=coalesce($4,pay_proof), pay_ref=$5, updated_at=now() WHERE id=$1 AND status='held'", [b.id, method, pstat, proof, ref2]);
  const nb = (await db.query("SELECT b.*, e.name emp_name FROM bookings b LEFT JOIN employees e ON e.id=b.employee_id WHERE b.id=$1", [b.id]))[0];
  await notify(nb, "new", "\u062D\u062C\u0632 \u062C\u062F\u064A\u062F");
  if (proof) await sendPush("\u062A\u062D\u0648\u064A\u0644 \u0625\u0646\u0633\u062A\u0627 \u0628\u0627\u064A \u062C\u062F\u064A\u062F", `${nb.customer_name} \u2014 ${nb.price} \u062C\u0646\u064A\u0647 \u2014 \u0643\u0648\u062F ${nb.code}`, "/admin");
  res.json(shapePublic(nb));
}));
app.post("/api/bookings/:code/cancel", wrap(async (req, res) => {
  const b = await publicBooking(req.params.code, req.body.phone);
  if (!b) return res.status(404).json({ error: "\u0627\u0644\u062D\u062C\u0632 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F" });
  const st = await getSettings();
  if (!["held", "confirmed"].includes(b.status)) return res.status(409).json({ error: "\u0627\u0644\u062D\u062C\u0632 \u062F\u0647 \u0645\u064A\u0646\u0641\u0639\u0634 \u064A\u062A\u0644\u063A\u064A \u062F\u0644\u0648\u0642\u062A\u064A" });
  if (b.status === "confirmed" && new Date(b.start_at).getTime() - Date.now() < st.cancel_before_min * 6e4) return res.status(409).json({ error: "\u0641\u0627\u062A \u0648\u0642\u062A \u0627\u0644\u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u0645\u062C\u0627\u0646\u064A\u060C \u0643\u0644\u0645 \u0627\u0644\u062F\u0639\u0645" });
  await db.query("UPDATE bookings SET status='cancelled', updated_at=now() WHERE id=$1", [b.id]);
  if (b.status === "confirmed") await notify({ ...b, status: "cancelled" }, "cancel", "\u062A\u0645 \u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062D\u062C\u0632 \u0645\u0646 \u0627\u0644\u0639\u0645\u064A\u0644");
  res.json({ ok: true });
}));
app.post("/api/bookings/:code/reschedule", wrap(async (req, res) => {
  if (limit("resch" + req.ip, 20, 36e5)) return res.status(429).json({ error: "\u0627\u0633\u062A\u0646\u0649 \u0634\u0648\u064A\u0629 \u0648\u062C\u0631\u0628 \u062A\u0627\u0646\u064A" });
  const b = await publicBooking(req.params.code, req.body.phone);
  if (!b) return res.status(404).json({ error: "\u0645\u0641\u064A\u0634 \u062D\u062C\u0632 \u0628\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u062F\u064A" });
  if (!["held", "confirmed"].includes(b.status)) return res.status(409).json({ error: "\u0627\u0644\u062D\u062C\u0632 \u062F\u0647 \u0645\u064A\u0646\u0641\u0639\u0634 \u064A\u062A\u0623\u062C\u0644 \u062F\u0644\u0648\u0642\u062A\u064A" });
  const st = await getSettings();
  const date = String(req.body.date || ""), time = String(req.body.time || "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) return res.status(400).json({ error: "\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u064A\u0648\u0645 \u0648\u0627\u0644\u0645\u064A\u0639\u0627\u062F" });
  const [h, m2] = time.split(":").map(Number);
  const start = lib_default.localToUtc(date, h * 60 + m2);
  const dur = new Date(b.end_at).getTime() - new Date(b.start_at).getTime();
  if (start < Date.now() + st.lead_min * 6e4) return res.status(409).json({ error: "\u0627\u0644\u0645\u064A\u0639\u0627\u062F \u062F\u0647 \u0642\u0631\u064A\u0628 \u0623\u0648\u064A\u060C \u0627\u062E\u062A\u0627\u0631 \u0645\u064A\u0639\u0627\u062F \u0628\u0639\u062F \u0643\u062F\u0647" });
  if (new Date(b.start_at).getTime() - Date.now() < st.cancel_before_min * 6e4) return res.status(409).json({ error: "\u0641\u0627\u062A \u0648\u0642\u062A \u0627\u0644\u062A\u0623\u062C\u064A\u0644\u060C \u0643\u0644\u0645 \u0627\u0644\u062F\u0639\u0645" });
  if ((b.reschedule_count || 0) >= 3) return res.status(409).json({ error: "\u0623\u062C\u0644\u062A \u0627\u0644\u062D\u062C\u0632 \u0663 \u0645\u0631\u0627\u062A\u060C \u0643\u0644\u0645 \u0627\u0644\u062F\u0639\u0645 \u0644\u0648 \u0645\u062D\u062A\u0627\u062C \u062A\u063A\u064A\u0631 \u062A\u0627\u0646\u064A" });
  const free = await freeEmployees(db, st, start, start + dur, b.id);
  if (!free.length) return res.status(409).json({ error: "\u0627\u0644\u0645\u064A\u0639\u0627\u062F \u062F\u0647 \u0627\u062A\u062D\u062C\u0632 \u0644\u0633\u0647\u060C \u0627\u062E\u062A\u0627\u0631 \u0645\u064A\u0639\u0627\u062F \u062A\u0627\u0646\u064A" });
  const empId = free.some((e) => e.id === b.employee_id) ? b.employee_id : free[0].id;
  await db.query(
    "UPDATE bookings SET start_at=$2, end_at=$3, employee_id=$4, reschedule_count=coalesce(reschedule_count,0)+1, status=$5, hold_expires=NULL, updated_at=now() WHERE id=$1",
    [b.id, new Date(start), new Date(start + dur), empId, b.status === "held" ? "confirmed" : b.status]
  );
  const nb = (await db.query(`${BSEL} WHERE b.id=$1`, [b.id]))[0];
  await notify(nb, "reschedule", "\u0627\u0644\u0639\u0645\u064A\u0644 \u0623\u062C\u0644 \u0627\u0644\u062D\u062C\u0632");
  res.json(shapePublic(nb));
}));
app.post("/api/bookings/:code/review", wrap(async (req, res) => {
  if (limit("rev" + req.ip, 10, 36e5)) return res.status(429).json({ error: "\u0627\u0633\u062A\u0646\u0649 \u0634\u0648\u064A\u0629" });
  const b = await publicBooking(req.params.code, req.body.phone);
  if (!b) return res.status(404).json({ error: "\u0645\u0641\u064A\u0634 \u062D\u062C\u0632 \u0628\u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u062F\u064A" });
  if (b.status !== "done") return res.status(409).json({ error: "\u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0628\u064A\u062A\u0641\u062A\u062D \u0628\u0639\u062F \u0645\u0627 \u0627\u0644\u062E\u062F\u0645\u0629 \u062A\u062E\u0644\u0635" });
  if (b.rating) return res.status(409).json({ error: "\u0627\u0646\u062A \u0642\u064A\u0645\u062A \u0627\u0644\u062D\u062C\u0632 \u062F\u0647 \u0642\u0628\u0644 \u0643\u062F\u0647\u060C \u0634\u0643\u0631\u0627\u064B!" });
  const r = Math.round(Number(req.body.rating));
  if (!(r >= 1 && r <= 5)) return res.status(400).json({ error: "\u0627\u062E\u062A\u0627\u0631 \u0645\u0646 \u0646\u062C\u0645\u0629 \u0644\u0640 \u0665 \u0646\u062C\u0648\u0645" });
  await db.query("UPDATE bookings SET rating=$2, review=$3, updated_at=now() WHERE id=$1", [b.id, r, String(req.body.comment || "").slice(0, 400)]);
  res.json({ ok: true, rating: r });
}));
app.get("/api/reviews", wrap(async (req, res) => {
  const rows = await db.query("SELECT customer_name, service_name, rating, review, start_at FROM bookings WHERE rating>=4 AND status='done' AND NOT coalesce(review_hidden,false) ORDER BY start_at DESC LIMIT 6");
  res.json({ count: rows.length, items: rows.map((r) => ({ name: String(r.customer_name || "").split(" ")[0], service: r.service_name, rating: r.rating, review: r.review || "", at: r.start_at })) });
}));
app.post("/api/auth/login", wrap(async (req, res) => {
  const { username, password } = req.body;
  if (limit("login" + req.ip, 10, 6e5) || limit("loginu" + String(username).toLowerCase(), 10, 6e5)) return res.status(429).json({ error: "\u0645\u062D\u0627\u0648\u0644\u0627\u062A \u0643\u062A\u064A\u0631\u060C \u0627\u0633\u062A\u0646\u0649 10 \u062F\u0642\u0627\u064A\u0642" });
  const idf = String(username || "").trim().toLowerCase();
  const u = (await db.query("SELECT * FROM users WHERE active AND (lower(btrim(email))=$1 OR lower(username)=$1 OR ($1 IN ('owner','hamoudaabdo689@gmail.com') AND role='owner')) ORDER BY (lower(btrim(email))=$1) DESC, (lower(username)=$1) DESC LIMIT 1", [idf]))[0];
  if (!u || !await lib_default.checkPw(String(password || ""), u.pass_hash)) return res.status(401).json({ error: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0623\u0648 \u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u063A\u0644\u0637" });
  db.query("UPDATE users SET last_login_at=now(), last_seen_at=now() WHERE id=$1", [u.id]).catch(() => {
  });
  const admDays = (req.body && req.body.remember === false) ? 1 : 30;
  res.setHeader("Set-Cookie", `sid=${encodeURIComponent(sign({ uid: u.id, exp: Date.now() + admDays * 864e5 }))}; HttpOnly; Path=/; Max-Age=${admDays * 86400}; SameSite=Strict; Secure`);
  res.json({ ok: true });
}));
app.post("/api/auth/logout", (req, res) => {
  res.setHeader("Set-Cookie", "sid=; HttpOnly; Path=/; Max-Age=0");
  res.json({ ok: true });
});
app.get("/api/admin/me", auth, (req, res) => res.json({ user: req.user, perms: ALL_PERMS, perm_groups: PERM_GROUPS, presets: PERM_PRESETS }));
app.post("/api/admin/password", auth, wrap(async (req, res) => {
  const { old, next } = req.body;
  const u = (await db.query("SELECT * FROM users WHERE id=$1", [req.user.id]))[0];
  if (!await lib_default.checkPw(String(old || ""), u.pass_hash)) return res.status(400).json({ error: "\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0627\u0644\u0642\u062F\u064A\u0645 \u063A\u0644\u0637" });
  if (String(next || "").length < 8) return res.status(400).json({ error: "\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F \u0627\u0644\u062C\u062F\u064A\u062F \u0644\u0627\u0632\u0645 8 \u062D\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644" });
  await db.query("UPDATE users SET pass_hash=$1, pass_enc=NULL WHERE id=$2", [await lib_default.hashPw(next), u.id]);
  res.json({ ok: true });
}));
var BSEL = `SELECT b.*, e.name emp_name, e.phone emp_phone, (b.pay_proof IS NOT NULL) has_proof FROM bookings b LEFT JOIN employees e ON e.id=b.employee_id`;
app.get("/api/admin/bookings-count", auth, wrap(async (req, res) => {
  if (req.user.role !== "owner") return res.status(403).json({ error: "\u0627\u0644\u0639\u062F\u0627\u062F \u0644\u0635\u0627\u062D\u0628 \u0627\u0644\u0634\u0631\u0643\u0629 \u0628\u0633" });
  const r = (await db.query("SELECT count(*)::int n FROM bookings"))[0];
  res.json({ n: r ? r.n : 0 });
}));
app.delete("/api/admin/bookings/:id", auth, wrap(async (req, res) => {
  if (req.user.role !== "owner" || req.user.acting_as) return res.status(403).json({ error: "\u062D\u0630\u0641 \u0627\u0644\u062D\u062C\u0648\u0632\u0627\u062A \u0644\u0635\u0627\u062D\u0628 \u0627\u0644\u0634\u0631\u0643\u0629 \u0628\u0633" });
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: "\u0631\u0642\u0645 \u063A\u0644\u0637" });
  const b = (await db.query("SELECT id,code FROM bookings WHERE id=$1", [id]))[0];
  if (!b) return res.status(404).json({ error: "\u0627\u0644\u062D\u062C\u0632 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F" });
  const snap = await safetySnapshot("before_delete");
  if (!snap || !snap.id) return res.status(503).json({ error: "\u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0627\u062D\u062A\u064A\u0627\u0637\u064A\u0629 \u0641\u0634\u0644\u062A\u060C \u0641\u0645\u0634 \u0647\u062D\u0630\u0641" });
  await db.query("DELETE FROM bookings WHERE id=$1", [id]);
  await audit(req.user, "booking.delete", `${b.code} \xB7 \u0646\u0633\u062E\u0629 #${snap.id} \xB7 ${JSON.stringify(snap.github).slice(0, 140)}`);
  res.json({ ok: true, code: b.code, snapshot: snap });
}));
app.post("/api/admin/bookings/delete-all", auth, wrap(async (req, res) => {
  if (req.user.role !== "owner" || req.user.acting_as) return res.status(403).json({ error: "\u062D\u0630\u0641 \u0627\u0644\u062D\u062C\u0648\u0632\u0627\u062A \u0644\u0635\u0627\u062D\u0628 \u0627\u0644\u0634\u0631\u0643\u0629 \u0628\u0633" });
  if (String(req.body?.confirm || "").trim() !== "\u0627\u062D\u0630\u0641 \u0627\u0644\u0643\u0644") return res.status(400).json({ error: '\u0627\u0643\u062A\u0628 "\u0627\u062D\u0630\u0641 \u0627\u0644\u0643\u0644" \u0628\u0627\u0644\u0645\u0635\u0631\u064A \u0639\u0634\u0627\u0646 \u062A\u062A\u0623\u0643\u062F' });
  const c = (await db.query("SELECT count(*)::int n FROM bookings"))[0];
  const n = c ? c.n : 0;
  if (!n) return res.json({ ok: true, deleted: 0, snapshot: null });
  const snap = await safetySnapshot("before_delete_all");
  if (!snap || !snap.id) return res.status(503).json({ error: "\u0627\u0644\u0646\u0633\u062E\u0629 \u0627\u0644\u0627\u062D\u062A\u064A\u0627\u0637\u064A\u0629 \u0641\u0634\u0644\u062A\u060C \u0641\u0645\u0634 \u0647\u062D\u0630\u0641" });
  await db.query("DELETE FROM bookings");
  await audit(req.user, "bookings.delete_all", `${n} \u062D\u062C\u0632 \xB7 \u0646\u0633\u062E\u0629 #${snap.id} \xB7 ${JSON.stringify(snap.github).slice(0, 140)}`);
  res.json({ ok: true, deleted: n, snapshot: snap });
}));
app.get("/api/admin/bookings", auth, can("bookings.view", "own_jobs"), wrap(async (req, res) => {
  const { from, to: to2, status, q } = req.query;
  const w2 = [`(b.status<>'held' OR b.hold_expires>now() OR $1)`], p2 = [req.query.holds === "1"];
  if (!req.user.perms.includes("bookings.view")) {
    p2.push(req.user.employee_id || 0);
    w2.push(`b.employee_id=$${p2.length}`);
    w2.push(`b.status<>'held'`);
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(from || "")) {
    p2.push(new Date(lib_default.localToUtc(from, 0)));
    w2.push(`b.start_at>=$${p2.length}`);
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(to2 || "")) {
    p2.push(new Date(lib_default.localToUtc(lib_default.addDays(to2, 1), 0)));
    w2.push(`b.start_at<$${p2.length}`);
  }
  if (status) {
    p2.push(status);
    w2.push(`b.status=$${p2.length}`);
  }
  if (q) {
    p2.push("%" + q + "%");
    w2.push(`(b.customer_name ILIKE $${p2.length} OR b.phone ILIKE $${p2.length} OR b.code ILIKE $${p2.length} OR b.car_plate ILIKE $${p2.length} OR b.car_model ILIKE $${p2.length})`);
  }
  let rows = await db.query(`${BSEL} WHERE ${w2.join(" AND ")} ORDER BY b.start_at LIMIT 500`, p2);
  const bmap = await branchMap();
  if (req.query.branch) rows = rows.filter((r) => (bmap[String(r.id)] || "") === req.query.branch);
  const photos = new Map();
  if (canSeeBookingAvatar(req.user)) {
    const phones = [...new Set(rows.map(r => r.phone).filter(Boolean))];
    const profiles = phones.length ? await db.query("SELECT name, created_at, perms->>'phone' phone, COALESCE(NULLIF(perms->>'avatar',''),NULLIF(perms->>'gavatar','')) IS NOT NULL has_avatar FROM users WHERE role='customer' AND (perms->>'phone') = ANY($1::text[])", [phones]) : [];
    for (const profile of profiles) {
      if (!photos.has(profile.phone)) photos.set(profile.phone, []);
      photos.get(profile.phone).push(profile);
    }
  }
  res.setHeader("cache-control", "private, no-store");
  const showPhone = req.user.perms.includes("customers.phone");
  const showPrice = req.user.perms.includes("prices.view");
  res.json(rows.map((r) => ({
    ...r,
    branch: bmap[String(r.id)] || "",
    phone: showPhone ? r.phone : "",
    phone_masked: !showPhone,
    avatar_url: bookingAvatarMatch(r, photos.get(r.phone) || []) && photos.get(r.phone)[0].has_avatar ? `/api/admin/bookings/${r.id}/customer-avatar` : "",
    price: showPrice ? r.price : null,
    payment_status: showPrice ? r.payment_status : "",
    payment_method: showPrice ? r.payment_method : ""
  })));
}));
app.get("/api/admin/bookings/:id/customer-avatar", auth, can("bookings.view"), wrap(async (req, res) => {
  if (!canSeeBookingAvatar(req.user)) return res.status(403).send("");
  if (!/^\d{1,10}$/.test(req.params.id)) return res.status(404).send("");
  const [booking] = await db.query("SELECT customer_name,phone,created_at FROM bookings WHERE id=$1", [Number(req.params.id)]);
  if (!booking?.phone) return sendCustomerAvatar(res);
  const profiles = await db.query("SELECT name,created_at,perms FROM users WHERE role='customer' AND perms->>'phone'=$1 LIMIT 2", [booking.phone]);
  return sendCustomerAvatar(res, bookingAvatarMatch(booking, profiles) ? profiles[0] : null);
}));
var FLOW = { confirmed: ["on_the_way", "in_progress", "done", "cancelled"], on_the_way: ["in_progress", "done", "cancelled"], in_progress: ["done", "cancelled"], held: ["confirmed", "cancelled"] };
app.patch("/api/admin/bookings/:id", auth, can("bookings.manage", "own_jobs"), wrap(async (req, res) => {
  const id = Number(req.params.id);
  const b = (await db.query(`${BSEL} WHERE b.id=$1`, [id]))[0];
  if (!b) return res.status(404).json({ error: "\u0627\u0644\u062D\u062C\u0632 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F" });
  const manage = req.user.perms.includes("bookings.manage");
  const P = req.user.perms;
  const canCancel = P.includes("bookings.cancel");
  const canResched = P.includes("bookings.reschedule");
  const canAssign = P.includes("bookings.assign");
  if (!manage && !P.includes("own_jobs")) return res.status(403).json({ error: "\u0645\u0641\u064A\u0634 \u0635\u0644\u0627\u062D\u064A\u0629" });
  if (!manage && b.employee_id !== req.user.employee_id) return res.status(403).json({ error: "\u0627\u0644\u062D\u062C\u0632 \u062F\u0647 \u0645\u0634 \u0628\u062A\u0627\u0639\u0643" });
  if (req.body.employee_id !== void 0 && !canAssign) return res.status(403).json({ error: "\u0645\u0641\u064A\u0634 \u0635\u0644\u0627\u062D\u064A\u0629 \u062A\u0639\u064A\u064A\u0646 \u0641\u0646\u064A" });
  if (req.body.date && req.body.time && !canResched) return res.status(403).json({ error: "\u0645\u0641\u064A\u0634 \u0635\u0644\u0627\u062D\u064A\u0629 \u062A\u0623\u062C\u064A\u0644 \u0627\u0644\u062D\u062C\u0632" });
  if (req.body.status === "cancelled" && !canCancel) return res.status(403).json({ error: "\u0645\u0641\u064A\u0634 \u0635\u0644\u0627\u062D\u064A\u0629 \u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062D\u062C\u0632" });
  if (req.body.payment_status !== void 0 && !P.includes("prices.view")) return res.status(403).json({ error: "\u0645\u0641\u064A\u0634 \u0635\u0644\u0627\u062D\u064A\u0629 \u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u062F\u0641\u0639" });
  const st = await getSettings();
  const { status, employee_id, payment_status, date, time } = req.body;
  const set = [], p2 = [];
  let notifyTitle = null;
  if (status && status !== b.status) {
    if (!manage && !["on_the_way", "in_progress", "done"].includes(status)) return res.status(403).json({ error: "\u0645\u0641\u064A\u0634 \u0635\u0644\u0627\u062D\u064A\u0629" });
    if (!(FLOW[b.status] || []).includes(status)) return res.status(409).json({ error: "\u0645\u064A\u0646\u0641\u0639\u0634 \u062A\u063A\u064A\u0631 \u0627\u0644\u062D\u0627\u0644\u0629 \u062F\u064A" });
    p2.push(status);
    set.push(`status=$${p2.length}`);
    if (status === "confirmed") set.push("hold_expires=NULL");
    if (status === "done") set.push("completed_at=now()");
    if (status === "done" && b.payment_method === "cod" && b.payment_status === "unpaid") {
      set.push("payment_status='paid'");
      set.push("paid_at=now()");
    }
    if (status === "cancelled") notifyTitle = "\u062A\u0645 \u0625\u0644\u063A\u0627\u0621 \u0627\u0644\u062D\u062C\u0632";
  }
  if (manage && payment_status && ["paid", "unpaid", "refunded", "awaiting_check"].includes(payment_status)) {
    p2.push(payment_status);
    set.push(`payment_status=$${p2.length}`);
    if (payment_status === "paid" && b.payment_status !== "paid") set.push("paid_at=now()");
    if (payment_status !== "paid") set.push("paid_at=NULL");
  }
  let newStart = new Date(b.start_at).getTime(), newEnd = new Date(b.end_at).getTime(), newEmp = b.employee_id;
  if (manage && date && time) {
    const [h, m2] = time.split(":").map(Number);
    const dur = newEnd - newStart;
    newStart = lib_default.localToUtc(date, h * 60 + m2);
    newEnd = newStart + dur;
    p2.push(new Date(newStart));
    set.push(`start_at=$${p2.length}`);
    p2.push(new Date(newEnd));
    set.push(`end_at=$${p2.length}`);
    notifyTitle = "\u062A\u0645 \u062A\u063A\u064A\u064A\u0631 \u0645\u064A\u0639\u0627\u062F \u0627\u0644\u062D\u062C\u0632";
  }
  if (manage && employee_id !== void 0 && Number(employee_id) !== b.employee_id) {
    newEmp = Number(employee_id);
    p2.push(newEmp);
    set.push(`employee_id=$${p2.length}`);
    notifyTitle = notifyTitle || "\u062A\u0639\u064A\u064A\u0646 \u0641\u0646\u064A \u0639\u0644\u0649 \u0627\u0644\u062D\u062C\u0632";
  }
  if ((employee_id !== void 0 || date && time) && manage && newEmp) {
    const emp = (await db.query("SELECT * FROM employees WHERE id=$1 AND active", [newEmp]))[0];
    if (!emp) return res.status(400).json({ error: "\u0627\u0644\u0641\u0646\u064A \u0645\u0634 \u0645\u0648\u062C\u0648\u062F \u0623\u0648 \u0645\u0648\u0642\u0648\u0641" });
    if (await employeeBusy(db, newEmp, newStart, newEnd, st.buffer_min, id)) return res.status(409).json({ error: "\u0627\u0644\u0641\u0646\u064A \u062F\u0647 \u0639\u0646\u062F\u0647 \u0634\u063A\u0644 \u0641\u064A \u0627\u0644\u0648\u0642\u062A \u062F\u0647" });
    if (!req.body.force && !empWorks(emp, lib_default.localDate(newStart), newStart, newEnd, st.open_24h !== false)) return res.status(409).json({ error: "\u0627\u0644\u0648\u0642\u062A \u062F\u0647 \u0628\u0631\u0629 \u0645\u0648\u0627\u0639\u064A\u062F \u0634\u063A\u0644 \u0627\u0644\u0641\u0646\u064A. \u0627\u0628\u0639\u062A force \u0644\u0648 \u0639\u0627\u064A\u0632 \u062A\u0643\u0645\u0644.", can_force: true });
  }
  if (!set.length) return res.json(b);
  set.push("updated_at=now()");
  p2.push(id);
  await db.query(`UPDATE bookings SET ${set.join(",")} WHERE id=$${p2.length}`, p2);
  const nb = (await db.query(`${BSEL} WHERE b.id=$1`, [id]))[0];
  if (notifyTitle && nb.status !== "held") await notify(nb, "update", notifyTitle);
  await audit(req.user, "booking.update", `#${b.code} ${JSON.stringify(req.body)}`);
  res.json(nb);
}));
app.get("/api/admin/bookings/:id/proof", auth, can("bookings.view", "bookings.manage"), wrap(async (req, res) => {
  const b = (await db.query("SELECT pay_proof FROM bookings WHERE id=$1", [Number(req.params.id)]))[0];
  if (!b || !b.pay_proof) return res.status(404).json({ error: "\u0645\u0641\u064A\u0634 \u0635\u0648\u0631\u0629 \u062A\u062D\u0648\u064A\u0644 \u0639\u0644\u0649 \u0627\u0644\u062D\u062C\u0632 \u062F\u0647" });
  const m2 = /^data:(image\/[a-z+]+);base64,(.+)$/.exec(b.pay_proof);
  if (!m2) return res.status(400).json({ error: "\u0627\u0644\u0645\u0644\u0641 \u0645\u0634 \u0635\u0648\u0631\u0629 \u0635\u0627\u0644\u062D\u0629" });
  res.headers["content-type"] = m2[1];
  res.headers["cache-control"] = "private, max-age=60";
  res.body = Uint8Array.from(atob(m2[2]), (c) => c.charCodeAt(0));
  res.kind = "bin";
  return res;
}));
app.get("/api/admin/pending", auth, can("bookings.view", "bookings.manage"), wrap(async (req, res) => {
  const rows = await db.query(`${BSEL} WHERE b.payment_status='awaiting_check' AND b.status NOT IN ('cancelled','expired') ORDER BY b.updated_at DESC LIMIT 50`);
  res.json({ count: rows.length, items: rows.map((b) => ({ id: b.id, code: b.code, name: b.customer_name, phone: b.phone, price: b.price, at: b.updated_at, has_proof: !!b.pay_proof })) });
}));
app.get("/api/push/key", wrap(async (req, res) => {
  const st = await vapid();
  res.json({ key: st.vapid_pub });
}));
app.post("/api/push/subscribe", auth, wrap(async (req, res) => {
  const sub = req.body && req.body.subscription;
  if (!sub || !sub.endpoint || !sub.keys || !sub.keys.p256dh || !sub.keys.auth) return res.status(400).json({ error: "\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0646\u0627\u0642\u0635\u0629" });
  await db.query(
    "INSERT INTO push_subs(endpoint,p256dh,auth,user_name) VALUES($1,$2,$3,$4) ON CONFLICT(endpoint) DO UPDATE SET p256dh=EXCLUDED.p256dh, auth=EXCLUDED.auth",
    [String(sub.endpoint).slice(0, 600), String(sub.keys.p256dh).slice(0, 200), String(sub.keys.auth).slice(0, 100), req.user.username]
  );
  res.json({ ok: true, count: (await db.query("SELECT count(*)::int c FROM push_subs"))[0].c });
}));
app.post("/api/push/test", auth, wrap(async (req, res) => {
  const n = await sendPush("\u0644\u0645\u0639\u0629 \u0645\u062F\u064A\u0646\u062A\u064A", "\u0627\u0644\u0625\u0634\u0639\u0627\u0631\u0627\u062A \u0634\u063A\u0627\u0644\u0629", "/admin");
  res.json({ ok: true, sent: n, subs: (await db.query("SELECT count(*)::int c FROM push_subs"))[0].c });
}));
app.get("/api/admin/coupons", auth, can("coupons.manage", "services.manage", "bookings.view"), wrap(async (req, res) => res.json(await db.query("SELECT * FROM coupons ORDER BY created_at DESC"))));
app.post("/api/admin/coupons", auth, can("coupons.manage", "services.manage"), wrap(async (req, res) => {
  const b = req.body;
  const code2 = String(b.code || "").trim().toUpperCase();
  if (!/^[A-Z0-9_-]{3,20}$/.test(code2)) return res.status(400).json({ error: "\u0627\u0644\u0643\u0648\u062F \u0663-\u0662\u0660 \u062D\u0631\u0641 \u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0623\u0648 \u0623\u0631\u0642\u0627\u0645" });
  const kind = b.kind === "amount" ? "amount" : "percent";
  const value = Math.round(Number(b.value));
  if (!Number.isFinite(value) || value <= 0) return res.status(400).json({ error: "\u0627\u0643\u062A\u0628 \u0642\u064A\u0645\u0629 \u0627\u0644\u062E\u0635\u0645" });
  if (kind === "percent" && value > 100) return res.status(400).json({ error: "\u0627\u0644\u0646\u0633\u0628\u0629 \u0623\u0643\u0628\u0631 \u0645\u0646 \u0661\u0660\u0660\u066A" });
  try {
    const r = await db.query(
      "INSERT INTO coupons(code,kind,value,min_price,max_uses,expires) VALUES($1,$2,$3,$4,$5,$6) RETURNING *",
      [code2, kind, value, Math.max(0, Number(b.min_price) || 0), Math.max(0, Number(b.max_uses) || 0), /^\d{4}-\d{2}-\d{2}$/.test(b.expires || "") ? b.expires : null]
    );
    await audit(req.user, "coupon.create", code2);
    res.json(r[0]);
  } catch (e) {
    return res.status(409).json({ error: "\u0627\u0644\u0643\u0648\u062F \u062F\u0647 \u0645\u0648\u062C\u0648\u062F \u0628\u0627\u0644\u0641\u0639\u0644" });
  }
}));
app.patch("/api/admin/coupons/:code", auth, can("coupons.manage", "services.manage"), wrap(async (req, res) => {
  await db.query("UPDATE coupons SET active=$2 WHERE upper(code)=upper($1)", [req.params.code, !!req.body.active]);
  await audit(req.user, "coupon.update", req.params.code);
  res.json({ ok: true });
}));
app.get("/api/admin/stats", auth, can("reports.view"), wrap(async (req, res) => {
  const today = lib_default.localDate(Date.now());
  const r = /* @__PURE__ */ __name(async (a2, b) => (await db.query(`SELECT count(*)::int n, coalesce(sum(price) FILTER (WHERE status<>'cancelled'),0)::int revenue, count(*) FILTER (WHERE status='done')::int done, coalesce(sum(price) FILTER (WHERE status='done'),0)::int done_revenue FROM bookings WHERE status NOT IN ('held','expired') AND start_at>=$1 AND start_at<$2`, [new Date(lib_default.localToUtc(a2, 0)), new Date(lib_default.localToUtc(b, 0))]))[0], "r");
  const byService = await db.query(`SELECT service_name name, count(*)::int n, sum(price)::int revenue FROM bookings WHERE status IN ('confirmed','on_the_way','in_progress','done') AND start_at>=$1 GROUP BY 1 ORDER BY 2 DESC`, [new Date(lib_default.localToUtc(lib_default.addDays(today, -29), 0))]);
  const byEmp = await db.query(`SELECT coalesce(e.name,'\u2014') name, count(*)::int n, sum(b.price)::int revenue FROM bookings b LEFT JOIN employees e ON e.id=b.employee_id WHERE b.status='done' AND b.start_at>=$1 GROUP BY 1 ORDER BY 2 DESC`, [new Date(lib_default.localToUtc(lib_default.addDays(today, -29), 0))]);
  const ev = /* @__PURE__ */ __name(async (a2, b) => (await db.query(
    `SELECT
      coalesce(sum(price) FILTER (WHERE paid_at>=$1 AND paid_at<$2),0)::int collected,
      count(*) FILTER (WHERE paid_at>=$1 AND paid_at<$2)::int collected_n,
      count(*) FILTER (WHERE completed_at>=$1 AND completed_at<$2)::int done_n,
      coalesce(sum(price) FILTER (WHERE completed_at>=$1 AND completed_at<$2),0)::int done_revenue
    FROM bookings WHERE status NOT IN ('held','expired','cancelled') AND ((paid_at>=$1 AND paid_at<$2) OR (completed_at>=$1 AND completed_at<$2))`,
    [new Date(lib_default.localToUtc(a2, 0)), new Date(lib_default.localToUtc(b, 0))]
  ))[0], "ev");
  const pack = /* @__PURE__ */ __name(async (a2, b) => ({ ...await r(a2, b), ...await ev(a2, b) }), "pack");
  const ctRow = (await db.query("SELECT count(*)::int n FROM bookings WHERE status NOT IN ('held','expired','cancelled') AND created_at>=$1 AND created_at<$2", [new Date(lib_default.localToUtc(today, 0)), new Date(lib_default.localToUtc(lib_default.addDays(today, 1), 0))]))[0];
  res.json({ createdToday: ctRow ? ctRow.n : 0, today: await pack(today, lib_default.addDays(today, 1)), week: await pack(lib_default.addDays(today, -6), lib_default.addDays(today, 1)), month: await pack(lib_default.addDays(today, -29), lib_default.addDays(today, 1)), byService, byEmp });
}));
app.get("/api/admin/employees", auth, can("bookings.view", "employees.manage"), wrap(async (req, res) => res.json(await db.query("SELECT * FROM employees ORDER BY id"))));
function cleanHours(h) {
  const o = {};
  for (let d = 0; d < 7; d++) {
    const x2 = h && h[d];
    if (x2 && Number.isInteger(x2[0]) && Number.isInteger(x2[1]) && x2[0] >= 0 && x2[1] <= 1440 && x2[0] < x2[1]) o[d] = [x2[0], x2[1]];
    else o[d] = null;
  }
  return o;
}
__name(cleanHours, "cleanHours");
app.post("/api/admin/employees", auth, can("employees.manage"), wrap(async (req, res) => {
  const b = req.body;
  const phone = b.phone ? lib_default.normPhone(b.phone) : "";
  if (!String(b.name || "").trim()) return res.status(400).json({ error: "\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u0645\u0648\u0638\u0641" });
  if (b.phone && !phone) return res.status(400).json({ error: "\u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644 \u0645\u0634 \u0635\u062D" });
  const r = await db.query("INSERT INTO employees(name,phone,hours,days_off) VALUES($1,$2,$3,$4) RETURNING *", [b.name.trim(), phone, JSON.stringify(cleanHours(b.hours || DEFAULT_HOURS)), JSON.stringify([])]);
  await audit(req.user, "employee.create", b.name);
  res.json(r[0]);
}));
app.patch("/api/admin/employees/:id", auth, can("employees.manage"), wrap(async (req, res) => {
  const b = req.body, id = Number(req.params.id);
  const set = [], p2 = [];
  if (b.name !== void 0) {
    p2.push(String(b.name).trim());
    set.push(`name=$${p2.length}`);
  }
  if (b.phone !== void 0) {
    const ph = b.phone ? lib_default.normPhone(b.phone) : "";
    if (b.phone && !ph) return res.status(400).json({ error: "\u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644 \u0645\u0634 \u0635\u062D" });
    p2.push(ph);
    set.push(`phone=$${p2.length}`);
  }
  if (b.active !== void 0) {
    p2.push(!!b.active);
    set.push(`active=$${p2.length}`);
  }
  if (b.hours) {
    p2.push(JSON.stringify(cleanHours(b.hours)));
    set.push(`hours=$${p2.length}`);
  }
  if (Array.isArray(b.days_off)) {
    p2.push(JSON.stringify(b.days_off.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d))));
    set.push(`days_off=$${p2.length}`);
  }
  if (!set.length) return res.json({ ok: true });
  p2.push(id);
  await db.query(`UPDATE employees SET ${set.join(",")} WHERE id=$${p2.length}`, p2);
  await audit(req.user, "employee.update", id + " " + Object.keys(b).join(","));
  res.json((await db.query("SELECT * FROM employees WHERE id=$1", [id]))[0]);
}));
app.delete("/api/admin/employees/:id", auth, can("employees.manage"), wrap(async (req, res) => {
  const id = Number(req.params.id);
  const n = (await db.query(`SELECT count(*)::int c FROM bookings WHERE employee_id=$1 AND status IN ('confirmed','on_the_way','in_progress') AND start_at>now()`, [id]))[0].c;
  if (n) return res.status(409).json({ error: `\u0639\u0646\u062F\u0647 ${n} \u062D\u062C\u0648\u0632\u0627\u062A \u062C\u0627\u064A\u0629. \u0627\u0646\u0642\u0644\u0647\u0627 \u0644\u0641\u0646\u064A \u062A\u0627\u0646\u064A \u0623\u0648 \u0648\u0642\u0641\u0647 \u0628\u062F\u0644 \u0645\u0627 \u062A\u0645\u0633\u062D\u0647.` });
  await db.query("DELETE FROM employees WHERE id=$1", [id]);
  await audit(req.user, "employee.delete", id);
  res.json({ ok: true });
}));
var CAT = { services: ["services", ["name", "description", "duration_min", "base_price", "active", "sort"]], vehicles: ["vehicle_types", ["name", "multiplier", "active", "sort"]], addons: ["addons", ["name", "price", "duration_min", "active", "sort"]] };
for (const [route, [table, cols]] of Object.entries(CAT)) {
  app.get(`/api/admin/${route}`, auth, can("services.manage", "bookings.view"), wrap(async (req, res) => res.json(await db.query(`SELECT * FROM ${table} ORDER BY sort,id`))));
  app.post(`/api/admin/${route}`, auth, can("services.manage"), wrap(async (req, res) => {
    const b = req.body;
    if (!String(b.name || "").trim()) return res.status(400).json({ error: "\u0627\u0644\u0627\u0633\u0645 \u0645\u0637\u0644\u0648\u0628" });
    const use = cols.filter((c) => b[c] !== void 0);
    const r = await db.query(`INSERT INTO ${table}(${use.join(",")}) VALUES(${use.map((_2, i) => "$" + (i + 1)).join(",")}) RETURNING *`, use.map((c) => b[c]));
    await audit(req.user, route + ".create", b.name);
    await purgeConfigCache(req);
    res.json(r[0]);
  }));
  app.patch(`/api/admin/${route}/:id`, auth, can("services.manage"), wrap(async (req, res) => {
    const b = req.body, use = cols.filter((c) => b[c] !== void 0);
    if (!use.length) return res.json({ ok: true });
    const touchesPrice = table === "services" && b.base_price !== void 0 || table === "addons" && b.price !== void 0 || table === "vehicle_types" && b.multiplier !== void 0;
    if (touchesPrice && !req.user.perms.includes("prices.edit")) return res.status(403).json({ error: "\u0645\u0641\u064A\u0634 \u0635\u0644\u0627\u062D\u064A\u0629 \u062A\u0639\u062F\u064A\u0644 \u0627\u0644\u0623\u0633\u0639\u0627\u0631" });
    const p2 = use.map((c) => b[c]);
    p2.push(Number(req.params.id));
    await db.query(`UPDATE ${table} SET ${use.map((c, i) => `${c}=$${i + 1}`).join(",")} WHERE id=$${p2.length}`, p2);
    await audit(req.user, route + ".update", req.params.id + " " + use.join(","));
    await purgeConfigCache(req);
    res.json({ ok: true });
  }));
}
function sanitizePerms(input, actor) {
  if (input === void 0 || input === null) return { value: null };
  if (!Array.isArray(input)) return { error: "\u0627\u0644\u0635\u0644\u0627\u062D\u064A\u0627\u062A \u0644\u0627\u0632\u0645 \u062A\u0643\u0648\u0646 \u0642\u0627\u0626\u0645\u0629" };
  const clean = [...new Set(input.filter((p2) => typeof p2 === "string" && ALL_PERMS[p2]))];
  if (clean.includes("users.manage") && actor.role !== "owner") return { error: "\u0628\u0633 \u0635\u0627\u062D\u0628 \u0627\u0644\u0634\u0631\u0643\u0629 \u064A\u062F\u0651\u064A \u0635\u0644\u0627\u062D\u064A\u0629 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646" };
  return { value: JSON.stringify(clean) };
}
__name(sanitizePerms, "sanitizePerms");
app.get("/api/admin/users", auth, can("users.manage"), wrap(async (req, res) => res.json({
  users: await db.query(`SELECT u.id,u.username,u.name,u.role,u.active,u.employee_id,u.created_at,u.perms,u.email,u.last_login_at,u.last_seen_at,
    (u.last_seen_at IS NOT NULL AND u.last_seen_at > now() - interval '3 minutes') AS online,
    r.permissions AS role_perms,r.label AS role_label FROM users u JOIN roles r ON r.name=u.role ORDER BY u.id`),
  roles: await db.query("SELECT r.name,r.label,r.permissions,r.builtin,(SELECT count(*)::int FROM users u WHERE u.role=r.name) AS users FROM roles r ORDER BY r.builtin DESC, r.label")
})));
app.post("/api/admin/users", auth, can("users.manage"), wrap(async (req, res) => {
  const b = req.body;
  const email = String(b.email || "").trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[a-zA-Z]{2,}$/.test(email)) return res.status(400).json({ error: "\u0627\u0643\u062A\u0628 \u0625\u064A\u0645\u064A\u0644 \u0635\u062D (\u0645\u062B\u0627\u0644: name@example.com)" });
  if ((await db.query("SELECT 1 FROM users WHERE lower(btrim(email))=$1", [email])).length) return res.status(409).json({ error: "\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u062F\u0647 \u0645\u0633\u062A\u062E\u062F\u0645 \u0628\u0627\u0644\u0641\u0639\u0644" });
  let base = email.split("@")[0].replace(/[^a-zA-Z0-9_.-]/g, "").slice(0, 40) || "user";
  let uname = base, un = 1;
  while ((await db.query("SELECT 1 FROM users WHERE lower(username)=lower($1)", [uname])).length) {
    un++;
    uname = base + un;
  }
  const generated = !b.password;
  const pw = generated ? genPassword() : String(b.password);
  if (pw.length < 8) return res.status(400).json({ error: "\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F 8 \u062D\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644" });
  if (!(await db.query("SELECT 1 FROM roles WHERE name=$1", [b.role])).length) return res.status(400).json({ error: "\u0627\u0644\u062F\u0648\u0631 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F" });
  if (b.role === "owner" && req.user.role !== "owner") return res.status(403).json({ error: "\u0628\u0633 \u0635\u0627\u062D\u0628 \u0627\u0644\u0634\u0631\u0643\u0629 \u064A\u0636\u064A\u0641 \u0635\u0627\u062D\u0628 \u0634\u0631\u0643\u0629" });
  const permsIn = sanitizePerms(b.perms, req.user);
  if (permsIn.error) return res.status(403).json({ error: permsIn.error });
  try {
    const r = await db.query("INSERT INTO users(username,name,role,pass_hash,employee_id,perms,email) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING id", [uname, String(b.name || email).trim(), b.role, await lib_default.hashPw(pw), b.employee_id || null, permsIn.value, email]);
    await audit(req.user, "user.create", email + " " + b.role);
    res.json({ id: r[0].id, email, password: generated ? pw : void 0 });
  } catch (e) {
    if (/unique/i.test(String(e))) return res.status(409).json({ error: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0645\u0648\u062C\u0648\u062F" });
    throw e;
  }
}));
app.patch("/api/admin/users/:id", auth, can("users.manage"), wrap(async (req, res) => {
  const id = Number(req.params.id), b = req.body;
  const t = (await db.query("SELECT * FROM users WHERE id=$1", [id]))[0];
  if (!t) return res.status(404).json({ error: "\u0645\u0634 \u0645\u0648\u062C\u0648\u062F" });
  if (t.role === "owner" && req.user.role !== "owner") return res.status(403).json({ error: "\u0645\u0641\u064A\u0634 \u0635\u0644\u0627\u062D\u064A\u0629" });
  if (id === req.user.id && (b.active === false || b.role && b.role !== t.role)) return res.status(400).json({ error: "\u0645\u064A\u0646\u0641\u0639\u0634 \u062A\u063A\u064A\u0631 \u062D\u0633\u0627\u0628\u0643 \u0627\u0646\u062A" });
  if (id === req.user.id && (b.generate_password || b.password) && b.confirm_self !== true) return res.status(400).json({ error: "\u062A\u063A\u064A\u064A\u0631 \u0628\u0627\u0633\u0648\u0631\u062F\u0643 \u0627\u0646\u062A \u0644\u0627\u0632\u0645 \u064A\u064A\u062C\u064A \u0645\u0646 \u0641\u0648\u0631\u0645 \u0627\u0644\u062A\u0639\u062F\u064A\u0644 \u0628\u062A\u0623\u0643\u064A\u062F" });
  if (b.role === "owner" && req.user.role !== "owner") return res.status(403).json({ error: "\u0628\u0633 \u0635\u0627\u062D\u0628 \u0627\u0644\u0634\u0631\u0643\u0629 \u064A\u0639\u0645\u0644 \u062D\u0633\u0627\u0628 \u0635\u0627\u062D\u0628 \u0634\u0631\u0643\u0629" });
  if (b.role && !(await db.query("SELECT 1 FROM roles WHERE name=$1", [b.role])).length) return res.status(400).json({ error: "\u0627\u0644\u062F\u0648\u0631 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F" });
  const set = [], p2 = [];
  if (b.username !== void 0) {
    const un = String(b.username).trim();
    if (!/^[a-zA-Z0-9_.@-]{3,60}$/.test(un)) return res.status(400).json({ error: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 3-60 \u062D\u0631\u0641 \u0625\u0646\u062C\u0644\u064A\u0632\u064A \u0623\u0648 \u0623\u0631\u0642\u0627\u0645 (\u0623\u0648 \u0625\u064A\u0645\u064A\u0644)" });
    if (un !== t.username) {
      const clash = await db.query("SELECT 1 FROM users WHERE lower(username)=lower($1) AND id<>$2", [un, id]);
      if (clash.length) return res.status(409).json({ error: "\u0627\u0633\u0645 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u062F\u0647 \u0645\u0648\u062C\u0648\u062F \u0628\u0627\u0644\u0641\u0639\u0644" });
      p2.push(un);
      set.push(`username=$${p2.length}`);
    }
  }
  if (b.email !== void 0) {
    const em = String(b.email || "").trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[a-zA-Z]{2,}$/.test(em)) return res.status(400).json({ error: "\u0627\u0643\u062A\u0628 \u0625\u064A\u0645\u064A\u0644 \u0635\u062D (\u0645\u062B\u0627\u0644: name@example.com)" });
    if (em !== String(t.email || "").toLowerCase() && (await db.query("SELECT 1 FROM users WHERE lower(btrim(email))=$1 AND id<>$2", [em, id])).length) return res.status(409).json({ error: "\u0627\u0644\u0625\u064A\u0645\u064A\u0644 \u062F\u0647 \u0645\u0633\u062A\u062E\u062F\u0645 \u0628\u0627\u0644\u0641\u0639\u0644" });
    p2.push(em);
    set.push(`email=$${p2.length}`);
  }
  for (const k of ["name", "role", "active", "employee_id"]) if (b[k] !== void 0) {
    p2.push(b[k] === "" ? null : b[k]);
    set.push(`${k}=$${p2.length}`);
  }
  let issuedPassword;
  if (b.generate_password) {
    issuedPassword = genPassword();
    p2.push(await lib_default.hashPw(issuedPassword));
    set.push(`pass_hash=$${p2.length}`, "pass_enc=NULL");
  }
  if (b.perms !== void 0) {
    const pi2 = sanitizePerms(b.perms, req.user);
    if (pi2.error) return res.status(403).json({ error: pi2.error });
    if (id === req.user.id) return res.status(400).json({ error: "\u0645\u064A\u0646\u0641\u0639\u0634 \u062A\u063A\u064A\u0631 \u0635\u0644\u0627\u062D\u064A\u0627\u062A\u0643 \u0627\u0646\u062A" });
    p2.push(pi2.value);
    set.push(`perms=$${p2.length}`);
  }
  if (b.password) {
    if (b.password.length < 8) return res.status(400).json({ error: "\u0627\u0644\u0628\u0627\u0633\u0648\u0631\u062F 8 \u062D\u0631\u0648\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644" });
    p2.push(await lib_default.hashPw(b.password));
    set.push(`pass_hash=$${p2.length}`, "pass_enc=NULL");
  }
  if (!set.length) return res.json({ ok: true });
  p2.push(id);
  await db.query(`UPDATE users SET ${set.join(",")} WHERE id=$${p2.length}`, p2);
  const renamed = b.username && b.username !== t.username ? t.username + "\u2192" + b.username : t.username;
  await audit(req.user, "user.update", renamed + " " + Object.keys(b).filter((k) => k !== "password" && k !== "confirm_self").join(","));
  res.json({ ok: true, password: issuedPassword });
}));
app.delete("/api/admin/users/:id", auth, wrap(async (req, res) => {
  if (req.user.role !== "owner" || req.user.acting_as) return res.status(403).json({ error: "\u062D\u0630\u0641 \u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0644\u0635\u0627\u062D\u0628 \u0627\u0644\u0634\u0631\u0643\u0629 \u0628\u0633" });
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: "\u0631\u0642\u0645 \u063A\u0644\u0637" });
  if (id === req.user.id) return res.status(400).json({ error: "\u0645\u064A\u0646\u0641\u0639\u0634 \u062A\u062D\u0630\u0641 \u062D\u0633\u0627\u0628\u0643 \u0627\u0646\u062A" });
  const t = (await db.query("SELECT * FROM users WHERE id=$1", [id]))[0];
  if (!t) return res.status(404).json({ error: "\u0645\u0634 \u0645\u0648\u062C\u0648\u062F" });
  if (t.role === "owner") {
    if (req.user.role !== "owner") return res.status(403).json({ error: "\u0645\u0641\u064A\u0634 \u0635\u0644\u0627\u062D\u064A\u0629" });
    const others = (await db.query("SELECT count(*)::int n FROM users WHERE role='owner' AND active AND id<>$1", [id]))[0];
    if (!others || !others.n) return res.status(409).json({ error: "\u0644\u0627\u0632\u0645 \u064A\u0641\u0636\u0644 \u0635\u0627\u062D\u0628 \u0634\u0631\u0643\u0629 \u0648\u0627\u062D\u062F \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644" });
  }
  await db.query("DELETE FROM users WHERE id=$1", [id]);
  await audit(req.user, "user.delete", t.username);
  res.json({ ok: true });
}));
function genPassword() {
  const abc = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const rnd = crypto2.getRandomValues(new Uint8Array(14));
  return Array.from(rnd, (b) => abc[b % abc.length]).join("");
}
__name(genPassword, "genPassword");
app.post("/api/admin/users/:id/view-as", auth, wrap(async (req, res) => {
  if (req.user.role !== "owner" || req.user.acting_as) return res.status(403).json({ error: "\u0627\u0644\u0645\u0639\u0627\u064A\u0646\u0629 \u0644\u0635\u0627\u062D\u0628 \u0627\u0644\u0634\u0631\u0643\u0629 \u0628\u0633" });
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: "\u0631\u0642\u0645 \u063A\u0644\u0637" });
  const t = (await db.query("SELECT id,username,name,role FROM users WHERE id=$1 AND active", [id]))[0];
  if (!t) return res.status(404).json({ error: "\u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F \u0623\u0648 \u0645\u0648\u0642\u0648\u0641" });
  if (t.role === "owner") return res.status(400).json({ error: "\u0627\u0646\u062A \u0635\u0627\u062D\u0628 \u0634\u0631\u0643\u0629 \u0628\u0627\u0644\u0641\u0639\u0644" });
  const tok = sign({ t: t.id, exp: Date.now() + 2 * 36e5 });
  res.setHeader("Set-Cookie", `sua=${encodeURIComponent(tok)}; HttpOnly; Path=/; Max-Age=7200; SameSite=Strict; Secure`);
  await audit(req.user, "user.view_as", t.username);
  res.json({ ok: true, user: { id: t.id, username: t.username, name: t.name, role: t.role } });
}));
app.post("/api/auth/exit-view", (req, res) => {
  res.setHeader("Set-Cookie", "sua=; HttpOnly; Path=/; Max-Age=0; SameSite=Strict; Secure");
  res.json({ ok: true });
});
function rolePerms(input, actor) {
  const clean = [...new Set((Array.isArray(input) ? input : []).filter((p2) => typeof p2 === "string" && ALL_PERMS[p2]))];
  if (clean.includes("users.manage") && actor.role !== "owner") return { error: "\u0628\u0633 \u0635\u0627\u062D\u0628 \u0627\u0644\u0634\u0631\u0643\u0629 \u064A\u062F\u0651\u064A \u0635\u0644\u0627\u062D\u064A\u0629 \u0627\u0644\u0645\u0633\u062A\u062E\u062F\u0645\u064A\u0646" };
  return { value: clean };
}
__name(rolePerms, "rolePerms");
app.get("/api/admin/roles", auth, can("users.manage"), wrap(async (req, res) => res.json(await db.query("SELECT r.name,r.label,r.permissions,r.builtin,(SELECT count(*)::int FROM users u WHERE u.role=r.name) AS users FROM roles r ORDER BY r.builtin DESC, r.label"))));
app.post("/api/admin/roles", auth, can("users.manage"), wrap(async (req, res) => {
  const { name, label, permissions } = req.body;
  if (!/^[a-z][a-z0-9_]{2,20}$/.test(name || "")) return res.status(400).json({ error: "\u0627\u0644\u0627\u0633\u0645 \u0628\u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A \u062D\u0631\u0648\u0641 \u0635\u063A\u064A\u0631\u0629 \u0663-\u0662\u0661 \u062D\u0631\u0641 (a-z 0-9 _)" });
  if (!String(label || "").trim()) return res.status(400).json({ error: "\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u062F\u0648\u0631 \u0628\u0627\u0644\u0639\u0631\u0628\u064A" });
  const rp = rolePerms(permissions, req.user);
  if (rp.error) return res.status(403).json({ error: rp.error });
  try {
    await db.query("INSERT INTO roles(name,label,permissions,builtin) VALUES($1,$2,$3,false)", [name, String(label).trim(), JSON.stringify(rp.value)]);
  } catch (e) {
    if (/unique|duplicate/i.test(String(e))) return res.status(409).json({ error: "\u0627\u0644\u0627\u0633\u0645 \u062F\u0647 \u0645\u0648\u062C\u0648\u062F \u0628\u0627\u0644\u0641\u0639\u0644" });
    throw e;
  }
  await audit(req.user, "role.create", name + " " + rp.value.join(","));
  res.json({ ok: true });
}));
app.patch("/api/admin/roles/:name", auth, can("users.manage"), wrap(async (req, res) => {
  const r = (await db.query("SELECT * FROM roles WHERE name=$1", [req.params.name]))[0];
  if (!r) return res.status(404).json({ error: "\u0627\u0644\u062F\u0648\u0631 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F" });
  if (r.name === "owner") return res.status(400).json({ error: "\u0635\u0644\u0627\u062D\u064A\u0627\u062A \u0635\u0627\u062D\u0628 \u0627\u0644\u0634\u0631\u0643\u0629 \u062B\u0627\u0628\u062A\u0629" });
  const rp = rolePerms(req.body.permissions, req.user);
  if (rp.error) return res.status(403).json({ error: rp.error });
  const label = String(req.body.label || r.label).trim() || r.label;
  await db.query("UPDATE roles SET label=$1, permissions=$2 WHERE name=$3", [label, JSON.stringify(rp.value), r.name]);
  await audit(req.user, "role.update", r.name + " " + rp.value.join(","));
  res.json({ ok: true, label, permissions: rp.value });
}));
app.delete("/api/admin/roles/:name", auth, can("users.manage"), wrap(async (req, res) => {
  const r = (await db.query("SELECT * FROM roles WHERE name=$1", [req.params.name]))[0];
  if (!r) return res.status(404).json({ error: "\u0627\u0644\u062F\u0648\u0631 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F" });
  if (r.builtin) return res.status(400).json({ error: "\u0627\u0644\u0623\u062F\u0648\u0627\u0631 \u0627\u0644\u0623\u0633\u0627\u0633\u064A\u0629 \u0645\u064A\u0646\u0641\u0639\u0634 \u062A\u062A\u062D\u0630\u0641" });
  if (r.name === "owner") return res.status(400).json({ error: "\u0645\u064A\u0646\u0641\u0639\u0634 \u062A\u062D\u0630\u0641 \u062F\u0648\u0631 \u0635\u0627\u062D\u0628 \u0627\u0644\u0634\u0631\u0643\u0629" });
  const n = (await db.query("SELECT count(*)::int c FROM users WHERE role=$1", [r.name]))[0].c;
  if (n) return res.status(409).json({ error: `\u0641\u064A\u0647 ${n} \u0645\u0633\u062A\u062E\u062F\u0645 \u0639\u0644\u0649 \u0627\u0644\u062F\u0648\u0631 \u062F\u0647. \u0627\u0646\u0642\u0644\u0647\u0645 \u0644\u062F\u0648\u0631 \u062A\u0627\u0646\u064A \u0627\u0644\u0623\u0648\u0644.` });
  await db.query("DELETE FROM roles WHERE name=$1", [r.name]);
  await audit(req.user, "role.delete", r.name);
  res.json({ ok: true });
}));
app.get("/api/admin/reviews", auth, can("reviews.manage", "reports.view"), wrap(async (req, res) => res.json(await db.query("SELECT id,code,customer_name,service_name,rating,review,start_at,coalesce(review_hidden,false) AS hidden FROM bookings WHERE rating IS NOT NULL ORDER BY start_at DESC LIMIT 200"))));
app.patch("/api/admin/reviews/:id", auth, can("reviews.manage"), wrap(async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: "\u0631\u0642\u0645 \u063A\u0644\u0637" });
  await db.query("UPDATE bookings SET review_hidden=$1 WHERE id=$2", [!!req.body.hidden, id]);
  await audit(req.user, "review.hide", id + " " + !!req.body.hidden);
  res.json({ ok: true });
}));
app.get("/api/admin/notifications", auth, can("notifications.manage"), wrap(async (req, res) => res.json(await db.query("SELECT n.*, b.code FROM notifications n JOIN bookings b ON b.id=n.booking_id ORDER BY n.id DESC LIMIT 100"))));
app.post("/api/admin/notifications/:id/sent", auth, can("notifications.manage"), wrap(async (req, res) => {
  await db.query("UPDATE notifications SET status='sent', sent_at=now(), provider_response='manual' WHERE id=$1 AND status<>'sent'", [Number(req.params.id)]);
  res.json({ ok: true });
}));

async function payGet(code) {
  const r = (await db.query("SELECT value FROM settings WHERE key=$1", ["pay:" + code]))[0];
  if (!r) return null;
  const v = r.value;
  if (v && typeof v === "object") return v;
  try { return JSON.parse(v); } catch (e) { return null; }
}
__name(payGet, "payGet");
app.post("/api/pay/start", wrap(async (req, res) => {
  if (limit("pay" + req.ip, 12, 6e5)) return res.status(429).json({ error: "\u0627\u0633\u062a\u0646\u0649 \u0634\u0648\u064a\u0629 \u0648\u062c\u0631\u0628 \u062a\u0627\u0646\u064a" });
  const st = await getSettings();
  if (!st.paymob_enabled || !st.paymob_secret_key || !st.paymob_public_key || !st.paymob_integration_card) return res.status(400).json({ error: "\u0627\u0644\u062f\u0641\u0639 \u0623\u0648\u0646\u0644\u0627\u064a\u0646 \u0645\u0634 \u0645\u062a\u0627\u062d \u062f\u0644\u0648\u0642\u062a\u064a" });
  const code = String((req.body || {}).code || "").trim().toUpperCase();
  if (!code) return res.status(400).json({ error: "\u0643\u0648\u062f \u0627\u0644\u062d\u062c\u0632 \u0646\u0627\u0642\u0635" });
  const b = (await db.query("SELECT id,code,price,customer_name,phone,service_name,payment_status,status FROM bookings WHERE code=$1", [code]))[0];
  if (!b) return res.status(404).json({ error: "\u0627\u0644\u062d\u062c\u0632 \u0645\u0634 \u0645\u0648\u062c\u0648\u062f" });
  if (b.status === "canceled" || b.status === "expired") return res.status(400).json({ error: "\u0627\u0644\u062d\u062c\u0632 \u062f\u0647 \u0645\u0634 \u0642\u0627\u0628\u0644 \u0644\u0644\u062f\u0641\u0639" });
  if (b.payment_status === "paid") return res.status(400).json({ error: "\u0627\u0644\u062d\u062c\u0632 \u0645\u062f\u0641\u0648\u0639 \u0628\u0627\u0644\u0641\u0639\u0644" });
  const cents = Math.round(Number(b.price) * 100);
  if (!(cents > 0)) return res.status(400).json({ error: "\u0642\u064a\u0645\u0629 \u0627\u0644\u062d\u062c\u0632 \u063a\u0644\u0637" });
  const host0 = String((req.headers && (req.headers.host || req.headers["host"])) || "lamaa-carwash.pages.dev");
  const origin = "https://" + host0;
  const nm = String(b.customer_name || "").trim().split(/\s+/).filter(Boolean);
  const first = nm[0] || "\u0639\u0645\u064a\u0644";
  const last = nm.slice(1).join(" ") || "\u0644\u0645\u0639\u0629";
  const ph = lib_default.normPhone(b.phone || "") || "";
  const phoneIntl = ph ? "+20" + ph.replace(/^0/, "") : "+201000000000";
  const mail = st.paymob_customer_email || "customer@lamaa-carwash.pages.dev";
  const methods = [Number(st.paymob_integration_card)];
  if (st.paymob_integration_wallet) methods.push(Number(st.paymob_integration_wallet));
  const payload = {
    amount: cents,
    currency: "EGP",
    payment_methods: methods,
    items: [{ name: b.service_name || "\u062e\u062f\u0645\u0629", amount: cents, quantity: 1 }],
    merchant_order_id: b.code + "-" + Date.now().toString(36),
    special_reference: b.code + "-" + Date.now().toString(36),
    billing_data: { first_name: first, last_name: last, email: mail, phone_number: phoneIntl, apartment: "NA", floor: "NA", street: "NA", building: "NA", shipping_method: "NA", postal_code: "NA", city: "Benha", state: "Qalyubia", country: "EGY" },
    customer: { first_name: first, last_name: last, email: mail },
    notification_url: origin + "/api/pay/paymob/webhook",
    redirection_url: origin + "/api/pay/paymob/return"
  };
  let pr, pj = {};
  try {
    pr = await fetch("https://accept.paymob.com/v1/intention/", { method: "POST", headers: { Authorization: "Token " + st.paymob_secret_key, "content-type": "application/json" }, body: JSON.stringify(payload) });
    pj = await pr.json().catch(() => ({}));
  } catch (e) { pj = { error: String(e).slice(0, 120) }; }
  if (!pr || !pr.ok || !pj.client_secret) {
    await audit({ username: "paymob" }, "pay.intention_fail", b.code + " " + JSON.stringify(pj).slice(0, 220));
    return res.status(502).json({ error: "\u0645\u0642\u062f\u0631\u0646\u0627\u0634 \u0646\u0641\u062a\u062d \u0635\u0641\u062d\u0629 \u0627\u0644\u062f\u0641\u0639\u060c \u062c\u0631\u0628 \u062a\u0627\u0646\u064a \u0623\u0648 \u0627\u062f\u0641\u0639 \u0643\u0627\u0634" });
  }
  await setSetting("pay:" + b.code, { status: "pending", intention_id: pj.id || null, amount_cents: cents, at: (/* @__PURE__ */ new Date()).toISOString(), mode: st.paymob_mode || "test" });
  if (pj.id) await setSetting("payintent:" + pj.id, b.code);
  res.json({ ok: true, url: "https://accept.paymob.com/unifiedcheckout/?publicKey=" + encodeURIComponent(st.paymob_public_key) + "&clientSecret=" + encodeURIComponent(pj.client_secret) });
}));
app.post("/api/pay/paymob/webhook", wrap(async (req, res) => {
  const st = await getSettings();
  const obj = (req.body || {}).obj || {};
  const gotHmac = String((req.query && req.query.hmac) || (req.headers && req.headers.hmac) || "");
  const secret = st.paymob_hmac_secret || "";
  const f = (v) => v === true ? "true" : v === false ? "false" : v == null ? "" : String(v);
  const sd = obj.source_data || {}, ord = obj.order || {};
  const str = [f(obj.amount_cents), f(obj.created_at), f(obj.currency), f(obj.error_occured), f(obj.has_parent_transaction), f(obj.id), f(obj.integration_id), f(obj.is_3d_secure), f(obj.is_auth), f(obj.is_capture), f(obj.is_refunded), f(obj.is_standalone_payment), f(obj.is_voided), f(ord.id), f(obj.owner), f(obj.pending), f(sd.pan), f(sd.sub_type), f(sd.type), f(obj.success)].join("");
  const calc = crypto2.createHmac("sha512", secret).update(str).digest("hex");
  let okH = false;
  try { okH = !!secret && calc.length === String(gotHmac).length && crypto2.timingSafeEqual(Buffer.from(calc), Buffer.from(String(gotHmac))); } catch (e) { okH = false; }
  if (!okH) return res.status(401).json({ error: "bad hmac" });
  let code = String(ord.merchant_order_id || ord.special_reference || "").trim().toUpperCase();
  if (code && code.includes("-")) code = code.split("-")[0];
  if (!code && ord.id) {
    const rv = (await db.query("SELECT value FROM settings WHERE key=$1", ["payintent:" + ord.id]))[0];
    if (rv) { try { code = String(JSON.parse(rv.value) || "").toUpperCase(); } catch (e) { } }
  }
  if (!code) return res.json({ ok: true, note: "no code" });
  const prev = await payGet(code);
  if (prev && prev.txn_id && prev.txn_id === obj.id) return res.json({ ok: true, dup: true });
  const paid = !!obj.success && !obj.error_occured;
  await setSetting("pay:" + code, { status: paid ? "paid" : "failed", txn_id: obj.id || null, amount_cents: obj.amount_cents || (prev && prev.amount_cents) || 0, at: (/* @__PURE__ */ new Date()).toISOString(), mode: st.paymob_mode || "test", source: sd.type || "", intention_id: prev && prev.intention_id || null });
  if (paid) await db.query("UPDATE bookings SET payment_status='paid' WHERE code=$1", [code]);
  await audit({ username: "paymob" }, paid ? "pay.paid" : "pay.failed", code + " txn " + (obj.id || ""));
  res.json({ ok: true });
}));
app.get("/api/pay/paymob/return", wrap(async (req, res) => {
  const q = req.query || {};
  let code = String(q.merchant_order_id || q.order || "").trim().toUpperCase();
  if (code && code.includes("-")) code = code.split("-")[0];
  res.setHeader("content-type", "text/html; charset=utf-8");
  res.send('<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>\u0627\u0644\u062f\u0641\u0639</title><body style="font-family:system-ui;padding:24px;text-align:center"><h2>\u0628\u0646\u0631\u0627\u062c\u0639 \u0627\u0644\u062f\u0641\u0639\u2026</h2><p>\u0644\u0648 \u0627\u0644\u062f\u0641\u0639 \u0646\u062c\u062d\u060c \u0627\u0644\u062d\u062c\u0632 \u0647\u064a\u062a\u0623\u0643\u062f \u0644\u0648\u062d\u062f\u0647 \u062e\u0644\u0627\u0644 \u0644\u062d\u0637\u0627\u062a.</p><script>location.replace("/#b/' + code + '");</script></body></html>');
}));
app.get("/api/admin/payments", auth, can("bookings.view", "bookings.manage"), wrap(async (req, res) => {
  const rows = await db.query("SELECT s.key, s.value, b.id AS booking_id, b.code AS bcode, b.payment_status, b.price, b.customer_name, b.start_at FROM settings s LEFT JOIN bookings b ON b.code = substring(s.key from 5) WHERE s.key LIKE 'pay:%' ORDER BY s.key DESC LIMIT 500");
  const payments = rows.map((r) => {
    let v = {};
    if (r.value && typeof r.value === "object") v = r.value;
    else { try { v = JSON.parse(r.value) || {}; } catch (e) { } }
    const cents = Number(v.amount_cents || 0);
    const paid = String(v.status || "") === "paid";
    const bStatus = r.payment_status || "";
    let flag = "";
    if (!r.bcode) flag = "no_booking";
    else if (paid && bStatus !== "paid") flag = "paid_not_recorded";
    else if (!paid && bStatus === "paid") flag = "recorded_not_paid";
    else if (paid && r.price != null && Math.abs(Number(r.price) * 100 - cents) > 100) flag = "amount_mismatch";
    return {
      code: String(r.key).slice(4), status: v.status || "", txn_id: v.txn_id || null, amount_cents: cents,
      at: v.at || "", mode: v.mode || "", source: v.source || "",
      booking_id: r.booking_id || null, booking_code: r.bcode || null, booking_status: bStatus, booking_price: r.price == null ? null : Number(r.price),
      customer_name: r.customer_name || "", start_at: r.start_at || null, flag
    };
  });
  const summary = { total: payments.length, paid: payments.filter((p) => p.status === "paid").length, flagged: payments.filter((p) => p.flag).length, test: payments.filter((p) => p.mode === "test").length };
  res.json({ payments, summary });
}));
app.get("/api/admin/settings", auth, can("settings.manage"), wrap(async (req, res) => {
  const s = await getSettings();
  delete s.session_secret;
  delete s.seeded;
  const paymob_set = !!(s.paymob_secret_key && s.paymob_public_key);
  delete s.paymob_secret_key;
  delete s.paymob_hmac_secret;
  delete s.paymob_public_key;
  s.paymob_keys_set = paymob_set;
  res.json({ settings: s, whatsapp_api: !!process_default.env.WHATSAPP_TOKEN, whatsapp_template: process_default.env.WHATSAPP_TEMPLATE || "", paymob: !!(process_default.env.PAYMOB_API_KEY && process_default.env.PAYMOB_INTEGRATION_ID), area: areaPayload(), db: db.kind });
}));
app.patch("/api/admin/settings", auth, can("settings.manage"), wrap(async (req, res) => {
  const b = req.body, ok = ["brand", "hold_minutes", "slot_step", "buffer_min", "lead_min", "max_days_ahead", "zone", "manager_phone", "public_whatsapp", "terms", "cancel_before_min", "instapay_address", "instapay_name", "instapay_link", "open_24h", "work_from", "work_to", "google_client_id", "google_client_secret", "google_login_enabled", "area_strict", "paymob_enabled", "paymob_mode", "paymob_secret_key", "paymob_public_key", "paymob_hmac_secret", "paymob_integration_card", "paymob_integration_wallet", "paymob_customer_email"];
  for (const k of Object.keys(b)) {
    if (!ok.includes(k)) continue;
    let v2 = b[k];
    if (["manager_phone", "public_whatsapp"].includes(k) && v2) {
      v2 = lib_default.normPhone(v2);
      if (!v2) return res.status(400).json({ error: "\u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u0628\u0627\u064A\u0644 \u0645\u0634 \u0635\u062D" });
    }
    if (["hold_minutes", "slot_step", "buffer_min", "lead_min", "max_days_ahead", "cancel_before_min"].includes(k)) {
      v2 = Number(v2);
      if (!Number.isFinite(v2) || v2 < 0) return res.status(400).json({ error: "\u0642\u064A\u0645\u0629 \u063A\u0644\u0637 \u0641\u064A " + k });
      if (k === "slot_step" && v2 < 15) return res.status(400).json({ error: "\u0623\u0642\u0644 \u0641\u0627\u0635\u0644 15 \u062F\u0642\u064A\u0642\u0629" });
    }
    if (k === "open_24h" || k === "google_login_enabled" || k === "area_strict" || k === "paymob_enabled") v2 = !!v2;
    if (["work_from", "work_to"].includes(k)) {
      v2 = Number(v2);
      if (!Number.isFinite(v2) || v2 < 0 || v2 > 1440) return res.status(400).json({ error: "\u0648\u0642\u062A \u063A\u0644\u0637" });
    }
    if (k === "zone") v2 = { name: String(v2.name || "\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u062E\u062F\u0645\u0629"), lat: Number(v2.lat), lon: Number(v2.lon), radius_km: Number(v2.radius_km) };
    await setSetting(k, v2);
  }
  await audit(req.user, "settings.update", Object.keys(b).join(","));
  await purgeConfigCache(req);
  res.json({ ok: true });
}));
var PAGES = { "/": "index.html", "/admin": "admin.html", "/app.js": "app.js", "/admin.js": "admin.js", "/style.css": "style.css" };
app.get(Object.keys(PAGES), (req, res) => res.sendFile(PAGES[req.path]));
function hav(aLat, aLon, bLat, bLon) {
  const R = 6371e3, r = Math.PI / 180;
  const dLat = (bLat - aLat) * r, dLon = (bLon - aLon) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(aLat * r) * Math.cos(bLat * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
__name(hav, "hav");
app.get("/api/whereis", (req, res) => {
  const lat = Number(req.query.lat), lon = Number(req.query.lon);
  if (!isFinite(lat) || !isFinite(lon)) return res.status(400).json({ error: "\u0625\u062D\u062F\u0627\u062B\u064A\u0627\u062A \u063A\u0644\u0637" });
  const rank = /* @__PURE__ */ __name((list) => list.map((p2) => ({ n: p2.n, d: hav(lat, lon, p2.la, p2.lo) })).sort((a2, b) => a2.d - b.d).slice(0, 2), "rank");
  const ph = rank(WHEREIS.phases), gr = rank(WHEREIS.groups);
  const pick = /* @__PURE__ */ __name((r, hi, mid) => {
    if (!r.length) return { v: null, conf: "none", m: null };
    const best = r[0], second = r[1];
    const near = second && second.d < best.d * 1.3 && second.d < hi * 1.6;
    if (best.d <= hi && !near) return { v: best.n, conf: "high", m: Math.round(best.d) };
    if (best.d <= mid && !near) return { v: best.n, conf: "medium", m: Math.round(best.d) };
    if (near && best.d <= hi) return { v: null, conf: "ambiguous", m: Math.round(best.d) };
    return { v: null, conf: best.d <= mid ? "far" : "none", m: Math.round(best.d) };
  }, "pick");
  const P = pick(ph, 350, 800), G = pick(gr, 260, 600);
  let zone = null, zone_m = null;
  for (const z2 of ZONES) {
    const d = hav(lat, lon, z2.la, z2.lo);
    if (d <= z2.r && (zone_m === null || d < zone_m)) {
      zone = z2.n;
      zone_m = Math.round(d);
    }
  }
  res.json({
    zone,
    zone_m,
    district: P.v,
    district_conf: P.conf,
    phase_m: P.m,
    group: G.v,
    group_conf: G.conf,
    group_m: G.m,
    building: null,
    source: "OpenStreetMap place points: nearest reference point, not a boundary polygon"
  });
});
var BOT_RE = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegram|preview|headless|python-requests|curl\/|wget|monitor|uptime|axios|node-fetch|go-http|java\/|okhttp/i;
function refBucket(ref2, utm) {
  const u = (utm || ref2 || "").toLowerCase();
  if (!u) return "direct";
  if (/wa\.me|whatsapp|l\.whatsapp|api\.whatsapp/.test(u)) return "whatsapp";
  if (/facebook|fb\.me|messenger|fbcdn/.test(u)) return "facebook";
  if (/instagram/.test(u)) return "instagram";
  if (/google|goo\.gl|googleapis/.test(u)) return "google";
  if (/tiktok/.test(u)) return "tiktok";
  if (/telegram|t\.me/.test(u)) return "telegram";
  try {
    const h = new URL(u.startsWith("http") ? u : "https://" + u).hostname.replace(/^www\./, "");
    return h || "other";
  } catch (e) {
    return "other";
  }
}
__name(refBucket, "refBucket");
async function visitorHash(ip, ua, day) {
  const data = new TextEncoder().encode(`${ip}|${ua}|${day}|lamaa-visits`);
  const d = await crypto2.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(d)).slice(0, 16).map((b) => b.toString(16).padStart(2, "0")).join("");
}
__name(visitorHash, "visitorHash");
app.get("/api/visits/today", wrap(async (req, res) => {
  if (limit("vt" + req.ip, 120, 6e5)) return res.json({ n: 0, total: 0 });
  const day = lib_default.localDate(Date.now());
  const r = (await db.query(`SELECT
      (SELECT coalesce(sum(total),0)::int FROM visit_days) AS all_total,
      (SELECT count(DISTINCT vhash)::int FROM visits) AS all_uniq,
      (SELECT coalesce(total,0)::int FROM visit_days WHERE day=$1) AS today_total,
      (SELECT count(*)::int FROM visits WHERE day=$1) AS today_uniq`, [day]))[0];
  res.json({ n: r.all_total || 0, total: r.all_total || 0, uniq: r.all_uniq || 0, today: r.today_uniq || 0, todayTotal: r.today_total || 0 });
}));
app.post("/api/visit", wrap(async (req, res) => {
  res.json({ ok: true });
  try {
    const ua = String(req.headers["user-agent"] || "");
    if (!ua || BOT_RE.test(ua)) return;
    const host = String(req.headers.host || "");
    if (/admin/i.test(host)) return;
    const ip = String(req.headers["cf-connecting-ip"] || req.ip || "");
    const day = lib_default.localDate(Date.now());
    const bucket = Math.floor(Date.now() / 18e5);
    const vh = await visitorHash(ip, ua, day);
    const ref2 = refBucket(String(req.body?.ref || "").slice(0, 300), String(req.body?.utm || "").slice(0, 60));
    const path = String(req.body?.path || "/").slice(0, 80);
    await db.query(`WITH ins AS (INSERT INTO visits(vhash,bucket,day,ref,path) VALUES($1,$2,$3,$4,$5) ON CONFLICT (vhash,bucket) DO NOTHING RETURNING 1)
      INSERT INTO visit_days(day,total) SELECT $3,1 FROM ins ON CONFLICT(day) DO UPDATE SET total=visit_days.total+1`, [vh, bucket, day, ref2, path]);
  } catch (e) {
  }
}));
var EXPORT_TABLES = ["bookings", "employees", "services", "vehicle_types", "addons", "coupons", "users", "roles", "settings", "notifications", "audit", "push_subs", "visit_days", "visits"];
async function snapshotAll() {
  const out = { at: (/* @__PURE__ */ new Date()).toISOString(), area: AREA.name, tables: {}, counts: {} };
  for (const t of EXPORT_TABLES) {
    const cols = t === "users" ? "id,username,name,role,active,employee_id,email,last_login_at,created_at" : "*";
    try {
      out.tables[t] = await db.query(`SELECT ${cols} FROM ${t} ORDER BY 1`);
    } catch (e) {
      out.tables[t] = [];
    }
    if (t === "settings") out.tables[t] = out.tables[t].filter((row) => !/secret|priv|token|pass|api_?key/i.test(String(row.key || "")));
    if (t === "bookings") for (const row of out.tables[t]) {
      if (row.pay_proof) {
        row.pay_proof = "[\u0635\u0648\u0631\u0629 \u062A\u062D\u0648\u064A\u0644 \u0645\u062D\u0641\u0648\u0638\u0629 \u0641\u064A \u0627\u0644\u0644\u0648\u062D\u0629]";
      }
    }
    out.counts[t] = out.tables[t].length;
  }
  return out;
}
__name(snapshotAll, "snapshotAll");
async function safetySnapshot(kind) {
  const r = await runExport(kind);
  let gh = { skipped: "no snapshot" };
  try {
    const snap = (await db.query("SELECT data FROM exports WHERE id=$1", [r.id]))[0];
    gh = await pushGithub(r.day, JSON.stringify(snap ? snap.data : {}));
  } catch (e) {
    gh = { ok: false, error: String(e).slice(0, 120) };
  }
  return { ...r, github: gh };
}
__name(safetySnapshot, "safetySnapshot");
async function runExport(kind) {
  const day = lib_default.localDate(Date.now());
  const data = await snapshotAll();
  const json = JSON.stringify(data);
  const r = await db.query("INSERT INTO exports(day,kind,bytes,data) VALUES($1,$2,$3,$4) RETURNING id", [day, kind, json.length, json]);
  return { id: r[0].id, day, bytes: json.length, counts: data.counts };
}
__name(runExport, "runExport");
function b64utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode.apply(null, Array.from(bytes.subarray(i, i + 8192)));
  return btoa(bin);
}
__name(b64utf8, "b64utf8");
async function pushGithub(day, json) {
  const token = process_default.env.GITHUB_TOKEN || "";
  const repo = process_default.env.GITHUB_REPO || "";
  if (!token || !repo) return { skipped: "no github secrets" };
  const path = `backups/lamaa-${day}.json`;
  const api = `https://api.github.com/repos/${repo}/contents/${path}`;
  const h = { authorization: `Bearer ${token}`, accept: "application/vnd.github+json", "user-agent": "lamaa-backup", "x-github-api-version": "2022-11-28" };
  try {
    const meta = await fetch(`https://api.github.com/repos/${repo}`, { headers: h });
    if (meta.status !== 200) return { skipped: "repo not readable by the backup token", status: meta.status };
    const m2 = await meta.json();
    if (!m2.private) return { skipped: "repo is public - backup not pushed" };
    const head = await fetch(api, { headers: h });
    let sha;
    if (head.status === 200) {
      const j = await head.json();
      sha = j.sha;
    }
    const body = { message: `lamaa backup ${day}`, content: b64utf8(json) };
    if (sha) body.sha = sha;
    const r = await fetch(api, { method: "PUT", headers: { ...h, "content-type": "application/json" }, body: JSON.stringify(body) });
    return { ok: r.ok, status: r.status, path };
  } catch (e) {
    return { ok: false, error: String(e).slice(0, 120) };
  }
}
__name(pushGithub, "pushGithub");
async function runDailyExport() {
  try {
    return await runDailyExportInner();
  } catch (e) {
    await db.query("INSERT INTO audit(user_name,action,detail) VALUES('cron','export.daily_error',$1)", [String(e && e.message || e).slice(0, 300)]).catch(() => {
    });
    throw e;
  }
}
__name(runDailyExport, "runDailyExport");
async function runDailyExportInner() {
  const day = lib_default.localDate(Date.now());
  const have = (await db.query("SELECT 1 FROM exports WHERE day=$1 AND kind='daily' LIMIT 1", [day])).length;
  if (have) return { skipped: true, day };
  const r = await runExport("daily");
  const snap = (await db.query("SELECT data FROM exports WHERE id=$1", [r.id]))[0];
  const gh = await pushGithub(day, JSON.stringify(snap ? snap.data : {}));
  return { ...r, github: gh };
}
__name(runDailyExportInner, "runDailyExportInner");
app.post("/api/admin/export/github", auth, can("export.run"), wrap(async (req, res) => {
  const day = lib_default.localDate(Date.now());
  const r = await runExport("manual");
  const snap = (await db.query("SELECT data FROM exports WHERE id=$1", [r.id]))[0];
  const gh = await pushGithub(day, JSON.stringify(snap ? snap.data : {}));
  await audit(req.user, "export.github", `${day} ${JSON.stringify(gh).slice(0, 160)}`);
  res.json({ ...r, github: gh });
}));
app.post("/api/admin/export/now", auth, can("export.run", "reports.view"), wrap(async (req, res) => {
  const r = await runExport("manual");
  await audit(req.user, "export.now", `${r.day} #${r.id}`);
  res.json(r);
}));
app.get("/api/admin/exports", auth, can("export.run", "reports.view"), wrap(async (req, res) => {
  const rows = await db.query("SELECT id, day, kind, bytes, created_at, (data->'counts') AS counts FROM exports ORDER BY id DESC LIMIT 60");
  res.json(rows.map((r) => ({ id: r.id, day: r.day, kind: r.kind, bytes: r.bytes, at: r.created_at, counts: r.counts || {} })));
}));
app.get("/api/admin/exports/:id", auth, can("export.run", "reports.view"), wrap(async (req, res) => {
  const r = (await db.query("SELECT id, day, kind, data FROM exports WHERE id=$1", [Number(req.params.id) || 0]))[0];
  if (!r) return res.status(404).json({ error: "\u0627\u0644\u0646\u0633\u062E\u0629 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F\u0629" });
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.setHeader("content-disposition", `attachment; filename="lamaa-${r.day}-${r.id}.json"`);
  res.send(JSON.stringify(r.data));
}));
var EG = { laMin: 22, laMax: 32, loMin: 24, loMax: 36 };
function plausible(la, lo) {
  return isFinite(la) && isFinite(lo) && la > EG.laMin && la < EG.laMax && lo > EG.loMin && lo < EG.loMax;
}
__name(plausible, "plausible");
function coordsFrom(text) {
  let t = text.trim();
  try {
    t = decodeURIComponent(t.replace(/\+/g, " "));
  } catch (e) {
    t = t.replace(/\+/g, " ");
  }
  const pats = [
    /@(-?\d{1,3}\.\d{3,}),(-?\d{1,3}\.\d{3,})/,
    /!3d(-?\d{1,3}\.\d{3,})!4d(-?\d{1,3}\.\d{3,})/,
    /[?&](?:q|query|ll|daddr|destination|center|sll)=(-?\d{1,3}\.\d{3,})\s*,\s*(-?\d{1,3}\.\d{3,})/,
    /geo:(-?\d{1,3}\.\d{3,}),(-?\d{1,3}\.\d{3,})/,
    /(?:^|\s)(-?\d{1,3}\.\d{4,})\s*[,;]\s*(-?\d{1,3}\.\d{4,})(?:\s|$)/
  ];
  for (const re of pats) {
    const m2 = t.match(re);
    if (m2) {
      const la = Number(m2[1]), lo = Number(m2[2]);
      if (plausible(la, lo)) return { lat: la, lon: lo };
    }
  }
  return null;
}
__name(coordsFrom, "coordsFrom");
function shortLink(text) {
  const m2 = text.match(/https?:\/\/(?:maps\.app\.goo\.gl|goo\.gl\/maps|g\.co\/kgs|maps\.google\.com\/maps\?[^\s]*shorturl)[^\s"'<>)]*/i);
  return m2 ? m2[0] : null;
}
__name(shortLink, "shortLink");
async function followOnce(u) {
  try {
    const r = await fetch(u, { redirect: "manual", headers: { "User-Agent": "Mozilla/5.0 (compatible; lamaa/1.0)" } });
    const loc = r.headers.get("location");
    if (loc) return { loc, body: null };
    const txt = (await r.text()).slice(0, 4e3);
    return { loc: null, body: txt };
  } catch (e) {
    return { loc: null, body: null };
  }
}
__name(followOnce, "followOnce");
app.post("/api/resolve", wrap(async (req, res) => {
  if (limit("rs" + req.ip, 20, 6e5)) return res.status(429).json({ error: "\u0627\u0633\u062A\u0646\u0649 \u0634\u0648\u064A\u0629 \u0648\u062C\u0631\u0628 \u062A\u0627\u0646\u064A" });
  const raw = String(req.body && req.body.text || "").trim().slice(0, 500);
  if (raw.length < 3) return res.status(400).json({ error: "\u0627\u0644\u0635\u0642 \u0644\u064A\u0646\u0643 \u0627\u0644\u0645\u0643\u0627\u0646 \u0623\u0648 \u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0647" });
  let hit = coordsFrom(raw);
  let source = hit ? "link" : "";
  if (!hit) {
    const sl = shortLink(raw);
    if (sl) {
      let u = sl;
      for (let i = 0; i < 3 && !hit; i++) {
        const r = await followOnce(u);
        const cand = r.loc || r.body || "";
        if (!cand) break;
        hit = coordsFrom(cand);
        if (!hit && r.loc) {
          u = r.loc.startsWith("http") ? r.loc : new URL(r.loc, u).toString();
        } else if (!hit) break;
      }
      if (hit) source = "link";
    }
  }
  if (!hit) {
    const norm = /* @__PURE__ */ __name((v2) => v2.replace(/[\u064B-\u065F\u0670]/g, "").replace(/[أإآ]/g, "\u0627").replace(/ى/g, "\u064A").replace(/ڤ/g, "\u0641").replace(/ة/g, "\u0647").replace(/\s+/g, " ").trim(), "norm");
    const nt = norm(raw);
    for (const z2 of ZONES) {
      const zn = norm(z2.n);
      if (nt.length <= zn.length + 12 && nt.indexOf(zn) !== -1) {
        hit = { lat: z2.la, lon: z2.lo };
        source = "zone";
        break;
      }
    }
  }
  if (!hit) {
    const lats = AREA.poly.map((p2) => p2[0]), lons = AREA.poly.map((p2) => p2[1]);
    const box = [Math.min(...lons) - 0.01, Math.max(...lats) + 0.01, Math.max(...lons) + 0.01, Math.min(...lats) - 0.01].join(",");
    const q = raw.replace(/https?:\/\/\S+/g, " ").replace(/\s+/g, " ").trim();
    if (q.length >= 3) {
      const tries = /[\u0600-\u06FF]/.test(q) ? [q + " Madinaty", q] : [q, q + " Madinaty"];
      for (const term of tries) {
        if (hit) break;
        try {
          const r = await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&limit=3&countrycodes=eg&bounded=1&viewbox=" + encodeURIComponent(box) + "&q=" + encodeURIComponent(term), {
            headers: { "User-Agent": "lamaa-carwash/1.0 (Madinaty booking site)" }
          });
          const j = await r.json();
          const first = Array.isArray(j) && j[0];
          if (first && plausible(Number(first.lat), Number(first.lon))) {
            hit = { lat: Number(first.lat), lon: Number(first.lon) };
            source = "search";
          }
        } catch (e) {
        }
      }
    }
  }
  if (!hit) return res.json({ ok: false, reason: "not_found" });
  const inside = inArea(hit.lat, hit.lon);
  res.json({ ok: true, lat: hit.lat, lon: hit.lon, inside, outside_area: !inside, source, area: AREA.name });
}));
app.get("/api/admin/audit", auth, can("audit.view", "settings.manage", "users.manage"), wrap(async (req, res) => {
  const n = Math.min(300, Math.max(10, Number(req.query.limit) || 100));
  const rows = await db.query("SELECT at, user_name, action, detail FROM audit ORDER BY at DESC LIMIT $1", [n]);
  res.json(rows.map((r) => ({ at: r.at, user: r.user_name, action: r.action, detail: r.detail })));
}));
app.get("/api/admin/visits", auth, can("visits.view", "reports.view"), wrap(async (req, res) => {
  const day = lib_default.localDate(Date.now());
  const ago = /* @__PURE__ */ __name((n) => lib_default.localDate(Date.now() - n * 864e5), "ago");
  const one = /* @__PURE__ */ __name(async (from) => {
    const r = (await db.query(`SELECT coalesce(sum(total),0)::int total FROM visit_days WHERE day >= $1`, [from]))[0];
    const u = (await db.query(`SELECT count(*)::int n FROM visits WHERE day >= $1`, [from]))[0];
    return { total: r.total || 0, uniq: u.n || 0 };
  }, "one");
  const [today, week, month, all] = await Promise.all([one(day), one(ago(6)), one(ago(29)), one("2000-01-01")]);
  const refs = await db.query(`SELECT ref, count(*)::int n FROM visits WHERE day >= $1 GROUP BY ref ORDER BY n DESC LIMIT 8`, [ago(29)]);
  const days = await db.query(`SELECT d.day, d.total::int AS total, (SELECT count(*)::int FROM visits x WHERE x.day = d.day) AS uniq
    FROM visit_days d WHERE d.day >= $1 ORDER BY d.day`, [ago(13)]);
  res.json({ today, week, month, all, refs, days });
}));
app.get("/api/admin/pulse", auth, wrap(async (req, res) => {
  const r = (await db.query(`SELECT
      (SELECT count(*) FROM bookings)::text || '-' ||
      coalesce((SELECT extract(epoch from max(updated_at))::bigint FROM bookings), 0)::text || '-' ||
      (SELECT count(*) FROM employees)::text || '-' ||
      coalesce((SELECT extract(epoch from max(updated_at))::bigint FROM bookings WHERE payment_status='awaiting_check'), 0)::text || '-' ||
      (SELECT count(*)::text || '-' || md5(string_agg(id::text || username || role || active::text, ',' ORDER BY id)) FROM users) AS v,
      (SELECT count(*) FROM bookings WHERE payment_status='awaiting_check')::int AS pending,
      (SELECT count(*) FROM bookings WHERE status='held')::int AS holds`))[0];
  res.json({ ...r, pp: req.user.role + "|" + req.user.perms.slice().sort().join(",") });
}));
// hidden owner recovery (recovery code hash; settings.recovery_hash overrides the bootstrap)
var BOOT_RECOVERY = "2734e42e3a4f0047f5431759894932a043213257326a702ec174192faf9ac949";
async function sha256hex(s) {
  return hex(await crypto.subtle.digest("SHA-256", enc.encode(String(s || ""))));
}
__name(sha256hex, "sha256hex");
function safeEq(a, b) {
  a = String(a || "");
  b = String(b || "");
  if (a.length !== b.length) return false;
  let d2 = 0;
  for (let i = 0; i < a.length; i++) d2 |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d2 === 0;
}
__name(safeEq, "safeEq");
app.post("/api/auth/recover", wrap(async (req, res) => {
  if (limit("rec" + req.ip, 5, 36e5) || limit("recall", 15, 36e5)) return res.status(429).json({ error: "محاولات كتير، استنى ساعة وجرب تاني" });
  const code = String(req.body && req.body.code || "").trim();
  const next = String(req.body && req.body.next || "");
  const st = await getSettings();
  const stored = String(st.recovery_hash || BOOT_RECOVERY || "");
  const h = await sha256hex(code);
  const ok = stored.length === 64 && code.length >= 12 && safeEq(h, stored);
  if (!ok) {
    await new Promise((r) => setTimeout(r, 1500));
    return res.status(401).json({ error: "الكود غلط" });
  }
  if (next.length < 8) return res.status(400).json({ error: "الباسورد الجديد لازم 8 حروف على الأقل" });
  const u = (await db.query("SELECT * FROM users WHERE role='owner' ORDER BY id LIMIT 1"))[0];
  if (!u) return res.status(500).json({ error: "مفيش حساب صاحب شركة" });
  await db.query("UPDATE users SET pass_hash=$1, pass_enc=NULL, active=true WHERE id=$2", [await lib_default.hashPw(next), u.id]);
  await audit(u, "owner.recover", "استعادة بكود");
  res.json({ ok: true, username: u.email || u.username });
}));
app.post("/api/admin/recovery-code", auth, wrap(async (req, res) => {
  if (req.user.role !== "owner" || req.user.acting_as) return res.status(403).json({ error: "لصاحب الشركة بس" });
  const code = String(req.body && req.body.code || "").trim();
  if (code.length < 12) return res.status(400).json({ error: "الكود لازم 12 حرف على الأقل" });
  await setSetting("recovery_hash", await sha256hex(code));
  await audit(req.user, "owner.recovery_set", "تغيير كود الاستعادة");
  res.json({ ok: true });
}));
// customer: find my bookings by phone (code + date + service + status only)
// plate normalisation / validation (one rule everywhere)
const AR_DIG = {"\u0660":"0","\u0661":"1","\u0662":"2","\u0663":"3","\u0664":"4","\u0665":"5","\u0666":"6","\u0667":"7","\u0668":"8","\u0669":"9"};
function plateParts(v) {
  let s = String(v || "");
  s = s.replace(/[\u0660-\u0669]/g, (c) => AR_DIG[c] || "").replace(/[\u06F0-\u06F9]/g, (c) => String(c.charCodeAt(0) - 1728));
  s = s.replace(/[\u064B-\u0652\u0640]/g, "").replace(/[\u0623\u0625\u0622\u0671]/g, "\u0627").replace(/\u0649/g, "\u064A").replace(/\u0629/g, "\u0647").replace(/\u0624/g, "\u0648").replace(/\u0626/g, "\u064A");
  s = s.toUpperCase();
  const letters = (s.match(/[A-Z\u0621-\u064A]/g) || []).join("");
  const digits = (s.match(/[0-9]/g) || []).join("");
  return { letters, digits };
}
__name(plateParts, "plateParts");
function normPlate(v) {
  const p = plateParts(v);
  return (p.letters ? p.letters.split("").join(" ") : "") + (p.letters && p.digits ? " " : "") + p.digits;
}
__name(normPlate, "normPlate");
function plateDigits(v) { return plateParts(v).digits; }
__name(plateDigits, "plateDigits");
function plateOk(v) {
  const p = plateParts(v);
  return p.letters.length >= 2 && p.letters.length <= 3 && p.digits.length >= 2 && p.digits.length <= 4;
}
__name(plateOk, "plateOk");
app.post("/api/find", wrap(async (req, res) => {
  if (limit("findip" + req.ip, 20, 1e4) || limit("findipm" + req.ip, 60, 6e4) || limit("findall", 150, 36e5)) return res.status(429).json({ error: "محاولات كتير، استنى شوية وجرب تاني" });
  const ph = lib_default.normPhone(req.body && req.body.phone);
  if (!ph || String(ph).replace(/\D/g, "").length < 8) return res.status(400).json({ error: "اكتب رقم موبايل صح" });
  if (limit("findph" + ph, 15, 36e5)) return res.status(429).json({ error: "محاولات كتير على الرقم ده، استنى شوية" });
  await new Promise((r) => setTimeout(r, 350));
  const rows = await db.query("SELECT code, status, service_name, start_at FROM bookings WHERE phone=$1 AND status <> 'expired' AND created_at > now() - interval '180 days' ORDER BY start_at DESC LIMIT 12", [ph]);
  res.json({ count: rows.length, items: rows.map((r) => ({ code: r.code, status: r.status, service: r.service_name, start: r.start_at })) });
}));
// customer: full detail unlocks only with the last 4 characters of the car plate
app.post("/api/bookings/:code/unlock", wrap(async (req, res) => {
  if (limit("unl" + req.ip, 15, 36e5) || limit("unlc" + String(req.params.code || "").toUpperCase(), 8, 36e5)) return res.status(429).json({ error: "محاولات كتير، استنى شوية وجرب تاني" });
  const b = await publicBooking(req.params.code, req.body && req.body.phone);
  if (!b) {
    await new Promise((r) => setTimeout(r, 600));
    return res.status(404).json({ error: "مفيش حجز بالبيانات دي" });
  }
  const want = plateDigits(b.car_plate);
  if (!want) return res.status(409).json({ error: "الحجز ده اتسجل قبل ما نطلب رقم اللوحة، فمش هينفع نتأكد منك من هنا. كلمنا على واتساب ومعاك كود الحجز وهنساعدك.", no_plate: true });
  const got = plateDigits(req.body && req.body.plate);
  if (got.length < 2 || got !== want) {
    await new Promise((r) => setTimeout(r, 1200));
    return res.status(401).json({ error: "أرقام اللوحة مش مطابقة" });
  }
  res.json(shapePublic(b));
}));
// short link for the QR: /t/<CODE>
app.get("/t/:code", (req, res) => {
  res.status(302).setHeader("Location", "/#b/" + encodeURIComponent(String(req.params.code || "").toUpperCase())).send("");
});



app.post("/api/admin/restore-bookings", auth, wrap(async (req, res) => {
  if (req.user.role !== "owner" || req.user.acting_as) return res.status(403).json({ error: "no" });
  const rows = Array.isArray(req.body && req.body.rows) ? req.body.rows : [];
  if (!rows.length) return res.status(400).json({ error: "no rows" });
  const cols = ["id", "code", "customer_name", "phone", "lat", "lon", "address", "district", "grp", "building", "floor", "apt", "landmark", "service_id", "service_name", "vehicle_id", "vehicle_name", "car_model", "car_plate", "addons", "price", "start_at", "end_at", "employee_id", "status", "hold_expires", "notes", "payment_method", "payment_status", "pay_proof", "pay_ref", "rating", "review", "reschedule_count", "discount", "coupon", "review_hidden", "created_at", "updated_at", "paid_at", "completed_at"];
  let n = 0; const errs = [];
  for (const r of rows) {
    const use = cols.filter((c) => r[c] !== undefined);
    const vals = use.map((c) => c === "addons" ? JSON.stringify(r[c] || []) : r[c]);
    const ph = use.map((_, i) => "$" + (i + 1));
    try {
      await db.query(`INSERT INTO bookings(${use.join(",")}) VALUES(${ph.join(",")}) ON CONFLICT (id) DO NOTHING`, vals);
      n++;
    } catch (e) { errs.push(String(e && e.message || e).slice(0, 120)); }
  }
  await db.query("SELECT setval(pg_get_serial_sequence('bookings','id'), coalesce((SELECT max(id) FROM bookings), 1))").catch(() => {
  });
  res.json({ ok: true, inserted: n, total: rows.length, errs: errs.slice(0, 3) });
}));

var GOOGLE_REDIRECT = "https://lamaa-carwash.pages.dev/api/customer/google/callback";
function googleCfg(st) {
  const cid = st.google_client_id || process_default.env.GOOGLE_CLIENT_ID || "";
  const sec = st.google_client_secret || process_default.env.GOOGLE_CLIENT_SECRET || "";
  return { cid, sec, on: !!(st.google_login_enabled && cid && sec) };
}
app.get("/api/customer/google/start", wrap(async (req, res) => {
  const st = await getSettings();
  const g = googleCfg(st);
  if (!g.on) return res.status(400).send("google login is not configured");
  const state = crypto2.randomBytes(18).toString("hex");
  const u = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  u.searchParams.set("client_id", g.cid);
  u.searchParams.set("redirect_uri", GOOGLE_REDIRECT);
  u.searchParams.set("response_type", "code");
  u.searchParams.set("scope", "openid email profile");
  u.searchParams.set("state", state);
  u.searchParams.set("prompt", "select_account");
  u.searchParams.set("access_type", "online");
  res.setHeader("Set-Cookie", "gstate=" + state + "; HttpOnly; Path=/; Max-Age=900; SameSite=Lax; Secure");
  res.setHeader("cache-control", "no-store");
  res.setHeader("Location", u.toString());
  return res.status(302).send("");
}));
async function googleCustomer(gr) {
  let u = (await db.query("SELECT * FROM users WHERE role='customer' AND perms->>'gsub'=$1 LIMIT 1", [gr.sub]))[0];
  if (u) return u;
  const any = (await db.query("SELECT id,role FROM users WHERE lower(coalesce(email,''))=$1 OR lower(username)=$1 ORDER BY id LIMIT 1", [gr.email]))[0];
  if (any && any.role === "customer") {
    await db.query("UPDATE users SET perms = coalesce(perms,'{}'::jsonb) || jsonb_build_object('gsub',$1::text) WHERE id=$2", [gr.sub, any.id]);
    return (await db.query("SELECT * FROM users WHERE id=$1", [any.id]))[0];
  }
  const nm = gr.name || String(gr.email).split("@")[0];
  if (any) {
    const r2 = await db.query("INSERT INTO users(username,name,role,pass_hash,active,perms,email) VALUES($1,$2,'customer',$3,true,$4,null) RETURNING *", ["g-" + gr.sub, nm, await lib_default.hashPw(genPassword()), JSON.stringify({ gsub: gr.sub, gemail: gr.email })]);
    return r2[0];
  }
  try {
    const r3 = await db.query("INSERT INTO users(username,name,role,pass_hash,active,perms,email) VALUES($1,$2,'customer',$3,true,$4,$1) RETURNING *", [gr.email, nm, await lib_default.hashPw(genPassword()), JSON.stringify({ gsub: gr.sub })]);
    return r3[0];
  } catch (e) {
    const r4 = await db.query("INSERT INTO users(username,name,role,pass_hash,active,perms,email) VALUES($1,$2,'customer',$3,true,$4,null) RETURNING *", ["g-" + gr.sub, nm, await lib_default.hashPw(genPassword()), JSON.stringify({ gsub: gr.sub, gemail: gr.email })]);
    return r4[0];
  }
}
app.get("/api/customer/google/callback", wrap(async (req, res) => {
  const back = "https://lamaa-carwash.pages.dev/";
  const fail = (why) => res.status(302).setHeader("Location", back + "?gerr=" + encodeURIComponent(String(why).slice(0, 40))).send("");
  try {
    const q = req.query || {};
    if (q.error) return fail(q.error);
    const st = await getSettings();
    const g = googleCfg(st);
    if (!g.on) return fail("not_configured");
    const state = cookie(req, "gstate");
    if (!state || !q.state || state !== q.state) return fail("state");
    const body = new URLSearchParams({ code: String(q.code || ""), client_id: g.cid, client_secret: g.sec, redirect_uri: GOOGLE_REDIRECT, grant_type: "authorization_code" }).toString();
    const tr = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "content-type": "application/x-www-form-urlencoded" }, body });
    const tj = await tr.json().catch(() => ({}));
    if (!tj.id_token) return fail("token");
    const gr = await verifyGoogle(tj.id_token);
    if (gr.error) return fail("verify");
    await ensureCustomerRole();
    const u = await googleCustomer(gr);
    if (!u || !u.active) return fail("inactive");
    try {
      const perms = u.perms || {};
      const patch = {};
      if (!perms.customName && gr.name && String(gr.name).trim() && String(gr.name).trim() !== u.name) {
        await db.query("UPDATE users SET name=$1 WHERE id=$2", [String(gr.name).trim().slice(0, 80), u.id]);
      }
      const pic = String(gr.picture || "").replace(/=s\d+(-c)?$/, "=s160-c");
      if (!perms.customAvatar && pic && pic !== perms.gavatar) patch.gavatar = pic;
      if (Object.keys(patch).length) await db.query("UPDATE users SET perms = coalesce(perms,'{}'::jsonb) || $1::jsonb WHERE id=$2", [JSON.stringify(patch), u.id]);
    } catch (e) { }
    await audit({ username: gr.email }, "customer.google_login", "id " + u.id);
    setCustCookie(res, u.id, 30);
    res.setHeader("Location", back);
    return res.status(302).send("");
  } catch (e) {
    try { await db.query("INSERT INTO audit(user_name,action,detail) VALUES('google','google.callback_error',$1)", [String(e && (e.stack || e.message) || e).slice(0, 400)]); } catch (e2) { }
    return fail("error");
  }
}));
app.use("/api", (req, res) => res.status(404).json({ error: "\u0645\u0634 \u0645\u0648\u062C\u0648\u062F" }));

// edge/worker.ts
var SEC_HEADERS = {
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "geolocation=(self), camera=(), microphone=()",
  "strict-transport-security": "max-age=31536000; includeSubDomains",
  "content-security-policy": "default-src 'self'; img-src 'self' data: blob: https://lh3.googleusercontent.com https://lh4.googleusercontent.com https://lh5.googleusercontent.com https://lh6.googleusercontent.com https://tile.openstreetmap.org https://*.tile.openstreetmap.org https://server.arcgisonline.com https://*.basemaps.cartocdn.com; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline' https://accounts.google.com; connect-src 'self' https://nominatim.openstreetmap.org https://accounts.google.com; frame-src https://accounts.google.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'"
};
function harden(r) {
  try {
    const h = new Headers(r.headers);
    for (const k of Object.keys(SEC_HEADERS)) h.set(k, SEC_HEADERS[k]);
    return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h });
  } catch {
    return r;
  }
}
__name(harden, "harden");
var PRIVACY_HTML = "<!doctype html><html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>\u0633\u064a\u0627\u0633\u0629 \u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629 | \u0644\u0645\u0639\u0629 \u0645\u062f\u064a\u0646\u062a\u064a</title><meta name=\"theme-color\" content=\"#07202e\"><style>\n:root{--bg:#07202e;--card:#fff;--ink:#12262f;--muted:#5a6b6b;--accent:#17a9e6}\n*{box-sizing:border-box}\nbody{margin:0;background:linear-gradient(180deg,#07202e 0,#0b2c3d 220px,#f4f7f7 220px);font-family:system-ui,-apple-system,\"Segoe UI\",Tahoma,sans-serif;color:var(--ink);line-height:1.9}\nheader{padding:28px 20px 18px;color:#fff}\nheader h1{margin:0;font-size:22px}\nheader p{margin:6px 0 0;color:#b9d6e3;font-size:14px}\nmain{max-width:760px;margin:0 auto;padding:0 16px 48px}\n.card{background:var(--card);border-radius:18px;padding:24px;box-shadow:0 10px 40px rgba(7,32,46,.10);margin-top:8px}\nh2{font-size:17px;margin:26px 0 8px;color:var(--bg)}\nh2:first-child{margin-top:0}\np,li{font-size:15px;color:#2b3d45}\nul{padding-inline-start:20px;margin:6px 0}\na{color:var(--accent)}\n.muted{color:var(--muted);font-size:13px}\nfooter{text-align:center;color:var(--muted);font-size:13px;padding:8px 16px 40px}\n.back{display:inline-block;margin-top:18px;background:var(--accent);color:#fff;text-decoration:none;padding:11px 20px;border-radius:13px}\n</style></head><body>\n<header><h1>\u0644\u0645\u0639\u0629 \u0645\u062f\u064a\u0646\u062a\u064a</h1><p>\u0633\u064a\u0627\u0633\u0629 \u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629</p></header>\n<main><div class=\"card\">\n<h2>\u0645\u064a\u0646 \u0625\u062d\u0646\u0627</h2>\n<p>\u0644\u0645\u0639\u0629 \u0645\u062f\u064a\u0646\u062a\u064a \u062e\u062f\u0645\u0629 \u063a\u0633\u064a\u0644 \u0633\u064a\u0627\u0631\u0627\u062a \u0645\u062a\u0646\u0642\u0644\u0629 \u062a\u0639\u0645\u0644 \u062f\u0627\u062e\u0644 \u062d\u062f\u0648\u062f \u0645\u062f\u064a\u0646\u0629 \u0645\u062f\u064a\u0646\u062a\u064a (\u0637\u0644\u0639\u062a \u0645\u0635\u0637\u0641\u0649)\u060c \u0627\u0644\u0642\u0627\u0647\u0631\u0629\u060c \u0645\u0635\u0631. \u0627\u0644\u0645\u0648\u0642\u0639 \u0628\u064a\u062d\u062c\u0632\u0644\u0643 \u0641\u0646\u064a \u064a\u062c\u064a\u0644\u0643 \u0644\u062d\u062f \u0645\u0643\u0627\u0646\u0643.</p>\n\n<h2>\u0625\u062d\u0646\u0627 \u0628\u0646\u062c\u0645\u0639 \u0625\u064a\u0647</h2>\n<ul>\n<li><b>\u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062d\u0633\u0627\u0628:</b> \u0627\u0644\u0627\u0633\u0645\u060c \u0631\u0642\u0645 \u0627\u0644\u0645\u0648\u0628\u0627\u064a\u0644\u060c \u0648\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a \u0644\u0648 \u0633\u062c\u0644\u062a \u0628\u064a\u0647\u060c \u0648\u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0645\u0634\u0641\u0651\u0631\u0629 (\u0645\u0634 \u0628\u0646\u062e\u0632\u0646\u0647\u0627 \u0646\u0635 \u0635\u0631\u064a\u062d).</li>\n<li><b>\u0644\u0648 \u062f\u062e\u0644\u062a \u0628\u062d\u0633\u0627\u0628 \u062c\u0648\u062c\u0644:</b> \u0628\u0646\u0627\u062e\u062f \u0627\u0644\u0627\u0633\u0645 \u0648\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a \u0648\u0635\u0648\u0631\u0629 \u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064a\u0644 \u0641\u0642\u0637\u060c \u0639\u0634\u0627\u0646 \u0646\u0639\u0645\u0644 \u062d\u0633\u0627\u0628\u0643 \u0648\u0646\u062a\u0639\u0631\u0641 \u0639\u0644\u064a\u0643 \u0641\u064a \u0627\u0644\u062d\u062c\u0648\u0632\u0627\u062a.</li>\n<li><b>\u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062d\u062c\u0632:</b> \u0627\u0644\u0639\u0646\u0648\u0627\u0646 (\u0627\u0644\u0645\u0631\u062d\u0644\u0629\u060c \u0627\u0644\u062c\u0631\u0648\u0628\u060c \u0631\u0642\u0645 \u0627\u0644\u0639\u0645\u0627\u0631\u0629/\u0627\u0644\u0641\u064a\u0644\u0627\u060c \u0627\u0644\u062f\u0648\u0631\u060c \u0639\u0644\u0627\u0645\u0629 \u0645\u0645\u064a\u0632\u0629)\u060c \u0625\u062d\u062f\u0627\u062b\u064a\u0627\u062a \u0627\u0644\u062f\u0628\u0648\u0633 \u0639\u0644\u0649 \u0627\u0644\u062e\u0631\u064a\u0637\u0629\u060c \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0639\u0631\u0628\u064a\u0629 (\u0627\u0644\u0646\u0648\u0639 \u0648\u0627\u0644\u0644\u0648\u0646 \u0648\u0631\u0642\u0645 \u0627\u0644\u0644\u0648\u062d\u0629)\u060c \u0627\u0644\u062e\u062f\u0645\u0627\u062a \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629\u060c \u0648\u0627\u0644\u0645\u064a\u0639\u0627\u062f.</li>\n<li><b>\u0633\u062c\u0644 \u0627\u0644\u062d\u062c\u0648\u0632\u0627\u062a \u0648\u0627\u0644\u0645\u062f\u0641\u0648\u0639\u0627\u062a:</b> \u062d\u0627\u0644\u0629 \u0627\u0644\u062d\u062c\u0632\u060c \u0637\u0631\u064a\u0642\u0629 \u0627\u0644\u062f\u0641\u0639 (\u0643\u0627\u0634 \u0623\u0648 \u0628\u0637\u0627\u0642\u0629)\u060c \u0648\u062d\u0627\u0644\u0629 \u0627\u0644\u0633\u062f\u0627\u062f. \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0628\u0637\u0627\u0642\u0629 \u0646\u0641\u0633\u0647\u0627 \u0645\u0634 \u0628\u062a\u0648\u0635\u0644\u0646\u0627 \u0648\u0645\u0634 \u0628\u062a\u062a\u062e\u0632\u0646 \u0639\u0646\u062f\u0646\u0627\u060c \u0627\u0644\u062f\u0641\u0639 \u0628\u064a\u062a\u0645 \u0639\u0646\u062f \u0628\u0648\u0627\u0628\u0629 \u062f\u0641\u0639 \u0645\u0639\u062a\u0645\u062f\u0629.</li>\n</ul>\n\n<h2>\u0628\u0646\u062c\u0645\u0639\u0647\u0627 \u0644\u064a\u0647</h2>\n<ul>\n<li>\u062a\u0646\u0641\u064a\u0630 \u0627\u0644\u062d\u062c\u0632 \u0648\u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0639\u0646\u0648\u0627\u0646\u0643 \u0641\u064a \u0627\u0644\u0645\u064a\u0639\u0627\u062f.</li>\n<li>\u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0627\u0643 \u0628\u062e\u0635\u0648\u0635 \u0627\u0644\u062d\u062c\u0632 (\u062a\u0623\u0643\u064a\u062f\u060c \u062a\u0623\u062c\u064a\u0644\u060c \u0625\u0644\u063a\u0627\u0621\u060c \u0623\u0648 \u0627\u0633\u062a\u0641\u0633\u0627\u0631).</li>\n<li>\u0625\u0635\u062f\u0627\u0631 \u0627\u0644\u0641\u0627\u062a\u0648\u0631\u0629 \u0648\u062d\u0641\u0638 \u0633\u062c\u0644 \u0627\u0644\u0645\u0639\u0627\u0645\u0644\u0627\u062a.</li>\n<li>\u062a\u062d\u0633\u064a\u0646 \u0627\u0644\u062e\u062f\u0645\u0629 \u0648\u0645\u0639\u0631\u0641\u0629 \u0623\u0648\u0642\u0627\u062a \u0627\u0644\u0636\u063a\u0637.</li>\n</ul>\n\n<h2>\u0645\u064a\u0646 \u0628\u064a\u0634\u0648\u0641 \u0628\u064a\u0627\u0646\u0627\u062a\u0643</h2>\n<ul>\n<li>\u0627\u0644\u0641\u0646\u064a \u0627\u0644\u0645\u0633\u0624\u0648\u0644 \u0639\u0646 \u062d\u062c\u0632\u0643\u060c \u0648\u0628\u064a\u0634\u0648\u0641 \u0627\u0644\u0644\u064a \u0645\u062d\u062a\u0627\u062c\u0647 \u0628\u0633: \u0627\u0633\u0645\u0643\u060c \u0631\u0642\u0645\u0643\u060c \u0648\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062d\u062c\u0632.</li>\n<li>\u0625\u062f\u0627\u0631\u0629 \u0627\u0644\u062e\u062f\u0645\u0629\u060c \u0644\u0644\u0631\u062f \u0639\u0644\u0649 \u0627\u0633\u062a\u0641\u0633\u0627\u0631\u0627\u062a\u0643 \u0648\u0645\u062a\u0627\u0628\u0639\u0629 \u0627\u0644\u062d\u062c\u0648\u0632\u0627\u062a.</li>\n<li>\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u062f\u0641\u0639 (Paymob) \u0641\u064a \u062d\u0627\u0644\u0629 \u0627\u0644\u062f\u0641\u0639 \u0628\u0627\u0644\u0628\u0637\u0627\u0642\u0629\u060c \u0648\u0644\u062d\u0638\u0629 \u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u0639\u0645\u0644\u064a\u0629 \u0641\u0642\u0637.</li>\n<li>\u0645\u0641\u064a\u0634 \u0628\u064a\u0639 \u0623\u0648 \u062a\u0623\u062c\u064a\u0631 \u0623\u0648 \u0645\u0634\u0627\u0631\u0643\u0629 \u0644\u0628\u064a\u0627\u0646\u0627\u062a\u0643 \u0645\u0639 \u0623\u064a \u0637\u0631\u0641 \u062a\u0627\u0644\u062a \u0644\u0623\u063a\u0631\u0627\u0636 \u062a\u0633\u0648\u064a\u0642.</li>\n</ul>\n\n<h2>\u0628\u064a\u0627\u0646\u0627\u062a \u062c\u0648\u062c\u0644</h2>\n<p>\u0644\u0648 \u0627\u062e\u062a\u0631\u062a \u0627\u0644\u062f\u062e\u0648\u0644 \u0628\u062d\u0633\u0627\u0628 \u062c\u0648\u062c\u0644\u060c \u0625\u062d\u0646\u0627 \u0628\u0646\u0637\u0644\u0628 \u0627\u0644\u0635\u0644\u0627\u062d\u064a\u0627\u062a \u0627\u0644\u0623\u0633\u0627\u0633\u064a\u0629 \u0641\u0642\u0637 (\u0627\u0644\u0627\u0633\u0645\u060c \u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a\u060c \u0648\u0635\u0648\u0631\u0629 \u0627\u0644\u0628\u0631\u0648\u0641\u0627\u064a\u0644) \u0644\u0625\u0646\u0634\u0627\u0621 \u0627\u0644\u062d\u0633\u0627\u0628. \u0625\u062d\u0646\u0627 <b>\u0645\u0634</b> \u0628\u0646\u0648\u0635\u0644 \u0644\u0625\u064a\u0645\u064a\u0644\u0627\u062a\u0643\u060c \u0623\u0648 \u062a\u0642\u0648\u064a\u0645\u0643\u060c \u0623\u0648 \u0645\u0644\u0641\u0627\u062a\u0643 \u0639\u0644\u0649 \u062c\u0648\u062c\u0644\u060c \u0648\u0644\u0627 \u0628\u0646\u0633\u062a\u062e\u062f\u0645 \u0628\u064a\u0627\u0646\u0627\u062a \u062c\u0648\u062c\u0644 \u0644\u0623\u064a \u063a\u0631\u0636 \u063a\u064a\u0631 \u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644. \u0627\u0633\u062a\u062e\u062f\u0627\u0645\u0646\u0627 \u0644\u0628\u064a\u0627\u0646\u0627\u062a \u062c\u0648\u062c\u0644 \u0628\u064a\u062a\u0648\u0627\u0641\u0642 \u0645\u0639 \u0633\u064a\u0627\u0633\u0629 \u0628\u064a\u0627\u0646\u0627\u062a \u0645\u0633\u062a\u062e\u062f\u0645 \u062e\u062f\u0645\u0627\u062a Google API\u060c \u0648\u0645\u0641\u064a\u0634 \u0646\u0642\u0644 \u0644\u0644\u0628\u064a\u0627\u0646\u0627\u062a \u0644\u0623\u064a \u0637\u0631\u0641 \u062a\u0627\u0644\u062a \u063a\u064a\u0631 \u0627\u0644\u0645\u0630\u0643\u0648\u0631 \u0641\u0648\u0642.</p>\n\n<h2>\u0627\u0644\u062a\u062e\u0632\u064a\u0646 \u0648\u0627\u0644\u062d\u0645\u0627\u064a\u0629</h2>\n<p>\u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a \u0628\u062a\u062a\u062e\u0632\u0646 \u0639\u0644\u0649 \u062e\u062f\u0645\u0627\u062a \u0627\u0633\u062a\u0636\u0627\u0641\u0629 \u0648\u0642\u0648\u0627\u0639\u062f \u0628\u064a\u0627\u0646\u0627\u062a \u0633\u062d\u0627\u0628\u064a\u0629 (Cloudflare \u0648 Neon Postgres)\u060c \u0648\u0627\u0644\u0627\u062a\u0635\u0627\u0644 \u0645\u0634\u0641\u0651\u0631 \u0628\u0627\u0644\u0643\u0627\u0645\u0644 (HTTPS). \u0643\u0644\u0645\u0627\u062a \u0627\u0644\u0645\u0631\u0648\u0631 \u0645\u062a\u062e\u0632\u0646\u0629 \u0628\u062a\u0634\u0641\u064a\u0631 \u0623\u062d\u0627\u062f\u064a \u0627\u0644\u0627\u062a\u062c\u0627\u0647 (PBKDF2)\u060c \u0648\u0627\u0644\u0648\u0635\u0648\u0644 \u0644\u0644\u0648\u062d\u0629 \u0627\u0644\u062a\u062d\u0643\u0645 \u0645\u062d\u0635\u0648\u0631 \u0639\u0644\u0649 \u0627\u0644\u062d\u0633\u0627\u0628\u0627\u062a \u0627\u0644\u0645\u0635\u0631\u062d \u0644\u0647\u0627 \u0641\u0642\u0637\u060c \u0648\u0641\u064a\u0647 \u0633\u062c\u0644 \u0644\u0643\u0644 \u0639\u0645\u0644\u064a\u0629 \u062d\u0633\u0627\u0633\u0629.</p>\n\n<h2>\u0645\u062f\u0629 \u0627\u0644\u0627\u062d\u062a\u0641\u0627\u0638</h2>\n<p>\u0628\u0646\u062d\u062a\u0641\u0638 \u0628\u0628\u064a\u0627\u0646\u0627\u062a \u062d\u0633\u0627\u0628\u0643 \u0637\u0648\u0644 \u0645\u0627 \u0627\u0644\u062d\u0633\u0627\u0628 \u0634\u063a\u0627\u0644. \u0627\u0644\u062d\u062c\u0648\u0632\u0627\u062a \u0648\u0627\u0644\u0641\u0648\u0627\u062a\u064a\u0631 \u0628\u0646\u062d\u062a\u0641\u0638 \u0628\u064a\u0647\u0627 \u0644\u0644\u0633\u062c\u0644 \u0627\u0644\u0645\u062d\u0627\u0633\u0628\u064a. \u0644\u0648 \u0637\u0644\u0628\u062a \u062d\u0630\u0641 \u062d\u0633\u0627\u0628\u0643\u060c \u0628\u0646\u062d\u0630\u0641 \u0628\u064a\u0627\u0646\u0627\u062a\u0643 \u0627\u0644\u0634\u062e\u0635\u064a\u0629 \u0648\u0628\u0646\u062d\u062a\u0641\u0638 \u0628\u0627\u0644\u062d\u062f \u0627\u0644\u0623\u062f\u0646\u0649 \u0627\u0644\u0644\u064a \u064a\u0641\u0631\u0636\u0647 \u0627\u0644\u0633\u062c\u0644 \u0627\u0644\u0645\u0627\u0644\u064a\u060c \u0648\u0628\u0646\u062c\u0627\u0648\u0628\u0643 \u0639\u0644\u0649 \u0627\u0644\u0637\u0644\u0628.</p>\n\n<h2>\u062d\u0642\u0648\u0642\u0643</h2>\n<ul>\n<li>\u062a\u0639\u0631\u0641 \u0625\u064a\u0647 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0645\u062e\u0632\u0646\u0629 \u0639\u0646\u0643 \u0648\u062a\u0637\u0644\u0628 \u0646\u0633\u062e\u0629 \u0645\u0646\u0647\u0627.</li>\n<li>\u062a\u0635\u062d\u062d \u0623\u064a \u0628\u064a\u0627\u0646\u0627\u062a \u063a\u0644\u0637.</li>\n<li>\u062a\u0637\u0644\u0628 \u062d\u0630\u0641 \u062d\u0633\u0627\u0628\u0643 \u0648\u0628\u064a\u0627\u0646\u0627\u062a\u0643.</li>\n</ul>\n<p>\u0644\u0644\u062a\u0648\u0627\u0635\u0644: <a href=\"tel:01201898518\">01201898518</a> (\u0648\u0627\u062a\u0633\u0627\u0628 \u0645\u062a\u0627\u062d \u0639\u0644\u0649 \u0646\u0641\u0633 \u0627\u0644\u0631\u0642\u0645).</p>\n\n<h2>\u0645\u0644\u0641\u0627\u062a \u062a\u0639\u0631\u064a\u0641 \u0627\u0644\u0627\u0631\u062a\u0628\u0627\u0637 (Cookies)</h2>\n<p>\u0627\u0644\u0645\u0648\u0642\u0639 \u0628\u064a\u0633\u062a\u062e\u062f\u0645 \u062a\u062e\u0632\u064a\u0646 \u0645\u062d\u0644\u064a \u0628\u0633\u064a\u0637 \u0644\u062d\u0641\u0638 \u062c\u0644\u0633\u0629 \u0627\u0644\u062f\u062e\u0648\u0644 \u0648\u0625\u0639\u062f\u0627\u062f\u0627\u062a \u0627\u0644\u0648\u0627\u062c\u0647\u0629\u060c \u0648\u0645\u0644\u0641\u0627\u062a \u0645\u0624\u0642\u062a\u0629 \u0639\u0634\u0627\u0646 \u0627\u0644\u0635\u0641\u062d\u0629 \u062a\u0634\u062a\u063a\u0644 \u0623\u0648\u0641\u0644\u0627\u064a\u0646. \u0645\u0641\u064a\u0634 \u062a\u062a\u0628\u0639 \u0625\u0639\u0644\u0627\u0646\u064a \u0648\u0644\u0627 \u0628\u064a\u0639 \u0644\u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062a\u0635\u0641\u062d.</p>\n\n<h2>\u062a\u062d\u062f\u064a\u062b\u0627\u062a \u0627\u0644\u0633\u064a\u0627\u0633\u0629</h2>\n<p>\u0644\u0648 \u062d\u0635\u0644 \u062a\u063a\u064a\u064a\u0631 \u0641\u064a \u0627\u0644\u0633\u064a\u0627\u0633\u0629\u060c \u0628\u0646\u0646\u0634\u0631 \u0627\u0644\u0646\u0633\u062e\u0629 \u0627\u0644\u062c\u062f\u064a\u062f\u0629 \u0639\u0644\u0649 \u0646\u0641\u0633 \u0627\u0644\u0635\u0641\u062d\u0629 \u0648\u0628\u0646\u062d\u062f\u0651\u062b \u0627\u0644\u062a\u0627\u0631\u064a\u062e \u062a\u062d\u062a.</p>\n<p class=\"muted\">\u0622\u062e\u0631 \u062a\u062d\u062f\u064a\u062b: \u0661\u0669 \u062f\u064a\u0633\u0645\u0628\u0631 \u0662\u0660\u0662\u0666</p>\n<a class=\"back\" href=\"/\">\u0631\u062c\u0648\u0639 \u0644\u0644\u0631\u0626\u064a\u0633\u064a\u0629</a>\n</div></main>\n<footer>\u0644\u0645\u0639\u0629 \u0645\u062f\u064a\u0646\u062a\u064a \u2014 \u0645\u062f\u064a\u0646\u062a\u064a\u060c \u0627\u0644\u0642\u0627\u0647\u0631\u0629</footer>\n</body></html>\n";
var TERMS_HTML = "<!doctype html><html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>\u0627\u0644\u0634\u0631\u0648\u0637 \u0648\u0627\u0644\u0623\u062d\u0643\u0627\u0645 | \u0644\u0645\u0639\u0629 \u0645\u062f\u064a\u0646\u062a\u064a</title><meta name=\"theme-color\" content=\"#07202e\"><style>\n:root{--bg:#07202e;--card:#fff;--ink:#12262f;--muted:#5a6b6b;--accent:#17a9e6}\n*{box-sizing:border-box}\nbody{margin:0;background:linear-gradient(180deg,#07202e 0,#0b2c3d 220px,#f4f7f7 220px);font-family:system-ui,-apple-system,\"Segoe UI\",Tahoma,sans-serif;color:var(--ink);line-height:1.9}\nheader{padding:28px 20px 18px;color:#fff}\nheader h1{margin:0;font-size:22px}\nheader p{margin:6px 0 0;color:#b9d6e3;font-size:14px}\nmain{max-width:760px;margin:0 auto;padding:0 16px 48px}\n.card{background:var(--card);border-radius:18px;padding:24px;box-shadow:0 10px 40px rgba(7,32,46,.10);margin-top:8px}\nh2{font-size:17px;margin:26px 0 8px;color:var(--bg)}\nh2:first-child{margin-top:0}\np,li{font-size:15px;color:#2b3d45}\nul{padding-inline-start:20px;margin:6px 0}\na{color:var(--accent)}\n.muted{color:var(--muted);font-size:13px}\nfooter{text-align:center;color:var(--muted);font-size:13px;padding:8px 16px 40px}\n.back{display:inline-block;margin-top:18px;background:var(--accent);color:#fff;text-decoration:none;padding:11px 20px;border-radius:13px}\n</style></head><body>\n<header><h1>\u0644\u0645\u0639\u0629 \u0645\u062f\u064a\u0646\u062a\u064a</h1><p>\u0627\u0644\u0634\u0631\u0648\u0637 \u0648\u0627\u0644\u0623\u062d\u0643\u0627\u0645</p></header>\n<main><div class=\"card\">\n<h2>\u0646\u0637\u0627\u0642 \u0627\u0644\u062e\u062f\u0645\u0629</h2>\n<p>\u0627\u0644\u062e\u062f\u0645\u0629 \u0645\u062a\u0627\u062d\u0629 \u062f\u0627\u062e\u0644 \u062d\u062f\u0648\u062f \u0645\u062f\u064a\u0646\u0629 \u0645\u062f\u064a\u0646\u062a\u064a \u0641\u0642\u0637. \u0623\u064a \u0639\u0646\u0648\u0627\u0646 \u0623\u0648 \u0645\u0648\u0642\u0639 \u062e\u0627\u0631\u062c \u0627\u0644\u062d\u062f\u0648\u062f \u0645\u0634 \u0628\u0646\u0642\u062f\u0631 \u0646\u0646\u0641\u0630\u0647\u060c \u0648\u0627\u0644\u0645\u0648\u0642\u0639 \u0628\u064a\u0648\u0636\u062d\u0644\u0643 \u062f\u0647 \u0642\u0628\u0644 \u062a\u0623\u0643\u064a\u062f \u0627\u0644\u062d\u062c\u0632.</p>\n\n<h2>\u0627\u0644\u062d\u062c\u0632 \u0648\u0627\u0644\u0645\u064a\u0639\u0627\u062f</h2>\n<ul>\n<li>\u0627\u0644\u062d\u062c\u0632 \u0628\u064a\u062a\u0623\u0643\u062f \u0628\u0639\u062f \u0627\u062e\u062a\u064a\u0627\u0631 \u0627\u0644\u0645\u064a\u0639\u0627\u062f \u0648\u0625\u062f\u062e\u0627\u0644 \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0648\u0627\u0644\u0639\u0646\u0648\u0627\u0646.</li>\n<li>\u0627\u0644\u0645\u064a\u0639\u0627\u062f \u0645\u062d\u062c\u0648\u0632\u0644\u0643 \u0644\u0645\u062f\u0629 \u0645\u062d\u062f\u062f\u0629 \u0623\u062b\u0646\u0627\u0621 \u0625\u062a\u0645\u0627\u0645 \u0627\u0644\u062d\u062c\u0632. \u0644\u0648 \u0627\u0644\u0645\u064a\u0639\u0627\u062f \u0627\u062a\u062d\u062c\u0632 \u0645\u0646 \u062d\u062f \u062a\u0627\u0646\u064a \u0641\u064a \u0646\u0641\u0633 \u0627\u0644\u0644\u062d\u0638\u0629\u060c \u0627\u0644\u0646\u0638\u0627\u0645 \u0628\u064a\u0631\u0641\u0636 \u0627\u0644\u062d\u062c\u0632 \u0627\u0644\u0645\u0643\u0631\u0631 \u0648\u0628\u064a\u0637\u0644\u0628 \u0645\u0646\u0643 \u062a\u062e\u062a\u0627\u0631 \u0645\u064a\u0639\u0627\u062f \u062a\u0627\u0646\u064a.</li>\n<li>\u0645\u0645\u0643\u0646 \u062a\u0623\u062c\u0644 \u0623\u0648 \u062a\u0644\u063a\u064a \u0644\u062d\u062f \u0633\u0627\u0639\u062a\u064a\u0646 \u0642\u0628\u0644 \u0627\u0644\u0645\u064a\u0639\u0627\u062f.</li>\n</ul>\n\n<h2>\u0627\u0644\u0623\u0633\u0639\u0627\u0631 \u0648\u0627\u0644\u062f\u0641\u0639</h2>\n<ul>\n<li>\u0627\u0644\u0633\u0639\u0631 \u0628\u064a\u0638\u0647\u0631 \u0642\u0628\u0644 \u062a\u0623\u0643\u064a\u062f \u0627\u0644\u062d\u062c\u0632 \u0648\u0628\u064a\u0634\u0645\u0644 \u0627\u0644\u062e\u062f\u0645\u0627\u062a \u0627\u0644\u0644\u064a \u0627\u062e\u062a\u0631\u062a\u0647\u0627.</li>\n<li>\u0627\u0644\u062f\u0641\u0639 \u0643\u0627\u0634 \u0644\u0644\u0641\u0646\u064a \u0628\u0639\u062f \u0627\u0646\u062a\u0647\u0627\u0621 \u0627\u0644\u062e\u062f\u0645\u0629\u060c \u0623\u0648 \u0628\u0627\u0644\u0628\u0637\u0627\u0642\u0629 \u0623\u0648\u0646\u0644\u0627\u064a\u0646 \u0645\u0646 \u062e\u0644\u0627\u0644 \u0628\u0648\u0627\u0628\u0629 \u062f\u0641\u0639 \u0645\u0639\u062a\u0645\u062f\u0629.</li>\n<li>\u0641\u064a \u062d\u0627\u0644\u0629 \u0627\u0644\u062f\u0641\u0639 \u0628\u0627\u0644\u0628\u0637\u0627\u0642\u0629\u060c \u0627\u0644\u062d\u062c\u0632 \u0628\u064a\u062a\u0639\u0644\u0651\u0645 \u0645\u062f\u0641\u0648\u0639 \u0628\u0639\u062f \u062a\u0623\u0643\u064a\u062f \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u062f\u0641\u0639 \u0644\u0644\u0639\u0645\u0644\u064a\u0629.</li>\n</ul>\n\n<h2>\u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0648\u0627\u0644\u0645\u0633\u0624\u0648\u0644\u064a\u0629</h2>\n<ul>\n<li>\u0627\u0644\u0641\u0646\u064a \u0628\u064a\u0634\u062a\u063a\u0644 \u0639\u0644\u0649 \u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0641\u064a \u0627\u0644\u0645\u0643\u0627\u0646 \u0627\u0644\u0644\u064a \u062d\u062f\u062f\u062a\u0647\u060c \u0648\u0628\u064a\u062d\u062a\u0627\u062c \u0645\u0633\u0627\u062d\u0629 \u0645\u0646\u0627\u0633\u0628\u0629 \u0648\u0645\u0635\u062f\u0631 \u0645\u064a\u0627\u0647 \u0648\u0643\u0647\u0631\u0628\u0627\u0621 \u0644\u0648 \u0627\u0644\u062e\u062f\u0645\u0629 \u0628\u062a\u0637\u0644\u0628 \u062f\u0647.</li>\n<li>\u0644\u0627\u0632\u0645 \u062a\u0648\u0636\u062d \u0623\u064a \u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0639\u0644\u0649 \u062d\u0627\u0644\u0629 \u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0642\u0628\u0644 \u0628\u062f\u0621 \u0627\u0644\u0634\u063a\u0644 (\u062e\u062f\u0648\u0634\u060c \u062a\u0634\u0642\u0642\u0627\u062a\u060c \u0645\u0634\u0627\u0643\u0644 \u0633\u0627\u0628\u0642\u0629).</li>\n<li>\u0625\u062d\u0646\u0627 \u0645\u0634 \u0645\u0633\u0624\u0648\u0644\u064a\u0646 \u0639\u0646 \u0623\u064a \u0623\u063a\u0631\u0627\u0636 \u0634\u062e\u0635\u064a\u0629 \u0633\u0627\u064a\u0628\u0647\u0627 \u062c\u0648\u0647 \u0627\u0644\u0639\u0631\u0628\u064a\u0629.</li>\n</ul>\n\n<h2>\u0627\u0644\u0625\u0644\u063a\u0627\u0621 \u0648\u0639\u062f\u0645 \u0627\u0644\u062d\u0636\u0648\u0631</h2>\n<p>\u0644\u0648 \u0627\u0644\u0641\u0646\u064a \u0648\u0635\u0644 \u0648\u0627\u0644\u0645\u0643\u0627\u0646 \u0645\u0642\u0641\u0648\u0644 \u0623\u0648 \u0645\u0641\u064a\u0634 \u0631\u062f \u0639\u0644\u0649 \u0627\u0644\u062a\u0644\u064a\u0641\u0648\u0646 \u0644\u0645\u062f\u0629 \u0645\u0639\u0642\u0648\u0644\u0629\u060c \u0627\u0644\u062d\u062c\u0632 \u0628\u064a\u062a\u0644\u063a\u064a \u0648\u0628\u064a\u062a\u062d\u0633\u0628 \u0643\u0632\u064a\u0627\u0631\u0629 \u0641\u0627\u0634\u0644\u0629. \u0628\u0646\u062d\u0627\u0648\u0644 \u0646\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0627\u0643 \u0623\u0643\u062a\u0631 \u0645\u0646 \u0645\u0631\u0629 \u0642\u0628\u0644 \u0643\u062f\u0647.</p>\n\n<h2>\u0627\u0644\u062a\u0639\u062f\u064a\u0644 \u0639\u0644\u0649 \u0627\u0644\u0634\u0631\u0648\u0637</h2>\n<p>\u0645\u0645\u0643\u0646 \u0646\u062d\u062f\u0651\u062b \u0627\u0644\u0634\u0631\u0648\u0637 \u0645\u0646 \u0648\u0642\u062a \u0644\u0644\u062a\u0627\u0646\u064a\u060c \u0648\u0627\u0644\u0646\u0633\u062e\u0629 \u0627\u0644\u0645\u0646\u0634\u0648\u0631\u0629 \u0639\u0644\u0649 \u0627\u0644\u0635\u0641\u062d\u0629 \u062f\u064a \u0647\u064a \u0627\u0644\u0633\u0627\u0631\u064a\u0629.</p>\n<p class=\"muted\">\u0622\u062e\u0631 \u062a\u062d\u062f\u064a\u062b: \u0661\u0669 \u062f\u064a\u0633\u0645\u0628\u0631 \u0662\u0660\u0662\u0666 \u2014 \u0644\u0644\u062a\u0648\u0627\u0635\u0644: 01201898518</p>\n<a class=\"back\" href=\"/\">\u0631\u062c\u0648\u0639 \u0644\u0644\u0631\u0626\u064a\u0633\u064a\u0629</a>\n</div></main>\n<footer>\u0644\u0645\u0639\u0629 \u0645\u062f\u064a\u0646\u062a\u064a \u2014 \u0645\u062f\u064a\u0646\u062a\u064a\u060c \u0627\u0644\u0642\u0627\u0647\u0631\u0629</footer>\n</body></html>\n";
var worker_default = {
  async fetch(request, env2, ctx) {
    const g = globalThis;
    g.Deno = { env: { get: /* @__PURE__ */ __name((k) => env2[k] ?? void 0, "get") } };
    if (typeof g.process === "undefined") g.process = { env: {} };
    for (const k of Object.keys(env2)) {
      try {
        g.process.env[k] = env2[k];
      } catch {
      }
    }
    const url = new URL(request.url);
    if ((request.method === "GET" || request.method === "HEAD") && (url.pathname === "/privacy" || url.pathname === "/privacy.html")) {
      return harden(new Response(PRIVACY_HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=600" } }));
    }
    if ((request.method === "GET" || request.method === "HEAD") && (url.pathname === "/terms" || url.pathname === "/terms.html")) {
      return harden(new Response(TERMS_HTML, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=600" } }));
    }
    if (/\.workers\.dev$/.test(url.hostname) && url.hostname !== "lamaa-carwash.pages.dev") {
      return Response.redirect("https://lamaa-carwash.pages.dev" + url.pathname + url.search, 301);
    }
    const adminOrigin = /^(?:[a-z0-9-]+\.)?(?:lamaa-admin|admin-lamaa|lamaa-adm)\.pages\.dev$/.test(url.hostname);
    if (request.method === "GET" || request.method === "HEAD") {
      const alias = adminOrigin && ["/", "/admin", "/admin/"].includes(url.pathname) ? "/admin.html" : url.pathname === "/" ? "/index.html" : url.pathname === "/admin" ? "/admin.html" : url.pathname === "/favicon.ico" ? (adminOrigin ? "/img/admin-favicon-48.png" : "/img/favicon.ico") : (url.pathname === "/install" || url.pathname === "/install/" || (adminOrigin && url.pathname === "/install.html")) ? (adminOrigin ? "/admin-install.html" : "/install.html") : url.pathname;
      if (CDN_ASSETS.has(alias)) {
        const assetUrl = new URL(request.url);
        assetUrl.pathname = alias;
        const assetHeaders = new Headers();
        for (const name of ["accept-encoding", "range", "if-range", "if-none-match", "if-modified-since"]) {
          if (request.headers.has(name)) assetHeaders.set(name, request.headers.get(name));
        }
        let asset;
        try { asset = await env2.ASSETS.fetch(new Request(assetUrl, { method: request.method, headers: assetHeaders })); }
        catch (_) { return harden(new Response("Static asset service temporarily unavailable", { status: 503, headers: { "cache-control": "no-store" } })); }
        if (!asset.ok && asset.status !== 304) return harden(asset);
        const headers = new Headers(asset.headers);
        const versioned = url.searchParams.has("v") && /\.(js|css)$/.test(alias);
        const vendor = alias.startsWith("/img/") || alias.startsWith("/vendor/");
        headers.set("cache-control", versioned ? "public, max-age=31536000, immutable" : vendor ? "public, max-age=86400, stale-while-revalidate=604800" : "no-cache, must-revalidate");
        headers.set("x-lamaa-asset-source", "pages-assets");
        return harden(new Response(request.method === "HEAD" ? null : asset.body, { status: asset.status, headers }));
      }
      const f = STATIC[alias];
      if (f) {
        const isAsset = url.pathname.startsWith("/img/") || url.pathname.startsWith("/vendor/");
        const versioned = url.searchParams.has("v") && /\.(js|css)$/.test(url.pathname);
        const cache = versioned ? "public, max-age=31536000, immutable" : isAsset ? "public, max-age=86400, stale-while-revalidate=604800" : "no-cache, must-revalidate";
        const h = { "content-type": f.t, "cache-control": cache };
        if (f.z) h["content-encoding"] = "gzip";
        return harden(new Response(request.method === "HEAD" ? null : Uint8Array.from(atob(f.b), (c) => c.charCodeAt(0)), { headers: h }));
      }
    }
    try {
      return harden(await app.handle(request));
    } catch (e) {
      if (url.pathname.startsWith("/api/")) return new Response(JSON.stringify({ error: "\u062D\u0635\u0644\u062A \u0645\u0634\u0643\u0644\u0629 \u0639\u0646\u062F\u0646\u0627\u060C \u062C\u0631\u0628 \u062A\u0627\u0646\u064A \u0628\u0639\u062F \u0634\u0648\u064A\u0629" }), { status: 500, headers: { "content-type": "application/json" } });
      return harden(new Response('<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>\u0644\u0645\u0639\u0629 \u0645\u062F\u064A\u0646\u062A\u064A</title><body style="font-family:system-ui,sans-serif;background:#f4f7f7;margin:0;display:flex;min-height:100vh;align-items:center;justify-content:center;padding:24px"><div style="max-width:420px;background:#fff;border-radius:20px;padding:28px;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.08)"><h1 style="font-size:20px;margin:0 0 10px">\u062D\u0635\u0644\u062A \u0645\u0634\u0643\u0644\u0629 \u0635\u063A\u064A\u0631\u0629</h1><p style="color:#5a6b6b;line-height:1.8;margin:0 0 18px">\u062C\u0631\u0628 \u062A\u0639\u0645\u0644 \u062A\u062D\u062F\u064A\u062B \u0644\u0644\u0635\u0641\u062D\u0629\u060C \u0648\u0644\u0648 \u0627\u0644\u0645\u0634\u0643\u0644\u0629 \u0641\u0636\u0644\u062A \u0643\u0644\u0645\u0646\u0627 \u0639\u0644\u0649 \u0648\u0627\u062A\u0633\u0627\u0628.</p><a href="/" style="display:inline-block;background:#17a9e6;color:#fff;text-decoration:none;padding:12px 22px;border-radius:14px">\u0631\u062C\u0648\u0639 \u0644\u0644\u0631\u0626\u064A\u0633\u064A\u0629</a></div></body></html>', { status: 500, headers: { "content-type": "text/html; charset=utf-8" } }));
    }
  },
  async scheduled(event, env2, ctx) {
    const g = globalThis;
    g.Deno = { env: { get: /* @__PURE__ */ __name((k) => env2[k] ?? void 0, "get") } };
    if (typeof g.process === "undefined") g.process = { env: {} };
    for (const k of Object.keys(env2)) {
      try {
        g.process.env[k] = env2[k];
      } catch {
      }
    }
    const hour = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Cairo", hour: "2-digit", hour12: false }).format(/* @__PURE__ */ new Date()));
    if (hour !== 0) return;
    ctx.waitUntil(runDailyExport().catch(() => {
    }));
  }
};
export {
  worker_default as default
};
/*! Bundled license information:

@neondatabase/serverless/index.mjs:
  (*! Bundled license information:
  
  ieee754/index.js:
    (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)
  
  buffer/index.js:
    (*!
     * The buffer module from node.js, for the browser.
     *
     * @author   Feross Aboukhadijeh <https://feross.org>
     * @license  MIT
     *)
  *)
*/
//# sourceMappingURL=worker.js.map
