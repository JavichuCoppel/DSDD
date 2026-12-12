// Generado por herramientas/componentes/compilar.mjs. No editar: se regenera con «npm run componentes».

// web/DsAvatar.jsx
import React2, { forwardRef, useState } from "react";
import { chakra as chakra2, Float, useSlotRecipe, VisuallyHidden } from "@chakra-ui/react";

// web/iconos.jsx
import React from "react";
import { chakra } from "@chakra-ui/react";

// generado/componentes/iconos.mjs
var TRAZOS = {
  "cargando": {
    "d": "M14.204 3.24435C14.6214 2.52877 15.5402 2.28689 16.2557 2.70431C19.6982 4.71249 21.2963 7.78183 21.5096 10.8361C21.7183 13.825 20.6003 16.7969 18.6591 18.7121C16.8193 20.5271 14.4287 21.4352 12.0399 21.4992C12.0055 21.5002 11.9713 21.4987 11.9374 21.4973C9.50044 21.5336 7.05044 20.561 5.203 18.594C3.3801 16.657 2.30147 13.5844 2.58093 10.5637C2.86904 7.45143 4.60386 4.37662 8.37097 2.63791C9.12312 2.29077 10.015 2.61919 10.3622 3.37131C10.7091 4.12336 10.3807 5.01533 9.62878 5.36252C6.89627 6.62371 5.76422 8.72354 5.56824 10.8401C5.36408 13.0471 6.18308 15.2582 7.38855 16.5383L7.3905 16.5403C8.67416 17.9068 10.3401 18.5411 11.9598 18.4983C11.9725 18.4979 11.9853 18.4993 11.9979 18.4992C13.6709 18.4455 15.304 17.8082 16.5526 16.5764C17.8382 15.3079 18.6674 13.2069 18.5165 11.0451C18.37 8.94861 17.3012 6.78791 14.744 5.29611C14.0285 4.87874 13.7868 3.95989 14.204 3.24435Z"
  },
  "borrar": {
    "d": "M 17.56 2.56 C 18.15 1.97 18.15 1.03 17.56 0.44 C 16.98 -0.15 16.03 -0.15 15.44 0.44 L 9 6.88 L 2.56 0.44 C 1.97 -0.15 1.03 -0.15 0.44 0.44 C -0.15 1.03 -0.15 1.97 0.44 2.56 L 6.88 9 L 0.44 15.44 C -0.15 16.03 -0.15 16.98 0.44 17.56 C 1.03 18.15 1.97 18.15 2.56 17.56 L 9 11.12 L 15.44 17.56 C 16.03 18.15 16.98 18.15 17.56 17.56 C 18.15 16.98 18.15 16.03 17.56 15.44 L 11.12 9 L 17.56 2.56 Z",
    "desplazamiento": [
      2.998,
      2.998
    ]
  },
  "contrasena": {
    "d": "M6.16126 7.11425C7.7617 5.97303 9.77101 5 12 5C14.229 5 16.2383 5.97303 17.8387 7.11425C19.4477 8.26157 20.7203 9.63352 21.4899 10.554L21.4957 10.5611C21.8293 10.9719 22 11.4852 22 12C22 12.5148 21.8293 13.028 21.4957 13.4389L21.4899 13.4461C20.7203 14.3665 19.4477 15.7384 17.8387 16.8857C16.2383 18.027 14.229 19 12 19C9.77101 19 7.7617 18.027 6.16126 16.8857C4.55229 15.7384 3.27966 14.3665 2.51018 13.446L2.50425 13.4389C2.17065 13.0281 2 12.5148 2 12C2 11.4852 2.17071 10.972 2.50431 10.5611L2.51013 10.5539C3.27961 9.63348 4.55229 8.26157 6.16126 7.11425ZM15 12C15 13.5815 13.7752 15 12 15C10.2248 15 9 13.5815 9 12C9 10.4185 10.1883 9 11.9635 9C13.7387 9 15 10.4185 15 12Z"
  },
  "error": {
    "d": "M 10 20 C 15.8 20 20 15.8 20 10 C 20 4.2 15.8 0 10 0 C 4.2 0 0 4.2 0 10 C 0 15.8 4.2 20 10 20 Z M 10 4.19 C 10.62 4.19 11.12 4.69 11.12 5.31 L 11.12 10.19 C 11.12 10.81 10.62 11.31 10 11.31 C 9.38 11.31 8.88 10.81 8.88 10.19 L 8.88 5.31 C 8.88 4.69 9.38 4.19 10 4.19 Z M 11.5 14.31 C 11.5 15.14 10.83 15.81 10 15.81 C 9.17 15.81 8.5 15.14 8.5 14.31 C 8.5 13.48 9.17 12.81 10 12.81 C 10.83 12.81 11.5 13.48 11.5 14.31 Z",
    "desplazamiento": [
      2,
      2
    ]
  },
  "checkmark": {
    "d": "M 10 20 C 15.52 20 20 15.52 20 10 C 20 4.48 15.52 0 10 0 C 4.48 0 0 4.48 0 10 C 0 15.52 4.48 20 10 20 Z M 15 7.46 C 15.37 6.99 15.3 6.32 14.84 5.95 C 14.37 5.58 13.7 5.65 13.33 6.12 L 8.27 12.45 L 6.24 10.93 C 5.77 10.57 5.09 10.67 4.74 11.14 C 4.38 11.62 4.48 12.29 4.95 12.64 L 7.81 14.79 C 8.27 15.13 8.93 15.05 9.29 14.6 L 15 7.46 Z",
    "desplazamiento": [
      2,
      2
    ]
  },
  "userProfile": {
    "d": "M12 14C6.195 14 2 17.035 2 22H22C22 17.035 17.805 14 12 14Z M12 12.5C14.8995 12.5 17.25 10.1495 17.25 7.25C17.25 4.35051 14.8995 2 12 2C9.1005 2 6.75 4.35051 6.75 7.25C6.75 10.1495 9.1005 12.5 12 12.5Z"
  }
};

// web/iconos.jsx
import { jsx } from "react/jsx-runtime";
function Icono({ nombre, ...resto }) {
  const t = TRAZOS[nombre];
  return /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", focusable: "false", ...resto, children: /* @__PURE__ */ jsx("path", { d: t.d, fillRule: "evenodd", transform: t.desplazamiento ? `translate(${t.desplazamiento[0]} ${t.desplazamiento[1]})` : void 0 }) });
}
var Gira = chakra("span", {
  base: {
    display: "inline-flex",
    "& svg": { width: "1.2em", height: "1.2em" },
    animation: "dsddGiro 1s linear infinite",
    "@media (prefers-reduced-motion: reduce)": { animation: "none" }
  }
});
function Cargando() {
  return /* @__PURE__ */ jsx(Gira, { children: /* @__PURE__ */ jsx(Icono, { nombre: "cargando" }) });
}

// web/DsAvatar.jsx
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
var ESTADO = { available: "disponible", unavailable: "no disponible", inactive: "sin actividad" };
function iniciales(nombre) {
  if (!nombre) return null;
  const partes = nombre.trim().split(/\s+/);
  const letras = partes.length === 1 ? nombre.trim().slice(0, 2) : partes.map((p) => p[0]).join("").slice(0, 2);
  return letras.toUpperCase();
}
var DsAvatar = forwardRef(function DsAvatar2(props, ref) {
  const { size = "md", src, name, status = "none", label, decorative = false, ...resto } = props;
  const [imgError, setImgError] = useState(false);
  const receta = useSlotRecipe({ key: "dsddAvatar" });
  const estilos = receta({ size });
  const nombreAccesible = [label || name, ESTADO[status]].filter(Boolean).join(", ");
  const ins = iniciales(name);
  const mostrarImagen = src && !imgError;
  return /* @__PURE__ */ jsxs(
    chakra2.span,
    {
      ref,
      "data-dsdd-avatar": "",
      css: estilos.container,
      role: "img",
      "aria-label": decorative ? void 0 : nombreAccesible || void 0,
      "aria-hidden": decorative ? "true" : void 0,
      ...resto,
      children: [
        mostrarImagen && /* @__PURE__ */ jsx2(
          chakra2.img,
          {
            css: estilos.image,
            src,
            alt: "",
            onError: () => setImgError(true)
          }
        ),
        !mostrarImagen && (ins ? /* @__PURE__ */ jsx2(chakra2.span, { css: estilos.initials, "aria-hidden": "true", children: ins }) : /* @__PURE__ */ jsx2(chakra2.span, { css: estilos.icon, "aria-hidden": "true", children: /* @__PURE__ */ jsx2(Icono, { nombre: "userProfile" }) })),
        status !== "none" && /* @__PURE__ */ jsx2(Float, { placement: "bottom-end", children: /* @__PURE__ */ jsx2(
          chakra2.span,
          {
            css: estilos.statusIndicator,
            "data-status": status,
            "data-dsdd-status": ""
          }
        ) })
      ]
    }
  );
});

// web/DsBadge.jsx
import React3, { forwardRef as forwardRef2 } from "react";
import { chakra as chakra3, useRecipe, VisuallyHidden as VisuallyHidden2 } from "@chakra-ui/react";
import { Fragment, jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
var DsBadge = forwardRef2(function DsBadge2({ variant, appearance, accessibilityLabel, children, ...resto }, ref) {
  const estilos = useRecipe({ key: "dsddBadge" })({ variant, appearance: variant === "promotion" ? "subtle" : appearance });
  return /* @__PURE__ */ jsx3(chakra3.span, { ref, css: estilos, "data-dsdd-badge": "", ...resto, children: accessibilityLabel ? /* @__PURE__ */ jsxs2(Fragment, { children: [
    /* @__PURE__ */ jsx3(chakra3.span, { display: "contents", "aria-hidden": "true", children }),
    /* @__PURE__ */ jsx3(VisuallyHidden2, { children: accessibilityLabel })
  ] }) : children });
});

// web/DsButton.jsx
import React5, { forwardRef as forwardRef3 } from "react";
import { Button } from "@chakra-ui/react";

// web/pista.jsx
import React4, { useId } from "react";
import { chakra as chakra4 } from "@chakra-ui/react";
import { jsx as jsx4 } from "react/jsx-runtime";
function usePista(hint, describedBy) {
  const id = "dsdd-pista-" + useId().replace(/[^A-Za-z0-9_-]/g, "");
  if (!hint) return [describedBy, null];
  return [[describedBy, id].filter(Boolean).join(" "), /* @__PURE__ */ jsx4(chakra4.span, { id, hidden: true, children: hint }, "pista")];
}

// web/DsButton.jsx
import { Fragment as Fragment2, jsx as jsx5, jsxs as jsxs3 } from "react/jsx-runtime";
var DsButton = forwardRef3(function DsButton2({ loading = false, spinner, hint, "aria-describedby": describedBy, ...resto }, ref) {
  const [describe, pista] = usePista(hint, describedBy);
  const boton = /* @__PURE__ */ jsx5(Button, { ref, loading, "aria-busy": loading || void 0, spinner: spinner ?? /* @__PURE__ */ jsx5(Cargando, {}), "aria-describedby": describe, ...resto });
  return pista ? /* @__PURE__ */ jsxs3(Fragment2, { children: [
    boton,
    pista
  ] }) : boton;
});

// web/DsCountdown.jsx
import React7, { forwardRef as forwardRef5, useEffect, useMemo, useRef, useState as useState2 } from "react";
import { chakra as chakra5, useSlotRecipe as useSlotRecipe3, VisuallyHidden as VisuallyHidden3 } from "@chakra-ui/react";

// web/DsIconButton.jsx
import React6, { forwardRef as forwardRef4 } from "react";
import { Button as Button2, Portal, Tooltip, useSlotRecipe as useSlotRecipe2 } from "@chakra-ui/react";

// generado/componentes/recetas.mjs
var recetas = {
  "avatar": {
    "className": "dsdd-avatar",
    "slots": [
      "container",
      "initials",
      "icon",
      "image",
      "statusIndicator"
    ],
    "base": {
      "container": {
        "position": "relative",
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "borderRadius": "{radii.avatar.radius}",
        "bg": "{colors.avatar.bg.default}",
        "color": "{colors.avatar.text.default}",
        "fontFamily": "{fonts.avatar.font-family}",
        "fontWeight": "{fontWeights.avatar.font-weight}",
        "lineHeight": "{lineHeights.avatar.line-height}",
        "flexShrink": 0,
        "userSelect": "none"
      },
      "initials": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center"
      },
      "icon": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "color": "{colors.avatar.icon.default}",
        "flexShrink": 0,
        "& svg": {
          "width": "100%",
          "height": "100%"
        }
      },
      "image": {
        "position": "absolute",
        "inset": 0,
        "width": "100%",
        "height": "100%",
        "objectFit": "cover",
        "objectPosition": "center",
        "borderRadius": "{radii.avatar.radius}"
      },
      "statusIndicator": {
        "position": "relative",
        "borderRadius": "{radii.avatar.radius}",
        "boxShadow": "0 0 0 2px {colors.avatar.status.ring}",
        '&[data-status="available"]': {
          "bg": "{colors.avatar.status.available.bg}"
        },
        '&[data-status="unavailable"]': {
          "bg": "{colors.avatar.status.unavailable.bg}"
        },
        '&[data-status="inactive"]': {
          "bg": "{colors.avatar.status.inactive.bg}",
          "boxShadow": "0 0 0 2px {colors.avatar.status.ring}, inset 0 0 0 1px {colors.avatar.status.inactive.border}"
        }
      }
    },
    "variants": {
      "size": {
        "sm": {
          "container": {
            "width": "{spacing.avatar.size.sm.box}",
            "height": "{spacing.avatar.size.sm.box}",
            "fontSize": "{fontSizes.avatar.size.sm.font-size}"
          },
          "icon": {
            "width": "{spacing.avatar.size.sm.icon-size}",
            "height": "{spacing.avatar.size.sm.icon-size}"
          },
          "statusIndicator": {
            "width": "{spacing.avatar.size.sm.status-size}",
            "height": "{spacing.avatar.size.sm.status-size}"
          }
        },
        "md": {
          "container": {
            "width": "{spacing.avatar.size.md.box}",
            "height": "{spacing.avatar.size.md.box}",
            "fontSize": "{fontSizes.avatar.size.md.font-size}"
          },
          "icon": {
            "width": "{spacing.avatar.size.md.icon-size}",
            "height": "{spacing.avatar.size.md.icon-size}"
          },
          "statusIndicator": {
            "width": "{spacing.avatar.size.md.status-size}",
            "height": "{spacing.avatar.size.md.status-size}"
          }
        },
        "lg": {
          "container": {
            "width": "{spacing.avatar.size.lg.box}",
            "height": "{spacing.avatar.size.lg.box}",
            "fontSize": "{fontSizes.avatar.size.lg.font-size}"
          },
          "icon": {
            "width": "{spacing.avatar.size.lg.icon-size}",
            "height": "{spacing.avatar.size.lg.icon-size}"
          },
          "statusIndicator": {
            "width": "{spacing.avatar.size.lg.status-size}",
            "height": "{spacing.avatar.size.lg.status-size}"
          }
        }
      }
    },
    "defaultVariants": {
      "size": "md"
    }
  },
  "badge": {
    "className": "dsdd-badge",
    "base": {
      "display": "inline-flex",
      "alignItems": "center",
      "verticalAlign": "middle",
      "whiteSpace": "nowrap",
      "gap": "{spacing.badge.gap}",
      "paddingInline": "{spacing.badge.padding-horizontal}",
      "paddingBlock": "{spacing.badge.padding-vertical}",
      "borderRadius": "{radii.badge.radius}",
      "fontFamily": "{fonts.badge.font-family}",
      "fontSize": "{fontSizes.badge.font-size}",
      "fontWeight": "{fontWeights.badge.font-weight}",
      "lineHeight": "{lineHeights.badge.line-height}",
      "& svg": {
        "width": "{spacing.badge.icon-size}",
        "height": "{spacing.badge.icon-size}",
        "flexShrink": 0
      }
    },
    "variants": {
      "variant": {
        "neutral": {
          "bg": "{colors.badge.neutral.bg.default}",
          "color": "{colors.badge.neutral.text.default}",
          "& svg": {
            "color": "{colors.badge.neutral.icon.default}"
          }
        },
        "info": {
          "bg": "{colors.badge.info.bg.default}",
          "color": "{colors.badge.info.text.default}",
          "& svg": {
            "color": "{colors.badge.info.icon.default}"
          }
        },
        "success": {
          "bg": "{colors.badge.success.bg.default}",
          "color": "{colors.badge.success.text.default}",
          "& svg": {
            "color": "{colors.badge.success.icon.default}"
          }
        },
        "warning": {
          "bg": "{colors.badge.warning.bg.default}",
          "color": "{colors.badge.warning.text.default}",
          "& svg": {
            "color": "{colors.badge.warning.icon.default}"
          }
        },
        "error": {
          "bg": "{colors.badge.error.bg.default}",
          "color": "{colors.badge.error.text.default}",
          "& svg": {
            "color": "{colors.badge.error.icon.default}"
          }
        },
        "promotion": {
          "bg": "{colors.badge.promotion.bg.default}",
          "color": "{colors.badge.promotion.text.default}",
          "& svg": {
            "color": "{colors.badge.promotion.icon.default}"
          }
        }
      },
      "appearance": {
        "subtle": {},
        "plain": {
          "bg": "transparent",
          "paddingInline": "{spacing.badge.plain.padding-horizontal}"
        }
      }
    },
    "compoundVariants": [
      {
        "variant": "neutral",
        "appearance": "plain",
        "css": {
          "color": "{colors.badge.plain.neutral.text.default}",
          "& svg": {
            "color": "{colors.badge.plain.neutral.icon.default}"
          }
        }
      },
      {
        "variant": "info",
        "appearance": "plain",
        "css": {
          "color": "{colors.badge.plain.info.text.default}",
          "& svg": {
            "color": "{colors.badge.plain.info.icon.default}"
          }
        }
      },
      {
        "variant": "success",
        "appearance": "plain",
        "css": {
          "color": "{colors.badge.plain.success.text.default}",
          "& svg": {
            "color": "{colors.badge.plain.success.icon.default}"
          }
        }
      },
      {
        "variant": "warning",
        "appearance": "plain",
        "css": {
          "color": "{colors.badge.plain.warning.text.default}",
          "& svg": {
            "color": "{colors.badge.plain.warning.icon.default}"
          }
        }
      },
      {
        "variant": "error",
        "appearance": "plain",
        "css": {
          "color": "{colors.badge.plain.error.text.default}",
          "& svg": {
            "color": "{colors.badge.plain.error.icon.default}"
          }
        }
      }
    ],
    "defaultVariants": {
      "variant": "neutral",
      "appearance": "subtle"
    }
  },
  "button": {
    "className": "dsdd-button",
    "base": {
      "display": "inline-flex",
      "alignItems": "center",
      "justifyContent": "center",
      "flexShrink": 0,
      "position": "relative",
      "fontFamily": "{fonts.button.font-family}",
      "fontWeight": "{fontWeights.button.font-weight}",
      "lineHeight": "{lineHeights.button.line-height}",
      "borderRadius": "{radii.button.radius}",
      "borderWidth": "{borderWidths.button.border-width}",
      "borderStyle": "solid",
      "cursor": "pointer",
      "userSelect": "none",
      "textAlign": "center",
      "textDecoration": "none",
      "appearance": "none",
      "outline": "none",
      "transitionProperty": "background-color, color, border-color, box-shadow",
      "transitionDuration": "{durations.button.transition-duration}",
      "transitionTimingFunction": "{easings.button.transition-easing}",
      "_focusVisible": {
        "outlineStyle": "solid",
        "outlineWidth": "{spacing.button.focus-ring.width}",
        "outlineOffset": "{spacing.button.focus-ring.offset}"
      },
      "&:is(:disabled, [disabled], [data-disabled]):not([data-loading])": {
        "cursor": "not-allowed"
      },
      "&[data-loading]": {
        "cursor": "progress"
      },
      "& svg": {
        "flexShrink": 0
      }
    },
    "variants": {
      "variant": {
        "primary": {
          "bg": "{colors.button.primary.bg.default}",
          "color": "{colors.button.primary.text.default}",
          "borderColor": "{colors.button.primary.border.default}",
          "outlineColor": "{colors.button.primary.focus-ring}",
          "&:is(:hover, [data-hover]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.button.primary.bg.hover}",
            "color": "{colors.button.primary.text.hover}",
            "borderColor": "{colors.button.primary.border.hover}"
          },
          "&:is(:active, [data-active]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.button.primary.bg.active}",
            "color": "{colors.button.primary.text.active}",
            "borderColor": "{colors.button.primary.border.active}"
          },
          "&:is(:disabled, [disabled], [data-disabled]):not([data-loading])": {
            "bg": "{colors.button.primary.bg.disabled}",
            "color": "{colors.button.primary.text.disabled}",
            "borderColor": "{colors.button.primary.border.disabled}"
          },
          "&[data-loading], &[data-loading]:is(:disabled, [disabled], [data-disabled])": {
            "bg": "{colors.button.primary.bg.default}",
            "color": "{colors.button.primary.text.default}",
            "borderColor": "{colors.button.primary.border.default}"
          }
        },
        "secondary": {
          "bg": "{colors.button.secondary.bg.default}",
          "color": "{colors.button.secondary.text.default}",
          "borderColor": "{colors.button.secondary.border.default}",
          "outlineColor": "{colors.button.secondary.focus-ring}",
          "&:is(:hover, [data-hover]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.button.secondary.bg.hover}",
            "color": "{colors.button.secondary.text.hover}",
            "borderColor": "{colors.button.secondary.border.hover}"
          },
          "&:is(:active, [data-active]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.button.secondary.bg.active}",
            "color": "{colors.button.secondary.text.active}",
            "borderColor": "{colors.button.secondary.border.active}"
          },
          "&:is(:disabled, [disabled], [data-disabled]):not([data-loading])": {
            "bg": "{colors.button.secondary.bg.disabled}",
            "color": "{colors.button.secondary.text.disabled}",
            "borderColor": "{colors.button.secondary.border.disabled}"
          },
          "&[data-loading], &[data-loading]:is(:disabled, [disabled], [data-disabled])": {
            "bg": "{colors.button.secondary.bg.default}",
            "color": "{colors.button.secondary.text.default}",
            "borderColor": "{colors.button.secondary.border.default}"
          }
        },
        "secondary-neutral": {
          "bg": "{colors.button.secondary-neutral.bg.default}",
          "color": "{colors.button.secondary-neutral.text.default}",
          "borderColor": "{colors.button.secondary-neutral.border.default}",
          "outlineColor": "{colors.button.secondary-neutral.focus-ring}",
          "&:is(:hover, [data-hover]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.button.secondary-neutral.bg.hover}",
            "color": "{colors.button.secondary-neutral.text.hover}",
            "borderColor": "{colors.button.secondary-neutral.border.hover}"
          },
          "&:is(:active, [data-active]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.button.secondary-neutral.bg.active}",
            "color": "{colors.button.secondary-neutral.text.active}",
            "borderColor": "{colors.button.secondary-neutral.border.active}"
          },
          "&:is(:disabled, [disabled], [data-disabled]):not([data-loading])": {
            "bg": "{colors.button.secondary-neutral.bg.disabled}",
            "color": "{colors.button.secondary-neutral.text.disabled}",
            "borderColor": "{colors.button.secondary-neutral.border.disabled}"
          },
          "&[data-loading], &[data-loading]:is(:disabled, [disabled], [data-disabled])": {
            "bg": "{colors.button.secondary-neutral.bg.default}",
            "color": "{colors.button.secondary-neutral.text.default}",
            "borderColor": "{colors.button.secondary-neutral.border.default}"
          }
        },
        "tertiary": {
          "bg": "{colors.button.tertiary.bg.default}",
          "color": "{colors.button.tertiary.text.default}",
          "borderColor": "{colors.button.tertiary.border.default}",
          "outlineColor": "{colors.button.tertiary.focus-ring}",
          "&:is(:hover, [data-hover]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.button.tertiary.bg.hover}",
            "color": "{colors.button.tertiary.text.hover}",
            "borderColor": "{colors.button.tertiary.border.hover}"
          },
          "&:is(:active, [data-active]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.button.tertiary.bg.active}",
            "color": "{colors.button.tertiary.text.active}",
            "borderColor": "{colors.button.tertiary.border.active}"
          },
          "&:is(:disabled, [disabled], [data-disabled]):not([data-loading])": {
            "bg": "{colors.button.tertiary.bg.disabled}",
            "color": "{colors.button.tertiary.text.disabled}",
            "borderColor": "{colors.button.tertiary.border.disabled}"
          },
          "&[data-loading], &[data-loading]:is(:disabled, [disabled], [data-disabled])": {
            "bg": "{colors.button.tertiary.bg.default}",
            "color": "{colors.button.tertiary.text.default}",
            "borderColor": "{colors.button.tertiary.border.default}"
          }
        },
        "danger": {
          "bg": "{colors.button.danger.bg.default}",
          "color": "{colors.button.danger.text.default}",
          "borderColor": "{colors.button.danger.border.default}",
          "outlineColor": "{colors.button.danger.focus-ring}",
          "&:is(:hover, [data-hover]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.button.danger.bg.hover}",
            "color": "{colors.button.danger.text.hover}",
            "borderColor": "{colors.button.danger.border.hover}"
          },
          "&:is(:active, [data-active]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.button.danger.bg.active}",
            "color": "{colors.button.danger.text.active}",
            "borderColor": "{colors.button.danger.border.active}"
          },
          "&:is(:disabled, [disabled], [data-disabled]):not([data-loading])": {
            "bg": "{colors.button.danger.bg.disabled}",
            "color": "{colors.button.danger.text.disabled}",
            "borderColor": "{colors.button.danger.border.disabled}"
          },
          "&[data-loading], &[data-loading]:is(:disabled, [disabled], [data-disabled])": {
            "bg": "{colors.button.danger.bg.default}",
            "color": "{colors.button.danger.text.default}",
            "borderColor": "{colors.button.danger.border.default}"
          }
        }
      },
      "size": {
        "sm": {
          "minHeight": "{spacing.button.size.sm.height}",
          "paddingInline": "{spacing.button.size.sm.padding-horizontal}",
          "gap": "{spacing.button.size.sm.gap}",
          "fontSize": "{fontSizes.button.size.sm.font-size}",
          "& svg": {
            "width": "{spacing.button.size.sm.icon-size}",
            "height": "{spacing.button.size.sm.icon-size}"
          }
        },
        "md": {
          "minHeight": "{spacing.button.size.md.height}",
          "paddingInline": "{spacing.button.size.md.padding-horizontal}",
          "gap": "{spacing.button.size.md.gap}",
          "fontSize": "{fontSizes.button.size.md.font-size}",
          "& svg": {
            "width": "{spacing.button.size.md.icon-size}",
            "height": "{spacing.button.size.md.icon-size}"
          }
        },
        "lg": {
          "minHeight": "{spacing.button.size.lg.height}",
          "paddingInline": "{spacing.button.size.lg.padding-horizontal}",
          "gap": "{spacing.button.size.lg.gap}",
          "fontSize": "{fontSizes.button.size.lg.font-size}",
          "& svg": {
            "width": "{spacing.button.size.lg.icon-size}",
            "height": "{spacing.button.size.lg.icon-size}"
          }
        }
      }
    },
    "defaultVariants": {
      "variant": "primary",
      "size": "md"
    }
  },
  "countdown": {
    "className": "dsdd-countdown",
    "slots": [
      "container",
      "label",
      "unitsRow",
      "units",
      "unit",
      "value",
      "unitLabel"
    ],
    "base": {
      "container": {
        "fontFamily": "{fonts.font.family.sans}"
      },
      "label": {
        "color": "{colors.countdown.label.text.default}",
        "fontWeight": "{fontWeights.font.weight.regular}"
      },
      "unitsRow": {},
      "units": {},
      "unit": {},
      "value": {},
      "unitLabel": {}
    },
    "variants": {
      "variant": {
        "boxed": {
          "container": {
            "display": "inline-flex",
            "flexDirection": "column",
            "rowGap": "{spacing.countdown.label-gap}"
          },
          "unitsRow": {
            "display": "flex",
            "flexDirection": "row",
            "alignItems": "center",
            "columnGap": "{spacing.countdown.pause-gap}"
          },
          "units": {
            "display": "flex",
            "flexDirection": "row",
            "flexWrap": "wrap"
          },
          "unit": {
            "display": "grid",
            "gridTemplateRows": "auto auto",
            "justifyItems": "center",
            "bg": "{colors.countdown.boxed.bg.default}",
            "borderRadius": "{radii.countdown.radius}",
            "textAlign": "center"
          },
          "value": {
            "color": "{colors.countdown.boxed.text.default}"
          },
          "unitLabel": {
            "color": "{colors.countdown.boxed.text.default}"
          }
        },
        "inline": {
          "container": {
            "display": "inline-flex",
            "flexDirection": "row",
            "flexWrap": "wrap",
            "alignItems": "center",
            "columnGap": "{spacing.countdown.label-gap}"
          },
          "unitsRow": {
            "display": "inline-flex",
            "flexDirection": "row",
            "alignItems": "center",
            "columnGap": "{spacing.countdown.pause-gap}"
          },
          "units": {
            "display": "inline-flex",
            "flexDirection": "row",
            "flexWrap": "wrap",
            "alignItems": "baseline"
          },
          "unit": {
            "display": "inline-flex",
            "flexDirection": "row",
            "alignItems": "baseline",
            "columnGap": "0.25em"
          },
          "value": {
            "color": "{colors.countdown.inline.text.default}",
            "fontWeight": "{fontWeights.countdown.inline.value-font-weight}"
          },
          "unitLabel": {
            "color": "{colors.countdown.inline.text.default}"
          }
        }
      },
      "size": {
        "md": {
          "label": {
            "textStyle": "countdown.size.md.label-typography"
          },
          "unit": {
            "minWidth": "{spacing.countdown.size.md.min-width}",
            "paddingInline": "{spacing.countdown.size.md.padding-horizontal}",
            "paddingBlock": "{spacing.countdown.size.md.padding-vertical}"
          },
          "value": {
            "textStyle": "countdown.size.md.typography",
            "fontVariantNumeric": "tabular-nums"
          },
          "unitLabel": {
            "textStyle": "countdown.size.md.unit-label-typography"
          }
        },
        "lg": {
          "label": {
            "textStyle": "countdown.size.lg.label-typography"
          },
          "unit": {
            "minWidth": "{spacing.countdown.size.lg.min-width}",
            "paddingInline": "{spacing.countdown.size.lg.padding-horizontal}",
            "paddingBlock": "{spacing.countdown.size.lg.padding-vertical}"
          },
          "value": {
            "textStyle": "countdown.size.lg.typography",
            "fontVariantNumeric": "tabular-nums"
          },
          "unitLabel": {
            "textStyle": "countdown.size.lg.unit-label-typography"
          }
        }
      }
    },
    "compoundVariants": [
      {
        "variant": "boxed",
        "size": "md",
        "css": {
          "units": {
            "gap": "{spacing.countdown.size.md.gap}"
          }
        }
      },
      {
        "variant": "boxed",
        "size": "lg",
        "css": {
          "units": {
            "gap": "{spacing.countdown.size.lg.gap}"
          }
        }
      },
      {
        "variant": "inline",
        "size": "md",
        "css": {
          "units": {
            "gap": "{spacing.countdown.size.md.gap}"
          }
        }
      },
      {
        "variant": "inline",
        "size": "lg",
        "css": {
          "units": {
            "gap": "{spacing.countdown.size.lg.gap}"
          }
        }
      }
    ],
    "defaultVariants": {
      "variant": "boxed",
      "size": "md"
    }
  },
  "counter-badge": {
    "className": "dsdd-counter-badge",
    "slots": [
      "anchor",
      "indicator"
    ],
    "base": {
      "anchor": {
        "position": "relative",
        "display": "inline-flex"
      }
    },
    "variants": {
      "variant": {
        "number": {
          "indicator": {
            "display": "inline-flex",
            "alignItems": "center",
            "justifyContent": "center",
            "fontFamily": "inherit",
            "fontSize": "{fontSizes.counter-badge.font-size}",
            "fontWeight": "{fontWeights.counter-badge.font-weight}",
            "lineHeight": 1,
            "fontVariantNumeric": "tabular-nums",
            "borderRadius": "{radii.counter-badge.radius}",
            "whiteSpace": "nowrap",
            "userSelect": "none",
            "height": "{spacing.counter-badge.number.height}",
            "minWidth": "{spacing.counter-badge.number.min-width}",
            "paddingInline": "{spacing.counter-badge.number.padding-horizontal}",
            "bg": "{colors.counter-badge.number.bg.default}",
            "color": "{colors.counter-badge.number.text.default}"
          }
        },
        "dot": {
          "indicator": {
            "display": "inline-flex",
            "alignItems": "center",
            "justifyContent": "center",
            "fontFamily": "inherit",
            "fontSize": "{fontSizes.counter-badge.font-size}",
            "fontWeight": "{fontWeights.counter-badge.font-weight}",
            "lineHeight": 1,
            "fontVariantNumeric": "tabular-nums",
            "borderRadius": "{radii.counter-badge.radius}",
            "whiteSpace": "nowrap",
            "userSelect": "none",
            "width": "{spacing.counter-badge.dot.size}",
            "height": "{spacing.counter-badge.dot.size}",
            "minWidth": "auto",
            "padding": 0,
            "bg": "{colors.counter-badge.dot.bg.default}"
          }
        }
      },
      "placement": {
        "anchored": {},
        "inline": {
          "anchor": {
            "display": "inline-flex",
            "alignItems": "center",
            "gap": "0.25em"
          }
        }
      }
    },
    "compoundVariants": [
      {
        "variant": "number",
        "placement": "inline",
        "css": {
          "indicator": {
            "bg": "{colors.counter-badge.inline.bg.default}",
            "color": "{colors.counter-badge.inline.text.default}"
          }
        }
      }
    ],
    "defaultVariants": {
      "variant": "number",
      "placement": "anchored"
    }
  },
  "display": {
    "className": "dsdd-display",
    "base": {
      "textStyle": "typography.display",
      "margin": 0
    },
    "variants": {
      "color": {
        "default": {
          "color": "{colors.text.heading.default}"
        },
        "inverse": {
          "color": "{colors.text.heading.inverse}"
        }
      },
      "align": {
        "start": {
          "textAlign": "start"
        },
        "center": {
          "textAlign": "center"
        },
        "end": {
          "textAlign": "end"
        }
      }
    },
    "defaultVariants": {
      "color": "default",
      "align": "start"
    }
  },
  "heading": {
    "className": "dsdd-heading",
    "base": {
      "margin": 0
    },
    "variants": {
      "level": {
        "header-1": {
          "textStyle": "typography.header.1"
        },
        "header-2": {
          "textStyle": "typography.header.2"
        },
        "header-3": {
          "textStyle": "typography.header.3"
        },
        "subheader-1": {
          "textStyle": "typography.subheader.1"
        },
        "subheader-2": {
          "textStyle": "typography.subheader.2"
        }
      },
      "color": {
        "default": {
          "color": "{colors.text.heading.default}"
        },
        "inverse": {
          "color": "{colors.text.heading.inverse}"
        }
      },
      "align": {
        "start": {
          "textAlign": "start"
        },
        "center": {
          "textAlign": "center"
        },
        "end": {
          "textAlign": "end"
        }
      }
    },
    "defaultVariants": {
      "level": "header-2",
      "color": "default",
      "align": "start"
    }
  },
  "icon-button": {
    "className": "dsdd-icon-button",
    "base": {
      "display": "inline-flex",
      "alignItems": "center",
      "justifyContent": "center",
      "flexShrink": 0,
      "position": "relative",
      "borderRadius": "{radii.icon-button.radius}",
      "borderWidth": "{borderWidths.icon-button.border-width}",
      "borderStyle": "solid",
      "cursor": "pointer",
      "userSelect": "none",
      "textAlign": "center",
      "textDecoration": "none",
      "appearance": "none",
      "outline": "none",
      "transitionProperty": "background-color, color, border-color, box-shadow",
      "transitionDuration": "{durations.icon-button.transition-duration}",
      "transitionTimingFunction": "{easings.icon-button.transition-easing}",
      "_focusVisible": {
        "outlineStyle": "solid",
        "outlineWidth": "{spacing.icon-button.focus-ring.width}",
        "outlineOffset": "{spacing.icon-button.focus-ring.offset}"
      },
      "&:is(:disabled, [disabled], [data-disabled]):not([data-loading])": {
        "cursor": "not-allowed"
      },
      "&[data-loading]": {
        "cursor": "progress"
      },
      "& svg": {
        "flexShrink": 0
      },
      "padding": 0
    },
    "variants": {
      "variant": {
        "primary": {
          "bg": "{colors.icon-button.primary.bg.default}",
          "color": "{colors.icon-button.primary.icon.default}",
          "borderColor": "{colors.icon-button.primary.border.default}",
          "outlineColor": "{colors.icon-button.primary.focus-ring}",
          "&:is(:hover, [data-hover]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.primary.bg.hover}",
            "color": "{colors.icon-button.primary.icon.hover}",
            "borderColor": "{colors.icon-button.primary.border.hover}"
          },
          "&:is(:active, [data-active]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.primary.bg.active}",
            "color": "{colors.icon-button.primary.icon.active}",
            "borderColor": "{colors.icon-button.primary.border.active}"
          },
          "&:is(:disabled, [disabled], [data-disabled]):not([data-loading])": {
            "bg": "{colors.icon-button.primary.bg.disabled}",
            "color": "{colors.icon-button.primary.icon.disabled}",
            "borderColor": "{colors.icon-button.primary.border.disabled}"
          },
          "&[data-loading], &[data-loading]:is(:disabled, [disabled], [data-disabled])": {
            "bg": "{colors.icon-button.primary.bg.default}",
            "color": "{colors.icon-button.primary.icon.default}",
            "borderColor": "{colors.icon-button.primary.border.default}"
          }
        },
        "secondary": {
          "bg": "{colors.icon-button.secondary.bg.default}",
          "color": "{colors.icon-button.secondary.icon.default}",
          "borderColor": "{colors.icon-button.secondary.border.default}",
          "outlineColor": "{colors.icon-button.secondary.focus-ring}",
          "&:is(:hover, [data-hover]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.secondary.bg.hover}",
            "color": "{colors.icon-button.secondary.icon.hover}",
            "borderColor": "{colors.icon-button.secondary.border.hover}"
          },
          "&:is(:active, [data-active]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.secondary.bg.active}",
            "color": "{colors.icon-button.secondary.icon.active}",
            "borderColor": "{colors.icon-button.secondary.border.active}"
          },
          "&:is(:disabled, [disabled], [data-disabled]):not([data-loading])": {
            "bg": "{colors.icon-button.secondary.bg.disabled}",
            "color": "{colors.icon-button.secondary.icon.disabled}",
            "borderColor": "{colors.icon-button.secondary.border.disabled}"
          },
          "&[data-loading], &[data-loading]:is(:disabled, [disabled], [data-disabled])": {
            "bg": "{colors.icon-button.secondary.bg.default}",
            "color": "{colors.icon-button.secondary.icon.default}",
            "borderColor": "{colors.icon-button.secondary.border.default}"
          }
        },
        "secondary-neutral": {
          "bg": "{colors.icon-button.secondary-neutral.bg.default}",
          "color": "{colors.icon-button.secondary-neutral.icon.default}",
          "borderColor": "{colors.icon-button.secondary-neutral.border.default}",
          "outlineColor": "{colors.icon-button.secondary-neutral.focus-ring}",
          "&:is(:hover, [data-hover]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.secondary-neutral.bg.hover}",
            "color": "{colors.icon-button.secondary-neutral.icon.hover}",
            "borderColor": "{colors.icon-button.secondary-neutral.border.hover}"
          },
          "&:is(:active, [data-active]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.secondary-neutral.bg.active}",
            "color": "{colors.icon-button.secondary-neutral.icon.active}",
            "borderColor": "{colors.icon-button.secondary-neutral.border.active}"
          },
          "&:is(:disabled, [disabled], [data-disabled]):not([data-loading])": {
            "bg": "{colors.icon-button.secondary-neutral.bg.disabled}",
            "color": "{colors.icon-button.secondary-neutral.icon.disabled}",
            "borderColor": "{colors.icon-button.secondary-neutral.border.disabled}"
          },
          "&[data-loading], &[data-loading]:is(:disabled, [disabled], [data-disabled])": {
            "bg": "{colors.icon-button.secondary-neutral.bg.default}",
            "color": "{colors.icon-button.secondary-neutral.icon.default}",
            "borderColor": "{colors.icon-button.secondary-neutral.border.default}"
          }
        },
        "tertiary-neutral": {
          "bg": "{colors.icon-button.tertiary-neutral.bg.default}",
          "color": "{colors.icon-button.tertiary-neutral.icon.default}",
          "borderColor": "{colors.icon-button.tertiary-neutral.border.default}",
          "outlineColor": "{colors.icon-button.tertiary-neutral.focus-ring}",
          "&:is(:hover, [data-hover]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.tertiary-neutral.bg.hover}",
            "color": "{colors.icon-button.tertiary-neutral.icon.hover}",
            "borderColor": "{colors.icon-button.tertiary-neutral.border.hover}"
          },
          "&:is(:active, [data-active]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.tertiary-neutral.bg.active}",
            "color": "{colors.icon-button.tertiary-neutral.icon.active}",
            "borderColor": "{colors.icon-button.tertiary-neutral.border.active}"
          },
          "&:is(:disabled, [disabled], [data-disabled]):not([data-loading])": {
            "bg": "{colors.icon-button.tertiary-neutral.bg.disabled}",
            "color": "{colors.icon-button.tertiary-neutral.icon.disabled}",
            "borderColor": "{colors.icon-button.tertiary-neutral.border.disabled}"
          },
          "&[data-loading], &[data-loading]:is(:disabled, [disabled], [data-disabled])": {
            "bg": "{colors.icon-button.tertiary-neutral.bg.default}",
            "color": "{colors.icon-button.tertiary-neutral.icon.default}",
            "borderColor": "{colors.icon-button.tertiary-neutral.border.default}"
          },
          "&[aria-pressed=true]": {
            "bg": "{colors.icon-button.tertiary-neutral.selected.bg.default}",
            "color": "{colors.icon-button.tertiary-neutral.selected.icon.default}",
            "borderColor": "{colors.icon-button.tertiary-neutral.selected.border.default}"
          },
          "&[aria-pressed=true]:is(:hover, [data-hover]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.tertiary-neutral.selected.bg.hover}",
            "color": "{colors.icon-button.tertiary-neutral.selected.icon.hover}"
          },
          "&[aria-pressed=true]:is(:active, [data-active]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.tertiary-neutral.selected.bg.active}",
            "color": "{colors.icon-button.tertiary-neutral.selected.icon.active}"
          }
        },
        "danger": {
          "bg": "{colors.icon-button.danger.bg.default}",
          "color": "{colors.icon-button.danger.icon.default}",
          "borderColor": "{colors.icon-button.danger.border.default}",
          "outlineColor": "{colors.icon-button.danger.focus-ring}",
          "&:is(:hover, [data-hover]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.danger.bg.hover}",
            "color": "{colors.icon-button.danger.icon.hover}",
            "borderColor": "{colors.icon-button.danger.border.hover}"
          },
          "&:is(:active, [data-active]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.danger.bg.active}",
            "color": "{colors.icon-button.danger.icon.active}",
            "borderColor": "{colors.icon-button.danger.border.active}"
          },
          "&:is(:disabled, [disabled], [data-disabled]):not([data-loading])": {
            "bg": "{colors.icon-button.danger.bg.disabled}",
            "color": "{colors.icon-button.danger.icon.disabled}",
            "borderColor": "{colors.icon-button.danger.border.disabled}"
          },
          "&[data-loading], &[data-loading]:is(:disabled, [disabled], [data-disabled])": {
            "bg": "{colors.icon-button.danger.bg.default}",
            "color": "{colors.icon-button.danger.icon.default}",
            "borderColor": "{colors.icon-button.danger.border.default}"
          }
        },
        "elevated": {
          "bg": "{colors.icon-button.elevated.bg.default}",
          "color": "{colors.icon-button.elevated.icon.default}",
          "borderColor": "{colors.icon-button.elevated.border.default}",
          "outlineColor": "{colors.icon-button.elevated.focus-ring}",
          "&:is(:hover, [data-hover]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.elevated.bg.hover}",
            "color": "{colors.icon-button.elevated.icon.hover}",
            "borderColor": "{colors.icon-button.elevated.border.hover}"
          },
          "&:is(:active, [data-active]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.elevated.bg.active}",
            "color": "{colors.icon-button.elevated.icon.active}",
            "borderColor": "{colors.icon-button.elevated.border.active}"
          },
          "&:is(:disabled, [disabled], [data-disabled]):not([data-loading])": {
            "bg": "{colors.icon-button.elevated.bg.disabled}",
            "color": "{colors.icon-button.elevated.icon.disabled}",
            "borderColor": "{colors.icon-button.elevated.border.disabled}"
          },
          "&[data-loading], &[data-loading]:is(:disabled, [disabled], [data-disabled])": {
            "bg": "{colors.icon-button.elevated.bg.default}",
            "color": "{colors.icon-button.elevated.icon.default}",
            "borderColor": "{colors.icon-button.elevated.border.default}"
          },
          "&[aria-pressed=true]": {
            "bg": "{colors.icon-button.elevated.selected.bg.default}",
            "color": "{colors.icon-button.elevated.selected.icon.default}",
            "borderColor": "{colors.icon-button.elevated.selected.border.default}"
          },
          "&[aria-pressed=true]:is(:hover, [data-hover]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.elevated.selected.bg.hover}",
            "color": "{colors.icon-button.elevated.selected.icon.hover}"
          },
          "&[aria-pressed=true]:is(:active, [data-active]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.elevated.selected.bg.active}",
            "color": "{colors.icon-button.elevated.selected.icon.active}"
          },
          "boxShadow": "{shadows.icon-button.elevated.shadow}"
        }
      },
      "size": {
        "sm": {
          "width": "{spacing.icon-button.size.sm.height}",
          "height": "{spacing.icon-button.size.sm.height}",
          "& svg": {
            "width": "{spacing.icon-button.size.sm.icon-size}",
            "height": "{spacing.icon-button.size.sm.icon-size}"
          }
        },
        "md": {
          "width": "{spacing.icon-button.size.md.height}",
          "height": "{spacing.icon-button.size.md.height}",
          "& svg": {
            "width": "{spacing.icon-button.size.md.icon-size}",
            "height": "{spacing.icon-button.size.md.icon-size}"
          }
        },
        "lg": {
          "width": "{spacing.icon-button.size.lg.height}",
          "height": "{spacing.icon-button.size.lg.height}",
          "& svg": {
            "width": "{spacing.icon-button.size.lg.icon-size}",
            "height": "{spacing.icon-button.size.lg.icon-size}"
          }
        }
      }
    },
    "defaultVariants": {
      "variant": "tertiary-neutral",
      "size": "md"
    }
  },
  "price": {
    "className": "dsdd-price",
    "slots": [
      "container",
      "visual",
      "price",
      "previousPrice",
      "maxPrice",
      "discount"
    ],
    "base": {
      "container": {
        "display": "inline-flex",
        "alignItems": "baseline",
        "fontVariantNumeric": "tabular-nums"
      },
      "visual": {
        "display": "inline-flex",
        "flexWrap": "wrap",
        "alignItems": "baseline",
        "gap": "{spacing.price.gap}"
      },
      "previousPrice": {
        "textDecoration": "line-through"
      },
      "discount": {
        "fontWeight": "{fontWeights.price.discount.font-weight}"
      }
    },
    "variants": {
      "variant": {
        "regular": {
          "container": {
            "color": "{colors.price.regular.text.default}"
          }
        },
        "sale": {
          "container": {
            "color": "{colors.price.sale.text.default}"
          },
          "previousPrice": {
            "color": "{colors.price.previous.text.default}"
          },
          "discount": {
            "color": "{colors.price.discount.text.default}"
          }
        },
        "range": {
          "container": {
            "color": "{colors.price.range.text.default}"
          },
          "visual": {
            "gap": "{spacing.price.range-gap}"
          }
        },
        "pending": {
          "container": {
            "color": "{colors.price.pending.text.default}"
          }
        }
      },
      "size": {
        "sm": {
          "price": {
            "textStyle": "price.size.sm.typography"
          },
          "previousPrice": {
            "textStyle": "price.size.sm.previous-typography"
          },
          "maxPrice": {
            "textStyle": "price.size.sm.typography"
          },
          "discount": {
            "textStyle": "price.size.sm.previous-typography"
          }
        },
        "md": {
          "price": {
            "textStyle": "price.size.md.typography"
          },
          "previousPrice": {
            "textStyle": "price.size.md.previous-typography"
          },
          "maxPrice": {
            "textStyle": "price.size.md.typography"
          },
          "discount": {
            "textStyle": "price.size.md.previous-typography"
          }
        },
        "lg": {
          "price": {
            "textStyle": "price.size.lg.typography"
          },
          "previousPrice": {
            "textStyle": "price.size.lg.previous-typography"
          },
          "maxPrice": {
            "textStyle": "price.size.lg.typography"
          },
          "discount": {
            "textStyle": "price.size.lg.previous-typography"
          }
        }
      }
    },
    "compoundVariants": [
      {
        "variant": "pending",
        "size": "sm",
        "css": {
          "price": {
            "textStyle": "price.size.sm.pending-typography"
          }
        }
      },
      {
        "variant": "pending",
        "size": "md",
        "css": {
          "price": {
            "textStyle": "price.size.md.pending-typography"
          }
        }
      },
      {
        "variant": "pending",
        "size": "lg",
        "css": {
          "price": {
            "textStyle": "price.size.lg.pending-typography"
          }
        }
      }
    ],
    "defaultVariants": {
      "variant": "regular",
      "size": "md"
    }
  },
  "progress-bar": {
    "className": "dsdd-progress-bar",
    "slots": [
      "container",
      "cab",
      "label",
      "value",
      "bar",
      "fill",
      "track",
      "stop"
    ],
    "base": {
      "container": {
        "width": "100%",
        "display": "flex",
        "flexDirection": "column",
        "fontFamily": "{fonts.progress-bar.font-family}",
        "fontWeight": "{fontWeights.progress-bar.font-weight}",
        "lineHeight": "{lineHeights.progress-bar.line-height}"
      },
      "cab": {
        "display": "flex",
        "justifyContent": "space-between",
        "alignItems": "baseline",
        "marginBottom": "{spacing.progress-bar.label-gap}"
      },
      "label": {
        "color": "{colors.progress-bar.label.text.default}",
        "flexGrow": 1
      },
      "value": {
        "color": "{colors.progress-bar.value_.text.default}",
        "flexShrink": 0,
        "marginInlineStart": "{spacing.progress-bar.value-gap}"
      },
      "bar": {
        "position": "relative",
        "borderRadius": "{radii.progress-bar.radius}",
        "--ds-pb-gap": "{spacing.progress-bar.track-gap}",
        "--ds-pb-loop-dur": "{durations.progress-bar.loop-duration}",
        "--ds-pb-loop-ease": "{easings.progress-bar.loop-easing}",
        "--ds-pb-pulse-op": "{opacity.progress-bar.pulse-opacity}"
      },
      "fill": {
        "position": "absolute",
        "top": 0,
        "bottom": 0,
        "left": 0,
        "borderRadius": "{radii.progress-bar.radius}",
        "backgroundColor": "{colors.progress-bar.fill.bg.default}",
        "transitionProperty": "width",
        "transitionDuration": "{durations.progress-bar.transition-duration}",
        "transitionTimingFunction": "{easings.progress-bar.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        }
      },
      "track": {
        "position": "absolute",
        "top": 0,
        "bottom": 0,
        "right": 0,
        "borderRadius": "{radii.progress-bar.radius}",
        "backgroundColor": "{colors.progress-bar.track.bg.default}"
      },
      "stop": {
        "position": "absolute",
        "top": 0,
        "bottom": 0,
        "right": 0,
        "width": "var(--ds-pb-stop)",
        "borderRadius": "{radii.progress-bar.radius}",
        "backgroundColor": "{colors.progress-bar.stop.bg.default}"
      }
    },
    "variants": {
      "size": {
        "sm": {
          "bar": {
            "height": "{spacing.progress-bar.size.sm.height}",
            "--ds-pb-stop": "{spacing.progress-bar.size.sm.height}"
          },
          "label": {
            "fontSize": "{fontSizes.progress-bar.size.sm.font-size}"
          },
          "value": {
            "fontSize": "{fontSizes.progress-bar.size.sm.font-size}"
          }
        },
        "md": {
          "bar": {
            "height": "{spacing.progress-bar.size.md.height}",
            "--ds-pb-stop": "{spacing.progress-bar.size.md.height}"
          },
          "label": {
            "fontSize": "{fontSizes.progress-bar.size.md.font-size}"
          },
          "value": {
            "fontSize": "{fontSizes.progress-bar.size.md.font-size}"
          }
        },
        "lg": {
          "bar": {
            "height": "{spacing.progress-bar.size.lg.height}",
            "--ds-pb-stop": "{spacing.progress-bar.size.lg.height}"
          },
          "label": {
            "fontSize": "{fontSizes.progress-bar.size.lg.font-size}"
          },
          "value": {
            "fontSize": "{fontSizes.progress-bar.size.lg.font-size}"
          }
        }
      },
      "indeterminate": {
        "true": {
          "fill": {
            "width": "40%",
            "transitionProperty": "none",
            "animationName": "dsddDeslizar",
            "animationDuration": "var(--ds-pb-loop-dur)",
            "animationTimingFunction": "var(--ds-pb-loop-ease)",
            "animationIterationCount": "infinite",
            "@media (prefers-reduced-motion: reduce)": {
              "animationName": "dsddPulso",
              "animationDirection": "alternate",
              "transform": "none",
              "left": "30%"
            }
          }
        },
        "false": {
          "fill": {
            "width": "var(--ds-pb-pct, 0%)"
          }
        }
      }
    },
    "defaultVariants": {
      "size": "md",
      "indeterminate": "false"
    }
  },
  "skeleton": {
    "className": "dsdd-skeleton",
    "base": {
      "display": "block",
      "animationName": "dsddPulso",
      "animationDuration": "{durations.skeleton.pulse-duration}",
      "animationTimingFunction": "{easings.skeleton.pulse-easing}",
      "animationIterationCount": "infinite",
      "animationDirection": "alternate",
      "--ds-pulse-opacity": "{opacity.skeleton.pulse-opacity}",
      "@media (prefers-reduced-motion: reduce)": {
        "animationName": "none"
      }
    },
    "variants": {
      "variant": {
        "text": {
          "backgroundColor": "{colors.skeleton.text.bg.default}",
          "borderRadius": "{radii.skeleton.text.radius}",
          "height": "{spacing.skeleton.text.height}",
          "--ds-skeleton-line-gap": "{spacing.skeleton.text.line-gap}"
        },
        "circle": {
          "backgroundColor": "{colors.skeleton.circle.bg.default}",
          "borderRadius": "{radii.skeleton.circle.radius}"
        },
        "rectangle": {
          "backgroundColor": "{colors.skeleton.rectangle.bg.default}",
          "borderRadius": "{radii.skeleton.rectangle.radius}"
        }
      }
    },
    "defaultVariants": {
      "variant": "text"
    }
  },
  "spinner": {
    "className": "dsdd-spinner",
    "slots": [
      "container",
      "indicador",
      "label"
    ],
    "base": {
      "container": {
        "display": "flex",
        "flexDirection": "column",
        "alignItems": "center"
      },
      "indicador": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "--ds-spin-dur": "{durations.spinner.rotation-duration}",
        "--ds-spin-ease": "{easings.spinner.rotation-easing}",
        "position": "relative"
      },
      "label": {
        "fontFamily": "{fonts.spinner.font-family}",
        "fontWeight": "{fontWeights.spinner.font-weight}",
        "lineHeight": "{lineHeights.spinner.line-height}",
        "color": "{colors.spinner.text.default}",
        "textAlign": "center"
      }
    },
    "variants": {
      "size": {
        "sm": {
          "container": {
            "gap": "{spacing.spinner.size.sm.gap}"
          },
          "indicador": {
            "width": "{spacing.spinner.size.sm.box}",
            "height": "{spacing.spinner.size.sm.box}",
            "fontSize": "{spacing.spinner.size.sm.box}",
            "--ds-spin-box": "{spacing.spinner.size.sm.box}"
          },
          "label": {
            "fontSize": "{fontSizes.spinner.size.sm.font-size}"
          }
        },
        "md": {
          "container": {
            "gap": "{spacing.spinner.size.md.gap}"
          },
          "indicador": {
            "width": "{spacing.spinner.size.md.box}",
            "height": "{spacing.spinner.size.md.box}",
            "fontSize": "{spacing.spinner.size.md.box}",
            "--ds-spin-box": "{spacing.spinner.size.md.box}"
          },
          "label": {
            "fontSize": "{fontSizes.spinner.size.md.font-size}"
          }
        },
        "lg": {
          "container": {
            "gap": "{spacing.spinner.size.lg.gap}"
          },
          "indicador": {
            "width": "{spacing.spinner.size.lg.box}",
            "height": "{spacing.spinner.size.lg.box}",
            "fontSize": "{spacing.spinner.size.lg.box}",
            "--ds-spin-box": "{spacing.spinner.size.lg.box}"
          },
          "label": {
            "fontSize": "{fontSizes.spinner.size.lg.font-size}"
          }
        }
      },
      "appearance": {
        "default": {
          "indicador": {
            "color": "{colors.spinner.icon.default}",
            "& svg": {
              "width": "1em",
              "height": "1em",
              "animationName": "dsddGiro",
              "animationDuration": "var(--ds-spin-dur)",
              "animationTimingFunction": "linear",
              "animationIterationCount": "infinite",
              "@media (prefers-reduced-motion: reduce)": {
                "animationName": "none"
              }
            }
          }
        },
        "brand": {
          "indicador": {
            "color": "{colors.spinner.brand.dot}",
            "& [data-punto]": {
              "position": "absolute",
              "borderRadius": "50%",
              "backgroundColor": "currentColor",
              "animationName": "dsddOla",
              "animationDuration": "var(--ds-spin-dur)",
              "animationTimingFunction": "var(--ds-spin-ease)",
              "animationIterationCount": "infinite",
              "@media (prefers-reduced-motion: reduce)": {
                "animationName": "none"
              }
            }
          }
        },
        "brand-navy": {
          "indicador": {
            "color": "{colors.spinner.brand-navy.dot}",
            "& [data-punto]": {
              "position": "absolute",
              "borderRadius": "50%",
              "backgroundColor": "currentColor",
              "animationName": "dsddOla",
              "animationDuration": "var(--ds-spin-dur)",
              "animationTimingFunction": "var(--ds-spin-ease)",
              "animationIterationCount": "infinite",
              "@media (prefers-reduced-motion: reduce)": {
                "animationName": "none"
              }
            }
          }
        }
      },
      "labelHidden": {
        "true": {
          "label": {
            "position": "absolute",
            "width": "1px",
            "height": "1px",
            "padding": 0,
            "margin": "-1px",
            "overflow": "hidden",
            "clip": "rect(0,0,0,0)",
            "whiteSpace": "nowrap",
            "borderWidth": 0,
            "@media (prefers-reduced-motion: reduce)": {
              "position": "static",
              "width": "auto",
              "height": "auto",
              "padding": "initial",
              "margin": "initial",
              "overflow": "visible",
              "clip": "auto",
              "whiteSpace": "normal",
              "borderWidth": "initial"
            }
          }
        },
        "false": {}
      }
    },
    "defaultVariants": {
      "size": "md",
      "appearance": "default",
      "labelHidden": "false"
    }
  },
  "stepper": {
    "className": "dsdd-stepper",
    "slots": [
      "container",
      "item",
      "head",
      "indicator",
      "number",
      "connector",
      "progress",
      "progressDot",
      "text",
      "label",
      "description"
    ],
    "base": {
      "container": {
        "display": "flex",
        "listStyle": "none",
        "padding": 0,
        "margin": 0,
        "fontFamily": "{fonts.stepper-step.font-family}",
        "lineHeight": "{lineHeights.stepper-step.line-height}"
      },
      "item": {
        "display": "flex",
        "position": "relative"
      },
      "head": {
        "display": "flex",
        "flexShrink": 0
      },
      "indicator": {
        "display": "flex",
        "alignItems": "center",
        "justifyContent": "center",
        "flexShrink": 0,
        "borderRadius": "{radii.stepper-step.radius}",
        "borderWidth": "{borderWidths.stepper-step.border-width}",
        "borderStyle": "solid",
        "overflow": "hidden"
      },
      "number": {
        "fontWeight": "{fontWeights.stepper-step.number-font-weight}",
        "lineHeight": 1
      },
      "connector": {
        "position": "relative",
        "flexShrink": 0,
        "overflow": "hidden"
      },
      "progress": {
        "position": "absolute"
      },
      "progressDot": {
        "position": "absolute",
        "borderRadius": "50%"
      },
      "text": {
        "display": "flex",
        "flexDirection": "column",
        "fontWeight": "{fontWeights.stepper-step.font-weight}"
      },
      "label": {},
      "description": {
        "color": "{colors.stepper-step.description.text.default}"
      }
    },
    "variants": {
      "orientation": {
        "horizontal": {
          "container": {
            "flexDirection": "row"
          },
          "item": {
            "flexDirection": "column",
            "alignItems": "center",
            "flex": "1 1 0",
            "minWidth": 0
          },
          "head": {
            "flexDirection": "row",
            "width": "100%",
            "alignItems": "center"
          },
          "connector": {
            "flex": "1 1 0",
            "height": "{borderWidths.stepper-step.connector-width}",
            "marginInline": "{spacing.stepper-step.connector-gap}",
            "minWidth": 0
          },
          "progress": {
            "height": "100%",
            "top": 0,
            "left": 0
          },
          "progressDot": {
            "top": "50%",
            "right": 0,
            "transform": "translate(50%, -50%)"
          },
          "text": {
            "textAlign": "center"
          },
          "label": {
            "textAlign": "center"
          }
        },
        "vertical": {
          "container": {
            "flexDirection": "column"
          },
          "item": {
            "flexDirection": "row",
            "alignItems": "flex-start"
          },
          "head": {
            "flexDirection": "column",
            "alignItems": "center"
          },
          "connector": {
            "width": "{borderWidths.stepper-step.connector-width}",
            "minHeight": "{spacing.stepper.gap.vertical}",
            "marginBlock": "{spacing.stepper-step.connector-gap}"
          },
          "progress": {
            "width": "100%",
            "top": 0,
            "left": 0
          },
          "progressDot": {
            "left": "50%",
            "bottom": 0,
            "transform": "translate(-50%, 50%)"
          },
          "text": {
            "textAlign": "left"
          },
          "label": {
            "textAlign": "left"
          }
        }
      },
      "size": {
        "sm": {
          "indicator": {
            "width": "{spacing.stepper-step.size.sm.box}",
            "height": "{spacing.stepper-step.size.sm.box}",
            "& svg": {
              "width": "{spacing.stepper-step.size.sm.icon}",
              "height": "{spacing.stepper-step.size.sm.icon}"
            }
          },
          "number": {
            "fontSize": "{fontSizes.stepper-step.size.sm.number-font-size}"
          },
          "label": {
            "fontSize": "{fontSizes.stepper-step.size.sm.font-size}"
          },
          "description": {
            "fontSize": "{fontSizes.stepper-step.size.sm.description-font-size}"
          },
          "progressDot": {
            "width": "{spacing.stepper-step.size.sm.progress-dot}",
            "height": "{spacing.stepper-step.size.sm.progress-dot}"
          }
        },
        "md": {
          "indicator": {
            "width": "{spacing.stepper-step.size.md.box}",
            "height": "{spacing.stepper-step.size.md.box}",
            "& svg": {
              "width": "{spacing.stepper-step.size.md.icon}",
              "height": "{spacing.stepper-step.size.md.icon}"
            }
          },
          "number": {
            "fontSize": "{fontSizes.stepper-step.size.md.number-font-size}"
          },
          "label": {
            "fontSize": "{fontSizes.stepper-step.size.md.font-size}"
          },
          "description": {
            "fontSize": "{fontSizes.stepper-step.size.md.description-font-size}"
          },
          "progressDot": {
            "width": "{spacing.stepper-step.size.md.progress-dot}",
            "height": "{spacing.stepper-step.size.md.progress-dot}"
          }
        }
      },
      "status": {
        "complete": {
          "indicator": {
            "bg": "{colors.stepper-step.complete.bg.default}",
            "borderColor": "{colors.stepper-step.complete.border.default}",
            "& svg": {
              "color": "{colors.stepper-step.complete.icon.default}"
            }
          },
          "connector": {
            "bg": "{colors.stepper-step.complete.connector}"
          },
          "label": {
            "color": "{colors.stepper-step.complete.label.text.default}"
          }
        },
        "current": {
          "indicator": {
            "bg": "{colors.stepper-step.current.bg.default}",
            "borderColor": "{colors.stepper-step.current.border.default}",
            "& svg": {
              "color": "{colors.stepper-step.current.text.default}"
            }
          },
          "connector": {
            "bg": "{colors.stepper-step.current.connector}"
          },
          "label": {
            "color": "{colors.stepper-step.current.label.text.default}"
          },
          "number": {
            "color": "{colors.stepper-step.current.text.default}"
          },
          "progress": {
            "bg": "{colors.stepper-step.current.progress}"
          },
          "progressDot": {
            "bg": "{colors.stepper-step.current.progress-dot}"
          }
        },
        "pending": {
          "indicator": {
            "bg": "{colors.stepper-step.pending.bg.default}",
            "borderColor": "{colors.stepper-step.pending.border.default}",
            "& svg": {
              "color": "{colors.stepper-step.pending.text.default}"
            }
          },
          "connector": {
            "bg": "{colors.stepper-step.pending.connector}"
          },
          "label": {
            "color": "{colors.stepper-step.pending.label.text.default}"
          },
          "number": {
            "color": "{colors.stepper-step.pending.text.default}"
          }
        }
      }
    },
    "compoundVariants": [
      {
        "orientation": "horizontal",
        "size": "sm",
        "css": {
          "text": {
            "marginTop": "{spacing.stepper-step.size.sm.gap}"
          }
        }
      },
      {
        "orientation": "vertical",
        "size": "sm",
        "css": {
          "text": {
            "marginLeft": "{spacing.stepper-step.size.sm.gap}",
            "paddingBottom": "{spacing.stepper.gap.vertical}"
          }
        }
      },
      {
        "orientation": "horizontal",
        "size": "md",
        "css": {
          "text": {
            "marginTop": "{spacing.stepper-step.size.md.gap}"
          }
        }
      },
      {
        "orientation": "vertical",
        "size": "md",
        "css": {
          "text": {
            "marginLeft": "{spacing.stepper-step.size.md.gap}",
            "paddingBottom": "{spacing.stepper.gap.vertical}"
          }
        }
      }
    ],
    "defaultVariants": {
      "orientation": "horizontal",
      "size": "md",
      "status": "pending"
    }
  },
  "text-field": {
    "className": "dsdd-text-field",
    "slots": [
      "root",
      "label",
      "indicador",
      "box",
      "input",
      "afijo",
      "icono",
      "accion",
      "ayuda",
      "error",
      "contador"
    ],
    "base": {
      "root": {
        "display": "flex",
        "flexDirection": "column",
        "alignItems": "stretch",
        "width": "100%",
        "fontFamily": "{fonts.text-field.font-family}",
        "lineHeight": "{lineHeights.text-field.line-height}"
      },
      "label": {
        "display": "inline-flex",
        "gap": "0.25em",
        "marginBottom": "{spacing.text-field.label-gap}",
        "fontSize": "{fontSizes.text-field.label-font-size}",
        "fontWeight": "{fontWeights.text-field.label-font-weight}",
        "color": "{colors.text-field.label.text.default}",
        "[data-dsdd-campo][data-disabled] &": {
          "color": "{colors.text-field.label.text.disabled}"
        }
      },
      "indicador": {
        "color": "inherit"
      },
      "box": {
        "display": "flex",
        "alignItems": "center",
        "cursor": "text",
        "borderStyle": "solid",
        "borderRadius": "{radii.text-field.radius}",
        "borderWidth": "{borderWidths.text-field.box.border-width.default}",
        "borderColor": "{colors.text-field.box.border.default}",
        "bg": "{colors.text-field.box.bg.default}",
        "transitionProperty": "background-color, border-color",
        "transitionDuration": "{durations.text-field.transition-duration}",
        "transitionTimingFunction": "{easings.text-field.transition-easing}",
        "&:hover": {
          "borderColor": "{colors.text-field.box.border.hover}",
          "bg": "{colors.text-field.box.bg.hover}"
        },
        "&:focus-within": {
          "borderColor": "{colors.text-field.box.border.focus}",
          "borderWidth": "{borderWidths.text-field.box.border-width.focus}",
          "bg": "{colors.text-field.box.bg.focus}"
        },
        "[data-dsdd-campo][data-invalid] &": {
          "borderColor": "{colors.text-field.box.border.invalid}"
        },
        "[data-dsdd-campo][data-invalid] &:focus-within": {
          "borderWidth": "{borderWidths.text-field.box.border-width.focus}"
        },
        "[data-dsdd-campo][data-readonly] &": {
          "borderColor": "{colors.text-field.box.border.read-only}",
          "bg": "{colors.text-field.box.bg.read-only}"
        },
        "[data-dsdd-campo][data-disabled] &": {
          "borderColor": "{colors.text-field.box.border.disabled}",
          "bg": "{colors.text-field.box.bg.disabled}",
          "cursor": "not-allowed"
        }
      },
      "input": {
        "flex": "1",
        "minWidth": 0,
        "alignSelf": "stretch",
        "bg": "transparent",
        "border": "none",
        "outline": "none",
        "padding": 0,
        "margin": 0,
        "font": "inherit",
        "fontFamily": "{fonts.text-field.font-family}",
        "fontWeight": "{fontWeights.text-field.font-weight}",
        "color": "{colors.text-field.value_.text.default}",
        "&::placeholder": {
          "color": "{colors.text-field.value_.text.placeholder}",
          "opacity": 1
        },
        "_disabled": {
          "color": "{colors.text-field.value_.text.disabled}",
          "cursor": "not-allowed"
        }
      },
      "afijo": {
        "flexShrink": 0,
        "color": "{colors.text-field.affix.text.default}",
        "[data-dsdd-campo][data-disabled] &": {
          "color": "{colors.text-field.affix.text.disabled}"
        }
      },
      "icono": {
        "display": "inline-flex",
        "flexShrink": 0,
        "color": "{colors.text-field.icon.default}",
        "[data-dsdd-campo][data-disabled] &": {
          "color": "{colors.text-field.icon.disabled}"
        }
      },
      "accion": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "flexShrink": 0,
        "padding": 0,
        "border": "none",
        "borderRadius": "9999px",
        "bg": "transparent",
        "color": "{colors.text-field.action.icon.default}",
        "cursor": "pointer",
        "outline": "none",
        "&:hover": {
          "bg": "{colors.text-field.action.halo.hover}",
          "color": "{colors.text-field.action.icon.hover}"
        },
        "&:active": {
          "bg": "{colors.text-field.action.halo.active}",
          "color": "{colors.text-field.action.icon.active}"
        },
        "_focusVisible": {
          "outlineStyle": "solid",
          "outlineColor": "{colors.text-field.action.focus-ring}",
          "outlineWidth": "{spacing.text-field.focus-ring.width}",
          "outlineOffset": "{spacing.text-field.focus-ring.offset}"
        }
      },
      "ayuda": {
        "display": "flex",
        "alignItems": "flex-start",
        "gap": "0.25em",
        "marginTop": "{spacing.text-field.helper-gap}",
        "fontSize": "{fontSizes.text-field.helper-font-size}",
        "color": "{colors.text-field.helper.text.default}",
        "[data-dsdd-campo][data-disabled] &": {
          "color": "{colors.text-field.helper.text.disabled}"
        }
      },
      "error": {
        "display": "flex",
        "alignItems": "flex-start",
        "gap": "0.25em",
        "marginTop": "{spacing.text-field.helper-gap}",
        "fontSize": "{fontSizes.text-field.helper-font-size}",
        "color": "{colors.text-field.error.text}",
        "& svg": {
          "color": "{colors.text-field.error.icon}",
          "flexShrink": 0,
          "width": "{spacing.text-field.helper-icon}",
          "height": "{spacing.text-field.helper-icon}"
        }
      },
      "contador": {
        "marginTop": "{spacing.text-field.helper-gap}",
        "marginInlineStart": "auto",
        "fontSize": "{fontSizes.text-field.helper-font-size}",
        "color": "{colors.text-field.helper.text.default}",
        "fontVariantNumeric": "tabular-nums"
      }
    },
    "variants": {
      "size": {
        "sm": {
          "box": {
            "minHeight": "{spacing.text-field.size.sm.height}",
            "paddingInline": "{spacing.text-field.size.sm.padding-horizontal}",
            "gap": "{spacing.text-field.size.sm.gap}"
          },
          "input": {
            "fontSize": "{fontSizes.text-field.size.sm.font-size}"
          },
          "afijo": {
            "fontSize": "{fontSizes.text-field.size.sm.font-size}"
          },
          "icono": {
            "& svg": {
              "width": "{spacing.text-field.size.sm.icon}",
              "height": "{spacing.text-field.size.sm.icon}"
            }
          },
          "accion": {
            "width": "{spacing.text-field.size.sm.action}",
            "height": "{spacing.text-field.size.sm.action}",
            "& svg": {
              "width": "{spacing.text-field.size.sm.icon}",
              "height": "{spacing.text-field.size.sm.icon}"
            }
          }
        },
        "md": {
          "box": {
            "minHeight": "{spacing.text-field.size.md.height}",
            "paddingInline": "{spacing.text-field.size.md.padding-horizontal}",
            "gap": "{spacing.text-field.size.md.gap}"
          },
          "input": {
            "fontSize": "{fontSizes.text-field.size.md.font-size}"
          },
          "afijo": {
            "fontSize": "{fontSizes.text-field.size.md.font-size}"
          },
          "icono": {
            "& svg": {
              "width": "{spacing.text-field.size.md.icon}",
              "height": "{spacing.text-field.size.md.icon}"
            }
          },
          "accion": {
            "width": "{spacing.text-field.size.md.action}",
            "height": "{spacing.text-field.size.md.action}",
            "& svg": {
              "width": "{spacing.text-field.size.md.icon}",
              "height": "{spacing.text-field.size.md.icon}"
            }
          }
        },
        "lg": {
          "box": {
            "minHeight": "{spacing.text-field.size.lg.height}",
            "paddingInline": "{spacing.text-field.size.lg.padding-horizontal}",
            "gap": "{spacing.text-field.size.lg.gap}"
          },
          "input": {
            "fontSize": "{fontSizes.text-field.size.lg.font-size}"
          },
          "afijo": {
            "fontSize": "{fontSizes.text-field.size.lg.font-size}"
          },
          "icono": {
            "& svg": {
              "width": "{spacing.text-field.size.lg.icon}",
              "height": "{spacing.text-field.size.lg.icon}"
            }
          },
          "accion": {
            "width": "{spacing.text-field.size.lg.action}",
            "height": "{spacing.text-field.size.lg.action}",
            "& svg": {
              "width": "{spacing.text-field.size.lg.icon}",
              "height": "{spacing.text-field.size.lg.icon}"
            }
          }
        }
      }
    },
    "defaultVariants": {
      "size": "md"
    }
  },
  "text": {
    "className": "dsdd-text",
    "base": {
      "margin": 0,
      "& a": {
        "color": "{colors.text.link.default}",
        "textDecorationLine": "underline",
        "textDecorationThickness": "{spacing.link.underline.width}",
        "textUnderlineOffset": "{spacing.link.underline.offset}",
        "transitionProperty": "color",
        "transitionDuration": "{durations.link.transition-duration}",
        "transitionTimingFunction": "{easings.link.transition-easing}",
        "_hover": {
          "color": "{colors.text.link.hover}"
        },
        "_active": {
          "color": "{colors.text.link.active}"
        },
        "_focusVisible": {
          "outlineStyle": "solid",
          "outlineWidth": "{borderWidths.link.focus-ring-width}",
          "outlineOffset": "{spacing.link.focus-ring-offset}",
          "outlineColor": "{colors.link.focus-ring}",
          "borderRadius": "{radii.link.radius}"
        }
      }
    },
    "variants": {
      "textStyle": {
        "lg": {
          "textStyle": "typography.body.lg"
        },
        "md": {
          "textStyle": "typography.body.md"
        },
        "sm": {
          "textStyle": "typography.body.sm"
        }
      },
      "color": {
        "default": {
          "color": "{colors.text.body.default}"
        },
        "secondary": {
          "color": "{colors.text.body.secondary}"
        },
        "inverse": {
          "color": "{colors.text.body.inverse}"
        },
        "disabled": {
          "color": "{colors.text.disabled}"
        },
        "success": {
          "color": "{colors.text.states.success.default}"
        },
        "error": {
          "color": "{colors.text.states.error.default}"
        },
        "warning": {
          "color": "{colors.text.states.warning.default}"
        },
        "information": {
          "color": "{colors.text.states.information.default}"
        }
      },
      "align": {
        "start": {
          "textAlign": "start"
        },
        "center": {
          "textAlign": "center"
        },
        "end": {
          "textAlign": "end"
        }
      }
    },
    "defaultVariants": {
      "textStyle": "md",
      "color": "default",
      "align": "start"
    }
  },
  "tooltip": {
    "className": "dsdd-tooltip",
    "slots": [
      "contenido",
      "flecha"
    ],
    "base": {
      "contenido": {
        "bg": "{colors.tooltip.bg.default}",
        "color": "{colors.tooltip.text.default}",
        "fontFamily": "{fonts.tooltip.font-family}",
        "fontSize": "{fontSizes.tooltip.font-size}",
        "fontWeight": "{fontWeights.tooltip.font-weight}",
        "lineHeight": "{lineHeights.tooltip.line-height}",
        "borderRadius": "{radii.tooltip.radius}",
        "maxWidth": "{spacing.tooltip.max-width}",
        "paddingInline": "{spacing.tooltip.padding-horizontal}",
        "paddingBlock": "{spacing.tooltip.padding-vertical}",
        "zIndex": "{zIndex.tooltip.layer}",
        "--arrow-size": "{spacing.tooltip.arrow-size}",
        "--arrow-background": "{colors.tooltip.bg.default}"
      },
      "flecha": {
        "--arrow-size": "{spacing.tooltip.arrow-size}",
        "--arrow-background": "{colors.tooltip.bg.default}"
      }
    }
  }
};
var NIVEL_TAG_HEADING = { "header-1": "h1", "header-2": "h2", "header-3": "h3", "subheader-1": "h4", "subheader-2": "h5" };
var CONMUTABLES = ["tertiary-neutral", "elevated"];
var TEMA = {
  "recipes": {
    "dsddBadge": "badge",
    "button": "button",
    "dsddDisplay": "display",
    "dsddHeading": "heading",
    "dsddIconButton": "icon-button",
    "dsddSkeleton": "skeleton",
    "dsddText": "text"
  },
  "slotRecipes": {
    "dsddTooltip": "tooltip",
    "dsddAvatar": "avatar",
    "dsddCountdown": "countdown",
    "dsddCounterBadge": "counter-badge",
    "dsddPrice": "price",
    "dsddProgressBar": "progress-bar",
    "dsddSpinner": "spinner",
    "dsddStepper": "stepper",
    "dsddTextField": "text-field"
  }
};

// web/DsIconButton.jsx
import { Fragment as Fragment3, jsx as jsx6, jsxs as jsxs4 } from "react/jsx-runtime";
var avisar = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsIconButton: ${msg}`);
};
var DsIconButton = forwardRef4(function DsIconButton2(props, ref) {
  const {
    "aria-label": nombre,
    children,
    selectedIcon,
    toggleable = false,
    selected = false,
    onSelectedChange,
    onClick,
    tooltip = true,
    loading = false,
    variant = "tertiary-neutral",
    spinner,
    hint,
    "aria-describedby": describedBy,
    ...resto
  } = props;
  const [describe, pista] = usePista(hint, describedBy);
  if (!nombre) avisar("falta aria-label (data.label): sin él, el botón se anuncia vacío.");
  const conmuta = toggleable && CONMUTABLES.includes(variant);
  if (toggleable && !conmuta) avisar(`toggleable solo vale en ${CONMUTABLES.join(" y ")}, no en ${variant}.`);
  const alPulsar = (e) => {
    onClick?.(e);
    if (conmuta && !e.defaultPrevented) onSelectedChange?.(!selected);
  };
  const boton = /* @__PURE__ */ jsx6(
    Button2,
    {
      ref,
      recipe: recetas["icon-button"],
      variant,
      "aria-label": nombre,
      "aria-pressed": conmuta ? !!selected : void 0,
      "aria-busy": loading || void 0,
      loading,
      spinner: spinner ?? /* @__PURE__ */ jsx6(Cargando, {}),
      onClick: alPulsar,
      "aria-describedby": describe,
      "data-dsdd-icon-button": "",
      ...resto,
      children: conmuta && selected && selectedIcon ? selectedIcon : children
    }
  );
  const conTooltip = !tooltip || !nombre ? boton : /* @__PURE__ */ jsx6(ConTooltip, { texto: nombre, children: boton });
  return pista ? /* @__PURE__ */ jsxs4(Fragment3, { children: [
    conTooltip,
    pista
  ] }) : conTooltip;
});
function ConTooltip({ texto, children }) {
  const estilos = useSlotRecipe2({ key: "dsddTooltip" })();
  return /* @__PURE__ */ jsxs4(Tooltip.Root, { openDelay: 300, closeDelay: 100, positioning: { placement: "top" }, children: [
    /* @__PURE__ */ jsx6(Tooltip.Trigger, { asChild: true, children }),
    /* @__PURE__ */ jsx6(Portal, { children: /* @__PURE__ */ jsx6(Tooltip.Positioner, { children: /* @__PURE__ */ jsxs4(Tooltip.Content, { css: estilos.contenido, children: [
      /* @__PURE__ */ jsx6(Tooltip.Arrow, { css: estilos.flecha, children: /* @__PURE__ */ jsx6(Tooltip.ArrowTip, {}) }),
      texto
    ] }) }) })
  ] });
}

// web/DsCountdown.jsx
import { jsx as jsx7, jsxs as jsxs5 } from "react/jsx-runtime";
var ahora = () => Date.now();
function partesDeTiempo(ms, seconds) {
  const s = Math.max(0, Math.ceil(ms / 1e3));
  const conSegs = seconds === "always" || seconds !== "never" && s < 3600;
  const lista = s >= 86400 ? ["d", "h", "m"] : s >= 3600 ? ["h", "m"] : ["m"];
  if (conSegs) lista.push("s");
  const tam = { d: 86400, h: 3600, m: 60, s: 1 };
  const ult = lista[lista.length - 1];
  let resto = Math.ceil(s / tam[ult]) * tam[ult];
  const out = [];
  for (const u of lista) {
    const v = Math.floor(resto / tam[u]);
    resto -= v * tam[u];
    out.push({ valor: v, unidad: u });
  }
  return out;
}
function enPalabras(unidades) {
  const nombres = { d: ["día", "días"], h: ["hora", "horas"], m: ["minuto", "minutos"], s: ["segundo", "segundos"] };
  const partes = unidades.map((u) => `${u.valor} ${nombres[u.unidad][u.valor === 1 ? 0 : 1]}`);
  if (partes.length === 1) return partes[0];
  return partes.slice(0, -1).join(", ") + " y " + partes[partes.length - 1];
}
var NOMBRES_CORTOS = { d: "días", h: "h", m: "min", s: "seg" };
function IconoPausa() {
  return /* @__PURE__ */ jsx7("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", focusable: "false", width: "1em", height: "1em", children: /* @__PURE__ */ jsx7("path", { d: "M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z" }) });
}
function IconoReanudar() {
  return /* @__PURE__ */ jsx7("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", focusable: "false", width: "1em", height: "1em", children: /* @__PURE__ */ jsx7("path", { d: "M8 5v14l11-7z" }) });
}
var MAX_TIMEOUT = 2147483647;
var DsCountdown = forwardRef5(function DsCountdown2(props, ref) {
  const {
    endsAt,
    label,
    endedText,
    variant = "boxed",
    size = "md",
    seconds = "last-hour",
    pausable = true,
    paused = false,
    onPausedChange,
    onEnd,
    pauseLabel = "Pausar la cuenta regresiva",
    resumeLabel = "Reanudar la cuenta regresiva",
    "data-testid": testId,
    ...resto
  } = props;
  const fin = useMemo(() => new Date(endsAt).getTime(), [endsAt]);
  const [ahora_, setAhora] = useState2(() => ahora());
  const onEndLlamado = useRef(false);
  const terminada = ahora_ >= fin;
  useEffect(() => {
    if (!paused) setAhora(ahora());
  }, [paused]);
  useEffect(() => {
    if (paused || terminada) return;
    const faltaMs = fin - ahora();
    const unidades2 = partesDeTiempo(Math.max(0, faltaMs), seconds);
    const conSegs = unidades2.some((u) => u.unidad === "s");
    const delay = conSegs ? 1e3 : 6e4 - ahora() % 6e4;
    const t = setTimeout(() => setAhora(ahora()), Math.max(10, delay));
    return () => clearTimeout(t);
  }, [ahora_, paused, terminada, fin, seconds]);
  useEffect(() => {
    const sincronizar = () => {
      if (!paused) setAhora(ahora());
    };
    document.addEventListener("visibilitychange", sincronizar);
    return () => document.removeEventListener("visibilitychange", sincronizar);
  }, [paused]);
  useEffect(() => {
    onEndLlamado.current = false;
    let t;
    const programar = () => {
      const faltaMs = fin - ahora();
      if (faltaMs <= 0) {
        if (!onEndLlamado.current) {
          onEndLlamado.current = true;
          onEnd?.();
        }
        setAhora(ahora());
        return;
      }
      const delay = Math.min(faltaMs, MAX_TIMEOUT);
      t = setTimeout(() => {
        programar();
      }, delay);
    };
    programar();
    return () => clearTimeout(t);
  }, [fin]);
  const unidades = terminada ? [] : partesDeTiempo(Math.max(0, fin - ahora_), seconds);
  const unidadesMostradas = variant === "inline" ? unidades.slice(unidades.findIndex((u) => u.valor > 0 || u === unidades[unidades.length - 1])) : unidades;
  const textoAccesible = terminada ? endedText || "" : `${label}: ${enPalabras(unidades)}`;
  const estilos = useSlotRecipe3({ key: "dsddCountdown" })({ variant, size });
  return /* @__PURE__ */ jsxs5(chakra5.div, { ref, "data-dsdd-countdown": "", "data-testid": testId, ...resto, children: [
    /* @__PURE__ */ jsx7(chakra5.span, { role: "status", "aria-atomic": "true", style: { position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: 0 }, children: terminada && endedText ? endedText : "" }),
    /* @__PURE__ */ jsxs5(
      chakra5.div,
      {
        css: estilos.container,
        role: "timer",
        "aria-hidden": terminada && !!endedText ? true : void 0,
        "data-variant": variant,
        "data-size": size,
        children: [
          /* @__PURE__ */ jsx7(VisuallyHidden3, { "aria-live": "off", children: textoAccesible }),
          /* @__PURE__ */ jsx7(chakra5.span, { css: estilos.label, "aria-hidden": "true", "data-dsdd-countdown-label": "", children: label }),
          /* @__PURE__ */ jsxs5(chakra5.div, { css: estilos.unitsRow, children: [
            /* @__PURE__ */ jsx7(chakra5.div, { css: estilos.units, "aria-hidden": "true", children: terminada ? null : unidadesMostradas.map((u) => /* @__PURE__ */ jsxs5(chakra5.div, { css: estilos.unit, "data-dsdd-countdown-unit": "", children: [
              /* @__PURE__ */ jsx7(chakra5.span, { css: estilos.value, "data-dsdd-countdown-value": "", children: variant === "boxed" ? String(u.valor).padStart(2, "0") : u.valor }),
              /* @__PURE__ */ jsx7(chakra5.span, { css: estilos.unitLabel, "data-dsdd-countdown-unit-label": "", children: NOMBRES_CORTOS[u.unidad] })
            ] }, u.unidad)) }),
            pausable && !terminada && /* @__PURE__ */ jsx7(
              DsIconButton,
              {
                variant: "tertiary-neutral",
                size: "sm",
                "aria-label": paused ? resumeLabel : pauseLabel,
                "data-dsdd-countdown-pause": "",
                onClick: () => onPausedChange?.(!paused),
                children: paused ? /* @__PURE__ */ jsx7(IconoReanudar, {}) : /* @__PURE__ */ jsx7(IconoPausa, {})
              }
            )
          ] })
        ]
      }
    )
  ] });
});

// web/DsCounterBadge.jsx
import React8, { cloneElement, forwardRef as forwardRef6, isValidElement } from "react";
import { chakra as chakra6, Float as Float2, useSlotRecipe as useSlotRecipe4, useToken, VisuallyHidden as VisuallyHidden4 } from "@chakra-ui/react";
import { Fragment as Fragment4, jsx as jsx8, jsxs as jsxs6 } from "react/jsx-runtime";
var DsCounterBadge = forwardRef6(function DsCounterBadge2(props, ref) {
  const {
    count = 0,
    variant: variantProp = "number",
    placement = "anchored",
    max = 99,
    accessibilityLabel,
    children,
    ...resto
  } = props;
  const resolvedVariant = placement === "inline" ? "number" : variantProp;
  const receta = useSlotRecipe4({ key: "dsddCounterBadge" });
  const estilos = receta({ variant: resolvedVariant, placement });
  const [numHeight, numOffX, numOffY, dotSize, dotOffX, dotOffY] = useToken("spacing", [
    "counter-badge.number.height",
    "counter-badge.number.offset-x",
    "counter-badge.number.offset-y",
    "counter-badge.dot.size",
    "counter-badge.dot.offset-x",
    "counter-badge.dot.offset-y"
  ]);
  const isNumber = resolvedVariant === "number";
  const floatOffsetX = isNumber ? numOffX : dotOffX;
  const floatH = isNumber ? numHeight : dotSize;
  const floatOffsetY = `calc(${floatH} / 2 - ${isNumber ? numOffY : dotOffY})`;
  const cifra = count > max ? `${max}+` : String(count);
  if (!count || count <= 0) return /* @__PURE__ */ jsx8(Fragment4, { children });
  if (placement === "inline") {
    return /* @__PURE__ */ jsxs6(chakra6.span, { ref, "data-dsdd-counter-badge": "", css: estilos.anchor, ...resto, children: [
      children,
      /* @__PURE__ */ jsx8(chakra6.span, { css: estilos.indicator, "data-placement": "inline", "aria-label": accessibilityLabel || void 0, children: cifra })
    ] });
  }
  let ancla = children;
  if (accessibilityLabel) {
    if (isValidElement(children) && children.props["aria-label"]) {
      ancla = cloneElement(children, { "aria-label": `${children.props["aria-label"]}, ${accessibilityLabel}` });
    } else {
      ancla = /* @__PURE__ */ jsxs6(Fragment4, { children: [
        children,
        /* @__PURE__ */ jsx8(VisuallyHidden4, { children: accessibilityLabel })
      ] });
    }
  }
  return /* @__PURE__ */ jsxs6(chakra6.span, { ref, "data-dsdd-counter-badge": "", css: estilos.anchor, ...resto, children: [
    ancla,
    /* @__PURE__ */ jsx8(Float2, { placement: "top-end", offsetX: floatOffsetX, offsetY: floatOffsetY, children: /* @__PURE__ */ jsx8(chakra6.span, { css: estilos.indicator, "data-variant": resolvedVariant, "data-placement": "anchored", "aria-hidden": "true", children: resolvedVariant === "number" && cifra }) })
  ] });
});

// web/DsDisplay.jsx
import React9, { forwardRef as forwardRef7 } from "react";
import { chakra as chakra7, useRecipe as useRecipe2 } from "@chakra-ui/react";
import { jsx as jsx9 } from "react/jsx-runtime";
var DsDisplay = forwardRef7(function DsDisplay2({ color, align, as: tagStr = "h1", children, ...resto }, ref) {
  const estilos = useRecipe2({ key: "dsddDisplay" })({ color, align });
  const EtiquetaChakra = chakra7[tagStr];
  return /* @__PURE__ */ jsx9(EtiquetaChakra, { ref, css: estilos, "data-dsdd-display": "", ...resto, children });
});

// web/DsHeading.jsx
import React10, { forwardRef as forwardRef8 } from "react";
import { chakra as chakra8, useRecipe as useRecipe3 } from "@chakra-ui/react";
import { jsx as jsx10 } from "react/jsx-runtime";
var DsHeading = forwardRef8(function DsHeading2({ level, color, align, as, children, ...resto }, ref) {
  const estilos = useRecipe3({ key: "dsddHeading" })({ level, color, align });
  const tagStr = as ?? NIVEL_TAG_HEADING[level ?? "header-2"] ?? "h2";
  const EtiquetaChakra = chakra8[tagStr];
  return /* @__PURE__ */ jsx10(EtiquetaChakra, { ref, css: estilos, "data-dsdd-heading": "", ...resto, children });
});

// web/DsPrice.jsx
import React11, { forwardRef as forwardRef9 } from "react";
import { chakra as chakra9, useSlotRecipe as useSlotRecipe5, VisuallyHidden as VisuallyHidden5 } from "@chakra-ui/react";
import { Fragment as Fragment5, jsx as jsx11, jsxs as jsxs7 } from "react/jsx-runtime";
var MXN = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0, maximumFractionDigits: 0 });
var CIFRA = new Intl.NumberFormat("es-MX", { maximumFractionDigits: 0 });
var entero = (n) => {
  if (n != null && !Number.isInteger(n)) {
    if (typeof process !== "undefined" && process.env.NODE_ENV !== "production") {
      console.error(`[DSDD] DsPrice: valor no entero (${n}); se trunca con Math.trunc`);
    }
  }
  return n == null ? n : Math.trunc(n);
};
var pesos = (n) => `${CIFRA.format(n)} pesos`;
var DsPrice = forwardRef9(function DsPrice2(props, ref) {
  const {
    variant = "regular",
    size = "md",
    negative = false,
    value: vRaw,
    maxValue: mRaw,
    previousValue: pRaw,
    discountPercent,
    ...resto
  } = props;
  const receta = useSlotRecipe5({ key: "dsddPrice" });
  const estilos = receta({ variant, size });
  const [value, maxValue, previousValue] = [vRaw, mRaw, pRaw].map(entero);
  const dicho = variant === "pending" ? "Precio por confirmar" : variant === "sale" ? `Antes ${pesos(previousValue)}, ahora ${pesos(value)}${discountPercent ? `, ${discountPercent}% de descuento` : ""}` : variant === "range" ? `Desde ${CIFRA.format(value)} hasta ${pesos(maxValue)}` : (negative ? "menos " : "") + pesos(value);
  const precioVisual = variant === "regular" && negative ? `−${MXN.format(value)}` : value != null ? MXN.format(value) : null;
  return /* @__PURE__ */ jsxs7(chakra9.span, { ref, css: estilos.container, "data-dsdd-price": "", ...resto, children: [
    /* @__PURE__ */ jsxs7(chakra9.span, { css: estilos.visual, "aria-hidden": "true", children: [
      variant === "pending" && /* @__PURE__ */ jsx11(chakra9.span, { css: estilos.price, "data-parte": "price", children: "Precio por confirmar" }),
      variant !== "pending" && precioVisual != null && /* @__PURE__ */ jsx11(chakra9.span, { css: estilos.price, "data-parte": "price", children: precioVisual }),
      variant === "range" && maxValue != null && /* @__PURE__ */ jsxs7(Fragment5, { children: [
        /* @__PURE__ */ jsx11(chakra9.span, { children: "–" }),
        /* @__PURE__ */ jsx11(chakra9.span, { css: estilos.maxPrice, "data-parte": "maxPrice", children: MXN.format(maxValue) })
      ] }),
      variant === "sale" && previousValue != null && /* @__PURE__ */ jsx11(chakra9.span, { css: estilos.previousPrice, "data-parte": "previousPrice", children: MXN.format(previousValue) }),
      variant === "sale" && discountPercent != null && /* @__PURE__ */ jsxs7(chakra9.span, { css: estilos.discount, "data-parte": "discount", children: [
        "-",
        discountPercent,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ jsx11(VisuallyHidden5, { "data-parte": "dicho", children: dicho })
  ] });
});

// web/DsProgressBar.jsx
import React12, { forwardRef as forwardRef10, useId as useId2 } from "react";
import { chakra as chakra10, useSlotRecipe as useSlotRecipe6 } from "@chakra-ui/react";
import { jsx as jsx12, jsxs as jsxs8 } from "react/jsx-runtime";
var DsProgressBar = forwardRef10(function DsProgressBar2({
  label,
  valueText,
  value = 0,
  size = "md",
  showValue = true,
  max = 100,
  indeterminate = false,
  "aria-label": ariaLabel,
  "data-testid": testId,
  ...resto
}, ref) {
  const uid = useId2();
  const tope = Number(max) > 0 ? Number(max) : 0, n = Number(value);
  const val = tope && Number.isFinite(n) ? Math.min(Math.max(n, 0), tope) : 0;
  const pct = indeterminate || !tope ? 0 : Math.round(val / tope * 100);
  const estilos = useSlotRecipe6({ key: "dsddProgressBar" })({ size, indeterminate: indeterminate ? "true" : "false" });
  const mostraCab = label || !indeterminate && showValue;
  return /* @__PURE__ */ jsxs8(
    chakra10.div,
    {
      ref,
      role: "progressbar",
      "aria-labelledby": label ? uid : void 0,
      "aria-label": !label ? ariaLabel : void 0,
      "aria-valuemin": indeterminate ? void 0 : 0,
      "aria-valuemax": indeterminate ? void 0 : tope,
      "aria-valuenow": indeterminate ? void 0 : val,
      "aria-valuetext": indeterminate ? void 0 : valueText,
      css: estilos.container,
      "data-dsdd-progress-bar": "",
      "data-testid": testId,
      ...resto,
      children: [
        mostraCab && /* @__PURE__ */ jsxs8(chakra10.div, { css: estilos.cab, children: [
          label && /* @__PURE__ */ jsx12(chakra10.span, { id: uid, css: estilos.label, children: label }),
          !indeterminate && showValue && /* @__PURE__ */ jsx12(chakra10.span, { css: estilos.value, children: valueText || `${pct}%` })
        ] }),
        /* @__PURE__ */ jsxs8(chakra10.div, { css: estilos.bar, style: { "--ds-pb-pct": `${pct}%` }, "data-parte": "track", "aria-hidden": "true", children: [
          (indeterminate || pct > 0) && /* @__PURE__ */ jsx12(chakra10.span, { css: estilos.fill, "data-parte": "fill" }),
          !indeterminate && pct < 100 && /* @__PURE__ */ jsx12(
            chakra10.span,
            {
              css: estilos.track,
              style: { left: `calc(${pct}% + var(--ds-pb-gap))` },
              "data-parte": "track-bg"
            }
          ),
          !indeterminate && pct < 100 && /* @__PURE__ */ jsx12(chakra10.span, { css: estilos.stop, "data-parte": "stop-indicator" })
        ] })
      ]
    }
  );
});

// web/DsSkeleton.jsx
import React13, { forwardRef as forwardRef11 } from "react";
import { chakra as chakra11, useRecipe as useRecipe4 } from "@chakra-ui/react";
import { jsx as jsx13 } from "react/jsx-runtime";
var ULTIMA_LINEA = "60%";
var DsSkeleton = forwardRef11(function DsSkeleton2({ variant = "text", lines = 3, ...resto }, ref) {
  const estilos = useRecipe4({ key: "dsddSkeleton" })({ variant });
  if (variant === "circle" || variant === "rectangle") {
    return /* @__PURE__ */ jsx13(
      chakra11.span,
      {
        ref,
        css: estilos,
        "aria-hidden": "true",
        "data-dsdd-skeleton": "",
        ...resto
      }
    );
  }
  const { width: _w, height: _h, boxSize: _bs, "data-testid": testId, ...wrapperResto } = resto;
  return /* @__PURE__ */ jsx13("div", { ref, "data-dsdd-skeleton": "", "data-testid": testId, ...wrapperResto, children: Array.from({ length: Math.max(1, lines) }, (_, i) => /* @__PURE__ */ jsx13(
    chakra11.span,
    {
      css: estilos,
      "aria-hidden": "true",
      style: {
        width: i === lines - 1 && lines > 1 ? ULTIMA_LINEA : "100%",
        // marginTop entre líneas usando el CSS custom property del token (establecido por la receta en la variante text)
        marginTop: i > 0 ? "var(--ds-skeleton-line-gap)" : void 0
      }
    },
    i
  )) });
});

// web/DsSpinner.jsx
import React14, { forwardRef as forwardRef12 } from "react";
import { chakra as chakra12, useSlotRecipe as useSlotRecipe7 } from "@chakra-ui/react";
import { jsx as jsx14, jsxs as jsxs9 } from "react/jsx-runtime";
var PUNTOS = [
  [0.1725, 0.269, 0.1065, 3e-3],
  [0.4915, 0.145, 0.1725, 0.269],
  [0.6865, 0.145, 0.4915, 0.145],
  [0.8825, 3e-3, 0.6865, 0.145]
];
function stiloPunto([x1, d1, x2, d2]) {
  const c = (n) => `calc(${n} * var(--ds-spin-box))`;
  return {
    "--x1": c(x1),
    "--d1": c(d1),
    "--x2": c(x2),
    "--d2": c(d2),
    // posición y tamaño iniciales = step1 (el estado de reposo)
    left: c(x1),
    top: c((1 - d1) / 2),
    width: c(d1),
    height: c(d1)
  };
}
var DsSpinner = forwardRef12(function DsSpinner2({
  label,
  size = "md",
  appearance = "default",
  labelHidden = false,
  "data-testid": testId,
  ...resto
}, ref) {
  const lh = appearance === "brand" ? "false" : labelHidden ? "true" : "false";
  const estilos = useSlotRecipe7({ key: "dsddSpinner" })({ size, appearance, labelHidden: lh });
  return /* @__PURE__ */ jsxs9(
    chakra12.div,
    {
      ref,
      role: "status",
      "aria-label": label,
      css: estilos.container,
      "data-dsdd-spinner": "",
      "data-testid": testId,
      ...resto,
      children: [
        /* @__PURE__ */ jsx14(chakra12.span, { css: estilos.indicador, "aria-hidden": "true", children: appearance === "brand" || appearance === "brand-navy" ? PUNTOS.map((p, i) => /* @__PURE__ */ jsx14(chakra12.span, { "data-punto": "", style: stiloPunto(p) }, i)) : /* @__PURE__ */ jsx14(Icono, { nombre: "cargando" }) }),
        /* @__PURE__ */ jsx14(chakra12.span, { css: estilos.label, "data-parte": "label", children: label })
      ]
    }
  );
});

// web/DsStepper.jsx
import React15, { createContext, useContext, forwardRef as forwardRef13 } from "react";
import { chakra as chakra13, useSlotRecipe as useSlotRecipe8, VisuallyHidden as VisuallyHidden6 } from "@chakra-ui/react";
import { jsx as jsx15, jsxs as jsxs10 } from "react/jsx-runtime";
var StepperCtx = createContext(null);
var DsStepper = forwardRef13(function DsStepper2(props, ref) {
  const {
    size = "md",
    orientation = "horizontal",
    currentStep = 1,
    stepProgress,
    "aria-label": ariaLabel,
    children,
    ...resto
  } = props;
  const pasos = React15.Children.toArray(children).filter(React15.isValidElement);
  const total = pasos.length;
  const estilos = useSlotRecipe8({ key: "dsddStepper" })({ orientation, size, status: "pending" });
  const ctx = { orientation, size, currentStep, stepProgress, total };
  return /* @__PURE__ */ jsx15(StepperCtx.Provider, { value: ctx, children: /* @__PURE__ */ jsx15(
    chakra13.ol,
    {
      ref,
      css: estilos.container,
      role: "list",
      "aria-label": ariaLabel,
      "data-dsdd-stepper": "",
      ...resto,
      children: pasos.map(
        (child, i) => React15.cloneElement(child, { _dsdd_index: i + 1, _dsdd_total: total })
      )
    }
  ) });
});
var DsStepperStep = forwardRef13(function DsStepperStep2(props, ref) {
  const {
    label,
    icon,
    description,
    _dsdd_index,
    _dsdd_total,
    "data-testid": testId,
    ...resto
  } = props;
  const ctx = useContext(StepperCtx);
  if (!ctx) {
    return null;
  }
  const { orientation, size, currentStep, stepProgress } = ctx;
  const index = _dsdd_index ?? 1;
  const total = _dsdd_total ?? 1;
  const ultimo = index === total;
  const status = index < currentStep ? "complete" : index === currentStep ? "current" : "pending";
  const esCurrent = status === "current";
  const estilos = useSlotRecipe8({ key: "dsddStepper" })({ orientation, size, status });
  const textCss = ultimo && orientation === "vertical" ? { ...estilos.text, paddingBottom: 0 } : estilos.text;
  const estadoLector = status === "complete" ? "Completado" : status === "current" ? "Paso actual" : "Pendiente";
  const progresoLector = esCurrent && stepProgress != null ? ` — ${stepProgress}% completado` : "";
  const progresoConector = esCurrent && stepProgress != null ? stepProgress : 0;
  return /* @__PURE__ */ jsxs10(
    chakra13.li,
    {
      ref,
      css: estilos.item,
      "aria-current": esCurrent ? "step" : void 0,
      "data-testid": testId,
      "data-dsdd-stepper-step": "",
      "data-status": status,
      "data-size": size,
      ...resto,
      children: [
        /* @__PURE__ */ jsxs10(chakra13.div, { css: estilos.head, "aria-hidden": "true", children: [
          /* @__PURE__ */ jsx15(chakra13.div, { css: estilos.indicator, "data-dsdd-step-indicator": "", children: status === "complete" ? /* @__PURE__ */ jsx15(Icono, { nombre: "checkmark" }) : icon ? (
            // El icono lo elige quien usa el componente y llega como elemento, como en el Button: la biblioteca entera en código es CDS-T16
            icon
          ) : /* @__PURE__ */ jsx15(chakra13.span, { css: estilos.number, "data-dsdd-step-number": "", children: index }) }),
          !ultimo && /* @__PURE__ */ jsx15(chakra13.div, { css: estilos.connector, "data-dsdd-step-connector": "", children: esCurrent && progresoConector > 0 && /* @__PURE__ */ jsx15(
            chakra13.div,
            {
              css: estilos.progress,
              "data-dsdd-step-progress": "",
              style: orientation === "horizontal" ? { width: `${progresoConector}%`, height: "100%" } : { width: "100%", height: `${progresoConector}%` },
              children: /* @__PURE__ */ jsx15(chakra13.span, { css: estilos.progressDot })
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxs10(chakra13.div, { css: textCss, children: [
          /* @__PURE__ */ jsxs10(chakra13.span, { css: estilos.label, "data-dsdd-step-label": "", children: [
            label,
            /* @__PURE__ */ jsx15(VisuallyHidden6, { children: `, ${estadoLector}${progresoLector}` })
          ] }),
          description && /* @__PURE__ */ jsx15(chakra13.span, { css: estilos.description, children: description })
        ] })
      ]
    }
  );
});
DsStepper.Step = DsStepperStep;

// web/DsText.jsx
import React16, { forwardRef as forwardRef14, useCallback } from "react";
import { chakra as chakra14, useRecipe as useRecipe5 } from "@chakra-ui/react";
import { jsx as jsx16 } from "react/jsx-runtime";
var DsText = forwardRef14(function DsText2({ textStyle, color, align, maxLines, onLinkPress, children, ...resto }, ref) {
  const estilos = useRecipe5({ key: "dsddText" })({ textStyle, color, align });
  const onClick = useCallback((e) => {
    if (!onLinkPress) return;
    const a = e.target.closest("a[href]");
    if (!a) return;
    e.preventDefault();
    onLinkPress(a.getAttribute("href"));
  }, [onLinkPress]);
  return /* @__PURE__ */ jsx16(
    chakra14.p,
    {
      ref,
      css: estilos,
      lineClamp: maxLines ?? void 0,
      onClick: onLinkPress ? onClick : void 0,
      "data-dsdd-text": "",
      ...resto,
      children
    }
  );
});

// web/DsTextField.jsx
import React17, { forwardRef as forwardRef15, useId as useId3, useRef as useRef2, useState as useState3 } from "react";
import { Field, Input, chakra as chakra15, useSlotRecipe as useSlotRecipe9 } from "@chakra-ui/react";
import { jsx as jsx17, jsxs as jsxs11 } from "react/jsx-runtime";
var NATIVO = { text: "text", email: "email", tel: "tel", url: "url", password: "password", currency: "text" };
var TECLADO = { email: "email", tel: "tel", url: "url", currency: "decimal" };
var PESOS = new Intl.NumberFormat("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function comprobar(valor, { required, minLength, pattern }) {
  if (required && valor.trim() === "") return false;
  if (valor !== "" && minLength && valor.length < minLength) return false;
  if (valor !== "" && pattern && !casaPatron(pattern, valor)) return false;
  return true;
}
function casaPatron(pattern, valor) {
  try {
    return new RegExp(`^(?:${pattern})$`, "v").test(valor);
  } catch {
    if (typeof console !== "undefined") console.warn(`[DSDD] DsTextField: pattern «${pattern}» no es una expresión válida; se ignora.`);
    return true;
  }
}
var DsTextField = forwardRef15(function DsTextField2(props, ref) {
  const {
    label,
    type = "text",
    size,
    value,
    defaultValue = "",
    onValueChange,
    onChange,
    onBlur,
    onFocus,
    placeholder,
    helperText,
    errorText,
    leadingIcon,
    trailingIcon,
    prefix,
    suffix,
    clearable = false,
    showCounter = false,
    required = false,
    minLength,
    maxLength,
    pattern,
    autoComplete,
    name,
    invalid,
    readOnly = false,
    disabled = false,
    hint,
    clearLabel = "Borrar",
    showPasswordLabel = "Mostrar contraseña",
    "data-testid": testId,
    id: idDado,
    ...resto
  } = props;
  const idPropio = useId3(), id = idDado || `dsdd-campo-${idPropio.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const estilos = useSlotRecipe9({ key: "dsddTextField" })({ size });
  const entrada = useRef2(null);
  const [propio, setPropio] = useState3(defaultValue);
  const controlado = value !== void 0, texto = controlado ? value : propio;
  const [tocado, setTocado] = useState3(false), [enFoco, setEnFoco] = useState3(false), [visible, setVisible] = useState3(false);
  const valida = comprobar(texto, { required, minLength, pattern });
  const conError = !disabled && !readOnly && (invalid ?? (tocado && !valida));
  const cambiar = (nuevo) => {
    if (disabled || readOnly) return;
    if (!controlado) setPropio(nuevo);
    onValueChange?.(nuevo);
  };
  const moneda = type === "currency";
  const mostrado = moneda && !enFoco && texto !== "" && !Number.isNaN(Number(texto)) ? PESOS.format(Number(texto)) : texto;
  const ids = { ayuda: `${id}-ayuda`, error: `${id}-error`, contador: `${id}-contador`, pista: `${id}-pista` };
  const contador = showCounter && maxLength;
  const describe = [conError && errorText ? ids.error : helperText ? ids.ayuda : null, contador ? ids.contador : null, hint ? ids.pista : null].filter(Boolean).join(" ") || void 0;
  const conBorrar = clearable && texto !== "" && !disabled && !readOnly && type !== "password";
  const conOjo = type === "password" && !disabled;
  const antes = prefix ?? (moneda ? "$" : null);
  return /* @__PURE__ */ jsxs11(
    Field.Root,
    {
      id,
      required,
      invalid: conError,
      readOnly,
      disabled,
      css: estilos.root,
      "data-dsdd-campo": "",
      "data-readonly": readOnly ? "" : void 0,
      ...resto,
      children: [
        /* @__PURE__ */ jsxs11(Field.Label, { css: estilos.label, children: [
          label,
          required ? /* @__PURE__ */ jsx17(Field.RequiredIndicator, { css: estilos.indicador }) : null
        ] }),
        /* @__PURE__ */ jsxs11(chakra15.div, { css: estilos.box, onMouseDown: (e) => {
          if (e.target === e.currentTarget) {
            e.preventDefault();
            entrada.current?.focus();
          }
        }, children: [
          leadingIcon ? /* @__PURE__ */ jsx17(chakra15.span, { css: estilos.icono, "aria-hidden": "true", children: leadingIcon }) : null,
          antes ? /* @__PURE__ */ jsx17(chakra15.span, { css: estilos.afijo, "aria-hidden": "true", children: antes }) : null,
          /* @__PURE__ */ jsx17(
            Input,
            {
              ref: (n) => {
                entrada.current = n;
                if (typeof ref === "function") ref(n);
                else if (ref) ref.current = n;
              },
              css: estilos.input,
              type: type === "password" && visible ? "text" : NATIVO[type],
              inputMode: TECLADO[type],
              value: mostrado,
              placeholder,
              name,
              autoComplete,
              minLength,
              maxLength,
              pattern,
              "aria-describedby": describe,
              "data-testid": testId,
              onChange: (e) => {
                onChange?.(e);
                const v = e.target.value;
                if (moneda && !/^\d*\.?\d{0,2}$/.test(v)) return;
                cambiar(v);
              },
              onFocus: (e) => {
                setEnFoco(true);
                onFocus?.(e);
              },
              onBlur: (e) => {
                setEnFoco(false);
                setTocado(true);
                onBlur?.(e);
              }
            }
          ),
          suffix ? /* @__PURE__ */ jsx17(chakra15.span, { css: estilos.afijo, "aria-hidden": "true", children: suffix }) : null,
          conBorrar ? /* @__PURE__ */ jsx17(
            chakra15.button,
            {
              type: "button",
              css: estilos.accion,
              "aria-label": clearLabel,
              onClick: () => {
                cambiar("");
                entrada.current?.focus();
              },
              children: /* @__PURE__ */ jsx17(Icono, { nombre: "borrar" })
            }
          ) : null,
          conOjo ? /* @__PURE__ */ jsx17(
            chakra15.button,
            {
              type: "button",
              css: estilos.accion,
              "aria-pressed": visible,
              "aria-label": visible ? "Ocultar contraseña" : showPasswordLabel,
              onClick: () => setVisible((x) => !x),
              children: /* @__PURE__ */ jsx17(Icono, { nombre: "contrasena" })
            }
          ) : null,
          trailingIcon ? /* @__PURE__ */ jsx17(chakra15.span, { css: estilos.icono, "aria-hidden": "true", children: trailingIcon }) : null
        ] }),
        conError && errorText ? /* @__PURE__ */ jsxs11(Field.ErrorText, { id: ids.error, css: estilos.error, children: [
          /* @__PURE__ */ jsx17(Icono, { nombre: "error" }),
          errorText
        ] }) : helperText ? /* @__PURE__ */ jsx17(Field.HelperText, { id: ids.ayuda, css: estilos.ayuda, children: helperText }) : null,
        contador ? /* @__PURE__ */ jsx17(chakra15.span, { id: ids.contador, css: estilos.contador, children: `${texto.length}/${maxLength}` }) : null,
        hint ? /* @__PURE__ */ jsx17(chakra15.span, { id: ids.pista, hidden: true, children: hint }) : null
      ]
    }
  );
});

// web/sistema.jsx
import React18 from "react";
import { ChakraProvider, createSystem, defaultBaseConfig, defineConfig } from "@chakra-ui/react";
import { dsddConfig } from "@coppel/dsdd/tokens/chakra";
import { jsx as jsx18 } from "react/jsx-runtime";
var registro = (tipo) => Object.fromEntries(Object.entries(TEMA[tipo]).map(([clave, id]) => [clave, recetas[id]]));
var dsddSystem = createSystem(defaultBaseConfig, dsddConfig, defineConfig({
  preflight: false,
  theme: {
    recipes: registro("recipes"),
    slotRecipes: registro("slotRecipes"),
    keyframes: {
      // Existente: giro para el indicador de carga del Button y el Spinner default
      dsddGiro: { from: { transform: "rotate(0deg)" }, to: { transform: "rotate(360deg)" } },
      // Pulso de opacidad: Skeleton (alternate infinite) y Spinner indeterminado con «reducir movimiento»
      dsddPulso: { from: { opacity: 1 }, to: { opacity: "var(--ds-pulse-opacity, 0.5)" } },
      // Deslizamiento horizontal: ProgressBar indeterminada (en modo estándar)
      dsddDeslizar: { from: { transform: "translateX(-100%)" }, to: { transform: "translateX(250%)" } },
      // Ola de puntos: Spinner con appearance brand y brand-navy; los puntos usan --x1/--d1/--x2/--d2 inline
      dsddOla: {
        "0%, 100%": {
          left: "var(--x1)",
          top: "calc((var(--ds-spin-box) - var(--d1)) / 2)",
          width: "var(--d1)",
          height: "var(--d1)"
        },
        "50%": {
          left: "var(--x2)",
          top: "calc((var(--ds-spin-box) - var(--d2)) / 2)",
          width: "var(--d2)",
          height: "var(--d2)",
          animationTimingFunction: "step-start"
        }
      }
    }
  }
}));
function DsProvider({ children }) {
  return /* @__PURE__ */ jsx18(ChakraProvider, { value: dsddSystem, children });
}
export {
  DsAvatar,
  DsBadge,
  DsButton,
  DsCountdown,
  DsCounterBadge,
  DsDisplay,
  DsHeading,
  DsIconButton,
  DsPrice,
  DsProgressBar,
  DsProvider,
  DsSkeleton,
  DsSpinner,
  DsStepper,
  DsText,
  DsTextField,
  dsddSystem
};
