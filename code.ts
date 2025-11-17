const NodeHTMLMap = {
                            FRAME:                "div",
                            GROUP:                "div",
                            COMPONENT:            "div",
                            INSTANCE:             "div",
                            RECTANGLE:            "div" as "div" | "svg",
                            ELLIPSE:              "svg",
                            VECTOR:               "svg",
                            TEXT:                 "span" as "span" | "p",
                            STAR:                 "svg",
                            POLYGON:              "svg",
                            BOOLEAN_OPERATION:    "svg",
                            TABLE:                "table"} as const;

const SupportedNodeTypes = {BooleanOperationNode: "BOOLEAN_OPERATION",
                            ComponentNode:        "COMPONENT",
                            EllipseNode:          "ELLIPSE",
                            FrameNode:            "FRAME",
                            GroupNode:            "GROUP",
                            InstanceNode:         "INSTANCE",
                            PolygonNode:          "POLYGON",
                            RectangleNode:        "RECTANGLE",
                            StarNode:             "STAR",
                            TableNode:            "TABLE",
                            TextNode:             "TEXT",
                            VectorNode:           "VECTOR"} as const;

const NodeProperties = {
  cornerRadius: 0 as number,
  gridColumnCount: 0 as number,
  gridColumnGap: 0 as number,
  gridColumnSpan: 0 as number,
  gridRowCount: 0 as number,
  gridRowGap: 0 as number,
  gridRowSpan: 0 as number,
  height: 0 as number,
  itemSpacing: 0 as number,
  layoutGrow: 0 as number,
  opacity: 0 as number,
  paddingBottom: 0 as number,
  paddingLeft: 0 as number,
  paddingRight: 0 as number,
  paddingTop: 0 as number,
  paragraphIndent: 0 as number,
  paragraphSpacing: 0 as number,
  rotation: 0 as number, // transform function
  strokeWeight: 0 as number | typeof figma.mixed,
  strokeBottomWeight: 0 as number,
  strokeLeftWeight: 0 as number,
  strokeRightWeight: 0 as number,
  strokeTopWeight: 0 as number,
  width: 0 as number,
  x: 0 as number,
  y: 0 as number,
  characters: "" as string,
  id: "" as string,
  name: "" as string,
  blendMode: "NORMAL" as "NORMAL" | "DARKEN" | "MULTIPLY" | "SCREEN" | "OVERLAY" | "LIGHTEN" | "COLOR_DODGE" | "COLOR_BURN" | "DIFFERENCE" | "EXCLUSION" | "HUE" | "SATURATION" | "LUMINOSITY",
  counterAxisAlignContent: 'AUTO' as "AUTO" | "SPACE_BETWEEN", // func layoutWrap set to "WRAP"
  counterAxisAlignItems: 'MIN' as "MIN" | "MAX" | "CENTER" | "BASELINE", // func Applicable only on "HORIZONTAL" or "VERTICAL" auto-layout frames
  counterAxisSizingMode: 'FIXED' as "FIXED" | "AUTO", // func Applicable only on auto-layout frames
  counterAxisSpacing: 0 as number | null, // func Applicable only on "HORIZONTAL" or "VERTICAL" auto-layout frames with layoutWrap set to "WRAP"
  fontSize: 0 as number, 
  fontWeight: 0 as number,
  gridChildHorizontalAlign: 'MIN' as "MIN" | "CENTER" | "MAX" | "AUTO", // func Applicable only on direct children of grid auto-layout frames
  gridChildVerticalAlign: 'MIN' as "MIN" | "CENTER" | "MAX" | "AUTO", // func Applicable only on direct children of grid auto-layout frames
  handleMirroring: "NONE" as "NONE" | "ANGLE" | "ANGLE_AND_LENGTH" | typeof figma.mixed,
  layoutAlign: 'MIN' as "MIN" | "CENTER" | "MAX" | "STRETCH" | "INHERIT", // Applicable only on direct children of auto-layout frames
  layoutMode: "NONE" as "NONE" | "HORIZONTAL" | "VERTICAL" | "GRID",
  layoutPositioning: 'AUTO' as "AUTO" | "ABSOLUTE",
  layoutSizingHorizontal: 'FIXED' as "FIXED" | "HUG" | "FILL", // func Applicable only on auto-layout frames, their children, and text nodes
  layoutSizingVertical: 'FIXED' as "FIXED" | "HUG" | "FILL", // func Applicable only on auto-layout frames, their children, and text nodes
  layoutWrap: 'NO_WRAP' as "NO_WRAP" | "WRAP",
  maskType: "ALPHA" as "ALPHA" | "VECTOR" | "LUMINANCE",
  maxHeight: 0 as number | null, // Applicable only to auto-layout frames and their direct children
  maxWidth: 0 as number | null, // Applicable only to auto-layout frames and their direct children
  minHeight: 0 as number | null, // Applicable only to auto-layout frames and their direct children
  minWidth: 0 as number | null, // Applicable only to auto-layout frames and their direct children
  overflowDirection: "NONE" as OverflowDirection,
  primaryAxisAlignItems: 'MIN' as "MIN" | "MAX" | "CENTER" | "SPACE_BETWEEN", // func Applicable only on "HORIZONTAL" or "VERTICAL" auto-layout frames
  primaryAxisSizingMode: 'FIXED' as "FIXED" | "AUTO", // func Applicable only on auto-layout frames
  strokeAlign: 'CENTER' as "CENTER" | "INSIDE" | "OUTSIDE",
  strokeCap: "NONE" as "NONE" | "ROUND" | "SQUARE" | "ARROW_LINES" | "ARROW_EQUILATERAL" | "DIAMOND_FILLED" | "TRIANGLE_FILLED" | "CIRCLE_FILLED",
  strokeJoin: "MITER" as "MITER" | "BEVEL" | "ROUND",
  textCase: "ORIGINAL" as "ORIGINAL" | "UPPER" | "LOWER" | "TITLE" | "SMALL_CAPS" | "SMALL_CAPS_FORCED" | typeof figma.mixed,
  textDecoration: "NONE" as TextDecoration,
  textDecorationColor: {} as TextDecorationColor | typeof figma.mixed | null,
  textDecorationStyle: "SOLID" as TextDecorationStyle,
  isAsset: false as boolean, // func for image detection
  visible: true as boolean,
  children: [] as SceneNode[],
  effects: [] as Effect[], // complicated func
  fillGeometry: [] as VectorPath[],
  fills: [] as Paint[] | typeof figma.mixed,
  gridColumnSizes: [] as GridTrackSize[], // in change mode
  gridRowSizes: [] as GridTrackSize[], // in change mode
  reactions: [] as Reaction[],
  relativeTransform: [] as Transform[],
  strokeGeometry: [] as VectorPath[],
  strokes: [] as Paint[] | typeof figma.mixed,
  vectorPaths: [] as VectorPath[],
  absoluteBoundingBox: {} as Rect,
  absoluteRenderBounds: {} as Rect,
  fontName: {} as FontName | typeof figma.mixed,
  inferredAutoLayout: {} as InferredAutoLayoutResult,
  letterSpacing: {} as LetterSpacing | typeof figma.mixed,
  lineHeight: {} as LineHeight | typeof figma.mixed,
  parent: null as Readonly<(BaseNode & ChildrenMixin) | null>,
  vectorNetwork: {} as VectorNetwork,
};

const CSSProperties = {
  "align-content": "stretch" as "stretch" | "center" | "flex-start" | "flex-end" | "space-between" | "space-around" | "initial" | "inherit",
  "align-items": "stretch" as "stretch" | "center" | "flex-start" | "flex-end" | "baseline" | "initial" | "inherit",
  "align-self": "auto" as "auto" | "stretch" | "center" | "flex-start" | "flex-end" | "baseline" | "initial" | "inherit",
  "background-blend-mode": "normal" as "normal" | "multiply" | "screen" | "overlay" | "darken" | "lighten" | "color-dodge" | "saturation" | "[color]" | "luminosity",
  "background-clip": "border-box" as "border-box" | "padding-box" | "content-box" | "initial" | "inherit",
  "background-color": "color" as string,
  "background-repeat": "repeat" as "repeat" | "repeat-x" | "repeat-y" | "no-repeat" | "space" | "round" | "initial" | "inherit",
  "background-size": "auto" as "auto" | 0 as number | 0 as number | "cover" | "contain" | "initial" | "inherit",
  "border-color": "color" as Paint | "transparent" | "initial" | "inherit",
  "border-radius": 0 as number,
  "border-style": "none" as "none" | "hidden" | "dotted" | "dashed" | "solid" | "double" | "groove" | "ridge" | "inset" | "outset" | "initial" | "inherit",
  "border-width": 0 as number,
  "border-bottom-width": 0 as number,
  "border-left-width": 0 as number,
  "border-right-width": 0 as number,
  "border-top-width": 0 as number,
  "box-shadow": "none" as "none" | "h-offset" | "v-offset" | "blur" | "spread" | "color" as Paint | "inset" | "initial" | "inherit",
  "box-sizing": "content-box" as "content-box" | "border-box" | "initial" | "inherit",
  "color": "color" as Paint | "initial" | "inherit",
  "column-count": "auto" as "auto" | 0 as number | "initial" | "inherit",
  "column-gap": "normal" as "normal" | 0 as number | "initial" | "inherit",
  "column-span": "none" as "none" | "all" | "initial" | "inherit",
  "column-width": "auto" as "auto" | 0 as number | "initial" | "inherit",
  "cursor": "auto" as "auto" | "alias" | "all-scroll" | "auto" | "cell" | "context-menu" | "col-resize" | "copy" | "crosshair" | "default" | "e-resize" | "ew-resize" | "grab" | "grabbing" | "help" | "move" | "n-resize" | "ne-resize" | "nesw-resize" | "ns-resize" | "nw-resize" | "nwse-resize" | "no-drop" | "none" | "not-allowed" | "pointer" | "progress" | "row-resize" | "s-resize" | "se-resize" | "sw-resize" | "text" | "URL" | "vertical-text" | "w-resize" | "wait" | "zoom-in" | "zoom-out" | "initial" | "inherit",
  "display": "inline" as "inline" | "block" | "contents" | "flex" | "grid" | "inline-block" | "inline-flex" | "inline-grid" | "inline-table" | "list-item" | "run-in" | "table" | "table-caption" | "table-column-group" | "table-header-group" | "table-footer-group" | "table-row-group" | "table-cell" | "table-column" | "table-row" | "none" | "initial" | "inherit",
  "flex-basis": "auto" as "auto" | 0 as number | "initial" | "inherit",
  "flex-direction": "row" as "row" | "row-reverse" | "column" | "column-reverse" | "initial" | "inherit",
  "flex-flow": "flex-direction" as "flex-direction" | "flex-wrap" | "initial" | "inherit",
  "flex-grow": 0 as number | "initial" | "inherit",
  "flex-shrink": 0 as number | "initial" | "inherit",
  "flex-wrap": "nowrap" as "nowrap" | "wrap",
  "float": "none" as "none" | "left" | "right" | "initial" | "inherit",
  "font-family": "family-name" as "family-name" | "generic-family" | "initial" | "inherit",
  "font-size": 0 as number,
  "font-stretch": "ultra-condensed" as "ultra-condensed" | "extra-condensed" | "condensed" | "semi-condensed" | "normal" | "semi-expanded" | "expanded" | "extra-expanded" | "ultra-expanded" | "initial" | "inherit",
  "font-style": "normal" as "normal" | "italic" | "oblique" | "initial" | "inherit",
  "font-variant": "normal" as "normal" | "small-caps" | "initial" | "inherit",
  "font-weight":  0 as number,
  "grid-column-end": "auto" as "auto" | 0 as number | "column-line",
  "grid-column-gap": 0 as number,
  "grid-column-start": "auto" as "auto" | 0 as number | "column-line",
  "grid-row-end": "auto" as "auto" | 0 as number | "row-line",
  "grid-row-gap": 0 as number,
  "grid-row-start": "auto" as "auto" | "row-line",
  "grid-template-columns": "none" as "none" | "auto" | "max-content" | "min-content" | 0 as number | "initial" | "inherit",
  "grid-template-rows": "none" as "none" | "auto" | "max-content" | "min-content" | 0 as number,
  "height": "auto" as "auto" | 0 as number | "initial" | "inherit" | "max-content" | "min-content" | "fit-content",
  "id": "" as string,
  "justify-content": "flex-start" as "flex-start" | "flex-end" | "center" | "space-between" | "space-around" | "initial" | "inherit",
  "left": "auto" as "auto" | 0 as number | "initial" | "inherit",
  "letter-spacing": "normal" as "normal" | 0 as number | "initial" | "inherit",
  "line-height": "normal" as "normal" | 0 as number | "initial" | "inherit",
  "margin": 0 as number | "initial" | "inherit" | "auto",
  "margin-bottom": "0" as number | "initial" | "inherit" | "auto",
  "margin-left": "0" as number | "initial" | "inherit" | "auto",
  "margin-right": "0" as number | "initial" | "inherit" | "auto",
  "margin-top": "0" as number | "initial" | "inherit" | "auto",
  "max-height": "none" as "none" | 0 as number | "initial" | "inherit" | "max-content" | "min-content" | "fit-content",
  "max-width": "none" as "none" | 0 as number | "initial" | "inherit" | "max-content" | "min-content" | "fit-content",
  "min-height": "0" as number | "initial" | "inherit" | "max-content" | "min-content" | "fit-content",
  "min-width": "0" as number | "initial" | "inherit" | "max-content" | "min-content" | "fit-content",
  "mix-blend-mode": "normal" as "normal" | "darken" | "multiply" | "screen" | "overlay" | "lighten" | "color-dodge" | "color-burn" | "difference" | "exclusion" | "hue" | "saturation" | "luminosity",
  "opacity": 0 as number,
  "order": "0" as number | "initial" | "inherit",
  "outline-color": "invert" as "invert" | "color" as Paint | "initial" | "inherit",
  "outline-offset": "0" as number | "initial" | "inherit",
  "outline-style": "none" as "none" | "hidden" | "dotted" | "dashed" | "solid" | "double" | "groove" | "ridge" | "inset" | "outset" | "initial" | "inherit",
  "outline-width": "medium" as "medium" | "thin" | "thick" | 0 as number | "initial" | "inherit",
  "overflow": "hidden" as "hidden" | "auto",
  "overflow-x": "hidden" as "hidden" | "auto",
  "overflow-y": "hidden" as "hidden" | "auto",
  "padding": "0" as number | "initial" | "inherit",
  "padding-bottom": 0 as number,
  "padding-left": 0 as number,
  "padding-right": 0 as number,
  "padding-top": 0 as number,
  "position": "absolute" as "absolute" | "relative",
  "resize": "none" as "none" | "both" | "horizontal" | "vertical" | "initial" | "inherit",
  "right": "auto" as "auto" | 0 as number | "initial" | "inherit",
  "text-align": "left" as "left" | "right" | "center" | "justify" | "initial" | "inherit",
  "text-indent": 0 as number,
  "text-decoration-line": "none" as "none" | "underline" |"line-through",
  "text-decoration-style": "solid" as "solid" | "wavy" | "dotted",
  "text-overflow": "clip" as "clip" | "ellipsis" | "string" | "initial" | "inherit",
  "top": "auto" as "auto" | 0 as number | "initial" | "inherit",
  "user-select": "auto" as "auto" | "none" | "text" | "all",
  "width": "auto" as "auto" | 0 as number | "initial" | "inherit" | "max-content" | "min-content" | "fit-content",
  "-webkit-text-stroke": "none" as "none" | "inherit" | "initial" | number,
  "z-index": "auto" as "auto" | 0 as number | "initial" | "inherit",
  "gap": 0 as number,
  "inset": "auto" as "auto" | 0 as number,
}


function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b]
    .map(x => {
      const hex = Math.round(x * 255).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    })
    .join('');
}

function rgbaToString(r: number, g: number, b: number, a: number): string {
  return `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${a})`;
}

type NodeProps = typeof NodeProperties;
type CSSProps = typeof CSSProperties;
type Nodetypes = keyof typeof SupportedNodeTypes;
type NodetypesValues = typeof SupportedNodeTypes[Nodetypes];
type CSSMapping = [keyof CSSProps, string | number];

function mapNodeToCSSProperty<K extends keyof NodeProps>(
  key: K,
  value: NodeProps[K],
  nodeType: NodetypesValues,
  node?: SceneNode
): CSSMapping[] {
  
  switch (key) {
    case "cornerRadius": {
      const val = value as number;
      if (val > 0) {return [["border-radius", `${val}px`]];}
      return [];}
    case "itemSpacing": {
      const val = value as number;
      if (val > 0) {return [["gap", `${val}px`]];}
      return []}
    case "opacity": {
      const val = value as number;
      if (0 <= val && val < 1) {return [["opacity", val]];}
      return [];}
    case "paddingBottom": {
      const val = value as number;
      if (val > 0) {return [["padding-bottom", `${val}px`]];}
      return [];}
    case "paddingLeft": {
      const val = value as number;
      if (val > 0) {return [["padding-left", `${val}px`]];}
      return [];}
    case "paddingRight": {
      const val = value as number;
      if (val > 0) {return [["padding-right", `${val}px`]];}
      return [];}
    case "paddingTop": {
      const val = value as number;
      if (val > 0) {return [["padding-top", `${val}px`]];}
      return [];}
    case "paragraphIndent": {
      const val = value as number;
      if (val > 0) {return [["text-indent", `${val}px`]];}
      return [];}
    case "paragraphSpacing": {
      const val = value as number;
      if (val > 0) {return [["margin", `${val}px`]];}
      return [];}
    case "strokeWeight": {
      const weight = value as number | typeof figma.mixed;
      if (weight === figma.mixed) {
        return [];
      }
      const frameTypes: NodetypesValues[] = ["FRAME", "COMPONENT", "INSTANCE"];
      if (frameTypes.indexOf(nodeType) !== -1) {
        return [["border-width", `${String(weight)}px`]];
      }
      return [];
    }
    case "strokeBottomWeight": {
      const weight = value as number;
      const frameTypes: NodetypesValues[] = ["FRAME", "COMPONENT", "INSTANCE"];
      if (frameTypes.indexOf(nodeType) !== -1) {
        return [["border-bottom-width", `${weight}px`]];
      }
      return [];
    }    
    case "strokeLeftWeight": {
      const weight = value as number;
      const frameTypes: NodetypesValues[] = ["FRAME", "COMPONENT", "INSTANCE"];
      if (frameTypes.indexOf(nodeType) !== -1) {
        return [["border-left-width", `${weight}px`]];
      }
      return [];
    }    
    case "strokeRightWeight": {
      const weight = value as number;
      const frameTypes: NodetypesValues[] = ["FRAME", "COMPONENT", "INSTANCE"];
      if (frameTypes.indexOf(nodeType) !== -1) {
        return [["border-right-width", `${weight}px`]];
      }
      return [];
    }    
    case "strokeTopWeight": {
      const weight = value as number;
      const frameTypes: NodetypesValues[] = ["FRAME", "COMPONENT", "INSTANCE"];
      if (frameTypes.indexOf(nodeType) !== -1) {
        return [["border-top-width", `${weight}px`]];
      }
      return [];
    }    
    case "blendMode": {
      const mode = value as NodeProps["blendMode"];
      const blendMap: Record<typeof mode, string> = {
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
      return [["mix-blend-mode", blendMap[mode] ?? "normal"]];
    }    
    case "fontSize":
      {return [["font-size", `${value as number}px`]];}    
    case "fontWeight":
      {return [["font-weight", `${value as number}`]];}    
    case "layoutPositioning": {
      const pos = value as NodeProps["layoutPositioning"];
      const posMap: Record<typeof pos, string> = {
        "AUTO": "relative",
        "ABSOLUTE": "absolute"
      };
      return [["position", posMap[pos]]];
    }    
    case "overflowDirection": {
      const dir = value as NodeProps["overflowDirection"];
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
      const decoration = value as NodeProps["textDecoration"];
      const decorationMap: Record<typeof decoration, string> = {
        "NONE": "none",
        "UNDERLINE": "underline",
        "STRIKETHROUGH": "line-through"
      };
      return [["text-decoration-line", decorationMap[decoration]]];
    }    
    case "textDecorationStyle": {
      const style = value as NodeProps["textDecorationStyle"];
      const styleMap: Record<typeof style, string> = {
        "SOLID": "solid",
        "WAVY": "wavy",
        "DOTTED": "dotted"
      };
      return [["text-decoration-style", styleMap[style]]];
    }    
    case "layoutMode": {
      const mode = value as NodeProps["layoutMode"];
      const css: CSSMapping[] = [];      
      switch (mode) {
        case "NONE":
          {css.push(["display", "block"]);
          break;}        
        case "GRID":
          {css.push(["display", "grid"]);
          break;}        
        case "HORIZONTAL":
        case "VERTICAL": {
          css.push(["display", "flex"]);
          css.push(["flex-direction", mode === "HORIZONTAL" ? "row" : "column"]);
          if (node && "primaryAxisAlignItems" in node) {
            const primaryAlign = node.primaryAxisAlignItems;
            switch (primaryAlign) {
              case "MIN":
                {css.push(["justify-content", "flex-start"]);
                break;}
              case "MAX":
                {css.push(["justify-content", "flex-end"]);
                break;}
              case "CENTER":
                {css.push(["justify-content", "center"]);
                break;}
              case "SPACE_BETWEEN":
                {css.push(["justify-content", "space-between"]);
                break;}
            }
          }          
          if (node && "counterAxisAlignItems" in node) {
            const counterAlign = node.counterAxisAlignItems;
            switch (counterAlign) {
              case "MIN":
                {css.push(["align-items", "flex-start"]);
                break;}
              case "MAX":
                {css.push(["align-items", "flex-end"]);
                break;}
              case "CENTER":
                {css.push(["align-items", "center"]);
                break;}
              case "BASELINE":
                {css.push(["align-items", "baseline"]);
                break;}
            }
          }
          break;
        }
      }
      return css;
    }
    case "layoutWrap": {
      const wrap = value as NodeProps["layoutWrap"];
      const wrapMap: Record<typeof wrap, string> = {
        "NO_WRAP": "nowrap",
        "WRAP": "wrap"
      };
      return [["flex-wrap", wrapMap[wrap]]];
    }
    case "fills": {
      const fills = value as Paint[];
      if (!fills || fills.length === 0) return [];
      const fill = fills[0];
      if (!fill.visible) return [];
      if (fill.type === "SOLID") {
        const { r, g, b } = fill.color;
        const alpha = fill.opacity ?? 1;
        const color = alpha < 1
          ? rgbaToString(r, g, b, alpha)
          : rgbToHex(r, g, b);
        if (nodeType === "TEXT") {
          return [["color", color]];
        } else {
          return [["background-color", color]];
        }
      }
      return [];
    }
    case "strokes": {
      const strokes = value as Paint[];
      if (!strokes || strokes.length === 0) return [];
      const stroke = strokes[0];
      if (!stroke.visible) return [];
      if (stroke.type === "SOLID") {
        const { r, g, b } = stroke.color;
        const alpha = stroke.opacity ?? 1;
        const color =
          alpha < 1 ? rgbaToString(r, g, b, alpha) : rgbToHex(r, g, b);
        if (nodeType === "TEXT") {
          const strokeWeight = (node as TextNode).strokeWeight;
          if (strokeWeight === figma.mixed) {
            return [];
          }
          return [
            ["-webkit-text-stroke", `${strokeWeight}px ${color}`],
          ];
        }
        const strokeWeight = (node as any).strokeWeight;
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
      if (!node) return [];
      if (value === "FILL") return [["width", "100%"]];
      if (value === "HUG") return [["width", "auto"]];
      return [["width", `${node.width}px`]];
    }
    case "layoutSizingVertical": {
      if (!node) return [];      
      if (value === "FILL") return [["height", "100%"]];
      if (value === "HUG") return [["height", "auto"]];
      return [["height", `${node.height}px`]];
    }
    case "visible": {
      const isVisible = value as boolean;
      if (!isVisible) {
        return [["display", "none"]];
      }
      return [];
    }
    case "lineHeight": {
      const lineHeight = value as LineHeight;
      if (!lineHeight || typeof lineHeight !== "object") return [];
      if ("unit" in lineHeight === false) return [];
      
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
      {return [];}
    default:
      {return [];}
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

function shouldIncludeCSSValue(cssKey: keyof CSSProps, value: string | number): boolean {
  if (value === undefined || value === null || value === "") {
    return false;
  }
  return true;
}

function escapeHTML(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isVectorNode(node: SceneNode): boolean {
  const vectorTypes = ["VECTOR", "BOOLEAN_OPERATION", "ELLIPSE", "POLYGON", "STAR"];
  return (vectorTypes.indexOf(node.type) !== -1);
}

function hasOnlyVectorChildren(node: SceneNode): boolean {
  if (!("children" in node)) return false;
  const children = node.children as SceneNode[];
  if (children.length === 0) return false;
  return children.every(child => isVectorNode(child) || hasOnlyVectorChildren(child));
}

function shouldExportAsSVG(node: SceneNode): boolean {
  if (isVectorNode(node)) return true;
  if (hasOnlyVectorChildren(node)) return true;  
  return false;
}

async function exportNodeAsSVG(node: SceneNode): Promise<string | null> {
  try {
    if ("visible" in node && !node.visible) {
      return null;
    }    
    const svgData = await node.exportAsync({
      format: "SVG",
      svgIdAttribute: true
    });    
    const svgString = String.fromCharCode.apply(null, Array.from(svgData));
    return svgString;
  } catch (e) {
    console.warn(`Failed to export SVG for ${node.name}:`, e);
    return null;
  }
}

async function processReactions(node: SceneNode, className: string): Promise<string> {
  let hoverCSS = "";
  try {
    if (!("reactions" in node) || !node.reactions || node.reactions.length === 0) {
      return "";
    }
    const reactions = node.reactions as Reaction[];
    for (const reaction of reactions) {
      if (!reaction || !reaction.trigger || !reaction.action) continue;
      if (reaction.trigger.type === "MOUSE_ENTER") {
        const action = reaction.action;
        if (action.type === "NODE") {
          const nodeAction = action as any;
          if (nodeAction.destinationId) {
            try {
              const targetNode = await figma.getNodeByIdAsync(nodeAction.destinationId);
              if (targetNode && "fills" in targetNode) {
                const hoverStyles: Record<string, string | number> = {};
                if (Array.isArray(targetNode.fills) && targetNode.fills.length > 0) {
                  const fill = targetNode.fills[0];
                  if (fill.visible && fill.type === "SOLID") {
                    const { r, g, b } = fill.color;
                    const alpha = fill.opacity ?? 1;
                    const color =
                      alpha < 1
                        ? rgbaToString(r, g, b, alpha)
                        : rgbToHex(r, g, b);
                    if (targetNode.type === "TEXT") {
                      hoverStyles["color"] = color;
                    } else {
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
            } catch (e) {
              console.warn(`Failed to process reaction target node:`, e);
            }
          }
        }
        if (!hoverCSS) {
          hoverCSS += `.${className}:hover {\n  cursor: pointer;\n}\n`;
        }
      }
    }
  } catch (e) {
    console.warn(`Error processing reactions for ${node.name}:`, e);
  }
  return hoverCSS;
}

async function buildHTMLandCSS(node: SceneNode): Promise<{ html: string; css: string }> {
  let html = "";
  let css = "";
  let nodeCount = 0;
  const svgExportCache = new Map<string, string | null>();
  async function traverse(current: SceneNode, skipChildren: boolean = false): Promise<void> {
    const className = "node-" + current.id.replace(/[:;]/g, "-");
    const nodeType = current.type as NodetypesValues;
    const results: Record<string, string | number> = {};
    if (shouldExportAsSVG(current) && !svgExportCache.has(current.id)) {
      const svgContent = await exportNodeAsSVG(current);
      svgExportCache.set(current.id, svgContent);      
      if (svgContent) {
        css += `.${className} {\n display: inline-block;\n }\n`;
        html += `<div class="${className}">\n${svgContent}\n</div>\n`;
        return;
      }
    }
    for (const key in current) {
      if (forbiddenKeys.indexOf(key) !== -1) continue;
      try {
        const value = (current as any)[key];
        if (
          typeof value === "number" ||
          typeof value === "string" ||
          typeof value === "boolean" ||
          Array.isArray(value) ||
          (typeof value === "object" && value !== null) ||
          value === figma.mixed
        ) {
          const mappings = mapNodeToCSSProperty(
            key as keyof NodeProps,
            value,
            nodeType,
            current
          );
          for (const [cssKey, cssValue] of mappings) {
            if (shouldIncludeCSSValue(cssKey, cssValue)) {
              results[cssKey] = cssValue;
            }
          }
        }
      } catch (e) {
        console.warn(`Property ${key} on ${current.name} caused:`, e);
      }
    }
    const styleRules = Object.entries(results)
      .map(([k, v]) => `  ${k}: ${v};\n`)
      .join("");    
    if (styleRules) {
      css += `.${className} {\n${styleRules}}\n`;
    }
    const hoverCSS = await processReactions(current, className);
    if (hoverCSS) {
      css += hoverCSS;
    }
    let tag = "div";
    if (nodeType === "TEXT") tag = "span";
    html += `<${tag} class="${className}">\n`;
    if (nodeType === "TEXT") {
      const textNode = current as TextNode;
      const text = textNode.characters ? escapeHTML(textNode.characters) : "";
      html += text;
    }
    if (!skipChildren && "children" in current && current.children) {
      for (const child of current.children) {
        await traverse(child);
      }
    }
    html += `</${tag}>\n`;
    nodeCount++;
    figma.ui.postMessage({
      type: "update-progress",
      payload: { nodeCount },
    });
  }
  await traverse(node);
  return { html, css };
}

figma.showUI(__html__, { width: 300, height: 200 });
let isPluginUIExpanded = false;

figma.ui.onmessage = async (msg) => {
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
      } else {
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
};

