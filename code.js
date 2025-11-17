"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const NodeHTMLMap = {
    FRAME: "div",
    GROUP: "div",
    COMPONENT: "div",
    INSTANCE: "div",
    RECTANGLE: "div",
    ELLIPSE: "svg",
    VECTOR: "svg",
    TEXT: "span",
    STAR: "svg",
    POLYGON: "svg",
    BOOLEAN_OPERATION: "svg",
    TABLE: "table"
};
const SupportedNodeTypes = { BooleanOperationNode: "BOOLEAN_OPERATION",
    ComponentNode: "COMPONENT",
    EllipseNode: "ELLIPSE",
    FrameNode: "FRAME",
    GroupNode: "GROUP",
    InstanceNode: "INSTANCE",
    PolygonNode: "POLYGON",
    RectangleNode: "RECTANGLE",
    StarNode: "STAR",
    TableNode: "TABLE",
    TextNode: "TEXT",
    VectorNode: "VECTOR" };
const NodeProperties = {
    cornerRadius: 0,
    gridColumnCount: 0,
    gridColumnGap: 0,
    gridColumnSpan: 0,
    gridRowCount: 0,
    gridRowGap: 0,
    gridRowSpan: 0,
    height: 0,
    itemSpacing: 0,
    layoutGrow: 0,
    opacity: 0,
    paddingBottom: 0,
    paddingLeft: 0,
    paddingRight: 0,
    paddingTop: 0,
    paragraphIndent: 0,
    paragraphSpacing: 0,
    rotation: 0, // transform function
    strokeWeight: 0,
    strokeBottomWeight: 0,
    strokeLeftWeight: 0,
    strokeRightWeight: 0,
    strokeTopWeight: 0,
    width: 0,
    x: 0,
    y: 0,
    characters: "",
    id: "",
    name: "",
    blendMode: "NORMAL",
    counterAxisAlignContent: 'AUTO', // func layoutWrap set to "WRAP"
    counterAxisAlignItems: 'MIN', // func Applicable only on "HORIZONTAL" or "VERTICAL" auto-layout frames
    counterAxisSizingMode: 'FIXED', // func Applicable only on auto-layout frames
    counterAxisSpacing: 0, // func Applicable only on "HORIZONTAL" or "VERTICAL" auto-layout frames with layoutWrap set to "WRAP"
    fontSize: 0,
    fontWeight: 0,
    gridChildHorizontalAlign: 'MIN', // func Applicable only on direct children of grid auto-layout frames
    gridChildVerticalAlign: 'MIN', // func Applicable only on direct children of grid auto-layout frames
    handleMirroring: "NONE",
    layoutAlign: 'MIN', // Applicable only on direct children of auto-layout frames
    layoutMode: "NONE",
    layoutPositioning: 'AUTO',
    layoutSizingHorizontal: 'FIXED', // func Applicable only on auto-layout frames, their children, and text nodes
    layoutSizingVertical: 'FIXED', // func Applicable only on auto-layout frames, their children, and text nodes
    layoutWrap: 'NO_WRAP',
    maskType: "ALPHA",
    maxHeight: 0, // Applicable only to auto-layout frames and their direct children
    maxWidth: 0, // Applicable only to auto-layout frames and their direct children
    minHeight: 0, // Applicable only to auto-layout frames and their direct children
    minWidth: 0, // Applicable only to auto-layout frames and their direct children
    overflowDirection: "NONE",
    primaryAxisAlignItems: 'MIN', // func Applicable only on "HORIZONTAL" or "VERTICAL" auto-layout frames
    primaryAxisSizingMode: 'FIXED', // func Applicable only on auto-layout frames
    strokeAlign: 'CENTER',
    strokeCap: "NONE",
    strokeJoin: "MITER",
    textCase: "ORIGINAL",
    textDecoration: "NONE",
    textDecorationColor: {},
    textDecorationStyle: "SOLID",
    isAsset: false, // func for image detection
    visible: true,
    children: [],
    effects: [], // complicated func
    fillGeometry: [],
    fills: [],
    gridColumnSizes: [], // in change mode
    gridRowSizes: [], // in change mode
    reactions: [],
    relativeTransform: [],
    strokeGeometry: [],
    strokes: [],
    vectorPaths: [],
    absoluteBoundingBox: {},
    absoluteRenderBounds: {},
    fontName: {},
    inferredAutoLayout: {},
    letterSpacing: {},
    lineHeight: {},
    parent: null,
    vectorNetwork: {},
};
const CSSProperties = {
    "align-content": "stretch",
    "align-items": "stretch",
    "align-self": "auto",
    "background-blend-mode": "normal",
    "background-clip": "border-box",
    "background-color": "color",
    "background-repeat": "repeat",
    "background-size": "auto",
    "border-color": "color",
    "border-radius": 0,
    "border-style": "none",
    "border-width": 0,
    "border-bottom-width": 0,
    "border-left-width": 0,
    "border-right-width": 0,
    "border-top-width": 0,
    "box-shadow": "none",
    "box-sizing": "content-box",
    "color": "color",
    "column-count": "auto",
    "column-gap": "normal",
    "column-span": "none",
    "column-width": "auto",
    "cursor": "auto",
    "display": "inline",
    "flex-basis": "auto",
    "flex-direction": "row",
    "flex-flow": "flex-direction",
    "flex-grow": 0,
    "flex-shrink": 0,
    "flex-wrap": "nowrap",
    "float": "none",
    "font-family": "family-name",
    "font-size": 0,
    "font-stretch": "ultra-condensed",
    "font-style": "normal",
    "font-variant": "normal",
    "font-weight": 0,
    "grid-column-end": "auto",
    "grid-column-gap": 0,
    "grid-column-start": "auto",
    "grid-row-end": "auto",
    "grid-row-gap": 0,
    "grid-row-start": "auto",
    "grid-template-columns": "none",
    "grid-template-rows": "none",
    "height": "auto",
    "id": "",
    "justify-content": "flex-start",
    "left": "auto",
    "letter-spacing": "normal",
    "line-height": "normal",
    "margin": 0,
    "margin-bottom": "0",
    "margin-left": "0",
    "margin-right": "0",
    "margin-top": "0",
    "max-height": "none",
    "max-width": "none",
    "min-height": "0",
    "min-width": "0",
    "mix-blend-mode": "normal",
    "opacity": 0,
    "order": "0",
    "outline-color": "invert",
    "outline-offset": "0",
    "outline-style": "none",
    "outline-width": "medium",
    "overflow": "hidden",
    "overflow-x": "hidden",
    "overflow-y": "hidden",
    "padding": "0",
    "padding-bottom": 0,
    "padding-left": 0,
    "padding-right": 0,
    "padding-top": 0,
    "position": "absolute",
    "resize": "none",
    "right": "auto",
    "text-align": "left",
    "text-indent": 0,
    "text-decoration-line": "none",
    "text-decoration-style": "solid",
    "text-overflow": "clip",
    "top": "auto",
    "user-select": "auto",
    "width": "auto",
    "-webkit-text-stroke": "none",
    "z-index": "auto",
    "gap": 0,
    "inset": "auto",
};
function rgbToHex(r, g, b) {
    return '#' + [r, g, b]
        .map(x => {
        const hex = Math.round(x * 255).toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    })
        .join('');
}
function rgbaToString(r, g, b, a) {
    return `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${a})`;
}
function mapNodeToCSSProperty(key, value, nodeType, node) {
    var _a, _b, _c;
    switch (key) {
        case "cornerRadius": {
            const val = value;
            if (val > 0) {
                return [["border-radius", `${val}px`]];
            }
            return [];
        }
        case "itemSpacing": {
            const val = value;
            if (val > 0) {
                return [["gap", `${val}px`]];
            }
            return [];
        }
        case "opacity": {
            const val = value;
            if (0 <= val && val < 1) {
                return [["opacity", val]];
            }
            return [];
        }
        case "paddingBottom": {
            const val = value;
            if (val > 0) {
                return [["padding-bottom", `${val}px`]];
            }
            return [];
        }
        case "paddingLeft": {
            const val = value;
            if (val > 0) {
                return [["padding-left", `${val}px`]];
            }
            return [];
        }
        case "paddingRight": {
            const val = value;
            if (val > 0) {
                return [["padding-right", `${val}px`]];
            }
            return [];
        }
        case "paddingTop": {
            const val = value;
            if (val > 0) {
                return [["padding-top", `${val}px`]];
            }
            return [];
        }
        case "paragraphIndent": {
            const val = value;
            if (val > 0) {
                return [["text-indent", `${val}px`]];
            }
            return [];
        }
        case "paragraphSpacing": {
            const val = value;
            if (val > 0) {
                return [["margin", `${val}px`]];
            }
            return [];
        }
        case "strokeWeight": {
            const weight = value;
            if (weight === figma.mixed) {
                return [];
            }
            const frameTypes = ["FRAME", "COMPONENT", "INSTANCE"];
            if (frameTypes.indexOf(nodeType) !== -1) {
                return [["border-width", `${String(weight)}px`]];
            }
            return [];
        }
        case "strokeBottomWeight": {
            const weight = value;
            const frameTypes = ["FRAME", "COMPONENT", "INSTANCE"];
            if (frameTypes.indexOf(nodeType) !== -1) {
                return [["border-bottom-width", `${weight}px`]];
            }
            return [];
        }
        case "strokeLeftWeight": {
            const weight = value;
            const frameTypes = ["FRAME", "COMPONENT", "INSTANCE"];
            if (frameTypes.indexOf(nodeType) !== -1) {
                return [["border-left-width", `${weight}px`]];
            }
            return [];
        }
        case "strokeRightWeight": {
            const weight = value;
            const frameTypes = ["FRAME", "COMPONENT", "INSTANCE"];
            if (frameTypes.indexOf(nodeType) !== -1) {
                return [["border-right-width", `${weight}px`]];
            }
            return [];
        }
        case "strokeTopWeight": {
            const weight = value;
            const frameTypes = ["FRAME", "COMPONENT", "INSTANCE"];
            if (frameTypes.indexOf(nodeType) !== -1) {
                return [["border-top-width", `${weight}px`]];
            }
            return [];
        }
        case "blendMode": {
            const mode = value;
            const blendMap = {
                "NORMAL": "normal",
                "DARKEN": "darken",
                "MULTIPLY": "multiply",
                "SCREEN": "screen",
                "OVERLAY": "overlay",
                "LIGHTEN": "lighten",
                "COLOR_DODGE": "color-dodge",
                "COLOR_BURN": "color-burn",
                "DIFFERENCE": "difference",
                "EXCLUSION": "exclusion",
                "HUE": "hue",
                "SATURATION": "saturation",
                "LUMINOSITY": "luminosity"
            };
            return [["mix-blend-mode", (_a = blendMap[mode]) !== null && _a !== void 0 ? _a : "normal"]];
        }
        case "fontSize":
            {
                return [["font-size", `${value}px`]];
            }
        case "fontWeight":
            {
                return [["font-weight", `${value}`]];
            }
        case "layoutPositioning": {
            const pos = value;
            const posMap = {
                "AUTO": "relative",
                "ABSOLUTE": "absolute"
            };
            return [["position", posMap[pos]]];
        }
        case "overflowDirection": {
            const dir = value;
            switch (dir) {
                case "HORIZONTAL":
                    return [["overflow-x", "auto"], ["overflow-y", "hidden"]];
                case "VERTICAL":
                    return [["overflow-y", "auto"], ["overflow-x", "hidden"]];
                case "BOTH":
                    return [["overflow", "auto"]];
                default:
                    return [];
            }
        }
        case "textDecoration": {
            const decoration = value;
            const decorationMap = {
                "NONE": "none",
                "UNDERLINE": "underline",
                "STRIKETHROUGH": "line-through"
            };
            return [["text-decoration-line", decorationMap[decoration]]];
        }
        case "textDecorationStyle": {
            const style = value;
            const styleMap = {
                "SOLID": "solid",
                "WAVY": "wavy",
                "DOTTED": "dotted"
            };
            return [["text-decoration-style", styleMap[style]]];
        }
        case "layoutMode": {
            const mode = value;
            const css = [];
            switch (mode) {
                case "NONE":
                    {
                        css.push(["display", "block"]);
                        break;
                    }
                case "GRID":
                    {
                        css.push(["display", "grid"]);
                        break;
                    }
                case "HORIZONTAL":
                case "VERTICAL": {
                    css.push(["display", "flex"]);
                    css.push(["flex-direction", mode === "HORIZONTAL" ? "row" : "column"]);
                    if (node && "primaryAxisAlignItems" in node) {
                        const primaryAlign = node.primaryAxisAlignItems;
                        switch (primaryAlign) {
                            case "MIN":
                                {
                                    css.push(["justify-content", "flex-start"]);
                                    break;
                                }
                            case "MAX":
                                {
                                    css.push(["justify-content", "flex-end"]);
                                    break;
                                }
                            case "CENTER":
                                {
                                    css.push(["justify-content", "center"]);
                                    break;
                                }
                            case "SPACE_BETWEEN":
                                {
                                    css.push(["justify-content", "space-between"]);
                                    break;
                                }
                        }
                    }
                    if (node && "counterAxisAlignItems" in node) {
                        const counterAlign = node.counterAxisAlignItems;
                        switch (counterAlign) {
                            case "MIN":
                                {
                                    css.push(["align-items", "flex-start"]);
                                    break;
                                }
                            case "MAX":
                                {
                                    css.push(["align-items", "flex-end"]);
                                    break;
                                }
                            case "CENTER":
                                {
                                    css.push(["align-items", "center"]);
                                    break;
                                }
                            case "BASELINE":
                                {
                                    css.push(["align-items", "baseline"]);
                                    break;
                                }
                        }
                    }
                    break;
                }
            }
            return css;
        }
        case "layoutWrap": {
            const wrap = value;
            const wrapMap = {
                "NO_WRAP": "nowrap",
                "WRAP": "wrap"
            };
            return [["flex-wrap", wrapMap[wrap]]];
        }
        case "fills": {
            const fills = value;
            if (!fills || fills.length === 0)
                return [];
            const fill = fills[0];
            if (!fill.visible)
                return [];
            if (fill.type === "SOLID") {
                const { r, g, b } = fill.color;
                const alpha = (_b = fill.opacity) !== null && _b !== void 0 ? _b : 1;
                const color = alpha < 1
                    ? rgbaToString(r, g, b, alpha)
                    : rgbToHex(r, g, b);
                if (nodeType === "TEXT") {
                    return [["color", color]];
                }
                else {
                    return [["background-color", color]];
                }
            }
            return [];
        }
        case "strokes": {
            const strokes = value;
            if (!strokes || strokes.length === 0)
                return [];
            const stroke = strokes[0];
            if (!stroke.visible)
                return [];
            if (stroke.type === "SOLID") {
                const { r, g, b } = stroke.color;
                const alpha = (_c = stroke.opacity) !== null && _c !== void 0 ? _c : 1;
                const color = alpha < 1 ? rgbaToString(r, g, b, alpha) : rgbToHex(r, g, b);
                if (nodeType === "TEXT") {
                    const strokeWeight = node.strokeWeight;
                    if (strokeWeight === figma.mixed) {
                        return [];
                    }
                    return [
                        ["-webkit-text-stroke", `${strokeWeight}px ${color}`],
                    ];
                }
                const strokeWeight = node.strokeWeight;
                if (strokeWeight === figma.mixed) {
                    return [
                        ["border-color", color],
                        ["border-style", "solid"],
                    ];
                }
                return [
                    ["border-color", color],
                    ["border-width", `${strokeWeight}px`],
                    ["border-style", "solid"],
                ];
            }
            return [];
        }
        case "layoutSizingHorizontal": {
            if (!node)
                return [];
            if (value === "FILL")
                return [["width", "100%"]];
            if (value === "HUG")
                return [["width", "auto"]];
            return [["width", `${node.width}px`]];
        }
        case "layoutSizingVertical": {
            if (!node)
                return [];
            if (value === "FILL")
                return [["height", "100%"]];
            if (value === "HUG")
                return [["height", "auto"]];
            return [["height", `${node.height}px`]];
        }
        case "visible": {
            const isVisible = value;
            if (!isVisible) {
                return [["display", "none"]];
            }
            return [];
        }
        case "lineHeight": {
            const lineHeight = value;
            if (!lineHeight || typeof lineHeight !== "object")
                return [];
            if ("unit" in lineHeight === false)
                return [];
            if (lineHeight.unit === "PIXELS") {
                return [["line-height", `${lineHeight.value}px`]];
            }
            if (lineHeight.unit === "PERCENT") {
                const percentValue = lineHeight.value / 100;
                return [["line-height", percentValue.toString()]];
            }
            return [];
        }
        case "id":
        case "name":
        case "characters":
            {
                return [];
            }
        default:
            {
                return [];
            }
    }
}
const forbiddenKeys = [
    "mainComponent",
    "masterComponent",
    "componentProperties",
    "componentPropertyReferences",
    "constrainProportions",
    "horizontalPadding",
    "instances",
    "variantProperties",
    "verticalPadding",
    "remote",
    "documentationLinks"
];
function shouldIncludeCSSValue(cssKey, value) {
    if (value === undefined || value === null || value === "") {
        return false;
    }
    return true;
}
function escapeHTML(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}
function isVectorNode(node) {
    const vectorTypes = ["VECTOR", "BOOLEAN_OPERATION", "ELLIPSE", "POLYGON", "STAR"];
    return (vectorTypes.indexOf(node.type) !== -1);
}
function hasOnlyVectorChildren(node) {
    if (!("children" in node))
        return false;
    const children = node.children;
    if (children.length === 0)
        return false;
    return children.every(child => isVectorNode(child) || hasOnlyVectorChildren(child));
}
function shouldExportAsSVG(node) {
    if (isVectorNode(node))
        return true;
    if (hasOnlyVectorChildren(node))
        return true;
    return false;
}
function exportNodeAsSVG(node) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            if ("visible" in node && !node.visible) {
                return null;
            }
            const svgData = yield node.exportAsync({
                format: "SVG",
                svgIdAttribute: true
            });
            const svgString = String.fromCharCode.apply(null, Array.from(svgData));
            return svgString;
        }
        catch (e) {
            console.warn(`Failed to export SVG for ${node.name}:`, e);
            return null;
        }
    });
}
function processReactions(node, className) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        let hoverCSS = "";
        try {
            if (!("reactions" in node) || !node.reactions || node.reactions.length === 0) {
                return "";
            }
            const reactions = node.reactions;
            for (const reaction of reactions) {
                if (!reaction || !reaction.trigger || !reaction.action)
                    continue;
                if (reaction.trigger.type === "MOUSE_ENTER") {
                    const action = reaction.action;
                    if (action.type === "NODE") {
                        const nodeAction = action;
                        if (nodeAction.destinationId) {
                            try {
                                const targetNode = yield figma.getNodeByIdAsync(nodeAction.destinationId);
                                if (targetNode && "fills" in targetNode) {
                                    const hoverStyles = {};
                                    if (Array.isArray(targetNode.fills) && targetNode.fills.length > 0) {
                                        const fill = targetNode.fills[0];
                                        if (fill.visible && fill.type === "SOLID") {
                                            const { r, g, b } = fill.color;
                                            const alpha = (_a = fill.opacity) !== null && _a !== void 0 ? _a : 1;
                                            const color = alpha < 1
                                                ? rgbaToString(r, g, b, alpha)
                                                : rgbToHex(r, g, b);
                                            if (targetNode.type === "TEXT") {
                                                hoverStyles["color"] = color;
                                            }
                                            else {
                                                hoverStyles["background-color"] = color;
                                            }
                                        }
                                    }
                                    if ("opacity" in targetNode && targetNode.opacity !== undefined) {
                                        const opacity = targetNode.opacity;
                                        if (opacity < 1) {
                                            hoverStyles["opacity"] = opacity;
                                        }
                                    }
                                    if ("rotation" in targetNode && targetNode.rotation !== 0) {
                                        hoverStyles["transform"] = `rotate(${targetNode.rotation}deg)`;
                                    }
                                    if (Object.keys(hoverStyles).length > 0) {
                                        const hoverRules = Object.entries(hoverStyles)
                                            .map(([k, v]) => `  ${k}: ${v};\n`)
                                            .join("");
                                        hoverCSS += `.${className}:hover {\n${hoverRules}}\n`;
                                    }
                                }
                            }
                            catch (e) {
                                console.warn(`Failed to process reaction target node:`, e);
                            }
                        }
                    }
                    if (!hoverCSS) {
                        hoverCSS += `.${className}:hover {\n  cursor: pointer;\n}\n`;
                    }
                }
            }
        }
        catch (e) {
            console.warn(`Error processing reactions for ${node.name}:`, e);
        }
        return hoverCSS;
    });
}
function buildHTMLandCSS(node) {
    return __awaiter(this, void 0, void 0, function* () {
        let html = "";
        let css = "";
        let nodeCount = 0;
        const svgExportCache = new Map();
        function traverse(current_1) {
            return __awaiter(this, arguments, void 0, function* (current, skipChildren = false) {
                const className = "node-" + current.id.replace(/[:;]/g, "-");
                const nodeType = current.type;
                const results = {};
                if (shouldExportAsSVG(current) && !svgExportCache.has(current.id)) {
                    const svgContent = yield exportNodeAsSVG(current);
                    svgExportCache.set(current.id, svgContent);
                    if (svgContent) {
                        css += `.${className} {\n display: inline-block;\n }\n`;
                        html += `<div class="${className}">\n${svgContent}\n</div>\n`;
                        return;
                    }
                }
                for (const key in current) {
                    if (forbiddenKeys.indexOf(key) !== -1)
                        continue;
                    try {
                        const value = current[key];
                        if (typeof value === "number" ||
                            typeof value === "string" ||
                            typeof value === "boolean" ||
                            Array.isArray(value) ||
                            (typeof value === "object" && value !== null) ||
                            value === figma.mixed) {
                            const mappings = mapNodeToCSSProperty(key, value, nodeType, current);
                            for (const [cssKey, cssValue] of mappings) {
                                if (shouldIncludeCSSValue(cssKey, cssValue)) {
                                    results[cssKey] = cssValue;
                                }
                            }
                        }
                    }
                    catch (e) {
                        console.warn(`Property ${key} on ${current.name} caused:`, e);
                    }
                }
                const styleRules = Object.entries(results)
                    .map(([k, v]) => `  ${k}: ${v};\n`)
                    .join("");
                if (styleRules) {
                    css += `.${className} {\n${styleRules}}\n`;
                }
                const hoverCSS = yield processReactions(current, className);
                if (hoverCSS) {
                    css += hoverCSS;
                }
                let tag = "div";
                if (nodeType === "TEXT")
                    tag = "span";
                html += `<${tag} class="${className}">\n`;
                if (nodeType === "TEXT") {
                    const textNode = current;
                    const text = textNode.characters ? escapeHTML(textNode.characters) : "";
                    html += text;
                }
                if (!skipChildren && "children" in current && current.children) {
                    for (const child of current.children) {
                        yield traverse(child);
                    }
                }
                html += `</${tag}>\n`;
                nodeCount++;
                figma.ui.postMessage({
                    type: "update-progress",
                    payload: { nodeCount },
                });
            });
        }
        yield traverse(node);
        return { html, css };
    });
}
figma.showUI(__html__, { width: 300, height: 200 });
let isPluginUIExpanded = false;
figma.ui.onmessage = (msg) => __awaiter(void 0, void 0, void 0, function* () {
    switch (msg.type) {
        case "generate-html": {
            const sel = figma.currentPage.selection;
            if (sel.length === 1) {
                const node = sel[0];
                buildHTMLandCSS(node).then(({ html, css }) => {
                    figma.ui.postMessage({
                        type: "export-html-css",
                        payload: { html, css }
                    });
                }).catch(err => {
                    console.error("Error building HTML/CSS:", err);
                    figma.notify("Error building HTML/CSS");
                });
            }
            else {
                figma.notify("Choose one frame or component to export");
            }
            break;
        }
        case "expandUImessage": {
            isPluginUIExpanded = !isPluginUIExpanded;
            switch (isPluginUIExpanded) {
                case true:
                    figma.ui.resize(1920, 1200);
                    break;
                case false:
                    figma.ui.resize(300, 200);
                    break;
            }
            break;
        }
    }
});
