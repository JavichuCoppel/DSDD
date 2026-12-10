// Generado por herramientas/componentes/compilar.mjs. No editar: se regenera con «npm run componentes».

// web/sistema.jsx
import React from "react";
import { ChakraProvider, createSystem, defaultBaseConfig, defineConfig } from "@chakra-ui/react";
import { dsddConfig } from "@coppel/dsdd/tokens/chakra";

// generado/componentes/recetas.mjs
var recetas = {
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
var CONMUTABLES = ["tertiary-neutral", "elevated"];
var TEMA = {
  "recipes": {
    "button": "button",
    "dsddIconButton": "icon-button"
  },
  "slotRecipes": {
    "dsddTooltip": "tooltip",
    "dsddTextField": "text-field"
  }
};

// web/sistema.jsx
import { jsx } from "react/jsx-runtime";
var registro = (tipo) => Object.fromEntries(Object.entries(TEMA[tipo]).map(([clave, id]) => [clave, recetas[id]]));
var dsddSystem = createSystem(defaultBaseConfig, dsddConfig, defineConfig({
  preflight: false,
  theme: {
    recipes: registro("recipes"),
    slotRecipes: registro("slotRecipes"),
    keyframes: { dsddGiro: { from: { transform: "rotate(0deg)" }, to: { transform: "rotate(360deg)" } } }
  }
}));
function DsProvider({ children }) {
  return /* @__PURE__ */ jsx(ChakraProvider, { value: dsddSystem, children });
}

// web/DsButton.jsx
import React4, { forwardRef } from "react";
import { Button } from "@chakra-ui/react";

// web/iconos.jsx
import React2 from "react";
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
  }
};

// web/iconos.jsx
import { jsx as jsx2 } from "react/jsx-runtime";
function Icono({ nombre, ...resto }) {
  const t = TRAZOS[nombre];
  return /* @__PURE__ */ jsx2("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", focusable: "false", ...resto, children: /* @__PURE__ */ jsx2("path", { d: t.d, fillRule: "evenodd", transform: t.desplazamiento ? `translate(${t.desplazamiento[0]} ${t.desplazamiento[1]})` : void 0 }) });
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
  return /* @__PURE__ */ jsx2(Gira, { children: /* @__PURE__ */ jsx2(Icono, { nombre: "cargando" }) });
}

// web/pista.jsx
import React3, { useId } from "react";
import { chakra as chakra2 } from "@chakra-ui/react";
import { jsx as jsx3 } from "react/jsx-runtime";
function usePista(hint, describedBy) {
  const id = "dsdd-pista-" + useId().replace(/[^A-Za-z0-9_-]/g, "");
  if (!hint) return [describedBy, null];
  return [[describedBy, id].filter(Boolean).join(" "), /* @__PURE__ */ jsx3(chakra2.span, { id, hidden: true, children: hint }, "pista")];
}

// web/DsButton.jsx
import { Fragment, jsx as jsx4, jsxs } from "react/jsx-runtime";
var DsButton = forwardRef(function DsButton2({ loading = false, spinner, hint, "aria-describedby": describedBy, ...resto }, ref) {
  const [describe, pista] = usePista(hint, describedBy);
  const boton = /* @__PURE__ */ jsx4(Button, { ref, loading, "aria-busy": loading || void 0, spinner: spinner ?? /* @__PURE__ */ jsx4(Cargando, {}), "aria-describedby": describe, ...resto });
  return pista ? /* @__PURE__ */ jsxs(Fragment, { children: [
    boton,
    pista
  ] }) : boton;
});

// web/DsIconButton.jsx
import React5, { forwardRef as forwardRef2 } from "react";
import { Button as Button2, Portal, Tooltip, useSlotRecipe } from "@chakra-ui/react";
import { Fragment as Fragment2, jsx as jsx5, jsxs as jsxs2 } from "react/jsx-runtime";
var avisar = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsIconButton: ${msg}`);
};
var DsIconButton = forwardRef2(function DsIconButton2(props, ref) {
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
  const boton = /* @__PURE__ */ jsx5(
    Button2,
    {
      ref,
      recipe: recetas["icon-button"],
      variant,
      "aria-label": nombre,
      "aria-pressed": conmuta ? !!selected : void 0,
      "aria-busy": loading || void 0,
      loading,
      spinner: spinner ?? /* @__PURE__ */ jsx5(Cargando, {}),
      onClick: alPulsar,
      "aria-describedby": describe,
      "data-dsdd-icon-button": "",
      ...resto,
      children: conmuta && selected && selectedIcon ? selectedIcon : children
    }
  );
  const conTooltip = !tooltip || !nombre ? boton : /* @__PURE__ */ jsx5(ConTooltip, { texto: nombre, children: boton });
  return pista ? /* @__PURE__ */ jsxs2(Fragment2, { children: [
    conTooltip,
    pista
  ] }) : conTooltip;
});
function ConTooltip({ texto, children }) {
  const estilos = useSlotRecipe({ key: "dsddTooltip" })();
  return /* @__PURE__ */ jsxs2(Tooltip.Root, { openDelay: 300, closeDelay: 100, positioning: { placement: "top" }, children: [
    /* @__PURE__ */ jsx5(Tooltip.Trigger, { asChild: true, children }),
    /* @__PURE__ */ jsx5(Portal, { children: /* @__PURE__ */ jsx5(Tooltip.Positioner, { children: /* @__PURE__ */ jsxs2(Tooltip.Content, { css: estilos.contenido, children: [
      /* @__PURE__ */ jsx5(Tooltip.Arrow, { css: estilos.flecha, children: /* @__PURE__ */ jsx5(Tooltip.ArrowTip, {}) }),
      texto
    ] }) }) })
  ] });
}

// web/DsTextField.jsx
import React6, { forwardRef as forwardRef3, useId as useId2, useRef, useState } from "react";
import { Field, Input, chakra as chakra3, useSlotRecipe as useSlotRecipe2 } from "@chakra-ui/react";
import { jsx as jsx6, jsxs as jsxs3 } from "react/jsx-runtime";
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
var DsTextField = forwardRef3(function DsTextField2(props, ref) {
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
  const idPropio = useId2(), id = idDado || `dsdd-campo-${idPropio.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const estilos = useSlotRecipe2({ key: "dsddTextField" })({ size });
  const entrada = useRef(null);
  const [propio, setPropio] = useState(defaultValue);
  const controlado = value !== void 0, texto = controlado ? value : propio;
  const [tocado, setTocado] = useState(false), [enFoco, setEnFoco] = useState(false), [visible, setVisible] = useState(false);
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
  return /* @__PURE__ */ jsxs3(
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
        /* @__PURE__ */ jsxs3(Field.Label, { css: estilos.label, children: [
          label,
          required ? /* @__PURE__ */ jsx6(Field.RequiredIndicator, { css: estilos.indicador }) : null
        ] }),
        /* @__PURE__ */ jsxs3(chakra3.div, { css: estilos.box, onMouseDown: (e) => {
          if (e.target === e.currentTarget) {
            e.preventDefault();
            entrada.current?.focus();
          }
        }, children: [
          leadingIcon ? /* @__PURE__ */ jsx6(chakra3.span, { css: estilos.icono, "aria-hidden": "true", children: leadingIcon }) : null,
          antes ? /* @__PURE__ */ jsx6(chakra3.span, { css: estilos.afijo, "aria-hidden": "true", children: antes }) : null,
          /* @__PURE__ */ jsx6(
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
          suffix ? /* @__PURE__ */ jsx6(chakra3.span, { css: estilos.afijo, "aria-hidden": "true", children: suffix }) : null,
          conBorrar ? /* @__PURE__ */ jsx6(
            chakra3.button,
            {
              type: "button",
              css: estilos.accion,
              "aria-label": clearLabel,
              onClick: () => {
                cambiar("");
                entrada.current?.focus();
              },
              children: /* @__PURE__ */ jsx6(Icono, { nombre: "borrar" })
            }
          ) : null,
          conOjo ? /* @__PURE__ */ jsx6(
            chakra3.button,
            {
              type: "button",
              css: estilos.accion,
              "aria-pressed": visible,
              "aria-label": visible ? "Ocultar contraseña" : showPasswordLabel,
              onClick: () => setVisible((x) => !x),
              children: /* @__PURE__ */ jsx6(Icono, { nombre: "contrasena" })
            }
          ) : null,
          trailingIcon ? /* @__PURE__ */ jsx6(chakra3.span, { css: estilos.icono, "aria-hidden": "true", children: trailingIcon }) : null
        ] }),
        conError && errorText ? /* @__PURE__ */ jsxs3(Field.ErrorText, { id: ids.error, css: estilos.error, children: [
          /* @__PURE__ */ jsx6(Icono, { nombre: "error" }),
          errorText
        ] }) : helperText ? /* @__PURE__ */ jsx6(Field.HelperText, { id: ids.ayuda, css: estilos.ayuda, children: helperText }) : null,
        contador ? /* @__PURE__ */ jsx6(chakra3.span, { id: ids.contador, css: estilos.contador, children: `${texto.length}/${maxLength}` }) : null,
        hint ? /* @__PURE__ */ jsx6(chakra3.span, { id: ids.pista, hidden: true, children: hint }) : null
      ]
    }
  );
});
export {
  DsButton,
  DsIconButton,
  DsProvider,
  DsTextField,
  dsddSystem
};
