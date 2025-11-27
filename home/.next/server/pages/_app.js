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
exports.id = "pages/_app";
exports.ids = ["pages/_app"];
exports.modules = {

/***/ "../assets/styles/globals.scss":
/*!*************************************!*\
  !*** ../assets/styles/globals.scss ***!
  \*************************************/
/***/ (() => {



/***/ }),

/***/ "./src/contexts/Snackbar/SnackbarContext.tsx":
/*!***************************************************!*\
  !*** ./src/contexts/Snackbar/SnackbarContext.tsx ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   SnackBarProvider: () => (/* binding */ SnackBarProvider),\n/* harmony export */   useSnackBar: () => (/* binding */ useSnackBar)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"webpack/sharing/consume/default/react/jsx-dev-runtime/react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _barrel_optimize_names_Alert_Snackbar_mui_material__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! __barrel_optimize__?names=Alert,Snackbar!=!@mui/material */ \"__barrel_optimize__?names=Alert,Snackbar!=!./node_modules/@mui/material/index.js\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);\n\n\n\nvar SnackBarContext = /*#__PURE__*/ (0,react__WEBPACK_IMPORTED_MODULE_2__.createContext)({});\nvar SnackBarProvider = function(_a) {\n    var children = _a.children;\n    var _b = react__WEBPACK_IMPORTED_MODULE_2___default().useState(false), open = _b[0], setOpen = _b[1];\n    var _c = react__WEBPACK_IMPORTED_MODULE_2___default().useState(\"\"), message = _c[0], setMessage = _c[1];\n    var _d = react__WEBPACK_IMPORTED_MODULE_2___default().useState(\"info\"), severity = _d[0], setSeverity = _d[1];\n    var showSnackBar = function(text, type) {\n        setMessage(text);\n        setSeverity(type);\n        setOpen(true);\n    };\n    var handleClose = function() {\n        setOpen(false);\n        setSeverity(\"info\");\n    };\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(SnackBarContext.Provider, {\n        value: {\n            showSnackBar: showSnackBar\n        },\n        children: [\n            /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(_barrel_optimize_names_Alert_Snackbar_mui_material__WEBPACK_IMPORTED_MODULE_1__.Snackbar, {\n                open: open,\n                autoHideDuration: 5000,\n                anchorOrigin: {\n                    vertical: \"top\",\n                    horizontal: \"center\"\n                },\n                onClose: handleClose,\n                \"data-testid\": \"snackbar-comp\",\n                children: /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(_barrel_optimize_names_Alert_Snackbar_mui_material__WEBPACK_IMPORTED_MODULE_1__.Alert, {\n                    onClose: handleClose,\n                    severity: severity,\n                    className: \"toast-message\",\n                    variant: \"filled\",\n                    elevation: 6,\n                    children: message\n                }, void 0, false, {\n                    fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/home/src/contexts/Snackbar/SnackbarContext.tsx\",\n                    lineNumber: 20,\n                    columnNumber: 9\n                }, this)\n            }, void 0, false, {\n                fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/home/src/contexts/Snackbar/SnackbarContext.tsx\",\n                lineNumber: 19,\n                columnNumber: 7\n            }, this),\n            children\n        ]\n    }, void 0, true, {\n        fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/home/src/contexts/Snackbar/SnackbarContext.tsx\",\n        lineNumber: 18,\n        columnNumber: 13\n    }, this);\n};\nvar useSnackBar = function() {\n    var context = (0,react__WEBPACK_IMPORTED_MODULE_2__.useContext)(SnackBarContext);\n    if (!context) {\n        throw new Error(\"useSnackBar must be used within an SnackBarProvider\");\n    }\n    return context;\n};\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvY29udGV4dHMvU25hY2tiYXIvU25hY2tiYXJDb250ZXh0LnRzeCIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7OztBQUFnRDtBQUNTO0FBQ3pELElBQUlLLGdDQUFrQkYsb0RBQWFBLENBQUMsQ0FBQztBQUNyQyxJQUFJRyxtQkFBbUIsU0FBVUMsRUFBRTtJQUMvQixJQUFJQyxXQUFXRCxHQUFHQyxRQUFRO0lBQzFCLElBQUlDLEtBQUtQLHFEQUFjLENBQUMsUUFBUVMsT0FBT0YsRUFBRSxDQUFDLEVBQUUsRUFBRUcsVUFBVUgsRUFBRSxDQUFDLEVBQUU7SUFDN0QsSUFBSUksS0FBS1gscURBQWMsQ0FBQyxLQUFLWSxVQUFVRCxFQUFFLENBQUMsRUFBRSxFQUFFRSxhQUFhRixFQUFFLENBQUMsRUFBRTtJQUNoRSxJQUFJRyxLQUFLZCxxREFBYyxDQUFDLFNBQVNlLFdBQVdELEVBQUUsQ0FBQyxFQUFFLEVBQUVFLGNBQWNGLEVBQUUsQ0FBQyxFQUFFO0lBQ3RFLElBQUlHLGVBQWUsU0FBVUMsSUFBSSxFQUFFQyxJQUFJO1FBQ25DTixXQUFXSztRQUNYRixZQUFZRztRQUNaVCxRQUFRO0lBQ1o7SUFDQSxJQUFJVSxjQUFjO1FBQ2RWLFFBQVE7UUFDUk0sWUFBWTtJQUNoQjtJQUNBLHFCQUFRLDhEQUFDYixnQkFBZ0JrQixRQUFRO1FBQUNDLE9BQU87WUFBRUwsY0FBY0E7UUFBYTs7MEJBQ3BFLDhEQUFDbEIsd0ZBQVFBO2dCQUFDVSxNQUFNQTtnQkFBTWMsa0JBQWtCO2dCQUFNQyxjQUFjO29CQUFFQyxVQUFVO29CQUFPQyxZQUFZO2dCQUFTO2dCQUFHQyxTQUFTUDtnQkFBYVEsZUFBWTswQkFDdkksNEVBQUM5QixxRkFBS0E7b0JBQUM2QixTQUFTUDtvQkFBYUwsVUFBVUE7b0JBQVVjLFdBQVU7b0JBQWdCQyxTQUFRO29CQUFTQyxXQUFXOzhCQUNwR25COzs7Ozs7Ozs7OztZQUdKTjs7Ozs7OztBQUVQO0FBQ0EsSUFBSTBCLGNBQWM7SUFDZCxJQUFJQyxVQUFVL0IsaURBQVVBLENBQUNDO0lBQ3pCLElBQUksQ0FBQzhCLFNBQVM7UUFDVixNQUFNLElBQUlDLE1BQU07SUFDcEI7SUFDQSxPQUFPRDtBQUNYO0FBQ3lDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vaG9tZS8uL3NyYy9jb250ZXh0cy9TbmFja2Jhci9TbmFja2JhckNvbnRleHQudHN4P2JlNjYiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgQWxlcnQsIFNuYWNrYmFyIH0gZnJvbSBcIkBtdWkvbWF0ZXJpYWxcIjtcbmltcG9ydCBSZWFjdCwgeyBjcmVhdGVDb250ZXh0LCB1c2VDb250ZXh0IH0gZnJvbSBcInJlYWN0XCI7XG52YXIgU25hY2tCYXJDb250ZXh0ID0gY3JlYXRlQ29udGV4dCh7fSk7XG52YXIgU25hY2tCYXJQcm92aWRlciA9IGZ1bmN0aW9uIChfYSkge1xuICAgIHZhciBjaGlsZHJlbiA9IF9hLmNoaWxkcmVuO1xuICAgIHZhciBfYiA9IFJlYWN0LnVzZVN0YXRlKGZhbHNlKSwgb3BlbiA9IF9iWzBdLCBzZXRPcGVuID0gX2JbMV07XG4gICAgdmFyIF9jID0gUmVhY3QudXNlU3RhdGUoXCJcIiksIG1lc3NhZ2UgPSBfY1swXSwgc2V0TWVzc2FnZSA9IF9jWzFdO1xuICAgIHZhciBfZCA9IFJlYWN0LnVzZVN0YXRlKFwiaW5mb1wiKSwgc2V2ZXJpdHkgPSBfZFswXSwgc2V0U2V2ZXJpdHkgPSBfZFsxXTtcbiAgICB2YXIgc2hvd1NuYWNrQmFyID0gZnVuY3Rpb24gKHRleHQsIHR5cGUpIHtcbiAgICAgICAgc2V0TWVzc2FnZSh0ZXh0KTtcbiAgICAgICAgc2V0U2V2ZXJpdHkodHlwZSk7XG4gICAgICAgIHNldE9wZW4odHJ1ZSk7XG4gICAgfTtcbiAgICB2YXIgaGFuZGxlQ2xvc2UgPSBmdW5jdGlvbiAoKSB7XG4gICAgICAgIHNldE9wZW4oZmFsc2UpO1xuICAgICAgICBzZXRTZXZlcml0eShcImluZm9cIik7XG4gICAgfTtcbiAgICByZXR1cm4gKDxTbmFja0JhckNvbnRleHQuUHJvdmlkZXIgdmFsdWU9e3sgc2hvd1NuYWNrQmFyOiBzaG93U25hY2tCYXIgfX0+XG4gICAgICA8U25hY2tiYXIgb3Blbj17b3Blbn0gYXV0b0hpZGVEdXJhdGlvbj17NTAwMH0gYW5jaG9yT3JpZ2luPXt7IHZlcnRpY2FsOiBcInRvcFwiLCBob3Jpem9udGFsOiBcImNlbnRlclwiIH19IG9uQ2xvc2U9e2hhbmRsZUNsb3NlfSBkYXRhLXRlc3RpZD1cInNuYWNrYmFyLWNvbXBcIj5cbiAgICAgICAgPEFsZXJ0IG9uQ2xvc2U9e2hhbmRsZUNsb3NlfSBzZXZlcml0eT17c2V2ZXJpdHl9IGNsYXNzTmFtZT1cInRvYXN0LW1lc3NhZ2VcIiB2YXJpYW50PVwiZmlsbGVkXCIgZWxldmF0aW9uPXs2fT5cbiAgICAgICAgICB7bWVzc2FnZX1cbiAgICAgICAgPC9BbGVydD5cbiAgICAgIDwvU25hY2tiYXI+XG4gICAgICB7Y2hpbGRyZW59XG4gICAgPC9TbmFja0JhckNvbnRleHQuUHJvdmlkZXI+KTtcbn07XG52YXIgdXNlU25hY2tCYXIgPSBmdW5jdGlvbiAoKSB7XG4gICAgdmFyIGNvbnRleHQgPSB1c2VDb250ZXh0KFNuYWNrQmFyQ29udGV4dCk7XG4gICAgaWYgKCFjb250ZXh0KSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcInVzZVNuYWNrQmFyIG11c3QgYmUgdXNlZCB3aXRoaW4gYW4gU25hY2tCYXJQcm92aWRlclwiKTtcbiAgICB9XG4gICAgcmV0dXJuIGNvbnRleHQ7XG59O1xuZXhwb3J0IHsgU25hY2tCYXJQcm92aWRlciwgdXNlU25hY2tCYXIgfTtcbiJdLCJuYW1lcyI6WyJBbGVydCIsIlNuYWNrYmFyIiwiUmVhY3QiLCJjcmVhdGVDb250ZXh0IiwidXNlQ29udGV4dCIsIlNuYWNrQmFyQ29udGV4dCIsIlNuYWNrQmFyUHJvdmlkZXIiLCJfYSIsImNoaWxkcmVuIiwiX2IiLCJ1c2VTdGF0ZSIsIm9wZW4iLCJzZXRPcGVuIiwiX2MiLCJtZXNzYWdlIiwic2V0TWVzc2FnZSIsIl9kIiwic2V2ZXJpdHkiLCJzZXRTZXZlcml0eSIsInNob3dTbmFja0JhciIsInRleHQiLCJ0eXBlIiwiaGFuZGxlQ2xvc2UiLCJQcm92aWRlciIsInZhbHVlIiwiYXV0b0hpZGVEdXJhdGlvbiIsImFuY2hvck9yaWdpbiIsInZlcnRpY2FsIiwiaG9yaXpvbnRhbCIsIm9uQ2xvc2UiLCJkYXRhLXRlc3RpZCIsImNsYXNzTmFtZSIsInZhcmlhbnQiLCJlbGV2YXRpb24iLCJ1c2VTbmFja0JhciIsImNvbnRleHQiLCJFcnJvciJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/contexts/Snackbar/SnackbarContext.tsx\n\n}");

/***/ }),

/***/ "./src/pages/_app.tsx":
/*!****************************!*\
  !*** ./src/pages/_app.tsx ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ App)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"webpack/sharing/consume/default/react/jsx-dev-runtime/react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _assets_styles_globals_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../assets/styles/globals.scss */ \"../assets/styles/globals.scss\");\n/* harmony import */ var _assets_styles_globals_scss__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_assets_styles_globals_scss__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _contexts_Snackbar_SnackbarContext__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../contexts/Snackbar/SnackbarContext */ \"./src/contexts/Snackbar/SnackbarContext.tsx\");\n\n\n\nfunction App(_a) {\n    var Component = _a.Component, pageProps = _a.pageProps;\n    return(// TODO - Here we're using SnackBarProvider to wrap the entire app for development purpose only\n    /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(_contexts_Snackbar_SnackbarContext__WEBPACK_IMPORTED_MODULE_2__.SnackBarProvider, {\n        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(Component, {\n            ...pageProps\n        }, void 0, false, {\n            fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/home/src/pages/_app.tsx\",\n            lineNumber: 8,\n            columnNumber: 7\n        }, this)\n    }, void 0, false, {\n        fileName: \"/Users/psuthar/Workspace/Webserver/N/Now Optics/code/Iris-UI/home/src/pages/_app.tsx\",\n        lineNumber: 7,\n        columnNumber: 5\n    }, this));\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvcGFnZXMvX2FwcC50c3giLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7OztBQUE2QztBQUMyQjtBQUN6RCxTQUFTQyxJQUFJQyxFQUFFO0lBQzFCLElBQUlDLFlBQVlELEdBQUdDLFNBQVMsRUFBRUMsWUFBWUYsR0FBR0UsU0FBUztJQUN0RCxPQUNBLCtGQUErRjtrQkFDL0YsOERBQUNKLGdGQUFnQkE7a0JBQ2YsNEVBQUNHO1lBQVcsR0FBR0MsU0FBUzs7Ozs7Ozs7Ozs7QUFFOUIiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9ob21lLy4vc3JjL3BhZ2VzL19hcHAudHN4P2Y5ZDYiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFwiLi4vLi4vLi4vYXNzZXRzL3N0eWxlcy9nbG9iYWxzLnNjc3NcIjtcbmltcG9ydCB7IFNuYWNrQmFyUHJvdmlkZXIgfSBmcm9tIFwiLi4vY29udGV4dHMvU25hY2tiYXIvU25hY2tiYXJDb250ZXh0XCI7XG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBBcHAoX2EpIHtcbiAgICB2YXIgQ29tcG9uZW50ID0gX2EuQ29tcG9uZW50LCBwYWdlUHJvcHMgPSBfYS5wYWdlUHJvcHM7XG4gICAgcmV0dXJuIChcbiAgICAvLyBUT0RPIC0gSGVyZSB3ZSdyZSB1c2luZyBTbmFja0JhclByb3ZpZGVyIHRvIHdyYXAgdGhlIGVudGlyZSBhcHAgZm9yIGRldmVsb3BtZW50IHB1cnBvc2Ugb25seVxuICAgIDxTbmFja0JhclByb3ZpZGVyPlxuICAgICAgPENvbXBvbmVudCB7Li4ucGFnZVByb3BzfS8+XG4gICAgPC9TbmFja0JhclByb3ZpZGVyPik7XG59XG4iXSwibmFtZXMiOlsiU25hY2tCYXJQcm92aWRlciIsIkFwcCIsIl9hIiwiQ29tcG9uZW50IiwicGFnZVByb3BzIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/pages/_app.tsx\n\n}");

/***/ }),

/***/ "__barrel_optimize__?names=Alert,Snackbar!=!./node_modules/@mui/material/index.js":
/*!****************************************************************************************!*\
  !*** __barrel_optimize__?names=Alert,Snackbar!=!./node_modules/@mui/material/index.js ***!
  \****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   Alert: () => (/* reexport default from dynamic */ _Alert__WEBPACK_IMPORTED_MODULE_0___default.a),\n/* harmony export */   Snackbar: () => (/* reexport default from dynamic */ _Snackbar__WEBPACK_IMPORTED_MODULE_1___default.a)\n/* harmony export */ });\n/* harmony import */ var _Alert__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Alert */ \"./node_modules/@mui/material/node/Alert/index.js\");\n/* harmony import */ var _Alert__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Alert__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _Snackbar__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Snackbar */ \"./node_modules/@mui/material/node/Snackbar/index.js\");\n/* harmony import */ var _Snackbar__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_Snackbar__WEBPACK_IMPORTED_MODULE_1__);\n\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiX19iYXJyZWxfb3B0aW1pemVfXz9uYW1lcz1BbGVydCxTbmFja2JhciE9IS4vbm9kZV9tb2R1bGVzL0BtdWkvbWF0ZXJpYWwvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7OztBQUMwQyIsInNvdXJjZXMiOlsid2VicGFjazovL2hvbWUvLi9ub2RlX21vZHVsZXMvQG11aS9tYXRlcmlhbC9pbmRleC5qcz9mZThkIl0sInNvdXJjZXNDb250ZW50IjpbIlxuZXhwb3J0IHsgZGVmYXVsdCBhcyBBbGVydCB9IGZyb20gXCIuL0FsZXJ0XCJcbmV4cG9ydCB7IGRlZmF1bHQgYXMgU25hY2tiYXIgfSBmcm9tIFwiLi9TbmFja2JhclwiIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///__barrel_optimize__?names=Alert,Snackbar!=!./node_modules/@mui/material/index.js\n\n}");

/***/ }),

/***/ "assert":
/*!*************************!*\
  !*** external "assert" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("assert");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("crypto");

/***/ }),

/***/ "data:text/javascript;base64,CiAgICBpZih0eXBlb2YgbW9kdWxlICE9PSAndW5kZWZpbmVkJykgewogICAgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUgPSBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZSB8fCBuZXcgU2V0KCk7CiAgICBtb2R1bGUuZmlsZW5hbWUgJiYgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUuYWRkKG1vZHVsZS5maWxlbmFtZSk7CiAgICBpZihtb2R1bGUuY2hpbGRyZW4pIHsKICAgIG1vZHVsZS5jaGlsZHJlbi5mb3JFYWNoKGZ1bmN0aW9uKGMpIHsKICAgICAgYy5maWxlbmFtZSAmJiBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZS5hZGQoYy5maWxlbmFtZSk7CiAgICB9KQp9CiAgfQogICAg":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** data:text/javascript;base64,CiAgICBpZih0eXBlb2YgbW9kdWxlICE9PSAndW5kZWZpbmVkJykgewogICAgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUgPSBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZSB8fCBuZXcgU2V0KCk7CiAgICBtb2R1bGUuZmlsZW5hbWUgJiYgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUuYWRkKG1vZHVsZS5maWxlbmFtZSk7CiAgICBpZihtb2R1bGUuY2hpbGRyZW4pIHsKICAgIG1vZHVsZS5jaGlsZHJlbi5mb3JFYWNoKGZ1bmN0aW9uKGMpIHsKICAgICAgYy5maWxlbmFtZSAmJiBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZS5hZGQoYy5maWxlbmFtZSk7CiAgICB9KQp9CiAgfQogICAg ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("{__webpack_require__.r(__webpack_exports__);\n\n    if(typeof module !== 'undefined') {\n    globalThis.entryChunkCache = globalThis.entryChunkCache || new Set();\n    module.filename && globalThis.entryChunkCache.add(module.filename);\n    if(module.children) {\n    module.children.forEach(function(c) {\n      c.filename && globalThis.entryChunkCache.add(c.filename);\n    })\n}\n  }\n    //# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiZGF0YTp0ZXh0L2phdmFzY3JpcHQ7YmFzZTY0LENpQWdJQ0JwWmloMGVYQmxiMllnYlc5a2RXeGxJQ0U5UFNBbmRXNWtaV1pwYm1Wa0p5a2dld29nSUNBZ1oyeHZZbUZzVkdocGN5NWxiblJ5ZVVOb2RXNXJRMkZqYUdVZ1BTQm5iRzlpWVd4VWFHbHpMbVZ1ZEhKNVEyaDFibXREWVdOb1pTQjhmQ0J1WlhjZ1UyVjBLQ2s3Q2lBZ0lDQnRiMlIxYkdVdVptbHNaVzVoYldVZ0ppWWdaMnh2WW1Gc1ZHaHBjeTVsYm5SeWVVTm9kVzVyUTJGamFHVXVZV1JrS0cxdlpIVnNaUzVtYVd4bGJtRnRaU2s3Q2lBZ0lDQnBaaWh0YjJSMWJHVXVZMmhwYkdSeVpXNHBJSHNLSUNBZ0lHMXZaSFZzWlM1amFHbHNaSEpsYmk1bWIzSkZZV05vS0daMWJtTjBhVzl1S0dNcElIc0tJQ0FnSUNBZ1l5NW1hV3hsYm1GdFpTQW1KaUJuYkc5aVlXeFVhR2x6TG1WdWRISjVRMmgxYm10RFlXTm9aUzVoWkdRb1l5NW1hV3hsYm1GdFpTazdDaUFnSUNCOUtRcDlDaUFnZlFvZ0lDQWciLCJtYXBwaW5ncyI6Ijs7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vaG9tZS9kYXRhOnRleHQvamF2YXNjcmlwdDtiYXNlNjQsQ2lBZ0lDQnBaaWgwZVhCbGIyWWdiVzlrZFd4bElDRTlQU0FuZFc1a1pXWnBibVZrSnlrZ2V3b2dJQ0FnWjJ4dlltRnNWR2hwY3k1bGJuUnllVU5vZFc1clEyRmphR1VnUFNCbmJHOWlZV3hVYUdsekxtVnVkSEo1UTJoMWJtdERZV05vWlNCOGZDQnVaWGNnVTJWMEtDazdDaUFnSUNCdGIyUjFiR1V1Wm1sc1pXNWhiV1VnSmlZZ1oyeHZZbUZzVkdocGN5NWxiblJ5ZVVOb2RXNXJRMkZqYUdVdVlXUmtLRzF2WkhWc1pTNW1hV3hsYm1GdFpTazdDaUFnSUNCcFppaHRiMlIxYkdVdVkyaHBiR1J5Wlc0cElIc0tJQ0FnSUcxdlpIVnNaUzVqYUdsc1pISmxiaTVtYjNKRllXTm9LR1oxYm1OMGFXOXVLR01wSUhzS0lDQWdJQ0FnWXk1bWFXeGxibUZ0WlNBbUppQm5iRzlpWVd4VWFHbHpMbVZ1ZEhKNVEyaDFibXREWVdOb1pTNWhaR1FvWXk1bWFXeGxibUZ0WlNrN0NpQWdJQ0I5S1FwOUNpQWdmUW9nSUNBZz9hNjUxIl0sInNvdXJjZXNDb250ZW50IjpbIlxuICAgIGlmKHR5cGVvZiBtb2R1bGUgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUgPSBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZSB8fCBuZXcgU2V0KCk7XG4gICAgbW9kdWxlLmZpbGVuYW1lICYmIGdsb2JhbFRoaXMuZW50cnlDaHVua0NhY2hlLmFkZChtb2R1bGUuZmlsZW5hbWUpO1xuICAgIGlmKG1vZHVsZS5jaGlsZHJlbikge1xuICAgIG1vZHVsZS5jaGlsZHJlbi5mb3JFYWNoKGZ1bmN0aW9uKGMpIHtcbiAgICAgIGMuZmlsZW5hbWUgJiYgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUuYWRkKGMuZmlsZW5hbWUpO1xuICAgIH0pXG59XG4gIH1cbiAgICAiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///data:text/javascript;base64,CiAgICBpZih0eXBlb2YgbW9kdWxlICE9PSAndW5kZWZpbmVkJykgewogICAgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUgPSBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZSB8fCBuZXcgU2V0KCk7CiAgICBtb2R1bGUuZmlsZW5hbWUgJiYgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUuYWRkKG1vZHVsZS5maWxlbmFtZSk7CiAgICBpZihtb2R1bGUuY2hpbGRyZW4pIHsKICAgIG1vZHVsZS5jaGlsZHJlbi5mb3JFYWNoKGZ1bmN0aW9uKGMpIHsKICAgICAgYy5maWxlbmFtZSAmJiBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZS5hZGQoYy5maWxlbmFtZSk7CiAgICB9KQp9CiAgfQogICAg\n\n}");

/***/ }),

/***/ "events":
/*!*************************!*\
  !*** external "events" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("events");

/***/ }),

/***/ "fs":
/*!*********************!*\
  !*** external "fs" ***!
  \*********************/
/***/ ((module) => {

"use strict";
module.exports = require("fs");

/***/ }),

/***/ "http":
/*!***********************!*\
  !*** external "http" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("http");

/***/ }),

/***/ "http2":
/*!************************!*\
  !*** external "http2" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("http2");

/***/ }),

/***/ "https":
/*!************************!*\
  !*** external "https" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("https");

/***/ }),

/***/ "next/dist/compiled/next-server/pages.runtime.dev.js":
/*!**********************************************************************!*\
  !*** external "next/dist/compiled/next-server/pages.runtime.dev.js" ***!
  \**********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/pages.runtime.dev.js");

/***/ }),

/***/ "node:crypto":
/*!******************************!*\
  !*** external "node:crypto" ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = require("node:crypto");

/***/ }),

/***/ "os":
/*!*********************!*\
  !*** external "os" ***!
  \*********************/
/***/ ((module) => {

"use strict";
module.exports = require("os");

/***/ }),

/***/ "path":
/*!***********************!*\
  !*** external "path" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("path");

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("react");

/***/ }),

/***/ "react-dom":
/*!****************************!*\
  !*** external "react-dom" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = require("react-dom");

/***/ }),

/***/ "stream":
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("stream");

/***/ }),

/***/ "tty":
/*!**********************!*\
  !*** external "tty" ***!
  \**********************/
/***/ ((module) => {

"use strict";
module.exports = require("tty");

/***/ }),

/***/ "url":
/*!**********************!*\
  !*** external "url" ***!
  \**********************/
/***/ ((module) => {

"use strict";
module.exports = require("url");

/***/ }),

/***/ "util":
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("util");

/***/ }),

/***/ "webpack/container/reference/Host":
/*!*****************************************************************************!*\
  !*** external "host@http://localhost:3000/_next/static/ssr/remoteEntry.js" ***!
  \*****************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";
var __webpack_error__ = new Error();
module.exports = new Promise((resolve, reject) => {
	if(typeof host !== "undefined") return resolve();
	__webpack_require__.l("http://localhost:3000/_next/static/ssr/remoteEntry.js", (event) => {
		if(typeof host !== "undefined") return resolve();
		var errorType = event && (event.type === 'load' ? 'missing' : event.type);
		var realSrc = event && event.target && event.target.src;
		__webpack_error__.message = 'Loading script failed.\n(' + errorType + ': ' + realSrc + ')';
		__webpack_error__.name = 'ScriptExternalLoadError';
		__webpack_error__.type = errorType;
		__webpack_error__.request = realSrc;
		reject(__webpack_error__);
	}, "host");
}).then(() => (host));

/***/ }),

/***/ "zlib":
/*!***********************!*\
  !*** external "zlib" ***!
  \***********************/
/***/ ((module) => {

"use strict";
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
].reduce((p, handler) => (handler('pages/_app', p), p), promises)
).then(() => (__webpack_require__.X(0, ["vendor-chunks/@module-federation","vendor-chunks/federation","vendor-chunks/@mui","vendor-chunks/@emotion","vendor-chunks/prop-types","vendor-chunks/react-transition-group","vendor-chunks/@babel","vendor-chunks/stylis","vendor-chunks/hoist-non-react-statics","vendor-chunks/react-is","vendor-chunks/object-assign","vendor-chunks/dom-helpers","vendor-chunks/clsx"], () => (__webpack_exec__("data:text/javascript;base64,CiAgICBpZih0eXBlb2YgbW9kdWxlICE9PSAndW5kZWZpbmVkJykgewogICAgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUgPSBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZSB8fCBuZXcgU2V0KCk7CiAgICBtb2R1bGUuZmlsZW5hbWUgJiYgZ2xvYmFsVGhpcy5lbnRyeUNodW5rQ2FjaGUuYWRkKG1vZHVsZS5maWxlbmFtZSk7CiAgICBpZihtb2R1bGUuY2hpbGRyZW4pIHsKICAgIG1vZHVsZS5jaGlsZHJlbi5mb3JFYWNoKGZ1bmN0aW9uKGMpIHsKICAgICAgYy5maWxlbmFtZSAmJiBnbG9iYWxUaGlzLmVudHJ5Q2h1bmtDYWNoZS5hZGQoYy5maWxlbmFtZSk7CiAgICB9KQp9CiAgfQogICAg"), __webpack_exec__("./src/pages/_app.tsx")))));
module.exports = __webpack_exports__;

})();