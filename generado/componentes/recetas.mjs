// Generado por herramientas/componentes/compilar.mjs. No editar: se regenera con «npm run componentes».
export const recetas = {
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
        "&[data-status=\"available\"]": {
          "bg": "{colors.avatar.status.available.bg}"
        },
        "&[data-status=\"unavailable\"]": {
          "bg": "{colors.avatar.status.unavailable.bg}"
        },
        "&[data-status=\"inactive\"]": {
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
  "checkbox-group": {
    "className": "dsdd-checkbox-group",
    "slots": [
      "root",
      "legend",
      "madre",
      "opciones",
      "ayuda",
      "error"
    ],
    "base": {
      "root": {
        "display": "flex",
        "flexDirection": "column",
        "gap": 0,
        "border": "none",
        "padding": 0,
        "margin": 0,
        "fontFamily": "{fonts.checkbox-group.font-family}",
        "lineHeight": "{lineHeights.checkbox-group.line-height}"
      },
      "legend": {
        "fontSize": "{fontSizes.checkbox-group.legend-font-size}",
        "fontWeight": "{fontWeights.checkbox-group.legend-font-weight}",
        "color": "{colors.checkbox-group.legend.text.default}",
        "paddingBottom": "{spacing.checkbox-group.legend-gap}",
        "display": "block",
        "width": "100%",
        "[data-dsdd-checkbox-group][data-disabled] &": {
          "color": "{colors.checkbox-group.legend.text.disabled}"
        }
      },
      "madre": {
        "paddingBottom": "{spacing.checkbox-group.text-gap}"
      },
      "opciones": {
        "display": "flex",
        "flexDirection": "column",
        "flexWrap": "wrap",
        "gap": "{spacing.checkbox-group.gap.vertical}"
      },
      "ayuda": {
        "fontSize": "{fontSizes.checkbox-group.helper-font-size}",
        "fontWeight": "{fontWeights.checkbox-group.helper-font-weight}",
        "color": "{colors.checkbox-group.helper.text.default}",
        "paddingTop": "{spacing.checkbox-group.text-gap}",
        "[data-dsdd-checkbox-group][data-disabled] &": {
          "color": "{colors.checkbox-group.helper.text.disabled}"
        }
      },
      "error": {
        "fontSize": "{fontSizes.checkbox-group.helper-font-size}",
        "fontWeight": "{fontWeights.checkbox-group.helper-font-weight}",
        "color": "{colors.checkbox-group.error.text.default}",
        "paddingTop": "{spacing.checkbox-group.text-gap}"
      }
    },
    "variants": {
      "orientation": {
        "vertical": {
          "opciones": {
            "flexDirection": "column",
            "gap": "{spacing.checkbox-group.gap.vertical}"
          }
        },
        "horizontal": {
          "opciones": {
            "flexDirection": "row",
            "gap": "{spacing.checkbox-group.gap.horizontal}"
          }
        }
      },
      "size": {
        "sm": {},
        "md": {},
        "lg": {}
      }
    },
    "defaultVariants": {
      "size": "md",
      "orientation": "vertical"
    }
  },
  "checkbox": {
    "className": "dsdd-checkbox",
    "slots": [
      "root",
      "caja",
      "control",
      "indicador",
      "etiqueta",
      "ayuda",
      "error"
    ],
    "base": {
      "root": {
        "display": "inline-flex",
        "alignItems": "flex-start",
        "cursor": "pointer",
        "userSelect": "none",
        "gap": "{spacing.checkbox.text-gap}",
        "fontFamily": "{fonts.checkbox.font-family}",
        "fontWeight": "{fontWeights.checkbox.font-weight}",
        "lineHeight": "{lineHeights.checkbox.line-height}",
        "&[data-disabled]": {
          "cursor": "not-allowed"
        }
      },
      "caja": {
        "position": "relative",
        "flexShrink": 0,
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center"
      },
      "control": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "flexShrink": 0,
        "borderStyle": "solid",
        "borderWidth": "{borderWidths.checkbox.border-width}",
        "borderRadius": "{radii.checkbox.radius}",
        "transitionProperty": "background-color, border-color",
        "transitionDuration": "{durations.checkbox.transition-duration}",
        "transitionTimingFunction": "{easings.checkbox.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionDuration": "0s"
        },
        "borderColor": "{colors.checkbox.unchecked.border.default}",
        "bg": "{colors.checkbox.unchecked.bg.default}",
        "[data-dsdd-checkbox] label:hover:not([data-disabled]) &, [data-dsdd-checkbox]:hover:not([data-disabled]) &": {
          "borderColor": "{colors.checkbox.unchecked.border.hover}",
          "bg": "{colors.checkbox.unchecked.bg.hover}"
        },
        "[data-dsdd-checkbox] label:active:not([data-disabled]) &, [data-dsdd-checkbox]:active:not([data-disabled]) &": {
          "borderColor": "{colors.checkbox.unchecked.border.active}",
          "bg": "{colors.checkbox.unchecked.bg.active}"
        },
        "[data-dsdd-checkbox] label[data-state=checked] &, [data-dsdd-checkbox][data-state=checked] &": {
          "borderColor": "{colors.checkbox.checked.border.default}",
          "bg": "{colors.checkbox.checked.bg.default}",
          "color": "{colors.checkbox.checked.icon.default}"
        },
        "[data-dsdd-checkbox] label[data-state=checked]:hover:not([data-disabled]) &, [data-dsdd-checkbox][data-state=checked]:hover:not([data-disabled]) &": {
          "borderColor": "{colors.checkbox.checked.border.hover}",
          "bg": "{colors.checkbox.checked.bg.hover}"
        },
        "[data-dsdd-checkbox] label[data-state=checked]:active:not([data-disabled]) &, [data-dsdd-checkbox][data-state=checked]:active:not([data-disabled]) &": {
          "borderColor": "{colors.checkbox.checked.border.active}",
          "bg": "{colors.checkbox.checked.bg.active}"
        },
        "[data-dsdd-checkbox] label[data-state=indeterminate] &, [data-dsdd-checkbox][data-state=indeterminate] &": {
          "borderColor": "{colors.checkbox.checked.border.default}",
          "bg": "{colors.checkbox.checked.bg.default}",
          "color": "{colors.checkbox.checked.icon.default}"
        },
        "[data-dsdd-checkbox] label[data-invalid]:not([data-state=checked]):not([data-state=indeterminate]) &, [data-dsdd-checkbox][data-invalid]:not([data-state=checked]):not([data-state=indeterminate]) &": {
          "borderColor": "{colors.checkbox.unchecked-invalid.border.default}",
          "bg": "{colors.checkbox.unchecked-invalid.bg.default}"
        },
        "[data-dsdd-checkbox] label[data-invalid]:not([data-state=checked]):not([data-state=indeterminate]):hover:not([data-disabled]) &, [data-dsdd-checkbox][data-invalid]:not([data-state=checked]):not([data-state=indeterminate]):hover:not([data-disabled]) &": {
          "borderColor": "{colors.checkbox.unchecked-invalid.border.hover}",
          "bg": "{colors.checkbox.unchecked-invalid.bg.hover}"
        },
        "[data-dsdd-checkbox] label[data-invalid][data-state=checked] &, [data-dsdd-checkbox][data-invalid][data-state=checked] &": {
          "borderColor": "{colors.checkbox.checked-invalid.border.default}",
          "bg": "{colors.checkbox.checked-invalid.bg.default}",
          "color": "{colors.checkbox.checked-invalid.icon.default}"
        },
        "[data-dsdd-checkbox] label[data-disabled] &, [data-dsdd-checkbox][data-disabled] &": {
          "borderColor": "{colors.checkbox.unchecked.border.disabled}",
          "bg": "{colors.checkbox.unchecked.bg.disabled}"
        },
        "[data-dsdd-checkbox] label[data-disabled][data-state=checked] &, [data-dsdd-checkbox][data-disabled][data-state=checked] &": {
          "borderColor": "{colors.checkbox.checked.border.disabled}",
          "bg": "{colors.checkbox.checked.bg.disabled}",
          "color": "{colors.checkbox.checked.icon.disabled}"
        },
        "[data-dsdd-checkbox] label[data-disabled][data-state=indeterminate] &, [data-dsdd-checkbox][data-disabled][data-state=indeterminate] &": {
          "borderColor": "{colors.checkbox.checked.border.disabled}",
          "bg": "{colors.checkbox.checked.bg.disabled}",
          "color": "{colors.checkbox.checked.icon.disabled}"
        },
        "[data-dsdd-checkbox] label:focus-visible &, [data-dsdd-checkbox]:focus-visible &": {
          "outlineStyle": "solid",
          "outlineWidth": "{spacing.checkbox.focus-ring.width}",
          "outlineOffset": "{spacing.checkbox.focus-ring.offset}",
          "outlineColor": "{colors.checkbox.unchecked.focus-ring}"
        },
        "[data-dsdd-checkbox] label[data-state=checked]:focus-visible &, [data-dsdd-checkbox][data-state=checked]:focus-visible &": {
          "outlineColor": "{colors.checkbox.checked.focus-ring}"
        },
        "[data-dsdd-checkbox] label[data-state=indeterminate]:focus-visible &, [data-dsdd-checkbox][data-state=indeterminate]:focus-visible &": {
          "outlineColor": "{colors.checkbox.checked.focus-ring}"
        },
        "[data-dsdd-checkbox] label[data-invalid]:focus-visible &, [data-dsdd-checkbox][data-invalid]:focus-visible &": {
          "outlineColor": "{colors.checkbox.unchecked-invalid.focus-ring}"
        },
        "[data-dsdd-checkbox] label[data-invalid][data-state=checked]:focus-visible &, [data-dsdd-checkbox][data-invalid][data-state=checked]:focus-visible &": {
          "outlineColor": "{colors.checkbox.checked-invalid.focus-ring}"
        }
      },
      "indicador": {
        "display": "flex",
        "alignItems": "center",
        "justifyContent": "center",
        "& svg": {
          "width": "100%",
          "height": "100%",
          "overflow": "visible"
        },
        "& polyline, & line": {
          "strokeWidth": "{spacing.checkbox.mark-width}"
        }
      },
      "etiqueta": {
        "color": "{colors.checkbox.label.text.default}",
        "[data-dsdd-checkbox] label[data-disabled] &, [data-dsdd-checkbox][data-disabled] &": {
          "color": "{colors.checkbox.label.text.disabled}"
        }
      },
      "ayuda": {
        "fontFamily": "{fonts.checkbox.font-family}",
        "fontSize": "{fontSizes.checkbox.helper-font-size}",
        "fontWeight": "{fontWeights.checkbox.helper-font-weight}",
        "lineHeight": "{lineHeights.checkbox.line-height}",
        "color": "{colors.checkbox.helper.text.default}",
        "&[data-disabled]": {
          "color": "{colors.checkbox.helper.text.disabled}"
        }
      },
      "error": {
        "fontFamily": "{fonts.checkbox.font-family}",
        "fontSize": "{fontSizes.checkbox.helper-font-size}",
        "fontWeight": "{fontWeights.checkbox.helper-font-weight}",
        "lineHeight": "{lineHeights.checkbox.line-height}",
        "color": "{colors.checkbox.error.text.default}"
      }
    },
    "variants": {
      "size": {
        "sm": {
          "caja": {
            "width": "{spacing.checkbox.size.sm.halo}",
            "height": "{spacing.checkbox.size.sm.halo}"
          },
          "control": {
            "width": "{spacing.checkbox.size.sm.box}",
            "height": "{spacing.checkbox.size.sm.box}"
          },
          "etiqueta": {
            "fontSize": "{fontSizes.checkbox.size.sm.font-size}"
          },
          "root": {
            "& [data-dsdd-checkbox-caja]::before": {
              "content": "\"\"",
              "position": "absolute",
              "inset": 0,
              "borderRadius": "9999px",
              "bg": "{colors.checkbox.halo.bg.hover}",
              "opacity": 0,
              "[data-dsdd-checkbox] label:hover:not([data-disabled]) &": {
                "opacity": 1
              },
              "[data-dsdd-checkbox] label:active:not([data-disabled]) &": {
                "bg": "{colors.checkbox.halo.bg.active}",
                "opacity": 1
              },
              "@media (prefers-reduced-motion: reduce)": {
                "transition": "none"
              }
            }
          }
        },
        "md": {
          "caja": {
            "width": "{spacing.checkbox.size.md.halo}",
            "height": "{spacing.checkbox.size.md.halo}"
          },
          "control": {
            "width": "{spacing.checkbox.size.md.box}",
            "height": "{spacing.checkbox.size.md.box}"
          },
          "etiqueta": {
            "fontSize": "{fontSizes.checkbox.size.md.font-size}"
          },
          "root": {
            "& [data-dsdd-checkbox-caja]::before": {
              "content": "\"\"",
              "position": "absolute",
              "inset": 0,
              "borderRadius": "9999px",
              "bg": "{colors.checkbox.halo.bg.hover}",
              "opacity": 0,
              "[data-dsdd-checkbox] label:hover:not([data-disabled]) &": {
                "opacity": 1
              },
              "[data-dsdd-checkbox] label:active:not([data-disabled]) &": {
                "bg": "{colors.checkbox.halo.bg.active}",
                "opacity": 1
              },
              "@media (prefers-reduced-motion: reduce)": {
                "transition": "none"
              }
            }
          }
        },
        "lg": {
          "caja": {
            "width": "{spacing.checkbox.size.lg.halo}",
            "height": "{spacing.checkbox.size.lg.halo}"
          },
          "control": {
            "width": "{spacing.checkbox.size.lg.box}",
            "height": "{spacing.checkbox.size.lg.box}"
          },
          "etiqueta": {
            "fontSize": "{fontSizes.checkbox.size.lg.font-size}"
          },
          "root": {
            "& [data-dsdd-checkbox-caja]::before": {
              "content": "\"\"",
              "position": "absolute",
              "inset": 0,
              "borderRadius": "9999px",
              "bg": "{colors.checkbox.halo.bg.hover}",
              "opacity": 0,
              "[data-dsdd-checkbox] label:hover:not([data-disabled]) &": {
                "opacity": 1
              },
              "[data-dsdd-checkbox] label:active:not([data-disabled]) &": {
                "bg": "{colors.checkbox.halo.bg.active}",
                "opacity": 1
              },
              "@media (prefers-reduced-motion: reduce)": {
                "transition": "none"
              }
            }
          }
        }
      }
    },
    "defaultVariants": {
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
  "date-picker": {
    "className": "dsdd-date-picker",
    "slots": [
      "root",
      "label",
      "indicador",
      "caja",
      "input",
      "accion",
      "calendario",
      "cabecera",
      "mes",
      "nav",
      "semana",
      "celda",
      "dia",
      "ayuda",
      "error"
    ],
    "base": {
      "root": {
        "display": "flex",
        "flexDirection": "column",
        "alignItems": "stretch",
        "width": "100%",
        "fontFamily": "{fonts.date-picker.font-family}",
        "lineHeight": "{lineHeights.date-picker.line-height}"
      },
      "label": {
        "display": "inline-flex",
        "gap": "0.25em",
        "marginBottom": "{spacing.date-picker.label-gap}",
        "fontSize": "{fontSizes.date-picker.label-font-size}",
        "fontWeight": "{fontWeights.date-picker.label-font-weight}",
        "color": "{colors.date-picker.label.text.default}",
        "[data-dsdd-dp][data-disabled] &": {
          "color": "{colors.date-picker.label.text.disabled}"
        }
      },
      "indicador": {
        "color": "inherit"
      },
      "caja": {
        "display": "flex",
        "alignItems": "center",
        "cursor": "text",
        "borderStyle": "solid",
        "borderRadius": "{radii.date-picker.radius}",
        "borderWidth": "{borderWidths.date-picker.box.border-width.default}",
        "borderColor": "{colors.date-picker.box.border.default}",
        "bg": "{colors.date-picker.box.bg.default}",
        "transitionProperty": "background-color, border-color",
        "transitionDuration": "{durations.date-picker.transition-duration}",
        "transitionTimingFunction": "{easings.date-picker.transition-easing}",
        "&:hover:not([data-disabled], [data-readonly])": {
          "borderColor": "{colors.date-picker.box.border.hover}",
          "bg": "{colors.date-picker.box.bg.hover}"
        },
        "&[data-focus], &:focus-within": {
          "borderColor": "{colors.date-picker.box.border.focus}",
          "borderWidth": "{borderWidths.date-picker.box.border-width.focus}",
          "bg": "{colors.date-picker.box.bg.focus}"
        },
        "[data-dsdd-dp][data-invalid] &": {
          "borderColor": "{colors.date-picker.box.border.invalid}"
        },
        "[data-dsdd-dp][data-invalid] & &[data-focus], [data-dsdd-dp][data-invalid] & &:focus-within": {
          "borderWidth": "{borderWidths.date-picker.box.border-width.focus}"
        },
        "[data-readonly] &": {
          "borderColor": "{colors.date-picker.box.border.read-only}",
          "bg": "{colors.date-picker.box.bg.read-only}",
          "cursor": "default"
        },
        "[data-disabled] &": {
          "borderColor": "{colors.date-picker.box.border.disabled}",
          "bg": "{colors.date-picker.box.bg.disabled}",
          "cursor": "not-allowed"
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none",
          "transitionDuration": "0ms"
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
        "fontFamily": "{fonts.date-picker.font-family}",
        "fontWeight": "{fontWeights.date-picker.font-weight}",
        "color": "{colors.date-picker.value_.text.default}",
        "&::placeholder": {
          "color": "{colors.date-picker.value_.text.placeholder}",
          "opacity": 1
        },
        "_disabled": {
          "color": "{colors.date-picker.value_.text.disabled}",
          "cursor": "not-allowed"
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
        "color": "{colors.date-picker.action.icon.default}",
        "cursor": "pointer",
        "outline": "none",
        "transitionProperty": "background-color, color",
        "transitionDuration": "{durations.date-picker.transition-duration}",
        "transitionTimingFunction": "{easings.date-picker.transition-easing}",
        "&:hover": {
          "bg": "{colors.date-picker.action.halo.hover}",
          "color": "{colors.date-picker.action.icon.hover}"
        },
        "&:active": {
          "bg": "{colors.date-picker.action.halo.active}",
          "color": "{colors.date-picker.action.icon.active}"
        },
        "_focusVisible": {
          "outlineStyle": "solid",
          "outlineColor": "{colors.date-picker.action.focus-ring}",
          "outlineWidth": "{spacing.date-picker.focus-ring.width}",
          "outlineOffset": "{spacing.date-picker.focus-ring.offset}"
        },
        "_disabled": {
          "color": "{colors.date-picker.action.icon.disabled}",
          "cursor": "not-allowed",
          "pointerEvents": "none"
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none",
          "transitionDuration": "0ms"
        }
      },
      "calendario": {
        "display": "flex",
        "flexDirection": "column",
        "gap": "{spacing.date-picker.calendar.gap}",
        "padding": "{spacing.date-picker.calendar.padding}",
        "borderRadius": "{radii.date-picker.calendar.radius}",
        "borderStyle": "solid",
        "borderWidth": "{borderWidths.date-picker.calendar.border-width}",
        "borderColor": "{colors.date-picker.calendar.border}",
        "bg": "{colors.date-picker.calendar.bg}",
        "boxShadow": "{shadows.date-picker.calendar.shadow}",
        "zIndex": "{zIndex.date-picker.calendar.layer}",
        "@media (prefers-reduced-motion: reduce)": {
          "transition": "none",
          "animation": "none"
        }
      },
      "cabecera": {
        "display": "flex",
        "alignItems": "center",
        "justifyContent": "space-between"
      },
      "mes": {
        "flex": "1",
        "textAlign": "center",
        "fontFamily": "{fonts.date-picker.font-family}",
        "fontSize": "{fontSizes.date-picker.month-font-size}",
        "fontWeight": "{fontWeights.date-picker.month-font-weight}",
        "color": "{colors.date-picker.month.text}"
      },
      "nav": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "padding": 0,
        "border": "none",
        "borderRadius": "9999px",
        "bg": "transparent",
        "color": "{colors.date-picker.nav.icon.default}",
        "cursor": "pointer",
        "outline": "none",
        "transitionProperty": "background-color, color",
        "transitionDuration": "{durations.date-picker.transition-duration}",
        "transitionTimingFunction": "{easings.date-picker.transition-easing}",
        "&:hover": {
          "bg": "{colors.date-picker.nav.halo.hover}",
          "color": "{colors.date-picker.nav.icon.hover}"
        },
        "&:active": {
          "bg": "{colors.date-picker.nav.halo.active}",
          "color": "{colors.date-picker.nav.icon.active}"
        },
        "_focusVisible": {
          "outlineStyle": "solid",
          "outlineColor": "{colors.date-picker.nav.focus-ring}",
          "outlineWidth": "{spacing.date-picker.focus-ring.width}",
          "outlineOffset": "{spacing.date-picker.focus-ring.offset}"
        },
        "_disabled": {
          "color": "{colors.date-picker.nav.icon.disabled}",
          "cursor": "not-allowed",
          "pointerEvents": "none"
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none",
          "transitionDuration": "0ms"
        }
      },
      "semana": {
        "fontFamily": "{fonts.date-picker.font-family}",
        "fontSize": "{fontSizes.date-picker.weekday-font-size}",
        "fontWeight": "{fontWeights.date-picker.font-weight}",
        "color": "{colors.date-picker.weekday.text}",
        "textAlign": "center",
        "padding": 0
      },
      "celda": {
        "padding": 0,
        "textAlign": "center"
      },
      "dia": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "padding": 0,
        "margin": 0,
        "border": "none",
        "borderRadius": "{radii.date-picker.day-radius}",
        "bg": "{colors.date-picker.day.bg.default}",
        "color": "{colors.date-picker.day.text.default}",
        "fontFamily": "{fonts.date-picker.font-family}",
        "fontSize": "inherit",
        "fontWeight": "{fontWeights.date-picker.font-weight}",
        "cursor": "pointer",
        "outline": "none",
        "transitionProperty": "background-color, color",
        "transitionDuration": "{durations.date-picker.transition-duration}",
        "transitionTimingFunction": "{easings.date-picker.transition-easing}",
        "&:hover": {
          "bg": "{colors.date-picker.day.bg.hover}",
          "color": "{colors.date-picker.day.text.hover}"
        },
        "&:active": {
          "bg": "{colors.date-picker.day.bg.active}"
        },
        "_focusVisible": {
          "outlineStyle": "solid",
          "outlineColor": "{colors.date-picker.day.focus-ring}",
          "outlineWidth": "{spacing.date-picker.focus-ring.width}",
          "outlineOffset": "{spacing.date-picker.focus-ring.offset}"
        },
        "&[data-today]": {
          "outline": "{borderWidths.date-picker.today-border-width} solid {colors.date-picker.today.border}",
          "outlineOffset": "-{borderWidths.date-picker.today-border-width}"
        },
        "&[data-selected]": {
          "bg": "{colors.date-picker.selected.bg.default}",
          "color": "{colors.date-picker.selected.text.default}",
          "fontWeight": "{fontWeights.date-picker.selected-font-weight}",
          "outline": "none"
        },
        "&[data-selected]:hover": {
          "bg": "{colors.date-picker.selected.bg.hover}",
          "color": "{colors.date-picker.selected.text.hover}"
        },
        "&[data-selected]:active": {
          "bg": "{colors.date-picker.selected.bg.active}"
        },
        "&[data-unavailable], &[data-disabled]": {
          "bg": "{colors.date-picker.day.bg.disabled}",
          "color": "{colors.date-picker.day.text.disabled}",
          "cursor": "not-allowed",
          "pointerEvents": "none"
        },
        "&[data-unavailable]": {
          "textDecoration": "line-through"
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none",
          "transitionDuration": "0ms"
        }
      },
      "ayuda": {
        "display": "flex",
        "alignItems": "flex-start",
        "gap": "0.25em",
        "marginTop": "{spacing.date-picker.helper-gap}",
        "fontSize": "{fontSizes.date-picker.helper-font-size}",
        "color": "{colors.date-picker.helper.text.default}",
        "[data-dsdd-dp][data-disabled] &": {
          "color": "{colors.date-picker.helper.text.disabled}"
        }
      },
      "error": {
        "display": "flex",
        "alignItems": "flex-start",
        "gap": "0.25em",
        "marginTop": "{spacing.date-picker.helper-gap}",
        "fontSize": "{fontSizes.date-picker.helper-font-size}",
        "color": "{colors.date-picker.error.text}",
        "& svg": {
          "color": "{colors.date-picker.error.icon}",
          "flexShrink": 0,
          "width": "{spacing.date-picker.helper-icon}",
          "height": "{spacing.date-picker.helper-icon}"
        }
      }
    },
    "variants": {
      "size": {
        "sm": {
          "caja": {
            "minHeight": "{spacing.date-picker.size.sm.height}",
            "paddingInline": "{spacing.date-picker.size.sm.padding-horizontal}",
            "gap": "{spacing.date-picker.size.sm.gap}"
          },
          "input": {
            "fontSize": "{fontSizes.date-picker.size.sm.font-size}"
          },
          "accion": {
            "width": "{spacing.date-picker.size.sm.action}",
            "height": "{spacing.date-picker.size.sm.action}",
            "& svg": {
              "width": "{spacing.date-picker.size.sm.icon}",
              "height": "{spacing.date-picker.size.sm.icon}"
            }
          },
          "nav": {
            "width": "{spacing.date-picker.size.sm.action}",
            "height": "{spacing.date-picker.size.sm.action}",
            "& svg": {
              "width": "{spacing.date-picker.size.sm.icon}",
              "height": "{spacing.date-picker.size.sm.icon}"
            }
          },
          "dia": {
            "width": "{spacing.date-picker.size.sm.day}",
            "height": "{spacing.date-picker.size.sm.day}",
            "fontSize": "{fontSizes.date-picker.size.sm.day-font-size}"
          },
          "semana": {}
        },
        "md": {
          "caja": {
            "minHeight": "{spacing.date-picker.size.md.height}",
            "paddingInline": "{spacing.date-picker.size.md.padding-horizontal}",
            "gap": "{spacing.date-picker.size.md.gap}"
          },
          "input": {
            "fontSize": "{fontSizes.date-picker.size.md.font-size}"
          },
          "accion": {
            "width": "{spacing.date-picker.size.md.action}",
            "height": "{spacing.date-picker.size.md.action}",
            "& svg": {
              "width": "{spacing.date-picker.size.md.icon}",
              "height": "{spacing.date-picker.size.md.icon}"
            }
          },
          "nav": {
            "width": "{spacing.date-picker.size.md.action}",
            "height": "{spacing.date-picker.size.md.action}",
            "& svg": {
              "width": "{spacing.date-picker.size.md.icon}",
              "height": "{spacing.date-picker.size.md.icon}"
            }
          },
          "dia": {
            "width": "{spacing.date-picker.size.md.day}",
            "height": "{spacing.date-picker.size.md.day}",
            "fontSize": "{fontSizes.date-picker.size.md.day-font-size}"
          },
          "semana": {}
        },
        "lg": {
          "caja": {
            "minHeight": "{spacing.date-picker.size.lg.height}",
            "paddingInline": "{spacing.date-picker.size.lg.padding-horizontal}",
            "gap": "{spacing.date-picker.size.lg.gap}"
          },
          "input": {
            "fontSize": "{fontSizes.date-picker.size.lg.font-size}"
          },
          "accion": {
            "width": "{spacing.date-picker.size.lg.action}",
            "height": "{spacing.date-picker.size.lg.action}",
            "& svg": {
              "width": "{spacing.date-picker.size.lg.icon}",
              "height": "{spacing.date-picker.size.lg.icon}"
            }
          },
          "nav": {
            "width": "{spacing.date-picker.size.lg.action}",
            "height": "{spacing.date-picker.size.lg.action}",
            "& svg": {
              "width": "{spacing.date-picker.size.lg.icon}",
              "height": "{spacing.date-picker.size.lg.icon}"
            }
          },
          "dia": {
            "width": "{spacing.date-picker.size.lg.day}",
            "height": "{spacing.date-picker.size.lg.day}",
            "fontSize": "{fontSizes.date-picker.size.lg.day-font-size}"
          },
          "semana": {}
        }
      }
    },
    "defaultVariants": {
      "size": "md"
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
  "number-field": {
    "className": "dsdd-number-field",
    "slots": [
      "root",
      "label",
      "box",
      "boton",
      "input",
      "flechas",
      "flecha",
      "ayuda",
      "aviso",
      "error"
    ],
    "base": {
      "root": {
        "display": "flex",
        "flexDirection": "column",
        "alignItems": "stretch",
        "width": "100%",
        "fontFamily": "{fonts.number-field.font-family}",
        "lineHeight": "{lineHeights.number-field.line-height}"
      },
      "label": {
        "display": "inline-flex",
        "gap": "0.25em",
        "marginBottom": "{spacing.number-field.label-gap}",
        "fontSize": "{fontSizes.number-field.label-font-size}",
        "fontWeight": "{fontWeights.number-field.label-font-weight}",
        "color": "{colors.number-field.label.text.default}",
        "[data-dsdd-nf][data-disabled] &": {
          "color": "{colors.number-field.label.text.disabled}"
        }
      },
      "box": {
        "display": "flex",
        "alignItems": "stretch",
        "cursor": "default",
        "borderStyle": "solid",
        "borderRadius": "{radii.number-field.radius}",
        "borderWidth": "{borderWidths.number-field.box.border-width.default}",
        "borderColor": "{colors.number-field.box.border.default}",
        "bg": "{colors.number-field.box.bg.default}",
        "transitionProperty": "background-color, border-color",
        "transitionDuration": "{durations.number-field.transition-duration}",
        "transitionTimingFunction": "{easings.number-field.transition-easing}",
        "&:hover:not([data-disabled], [data-readonly])": {
          "borderColor": "{colors.number-field.box.border.hover}",
          "bg": "{colors.number-field.box.bg.hover}"
        },
        "&:focus-within, &[data-focus]": {
          "borderColor": "{colors.number-field.box.border.focus}",
          "borderWidth": "{borderWidths.number-field.box.border-width.focus}"
        },
        "&[data-warning]": {
          "borderColor": "{colors.number-field.box.border.warning}"
        },
        "&[data-invalid]": {
          "borderColor": "{colors.number-field.box.border.invalid}"
        },
        "&[data-invalid]:focus-within, &[data-invalid][data-focus]": {
          "borderWidth": "{borderWidths.number-field.box.border-width.focus}"
        },
        "&[data-readonly]": {
          "borderColor": "{colors.number-field.box.border.read-only}",
          "bg": "{colors.number-field.box.bg.read-only}"
        },
        "&[data-disabled]": {
          "borderColor": "{colors.number-field.box.border.disabled}",
          "bg": "{colors.number-field.box.bg.disabled}",
          "cursor": "not-allowed"
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        }
      },
      "boton": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "flexShrink": 0,
        "cursor": "pointer",
        "border": "none",
        "padding": 0,
        "margin": 0,
        "borderRadius": 0,
        "bg": "transparent",
        "color": "{colors.number-field.action.icon.default}",
        "outline": "none",
        "transitionProperty": "background-color, color",
        "transitionDuration": "{durations.number-field.transition-duration}",
        "transitionTimingFunction": "{easings.number-field.transition-easing}",
        "&:hover:not([disabled], [data-disabled])": {
          "bg": "{colors.number-field.action.halo.hover}",
          "color": "{colors.number-field.action.icon.hover}"
        },
        "&:active:not([disabled], [data-disabled])": {
          "bg": "{colors.number-field.action.halo.active}",
          "color": "{colors.number-field.action.icon.active}"
        },
        "&[disabled], &[data-disabled]": {
          "color": "{colors.number-field.action.icon.disabled}",
          "cursor": "not-allowed",
          "pointerEvents": "none"
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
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
        "fontFamily": "{fonts.number-field.font-family}",
        "fontWeight": "{fontWeights.number-field.font-weight}",
        "color": "{colors.number-field.value_.text.default}",
        "textAlign": "center",
        "_disabled": {
          "color": "{colors.number-field.value_.text.disabled}",
          "cursor": "not-allowed"
        }
      },
      "flechas": {
        "display": "flex",
        "flexDirection": "column",
        "flexShrink": 0,
        "width": "{spacing.number-field.arrows.width}",
        "borderInlineStartStyle": "solid",
        "borderInlineStartWidth": "{borderWidths.number-field.box.border-width.default}",
        "borderInlineStartColor": "{colors.number-field.box.border.default}",
        "[data-invalid] &": {
          "borderInlineStartColor": "{colors.number-field.box.border.invalid}"
        },
        "[data-warning] &": {
          "borderInlineStartColor": "{colors.number-field.box.border.warning}"
        },
        "[data-readonly] &": {
          "borderInlineStartColor": "{colors.number-field.box.border.read-only}"
        },
        "[data-disabled] &": {
          "borderInlineStartColor": "{colors.number-field.box.border.disabled}"
        }
      },
      "flecha": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "cursor": "pointer",
        "border": "none",
        "padding": 0,
        "margin": 0,
        "borderRadius": 0,
        "bg": "transparent",
        "color": "{colors.number-field.action.icon.default}",
        "outline": "none",
        "flex": 1,
        "transitionProperty": "background-color, color",
        "transitionDuration": "{durations.number-field.transition-duration}",
        "transitionTimingFunction": "{easings.number-field.transition-easing}",
        "&:hover:not([disabled], [data-disabled])": {
          "bg": "{colors.number-field.action.halo.hover}",
          "color": "{colors.number-field.action.icon.hover}"
        },
        "&:active:not([disabled], [data-disabled])": {
          "bg": "{colors.number-field.action.halo.active}",
          "color": "{colors.number-field.action.icon.active}"
        },
        "&[disabled], &[data-disabled]": {
          "color": "{colors.number-field.action.icon.disabled}",
          "cursor": "not-allowed",
          "pointerEvents": "none"
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        }
      },
      "ayuda": {
        "display": "flex",
        "alignItems": "flex-start",
        "gap": "0.25em",
        "marginTop": "{spacing.number-field.helper-gap}",
        "fontSize": "{fontSizes.number-field.helper-font-size}",
        "color": "{colors.number-field.helper.text.default}",
        "[data-dsdd-nf][data-disabled] &": {
          "color": "{colors.number-field.helper.text.disabled}"
        }
      },
      "aviso": {
        "display": "flex",
        "alignItems": "flex-start",
        "gap": "0.25em",
        "marginTop": "{spacing.number-field.helper-gap}",
        "fontSize": "{fontSizes.number-field.helper-font-size}",
        "color": "{colors.number-field.warning.text}",
        "& svg": {
          "color": "{colors.number-field.warning.icon}",
          "flexShrink": 0,
          "width": "{spacing.number-field.helper-icon}",
          "height": "{spacing.number-field.helper-icon}"
        }
      },
      "error": {
        "display": "flex",
        "alignItems": "flex-start",
        "gap": "0.25em",
        "marginTop": "{spacing.number-field.helper-gap}",
        "fontSize": "{fontSizes.number-field.helper-font-size}",
        "color": "{colors.number-field.error.text}",
        "& svg": {
          "color": "{colors.number-field.error.icon}",
          "flexShrink": 0,
          "width": "{spacing.number-field.helper-icon}",
          "height": "{spacing.number-field.helper-icon}"
        }
      }
    },
    "variants": {
      "size": {
        "sm": {
          "box": {
            "minHeight": "{spacing.number-field.size.sm.height}",
            "paddingInline": "{spacing.number-field.size.sm.padding-horizontal}"
          },
          "boton": {
            "width": "{spacing.number-field.size.sm.action}",
            "height": "{spacing.number-field.size.sm.action}",
            "& svg": {
              "width": "{spacing.number-field.size.sm.icon}",
              "height": "{spacing.number-field.size.sm.icon}"
            }
          },
          "input": {
            "fontSize": "{fontSizes.number-field.size.sm.font-size}",
            "minWidth": "{spacing.number-field.size.sm.value-width}"
          },
          "flecha": {
            "& svg": {
              "width": "{spacing.number-field.arrows.icon}",
              "height": "{spacing.number-field.arrows.icon}"
            }
          }
        },
        "md": {
          "box": {
            "minHeight": "{spacing.number-field.size.md.height}",
            "paddingInline": "{spacing.number-field.size.md.padding-horizontal}"
          },
          "boton": {
            "width": "{spacing.number-field.size.md.action}",
            "height": "{spacing.number-field.size.md.action}",
            "& svg": {
              "width": "{spacing.number-field.size.md.icon}",
              "height": "{spacing.number-field.size.md.icon}"
            }
          },
          "input": {
            "fontSize": "{fontSizes.number-field.size.md.font-size}",
            "minWidth": "{spacing.number-field.size.md.value-width}"
          },
          "flecha": {
            "& svg": {
              "width": "{spacing.number-field.arrows.icon}",
              "height": "{spacing.number-field.arrows.icon}"
            }
          }
        },
        "lg": {
          "box": {
            "minHeight": "{spacing.number-field.size.lg.height}",
            "paddingInline": "{spacing.number-field.size.lg.padding-horizontal}"
          },
          "boton": {
            "width": "{spacing.number-field.size.lg.action}",
            "height": "{spacing.number-field.size.lg.action}",
            "& svg": {
              "width": "{spacing.number-field.size.lg.icon}",
              "height": "{spacing.number-field.size.lg.icon}"
            }
          },
          "input": {
            "fontSize": "{fontSizes.number-field.size.lg.font-size}",
            "minWidth": "{spacing.number-field.size.lg.value-width}"
          },
          "flecha": {
            "& svg": {
              "width": "{spacing.number-field.arrows.icon}",
              "height": "{spacing.number-field.arrows.icon}"
            }
          }
        }
      }
    },
    "defaultVariants": {
      "size": "md"
    }
  },
  "pin-field": {
    "className": "dsdd-pin-field",
    "slots": [
      "root",
      "label",
      "celdas",
      "fila",
      "celda",
      "valor",
      "input",
      "ayuda",
      "error"
    ],
    "base": {
      "root": {
        "display": "flex",
        "flexDirection": "column",
        "alignItems": "stretch",
        "fontFamily": "{fonts.pin-field.font-family}",
        "lineHeight": "{lineHeights.pin-field.line-height}"
      },
      "label": {
        "display": "inline-flex",
        "gap": "0.25em",
        "marginBottom": "{spacing.pin-field.label-gap}",
        "fontSize": "{fontSizes.pin-field.label-font-size}",
        "fontWeight": "{fontWeights.pin-field.label-font-weight}",
        "color": "{colors.pin-field.label.text.default}",
        "[data-dsdd-pin][data-disabled] &": {
          "color": "{colors.pin-field.label.text.disabled}"
        }
      },
      "celdas": {
        "position": "relative"
      },
      "fila": {
        "display": "flex",
        "pointerEvents": "none"
      },
      "celda": {
        "display": "flex",
        "alignItems": "center",
        "justifyContent": "center",
        "flexShrink": 0,
        "borderStyle": "solid",
        "borderWidth": "{borderWidths.pin-field.cell.border-width.default}",
        "borderColor": "{colors.pin-field.cell.border.default}",
        "borderRadius": "{radii.pin-field.radius}",
        "bg": "{colors.pin-field.cell.bg.default}",
        "transitionProperty": "background-color, border-color, box-shadow",
        "transitionDuration": "{durations.pin-field.transition-duration}",
        "transitionTimingFunction": "{easings.pin-field.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        },
        "[data-dsdd-pin]:not([data-disabled]):not([data-readonly]) [data-dsdd-pin-cells]:hover &": {
          "borderColor": "{colors.pin-field.cell.border.hover}",
          "bg": "{colors.pin-field.cell.bg.hover}"
        },
        "&[data-active]": {
          "borderWidth": "{borderWidths.pin-field.cell.border-width.focus}",
          "borderColor": "{colors.pin-field.cell.border.focus}",
          "bg": "{colors.pin-field.cell.bg.focus}"
        },
        "[data-dsdd-pin][data-invalid] &": {
          "borderColor": "{colors.pin-field.cell.border.invalid}"
        },
        "[data-dsdd-pin][data-invalid] & &[data-active]": {
          "borderWidth": "{borderWidths.pin-field.cell.border-width.focus}"
        },
        "[data-dsdd-pin][data-readonly] &": {
          "borderColor": "{colors.pin-field.cell.border.read-only}",
          "bg": "{colors.pin-field.cell.bg.read-only}"
        },
        "[data-dsdd-pin][data-disabled] &": {
          "borderColor": "{colors.pin-field.cell.border.disabled}",
          "bg": "{colors.pin-field.cell.bg.disabled}"
        }
      },
      "valor": {
        "fontFamily": "{fonts.pin-field.font-family}",
        "fontWeight": "{fontWeights.pin-field.font-weight}",
        "color": "{colors.pin-field.value_.text.default}",
        "[data-dsdd-pin][data-disabled] &": {
          "color": "{colors.pin-field.value_.text.disabled}"
        },
        "userSelect": "none"
      },
      "input": {
        "position": "absolute",
        "inset": 0,
        "opacity": 0,
        "cursor": "text",
        "border": "none",
        "outline": "none",
        "background": "transparent",
        "zIndex": 1,
        "caretColor": "transparent",
        "letterSpacing": "9999px",
        "_disabled": {
          "cursor": "not-allowed",
          "pointerEvents": "none"
        }
      },
      "ayuda": {
        "display": "flex",
        "alignItems": "flex-start",
        "gap": "0.25em",
        "marginTop": "{spacing.pin-field.helper-gap}",
        "fontSize": "{fontSizes.pin-field.helper-font-size}",
        "fontWeight": "{fontWeights.pin-field.helper-font-weight}",
        "color": "{colors.pin-field.helper.text.default}",
        "[data-dsdd-pin][data-disabled] &": {
          "color": "{colors.pin-field.helper.text.disabled}"
        }
      },
      "error": {
        "display": "flex",
        "alignItems": "flex-start",
        "gap": "0.25em",
        "marginTop": "{spacing.pin-field.helper-gap}",
        "fontSize": "{fontSizes.pin-field.helper-font-size}",
        "fontWeight": "{fontWeights.pin-field.helper-font-weight}",
        "color": "{colors.pin-field.error.text}",
        "& svg": {
          "color": "{colors.pin-field.error.icon}",
          "flexShrink": 0,
          "width": "{spacing.pin-field.helper-icon}",
          "height": "{spacing.pin-field.helper-icon}"
        }
      }
    },
    "variants": {
      "size": {
        "sm": {
          "celdas": {
            "gap": "{spacing.pin-field.size.sm.gap}"
          },
          "fila": {
            "gap": "{spacing.pin-field.size.sm.gap}"
          },
          "celda": {
            "width": "{spacing.pin-field.size.sm.box}",
            "height": "{spacing.pin-field.size.sm.box}"
          },
          "valor": {
            "fontSize": "{fontSizes.pin-field.size.sm.font-size}"
          }
        },
        "md": {
          "celdas": {
            "gap": "{spacing.pin-field.size.md.gap}"
          },
          "fila": {
            "gap": "{spacing.pin-field.size.md.gap}"
          },
          "celda": {
            "width": "{spacing.pin-field.size.md.box}",
            "height": "{spacing.pin-field.size.md.box}"
          },
          "valor": {
            "fontSize": "{fontSizes.pin-field.size.md.font-size}"
          }
        },
        "lg": {
          "celdas": {
            "gap": "{spacing.pin-field.size.lg.gap}"
          },
          "fila": {
            "gap": "{spacing.pin-field.size.lg.gap}"
          },
          "celda": {
            "width": "{spacing.pin-field.size.lg.box}",
            "height": "{spacing.pin-field.size.lg.box}"
          },
          "valor": {
            "fontSize": "{fontSizes.pin-field.size.lg.font-size}"
          }
        }
      }
    },
    "defaultVariants": {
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
  "radio-group": {
    "className": "dsdd-radio-group",
    "slots": [
      "root",
      "legend",
      "options",
      "item",
      "control",
      "dot",
      "text",
      "label",
      "itemHelper",
      "helper",
      "error"
    ],
    "base": {
      "root": {
        "display": "flex",
        "flexDirection": "column",
        "alignItems": "flex-start",
        "fontFamily": "{fonts.radio-group.font-family}",
        "lineHeight": "{lineHeights.radio-group.line-height}"
      },
      "legend": {
        "display": "block",
        "fontSize": "{fontSizes.radio-group.legend-font-size}",
        "fontWeight": "{fontWeights.radio-group.legend-font-weight}",
        "color": "{colors.radio-group.legend.text.default}",
        "marginBottom": "{spacing.radio-group.legend-gap}",
        "[data-disabled] &": {
          "color": "{colors.radio-group.legend.text.disabled}"
        }
      },
      "options": {
        "display": "flex",
        "flexWrap": "wrap"
      },
      "item": {
        "display": "flex",
        "alignItems": "flex-start",
        "cursor": "pointer",
        "userSelect": "none",
        "&[data-disabled]": {
          "cursor": "not-allowed"
        }
      },
      "control": {
        "flexShrink": 0,
        "display": "flex",
        "alignItems": "center",
        "justifyContent": "center",
        "position": "relative",
        "borderRadius": "{radii.radio.radius}",
        "borderStyle": "solid",
        "borderWidth": "{borderWidths.radio.border-width}",
        "bg": "{colors.radio.unchecked.bg.default}",
        "borderColor": "{colors.radio.unchecked.border.default}",
        "transitionProperty": "background-color, border-color, box-shadow",
        "transitionDuration": "{durations.radio.transition-duration}",
        "transitionTimingFunction": "{easings.radio.transition-easing}",
        "&[data-hover]:not([data-disabled]):not([data-state=checked])": {
          "bg": "{colors.radio.unchecked.bg.hover}",
          "borderColor": "{colors.radio.unchecked.border.hover}"
        },
        "&[data-active]:not([data-disabled]):not([data-state=checked])": {
          "bg": "{colors.radio.unchecked.bg.active}",
          "borderColor": "{colors.radio.unchecked.border.active}"
        },
        "&[data-state=checked]": {
          "bg": "{colors.radio.checked.bg.default}",
          "borderColor": "{colors.radio.checked.border.default}"
        },
        "&[data-state=checked][data-hover]:not([data-disabled])": {
          "bg": "{colors.radio.checked.bg.hover}",
          "borderColor": "{colors.radio.checked.border.hover}"
        },
        "&[data-state=checked][data-active]:not([data-disabled])": {
          "bg": "{colors.radio.checked.bg.active}",
          "borderColor": "{colors.radio.checked.border.active}"
        },
        "&[data-invalid]:not([data-disabled]):not([data-state=checked])": {
          "bg": "{colors.radio.unchecked-invalid.bg.default}",
          "borderColor": "{colors.radio.unchecked-invalid.border.default}"
        },
        "&[data-invalid][data-hover]:not([data-disabled]):not([data-state=checked])": {
          "bg": "{colors.radio.unchecked-invalid.bg.hover}",
          "borderColor": "{colors.radio.unchecked-invalid.border.hover}"
        },
        "&[data-invalid][data-active]:not([data-disabled]):not([data-state=checked])": {
          "bg": "{colors.radio.unchecked-invalid.bg.active}",
          "borderColor": "{colors.radio.unchecked-invalid.border.active}"
        },
        "&[data-state=checked][data-invalid]:not([data-disabled])": {
          "bg": "{colors.radio.checked-invalid.bg.default}",
          "borderColor": "{colors.radio.checked-invalid.border.default}"
        },
        "&[data-state=checked][data-invalid][data-hover]:not([data-disabled])": {
          "bg": "{colors.radio.checked-invalid.bg.hover}",
          "borderColor": "{colors.radio.checked-invalid.border.hover}"
        },
        "&[data-state=checked][data-invalid][data-active]:not([data-disabled])": {
          "bg": "{colors.radio.checked-invalid.bg.active}",
          "borderColor": "{colors.radio.checked-invalid.border.active}"
        },
        "&[data-disabled]:not([data-state=checked])": {
          "bg": "{colors.radio.unchecked.bg.disabled}",
          "borderColor": "{colors.radio.unchecked.border.disabled}",
          "cursor": "not-allowed"
        },
        "&[data-state=checked][data-disabled]": {
          "bg": "{colors.radio.checked.bg.disabled}",
          "borderColor": "{colors.radio.checked.border.disabled}",
          "cursor": "not-allowed"
        },
        "&[data-focus-visible]:not([data-disabled]):not([data-state=checked])": {
          "outlineStyle": "solid",
          "outlineWidth": "{spacing.radio.focus-ring.width}",
          "outlineOffset": "{spacing.radio.focus-ring.offset}",
          "outlineColor": "{colors.radio.unchecked.focus-ring}"
        },
        "&[data-state=checked][data-focus-visible]:not([data-disabled])": {
          "outlineStyle": "solid",
          "outlineWidth": "{spacing.radio.focus-ring.width}",
          "outlineOffset": "{spacing.radio.focus-ring.offset}",
          "outlineColor": "{colors.radio.checked.focus-ring}"
        }
      },
      "dot": {
        "borderRadius": "50%",
        "flexShrink": 0,
        "transitionProperty": "transform",
        "transitionDuration": "{durations.radio.transition-duration}",
        "transitionTimingFunction": "{easings.radio.transition-easing}",
        "transform": "scale(0)",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionDuration": "0ms"
        },
        "[data-state=checked] &": {
          "transform": "scale(1)",
          "bg": "{colors.radio.checked.dot.default}"
        },
        "[data-state=checked][data-hover]:not([data-disabled]) &": {
          "bg": "{colors.radio.checked.dot.hover}"
        },
        "[data-state=checked][data-active]:not([data-disabled]) &": {
          "bg": "{colors.radio.checked.dot.active}"
        },
        "[data-state=checked][data-invalid]:not([data-disabled]) &": {
          "bg": "{colors.radio.checked-invalid.dot.default}"
        },
        "[data-state=checked][data-invalid][data-hover]:not([data-disabled]) &": {
          "bg": "{colors.radio.checked-invalid.dot.hover}"
        },
        "[data-state=checked][data-disabled] &": {
          "bg": "{colors.radio.checked.dot.disabled}"
        }
      },
      "text": {
        "display": "flex",
        "flexDirection": "column",
        "gap": "{spacing.radio.text-gap}"
      },
      "label": {
        "fontWeight": "{fontWeights.radio.font-weight}",
        "lineHeight": "{lineHeights.radio.line-height}",
        "color": "{colors.radio.label.text.default}",
        "[data-disabled] &": {
          "color": "{colors.radio.label.text.disabled}"
        }
      },
      "itemHelper": {
        "lineHeight": "{lineHeights.radio.line-height}",
        "color": "{colors.radio.helper.text.default}",
        "[data-disabled] &": {
          "color": "{colors.radio.helper.text.disabled}"
        }
      },
      "helper": {
        "marginTop": "{spacing.radio-group.text-gap}",
        "fontSize": "{fontSizes.radio-group.helper-font-size}",
        "fontWeight": "{fontWeights.radio-group.helper-font-weight}",
        "lineHeight": "{lineHeights.radio-group.line-height}",
        "color": "{colors.radio-group.helper.text.default}",
        "[data-disabled] &": {
          "color": "{colors.radio-group.helper.text.disabled}"
        }
      },
      "error": {
        "marginTop": "{spacing.radio-group.text-gap}",
        "fontSize": "{fontSizes.radio-group.helper-font-size}",
        "fontWeight": "{fontWeights.radio-group.helper-font-weight}",
        "lineHeight": "{lineHeights.radio-group.line-height}",
        "color": "{colors.radio-group.error.text.default}"
      }
    },
    "variants": {
      "orientation": {
        "vertical": {
          "options": {
            "flexDirection": "column",
            "gap": "{spacing.radio-group.gap.vertical}"
          }
        },
        "horizontal": {
          "options": {
            "flexDirection": "row",
            "gap": "{spacing.radio-group.gap.horizontal}"
          }
        }
      },
      "size": {
        "sm": {
          "item": {
            "gap": "{spacing.radio.size.sm.gap}"
          },
          "control": {
            "width": "{spacing.radio.size.sm.box}",
            "height": "{spacing.radio.size.sm.box}",
            "&[data-hover]:not([data-disabled])": {
              "boxShadow": "0 0 0 calc(({spacing.radio.size.sm.halo} - {spacing.radio.size.sm.box}) / 2) {colors.radio.halo.bg.hover}"
            },
            "&[data-active]:not([data-disabled])": {
              "boxShadow": "0 0 0 calc(({spacing.radio.size.sm.halo} - {spacing.radio.size.sm.box}) / 2) {colors.radio.halo.bg.active}"
            }
          },
          "dot": {
            "width": "{spacing.radio.size.sm.dot}",
            "height": "{spacing.radio.size.sm.dot}"
          },
          "label": {
            "fontSize": "{fontSizes.radio.size.sm.font-size}"
          },
          "itemHelper": {
            "fontSize": "{fontSizes.radio.helper-font-size}"
          }
        },
        "md": {
          "item": {
            "gap": "{spacing.radio.size.md.gap}"
          },
          "control": {
            "width": "{spacing.radio.size.md.box}",
            "height": "{spacing.radio.size.md.box}",
            "&[data-hover]:not([data-disabled])": {
              "boxShadow": "0 0 0 calc(({spacing.radio.size.md.halo} - {spacing.radio.size.md.box}) / 2) {colors.radio.halo.bg.hover}"
            },
            "&[data-active]:not([data-disabled])": {
              "boxShadow": "0 0 0 calc(({spacing.radio.size.md.halo} - {spacing.radio.size.md.box}) / 2) {colors.radio.halo.bg.active}"
            }
          },
          "dot": {
            "width": "{spacing.radio.size.md.dot}",
            "height": "{spacing.radio.size.md.dot}"
          },
          "label": {
            "fontSize": "{fontSizes.radio.size.md.font-size}"
          },
          "itemHelper": {
            "fontSize": "{fontSizes.radio.helper-font-size}"
          }
        },
        "lg": {
          "item": {
            "gap": "{spacing.radio.size.lg.gap}"
          },
          "control": {
            "width": "{spacing.radio.size.lg.box}",
            "height": "{spacing.radio.size.lg.box}",
            "&[data-hover]:not([data-disabled])": {
              "boxShadow": "0 0 0 calc(({spacing.radio.size.lg.halo} - {spacing.radio.size.lg.box}) / 2) {colors.radio.halo.bg.hover}"
            },
            "&[data-active]:not([data-disabled])": {
              "boxShadow": "0 0 0 calc(({spacing.radio.size.lg.halo} - {spacing.radio.size.lg.box}) / 2) {colors.radio.halo.bg.active}"
            }
          },
          "dot": {
            "width": "{spacing.radio.size.lg.dot}",
            "height": "{spacing.radio.size.lg.dot}"
          },
          "label": {
            "fontSize": "{fontSizes.radio.size.lg.font-size}"
          },
          "itemHelper": {
            "fontSize": "{fontSizes.radio.helper-font-size}"
          }
        }
      }
    },
    "defaultVariants": {
      "orientation": "vertical",
      "size": "md"
    }
  },
  "search-field": {
    "className": "dsdd-search-field",
    "slots": [
      "root",
      "label",
      "box",
      "icono",
      "input",
      "accion",
      "botonBuscar"
    ],
    "base": {
      "root": {
        "display": "flex",
        "flexDirection": "row",
        "alignItems": "center",
        "width": "100%",
        "fontFamily": "{fonts.search-field.font-family}",
        "lineHeight": "{lineHeights.search-field.line-height}",
        "position": "relative"
      },
      "label": {
        "fontSize": "{fontSizes.search-field.label-font-size}",
        "fontWeight": "{fontWeights.search-field.label-font-weight}",
        "color": "{colors.search-field.label.text.default}",
        "marginBottom": "{spacing.search-field.label-gap}",
        "[data-dsdd-busqueda][data-disabled] &": {
          "color": "{colors.search-field.label.text.disabled}"
        },
        "&[data-oculto]": {
          "position": "absolute",
          "clip": "rect(0 0 0 0)",
          "clipPath": "inset(50%)",
          "width": "1px",
          "height": "1px",
          "overflow": "hidden",
          "whiteSpace": "nowrap"
        }
      },
      "box": {
        "display": "flex",
        "alignItems": "center",
        "flex": "1",
        "cursor": "text",
        "borderStyle": "solid",
        "borderRadius": "{radii.search-field.radius}",
        "borderWidth": "{borderWidths.search-field.box.border-width.default}",
        "borderColor": "{colors.search-field.box.border.default}",
        "bg": "{colors.search-field.box.bg.default}",
        "transitionProperty": "background-color, border-color",
        "transitionDuration": "{durations.search-field.transition-duration}",
        "transitionTimingFunction": "{easings.search-field.transition-easing}",
        "&:hover": {
          "borderColor": "{colors.search-field.box.border.hover}",
          "bg": "{colors.search-field.box.bg.hover}"
        },
        "&:focus-within": {
          "borderColor": "{colors.search-field.box.border.focus}",
          "borderWidth": "{borderWidths.search-field.box.border-width.focus}",
          "bg": "{colors.search-field.box.bg.focus}"
        },
        "[data-dsdd-busqueda][data-disabled] &": {
          "borderColor": "{colors.search-field.box.border.disabled}",
          "bg": "{colors.search-field.box.bg.disabled}",
          "cursor": "not-allowed"
        },
        "&[data-con-envio]": {
          "borderTopRightRadius": 0,
          "borderBottomRightRadius": 0
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        }
      },
      "icono": {
        "display": "inline-flex",
        "flexShrink": 0,
        "color": "{colors.search-field.icon.default}",
        "[data-dsdd-busqueda][data-disabled] &": {
          "color": "{colors.search-field.icon.disabled}"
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
        "fontFamily": "{fonts.search-field.font-family}",
        "fontWeight": "{fontWeights.search-field.font-weight}",
        "color": "{colors.search-field.value_.text.default}",
        "&::placeholder": {
          "color": "{colors.search-field.value_.text.placeholder}",
          "opacity": 1
        },
        "_disabled": {
          "color": "{colors.search-field.value_.text.disabled}",
          "cursor": "not-allowed"
        },
        "&::-webkit-search-cancel-button": {
          "display": "none"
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
        "color": "{colors.search-field.action.icon.default}",
        "cursor": "pointer",
        "outline": "none",
        "&:hover": {
          "bg": "{colors.search-field.action.halo.hover}",
          "color": "{colors.search-field.action.icon.hover}"
        },
        "&:active": {
          "bg": "{colors.search-field.action.halo.active}",
          "color": "{colors.search-field.action.icon.active}"
        },
        "_focusVisible": {
          "outlineStyle": "solid",
          "outlineColor": "{colors.search-field.action.focus-ring}",
          "outlineWidth": "{spacing.search-field.focus-ring.width}",
          "outlineOffset": "{spacing.search-field.focus-ring.offset}"
        }
      },
      "botonBuscar": {
        "borderTopLeftRadius": 0,
        "borderBottomLeftRadius": 0,
        "flexShrink": 0
      }
    },
    "variants": {
      "size": {
        "sm": {
          "box": {
            "minHeight": "{spacing.search-field.size.sm.height}",
            "paddingInline": "{spacing.search-field.size.sm.padding-horizontal}",
            "gap": "{spacing.search-field.size.sm.gap}"
          },
          "input": {
            "fontSize": "{fontSizes.search-field.size.sm.font-size}"
          },
          "icono": {
            "& svg": {
              "width": "{spacing.search-field.size.sm.icon}",
              "height": "{spacing.search-field.size.sm.icon}"
            }
          },
          "accion": {
            "width": "{spacing.search-field.size.sm.action}",
            "height": "{spacing.search-field.size.sm.action}",
            "& svg": {
              "width": "{spacing.search-field.size.sm.icon}",
              "height": "{spacing.search-field.size.sm.icon}"
            }
          }
        },
        "md": {
          "box": {
            "minHeight": "{spacing.search-field.size.md.height}",
            "paddingInline": "{spacing.search-field.size.md.padding-horizontal}",
            "gap": "{spacing.search-field.size.md.gap}"
          },
          "input": {
            "fontSize": "{fontSizes.search-field.size.md.font-size}"
          },
          "icono": {
            "& svg": {
              "width": "{spacing.search-field.size.md.icon}",
              "height": "{spacing.search-field.size.md.icon}"
            }
          },
          "accion": {
            "width": "{spacing.search-field.size.md.action}",
            "height": "{spacing.search-field.size.md.action}",
            "& svg": {
              "width": "{spacing.search-field.size.md.icon}",
              "height": "{spacing.search-field.size.md.icon}"
            }
          }
        },
        "lg": {
          "box": {
            "minHeight": "{spacing.search-field.size.lg.height}",
            "paddingInline": "{spacing.search-field.size.lg.padding-horizontal}",
            "gap": "{spacing.search-field.size.lg.gap}"
          },
          "input": {
            "fontSize": "{fontSizes.search-field.size.lg.font-size}"
          },
          "icono": {
            "& svg": {
              "width": "{spacing.search-field.size.lg.icon}",
              "height": "{spacing.search-field.size.lg.icon}"
            }
          },
          "accion": {
            "width": "{spacing.search-field.size.lg.action}",
            "height": "{spacing.search-field.size.lg.action}",
            "& svg": {
              "width": "{spacing.search-field.size.lg.icon}",
              "height": "{spacing.search-field.size.lg.icon}"
            }
          }
        }
      }
    },
    "defaultVariants": {
      "size": "md"
    }
  },
  "segmented-button": {
    "className": "dsdd-segmented-button",
    "slots": [
      "scroller",
      "root",
      "indicator",
      "item",
      "itemText",
      "row",
      "leading",
      "image",
      "detail"
    ],
    "base": {
      "scroller": {
        "display": "inline-block",
        "verticalAlign": "top",
        "maxWidth": "100%",
        "overflowX": "auto",
        "overflowY": "hidden"
      },
      "root": {
        "display": "inline-grid",
        "gridAutoFlow": "column",
        "gridAutoColumns": "minmax(var(--dsdd-sb-col-min, auto), 1fr)",
        "alignItems": "stretch",
        "position": "relative",
        "boxSizing": "border-box",
        "minWidth": "min-content",
        "minHeight": "calc({spacing.segmented-button.height} + 2 * {spacing.segmented-button.padding} + 2 * {borderWidths.segmented-button.border-width})",
        "padding": "{spacing.segmented-button.padding}",
        "paddingInlineStart": "{spacing.segmented-button.padding-horizontal}",
        "paddingInlineEnd": "{spacing.segmented-button.padding-horizontal}",
        "gap": "{spacing.segmented-button.gap}",
        "bg": "{colors.segmented-button.bg}",
        "borderRadius": "{radii.segmented-button.radius}",
        "borderWidth": "{borderWidths.segmented-button.border-width}",
        "borderStyle": "solid",
        "borderColor": "{colors.segmented-button.border}",
        "fontFamily": "{fonts.segmented-button.font-family}",
        "lineHeight": "{lineHeights.segmented-button.line-height}",
        "outline": "none"
      },
      "indicator": {
        "position": "absolute",
        "top": "var(--top)",
        "left": "var(--left)",
        "width": "var(--width)",
        "height": "var(--height)",
        "boxSizing": "border-box",
        "borderRadius": "{radii.segmented-button-item.radius}",
        "bg": "{colors.segmented-button-item.selected.bg.default}",
        "borderWidth": "{borderWidths.segmented-button-item.border-width}",
        "borderStyle": "solid",
        "borderColor": "{colors.segmented-button-item.selected.border.default}",
        "transitionProperty": "background-color, color",
        "transitionDuration": "{durations.segmented-button.transition-duration}",
        "transitionTimingFunction": "{easings.segmented-button.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionDuration": "0ms"
        },
        "zIndex": 0
      },
      "item": {
        "position": "relative",
        "display": "flex",
        "flexDirection": "column",
        "alignItems": "center",
        "justifyContent": "center",
        "paddingInline": "{spacing.segmented-button.padding-horizontal}",
        "paddingBlock": "{spacing.segmented-button.padding-vertical}",
        "cursor": "pointer",
        "userSelect": "none",
        "zIndex": 1,
        "outline": "none",
        "borderRadius": "{radii.segmented-button-item.radius}",
        "color": "{colors.segmented-button-item.unselected.text.default}",
        "fontSize": "{fontSizes.segmented-button.font-size}",
        "fontWeight": "{fontWeights.segmented-button.font-weight}",
        "transitionProperty": "background-color, color",
        "transitionDuration": "{durations.segmented-button.transition-duration}",
        "transitionTimingFunction": "{easings.segmented-button.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionDuration": "0ms"
        },
        "&[data-state=checked]": {
          "color": "{colors.segmented-button-item.selected.text.default}"
        },
        "&:not([data-state=checked]):not([data-disabled]):hover": {
          "bg": "{colors.segmented-button-item.unselected.bg.hover}"
        },
        "&:not([data-state=checked]):not([data-disabled]):active": {
          "bg": "{colors.segmented-button-item.unselected.bg.active}"
        },
        "&[data-focus-visible]": {
          "outlineStyle": "solid",
          "outlineWidth": "{spacing.segmented-button-item.focus-ring.width}",
          "outlineOffset": "{spacing.segmented-button-item.focus-ring.offset}",
          "outlineColor": "{colors.segmented-button-item.unselected.focus-ring}"
        },
        "&[data-disabled]": {
          "cursor": "not-allowed",
          "color": "{colors.segmented-button-item.unselected.text.disabled}",
          "opacity": 1,
          "& [data-dsdd-sb-image]": {
            "opacity": "{opacity.segmented-button-item.image.disabled-opacity}"
          }
        }
      },
      "itemText": {
        "display": "flex",
        "flexDirection": "column",
        "alignItems": "center",
        "pointerEvents": "none",
        "whiteSpace": "normal",
        "textAlign": "center",
        "overflowWrap": "normal",
        "wordBreak": "normal",
        "hyphens": "manual"
      },
      "row": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "gap": "{spacing.segmented-button.leading.gap}",
        "maxWidth": "100%"
      },
      "leading": {
        "display": "inline-flex",
        "flexShrink": 0,
        "fontSize": "{spacing.segmented-button.leading.icon-size}",
        "& svg": {
          "width": "1em",
          "height": "1em"
        }
      },
      "image": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "height": "{spacing.segmented-button.image.height}",
        "maxWidth": "100%",
        "minWidth": 0,
        "& svg, & img": {
          "height": "100%",
          "width": "auto",
          "maxWidth": "100%",
          "objectFit": "contain"
        },
        "&[data-dsdd-sb-image=dark]": {
          "display": "none"
        },
        ".dark &[data-dsdd-sb-image=dark]": {
          "display": "inline-flex"
        },
        ".dark &[data-dsdd-sb-image=light]": {
          "display": "none"
        }
      },
      "detail": {
        "fontSize": "{fontSizes.segmented-button.detail.font-size}",
        "fontWeight": "{fontWeights.segmented-button.detail.font-weight}",
        "paddingTop": "{spacing.segmented-button.detail.padding-vertical}",
        "lineHeight": "{lineHeights.segmented-button.line-height}"
      }
    },
    "variants": {
      "fullWidth": {
        "true": {
          "scroller": {
            "display": "block",
            "width": "100%"
          },
          "root": {
            "display": "grid",
            "width": "100%"
          }
        },
        "false": {}
      },
      "emphasized": {
        "true": {
          "indicator": {
            "bg": "{colors.segmented-button-item.emphasized.bg.default}",
            "borderColor": "{colors.segmented-button-item.emphasized.border.default}"
          },
          "item": {
            "&[data-state=checked]": {
              "color": "{colors.segmented-button-item.emphasized.text.default}"
            }
          }
        },
        "false": {}
      },
      "type": {
        "text": {},
        "detail": {},
        "icon": {
          "item": {
            "fontSize": "{spacing.segmented-button.icon-size}"
          }
        },
        "image": {
          "item": {
            "minWidth": 0
          },
          "itemText": {
            "width": "100%",
            "minWidth": 0
          }
        }
      }
    },
    "defaultVariants": {
      "fullWidth": false,
      "emphasized": false,
      "type": "text"
    }
  },
  "select": {
    "className": "dsdd-select",
    "slots": [
      "root",
      "label",
      "indicador",
      "box",
      "valor",
      "icono",
      "lista",
      "opcion",
      "opcionTexto",
      "opcionCheck",
      "ayuda",
      "error"
    ],
    "base": {
      "root": {
        "display": "flex",
        "flexDirection": "column",
        "alignItems": "stretch",
        "width": "100%",
        "fontFamily": "{fonts.select.font-family}",
        "lineHeight": "{lineHeights.select.line-height}"
      },
      "label": {
        "display": "inline-flex",
        "gap": "0.25em",
        "marginBottom": "{spacing.select.label-gap}",
        "fontSize": "{fontSizes.select.label-font-size}",
        "fontWeight": "{fontWeights.select.label-font-weight}",
        "color": "{colors.select.label.text.default}",
        "[data-dsdd-select][data-disabled] &": {
          "color": "{colors.select.label.text.disabled}"
        }
      },
      "indicador": {
        "color": "inherit"
      },
      "box": {
        "display": "flex",
        "alignItems": "center",
        "cursor": "pointer",
        "borderStyle": "solid",
        "borderRadius": "{radii.select.radius}",
        "borderWidth": "{borderWidths.select.box.border-width.default}",
        "borderColor": "{colors.select.box.border.default}",
        "bg": "{colors.select.box.bg.default}",
        "transitionProperty": "background-color, border-color",
        "transitionDuration": "{durations.select.transition-duration}",
        "transitionTimingFunction": "{easings.select.transition-easing}",
        "&:hover": {
          "borderColor": "{colors.select.box.border.hover}",
          "bg": "{colors.select.box.bg.hover}"
        },
        "&:focus-within": {
          "borderColor": "{colors.select.box.border.focus}",
          "borderWidth": "{borderWidths.select.box.border-width.focus}",
          "bg": "{colors.select.box.bg.focus}"
        },
        "[data-dsdd-select][data-invalid] &": {
          "borderColor": "{colors.select.box.border.invalid}"
        },
        "[data-dsdd-select][data-invalid] &:focus-within": {
          "borderWidth": "{borderWidths.select.box.border-width.focus}"
        },
        "[data-dsdd-select][data-readonly] &": {
          "borderColor": "{colors.select.box.border.read-only}",
          "bg": "{colors.select.box.bg.read-only}",
          "cursor": "default",
          "pointerEvents": "none"
        },
        "[data-dsdd-select][data-disabled] &": {
          "borderColor": "{colors.select.box.border.disabled}",
          "bg": "{colors.select.box.bg.disabled}",
          "cursor": "not-allowed"
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionDuration": "0ms"
        }
      },
      "valor": {
        "flex": "1",
        "minWidth": 0,
        "fontFamily": "{fonts.select.font-family}",
        "fontWeight": "{fontWeights.select.font-weight}",
        "color": "{colors.select.value_.text.default}",
        "&[data-placeholder]": {
          "color": "{colors.select.value_.text.placeholder}"
        },
        "[data-dsdd-select][data-disabled] &": {
          "color": "{colors.select.value_.text.disabled}"
        },
        "whiteSpace": "nowrap",
        "overflow": "hidden",
        "textOverflow": "ellipsis"
      },
      "icono": {
        "display": "inline-flex",
        "flexShrink": 0,
        "color": "{colors.select.icon.default}",
        "transitionProperty": "transform",
        "transitionDuration": "{durations.select.transition-duration}",
        "transitionTimingFunction": "{easings.select.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionDuration": "0ms"
        },
        "[data-state=open] &": {
          "transform": "rotate(180deg)"
        },
        "[data-dsdd-select][data-disabled] &": {
          "color": "{colors.select.icon.disabled}"
        }
      },
      "lista": {
        "bg": "{colors.select.list.bg}",
        "borderStyle": "solid",
        "borderWidth": "{borderWidths.select.list.border-width}",
        "borderColor": "{colors.select.list.border}",
        "borderRadius": "{radii.select.list.radius}",
        "boxShadow": "{shadows.select.list.shadow}",
        "paddingBlock": "{spacing.select.list.padding-vertical}",
        "overflowY": "auto",
        "zIndex": "{zIndex.select.list.layer}",
        "display": "flex",
        "flexDirection": "column",
        "gap": "{spacing.select.list.gap}"
      },
      "opcion": {
        "display": "flex",
        "alignItems": "center",
        "cursor": "pointer",
        "userSelect": "none",
        "fontFamily": "{fonts.select-option.font-family}",
        "fontWeight": "{fontWeights.select-option.font-weight}",
        "lineHeight": "{lineHeights.select-option.line-height}",
        "color": "{colors.select-option.text.default}",
        "bg": "{colors.select-option.bg.default}",
        "borderRadius": "{radii.select-option.radius}",
        "transitionProperty": "background-color, color",
        "transitionDuration": "{durations.select-option.transition-duration}",
        "transitionTimingFunction": "{easings.select-option.transition-easing}",
        "&[data-highlighted], &:hover": {
          "bg": "{colors.select-option.bg.hover}",
          "color": "{colors.select-option.text.hover}",
          "&[data-highlighted]": {
            "boxShadow": "inset 0 0 0 2px {colors.select-option.focus-ring.color}"
          }
        },
        "&[data-state=checked]": {
          "fontWeight": "{fontWeights.select-option.selected-font-weight}"
        },
        "&[data-active], &:active": {
          "bg": "{colors.select-option.bg.active}",
          "color": "{colors.select-option.text.active}"
        },
        "&[data-disabled]": {
          "color": "{colors.select-option.text.disabled}",
          "bg": "{colors.select-option.bg.disabled}",
          "cursor": "not-allowed",
          "pointerEvents": "none"
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionDuration": "0ms"
        }
      },
      "opcionTexto": {
        "flex": "1",
        "minWidth": 0,
        "whiteSpace": "nowrap",
        "overflow": "hidden",
        "textOverflow": "ellipsis"
      },
      "opcionCheck": {
        "display": "inline-flex",
        "flexShrink": 0,
        "color": "{colors.select-option.check.icon}",
        "[data-state!=checked] &": {
          "visibility": "hidden"
        }
      },
      "ayuda": {
        "display": "flex",
        "alignItems": "flex-start",
        "gap": "0.25em",
        "marginTop": "{spacing.select.helper-gap}",
        "fontSize": "{fontSizes.select.helper-font-size}",
        "color": "{colors.select.helper.text.default}",
        "[data-dsdd-select][data-disabled] &": {
          "color": "{colors.select.helper.text.disabled}"
        }
      },
      "error": {
        "display": "flex",
        "alignItems": "flex-start",
        "gap": "0.25em",
        "marginTop": "{spacing.select.helper-gap}",
        "fontSize": "{fontSizes.select.helper-font-size}",
        "color": "{colors.select.error.text}",
        "& svg": {
          "color": "{colors.select.error.icon}",
          "flexShrink": 0,
          "width": "{spacing.select.helper-icon}",
          "height": "{spacing.select.helper-icon}"
        }
      }
    },
    "variants": {
      "size": {
        "sm": {
          "box": {
            "minHeight": "{spacing.select.size.sm.height}",
            "paddingInline": "{spacing.select.size.sm.padding-horizontal}",
            "gap": "{spacing.select.size.sm.gap}"
          },
          "valor": {
            "fontSize": "{fontSizes.select.size.sm.font-size}"
          },
          "icono": {
            "& svg": {
              "width": "{spacing.select.size.sm.icon}",
              "height": "{spacing.select.size.sm.icon}"
            }
          },
          "opcion": {
            "minHeight": "{spacing.select-option.size.sm.height}",
            "paddingInline": "{spacing.select-option.size.sm.padding-horizontal}",
            "gap": "{spacing.select-option.size.sm.gap}"
          },
          "opcionTexto": {
            "fontSize": "{fontSizes.select-option.size.sm.font-size}"
          },
          "opcionCheck": {
            "& svg": {
              "width": "{spacing.select-option.size.sm.icon}",
              "height": "{spacing.select-option.size.sm.icon}"
            }
          }
        },
        "md": {
          "box": {
            "minHeight": "{spacing.select.size.md.height}",
            "paddingInline": "{spacing.select.size.md.padding-horizontal}",
            "gap": "{spacing.select.size.md.gap}"
          },
          "valor": {
            "fontSize": "{fontSizes.select.size.md.font-size}"
          },
          "icono": {
            "& svg": {
              "width": "{spacing.select.size.md.icon}",
              "height": "{spacing.select.size.md.icon}"
            }
          },
          "opcion": {
            "minHeight": "{spacing.select-option.size.md.height}",
            "paddingInline": "{spacing.select-option.size.md.padding-horizontal}",
            "gap": "{spacing.select-option.size.md.gap}"
          },
          "opcionTexto": {
            "fontSize": "{fontSizes.select-option.size.md.font-size}"
          },
          "opcionCheck": {
            "& svg": {
              "width": "{spacing.select-option.size.md.icon}",
              "height": "{spacing.select-option.size.md.icon}"
            }
          }
        },
        "lg": {
          "box": {
            "minHeight": "{spacing.select.size.lg.height}",
            "paddingInline": "{spacing.select.size.lg.padding-horizontal}",
            "gap": "{spacing.select.size.lg.gap}"
          },
          "valor": {
            "fontSize": "{fontSizes.select.size.lg.font-size}"
          },
          "icono": {
            "& svg": {
              "width": "{spacing.select.size.lg.icon}",
              "height": "{spacing.select.size.lg.icon}"
            }
          },
          "opcion": {
            "minHeight": "{spacing.select-option.size.lg.height}",
            "paddingInline": "{spacing.select-option.size.lg.padding-horizontal}",
            "gap": "{spacing.select-option.size.lg.gap}"
          },
          "opcionTexto": {
            "fontSize": "{fontSizes.select-option.size.lg.font-size}"
          },
          "opcionCheck": {
            "& svg": {
              "width": "{spacing.select-option.size.lg.icon}",
              "height": "{spacing.select-option.size.lg.icon}"
            }
          }
        }
      }
    },
    "defaultVariants": {
      "size": "md"
    }
  },
  "selection-card": {
    "className": "dsdd-selection-card",
    "slots": [
      "root",
      "legend",
      "options",
      "item",
      "content",
      "icon",
      "texts",
      "title",
      "description",
      "indicator",
      "dot",
      "helper",
      "error"
    ],
    "base": {
      "root": {
        "display": "flex",
        "flexDirection": "column",
        "fontFamily": "{fonts.selection-card.font-family}",
        "lineHeight": "{lineHeights.selection-card.line-height}"
      },
      "legend": {
        "display": "block",
        "fontSize": "{fontSizes.selection-card.legend-font-size}",
        "fontWeight": "{fontWeights.selection-card.legend-font-weight}",
        "color": "{colors.selection-card.legend.text.default}",
        "marginBottom": "{spacing.selection-card.legend-gap}",
        "[data-disabled] &": {
          "color": "{colors.selection-card.legend.text.disabled}"
        }
      },
      "options": {
        "display": "flex",
        "flexWrap": "wrap"
      },
      "item": {
        "position": "relative",
        "display": "flex",
        "cursor": "pointer",
        "userSelect": "none",
        "borderRadius": "{radii.selection-card-option.radius}",
        "borderStyle": "solid",
        "borderWidth": "{borderWidths.selection-card-option.border-width}",
        "backgroundColor": "{colors.selection-card-option.unselected.bg.default}",
        "borderColor": "{colors.selection-card-option.unselected.border.default}",
        "color": "{colors.selection-card-option.unselected.text.default}",
        "transitionProperty": "background-color, border-color, box-shadow",
        "transitionDuration": "{durations.selection-card-option.transition-duration}",
        "transitionTimingFunction": "{easings.selection-card-option.transition-easing}",
        "&[data-hover]:not([data-disabled]):not([data-state=checked])": {
          "backgroundColor": "{colors.selection-card-option.unselected.bg.hover}",
          "borderColor": "{colors.selection-card-option.unselected.border.hover}",
          "color": "{colors.selection-card-option.unselected.text.hover}"
        },
        "&[data-active]:not([data-disabled]):not([data-state=checked])": {
          "backgroundColor": "{colors.selection-card-option.unselected.bg.active}",
          "borderColor": "{colors.selection-card-option.unselected.border.active}",
          "color": "{colors.selection-card-option.unselected.text.active}"
        },
        "&[data-state=checked]": {
          "backgroundColor": "{colors.selection-card-option.selected.bg.default}",
          "borderColor": "{colors.selection-card-option.selected.border.default}",
          "boxShadow": "inset 0 0 0 calc({borderWidths.selection-card-option.border-width-selected} - {borderWidths.selection-card-option.border-width}) {colors.selection-card-option.selected.border.default}",
          "color": "{colors.selection-card-option.selected.text.default}"
        },
        "&[data-state=checked][data-hover]:not([data-disabled])": {
          "backgroundColor": "{colors.selection-card-option.selected.bg.hover}",
          "borderColor": "{colors.selection-card-option.selected.border.hover}",
          "boxShadow": "inset 0 0 0 calc({borderWidths.selection-card-option.border-width-selected} - {borderWidths.selection-card-option.border-width}) {colors.selection-card-option.selected.border.hover}",
          "color": "{colors.selection-card-option.selected.text.hover}"
        },
        "&[data-state=checked][data-active]:not([data-disabled])": {
          "backgroundColor": "{colors.selection-card-option.selected.bg.active}",
          "borderColor": "{colors.selection-card-option.selected.border.active}",
          "boxShadow": "inset 0 0 0 calc({borderWidths.selection-card-option.border-width-selected} - {borderWidths.selection-card-option.border-width}) {colors.selection-card-option.selected.border.active}",
          "color": "{colors.selection-card-option.selected.text.active}"
        },
        "&[data-invalid]:not([data-disabled]):not([data-state=checked])": {
          "backgroundColor": "{colors.selection-card-option.unselected-invalid.bg.default}",
          "borderColor": "{colors.selection-card-option.unselected-invalid.border.default}",
          "color": "{colors.selection-card-option.unselected-invalid.text.default}"
        },
        "&[data-invalid][data-hover]:not([data-disabled]):not([data-state=checked])": {
          "backgroundColor": "{colors.selection-card-option.unselected-invalid.bg.hover}",
          "borderColor": "{colors.selection-card-option.unselected-invalid.border.hover}",
          "color": "{colors.selection-card-option.unselected-invalid.text.hover}"
        },
        "&[data-invalid][data-active]:not([data-disabled]):not([data-state=checked])": {
          "backgroundColor": "{colors.selection-card-option.unselected-invalid.bg.active}",
          "borderColor": "{colors.selection-card-option.unselected-invalid.border.active}",
          "color": "{colors.selection-card-option.unselected-invalid.text.active}"
        },
        "&[data-state=checked][data-invalid]:not([data-disabled])": {
          "backgroundColor": "{colors.selection-card-option.selected-invalid.bg.default}",
          "borderColor": "{colors.selection-card-option.selected-invalid.border.default}",
          "boxShadow": "inset 0 0 0 calc({borderWidths.selection-card-option.border-width-selected} - {borderWidths.selection-card-option.border-width}) {colors.selection-card-option.selected-invalid.border.default}",
          "color": "{colors.selection-card-option.selected-invalid.text.default}"
        },
        "&[data-state=checked][data-invalid][data-hover]:not([data-disabled])": {
          "backgroundColor": "{colors.selection-card-option.selected-invalid.bg.hover}",
          "borderColor": "{colors.selection-card-option.selected-invalid.border.hover}",
          "boxShadow": "inset 0 0 0 calc({borderWidths.selection-card-option.border-width-selected} - {borderWidths.selection-card-option.border-width}) {colors.selection-card-option.selected-invalid.border.hover}",
          "color": "{colors.selection-card-option.selected-invalid.text.hover}"
        },
        "&[data-state=checked][data-invalid][data-active]:not([data-disabled])": {
          "backgroundColor": "{colors.selection-card-option.selected-invalid.bg.active}",
          "borderColor": "{colors.selection-card-option.selected-invalid.border.active}",
          "boxShadow": "inset 0 0 0 calc({borderWidths.selection-card-option.border-width-selected} - {borderWidths.selection-card-option.border-width}) {colors.selection-card-option.selected-invalid.border.active}",
          "color": "{colors.selection-card-option.selected-invalid.text.active}"
        },
        "&[data-disabled]:not([data-state=checked])": {
          "backgroundColor": "{colors.selection-card-option.unselected.bg.disabled}",
          "borderColor": "{colors.selection-card-option.unselected.border.disabled}",
          "color": "{colors.selection-card-option.unselected.text.disabled}",
          "cursor": "not-allowed"
        },
        "&[data-state=checked][data-disabled]": {
          "backgroundColor": "{colors.selection-card-option.selected.bg.disabled}",
          "borderColor": "{colors.selection-card-option.selected.border.disabled}",
          "boxShadow": "inset 0 0 0 calc({borderWidths.selection-card-option.border-width-selected} - {borderWidths.selection-card-option.border-width}) {colors.selection-card-option.selected.border.disabled}",
          "color": "{colors.selection-card-option.selected.text.disabled}",
          "cursor": "not-allowed"
        },
        "&:has(input:focus-visible):not([data-disabled]):not([data-state=checked])": {
          "outlineStyle": "solid",
          "outlineWidth": "{borderWidths.selection-card-option.focus-ring-width}",
          "outlineOffset": "{spacing.selection-card-option.focus-ring-offset}",
          "outlineColor": "{colors.selection-card-option.unselected.focus-ring}"
        },
        "&[data-state=checked]:has(input:focus-visible):not([data-disabled])": {
          "outlineStyle": "solid",
          "outlineWidth": "{borderWidths.selection-card-option.focus-ring-width}",
          "outlineOffset": "{spacing.selection-card-option.focus-ring-offset}",
          "outlineColor": "{colors.selection-card-option.selected.focus-ring}"
        }
      },
      "content": {
        "display": "flex",
        "flex": 1
      },
      "icon": {
        "flexShrink": 0,
        "display": "flex",
        "alignItems": "center",
        "color": "currentColor"
      },
      "texts": {
        "display": "flex",
        "flexDirection": "column",
        "flex": 1,
        "gap": "{spacing.selection-card-option.text-gap}"
      },
      "title": {
        "fontFamily": "{fonts.selection-card-option.font-family}",
        "fontWeight": "{fontWeights.selection-card-option.font-weight}",
        "lineHeight": "{lineHeights.selection-card-option.line-height}"
      },
      "description": {
        "fontWeight": "{fontWeights.selection-card-option.description-font-weight}",
        "lineHeight": "{lineHeights.selection-card-option.line-height}",
        "color": "{colors.selection-card-option.description.text.default}",
        "[data-disabled] &": {
          "color": "{colors.selection-card-option.description.text.disabled}"
        }
      },
      "indicator": {
        "position": "absolute",
        "flexShrink": 0,
        "borderRadius": "50%",
        "borderStyle": "solid",
        "borderWidth": "{borderWidths.selection-card-option.indicator-border-width}",
        "borderColor": "{colors.selection-card-option.unselected.indicator.default}",
        "backgroundColor": "{colors.selection-card-option.indicator-bg.default}",
        "display": "flex",
        "alignItems": "center",
        "justifyContent": "center",
        "[data-hover]:not([data-disabled]):not([data-state=checked]) &": {
          "borderColor": "{colors.selection-card-option.unselected.indicator.hover}"
        },
        "[data-active]:not([data-disabled]):not([data-state=checked]) &": {
          "borderColor": "{colors.selection-card-option.unselected.indicator.active}"
        },
        "[data-state=checked] &": {
          "borderColor": "{colors.selection-card-option.selected.indicator.default}"
        },
        "[data-state=checked][data-hover]:not([data-disabled]) &": {
          "borderColor": "{colors.selection-card-option.selected.indicator.hover}"
        },
        "[data-state=checked][data-active]:not([data-disabled]) &": {
          "borderColor": "{colors.selection-card-option.selected.indicator.active}"
        },
        "[data-invalid]:not([data-disabled]):not([data-state=checked]) &": {
          "borderColor": "{colors.selection-card-option.unselected-invalid.indicator.default}"
        },
        "[data-invalid][data-hover]:not([data-disabled]):not([data-state=checked]) &": {
          "borderColor": "{colors.selection-card-option.unselected-invalid.indicator.hover}"
        },
        "[data-state=checked][data-invalid]:not([data-disabled]) &": {
          "borderColor": "{colors.selection-card-option.selected-invalid.indicator.default}"
        },
        "[data-state=checked][data-invalid][data-hover]:not([data-disabled]) &": {
          "borderColor": "{colors.selection-card-option.selected-invalid.indicator.hover}"
        },
        "[data-disabled]:not([data-state=checked]) &": {
          "borderColor": "{colors.selection-card-option.unselected.indicator.disabled}",
          "backgroundColor": "{colors.selection-card-option.indicator-bg.disabled}"
        },
        "[data-state=checked][data-disabled] &": {
          "borderColor": "{colors.selection-card-option.selected.indicator.disabled}"
        }
      },
      "dot": {
        "borderRadius": "50%",
        "flexShrink": 0,
        "transitionProperty": "transform",
        "transitionDuration": "{durations.selection-card-option.transition-duration}",
        "transitionTimingFunction": "{easings.selection-card-option.transition-easing}",
        "transform": "scale(0)",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionDuration": "0ms"
        },
        "[data-state=checked] &": {
          "transform": "scale(1)",
          "backgroundColor": "{colors.selection-card-option.selected.dot.default}"
        },
        "[data-state=checked][data-hover]:not([data-disabled]) &": {
          "backgroundColor": "{colors.selection-card-option.selected.dot.hover}"
        },
        "[data-state=checked][data-active]:not([data-disabled]) &": {
          "backgroundColor": "{colors.selection-card-option.selected.dot.active}"
        },
        "[data-state=checked][data-invalid]:not([data-disabled]) &": {
          "backgroundColor": "{colors.selection-card-option.selected-invalid.dot.default}"
        },
        "[data-state=checked][data-invalid][data-hover]:not([data-disabled]) &": {
          "backgroundColor": "{colors.selection-card-option.selected-invalid.dot.hover}"
        },
        "[data-state=checked][data-disabled] &": {
          "backgroundColor": "{colors.selection-card-option.selected.dot.disabled}"
        }
      },
      "helper": {
        "marginTop": "{spacing.selection-card.text-gap}",
        "fontSize": "{fontSizes.selection-card.helper-font-size}",
        "fontWeight": "{fontWeights.selection-card.helper-font-weight}",
        "lineHeight": "{lineHeights.selection-card.line-height}",
        "color": "{colors.selection-card.helper.text.default}",
        "[data-disabled] &": {
          "color": "{colors.selection-card.helper.text.disabled}"
        }
      },
      "error": {
        "marginTop": "{spacing.selection-card.text-gap}",
        "fontSize": "{fontSizes.selection-card.helper-font-size}",
        "fontWeight": "{fontWeights.selection-card.helper-font-weight}",
        "lineHeight": "{lineHeights.selection-card.line-height}",
        "color": "{colors.selection-card.error.text.default}"
      }
    },
    "variants": {
      "orientation": {
        "vertical": {
          "options": {
            "flexDirection": "column",
            "gap": "{spacing.selection-card.gap.vertical}"
          },
          "item": {
            "width": "100%"
          }
        },
        "horizontal": {
          "options": {
            "flexDirection": "row",
            "gap": "{spacing.selection-card.gap.horizontal}"
          },
          "item": {
            "flex": "1 1 0",
            "minWidth": 0
          }
        }
      },
      "layout": {
        "inline": {
          "content": {
            "flexDirection": "row",
            "alignItems": "flex-start",
            "textAlign": "left"
          }
        },
        "stacked": {
          "content": {
            "flexDirection": "column",
            "alignItems": "center",
            "textAlign": "center"
          }
        }
      },
      "size": {
        "sm": {
          "item": {
            "padding": "{spacing.selection-card-option.size.sm.padding-vertical} {spacing.selection-card-option.size.sm.padding-horizontal}",
            "gap": "{spacing.selection-card-option.size.sm.gap}"
          },
          "icon": {
            "width": "{spacing.selection-card-option.size.sm.icon-size}",
            "height": "{spacing.selection-card-option.size.sm.icon-size}",
            "& svg": {
              "width": "100%",
              "height": "100%"
            }
          },
          "title": {
            "fontSize": "{fontSizes.selection-card-option.size.sm.font-size}"
          },
          "description": {
            "fontSize": "{fontSizes.selection-card-option.size.sm.description-font-size}"
          },
          "indicator": {
            "width": "{spacing.selection-card-option.size.sm.indicator}",
            "height": "{spacing.selection-card-option.size.sm.indicator}",
            "top": "{spacing.selection-card-option.size.sm.padding-vertical}",
            "right": "{spacing.selection-card-option.size.sm.padding-horizontal}"
          },
          "dot": {
            "width": "{spacing.selection-card-option.size.sm.dot}",
            "height": "{spacing.selection-card-option.size.sm.dot}"
          }
        },
        "md": {
          "item": {
            "padding": "{spacing.selection-card-option.size.md.padding-vertical} {spacing.selection-card-option.size.md.padding-horizontal}",
            "gap": "{spacing.selection-card-option.size.md.gap}"
          },
          "icon": {
            "width": "{spacing.selection-card-option.size.md.icon-size}",
            "height": "{spacing.selection-card-option.size.md.icon-size}",
            "& svg": {
              "width": "100%",
              "height": "100%"
            }
          },
          "title": {
            "fontSize": "{fontSizes.selection-card-option.size.md.font-size}"
          },
          "description": {
            "fontSize": "{fontSizes.selection-card-option.size.md.description-font-size}"
          },
          "indicator": {
            "width": "{spacing.selection-card-option.size.md.indicator}",
            "height": "{spacing.selection-card-option.size.md.indicator}",
            "top": "{spacing.selection-card-option.size.md.padding-vertical}",
            "right": "{spacing.selection-card-option.size.md.padding-horizontal}"
          },
          "dot": {
            "width": "{spacing.selection-card-option.size.md.dot}",
            "height": "{spacing.selection-card-option.size.md.dot}"
          }
        }
      }
    },
    "defaultVariants": {
      "orientation": "vertical",
      "layout": "inline",
      "size": "md"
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
  "slider": {
    "className": "dsdd-slider",
    "slots": [
      "root",
      "header",
      "label",
      "valueText",
      "control",
      "track",
      "range",
      "thumb",
      "stopStart",
      "stopEnd",
      "markerGroup",
      "marker",
      "limits"
    ],
    "base": {
      "root": {
        "display": "flex",
        "flexDirection": "column",
        "width": "100%",
        "fontFamily": "{fonts.slider.font-family}",
        "lineHeight": "{lineHeights.slider.line-height}"
      },
      "header": {
        "display": "flex",
        "justifyContent": "space-between",
        "alignItems": "baseline",
        "gap": "{spacing.slider.value-gap}",
        "marginBottom": "{spacing.slider.label-gap}"
      },
      "label": {
        "fontWeight": "{fontWeights.slider.font-weight}",
        "color": "{colors.slider.label.text.default}",
        "[data-disabled] &": {
          "color": "{colors.slider.label.text.disabled}"
        }
      },
      "valueText": {
        "fontWeight": "{fontWeights.slider.font-weight}",
        "color": "{colors.slider.value_.text.default}",
        "marginLeft": "auto",
        "[data-disabled] &": {
          "color": "{colors.slider.value_.text.disabled}"
        }
      },
      "control": {
        "display": "flex",
        "alignItems": "center",
        "position": "relative",
        "cursor": "pointer",
        "[data-disabled] &": {
          "cursor": "not-allowed"
        }
      },
      "track": {
        "flex": 1,
        "position": "relative",
        "borderRadius": "{radii.slider.radius}",
        "bg": "{colors.slider.track.bg.default}",
        "[data-disabled] &": {
          "bg": "{colors.slider.track.bg.disabled}"
        }
      },
      "range": {
        "position": "absolute",
        "top": 0,
        "bottom": 0,
        "borderRadius": "{radii.slider.radius}",
        "bg": "{colors.slider.fill.bg.default}",
        "[data-disabled] &": {
          "bg": "{colors.slider.fill.bg.disabled}"
        }
      },
      "thumb": {
        "display": "flex",
        "alignItems": "center",
        "justifyContent": "center",
        "position": "absolute",
        "top": "50%",
        "translate": "0 -50%",
        "borderRadius": "50%",
        "bg": "{colors.slider.thumb.bg.default}",
        "outline": "none",
        "cursor": "grab",
        "flexShrink": 0,
        "transitionProperty": "background-color",
        "transitionDuration": "{durations.slider.transition-duration}",
        "transitionTimingFunction": "{easings.slider.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionDuration": "0ms"
        },
        "&[data-hover]:not([data-disabled])": {
          "bg": "{colors.slider.thumb.bg.hover}"
        },
        "&[data-active]:not([data-disabled])": {
          "bg": "{colors.slider.thumb.bg.active}",
          "cursor": "grabbing"
        },
        "&[data-disabled]": {
          "bg": "{colors.slider.thumb.bg.disabled}",
          "cursor": "not-allowed"
        },
        "&[data-focus-visible]:not([data-disabled])": {
          "outlineStyle": "solid",
          "outlineWidth": "{spacing.slider.focus-ring.width}",
          "outlineOffset": "{spacing.slider.focus-ring.offset}",
          "outlineColor": "{colors.slider.thumb.focus-ring}"
        }
      },
      "stopStart": {
        "position": "absolute",
        "left": 0,
        "top": "50%",
        "transform": "translate(-50%, -50%)",
        "borderRadius": "50%",
        "bg": "{colors.slider.stop.bg.default}",
        "[data-disabled] &": {
          "bg": "{colors.slider.stop.bg.disabled}"
        }
      },
      "stopEnd": {
        "position": "absolute",
        "right": 0,
        "top": "50%",
        "transform": "translate(50%, -50%)",
        "borderRadius": "50%",
        "bg": "{colors.slider.stop.bg.default}",
        "[data-disabled] &": {
          "bg": "{colors.slider.stop.bg.disabled}"
        }
      },
      "markerGroup": {
        "position": "relative"
      },
      "marker": {
        "position": "absolute",
        "top": "50%",
        "transform": "translate(-50%, -50%)",
        "borderRadius": "50%",
        "pointerEvents": "none",
        "bg": "{colors.slider.mark.track.default}",
        "[data-disabled] &": {
          "bg": "{colors.slider.mark.track.disabled}"
        },
        "&[data-in-range]": {
          "bg": "{colors.slider.mark.fill.default}"
        },
        "&[data-disabled][data-in-range]": {
          "bg": "{colors.slider.mark.fill.disabled}"
        }
      },
      "limits": {
        "display": "flex",
        "justifyContent": "space-between",
        "marginTop": "{spacing.slider.limit-gap}",
        "fontSize": "{fontSizes.slider.limit-font-size}",
        "fontWeight": "{fontWeights.slider.limit-font-weight}",
        "color": "{colors.slider.limit.text.default}",
        "[data-disabled] &": {
          "color": "{colors.slider.limit.text.disabled}"
        }
      }
    },
    "variants": {
      "size": {
        "md": {
          "label": {
            "fontSize": "{fontSizes.slider.size.md.font-size}"
          },
          "valueText": {
            "fontSize": "{fontSizes.slider.size.md.font-size}"
          },
          "track": {
            "height": "{spacing.slider.size.md.height}",
            "marginTop": "calc({spacing.slider.size.md.thumb} / 2 - {spacing.slider.size.md.height} / 2)",
            "marginBottom": "calc({spacing.slider.size.md.thumb} / 2 - {spacing.slider.size.md.height} / 2)"
          },
          "thumb": {
            "width": "{spacing.slider.size.md.thumb}",
            "height": "{spacing.slider.size.md.thumb}",
            "marginLeft": "calc(-{spacing.slider.size.md.thumb} / 2)"
          },
          "stopStart": {
            "width": "{spacing.slider.size.md.height}",
            "height": "{spacing.slider.size.md.height}"
          },
          "stopEnd": {
            "width": "{spacing.slider.size.md.height}",
            "height": "{spacing.slider.size.md.height}"
          },
          "marker": {
            "width": "{spacing.slider.mark-size}",
            "height": "{spacing.slider.mark-size}"
          }
        },
        "lg": {
          "label": {
            "fontSize": "{fontSizes.slider.size.lg.font-size}"
          },
          "valueText": {
            "fontSize": "{fontSizes.slider.size.lg.font-size}"
          },
          "track": {
            "height": "{spacing.slider.size.lg.height}",
            "marginTop": "calc({spacing.slider.size.lg.thumb} / 2 - {spacing.slider.size.lg.height} / 2)",
            "marginBottom": "calc({spacing.slider.size.lg.thumb} / 2 - {spacing.slider.size.lg.height} / 2)"
          },
          "thumb": {
            "width": "{spacing.slider.size.lg.thumb}",
            "height": "{spacing.slider.size.lg.thumb}",
            "marginLeft": "calc(-{spacing.slider.size.lg.thumb} / 2)"
          },
          "stopStart": {
            "width": "{spacing.slider.size.lg.height}",
            "height": "{spacing.slider.size.lg.height}"
          },
          "stopEnd": {
            "width": "{spacing.slider.size.lg.height}",
            "height": "{spacing.slider.size.lg.height}"
          },
          "marker": {
            "width": "{spacing.slider.mark-size}",
            "height": "{spacing.slider.mark-size}"
          }
        }
      }
    },
    "defaultVariants": {
      "size": "md"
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
  "switch": {
    "className": "dsdd-switch",
    "slots": [
      "root",
      "textos",
      "label",
      "helper",
      "carril",
      "pulgar"
    ],
    "base": {
      "root": {
        "display": "inline-flex",
        "alignItems": "flex-start",
        "cursor": "pointer",
        "boxSizing": "border-box",
        "[data-dsdd-switch][data-disabled] &": {
          "cursor": "not-allowed"
        }
      },
      "textos": {
        "display": "flex",
        "flexDirection": "column",
        "gap": "{spacing.switch.text-gap}"
      },
      "label": {
        "fontWeight": "{fontWeights.switch.font-weight}",
        "lineHeight": "{lineHeights.switch.line-height}",
        "color": "{colors.switch.label.text.default}",
        "[data-dsdd-switch][data-disabled] &": {
          "color": "{colors.switch.label.text.disabled}"
        }
      },
      "helper": {
        "lineHeight": "{lineHeights.switch.line-height}",
        "fontSize": "{fontSizes.switch.helper-font-size}",
        "fontWeight": "{fontWeights.switch.helper-font-weight}",
        "color": "{colors.switch.helper.text.default}",
        "[data-dsdd-switch][data-disabled] &": {
          "color": "{colors.switch.helper.text.disabled}"
        }
      },
      "carril": {
        "position": "relative",
        "flexShrink": 0,
        "overflow": "hidden",
        "borderStyle": "solid",
        "borderWidth": "{borderWidths.switch.border-width}",
        "borderRadius": "{radii.switch.radius}",
        "boxSizing": "border-box",
        "transitionProperty": "background-color, border-color",
        "transitionDuration": "{durations.switch.transition-duration}",
        "transitionTimingFunction": "{easings.switch.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionDuration": "0ms"
        },
        "bg": "{colors.switch.unchecked.bg.default}",
        "borderColor": "{colors.switch.unchecked.border.default}",
        "[data-dsdd-switch]:not([data-disabled])[data-hover] &": {
          "bg": "{colors.switch.unchecked.bg.hover}",
          "borderColor": "{colors.switch.unchecked.border.hover}"
        },
        "[data-dsdd-switch]:not([data-disabled]):active &": {
          "bg": "{colors.switch.unchecked.bg.active}",
          "borderColor": "{colors.switch.unchecked.border.active}"
        },
        "[data-dsdd-switch][data-state=checked] &": {
          "bg": "{colors.switch.checked.bg.default}",
          "borderColor": "{colors.switch.checked.border.default}"
        },
        "[data-dsdd-switch][data-state=checked]:not([data-disabled])[data-hover] &": {
          "bg": "{colors.switch.checked.bg.hover}",
          "borderColor": "{colors.switch.checked.border.hover}"
        },
        "[data-dsdd-switch][data-state=checked]:not([data-disabled]):active &": {
          "bg": "{colors.switch.checked.bg.active}",
          "borderColor": "{colors.switch.checked.border.active}"
        },
        "[data-dsdd-switch][data-disabled] &": {
          "bg": "{colors.switch.unchecked.bg.disabled}",
          "borderColor": "{colors.switch.unchecked.border.disabled}"
        },
        "[data-dsdd-switch][data-state=checked][data-disabled] &": {
          "bg": "{colors.switch.checked.bg.disabled}",
          "borderColor": "{colors.switch.checked.border.disabled}"
        },
        "[data-dsdd-switch][data-focus-visible] &": {
          "outlineStyle": "solid",
          "outlineWidth": "{spacing.switch.focus-ring.width}",
          "outlineOffset": "{spacing.switch.focus-ring.offset}",
          "outlineColor": "{colors.switch.unchecked.focus-ring}"
        },
        "[data-dsdd-switch][data-state=checked][data-focus-visible] &": {
          "outlineColor": "{colors.switch.checked.focus-ring}"
        }
      },
      "pulgar": {
        "position": "absolute",
        "top": "50%",
        "left": "calc({spacing.switch.thumb-inset} - {borderWidths.switch.border-width})",
        "borderRadius": "{radii.switch.radius}",
        "transform": "translateX(0) translateY(-50%)",
        "transitionProperty": "transform",
        "transitionDuration": "{durations.switch.transition-duration}",
        "transitionTimingFunction": "{easings.switch.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionDuration": "0ms"
        },
        "bg": "{colors.switch.unchecked.thumb.default}",
        "[data-dsdd-switch]:not([data-disabled])[data-hover] &": {
          "bg": "{colors.switch.unchecked.thumb.hover}"
        },
        "[data-dsdd-switch]:not([data-disabled]):active &": {
          "bg": "{colors.switch.unchecked.thumb.active}"
        },
        "[data-dsdd-switch][data-disabled] &": {
          "bg": "{colors.switch.unchecked.thumb.disabled}"
        },
        "[data-dsdd-switch][data-state=checked] &": {
          "bg": "{colors.switch.checked.thumb.default}"
        },
        "[data-dsdd-switch][data-state=checked]:not([data-disabled])[data-hover] &": {
          "bg": "{colors.switch.checked.thumb.hover}"
        },
        "[data-dsdd-switch][data-state=checked]:not([data-disabled]):active &": {
          "bg": "{colors.switch.checked.thumb.active}"
        },
        "[data-dsdd-switch][data-state=checked][data-disabled] &": {
          "bg": "{colors.switch.checked.thumb.disabled}"
        }
      }
    },
    "variants": {
      "size": {
        "sm": {
          "root": {
            "gap": "{spacing.switch.size.sm.gap}"
          },
          "label": {
            "fontSize": "{fontSizes.switch.size.sm.font-size}"
          },
          "carril": {
            "width": "{spacing.switch.size.sm.width}",
            "height": "{spacing.switch.size.sm.height}"
          },
          "pulgar": {
            "width": "{spacing.switch.size.sm.thumb}",
            "height": "{spacing.switch.size.sm.thumb}",
            "[data-dsdd-switch][data-state=checked] &": {
              "transform": "translateX(calc({spacing.switch.size.sm.width} - {spacing.switch.size.sm.thumb} - 2 * {spacing.switch.thumb-inset})) translateY(-50%)"
            }
          }
        },
        "md": {
          "root": {
            "gap": "{spacing.switch.size.md.gap}"
          },
          "label": {
            "fontSize": "{fontSizes.switch.size.md.font-size}"
          },
          "carril": {
            "width": "{spacing.switch.size.md.width}",
            "height": "{spacing.switch.size.md.height}"
          },
          "pulgar": {
            "width": "{spacing.switch.size.md.thumb}",
            "height": "{spacing.switch.size.md.thumb}",
            "[data-dsdd-switch][data-state=checked] &": {
              "transform": "translateX(calc({spacing.switch.size.md.width} - {spacing.switch.size.md.thumb} - 2 * {spacing.switch.thumb-inset})) translateY(-50%)"
            }
          }
        },
        "lg": {
          "root": {
            "gap": "{spacing.switch.size.lg.gap}"
          },
          "label": {
            "fontSize": "{fontSizes.switch.size.lg.font-size}"
          },
          "carril": {
            "width": "{spacing.switch.size.lg.width}",
            "height": "{spacing.switch.size.lg.height}"
          },
          "pulgar": {
            "width": "{spacing.switch.size.lg.thumb}",
            "height": "{spacing.switch.size.lg.thumb}",
            "[data-dsdd-switch][data-state=checked] &": {
              "transform": "translateX(calc({spacing.switch.size.lg.width} - {spacing.switch.size.lg.thumb} - 2 * {spacing.switch.thumb-inset})) translateY(-50%)"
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
            "clip": "rect(0, 0, 0, 0)",
            "whiteSpace": "nowrap",
            "borderWidth": 0
          }
        }
      }
    },
    "defaultVariants": {
      "size": "md",
      "labelHidden": false
    }
  },
  "tag": {
    "className": "dsdd-tag",
    "slots": [
      "root",
      "start",
      "swatch",
      "label",
      "end"
    ],
    "base": {
      "root": {
        "display": "inline-flex",
        "alignItems": "center",
        "borderStyle": "solid",
        "borderWidth": "{borderWidths.tag.border-width}",
        "borderRadius": "{radii.tag.radius}",
        "fontWeight": "{fontWeights.tag.font-weight}",
        "lineHeight": "{lineHeights.tag.line-height}",
        "cursor": "pointer",
        "boxSizing": "border-box",
        "outline": "none",
        "userSelect": "none",
        "WebkitTapHighlightColor": "transparent",
        "bg": "{colors.tag.unselected.bg.default}",
        "borderColor": "{colors.tag.unselected.border.default}",
        "color": "{colors.tag.unselected.text.default}",
        "&:hover:not(:disabled)": {
          "bg": "{colors.tag.unselected.bg.hover}",
          "borderColor": "{colors.tag.unselected.border.hover}",
          "color": "{colors.tag.unselected.text.hover}"
        },
        "&:active:not(:disabled)": {
          "bg": "{colors.tag.unselected.bg.active}",
          "borderColor": "{colors.tag.unselected.border.active}",
          "color": "{colors.tag.unselected.text.active}"
        },
        "&[data-selected]": {
          "bg": "{colors.tag.selected.bg.default}",
          "borderColor": "{colors.tag.selected.border.default}",
          "color": "{colors.tag.selected.text.default}"
        },
        "&[data-selected]:hover:not(:disabled)": {
          "bg": "{colors.tag.selected.bg.hover}",
          "borderColor": "{colors.tag.selected.border.hover}",
          "color": "{colors.tag.selected.text.hover}"
        },
        "&[data-selected]:active:not(:disabled)": {
          "bg": "{colors.tag.selected.bg.active}",
          "borderColor": "{colors.tag.selected.border.active}",
          "color": "{colors.tag.selected.text.active}"
        },
        "&:disabled": {
          "bg": "{colors.tag.unselected.bg.disabled}",
          "borderColor": "{colors.tag.unselected.border.disabled}",
          "color": "{colors.tag.unselected.text.disabled}",
          "cursor": "not-allowed"
        },
        "&[data-selected]:disabled": {
          "bg": "{colors.tag.selected.bg.disabled}",
          "borderColor": "{colors.tag.selected.border.disabled}",
          "color": "{colors.tag.selected.text.disabled}"
        },
        "&:focus-visible": {
          "outlineStyle": "solid",
          "outlineWidth": "{spacing.tag.focus-ring.width}",
          "outlineOffset": "{spacing.tag.focus-ring.offset}",
          "outlineColor": "{colors.tag.unselected.focus-ring}"
        },
        "&[data-selected]:focus-visible": {
          "outlineColor": "{colors.tag.selected.focus-ring}"
        }
      },
      "start": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "flexShrink": 0,
        "color": "{colors.tag.unselected.icon.default}",
        "[data-dsdd-tag][data-selected] &": {
          "color": "{colors.tag.selected.icon.default}"
        },
        "[data-dsdd-tag]:disabled &": {
          "color": "{colors.tag.unselected.icon.disabled}"
        },
        "[data-dsdd-tag][data-selected]:disabled &": {
          "color": "{colors.tag.selected.icon.disabled}"
        }
      },
      "swatch": {
        "display": "block",
        "flexShrink": 0,
        "borderRadius": "50%",
        "borderWidth": "1px",
        "borderStyle": "solid",
        "borderColor": "{colors.tag.swatch.border}",
        "backgroundSize": "cover",
        "backgroundPosition": "center",
        "backgroundColor": "{colors.tag.swatch.placeholder}",
        "[data-dsdd-tag]:disabled &": {
          "opacity": "{opacity.tag.swatch.disabled-opacity}"
        }
      },
      "label": {
        "flex": "1",
        "minWidth": 0,
        "whiteSpace": "nowrap",
        "overflow": "hidden",
        "textOverflow": "ellipsis"
      },
      "end": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "flexShrink": 0,
        "color": "{colors.tag.unselected.icon.default}",
        "[data-dsdd-tag]:disabled &": {
          "color": "{colors.tag.unselected.icon.disabled}"
        }
      }
    },
    "variants": {
      "size": {
        "sm": {
          "root": {
            "minHeight": "{spacing.tag.size.sm.height}",
            "paddingInline": "{spacing.tag.size.sm.padding-horizontal}",
            "gap": "{spacing.tag.size.sm.gap}",
            "fontSize": "{fontSizes.tag.size.sm.font-size}"
          },
          "start": {
            "& svg": {
              "width": "{spacing.tag.size.sm.icon-size}",
              "height": "{spacing.tag.size.sm.icon-size}"
            }
          },
          "swatch": {
            "width": "{spacing.tag.size.sm.icon-size}",
            "height": "{spacing.tag.size.sm.icon-size}"
          },
          "end": {
            "& svg": {
              "width": "{spacing.tag.size.sm.icon-size}",
              "height": "{spacing.tag.size.sm.icon-size}"
            }
          }
        },
        "md": {
          "root": {
            "minHeight": "{spacing.tag.size.md.height}",
            "paddingInline": "{spacing.tag.size.md.padding-horizontal}",
            "gap": "{spacing.tag.size.md.gap}",
            "fontSize": "{fontSizes.tag.size.md.font-size}"
          },
          "start": {
            "& svg": {
              "width": "{spacing.tag.size.md.icon-size}",
              "height": "{spacing.tag.size.md.icon-size}"
            }
          },
          "swatch": {
            "width": "{spacing.tag.size.md.icon-size}",
            "height": "{spacing.tag.size.md.icon-size}"
          },
          "end": {
            "& svg": {
              "width": "{spacing.tag.size.md.icon-size}",
              "height": "{spacing.tag.size.md.icon-size}"
            }
          }
        }
      }
    },
    "defaultVariants": {
      "size": "md"
    }
  },
  "text-area": {
    "className": "dsdd-text-area",
    "slots": [
      "root",
      "label",
      "indicador",
      "box",
      "textarea",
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
        "fontFamily": "{fonts.text-area.font-family}",
        "lineHeight": "{lineHeights.text-area.line-height}"
      },
      "label": {
        "display": "inline-flex",
        "gap": "0.25em",
        "marginBottom": "{spacing.text-area.label-gap}",
        "fontSize": "{fontSizes.text-area.label-font-size}",
        "fontWeight": "{fontWeights.text-area.label-font-weight}",
        "color": "{colors.text-area.label.text.default}",
        "[data-dsdd-area][data-disabled] &": {
          "color": "{colors.text-area.label.text.disabled}"
        }
      },
      "indicador": {
        "color": "inherit"
      },
      "box": {
        "display": "flex",
        "alignItems": "stretch",
        "cursor": "text",
        "borderStyle": "solid",
        "borderRadius": "{radii.text-area.radius}",
        "borderWidth": "{borderWidths.text-area.box.border-width.default}",
        "borderColor": "{colors.text-area.box.border.default}",
        "bg": "{colors.text-area.box.bg.default}",
        "transitionProperty": "background-color, border-color",
        "transitionDuration": "{durations.text-area.transition-duration}",
        "transitionTimingFunction": "{easings.text-area.transition-easing}",
        "&:hover": {
          "borderColor": "{colors.text-area.box.border.hover}",
          "bg": "{colors.text-area.box.bg.hover}"
        },
        "&:focus-within": {
          "borderColor": "{colors.text-area.box.border.focus}",
          "borderWidth": "{borderWidths.text-area.box.border-width.focus}",
          "bg": "{colors.text-area.box.bg.focus}"
        },
        "[data-dsdd-area][data-invalid] &": {
          "borderColor": "{colors.text-area.box.border.invalid}"
        },
        "[data-dsdd-area][data-invalid] &:focus-within": {
          "borderWidth": "{borderWidths.text-area.box.border-width.focus}"
        },
        "[data-dsdd-area][data-readonly] &": {
          "borderColor": "{colors.text-area.box.border.read-only}",
          "bg": "{colors.text-area.box.bg.read-only}"
        },
        "[data-dsdd-area][data-disabled] &": {
          "borderColor": "{colors.text-area.box.border.disabled}",
          "bg": "{colors.text-area.box.bg.disabled}",
          "cursor": "not-allowed"
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        }
      },
      "textarea": {
        "flex": "1",
        "minWidth": 0,
        "bg": "transparent",
        "border": "none",
        "outline": "none",
        "margin": 0,
        "display": "block",
        "width": "100%",
        "resize": "none",
        "fontFamily": "{fonts.text-area.font-family}",
        "fontWeight": "{fontWeights.text-area.font-weight}",
        "lineHeight": "inherit",
        "color": "{colors.text-area.value_.text.default}",
        "&::placeholder": {
          "color": "{colors.text-area.value_.text.placeholder}",
          "opacity": 1
        },
        "_disabled": {
          "color": "{colors.text-area.value_.text.disabled}",
          "cursor": "not-allowed"
        },
        "minHeight": "calc(var(--ta-rows, 3) * 1lh + 2 * var(--ta-pad-v, 8px))",
        "maxHeight": "calc(var(--ta-max-rows, 6) * 1lh + 2 * var(--ta-pad-v, 8px))",
        "overflowY": "hidden",
        "scrollbarWidth": "thin",
        "scrollbarColor": "{colors.text-area.scroll.thumb} transparent",
        "&::-webkit-scrollbar": {
          "width": "6px"
        },
        "&::-webkit-scrollbar-thumb": {
          "background": "{colors.text-area.scroll.thumb}",
          "borderRadius": "9999px"
        }
      },
      "ayuda": {
        "display": "flex",
        "alignItems": "flex-start",
        "gap": "0.25em",
        "marginTop": "{spacing.text-area.helper-gap}",
        "fontSize": "{fontSizes.text-area.helper-font-size}",
        "color": "{colors.text-area.helper.text.default}",
        "[data-dsdd-area][data-disabled] &": {
          "color": "{colors.text-area.helper.text.disabled}"
        }
      },
      "error": {
        "display": "flex",
        "alignItems": "flex-start",
        "gap": "0.25em",
        "marginTop": "{spacing.text-area.helper-gap}",
        "fontSize": "{fontSizes.text-area.helper-font-size}",
        "color": "{colors.text-area.error.text}",
        "& svg": {
          "color": "{colors.text-area.error.icon}",
          "flexShrink": 0,
          "width": "{spacing.text-area.helper-icon}",
          "height": "{spacing.text-area.helper-icon}"
        }
      },
      "contador": {
        "marginTop": "{spacing.text-area.helper-gap}",
        "marginInlineStart": "auto",
        "fontSize": "{fontSizes.text-area.helper-font-size}",
        "color": "{colors.text-area.helper.text.default}",
        "fontVariantNumeric": "tabular-nums"
      }
    },
    "variants": {
      "size": {
        "sm": {
          "box": {
            "paddingInline": "{spacing.text-area.size.sm.padding-horizontal}",
            "paddingBlock": "{spacing.text-area.size.sm.padding-vertical}"
          },
          "textarea": {
            "fontSize": "{fontSizes.text-area.size.sm.font-size}",
            "--ta-pad-v": "{spacing.text-area.size.sm.padding-vertical}",
            "paddingBlock": 0,
            "paddingInline": 0
          }
        },
        "md": {
          "box": {
            "paddingInline": "{spacing.text-area.size.md.padding-horizontal}",
            "paddingBlock": "{spacing.text-area.size.md.padding-vertical}"
          },
          "textarea": {
            "fontSize": "{fontSizes.text-area.size.md.font-size}",
            "--ta-pad-v": "{spacing.text-area.size.md.padding-vertical}",
            "paddingBlock": 0,
            "paddingInline": 0
          }
        },
        "lg": {
          "box": {
            "paddingInline": "{spacing.text-area.size.lg.padding-horizontal}",
            "paddingBlock": "{spacing.text-area.size.lg.padding-vertical}"
          },
          "textarea": {
            "fontSize": "{fontSizes.text-area.size.lg.font-size}",
            "--ta-pad-v": "{spacing.text-area.size.lg.padding-vertical}",
            "paddingBlock": 0,
            "paddingInline": 0
          }
        }
      }
    },
    "defaultVariants": {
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
  "variant-selector": {
    "className": "dsdd-variant-selector",
    "slots": [
      "root",
      "legendRow",
      "legend",
      "value",
      "options",
      "item",
      "itemLabel",
      "swatch",
      "swatchCircle",
      "textBox",
      "priceWrapper",
      "soldOutText",
      "soldOutLine",
      "helper",
      "error"
    ],
    "base": {
      "root": {
        "display": "flex",
        "flexDirection": "column",
        "fontFamily": "{fonts.variant-selector.font-family}",
        "lineHeight": "{lineHeights.variant-selector.line-height}"
      },
      "legendRow": {
        "display": "flex",
        "flexDirection": "row",
        "alignItems": "baseline",
        "marginBottom": "{spacing.variant-selector.legend-gap}"
      },
      "legend": {
        "display": "block",
        "fontSize": "{fontSizes.variant-selector.legend-font-size}",
        "fontWeight": "{fontWeights.variant-selector.legend-font-weight}",
        "color": "{colors.variant-selector.legend.text.default}",
        "[data-disabled] &": {
          "color": "{colors.variant-selector.legend.text.disabled}"
        }
      },
      "value": {
        "fontSize": "{fontSizes.variant-selector.legend-font-size}",
        "fontWeight": "{fontWeights.variant-selector.value-font-weight}",
        "color": "{colors.variant-selector.value_.text.default}",
        "marginLeft": "{spacing.variant-selector.value-gap}",
        "[data-disabled] &": {
          "color": "{colors.variant-selector.value_.text.disabled}"
        }
      },
      "options": {
        "display": "flex",
        "flexDirection": "row",
        "flexWrap": "wrap"
      },
      "item": {
        "position": "relative",
        "display": "flex",
        "cursor": "pointer",
        "userSelect": "none",
        "alignItems": "center",
        "justifyContent": "center",
        "&[data-disabled]": {
          "cursor": "not-allowed"
        }
      },
      "itemLabel": {
        "fontFamily": "{fonts.variant-selector-option.font-family}",
        "fontSize": "{fontSizes.variant-selector-option.font-size}",
        "fontWeight": "{fontWeights.variant-selector-option.font-weight}",
        "lineHeight": "{lineHeights.variant-selector-option.line-height}"
      },
      "swatch": {
        "position": "relative",
        "display": "flex",
        "alignItems": "center",
        "justifyContent": "center",
        "width": "{spacing.variant-selector-option.swatch-target}",
        "height": "{spacing.variant-selector-option.swatch-target}"
      },
      "swatchCircle": {
        "borderRadius": "50%",
        "width": "{spacing.variant-selector-option.swatch-size}",
        "height": "{spacing.variant-selector-option.swatch-size}",
        "border": "{borderWidths.variant-selector-option.swatch-border-width} solid {colors.variant-selector-option.swatch.border}",
        "backgroundColor": "{colors.variant-selector-option.swatch.placeholder}",
        "backgroundSize": "cover",
        "backgroundPosition": "center",
        "position": "relative",
        "overflow": "hidden",
        "[data-state=checked] &": {
          "boxShadow": "0 0 0 {spacing.variant-selector-option.swatch-ring-offset} {colors.variant-selector-option.swatch-unselected.ring.default}, 0 0 0 calc({spacing.variant-selector-option.swatch-ring-offset} + {borderWidths.variant-selector-option.swatch-ring-width}) {colors.variant-selector-option.swatch-selected.ring.default}"
        },
        "[data-state=checked][data-hover]:not([data-disabled]) &": {
          "boxShadow": "0 0 0 {spacing.variant-selector-option.swatch-ring-offset} {colors.variant-selector-option.swatch-unselected.ring.hover}, 0 0 0 calc({spacing.variant-selector-option.swatch-ring-offset} + {borderWidths.variant-selector-option.swatch-ring-width}) {colors.variant-selector-option.swatch-selected.ring.hover}"
        },
        "[data-invalid]:not([data-disabled]):not([data-state=checked]) &": {
          "boxShadow": "0 0 0 {spacing.variant-selector-option.swatch-ring-offset} {colors.variant-selector-option.swatch-unselected.ring.default}, 0 0 0 calc({spacing.variant-selector-option.swatch-ring-offset} + {borderWidths.variant-selector-option.swatch-ring-width}) {colors.variant-selector-option.swatch-unselected-invalid.ring.default}"
        },
        "[data-state=checked][data-invalid]:not([data-disabled]) &": {
          "boxShadow": "0 0 0 {spacing.variant-selector-option.swatch-ring-offset} {colors.variant-selector-option.swatch-unselected.ring.default}, 0 0 0 calc({spacing.variant-selector-option.swatch-ring-offset} + {borderWidths.variant-selector-option.swatch-ring-width}) {colors.variant-selector-option.swatch-unselected-invalid.ring.default}"
        }
      },
      "textBox": {
        "display": "flex",
        "flexDirection": "column",
        "alignItems": "center",
        "justifyContent": "center",
        "minWidth": "{spacing.variant-selector-option.min-width}",
        "minHeight": "{spacing.variant-selector-option.min-height}",
        "paddingInline": "{spacing.variant-selector-option.padding-horizontal}",
        "paddingBlock": "{spacing.variant-selector-option.padding-vertical}",
        "borderRadius": "{radii.variant-selector-option.radius}",
        "borderStyle": "solid",
        "borderWidth": "{borderWidths.variant-selector-option.border-width}",
        "backgroundColor": "{colors.variant-selector-option.unselected.bg.default}",
        "borderColor": "{colors.variant-selector-option.unselected.border.default}",
        "color": "{colors.variant-selector-option.unselected.text.default}",
        "transitionProperty": "background-color, border-color",
        "transitionDuration": "150ms",
        "transitionTimingFunction": "ease",
        "[data-hover]:not([data-disabled]):not([data-state=checked]) &": {
          "backgroundColor": "{colors.variant-selector-option.unselected.bg.hover}",
          "borderColor": "{colors.variant-selector-option.unselected.border.hover}",
          "color": "{colors.variant-selector-option.unselected.text.hover}"
        },
        "[data-active]:not([data-disabled]):not([data-state=checked]) &": {
          "backgroundColor": "{colors.variant-selector-option.unselected.bg.active}",
          "borderColor": "{colors.variant-selector-option.unselected.border.active}",
          "color": "{colors.variant-selector-option.unselected.text.active}"
        },
        "[data-state=checked] &": {
          "backgroundColor": "{colors.variant-selector-option.selected.bg.default}",
          "borderColor": "{colors.variant-selector-option.selected.border.default}",
          "boxShadow": "inset 0 0 0 calc({borderWidths.variant-selector-option.border-width-selected} - {borderWidths.variant-selector-option.border-width}) {colors.variant-selector-option.selected.border.default}",
          "color": "{colors.variant-selector-option.selected.text.default}"
        },
        "[data-state=checked][data-hover]:not([data-disabled]) &": {
          "backgroundColor": "{colors.variant-selector-option.selected.bg.hover}",
          "borderColor": "{colors.variant-selector-option.selected.border.hover}",
          "boxShadow": "inset 0 0 0 calc({borderWidths.variant-selector-option.border-width-selected} - {borderWidths.variant-selector-option.border-width}) {colors.variant-selector-option.selected.border.hover}",
          "color": "{colors.variant-selector-option.selected.text.hover}"
        },
        "[data-state=checked][data-active]:not([data-disabled]) &": {
          "backgroundColor": "{colors.variant-selector-option.selected.bg.active}",
          "borderColor": "{colors.variant-selector-option.selected.border.active}",
          "boxShadow": "inset 0 0 0 calc({borderWidths.variant-selector-option.border-width-selected} - {borderWidths.variant-selector-option.border-width}) {colors.variant-selector-option.selected.border.active}",
          "color": "{colors.variant-selector-option.selected.text.active}"
        },
        "[data-invalid]:not([data-disabled]):not([data-state=checked]) &": {
          "backgroundColor": "{colors.variant-selector-option.unselected-invalid.bg.default}",
          "borderColor": "{colors.variant-selector-option.unselected-invalid.border.default}",
          "color": "{colors.variant-selector-option.unselected-invalid.text.default}"
        },
        "[data-invalid][data-hover]:not([data-disabled]):not([data-state=checked]) &": {
          "backgroundColor": "{colors.variant-selector-option.unselected-invalid.bg.hover}",
          "borderColor": "{colors.variant-selector-option.unselected-invalid.border.hover}",
          "color": "{colors.variant-selector-option.unselected-invalid.text.hover}"
        },
        "[data-state=checked][data-invalid]:not([data-disabled]) &": {
          "backgroundColor": "{colors.variant-selector-option.selected.bg.default}",
          "borderColor": "{colors.variant-selector-option.unselected-invalid.border.default}",
          "boxShadow": "inset 0 0 0 calc({borderWidths.variant-selector-option.border-width-selected} - {borderWidths.variant-selector-option.border-width}) {colors.variant-selector-option.unselected-invalid.border.default}",
          "color": "{colors.variant-selector-option.selected.text.default}"
        },
        "[data-disabled]:not([data-state=checked]) &": {
          "backgroundColor": "{colors.variant-selector-option.unselected.bg.disabled}",
          "borderColor": "{colors.variant-selector-option.unselected.border.disabled}",
          "color": "{colors.variant-selector-option.unselected.text.disabled}",
          "opacity": "{opacity.variant-selector-option.disabled-opacity}"
        },
        "[data-state=checked][data-disabled] &": {
          "backgroundColor": "{colors.variant-selector-option.selected.bg.disabled}",
          "borderColor": "{colors.variant-selector-option.selected.border.disabled}",
          "color": "{colors.variant-selector-option.selected.text.disabled}",
          "opacity": "{opacity.variant-selector-option.disabled-opacity}"
        },
        "[data-focus-visible]:not([data-disabled]):not([data-state=checked]) &": {
          "outlineStyle": "solid",
          "outlineWidth": "{borderWidths.variant-selector-option.focus-ring-width}",
          "outlineOffset": "{spacing.variant-selector-option.focus-ring-offset}",
          "outlineColor": "{colors.variant-selector-option.unselected.focus-ring}"
        },
        "[data-state=checked][data-focus-visible]:not([data-disabled]) &": {
          "outlineStyle": "solid",
          "outlineWidth": "{borderWidths.variant-selector-option.focus-ring-width}",
          "outlineOffset": "{spacing.variant-selector-option.focus-ring-offset}",
          "outlineColor": "{colors.variant-selector-option.selected.focus-ring}"
        }
      },
      "priceWrapper": {
        "display": "flex",
        "justifyContent": "center",
        "marginTop": "{spacing.variant-selector-option.text-gap}",
        "[data-disabled] &": {
          "opacity": "{opacity.variant-selector-option.disabled-opacity}"
        }
      },
      "soldOutText": {
        "fontSize": "{fontSizes.variant-selector-option.sold-out-font-size}",
        "color": "{colors.variant-selector-option.sold-out.text}",
        "marginTop": "{spacing.variant-selector-option.text-gap}",
        "display": "block"
      },
      "soldOutLine": {
        "position": "absolute",
        "inset": "-1px",
        "pointerEvents": "none",
        "borderRadius": "{radii.variant-selector-option.radius}",
        "overflow": "hidden"
      },
      "helper": {
        "marginTop": "{spacing.variant-selector.text-gap}",
        "fontSize": "{fontSizes.variant-selector.helper-font-size}",
        "fontWeight": "{fontWeights.variant-selector.helper-font-weight}",
        "lineHeight": "{lineHeights.variant-selector.line-height}",
        "color": "{colors.variant-selector.helper.text.default}",
        "[data-disabled] &": {
          "color": "{colors.variant-selector.helper.text.disabled}"
        }
      },
      "error": {
        "marginTop": "{spacing.variant-selector.text-gap}",
        "fontSize": "{fontSizes.variant-selector.helper-font-size}",
        "fontWeight": "{fontWeights.variant-selector.helper-font-weight}",
        "lineHeight": "{lineHeights.variant-selector.line-height}",
        "color": "{colors.variant-selector.error.text.default}"
      }
    },
    "variants": {
      "type": {
        "text": {
          "options": {
            "gap": "{spacing.variant-selector.gap.text}"
          }
        },
        "swatch": {
          "options": {
            "gap": "{spacing.variant-selector.gap.swatch}"
          }
        }
      }
    },
    "defaultVariants": {
      "type": "text"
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
}

// La etiqueta HTML por defecto de cada nivel del Heading (config.level). Con la prop `as` se puede sobreescribir por página.
export const NIVEL_TAG_HEADING = {"header-1":"h1","header-2":"h2","header-3":"h3","subheader-1":"h4","subheader-2":"h5"}
// Las variantes del IconButton que se pueden activar (config.toggleable): las que tienen tokens `selected`
export const CONMUTABLES = ["tertiary-neutral","elevated"]

// Cómo se registra cada receta en el sistema de Chakra (web/sistema.jsx): clave del tema → id de la receta
export const TEMA = {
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
    "dsddCheckboxGroup": "checkbox-group",
    "dsddCheckbox": "checkbox",
    "dsddCountdown": "countdown",
    "dsddCounterBadge": "counter-badge",
    "dsddDatePicker": "date-picker",
    "dsddNumberField": "number-field",
    "dsddPinField": "pin-field",
    "dsddPrice": "price",
    "dsddProgressBar": "progress-bar",
    "dsddRadioGroup": "radio-group",
    "dsddSearchField": "search-field",
    "dsddSegmentedButton": "segmented-button",
    "dsddSelect": "select",
    "dsddSelectionCard": "selection-card",
    "dsddSlider": "slider",
    "dsddSpinner": "spinner",
    "dsddStepper": "stepper",
    "dsddSwitch": "switch",
    "dsddTag": "tag",
    "dsddTextArea": "text-area",
    "dsddTextField": "text-field",
    "dsddVariantSelector": "variant-selector"
  }
}
