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
    "dsddCountdown": "countdown",
    "dsddCounterBadge": "counter-badge",
    "dsddPrice": "price",
    "dsddProgressBar": "progress-bar",
    "dsddSpinner": "spinner",
    "dsddStepper": "stepper",
    "dsddTextField": "text-field"
  }
}
