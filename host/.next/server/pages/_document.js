"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/_document";
exports.ids = ["pages/_document"];
exports.modules = {

/***/ "./action-async-storage.external":
/*!*******************************************************************************!*\
  !*** external "next/dist/client/components/action-async-storage.external.js" ***!
  \*******************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/action-async-storage.external.js");

/***/ }),

/***/ "./request-async-storage.external":
/*!********************************************************************************!*\
  !*** external "next/dist/client/components/request-async-storage.external.js" ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/request-async-storage.external.js");

/***/ }),

/***/ "./src/pages/_document.tsx":
/*!*********************************!*\
  !*** ./src/pages/_document.tsx ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ Document)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"webpack/sharing/consume/default/react/jsx-dev-runtime/react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_document__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/document */ \"./node_modules/next/document.js\");\n/* harmony import */ var next_document__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(next_document__WEBPACK_IMPORTED_MODULE_1__);\n\n{\n/* @ts-nocheck */ }\nfunction Document() {\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(next_document__WEBPACK_IMPORTED_MODULE_1__.Html, {\n        lang: \"en\",\n        children: [\n            /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(next_document__WEBPACK_IMPORTED_MODULE_1__.Head, {\n                children: [\n                    /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"link\", {\n                        rel: \"preconnect\",\n                        href: \"https://fonts.googleapis.com\"\n                    }, void 0, false, {\n                        fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/host/src/pages/_document.tsx\",\n                        lineNumber: 9,\n                        columnNumber: 9\n                    }, this),\n                    /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"link\", {\n                        rel: \"preconnect\",\n                        href: \"https://fonts.gstatic.com\",\n                        crossOrigin: \"anonymous\"\n                    }, void 0, false, {\n                        fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/host/src/pages/_document.tsx\",\n                        lineNumber: 10,\n                        columnNumber: 9\n                    }, this),\n                    /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"link\", {\n                        href: \"https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&display=swap\",\n                        rel: \"stylesheet\"\n                    }, void 0, false, {\n                        fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/host/src/pages/_document.tsx\",\n                        lineNumber: 11,\n                        columnNumber: 9\n                    }, this),\n                    /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"link\", {\n                        rel: \"preload\",\n                        href: \"https://dam.stantonoptical.com/m/fa378efdeaa4704/original/Latinotype-Recoleta_Regular.woff\",\n                        type: \"font/woff\",\n                        crossOrigin: \"anonymous\"\n                    }, void 0, false, {\n                        fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/host/src/pages/_document.tsx\",\n                        lineNumber: 12,\n                        columnNumber: 9\n                    }, this),\n                    /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"link\", {\n                        rel: \"preload\",\n                        href: \"https://dam.stantonoptical.com/m/75f75f70bafd0c77/original/Latinotype-Recoleta_SemiBold.woff\",\n                        type: \"font/woff\",\n                        crossOrigin: \"anonymous\"\n                    }, void 0, false, {\n                        fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/host/src/pages/_document.tsx\",\n                        lineNumber: 13,\n                        columnNumber: 9\n                    }, this),\n                    process.env.THIRD_PARTY_SCRIPT_ENABLE == \"true\" && /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {\n                        children: [\n                            /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"script\", {\n                                type: \"text/javascript\",\n                                async: true,\n                                dangerouslySetInnerHTML: {\n                                    __html: '(function (w, d, s, l, i) {\\n  w[l] = w[l] || [];\\n  w[l].push({ \"gtm.start\": new Date().getTime(), event: \"gtm.js\" });\\n  var f = d.getElementsByTagName(s)[0],\\n    j = d.createElement(s),\\n    dl = l != \"dataLayer\" ? \"&l=\" + l : \"\";\\n  j.async = true;\\n  j.src = \"https://load.gtm.stantonoptical.com/mnkvdebu.js?st=\" + i + dl;\\n  f.parentNode.insertBefore(j, f);\\n})(window, document, \"script\", \"dataLayer\", \"MTLVGTD\");'\n                                }\n                            }, void 0, false, {\n                                fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/host/src/pages/_document.tsx\",\n                                lineNumber: 15,\n                                columnNumber: 13\n                            }, this),\n                            /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"script\", {\n                                type: \"text/javascript\",\n                                async: true,\n                                dangerouslySetInnerHTML: {\n                                    __html: \"var ScarabQueue = ScarabQueue || [];\\n            (function(id) {\\n            if (document.getElementById(id)) return;\\n            var js = document.createElement('script'); js.id = id;\\n            js.src = '//cdn.scarabresearch.com/js/1815B9DBC5A8E465/scarab-v2.js';\\n            var fs = document.getElementsByTagName('script')[0];\\n            fs.parentNode.insertBefore(js, fs);\\n            })('scarab-js-api');\"\n                                }\n                            }, void 0, false, {\n                                fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/host/src/pages/_document.tsx\",\n                                lineNumber: 18,\n                                columnNumber: 13\n                            }, this),\n                            /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"script\", {\n                                type: \"text/javascript\",\n                                async: true,\n                                dangerouslySetInnerHTML: {\n                                    __html: 'var UnbxdSiteName = \"'.concat(\"dev-stantonoptical-com816131601577632\", '\";\\n            var UnbxdApiKey = \"').concat(\"a744897114ae56e872c3820a7a717d18\", \"\\\";\\n            (function() {\\n              var ubx = document.createElement('script');\\n              ubx.type = 'text/javascript';\\n              ubx.async = true;\\n              ubx.src = '//libraries.unbxdapi.com/ua-js/v1.0.0/uaLibrary.js';\\n              (document.getElementsByTagName('head')[0] || document.getElementsByTagName('body')[0]).appendChild(ubx);\\n            })();\")\n                                }\n                            }, void 0, false, {\n                                fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/host/src/pages/_document.tsx\",\n                                lineNumber: 21,\n                                columnNumber: 13\n                            }, this)\n                        ]\n                    }, void 0, true)\n                ]\n            }, void 0, true, {\n                fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/host/src/pages/_document.tsx\",\n                lineNumber: 7,\n                columnNumber: 7\n            }, this),\n            /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"body\", {\n                children: [\n                    process.env.THIRD_PARTY_SCRIPT_ENABLE == \"true\" && /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"noscript\", {\n                        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(\"iframe\", {\n                            src: \"https://load.gtm.stantonoptical.com/ns.html?id=GTM-MTLVGTD\",\n                            height: \"0\",\n                            width: \"0\",\n                            style: {\n                                display: \"none\",\n                                visibility: \"hidden\"\n                            }\n                        }, void 0, false, {\n                            fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/host/src/pages/_document.tsx\",\n                            lineNumber: 28,\n                            columnNumber: 13\n                        }, this)\n                    }, void 0, false, {\n                        fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/host/src/pages/_document.tsx\",\n                        lineNumber: 27,\n                        columnNumber: 62\n                    }, this),\n                    /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(next_document__WEBPACK_IMPORTED_MODULE_1__.Main, {}, void 0, false, {\n                        fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/host/src/pages/_document.tsx\",\n                        lineNumber: 30,\n                        columnNumber: 9\n                    }, this),\n                    /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(next_document__WEBPACK_IMPORTED_MODULE_1__.NextScript, {}, void 0, false, {\n                        fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/host/src/pages/_document.tsx\",\n                        lineNumber: 31,\n                        columnNumber: 9\n                    }, this)\n                ]\n            }, void 0, true, {\n                fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/host/src/pages/_document.tsx\",\n                lineNumber: 26,\n                columnNumber: 7\n            }, this)\n        ]\n    }, void 0, true, {\n        fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/host/src/pages/_document.tsx\",\n        lineNumber: 6,\n        columnNumber: 13\n    }, this);\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvcGFnZXMvX2RvY3VtZW50LnRzeCIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7QUFBQTtBQUNJLGVBQWUsR0FDbkIsQ0FDNkQ7QUFDOUMsU0FBU0k7SUFDcEIscUJBQVEsOERBQUNILCtDQUFJQTtRQUFDSSxNQUFLOzswQkFDakIsOERBQUNMLCtDQUFJQTs7a0NBRUgsOERBQUNNO3dCQUFLQyxLQUFJO3dCQUFhQyxNQUFLOzs7Ozs7a0NBQzVCLDhEQUFDRjt3QkFBS0MsS0FBSTt3QkFBYUMsTUFBSzt3QkFBNEJDLGFBQVk7Ozs7OztrQ0FDcEUsOERBQUNIO3dCQUFLRSxNQUFLO3dCQUF5R0QsS0FBSTs7Ozs7O2tDQUN4SCw4REFBQ0Q7d0JBQUtDLEtBQUk7d0JBQVVDLE1BQUs7d0JBQTZGRSxNQUFLO3dCQUFZRCxhQUFZOzs7Ozs7a0NBQ25KLDhEQUFDSDt3QkFBS0MsS0FBSTt3QkFBVUMsTUFBSzt3QkFBK0ZFLE1BQUs7d0JBQVlELGFBQVk7Ozs7OztvQkFDcEpFLFFBQVFDLEdBQUcsQ0FBQ0MseUJBQXlCLElBQUksd0JBQVc7OzBDQUNqRCw4REFBQ0M7Z0NBQU9KLE1BQUs7Z0NBQWtCSyxLQUFLO2dDQUFDQyx5QkFBeUI7b0NBQzFEQyxRQUFRO2dDQUNaOzs7Ozs7MENBQ0EsOERBQUNIO2dDQUFPSixNQUFLO2dDQUFrQkssS0FBSztnQ0FBQ0MseUJBQXlCO29DQUMxREMsUUFBUTtnQ0FDWjs7Ozs7OzBDQUNBLDhEQUFDSDtnQ0FBT0osTUFBSztnQ0FBa0JLLEtBQUs7Z0NBQUNDLHlCQUF5QjtvQ0FDMURDLFFBQVEsd0JBQXlCQyxNQUFNLENBQUNQLHVDQUFzQyxFQUFFLHVDQUF5Q08sTUFBTSxDQUFDUCxrQ0FBcUMsRUFBRTtnQ0FDM0s7Ozs7Ozs7Ozs7Ozs7OzBCQUdOLDhEQUFDVTs7b0JBQ0VWLFFBQVFDLEdBQUcsQ0FBQ0MseUJBQXlCLElBQUksd0JBQVcsOERBQUNTO2tDQUNsRCw0RUFBQ0M7NEJBQU9DLEtBQUk7NEJBQTZEQyxRQUFPOzRCQUFJQyxPQUFNOzRCQUFJQyxPQUFPO2dDQUFFQyxTQUFTO2dDQUFRQyxZQUFZOzRCQUFTOzs7Ozs7Ozs7OztrQ0FFakosOERBQUMzQiwrQ0FBSUE7Ozs7O2tDQUNMLDhEQUFDQyxxREFBVUE7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBR25CIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vaG9zdC8uL3NyYy9wYWdlcy9fZG9jdW1lbnQudHN4PzE4OGUiXSwic291cmNlc0NvbnRlbnQiOlsie1xuICAgIC8qIEB0cy1ub2NoZWNrICovXG59XG5pbXBvcnQgeyBIZWFkLCBIdG1sLCBNYWluLCBOZXh0U2NyaXB0IH0gZnJvbSBcIm5leHQvZG9jdW1lbnRcIjtcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIERvY3VtZW50KCkge1xuICAgIHJldHVybiAoPEh0bWwgbGFuZz1cImVuXCI+XG4gICAgICA8SGVhZD5cbiAgICAgICAgey8qIC8vICogTm90ZTogW0lSLTE4MzZdIHdlIGhhdmUgbW92ZWQgZm9udHMgaW4gaGVhZCB3aXRoIHByZWNvbm5lY3QgYW5kIHByZWxvYWQgICovfVxuICAgICAgICA8bGluayByZWw9XCJwcmVjb25uZWN0XCIgaHJlZj1cImh0dHBzOi8vZm9udHMuZ29vZ2xlYXBpcy5jb21cIi8+XG4gICAgICAgIDxsaW5rIHJlbD1cInByZWNvbm5lY3RcIiBocmVmPVwiaHR0cHM6Ly9mb250cy5nc3RhdGljLmNvbVwiIGNyb3NzT3JpZ2luPVwiYW5vbnltb3VzXCIvPlxuICAgICAgICA8bGluayBocmVmPVwiaHR0cHM6Ly9mb250cy5nb29nbGVhcGlzLmNvbS9jc3MyP2ZhbWlseT1Qb3BwaW5zOndnaHRAMTAwOzIwMDszMDA7NDAwOzUwMDs2MDA7NzAwOzgwMDs5MDAmZGlzcGxheT1zd2FwXCIgcmVsPVwic3R5bGVzaGVldFwiPjwvbGluaz5cbiAgICAgICAgPGxpbmsgcmVsPVwicHJlbG9hZFwiIGhyZWY9XCJodHRwczovL2RhbS5zdGFudG9ub3B0aWNhbC5jb20vbS9mYTM3OGVmZGVhYTQ3MDQvb3JpZ2luYWwvTGF0aW5vdHlwZS1SZWNvbGV0YV9SZWd1bGFyLndvZmZcIiB0eXBlPVwiZm9udC93b2ZmXCIgY3Jvc3NPcmlnaW49XCJhbm9ueW1vdXNcIi8+XG4gICAgICAgIDxsaW5rIHJlbD1cInByZWxvYWRcIiBocmVmPVwiaHR0cHM6Ly9kYW0uc3RhbnRvbm9wdGljYWwuY29tL20vNzVmNzVmNzBiYWZkMGM3Ny9vcmlnaW5hbC9MYXRpbm90eXBlLVJlY29sZXRhX1NlbWlCb2xkLndvZmZcIiB0eXBlPVwiZm9udC93b2ZmXCIgY3Jvc3NPcmlnaW49XCJhbm9ueW1vdXNcIi8+XG4gICAgICAgIHtwcm9jZXNzLmVudi5USElSRF9QQVJUWV9TQ1JJUFRfRU5BQkxFID09IFwidHJ1ZVwiICYmICg8PlxuICAgICAgICAgICAgPHNjcmlwdCB0eXBlPVwidGV4dC9qYXZhc2NyaXB0XCIgYXN5bmMgZGFuZ2Vyb3VzbHlTZXRJbm5lckhUTUw9e3tcbiAgICAgICAgICAgICAgICBfX2h0bWw6IFwiKGZ1bmN0aW9uICh3LCBkLCBzLCBsLCBpKSB7XFxuICB3W2xdID0gd1tsXSB8fCBbXTtcXG4gIHdbbF0ucHVzaCh7IFxcXCJndG0uc3RhcnRcXFwiOiBuZXcgRGF0ZSgpLmdldFRpbWUoKSwgZXZlbnQ6IFxcXCJndG0uanNcXFwiIH0pO1xcbiAgdmFyIGYgPSBkLmdldEVsZW1lbnRzQnlUYWdOYW1lKHMpWzBdLFxcbiAgICBqID0gZC5jcmVhdGVFbGVtZW50KHMpLFxcbiAgICBkbCA9IGwgIT0gXFxcImRhdGFMYXllclxcXCIgPyBcXFwiJmw9XFxcIiArIGwgOiBcXFwiXFxcIjtcXG4gIGouYXN5bmMgPSB0cnVlO1xcbiAgai5zcmMgPSBcXFwiaHR0cHM6Ly9sb2FkLmd0bS5zdGFudG9ub3B0aWNhbC5jb20vbW5rdmRlYnUuanM/c3Q9XFxcIiArIGkgKyBkbDtcXG4gIGYucGFyZW50Tm9kZS5pbnNlcnRCZWZvcmUoaiwgZik7XFxufSkod2luZG93LCBkb2N1bWVudCwgXFxcInNjcmlwdFxcXCIsIFxcXCJkYXRhTGF5ZXJcXFwiLCBcXFwiTVRMVkdURFxcXCIpO1wiLFxuICAgICAgICAgICAgfX0+PC9zY3JpcHQ+XG4gICAgICAgICAgICA8c2NyaXB0IHR5cGU9XCJ0ZXh0L2phdmFzY3JpcHRcIiBhc3luYyBkYW5nZXJvdXNseVNldElubmVySFRNTD17e1xuICAgICAgICAgICAgICAgIF9faHRtbDogXCJ2YXIgU2NhcmFiUXVldWUgPSBTY2FyYWJRdWV1ZSB8fCBbXTtcXG4gICAgICAgICAgICAoZnVuY3Rpb24oaWQpIHtcXG4gICAgICAgICAgICBpZiAoZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoaWQpKSByZXR1cm47XFxuICAgICAgICAgICAgdmFyIGpzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc2NyaXB0Jyk7IGpzLmlkID0gaWQ7XFxuICAgICAgICAgICAganMuc3JjID0gJy8vY2RuLnNjYXJhYnJlc2VhcmNoLmNvbS9qcy8xODE1QjlEQkM1QThFNDY1L3NjYXJhYi12Mi5qcyc7XFxuICAgICAgICAgICAgdmFyIGZzID0gZG9jdW1lbnQuZ2V0RWxlbWVudHNCeVRhZ05hbWUoJ3NjcmlwdCcpWzBdO1xcbiAgICAgICAgICAgIGZzLnBhcmVudE5vZGUuaW5zZXJ0QmVmb3JlKGpzLCBmcyk7XFxuICAgICAgICAgICAgfSkoJ3NjYXJhYi1qcy1hcGknKTtcIixcbiAgICAgICAgICAgIH19Pjwvc2NyaXB0PlxuICAgICAgICAgICAgPHNjcmlwdCB0eXBlPVwidGV4dC9qYXZhc2NyaXB0XCIgYXN5bmMgZGFuZ2Vyb3VzbHlTZXRJbm5lckhUTUw9e3tcbiAgICAgICAgICAgICAgICBfX2h0bWw6IFwidmFyIFVuYnhkU2l0ZU5hbWUgPSBcXFwiXCIuY29uY2F0KHByb2Nlc3MuZW52Lk5FWFRfUFVCTElDX1VOQlhEX1NJVEVfS0VZLCBcIlxcXCI7XFxuICAgICAgICAgICAgdmFyIFVuYnhkQXBpS2V5ID0gXFxcIlwiKS5jb25jYXQocHJvY2Vzcy5lbnYuTkVYVF9QVUJMSUNfVU5CWERfQVBJX0tFWSwgXCJcXFwiO1xcbiAgICAgICAgICAgIChmdW5jdGlvbigpIHtcXG4gICAgICAgICAgICAgIHZhciB1YnggPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzY3JpcHQnKTtcXG4gICAgICAgICAgICAgIHVieC50eXBlID0gJ3RleHQvamF2YXNjcmlwdCc7XFxuICAgICAgICAgICAgICB1YnguYXN5bmMgPSB0cnVlO1xcbiAgICAgICAgICAgICAgdWJ4LnNyYyA9ICcvL2xpYnJhcmllcy51bmJ4ZGFwaS5jb20vdWEtanMvdjEuMC4wL3VhTGlicmFyeS5qcyc7XFxuICAgICAgICAgICAgICAoZG9jdW1lbnQuZ2V0RWxlbWVudHNCeVRhZ05hbWUoJ2hlYWQnKVswXSB8fCBkb2N1bWVudC5nZXRFbGVtZW50c0J5VGFnTmFtZSgnYm9keScpWzBdKS5hcHBlbmRDaGlsZCh1YngpO1xcbiAgICAgICAgICAgIH0pKCk7XCIpLFxuICAgICAgICAgICAgfX0vPlxuICAgICAgICAgIDwvPil9XG4gICAgICA8L0hlYWQ+XG4gICAgICA8Ym9keT5cbiAgICAgICAge3Byb2Nlc3MuZW52LlRISVJEX1BBUlRZX1NDUklQVF9FTkFCTEUgPT0gXCJ0cnVlXCIgJiYgKDxub3NjcmlwdD5cbiAgICAgICAgICAgIDxpZnJhbWUgc3JjPVwiaHR0cHM6Ly9sb2FkLmd0bS5zdGFudG9ub3B0aWNhbC5jb20vbnMuaHRtbD9pZD1HVE0tTVRMVkdURFwiIGhlaWdodD1cIjBcIiB3aWR0aD1cIjBcIiBzdHlsZT17eyBkaXNwbGF5OiBcIm5vbmVcIiwgdmlzaWJpbGl0eTogXCJoaWRkZW5cIiB9fT48L2lmcmFtZT5cbiAgICAgICAgICA8L25vc2NyaXB0Pil9XG4gICAgICAgIDxNYWluIC8+XG4gICAgICAgIDxOZXh0U2NyaXB0IC8+XG4gICAgICA8L2JvZHk+XG4gICAgPC9IdG1sPik7XG59XG4iXSwibmFtZXMiOlsiSGVhZCIsIkh0bWwiLCJNYWluIiwiTmV4dFNjcmlwdCIsIkRvY3VtZW50IiwibGFuZyIsImxpbmsiLCJyZWwiLCJocmVmIiwiY3Jvc3NPcmlnaW4iLCJ0eXBlIiwicHJvY2VzcyIsImVudiIsIlRISVJEX1BBUlRZX1NDUklQVF9FTkFCTEUiLCJzY3JpcHQiLCJhc3luYyIsImRhbmdlcm91c2x5U2V0SW5uZXJIVE1MIiwiX19odG1sIiwiY29uY2F0IiwiTkVYVF9QVUJMSUNfVU5CWERfU0lURV9LRVkiLCJORVhUX1BVQkxJQ19VTkJYRF9BUElfS0VZIiwiYm9keSIsIm5vc2NyaXB0IiwiaWZyYW1lIiwic3JjIiwiaGVpZ2h0Iiwid2lkdGgiLCJzdHlsZSIsImRpc3BsYXkiLCJ2aXNpYmlsaXR5Il0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/pages/_document.tsx\n\n}");

/***/ }),

/***/ "./static-generation-async-storage.external":
/*!******************************************************************************************!*\
  !*** external "next/dist/client/components/static-generation-async-storage.external.js" ***!
  \******************************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/static-generation-async-storage.external.js");

/***/ }),

/***/ "assert":
/*!*************************!*\
  !*** external "assert" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("assert");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("crypto");

/***/ }),

/***/ "data:text/javascript;base64,CiAgICBpZih0eXBlb2YgbW9kdWxlICE9PSAndW5kZWZpbmVkJykgewogICAgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUgPSBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZSB8fCBuZXcgU2V0KCk7CiAgICBtb2R1bGUuZmlsZW5hbWUgJiYgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUuYWRkKG1vZHVsZS5maWxlbmFtZSk7CiAgICBpZihtb2R1bGUuY2hpbGRyZW4pIHsKICAgIG1vZHVsZS5jaGlsZHJlbi5mb3JFYWNoKGZ1bmN0aW9uKGMpIHsKICAgICAgYy5maWxlbmFtZSAmJiBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZS5hZGQoYy5maWxlbmFtZSk7CiAgICB9KQp9CiAgfQogICAg":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** data:text/javascript;base64,CiAgICBpZih0eXBlb2YgbW9kdWxlICE9PSAndW5kZWZpbmVkJykgewogICAgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUgPSBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZSB8fCBuZXcgU2V0KCk7CiAgICBtb2R1bGUuZmlsZW5hbWUgJiYgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUuYWRkKG1vZHVsZS5maWxlbmFtZSk7CiAgICBpZihtb2R1bGUuY2hpbGRyZW4pIHsKICAgIG1vZHVsZS5jaGlsZHJlbi5mb3JFYWNoKGZ1bmN0aW9uKGMpIHsKICAgICAgYy5maWxlbmFtZSAmJiBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZS5hZGQoYy5maWxlbmFtZSk7CiAgICB9KQp9CiAgfQogICAg ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n\n    if(typeof module !== 'undefined') {\n    globalThis.entryChunkCache = globalThis.entryChunkCache || new Set();\n    module.filename && globalThis.entryChunkCache.add(module.filename);\n    if(module.children) {\n    module.children.forEach(function(c) {\n      c.filename && globalThis.entryChunkCache.add(c.filename);\n    })\n}\n  }\n    //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGF0YTp0ZXh0L2phdmFzY3JpcHQ7YmFzZTY0LENpQWdJQ0JwWmloMGVYQmxiMllnYlc5a2RXeGxJQ0U5UFNBbmRXNWtaV1pwYm1Wa0p5a2dld29nSUNBZ1oyeHZZbUZzVkdocGN5NWxiblJ5ZVVOb2RXNXJRMkZqYUdVZ1BTQm5iRzlpWVd4VWFHbHpMbVZ1ZEhKNVEyaDFibXREWVdOb1pTQjhmQ0J1WlhjZ1UyVjBLQ2s3Q2lBZ0lDQnRiMlIxYkdVdVptbHNaVzVoYldVZ0ppWWdaMnh2WW1Gc1ZHaHBjeTVsYm5SeWVVTm9kVzVyUTJGamFHVXVZV1JrS0cxdlpIVnNaUzVtYVd4bGJtRnRaU2s3Q2lBZ0lDQnBaaWh0YjJSMWJHVXVZMmhwYkdSeVpXNHBJSHNLSUNBZ0lHMXZaSFZzWlM1amFHbHNaSEpsYmk1bWIzSkZZV05vS0daMWJtTjBhVzl1S0dNcElIc0tJQ0FnSUNBZ1l5NW1hV3hsYm1GdFpTQW1KaUJuYkc5aVlXeFVhR2x6TG1WdWRISjVRMmgxYm10RFlXTm9aUzVoWkdRb1l5NW1hV3hsYm1GdFpTazdDaUFnSUNCOUtRcDlDaUFnZlFvZ0lDQWciLCJtYXBwaW5ncyI6Ijs7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vaG9zdC9kYXRhOnRleHQvamF2YXNjcmlwdDtiYXNlNjQsQ2lBZ0lDQnBaaWgwZVhCbGIyWWdiVzlrZFd4bElDRTlQU0FuZFc1a1pXWnBibVZrSnlrZ2V3b2dJQ0FnWjJ4dlltRnNWR2hwY3k1bGJuUnllVU5vZFc1clEyRmphR1VnUFNCbmJHOWlZV3hVYUdsekxtVnVkSEo1UTJoMWJtdERZV05vWlNCOGZDQnVaWGNnVTJWMEtDazdDaUFnSUNCdGIyUjFiR1V1Wm1sc1pXNWhiV1VnSmlZZ1oyeHZZbUZzVkdocGN5NWxiblJ5ZVVOb2RXNXJRMkZqYUdVdVlXUmtLRzF2WkhWc1pTNW1hV3hsYm1GdFpTazdDaUFnSUNCcFppaHRiMlIxYkdVdVkyaHBiR1J5Wlc0cElIc0tJQ0FnSUcxdlpIVnNaUzVqYUdsc1pISmxiaTVtYjNKRllXTm9LR1oxYm1OMGFXOXVLR01wSUhzS0lDQWdJQ0FnWXk1bWFXeGxibUZ0WlNBbUppQm5iRzlpWVd4VWFHbHpMbVZ1ZEhKNVEyaDFibXREWVdOb1pTNWhaR1FvWXk1bWFXeGxibUZ0WlNrN0NpQWdJQ0I5S1FwOUNpQWdmUW9nSUNBZz9hNjUxIl0sInNvdXJjZXNDb250ZW50IjpbIlxuICAgIGlmKHR5cGVvZiBtb2R1bGUgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUgPSBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZSB8fCBuZXcgU2V0KCk7XG4gICAgbW9kdWxlLmZpbGVuYW1lICYmIGdsb2JhbFRoaXMuZW50cnlDaHVua0NhY2hlLmFkZChtb2R1bGUuZmlsZW5hbWUpO1xuICAgIGlmKG1vZHVsZS5jaGlsZHJlbikge1xuICAgIG1vZHVsZS5jaGlsZHJlbi5mb3JFYWNoKGZ1bmN0aW9uKGMpIHtcbiAgICAgIGMuZmlsZW5hbWUgJiYgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUuYWRkKGMuZmlsZW5hbWUpO1xuICAgIH0pXG59XG4gIH1cbiAgICAiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///data:text/javascript;base64,CiAgICBpZih0eXBlb2YgbW9kdWxlICE9PSAndW5kZWZpbmVkJykgewogICAgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUgPSBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZSB8fCBuZXcgU2V0KCk7CiAgICBtb2R1bGUuZmlsZW5hbWUgJiYgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUuYWRkKG1vZHVsZS5maWxlbmFtZSk7CiAgICBpZihtb2R1bGUuY2hpbGRyZW4pIHsKICAgIG1vZHVsZS5jaGlsZHJlbi5mb3JFYWNoKGZ1bmN0aW9uKGMpIHsKICAgICAgYy5maWxlbmFtZSAmJiBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZS5hZGQoYy5maWxlbmFtZSk7CiAgICB9KQp9CiAgfQogICAg\n\n}");

/***/ }),

/***/ "events":
/*!*************************!*\
  !*** external "events" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("events");

/***/ }),

/***/ "fs":
/*!*********************!*\
  !*** external "fs" ***!
  \*********************/
/***/ ((module) => {

module.exports = require("fs");

/***/ }),

/***/ "http":
/*!***********************!*\
  !*** external "http" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("http");

/***/ }),

/***/ "http2":
/*!************************!*\
  !*** external "http2" ***!
  \************************/
/***/ ((module) => {

module.exports = require("http2");

/***/ }),

/***/ "https":
/*!************************!*\
  !*** external "https" ***!
  \************************/
/***/ ((module) => {

module.exports = require("https");

/***/ }),

/***/ "next-auth/react":
/*!**********************************!*\
  !*** external "next-auth/react" ***!
  \**********************************/
/***/ ((module) => {

module.exports = require("next-auth/react");

/***/ }),

/***/ "next/dist/compiled/next-server/pages.runtime.dev.js":
/*!**********************************************************************!*\
  !*** external "next/dist/compiled/next-server/pages.runtime.dev.js" ***!
  \**********************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/pages.runtime.dev.js");

/***/ }),

/***/ "os":
/*!*********************!*\
  !*** external "os" ***!
  \*********************/
/***/ ((module) => {

module.exports = require("os");

/***/ }),

/***/ "path":
/*!***********************!*\
  !*** external "path" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("path");

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/***/ ((module) => {

module.exports = require("react");

/***/ }),

/***/ "react-dom":
/*!****************************!*\
  !*** external "react-dom" ***!
  \****************************/
/***/ ((module) => {

module.exports = require("react-dom");

/***/ }),

/***/ "stream":
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("stream");

/***/ }),

/***/ "tty":
/*!**********************!*\
  !*** external "tty" ***!
  \**********************/
/***/ ((module) => {

module.exports = require("tty");

/***/ }),

/***/ "url":
/*!**********************!*\
  !*** external "url" ***!
  \**********************/
/***/ ((module) => {

module.exports = require("url");

/***/ }),

/***/ "util":
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("util");

/***/ }),

/***/ "webpack/container/reference/patient":
/*!********************************************************************************!*\
  !*** external "patient@http://localhost:3002/_next/static/ssr/remoteEntry.js" ***!
  \********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var __webpack_error__ = new Error();
module.exports = new Promise((resolve, reject) => {
	if(typeof patient !== "undefined") return resolve();
	__webpack_require__.l("http://localhost:3002/_next/static/ssr/remoteEntry.js", (event) => {
		if(typeof patient !== "undefined") return resolve();
		var errorType = event && (event.type === 'load' ? 'missing' : event.type);
		var realSrc = event && event.target && event.target.src;
		__webpack_error__.message = 'Loading script failed.\n(' + errorType + ': ' + realSrc + ')';
		__webpack_error__.name = 'ScriptExternalLoadError';
		__webpack_error__.type = errorType;
		__webpack_error__.request = realSrc;
		reject(__webpack_error__);
	}, "patient");
}).then(() => (patient));

/***/ }),

/***/ "zlib":
/*!***********************!*\
  !*** external "zlib" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("zlib");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))



var promises = [];
if (typeof __webpack_require__.x === "function") {
  __webpack_require__.x();
} else {
  console.warn("[Module Federation] __webpack_require__.x is not a function, skipping startup extension");
}
var __webpack_exports__ = Promise.all([
	__webpack_require__.f.consumes || function(chunkId, promises) {},
	__webpack_require__.f.remotes || function(chunkId, promises) {},
].reduce((p, handler) => (handler('pages/_document', p), p), promises)
).then(() => (__webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/@module-federation","vendor-chunks/federation"], () => (__webpack_exec__("data:text/javascript;base64,CiAgICBpZih0eXBlb2YgbW9kdWxlICE9PSAndW5kZWZpbmVkJykgewogICAgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUgPSBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZSB8fCBuZXcgU2V0KCk7CiAgICBtb2R1bGUuZmlsZW5hbWUgJiYgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUuYWRkKG1vZHVsZS5maWxlbmFtZSk7CiAgICBpZihtb2R1bGUuY2hpbGRyZW4pIHsKICAgIG1vZHVsZS5jaGlsZHJlbi5mb3JFYWNoKGZ1bmN0aW9uKGMpIHsKICAgICAgYy5maWxlbmFtZSAmJiBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZS5hZGQoYy5maWxlbmFtZSk7CiAgICB9KQp9CiAgfQogICAg"), __webpack_exec__("./src/pages/_document.tsx")))));
module.exports = __webpack_exports__;

})();