"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
self["webpackHotUpdatehome"]("webpack",{},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ /* webpack/runtime/getFullHash */
/******/ !function() {
/******/ 	__webpack_require__.h = function() { return "451c3666c6b01ce1"; }
/******/ }();
/******/ 
/******/ /* webpack/runtime/sharing */
/******/ !function() {
/******/ 	__webpack_require__.S = {};
/******/ 	var initPromises = {};
/******/ 	var initTokens = {};
/******/ 	__webpack_require__.I = function(name, initScope) {
/******/ 		if(!initScope) initScope = [];
/******/ 		// handling circular init calls
/******/ 		var initToken = initTokens[name];
/******/ 		if(!initToken) initToken = initTokens[name] = {};
/******/ 		if(initScope.indexOf(initToken) >= 0) return;
/******/ 		initScope.push(initToken);
/******/ 		// only runs once
/******/ 		if(initPromises[name]) return initPromises[name];
/******/ 		// creates a new share scope if needed
/******/ 		if(!__webpack_require__.o(__webpack_require__.S, name)) __webpack_require__.S[name] = {};
/******/ 		// runs all init snippets from all modules reachable
/******/ 		var scope = __webpack_require__.S[name];
/******/ 		var warn = function(msg) {
/******/ 			if (typeof console !== "undefined" && console.warn) console.warn(msg);
/******/ 		};
/******/ 		var uniqueName = "home";
/******/ 		var register = function(name, version, factory, eager) {
/******/ 			var versions = scope[name] = scope[name] || {};
/******/ 			var activeVersion = versions[version];
/******/ 			if(!activeVersion || (!activeVersion.loaded && (!eager != !activeVersion.eager ? eager : uniqueName > activeVersion.from))) versions[version] = { get: factory, from: uniqueName, eager: !!eager };
/******/ 		};
/******/ 		var initExternal = function(id) {
/******/ 			var handleError = function(err) { warn("Initialization of sharing external failed: " + err); };
/******/ 			try {
/******/ 				var module = __webpack_require__(id);
/******/ 				if(!module) return;
/******/ 				var initFn = function(module) { return module && module.init && module.init(__webpack_require__.S[name], initScope); }
/******/ 				if(module.then) return promises.push(module.then(initFn, handleError));
/******/ 				var initResult = initFn(module);
/******/ 				if(initResult && initResult.then) return promises.push(initResult['catch'](handleError));
/******/ 			} catch(err) { handleError(err); }
/******/ 		}
/******/ 		var promises = [];
/******/ 		switch(name) {
/******/ 			case "default": {
/******/ 				register("axios", "1.13.2", function() { return __webpack_require__.e("node_modules_axios_index_js-_70bb1").then(function() { return function() { return __webpack_require__(/*! ./node_modules/axios/index.js */ "./node_modules/axios/index.js"); }; }); });
/******/ 				register("axios", "1.13.2", function() { return __webpack_require__.e("host_node_modules_axios_index_js-_14cc1").then(function() { return function() { return __webpack_require__(/*! ../host/node_modules/axios/index.js */ "../host/node_modules/axios/index.js"); }; }); });
/******/ 				register("next/dynamic", "14.2.32", function() { return __webpack_require__.e("node_modules_next_dynamic_js-_73d41").then(function() { return function() { return __webpack_require__(/*! ./node_modules/next/dynamic.js */ "./node_modules/next/dynamic.js"); }; }); });
/******/ 				register("next/head", "14.2.32", function() { return __webpack_require__.e("node_modules_next_head_js-_88490").then(function() { return function() { return __webpack_require__(/*! ./node_modules/next/head.js */ "./node_modules/next/head.js"); }; }); });
/******/ 				register("next/image", "14.2.32", function() { return __webpack_require__.e("node_modules_next_image_js-_05351").then(function() { return function() { return __webpack_require__(/*! ./node_modules/next/image.js */ "./node_modules/next/image.js"); }; }); });
/******/ 				register("next/link", "14.2.32", function() { return __webpack_require__.e("node_modules_next_link_js-_75b31").then(function() { return function() { return __webpack_require__(/*! ./node_modules/next/link.js */ "./node_modules/next/link.js"); }; }); });
/******/ 				register("next/router", "14.2.32", function() { return __webpack_require__.e("node_modules_next_router_js-_1bb61").then(function() { return function() { return __webpack_require__(/*! ./node_modules/next/router.js */ "./node_modules/next/router.js"); }; }); });
/******/ 				register("next/script", "14.2.32", function() { return __webpack_require__.e("node_modules_next_script_js-_e4ba0").then(function() { return function() { return __webpack_require__(/*! ./node_modules/next/script.js */ "./node_modules/next/script.js"); }; }); });
/******/ 				register("react-dom/client", "18.3.1", function() { return __webpack_require__.e("node_modules_react-dom_client_js-_af810").then(function() { return function() { return __webpack_require__(/*! ./node_modules/react-dom/client.js */ "./node_modules/react-dom/client.js"); }; }); });
/******/ 				register("react-dom", "18.3.1", function() { return __webpack_require__.e("node_modules_react-dom_index_js").then(function() { return function() { return __webpack_require__(/*! ./node_modules/react-dom/index.js */ "./node_modules/react-dom/index.js"); }; }); });
/******/ 				register("react/jsx-dev-runtime", "18.3.1", function() { return __webpack_require__.e("node_modules_react_jsx-dev-runtime_js-_57771").then(function() { return function() { return __webpack_require__(/*! ./node_modules/react/jsx-dev-runtime.js */ "./node_modules/react/jsx-dev-runtime.js"); }; }); });
/******/ 				register("react/jsx-runtime", "18.3.1", function() { return __webpack_require__.e("node_modules_react_jsx-runtime_js-_34d01").then(function() { return function() { return __webpack_require__(/*! ./node_modules/react/jsx-runtime.js */ "./node_modules/react/jsx-runtime.js"); }; }); });
/******/ 				register("react/jsx-runtime", "18.3.1", function() { return __webpack_require__.e("host_node_modules_react_jsx-runtime_js-_b3121").then(function() { return function() { return __webpack_require__(/*! ../host/node_modules/react/jsx-runtime.js */ "../host/node_modules/react/jsx-runtime.js"); }; }); });
/******/ 				register("react", "18.3.1", function() { return __webpack_require__.e("node_modules_react_index_js").then(function() { return function() { return __webpack_require__(/*! ./node_modules/react/index.js */ "./node_modules/react/index.js"); }; }); });
/******/ 				register("react", "18.3.1", function() { return __webpack_require__.e("host_node_modules_react_index_js").then(function() { return function() { return __webpack_require__(/*! ../host/node_modules/react/index.js */ "../host/node_modules/react/index.js"); }; }); });
/******/ 				register("styled-jsx/style", "5.1.1", function() { return __webpack_require__.e("node_modules_styled-jsx_style_js-_58910").then(function() { return function() { return __webpack_require__(/*! ./node_modules/styled-jsx/style.js */ "./node_modules/styled-jsx/style.js"); }; }); });
/******/ 				register("styled-jsx", "5.1.1", function() { return __webpack_require__.e("node_modules_styled-jsx_index_js-_0bdb0").then(function() { return function() { return __webpack_require__(/*! ./node_modules/styled-jsx/index.js */ "./node_modules/styled-jsx/index.js"); }; }); });
/******/ 				initExternal("webpack/container/reference/Host");
/******/ 			}
/******/ 			break;
/******/ 		}
/******/ 		if(!promises.length) return initPromises[name] = 1;
/******/ 		return initPromises[name] = Promise.all(promises).then(function() { return initPromises[name] = 1; });
/******/ 	};
/******/ }();
/******/ 
/******/ /* webpack/runtime/sharing */
/******/ !function() {
/******/ 	__webpack_require__.federation.initOptions.shared = {	"axios": [{	version: "1.13.2",
/******/ 			get: function() { return __webpack_require__.e("node_modules_axios_index_js-_70bb1").then(function() { return function() { return __webpack_require__(/*! ./node_modules/axios/index.js */ "./node_modules/axios/index.js"); }; }); },
/******/ 			scope: ["default"],
/******/ 			shareConfig: {"eager":false,"requiredVersion":"^1.12.2","singleton":true,"layer":null}},],	"next/dynamic": [{	version: "14.2.32",
/******/ 			get: function() { return __webpack_require__.e("node_modules_next_dynamic_js-_73d41").then(function() { return function() { return __webpack_require__(/*! ./node_modules/next/dynamic.js */ "./node_modules/next/dynamic.js"); }; }); },
/******/ 			scope: ["default"],
/******/ 			shareConfig: {"eager":false,"singleton":true,"layer":null}},],	"next/head": [{	version: "14.2.32",
/******/ 			get: function() { return __webpack_require__.e("node_modules_next_head_js-_88490").then(function() { return function() { return __webpack_require__(/*! ./node_modules/next/head.js */ "./node_modules/next/head.js"); }; }); },
/******/ 			scope: ["default"],
/******/ 			shareConfig: {"eager":false,"singleton":true,"layer":null}},],	"next/image": [{	version: "14.2.32",
/******/ 			get: function() { return __webpack_require__.e("node_modules_next_image_js-_05351").then(function() { return function() { return __webpack_require__(/*! ./node_modules/next/image.js */ "./node_modules/next/image.js"); }; }); },
/******/ 			scope: ["default"],
/******/ 			shareConfig: {"eager":false,"singleton":true,"layer":null}},],	"next/link": [{	version: "14.2.32",
/******/ 			get: function() { return __webpack_require__.e("node_modules_next_link_js-_75b31").then(function() { return function() { return __webpack_require__(/*! ./node_modules/next/link.js */ "./node_modules/next/link.js"); }; }); },
/******/ 			scope: ["default"],
/******/ 			shareConfig: {"eager":false,"singleton":true,"layer":null}},],	"next/router": [{	version: "14.2.32",
/******/ 			get: function() { return __webpack_require__.e("node_modules_next_router_js-_1bb61").then(function() { return function() { return __webpack_require__(/*! ./node_modules/next/router.js */ "./node_modules/next/router.js"); }; }); },
/******/ 			scope: ["default"],
/******/ 			shareConfig: {"eager":false,"requiredVersion":false,"singleton":true,"layer":null}},],	"next/script": [{	version: "14.2.32",
/******/ 			get: function() { return __webpack_require__.e("node_modules_next_script_js-_e4ba0").then(function() { return function() { return __webpack_require__(/*! ./node_modules/next/script.js */ "./node_modules/next/script.js"); }; }); },
/******/ 			scope: ["default"],
/******/ 			shareConfig: {"eager":false,"singleton":true,"layer":null}},],	"react-dom/client": [{	version: "18.3.1",
/******/ 			get: function() { return __webpack_require__.e("node_modules_react-dom_client_js-_af810").then(function() { return function() { return __webpack_require__(/*! ./node_modules/react-dom/client.js */ "./node_modules/react-dom/client.js"); }; }); },
/******/ 			scope: ["default"],
/******/ 			shareConfig: {"eager":false,"requiredVersion":false,"singleton":true,"layer":null}},],	"react-dom": [{	version: "18.3.1",
/******/ 			get: function() { return __webpack_require__.e("node_modules_react-dom_index_js").then(function() { return function() { return __webpack_require__(/*! ./node_modules/react-dom/index.js */ "./node_modules/react-dom/index.js"); }; }); },
/******/ 			scope: ["default"],
/******/ 			shareConfig: {"eager":false,"requiredVersion":false,"singleton":true,"layer":null}},],	"react/jsx-dev-runtime": [{	version: "18.3.1",
/******/ 			get: function() { return __webpack_require__.e("node_modules_react_jsx-dev-runtime_js-_57771").then(function() { return function() { return __webpack_require__(/*! ./node_modules/react/jsx-dev-runtime.js */ "./node_modules/react/jsx-dev-runtime.js"); }; }); },
/******/ 			scope: ["default"],
/******/ 			shareConfig: {"eager":false,"requiredVersion":false,"singleton":true,"layer":null}},],	"react/jsx-runtime": [{	version: "18.3.1",
/******/ 			get: function() { return __webpack_require__.e("node_modules_react_jsx-runtime_js-_34d01").then(function() { return function() { return __webpack_require__(/*! ./node_modules/react/jsx-runtime.js */ "./node_modules/react/jsx-runtime.js"); }; }); },
/******/ 			scope: ["default"],
/******/ 			shareConfig: {"eager":false,"requiredVersion":false,"singleton":true,"layer":null}},],	"react": [{	version: "18.3.1",
/******/ 			get: function() { return __webpack_require__.e("node_modules_react_index_js").then(function() { return function() { return __webpack_require__(/*! ./node_modules/react/index.js */ "./node_modules/react/index.js"); }; }); },
/******/ 			scope: ["default"],
/******/ 			shareConfig: {"eager":false,"requiredVersion":false,"singleton":true,"layer":null}},],	"styled-jsx/style": [{	version: "5.1.1",
/******/ 			get: function() { return __webpack_require__.e("node_modules_styled-jsx_style_js-_58910").then(function() { return function() { return __webpack_require__(/*! ./node_modules/styled-jsx/style.js */ "./node_modules/styled-jsx/style.js"); }; }); },
/******/ 			scope: ["default"],
/******/ 			shareConfig: {"eager":false,"requiredVersion":"^5.1.1","singleton":true,"layer":null}},],	"styled-jsx": [{	version: "5.1.1",
/******/ 			get: function() { return __webpack_require__.e("node_modules_styled-jsx_index_js-_0bdb0").then(function() { return function() { return __webpack_require__(/*! ./node_modules/styled-jsx/index.js */ "./node_modules/styled-jsx/index.js"); }; }); },
/******/ 			scope: ["default"],
/******/ 			shareConfig: {"eager":false,"requiredVersion":"^5.1.1","singleton":true,"layer":null}},],}
/******/ 	__webpack_require__.S = {};
/******/ 	var initPromises = {};
/******/ 	var initTokens = {};
/******/ 	__webpack_require__.I = function(name, initScope) {
/******/ 		return __webpack_require__.federation.bundlerRuntime.I({	shareScopeName: name,
/******/ 			webpackRequire: __webpack_require__,
/******/ 			initPromises: initPromises,
/******/ 			initTokens: initTokens,
/******/ 			initScope: initScope,
/******/ 		})
/******/ 	};
/******/ }();
/******/ 
/******/ /* webpack/runtime/consumes */
/******/ !function() {
/******/ 	var installedModules = {};
/******/ 	var moduleToHandlerMapping = {
/******/ 		"webpack/sharing/consume/default/next/head/next/head": {
/******/ 			getter: function() { return __webpack_require__.e("node_modules_next_head_js-_88491").then(function() { return function() { return __webpack_require__(/*! next/head */ "./node_modules/next/head.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": "^12 || ^13 || ^14 || ^15",
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "next/head",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/next/router/next/router": {
/******/ 			getter: function() { return __webpack_require__.e("node_modules_next_router_js-_1bb60").then(function() { return function() { return __webpack_require__(/*! next/router */ "./node_modules/next/router.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": false,
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "next/router",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/next/link/next/link?3e61": {
/******/ 			getter: function() { return __webpack_require__.e("node_modules_next_link_js-_75b32").then(function() { return function() { return __webpack_require__(/*! next/link */ "./node_modules/next/link.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": "^12 || ^13 || ^14 || ^15",
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "next/link",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/next/script/next/script": {
/******/ 			getter: function() { return __webpack_require__.e("node_modules_next_script_js-_e4ba1").then(function() { return function() { return __webpack_require__(/*! next/script */ "./node_modules/next/script.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": "^12 || ^13 || ^14 || ^15",
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "next/script",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/next/image/next/image?03af": {
/******/ 			getter: function() { return __webpack_require__.e("node_modules_next_image_js-_05352").then(function() { return function() { return __webpack_require__(/*! next/image */ "./node_modules/next/image.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": "^12 || ^13 || ^14 || ^15",
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "next/image",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/next/dynamic/next/dynamic?3963": {
/******/ 			getter: function() { return __webpack_require__.e("node_modules_next_dynamic_js-_73d42").then(function() { return function() { return __webpack_require__(/*! next/dynamic */ "./node_modules/next/dynamic.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": "^12 || ^13 || ^14 || ^15",
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "next/dynamic",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/react/jsx-runtime/react/jsx-runtime?fbcb": {
/******/ 			getter: function() { return __webpack_require__.e("node_modules_react_jsx-runtime_js-_34d00").then(function() { return function() { return __webpack_require__(/*! react/jsx-runtime */ "./node_modules/react/jsx-runtime.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": false,
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "react/jsx-runtime",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/react/react?47d3": {
/******/ 			getter: function() { return __webpack_require__.e("node_modules_react_index_js").then(function() { return function() { return __webpack_require__(/*! react */ "./node_modules/react/index.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": false,
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "react",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/styled-jsx/styled-jsx": {
/******/ 			getter: function() { return __webpack_require__.e("node_modules_styled-jsx_index_js-_0bdb1").then(function() { return function() { return __webpack_require__(/*! styled-jsx */ "./node_modules/styled-jsx/index.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": "^5.1.1",
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "styled-jsx",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/styled-jsx/style/styled-jsx/style": {
/******/ 			getter: function() { return __webpack_require__.e("node_modules_styled-jsx_style_js-_58911").then(function() { return function() { return __webpack_require__(/*! styled-jsx/style */ "./node_modules/styled-jsx/style.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": "^5.1.1",
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "styled-jsx/style",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/react-dom/client/react-dom/client": {
/******/ 			getter: function() { return __webpack_require__.e("node_modules_react-dom_client_js-_af811").then(function() { return function() { return __webpack_require__(/*! react-dom/client */ "./node_modules/react-dom/client.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": false,
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "react-dom/client",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/react-dom/react-dom": {
/******/ 			getter: function() { return __webpack_require__.e("node_modules_react-dom_index_js").then(function() { return function() { return __webpack_require__(/*! react-dom */ "./node_modules/react-dom/index.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": false,
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "react-dom",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/react/jsx-dev-runtime/react/jsx-dev-runtime": {
/******/ 			getter: function() { return __webpack_require__.e("node_modules_react_jsx-dev-runtime_js-_57770").then(function() { return function() { return __webpack_require__(/*! react/jsx-dev-runtime */ "./node_modules/react/jsx-dev-runtime.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": false,
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "react/jsx-dev-runtime",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/axios/axios?0124": {
/******/ 			getter: function() { return __webpack_require__.e("node_modules_axios_index_js-_70bb0").then(function() { return function() { return __webpack_require__(/*! axios */ "./node_modules/axios/index.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": "^1.12.2",
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "axios",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/react/react?7252": {
/******/ 			getter: function() { return __webpack_require__.e("host_node_modules_react_index_js").then(function() { return function() { return __webpack_require__(/*! react */ "../host/node_modules/react/index.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": false,
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "react",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/next/dynamic/next/dynamic?ce9c": {
/******/ 			getter: function() { return __webpack_require__.e("node_modules_next_dynamic_js-_73d40").then(function() { return function() { return __webpack_require__(/*! next/dynamic */ "./node_modules/next/dynamic.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": "14.2.32",
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "next/dynamic",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/next/link/next/link?4ee4": {
/******/ 			getter: function() { return __webpack_require__.e("node_modules_next_link_js-_75b30").then(function() { return function() { return __webpack_require__(/*! next/link */ "./node_modules/next/link.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": "14.2.32",
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "next/link",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/axios/axios?c7b4": {
/******/ 			getter: function() { return __webpack_require__.e("host_node_modules_axios_index_js-_14cc0").then(function() { return function() { return __webpack_require__(/*! axios */ "../host/node_modules/axios/index.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": "^1.12.2",
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "axios",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/react/jsx-runtime/react/jsx-runtime?3a9a": {
/******/ 			getter: function() { return __webpack_require__.e("host_node_modules_react_jsx-runtime_js-_b3120").then(function() { return function() { return __webpack_require__(/*! react/jsx-runtime */ "../host/node_modules/react/jsx-runtime.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": false,
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "react/jsx-runtime",
/******/ 		},
/******/ 		"webpack/sharing/consume/default/next/image/next/image?31d5": {
/******/ 			getter: function() { return __webpack_require__.e("node_modules_next_image_js-_05350").then(function() { return function() { return __webpack_require__(/*! next/image */ "./node_modules/next/image.js"); }; }); },
/******/ 			shareInfo: {
/******/ 				shareConfig: {
/******/ 				  "fixedDependencies": false,
/******/ 				  "requiredVersion": "14.2.32",
/******/ 				  "strictVersion": false,
/******/ 				  "singleton": true,
/******/ 				  "eager": false
/******/ 				},
/******/ 				scope: ["default"],
/******/ 			},
/******/ 			shareKey: "next/image",
/******/ 		}
/******/ 	};
/******/ 	var initialConsumes = ["webpack/sharing/consume/default/next/head/next/head","webpack/sharing/consume/default/next/router/next/router","webpack/sharing/consume/default/next/link/next/link?3e61","webpack/sharing/consume/default/next/script/next/script","webpack/sharing/consume/default/next/image/next/image?03af","webpack/sharing/consume/default/next/dynamic/next/dynamic?3963","webpack/sharing/consume/default/react/jsx-runtime/react/jsx-runtime?fbcb","webpack/sharing/consume/default/react/react?47d3","webpack/sharing/consume/default/styled-jsx/styled-jsx","webpack/sharing/consume/default/styled-jsx/style/styled-jsx/style","webpack/sharing/consume/default/react/jsx-runtime/react/jsx-runtime?fbcb","webpack/sharing/consume/default/react/react?47d3","webpack/sharing/consume/default/react-dom/client/react-dom/client","webpack/sharing/consume/default/react-dom/react-dom","webpack/sharing/consume/default/react/jsx-dev-runtime/react/jsx-dev-runtime"];
/******/ 	__webpack_require__.federation.installInitialConsumes = function() { return __webpack_require__.federation.bundlerRuntime.installInitialConsumes({
/******/ 		initialConsumes: initialConsumes,
/******/ 		installedModules:installedModules,
/******/ 		moduleToHandlerMapping:moduleToHandlerMapping,
/******/ 		webpackRequire: __webpack_require__
/******/ 	}); }
/******/ 	var chunkMapping = {
/******/ 		"noop": [
/******/ 			"webpack/sharing/consume/default/next/head/next/head",
/******/ 			"webpack/sharing/consume/default/next/router/next/router",
/******/ 			"webpack/sharing/consume/default/next/link/next/link?3e61",
/******/ 			"webpack/sharing/consume/default/next/script/next/script",
/******/ 			"webpack/sharing/consume/default/next/image/next/image?03af",
/******/ 			"webpack/sharing/consume/default/next/dynamic/next/dynamic?3963",
/******/ 			"webpack/sharing/consume/default/react/jsx-runtime/react/jsx-runtime?fbcb",
/******/ 			"webpack/sharing/consume/default/react/react?47d3",
/******/ 			"webpack/sharing/consume/default/styled-jsx/styled-jsx",
/******/ 			"webpack/sharing/consume/default/styled-jsx/style/styled-jsx/style"
/******/ 		],
/******/ 		"main": [
/******/ 			"webpack/sharing/consume/default/react/jsx-runtime/react/jsx-runtime?fbcb",
/******/ 			"webpack/sharing/consume/default/react/react?47d3",
/******/ 			"webpack/sharing/consume/default/react-dom/client/react-dom/client",
/******/ 			"webpack/sharing/consume/default/react-dom/react-dom"
/******/ 		],
/******/ 		"node_modules_next_router_js-_1bb60": [
/******/ 			"webpack/sharing/consume/default/react-dom/react-dom"
/******/ 		],
/******/ 		"node_modules_next_script_js-_e4ba1": [
/******/ 			"webpack/sharing/consume/default/react-dom/react-dom"
/******/ 		],
/******/ 		"node_modules_next_image_js-_05352": [
/******/ 			"webpack/sharing/consume/default/react-dom/react-dom"
/******/ 		],
/******/ 		"__federation_expose_BookEyeExam": [
/******/ 			"webpack/sharing/consume/default/react/jsx-dev-runtime/react/jsx-dev-runtime",
/******/ 			"webpack/sharing/consume/default/react/react?47d3",
/******/ 			"webpack/sharing/consume/default/next/router/next/router",
/******/ 			"webpack/sharing/consume/default/react/jsx-runtime/react/jsx-runtime?fbcb",
/******/ 			"webpack/sharing/consume/default/react-dom/react-dom",
/******/ 			"webpack/sharing/consume/default/axios/axios?0124",
/******/ 			"webpack/sharing/consume/default/react/react?7252",
/******/ 			"webpack/sharing/consume/default/next/dynamic/next/dynamic?ce9c",
/******/ 			"webpack/sharing/consume/default/next/link/next/link?4ee4",
/******/ 			"webpack/sharing/consume/default/axios/axios?c7b4",
/******/ 			"webpack/sharing/consume/default/react/jsx-runtime/react/jsx-runtime?3a9a",
/******/ 			"webpack/sharing/consume/default/next/image/next/image?31d5"
/******/ 		],
/******/ 		"node_modules_next_dynamic_js-_73d41": [
/******/ 			"webpack/sharing/consume/default/react/jsx-runtime/react/jsx-runtime?fbcb",
/******/ 			"webpack/sharing/consume/default/react/react?47d3"
/******/ 		],
/******/ 		"node_modules_next_head_js-_88490": [
/******/ 			"webpack/sharing/consume/default/react/jsx-runtime/react/jsx-runtime?fbcb",
/******/ 			"webpack/sharing/consume/default/react/react?47d3"
/******/ 		],
/******/ 		"node_modules_next_image_js-_05351": [
/******/ 			"webpack/sharing/consume/default/react-dom/react-dom",
/******/ 			"webpack/sharing/consume/default/react/jsx-runtime/react/jsx-runtime?fbcb",
/******/ 			"webpack/sharing/consume/default/react/react?47d3"
/******/ 		],
/******/ 		"node_modules_next_link_js-_75b31": [
/******/ 			"webpack/sharing/consume/default/react/jsx-runtime/react/jsx-runtime?fbcb",
/******/ 			"webpack/sharing/consume/default/react/react?47d3"
/******/ 		],
/******/ 		"node_modules_next_router_js-_1bb61": [
/******/ 			"webpack/sharing/consume/default/react-dom/react-dom",
/******/ 			"webpack/sharing/consume/default/react/jsx-runtime/react/jsx-runtime?fbcb",
/******/ 			"webpack/sharing/consume/default/react/react?47d3"
/******/ 		],
/******/ 		"node_modules_next_script_js-_e4ba0": [
/******/ 			"webpack/sharing/consume/default/react/jsx-runtime/react/jsx-runtime?fbcb",
/******/ 			"webpack/sharing/consume/default/react-dom/react-dom",
/******/ 			"webpack/sharing/consume/default/react/react?47d3"
/******/ 		],
/******/ 		"node_modules_react-dom_client_js-_af810": [
/******/ 			"webpack/sharing/consume/default/react-dom/react-dom"
/******/ 		],
/******/ 		"node_modules_react-dom_index_js": [
/******/ 			"webpack/sharing/consume/default/react/react?47d3"
/******/ 		],
/******/ 		"node_modules_react_jsx-dev-runtime_js-_57771": [
/******/ 			"webpack/sharing/consume/default/react/react?47d3"
/******/ 		],
/******/ 		"node_modules_react_jsx-runtime_js-_34d01": [
/******/ 			"webpack/sharing/consume/default/react/react?47d3"
/******/ 		],
/******/ 		"host_node_modules_react_jsx-runtime_js-_b3121": [
/******/ 			"webpack/sharing/consume/default/react/react?7252"
/******/ 		],
/******/ 		"node_modules_styled-jsx_style_js-_58910": [
/******/ 			"webpack/sharing/consume/default/react/react?47d3"
/******/ 		],
/******/ 		"node_modules_styled-jsx_index_js-_0bdb0": [
/******/ 			"webpack/sharing/consume/default/react/react?47d3"
/******/ 		],
/******/ 		"pages/_app": [
/******/ 			"webpack/sharing/consume/default/react/jsx-dev-runtime/react/jsx-dev-runtime"
/******/ 		]
/******/ 	};
/******/ 	__webpack_require__.f.consumes = function(chunkId, promises) {
/******/ 		__webpack_require__.federation.bundlerRuntime.consumes({
/******/ 		chunkMapping: chunkMapping,
/******/ 		installedModules: installedModules,
/******/ 		chunkId: chunkId,
/******/ 		moduleToHandlerMapping: moduleToHandlerMapping,
/******/ 		promises: promises,
/******/ 		webpackRequire:__webpack_require__
/******/ 		});
/******/ 	}
/******/ }();
/******/ 
/******/ }
);