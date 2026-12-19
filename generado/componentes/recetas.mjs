// Generado por herramientas/componentes/compilar.mjs. No editar: se regenera con «npm run componentes».
export const recetas = {
  "accordion": {
    "className": "dsdd-accordion",
    "slots": [
      "root",
      "item",
      "heading",
      "trigger",
      "title",
      "indicator",
      "content",
      "body"
    ],
    "base": {
      "root": {
        "display": "block",
        "width": "100%"
      },
      "item": {
        "display": "block",
        "borderBottomStyle": "solid",
        "borderBottomWidth": "{borderWidths.accordion.border-width}",
        "borderBottomColor": "{colors.accordion.border.default}"
      },
      "heading": {
        "margin": 0,
        "padding": 0,
        "fontSize": "inherit",
        "fontWeight": "inherit",
        "lineHeight": "inherit"
      },
      "trigger": {
        "display": "flex",
        "alignItems": "center",
        "justifyContent": "space-between",
        "gap": "{spacing.accordion-item.gap}",
        "width": "100%",
        "margin": 0,
        "fontFamily": "{fonts.accordion-item.font-family}",
        "fontWeight": "{fontWeights.accordion-item.font-weight}",
        "lineHeight": "{lineHeights.accordion-item.line-height}",
        "borderStyle": "solid",
        "borderWidth": "{borderWidths.accordion-item.border-width}",
        "borderRadius": "{radii.accordion-item.radius}",
        "textAlign": "start",
        "cursor": "pointer",
        "appearance": "none",
        "outline": "none",
        "userSelect": "none",
        "transitionProperty": "background-color, color, border-color",
        "transitionDuration": "{durations.accordion-item.transition-duration}",
        "transitionTimingFunction": "{easings.accordion-item.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        },
        "bg": "{colors.accordion-item.header.bg.default}",
        "color": "{colors.accordion-item.header.text.default}",
        "borderColor": "{colors.accordion-item.header.border.default}",
        "& [data-part=item-indicator]": {
          "color": "{colors.accordion-item.header.icon.default}"
        },
        "&:is(:hover, [data-hover]):not(:disabled, [data-disabled])": {
          "bg": "{colors.accordion-item.header.bg.hover}",
          "color": "{colors.accordion-item.header.text.hover}",
          "borderColor": "{colors.accordion-item.header.border.hover}",
          "& [data-part=item-indicator]": {
            "color": "{colors.accordion-item.header.icon.hover}"
          }
        },
        "&:is(:active, [data-active]):not(:disabled, [data-disabled])": {
          "bg": "{colors.accordion-item.header.bg.active}",
          "color": "{colors.accordion-item.header.text.active}",
          "borderColor": "{colors.accordion-item.header.border.active}",
          "& [data-part=item-indicator]": {
            "color": "{colors.accordion-item.header.icon.active}"
          }
        },
        "&:is(:disabled, [data-disabled])": {
          "bg": "{colors.accordion-item.header.bg.disabled}",
          "color": "{colors.accordion-item.header.text.disabled}",
          "borderColor": "{colors.accordion-item.header.border.disabled}",
          "& [data-part=item-indicator]": {
            "color": "{colors.accordion-item.header.icon.disabled}"
          },
          "cursor": "not-allowed"
        },
        "_focusVisible": {
          "outlineStyle": "solid",
          "outlineWidth": "{borderWidths.accordion-item.focus-ring-width}",
          "outlineColor": "{colors.accordion-item.header.focus-ring}",
          "outlineOffset": "calc(0px - {borderWidths.accordion-item.focus-ring-width})"
        }
      },
      "title": {
        "flex": "1 1 auto",
        "minWidth": 0,
        "overflowWrap": "anywhere"
      },
      "indicator": {
        "display": "inline-flex",
        "flexShrink": 0,
        "alignItems": "center",
        "justifyContent": "center",
        "transform": "rotate(0deg)",
        "transitionProperty": "transform",
        "transitionDuration": "{durations.accordion-item.transition-duration}",
        "transitionTimingFunction": "{easings.accordion-item.transition-easing}",
        "&[data-state=open]": {
          "transform": "rotate(180deg)"
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        },
        "& svg": {
          "width": "100%",
          "height": "100%"
        }
      },
      "content": {
        "overflow": "hidden",
        "opacity": 1,
        "transitionProperty": "opacity",
        "transitionDuration": "{durations.accordion-item.transition-duration}",
        "transitionTimingFunction": "{easings.accordion-item.transition-easing}",
        "@starting-style": {
          "opacity": 0
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        }
      },
      "body": {
        "color": "{colors.accordion-item.panel.text.default}",
        "&[data-disabled], [data-disabled] &": {
          "color": "{colors.accordion-item.panel.text.disabled}"
        }
      }
    },
    "variants": {
      "size": {
        "sm": {
          "trigger": {
            "minHeight": "{spacing.accordion-item.size.sm.min-height}",
            "fontSize": "{fontSizes.accordion-item.size.sm.font-size}",
            "paddingInline": "{spacing.accordion-item.size.sm.padding-horizontal}",
            "paddingBlock": "{spacing.accordion-item.size.sm.padding-vertical}"
          },
          "indicator": {
            "width": "{spacing.accordion-item.size.sm.icon-size}",
            "height": "{spacing.accordion-item.size.sm.icon-size}"
          },
          "body": {
            "paddingInline": "{spacing.accordion-item.size.sm.padding-horizontal}",
            "paddingBottom": "{spacing.accordion-item.size.sm.panel-padding-bottom}"
          }
        },
        "md": {
          "trigger": {
            "minHeight": "{spacing.accordion-item.size.md.min-height}",
            "fontSize": "{fontSizes.accordion-item.size.md.font-size}",
            "paddingInline": "{spacing.accordion-item.size.md.padding-horizontal}",
            "paddingBlock": "{spacing.accordion-item.size.md.padding-vertical}"
          },
          "indicator": {
            "width": "{spacing.accordion-item.size.md.icon-size}",
            "height": "{spacing.accordion-item.size.md.icon-size}"
          },
          "body": {
            "paddingInline": "{spacing.accordion-item.size.md.padding-horizontal}",
            "paddingBottom": "{spacing.accordion-item.size.md.panel-padding-bottom}"
          }
        },
        "lg": {
          "trigger": {
            "minHeight": "{spacing.accordion-item.size.lg.min-height}",
            "fontSize": "{fontSizes.accordion-item.size.lg.font-size}",
            "paddingInline": "{spacing.accordion-item.size.lg.padding-horizontal}",
            "paddingBlock": "{spacing.accordion-item.size.lg.padding-vertical}"
          },
          "indicator": {
            "width": "{spacing.accordion-item.size.lg.icon-size}",
            "height": "{spacing.accordion-item.size.lg.icon-size}"
          },
          "body": {
            "paddingInline": "{spacing.accordion-item.size.lg.padding-horizontal}",
            "paddingBottom": "{spacing.accordion-item.size.lg.panel-padding-bottom}"
          }
        }
      }
    },
    "defaultVariants": {
      "size": "md"
    }
  },
  "alert": {
    "className": "dsdd-alert",
    "slots": [
      "root",
      "indicator",
      "content",
      "title",
      "description",
      "close"
    ],
    "base": {
      "root": {
        "display": "flex",
        "alignItems": "flex-start",
        "gap": "{spacing.alert.gap}",
        "width": "100%",
        "minWidth": "{spacing.alert.min-width}",
        "maxWidth": "{spacing.alert.max-width}",
        "paddingBlock": "{spacing.alert.padding-vertical}",
        "paddingInline": "{spacing.alert.padding-horizontal}",
        "borderRadius": "{radii.alert.radius}",
        "borderWidth": "{borderWidths.alert.border-width}",
        "borderStyle": "solid",
        "fontFamily": "{fonts.alert.font-family}",
        "fontSize": "{fontSizes.alert.font-size}",
        "fontWeight": "{fontWeights.alert.font-weight}",
        "lineHeight": "{lineHeights.alert.line-height}"
      },
      "indicator": {
        "display": "inline-flex",
        "flexShrink": 0,
        "width": "{spacing.alert.icon-size}",
        "height": "{spacing.alert.icon-size}",
        "& svg": {
          "width": "{spacing.alert.icon-size}",
          "height": "{spacing.alert.icon-size}"
        }
      },
      "content": {
        "display": "flex",
        "flexDirection": "column",
        "alignItems": "flex-start",
        "gap": "{spacing.alert.content-gap}",
        "flex": "1 1 auto",
        "minWidth": 0,
        "paddingTop": "{spacing.alert.content-offset}"
      },
      "title": {
        "fontFamily": "{fonts.alert.title.font-family}",
        "fontSize": "{fontSizes.alert.title.font-size}",
        "fontWeight": "{fontWeights.alert.title.font-weight}",
        "lineHeight": "{lineHeights.alert.title.line-height}",
        "color": "{colors.alert.title.text.default}"
      },
      "description": {
        "overflowWrap": "anywhere"
      },
      "close": {
        "display": "inline-flex",
        "flexShrink": 0,
        "marginBlock": "calc(({spacing.alert.icon-size} - {spacing.icon-button.size.sm.height}) / 2)"
      }
    },
    "variants": {
      "variant": {
        "info": {
          "root": {
            "bg": "{colors.alert.info.bg.default}",
            "borderColor": "{colors.alert.info.border.default}",
            "color": "{colors.alert.info.text.default}"
          },
          "indicator": {
            "color": "{colors.alert.info.icon.default}"
          }
        },
        "success": {
          "root": {
            "bg": "{colors.alert.success.bg.default}",
            "borderColor": "{colors.alert.success.border.default}",
            "color": "{colors.alert.success.text.default}"
          },
          "indicator": {
            "color": "{colors.alert.success.icon.default}"
          }
        },
        "error": {
          "root": {
            "bg": "{colors.alert.error.bg.default}",
            "borderColor": "{colors.alert.error.border.default}",
            "color": "{colors.alert.error.text.default}"
          },
          "indicator": {
            "color": "{colors.alert.error.icon.default}"
          }
        },
        "warning": {
          "root": {
            "bg": "{colors.alert.warning.bg.default}",
            "borderColor": "{colors.alert.warning.border.default}",
            "color": "{colors.alert.warning.text.default}"
          },
          "indicator": {
            "color": "{colors.alert.warning.icon.default}"
          }
        }
      }
    },
    "defaultVariants": {
      "variant": "info"
    }
  },
  "announcement-bar": {
    "className": "dsdd-announcement-bar",
    "slots": [
      "root",
      "overlay",
      "message",
      "link"
    ],
    "base": {
      "root": {
        "position": "relative",
        "display": "flex",
        "alignItems": "center",
        "justifyContent": "center",
        "width": "100%",
        "boxSizing": "border-box",
        "minHeight": "{spacing.announcement-bar.min-height}",
        "paddingBlock": "{spacing.announcement-bar.padding-vertical}",
        "paddingInline": "{spacing.announcement-bar.padding-horizontal}",
        "fontFamily": "{fonts.announcement-bar.font-family}",
        "fontSize": "{fontSizes.announcement-bar.font-size}",
        "fontWeight": "{fontWeights.announcement-bar.font-weight}",
        "lineHeight": "{lineHeights.announcement-bar.line-height}",
        "textAlign": "center",
        "outline": "none",
        "transitionProperty": "background-color, color",
        "transitionDuration": "{durations.announcement-bar.transition-duration}",
        "transitionTimingFunction": "{easings.announcement-bar.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        },
        "&:has([data-dsdd-announcement-bar-enlace])": {
          "cursor": "pointer"
        },
        "&:has([data-dsdd-announcement-bar-enlace]):has(:focus-visible)": {
          "outlineStyle": "solid",
          "outlineWidth": "{borderWidths.announcement-bar.focus-ring-width}",
          "outlineOffset": "calc(-1 * {spacing.announcement-bar.focus-ring-offset})"
        }
      },
      "overlay": {
        "display": "inline-flex",
        "flexWrap": "wrap",
        "alignItems": "center",
        "justifyContent": "center",
        "columnGap": "{spacing.announcement-bar.gap}",
        "color": "inherit",
        "textDecoration": "none",
        "outline": "none"
      },
      "message": {
        "overflowWrap": "anywhere"
      },
      "link": {
        "display": "inline-flex",
        "alignItems": "center",
        "gap": "{spacing.announcement-bar.link-gap}",
        "fontWeight": "{fontWeights.announcement-bar.link.font-weight}",
        "textDecorationLine": "underline",
        "textDecorationColor": "currentColor",
        "whiteSpace": "nowrap",
        "& svg": {
          "width": "{spacing.announcement-bar.icon-size}",
          "height": "{spacing.announcement-bar.icon-size}",
          "flexShrink": 0
        }
      }
    },
    "variants": {
      "variant": {
        "brand": {
          "root": {
            "bg": "{colors.announcement-bar.brand.bg.default}",
            "color": "{colors.announcement-bar.brand.text.default}",
            "outlineColor": "{colors.announcement-bar.brand.focus-ring-inset}",
            "&:has([data-dsdd-announcement-bar-enlace]):is(:hover, [data-hover])": {
              "bg": "{colors.announcement-bar.brand.bg.hover}",
              "color": "{colors.announcement-bar.brand.text.hover}"
            },
            "&:has([data-dsdd-announcement-bar-enlace]):is(:active, [data-active])": {
              "bg": "{colors.announcement-bar.brand.bg.active}",
              "color": "{colors.announcement-bar.brand.text.active}"
            }
          }
        },
        "promotion": {
          "root": {
            "bg": "{colors.announcement-bar.promotion.bg.default}",
            "color": "{colors.announcement-bar.promotion.text.default}",
            "outlineColor": "{colors.announcement-bar.promotion.focus-ring-inset}",
            "&:has([data-dsdd-announcement-bar-enlace]):is(:hover, [data-hover])": {
              "bg": "{colors.announcement-bar.promotion.bg.hover}",
              "color": "{colors.announcement-bar.promotion.text.hover}"
            },
            "&:has([data-dsdd-announcement-bar-enlace]):is(:active, [data-active])": {
              "bg": "{colors.announcement-bar.promotion.bg.active}",
              "color": "{colors.announcement-bar.promotion.text.active}"
            }
          }
        }
      }
    },
    "defaultVariants": {
      "variant": "brand"
    }
  },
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
  "breadcrumb": {
    "className": "dsdd-breadcrumb",
    "slots": [
      "root",
      "list",
      "item",
      "separator",
      "current"
    ],
    "base": {
      "root": {
        "display": "block",
        "fontFamily": "{fonts.breadcrumb.font-family}",
        "lineHeight": "{lineHeights.breadcrumb.line-height}"
      },
      "list": {
        "display": "flex",
        "flexWrap": "wrap",
        "alignItems": "center",
        "gap": "{spacing.breadcrumb.gap}",
        "listStyle": "none",
        "margin": "{spacing.spacing.none}",
        "padding": "{spacing.spacing.none}"
      },
      "item": {
        "display": "inline-flex",
        "alignItems": "center",
        "whiteSpace": "nowrap"
      },
      "separator": {
        "display": "inline-flex",
        "alignItems": "center",
        "color": "{colors.breadcrumb.separator.icon.default}",
        "& svg": {
          "flexShrink": 0
        }
      },
      "current": {
        "color": "{colors.breadcrumb.current.text.default}",
        "fontFamily": "{fonts.breadcrumb.font-family}",
        "fontWeight": "{fontWeights.breadcrumb.font-weight}",
        "lineHeight": "{lineHeights.breadcrumb.line-height}",
        "textDecoration": "none"
      }
    },
    "variants": {
      "size": {
        "sm": {
          "separator": {
            "& svg": {
              "width": "{spacing.breadcrumb.size.sm.separator-size}",
              "height": "{spacing.breadcrumb.size.sm.separator-size}"
            }
          },
          "current": {
            "fontSize": "{fontSizes.breadcrumb.size.sm.font-size}"
          }
        },
        "md": {
          "separator": {
            "& svg": {
              "width": "{spacing.breadcrumb.size.md.separator-size}",
              "height": "{spacing.breadcrumb.size.md.separator-size}"
            }
          },
          "current": {
            "fontSize": "{fontSizes.breadcrumb.size.md.font-size}"
          }
        },
        "lg": {
          "separator": {
            "& svg": {
              "width": "{spacing.breadcrumb.size.lg.separator-size}",
              "height": "{spacing.breadcrumb.size.lg.separator-size}"
            }
          },
          "current": {
            "fontSize": "{fontSizes.breadcrumb.size.lg.font-size}"
          }
        }
      }
    },
    "defaultVariants": {
      "size": "md"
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
        "secondary-inverse": {
          "bg": "{colors.button.secondary-inverse.bg.default}",
          "color": "{colors.button.secondary-inverse.text.default}",
          "borderColor": "{colors.button.secondary-inverse.border.default}",
          "outlineColor": "{colors.button.secondary-inverse.focus-ring}",
          "&:is(:hover, [data-hover]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.button.secondary-inverse.bg.hover}",
            "color": "{colors.button.secondary-inverse.text.hover}",
            "borderColor": "{colors.button.secondary-inverse.border.hover}"
          },
          "&:is(:active, [data-active]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.button.secondary-inverse.bg.active}",
            "color": "{colors.button.secondary-inverse.text.active}",
            "borderColor": "{colors.button.secondary-inverse.border.active}"
          },
          "&:is(:disabled, [disabled], [data-disabled]):not([data-loading])": {
            "bg": "{colors.button.secondary-inverse.bg.disabled}",
            "color": "{colors.button.secondary-inverse.text.disabled}",
            "borderColor": "{colors.button.secondary-inverse.border.disabled}"
          },
          "&[data-loading], &[data-loading]:is(:disabled, [disabled], [data-disabled])": {
            "bg": "{colors.button.secondary-inverse.bg.default}",
            "color": "{colors.button.secondary-inverse.text.default}",
            "borderColor": "{colors.button.secondary-inverse.border.default}"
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
  "card": {
    "className": "dsdd-card",
    "slots": [
      "root",
      "header",
      "body",
      "footer",
      "title",
      "enlace"
    ],
    "base": {
      "root": {
        "position": "relative",
        "display": "flex",
        "flexDirection": "column",
        "width": "100%",
        "minWidth": 0,
        "boxSizing": "border-box",
        "padding": "var(--card-padding)",
        "borderRadius": "{radii.card.radius}",
        "borderWidth": "{borderWidths.card.border-width}",
        "borderStyle": "solid",
        "transitionProperty": "border-color, background-color",
        "transitionDuration": "{durations.card.transition-duration}",
        "transitionTimingFunction": "{easings.card.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        },
        "&[data-pulsable]:not([data-disabled])": {
          "cursor": "pointer"
        },
        "&:has([data-dsdd-card-enlace]:focus-visible)": {
          "outlineStyle": "solid",
          "outlineWidth": "{borderWidths.card.focus-ring-width}",
          "outlineColor": "{colors.card.focus-ring}",
          "outlineOffset": "{spacing.card.focus-ring-offset}"
        },
        "&[data-disabled]": {
          "opacity": "{opacity.card.disabled-opacity}",
          "cursor": "not-allowed"
        }
      },
      "header": {
        "display": "flex",
        "flexDirection": "column",
        "minWidth": 0
      },
      "body": {
        "display": "flex",
        "flexDirection": "column",
        "minWidth": 0,
        "& > :is(ul, ol):has(> [data-dsdd-list-item])": {
          "marginInline": "calc(var(--card-padding) * -1)",
          "paddingInline": 0,
          "listStyleType": "none"
        }
      },
      "footer": {
        "display": "flex",
        "flexWrap": "wrap",
        "alignItems": "center"
      },
      "title": {
        "margin": 0,
        "font": "inherit",
        "overflowWrap": "anywhere"
      },
      "enlace": {
        "color": "inherit",
        "textDecoration": "none",
        "font": "inherit",
        "textAlign": "inherit",
        "bg": "transparent",
        "border": 0,
        "padding": 0,
        "margin": 0,
        "cursor": "inherit",
        "outline": "none",
        "appearance": "none"
      }
    },
    "variants": {
      "variant": {
        "outline": {
          "root": {
            "bg": "{colors.card.outline.bg.default}",
            "borderColor": "{colors.card.outline.border.default}",
            "&[data-pulsable]:not([data-disabled]):is(:hover, [data-hover])": {
              "bg": "{colors.card.outline.bg.hover}",
              "borderColor": "{colors.card.outline.border.hover}"
            },
            "&[data-pulsable]:not([data-disabled]):is(:active, [data-active])": {
              "bg": "{colors.card.outline.bg.active}",
              "borderColor": "{colors.card.outline.border.active}"
            },
            "&[data-disabled]": {
              "bg": "{colors.card.outline.bg.disabled}",
              "borderColor": "{colors.card.outline.border.disabled}"
            }
          }
        },
        "elevated": {
          "root": {
            "bg": "{colors.card.elevated.bg.default}",
            "borderColor": "transparent",
            "boxShadow": "{shadows.card.elevated.shadow}"
          }
        }
      },
      "padding": {
        "sm": {
          "root": {
            "--card-padding": "{spacing.card.padding.sm}",
            "gap": "{spacing.card.gap.sm}"
          },
          "header": {
            "gap": "{spacing.card.gap.sm}"
          },
          "body": {
            "gap": "{spacing.card.gap.sm}"
          },
          "footer": {
            "gap": "{spacing.card.gap.sm}"
          }
        },
        "md": {
          "root": {
            "--card-padding": "{spacing.card.padding.md}",
            "gap": "{spacing.card.gap.md}"
          },
          "header": {
            "gap": "{spacing.card.gap.md}"
          },
          "body": {
            "gap": "{spacing.card.gap.md}"
          },
          "footer": {
            "gap": "{spacing.card.gap.md}"
          }
        },
        "lg": {
          "root": {
            "--card-padding": "{spacing.card.padding.lg}",
            "gap": "{spacing.card.gap.lg}"
          },
          "header": {
            "gap": "{spacing.card.gap.lg}"
          },
          "body": {
            "gap": "{spacing.card.gap.lg}"
          },
          "footer": {
            "gap": "{spacing.card.gap.lg}"
          }
        }
      }
    },
    "defaultVariants": {
      "variant": "outline",
      "padding": "md"
    }
  },
  "carousel": {
    "className": "dsdd-carousel",
    "slots": [
      "root",
      "header",
      "title",
      "viewport",
      "group",
      "item",
      "arrow",
      "footer",
      "pause",
      "indicators",
      "dot"
    ],
    "base": {
      "root": {
        "position": "relative",
        "display": "flex",
        "flexDirection": "column",
        "width": "100%",
        "minWidth": 0,
        "--dsdd-carousel-duration": "{durations.carousel.transition-duration}",
        "--dsdd-carousel-easing": "{easings.carousel.transition-easing}"
      },
      "header": {
        "display": "flex",
        "alignItems": "center",
        "justifyContent": "space-between",
        "flexWrap": "wrap",
        "gap": "{spacing.carousel.title-gap}",
        "marginBottom": "{spacing.carousel.header-gap}",
        "&[data-solo-enlace]": {
          "justifyContent": "flex-end"
        }
      },
      "title": {
        "margin": 0,
        "minWidth": 0,
        "textStyle": "carousel.title.typography",
        "color": "{colors.carousel.title.text.default}"
      },
      "viewport": {
        "position": "relative",
        "width": "100%",
        "minWidth": 0
      },
      "group": {
        "--slide-spacing": "{spacing.carousel.gap}",
        "scrollbarWidth": "none",
        "&::-webkit-scrollbar": {
          "display": "none"
        },
        "&[data-dsdd-carousel-moviendo]": {
          "scrollSnapType": "none !important"
        },
        "&:focus-visible": {
          "outline": "none"
        }
      },
      "item": {
        "minWidth": 0
      },
      "arrow": {
        "position": "absolute",
        "top": "50%",
        "transform": "translateY(-50%)",
        "zIndex": 1,
        "display": "flex",
        "&[data-lado=prev]": {
          "insetInlineStart": "{spacing.carousel.arrow-inset}"
        },
        "&[data-lado=next]": {
          "insetInlineEnd": "{spacing.carousel.arrow-inset}"
        }
      },
      "footer": {
        "display": "grid",
        "gridTemplateColumns": "1fr auto 1fr",
        "alignItems": "center",
        "marginTop": "{spacing.carousel.indicator-gap}"
      },
      "pause": {
        "gridColumn": "1",
        "justifySelf": "start",
        "display": "flex"
      },
      "indicators": {
        "gridColumn": "2",
        "display": "flex",
        "alignItems": "center",
        "gap": "{spacing.carousel.page-indicator.gap}"
      },
      "dot": {
        "display": "block",
        "flexShrink": 0,
        "width": "{spacing.carousel.page-indicator.dot-size}",
        "height": "{spacing.carousel.page-indicator.dot-size}",
        "borderRadius": "{radii.carousel.page-indicator.radius}",
        "bg": "{colors.carousel.page-indicator.unselected.bg.default}",
        "transitionProperty": "width, background-color",
        "transitionDuration": "{durations.carousel.transition-duration}",
        "transitionTimingFunction": "{easings.carousel.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        },
        "&[data-current]": {
          "width": "{spacing.carousel.page-indicator.selected-width}",
          "bg": "{colors.carousel.page-indicator.selected.bg.default}"
        },
        "@media (forced-colors: active)": {
          "bg": "CanvasText",
          "&[data-current]": {
            "bg": "Highlight"
          }
        }
      }
    },
    "variants": {
      "variant": {
        "single": {
          "group": {
            "mdDown": {
              "gridAutoColumns": "calc(100% - {spacing.carousel.peek} - {spacing.carousel.gap}) !important"
            }
          }
        },
        "multiple": {
          "item": {
            "flexShrink": 0
          }
        }
      }
    },
    "defaultVariants": {
      "variant": "single"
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
  "coachmark": {
    "className": "dsdd-coachmark",
    "slots": [
      "capa",
      "tarjeta",
      "pico",
      "cabecera",
      "contador",
      "titulo",
      "descripcion",
      "acciones",
      "anuncio"
    ],
    "base": {
      "capa": {
        "display": "flex",
        "zIndex": "{zIndex.coachmark.layer}"
      },
      "tarjeta": {
        "&[data-side=top]": {
          "marginBottom": "{spacing.coachmark.arrow-size}"
        },
        "&[data-side=bottom]": {
          "marginTop": "{spacing.coachmark.arrow-size}"
        },
        "&[data-side=left]": {
          "marginRight": "{spacing.coachmark.arrow-size}"
        },
        "&[data-side=right]": {
          "marginLeft": "{spacing.coachmark.arrow-size}"
        },
        "position": "relative",
        "display": "flex",
        "flexDirection": "column",
        "gap": "{spacing.coachmark.gap}",
        "boxSizing": "border-box",
        "maxWidth": "min({spacing.coachmark.max-width}, calc(100vw - {spacing.coachmark.padding} * 2))",
        "padding": "{spacing.coachmark.padding}",
        "bg": "{colors.coachmark.bg.default}",
        "borderStyle": "solid",
        "borderWidth": "{borderWidths.coachmark.border-width}",
        "borderColor": "{colors.coachmark.border.default}",
        "borderRadius": "{radii.coachmark.radius}",
        "boxShadow": "{shadows.coachmark.shadow}",
        "outline": "none",
        "opacity": 1,
        "transitionProperty": "opacity, display",
        "transitionBehavior": "allow-discrete",
        "transitionDuration": "{durations.coachmark.transition-duration}",
        "transitionTimingFunction": "{easings.coachmark.transition-easing-enter}",
        "&[hidden]": {
          "display": "none"
        },
        "&[hidden], &[data-state=closed]": {
          "opacity": 0,
          "transitionTimingFunction": "{easings.coachmark.transition-easing-exit}"
        },
        "@starting-style": {
          "opacity": 0
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        },
        "@media (forced-colors: active)": {
          "boxShadow": "none",
          "borderColor": "CanvasText"
        }
      },
      "pico": {
        "position": "absolute",
        "bg": "{colors.coachmark.arrow.border}",
        "&::before": {
          "content": "\"\"",
          "position": "absolute",
          "inset": 0,
          "clipPath": "inherit",
          "bg": "{colors.coachmark.arrow.fill}"
        },
        "[data-side=top] > &": {
          "top": "100%",
          "width": "calc(({spacing.coachmark.arrow-size} + {borderWidths.coachmark.border-width}) * 2)",
          "height": "calc({spacing.coachmark.arrow-size} + {borderWidths.coachmark.border-width})",
          "clipPath": "polygon(0 0, 100% 0, 50% 100%)",
          "&::before": {
            "translate": "0 calc({borderWidths.coachmark.border-width} * -1)"
          }
        },
        "[data-placement=top] > &": {
          "left": "50%",
          "translate": "-50% 0"
        },
        "[data-placement=top-start] > &": {
          "insetInlineStart": "{radii.coachmark.radius}"
        },
        "[data-placement=top-end] > &": {
          "insetInlineEnd": "{radii.coachmark.radius}"
        },
        "[data-side=bottom] > &": {
          "bottom": "100%",
          "width": "calc(({spacing.coachmark.arrow-size} + {borderWidths.coachmark.border-width}) * 2)",
          "height": "calc({spacing.coachmark.arrow-size} + {borderWidths.coachmark.border-width})",
          "clipPath": "polygon(50% 0, 100% 100%, 0 100%)",
          "&::before": {
            "translate": "0 {borderWidths.coachmark.border-width}"
          }
        },
        "[data-placement=bottom] > &": {
          "left": "50%",
          "translate": "-50% 0"
        },
        "[data-placement=bottom-start] > &": {
          "insetInlineStart": "{radii.coachmark.radius}"
        },
        "[data-placement=bottom-end] > &": {
          "insetInlineEnd": "{radii.coachmark.radius}"
        },
        "[data-side=left] > &": {
          "left": "100%",
          "width": "calc({spacing.coachmark.arrow-size} + {borderWidths.coachmark.border-width})",
          "height": "calc(({spacing.coachmark.arrow-size} + {borderWidths.coachmark.border-width}) * 2)",
          "clipPath": "polygon(0 0, 100% 50%, 0 100%)",
          "&::before": {
            "translate": "calc({borderWidths.coachmark.border-width} * -1) 0"
          }
        },
        "[data-placement=left] > &": {
          "top": "50%",
          "translate": "0 -50%"
        },
        "[data-placement=left-start] > &": {
          "top": "{radii.coachmark.radius}"
        },
        "[data-placement=left-end] > &": {
          "bottom": "{radii.coachmark.radius}"
        },
        "[data-side=right] > &": {
          "right": "100%",
          "width": "calc({spacing.coachmark.arrow-size} + {borderWidths.coachmark.border-width})",
          "height": "calc(({spacing.coachmark.arrow-size} + {borderWidths.coachmark.border-width}) * 2)",
          "clipPath": "polygon(100% 0, 100% 100%, 0 50%)",
          "&::before": {
            "translate": "{borderWidths.coachmark.border-width} 0"
          }
        },
        "[data-placement=right] > &": {
          "top": "50%",
          "translate": "0 -50%"
        },
        "[data-placement=right-start] > &": {
          "top": "{radii.coachmark.radius}"
        },
        "[data-placement=right-end] > &": {
          "bottom": "{radii.coachmark.radius}"
        }
      },
      "cabecera": {
        "display": "flex",
        "alignItems": "flex-start",
        "gap": "{spacing.coachmark.header-gap}"
      },
      "contador": {
        "textStyle": "coachmark.counter.typography",
        "color": "{colors.coachmark.counter.text}"
      },
      "titulo": {
        "margin": 0,
        "textStyle": "coachmark.title.typography",
        "color": "{colors.coachmark.title.text}",
        "overflowWrap": "anywhere"
      },
      "descripcion": {
        "margin": 0,
        "textStyle": "coachmark.description.typography",
        "color": "{colors.coachmark.description.text}",
        "overflowWrap": "anywhere"
      },
      "acciones": {
        "display": "flex",
        "justifyContent": "flex-end",
        "alignItems": "center",
        "gap": "{spacing.coachmark.actions-gap}"
      },
      "anuncio": {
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
        "placement": "anchored",
        "css": {
          "indicator": {
            "position": "absolute",
            "insetInlineStart": "calc(var(--dsdd-cb-fin, 100%) - {spacing.counter-badge.number.offset-x})",
            "top": "calc(var(--dsdd-cb-arriba, 0px) - {spacing.counter-badge.number.offset-y})",
            "boxSizing": "border-box",
            "pointerEvents": "none"
          }
        }
      },
      {
        "variant": "dot",
        "placement": "anchored",
        "css": {
          "indicator": {
            "position": "absolute",
            "insetInlineStart": "calc(var(--dsdd-cb-fin, 100%) - {spacing.counter-badge.dot.offset-x})",
            "top": "calc(var(--dsdd-cb-arriba, 0px) - {spacing.counter-badge.dot.offset-y})",
            "boxSizing": "border-box",
            "pointerEvents": "none"
          }
        }
      },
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
        "display": "inline-block",
        "marginBottom": "{spacing.date-picker.label-gap}",
        "fontSize": "{fontSizes.date-picker.label-font-size}",
        "fontWeight": "{fontWeights.date-picker.label-font-weight}",
        "color": "{colors.date-picker.label.text.default}",
        "[data-dsdd-dp][data-disabled] &": {
          "color": "{colors.date-picker.label.text.disabled}"
        }
      },
      "indicador": {
        "display": "inline",
        "marginInlineStart": "0.25em",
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
        "[data-readonly] &::placeholder": {
          "color": "{colors.date-picker.value_.text.placeholder-read-only}"
        },
        "[data-disabled] &::placeholder": {
          "color": "{colors.date-picker.value_.text.disabled}"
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
  "description-list": {
    "className": "dsdd-description-list",
    "slots": [
      "root",
      "title",
      "list",
      "item",
      "term",
      "value",
      "action",
      "separator"
    ],
    "base": {
      "root": {
        "display": "flex",
        "flexDirection": "column",
        "gap": "{spacing.description-list.gap}",
        "width": "100%",
        "fontFamily": "{fonts.description-list.font-family}",
        "fontWeight": "{fontWeights.description-list.font-weight}",
        "lineHeight": "{lineHeights.description-list.line-height}"
      },
      "title": {
        "margin": 0,
        "fontSize": "{fontSizes.description-list.title.font-size}",
        "fontWeight": "{fontWeights.description-list.title.font-weight}",
        "color": "{colors.description-list.title.text.default}"
      },
      "list": {
        "margin": 0,
        "padding": 0
      },
      "item": {
        "position": "relative",
        "display": "grid",
        "alignItems": "center",
        "columnGap": "{spacing.description-list-item.column-gap}",
        "rowGap": "{spacing.description-list-item.row-gap}",
        "fontFamily": "{fonts.description-list-item.font-family}",
        "fontSize": "{fontSizes.description-list-item.font-size}",
        "fontWeight": "{fontWeights.description-list-item.font-weight}",
        "lineHeight": "{lineHeights.description-list-item.line-height}"
      },
      "term": {
        "margin": 0,
        "minWidth": 0,
        "color": "{colors.description-list-item.term.text.default}"
      },
      "value": {
        "margin": 0,
        "minWidth": 0,
        "overflowWrap": "anywhere",
        "color": "{colors.description-list-item.value_.text.default}"
      },
      "action": {
        "margin": 0,
        "display": "flex",
        "alignItems": "center",
        "justifyContent": "flex-end"
      },
      "separator": {
        "position": "absolute",
        "insetInlineStart": 0,
        "insetInlineEnd": 0,
        "bottom": 0
      }
    },
    "variants": {
      "size": {
        "sm": {
          "item": {
            "paddingBlock": "{spacing.description-list-item.size.sm.padding-vertical}"
          }
        },
        "md": {
          "item": {
            "paddingBlock": "{spacing.description-list-item.size.md.padding-vertical}"
          }
        }
      },
      "orientation": {
        "horizontal": {
          "item": {
            "gridTemplateColumns": "1fr 1fr",
            "&[data-con-accion]": {
              "gridTemplateColumns": "1fr 1fr auto"
            }
          }
        },
        "vertical": {
          "item": {
            "gridTemplateColumns": "1fr",
            "&[data-con-accion]": {
              "gridTemplateColumns": "1fr auto"
            }
          },
          "term": {
            "gridColumn": "1"
          },
          "value": {
            "gridColumn": "1"
          },
          "action": {
            "gridColumn": "2",
            "gridRow": "1 / span 2"
          }
        }
      },
      "valueAlign": {
        "start": {},
        "end": {}
      },
      "emphasized": {
        "true": {
          "term": {
            "fontWeight": "{fontWeights.description-list-item.emphasized.font-weight}",
            "color": "{colors.description-list-item.emphasized.text.default}"
          },
          "value": {
            "fontWeight": "{fontWeights.description-list-item.emphasized.font-weight}",
            "color": "{colors.description-list-item.emphasized.text.default}"
          }
        },
        "false": {}
      }
    },
    "compoundVariants": [
      {
        "orientation": "horizontal",
        "valueAlign": "end",
        "css": {
          "value": {
            "textAlign": "end",
            "justifySelf": "end"
          }
        }
      }
    ],
    "defaultVariants": {
      "size": "md",
      "orientation": "horizontal",
      "valueAlign": "start",
      "emphasized": false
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
  "divider": {
    "className": "dsdd-divider",
    "base": {
      "display": "block",
      "flexShrink": 0,
      "margin": 0,
      "borderWidth": 0,
      "borderStyle": "solid"
    },
    "variants": {
      "variant": {
        "subtle": {
          "borderColor": "{colors.divider.subtle.border.default}"
        },
        "strong": {
          "borderColor": "{colors.divider.strong.border.default}"
        }
      },
      "orientation": {
        "horizontal": {
          "width": "auto",
          "height": 0,
          "borderTopWidth": "{borderWidths.divider.border-width}"
        },
        "vertical": {
          "width": 0,
          "height": "auto",
          "alignSelf": "stretch",
          "borderInlineStartWidth": "{borderWidths.divider.border-width}"
        }
      },
      "inset": {
        "none": {},
        "start": {},
        "both": {}
      }
    },
    "compoundVariants": [
      {
        "orientation": "horizontal",
        "inset": "start",
        "css": {
          "marginInlineStart": "{spacing.divider.inset}"
        }
      },
      {
        "orientation": "horizontal",
        "inset": "both",
        "css": {
          "marginInlineStart": "{spacing.divider.inset}",
          "marginInlineEnd": "{spacing.divider.inset}"
        }
      },
      {
        "orientation": "vertical",
        "inset": "start",
        "css": {
          "marginBlockStart": "{spacing.divider.inset}"
        }
      },
      {
        "orientation": "vertical",
        "inset": "both",
        "css": {
          "marginBlockStart": "{spacing.divider.inset}",
          "marginBlockEnd": "{spacing.divider.inset}"
        }
      }
    ],
    "defaultVariants": {
      "variant": "subtle",
      "orientation": "horizontal",
      "inset": "none"
    }
  },
  "drawer": {
    "className": "dsdd-drawer",
    "slots": [
      "capa",
      "velo",
      "posicion",
      "panel",
      "zona",
      "asa",
      "cabecera",
      "titulo",
      "cuerpo",
      "acciones"
    ],
    "base": {
      "capa": {
        "display": "contents"
      },
      "velo": {
        "position": "fixed",
        "inset": 0,
        "zIndex": "{zIndex.drawer.scrim.layer}",
        "bg": "{colors.drawer.scrim.bg.default}",
        "opacity": 1,
        "transitionProperty": "opacity, display",
        "transitionBehavior": "allow-discrete",
        "transitionDuration": "{durations.drawer.transition-duration}",
        "transitionTimingFunction": "{easings.drawer.transition-easing-enter}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        },
        "&[hidden]": {
          "display": "none"
        },
        "&[hidden], &[data-state=closed]": {
          "opacity": 0,
          "transitionTimingFunction": "{easings.drawer.transition-easing-exit}"
        },
        "@starting-style": {
          "opacity": 0
        }
      },
      "posicion": {
        "position": "fixed",
        "inset": 0,
        "zIndex": "{zIndex.drawer.layer}",
        "display": "flex",
        "alignItems": {
          "base": "flex-end",
          "md": "stretch"
        },
        "justifyContent": {
          "base": "center",
          "md": "flex-end"
        }
      },
      "panel": {
        "position": "relative",
        "display": "flex",
        "flexDirection": "column",
        "gap": "{spacing.drawer.gap}",
        "boxSizing": "border-box",
        "outline": "none",
        "bg": "{colors.drawer.bg.default}",
        "borderStyle": "solid",
        "borderWidth": "{borderWidths.drawer.border-width}",
        "borderColor": "{colors.drawer.border.default}",
        "boxShadow": "{shadows.drawer.shadow}",
        "width": {
          "base": "100%",
          "md": "{spacing.drawer.width}"
        },
        "maxWidth": {
          "base": "{spacing.drawer.width}",
          "md": "calc(100vw - {spacing.drawer.margin})"
        },
        "height": {
          "base": "auto",
          "md": "100dvh"
        },
        "maxHeight": {
          "base": "calc(100dvh - {spacing.drawer.margin})",
          "md": "none"
        },
        "borderStartStartRadius": "{radii.drawer.radius}",
        "borderStartEndRadius": {
          "base": "{radii.drawer.radius}",
          "md": 0
        },
        "borderEndStartRadius": {
          "base": 0,
          "md": "{radii.drawer.radius}"
        },
        "borderEndEndRadius": 0,
        "paddingTop": {
          "base": "{spacing.drawer.bottom.padding-top-without-handle}",
          "md": "{spacing.drawer.side.padding}"
        },
        "paddingInline": {
          "base": "{spacing.drawer.bottom.padding-horizontal}",
          "md": "{spacing.drawer.side.padding}"
        },
        "paddingBottom": {
          "base": "calc({spacing.drawer.bottom.padding-bottom} + env(safe-area-inset-bottom, 0px))",
          "md": "{spacing.drawer.side.padding}"
        },
        "--ds-drawer-desde": {
          "base": "translateY(100%)",
          "md": "translateX(100%)"
        },
        "[dir=rtl] &": {
          "--ds-drawer-desde": {
            "base": "translateY(100%)",
            "md": "translateX(-100%)"
          }
        },
        "transform": "none",
        "transitionProperty": "transform, display",
        "transitionBehavior": "allow-discrete",
        "transitionDuration": "{durations.drawer.transition-duration}",
        "transitionTimingFunction": "{easings.drawer.transition-easing-enter}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        },
        "&[hidden]": {
          "display": "none"
        },
        "&[hidden], &[data-state=closed]": {
          "transform": "var(--ds-drawer-desde)",
          "transitionTimingFunction": "{easings.drawer.transition-easing-exit}"
        },
        "@starting-style": {
          "transform": "var(--ds-drawer-desde)"
        },
        "&[data-arrastrando]": {
          "transitionProperty": "none"
        },
        "@media (forced-colors: active)": {
          "boxShadow": "none",
          "borderColor": "CanvasText"
        }
      },
      "zona": {
        "display": "flex",
        "flexDirection": "column",
        "gap": "{spacing.drawer.handle-gap}",
        "flexShrink": 0,
        "touchAction": {
          "base": "none",
          "md": "auto"
        }
      },
      "asa": {
        "display": {
          "base": "block",
          "md": "none"
        },
        "alignSelf": "center",
        "flexShrink": 0,
        "width": "{spacing.drawer.handle.width}",
        "height": "{spacing.drawer.handle.height}",
        "borderRadius": "{radii.drawer.handle.radius}",
        "bg": "{colors.drawer.handle.bg.default}"
      },
      "cabecera": {
        "display": "flex",
        "alignItems": "center",
        "gap": "{spacing.drawer.header-gap}"
      },
      "titulo": {
        "flex": "1 1 auto",
        "minWidth": 0,
        "margin": 0,
        "textStyle": "drawer.title.typography",
        "color": "{colors.drawer.title.text.default}",
        "overflowWrap": "anywhere"
      },
      "cuerpo": {
        "display": "flex",
        "flexDirection": "column",
        "flex": "1 1 auto",
        "minHeight": 0,
        "overflowY": "auto"
      },
      "acciones": {
        "display": "flex",
        "flexDirection": "column",
        "alignItems": "stretch",
        "gap": "{spacing.drawer.actions-gap}",
        "flexShrink": 0
      }
    },
    "variants": {
      "conAsa": {
        "true": {
          "panel": {
            "paddingTop": {
              "base": "{spacing.drawer.bottom.padding-top}",
              "md": "{spacing.drawer.side.padding}"
            }
          }
        }
      }
    },
    "defaultVariants": {
      "conAsa": false
    }
  },
  "empty-state": {
    "className": "dsdd-empty-state",
    "slots": [
      "root",
      "content",
      "indicator",
      "title",
      "description",
      "actions"
    ],
    "base": {
      "root": {
        "boxSizing": "border-box",
        "width": "100%",
        "marginInline": "auto",
        "textAlign": "center"
      },
      "content": {
        "display": "flex",
        "flexDirection": "column",
        "alignItems": "center"
      },
      "indicator": {
        "display": "flex",
        "alignItems": "center",
        "justifyContent": "center",
        "flexShrink": 0,
        "color": "{colors.empty-state.illustration.icon.default}",
        "--spot-accent": "{colors.empty-state.illustration.accent}",
        "& svg": {
          "flexShrink": 0
        }
      },
      "title": {
        "margin": 0,
        "color": "{colors.empty-state.title.text.default}"
      },
      "description": {
        "marginBottom": 0,
        "marginInline": 0,
        "color": "{colors.empty-state.description.text.default}"
      },
      "actions": {
        "display": "flex",
        "flexWrap": "wrap",
        "justifyContent": "center",
        "& > *": {
          "flexGrow": 1
        }
      }
    },
    "variants": {
      "size": {
        "sm": {
          "root": {
            "maxWidth": "{spacing.empty-state.size.sm.max-width}",
            "paddingBlock": "{spacing.empty-state.size.sm.padding-vertical}",
            "paddingInline": "{spacing.empty-state.size.sm.padding-horizontal}"
          },
          "indicator": {
            "width": "{spacing.empty-state.size.sm.illustration-size}",
            "height": "{spacing.empty-state.size.sm.illustration-size}",
            "marginBottom": "{spacing.empty-state.size.sm.illustration-gap}",
            "& svg": {
              "width": "{spacing.empty-state.size.sm.illustration-size}",
              "height": "{spacing.empty-state.size.sm.illustration-size}"
            }
          },
          "title": {
            "textStyle": "empty-state.size.sm.title-typography"
          },
          "description": {
            "textStyle": "empty-state.size.sm.description-typography",
            "marginTop": "{spacing.empty-state.size.sm.text-gap}"
          },
          "actions": {
            "gap": "{spacing.empty-state.size.sm.action-gap}",
            "marginTop": "{spacing.empty-state.size.sm.actions-gap}"
          }
        },
        "lg": {
          "root": {
            "maxWidth": "{spacing.empty-state.size.lg.max-width}",
            "paddingBlock": "{spacing.empty-state.size.lg.padding-vertical}",
            "paddingInline": "{spacing.empty-state.size.lg.padding-horizontal}"
          },
          "indicator": {
            "width": "{spacing.empty-state.size.lg.illustration-size}",
            "height": "{spacing.empty-state.size.lg.illustration-size}",
            "marginBottom": "{spacing.empty-state.size.lg.illustration-gap}",
            "& svg": {
              "width": "{spacing.empty-state.size.lg.illustration-size}",
              "height": "{spacing.empty-state.size.lg.illustration-size}"
            }
          },
          "title": {
            "textStyle": "empty-state.size.lg.title-typography"
          },
          "description": {
            "textStyle": "empty-state.size.lg.description-typography",
            "marginTop": "{spacing.empty-state.size.lg.text-gap}"
          },
          "actions": {
            "gap": "{spacing.empty-state.size.lg.action-gap}",
            "marginTop": "{spacing.empty-state.size.lg.actions-gap}"
          }
        }
      }
    },
    "defaultVariants": {
      "size": "lg"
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
        "tertiary-inverse": {
          "bg": "{colors.icon-button.tertiary-inverse.bg.default}",
          "color": "{colors.icon-button.tertiary-inverse.icon.default}",
          "borderColor": "{colors.icon-button.tertiary-inverse.border.default}",
          "outlineColor": "{colors.icon-button.tertiary-inverse.focus-ring}",
          "&:is(:hover, [data-hover]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.tertiary-inverse.bg.hover}",
            "color": "{colors.icon-button.tertiary-inverse.icon.hover}",
            "borderColor": "{colors.icon-button.tertiary-inverse.border.hover}"
          },
          "&:is(:active, [data-active]):not(:disabled, [data-disabled], [data-loading])": {
            "bg": "{colors.icon-button.tertiary-inverse.bg.active}",
            "color": "{colors.icon-button.tertiary-inverse.icon.active}",
            "borderColor": "{colors.icon-button.tertiary-inverse.border.active}"
          },
          "&:is(:disabled, [disabled], [data-disabled]):not([data-loading])": {
            "bg": "{colors.icon-button.tertiary-inverse.bg.disabled}",
            "color": "{colors.icon-button.tertiary-inverse.icon.disabled}",
            "borderColor": "{colors.icon-button.tertiary-inverse.border.disabled}"
          },
          "&[data-loading], &[data-loading]:is(:disabled, [disabled], [data-disabled])": {
            "bg": "{colors.icon-button.tertiary-inverse.bg.default}",
            "color": "{colors.icon-button.tertiary-inverse.icon.default}",
            "borderColor": "{colors.icon-button.tertiary-inverse.border.default}"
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
  "image": {
    "className": "dsdd-image",
    "slots": [
      "root",
      "img",
      "respaldo"
    ],
    "base": {
      "root": {
        "display": "block",
        "width": "100%",
        "overflow": "hidden",
        "borderRadius": "{radii.image.radius}",
        "bg": "{colors.image.placeholder.bg.default}"
      },
      "img": {
        "opacity": 0,
        "transitionProperty": "opacity",
        "transitionDuration": "{durations.image.fade-duration}",
        "transitionTimingFunction": "{easings.image.fade-easing}",
        "&[data-estado=cargada]": {
          "opacity": 1
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        }
      },
      "respaldo": {
        "color": "{colors.image.placeholder.icon.default}",
        "& svg": {
          "width": "{spacing.image.placeholder.icon-size}",
          "height": "{spacing.image.placeholder.icon-size}",
          "flexShrink": 0
        }
      }
    }
  },
  "link": {
    "className": "dsdd-link",
    "base": {
      "display": "inline-flex",
      "alignItems": "flex-start",
      "gap": "{spacing.link.gap}",
      "position": "relative",
      "verticalAlign": "top",
      "fontFamily": "{fonts.link.font-family}",
      "fontWeight": "{fontWeights.link.font-weight}",
      "lineHeight": "{lineHeights.link.line-height}",
      "color": "{colors.link.text.default}",
      "textDecoration": "none",
      "borderRadius": "{radii.link.radius}",
      "cursor": "pointer",
      "outline": "none",
      "transitionProperty": "color",
      "transitionDuration": "{durations.link.transition-duration}",
      "transitionTimingFunction": "{easings.link.transition-easing}",
      "@media (prefers-reduced-motion: reduce)": {
        "transitionProperty": "none"
      },
      "& [data-dsdd-link-texto]": {
        "textDecorationLine": "underline",
        "textDecorationColor": "currentColor",
        "textDecorationThickness": "{spacing.link.underline.width}",
        "textUnderlineOffset": "{spacing.link.underline.offset}"
      },
      "& [data-dsdd-link-icono]": {
        "display": "inline-flex",
        "alignItems": "center",
        "height": "1lh",
        "flexShrink": 0
      },
      "& svg": {
        "flexShrink": 0
      },
      "&::after": {
        "content": "\"\"",
        "position": "absolute",
        "left": "50%",
        "top": "50%",
        "transform": "translate(-50%, -50%)",
        "width": "100%",
        "height": "100%",
        "minWidth": "{spacing.spacing.24}",
        "minHeight": "{spacing.spacing.24}"
      },
      "_focusVisible": {
        "outlineStyle": "solid",
        "outlineWidth": "{borderWidths.link.focus-ring-width}",
        "outlineOffset": "{spacing.link.focus-ring-offset}",
        "outlineColor": "{colors.link.focus-ring}"
      },
      "&:is(:hover, [data-hover]):not([aria-disabled=true])": {
        "color": "{colors.link.text.hover}"
      },
      "&:is(:active, [data-active]):not([aria-disabled=true])": {
        "color": "{colors.link.text.active}"
      },
      "&[aria-disabled=true]": {
        "color": "{colors.link.text.disabled}",
        "cursor": "not-allowed"
      }
    },
    "variants": {
      "size": {
        "sm": {
          "fontSize": "{fontSizes.link.size.sm.font-size}",
          "& svg": {
            "width": "{spacing.link.size.sm.icon-size}",
            "height": "{spacing.link.size.sm.icon-size}"
          }
        },
        "md": {
          "fontSize": "{fontSizes.link.size.md.font-size}",
          "& svg": {
            "width": "{spacing.link.size.md.icon-size}",
            "height": "{spacing.link.size.md.icon-size}"
          }
        },
        "lg": {
          "fontSize": "{fontSizes.link.size.lg.font-size}",
          "& svg": {
            "width": "{spacing.link.size.lg.icon-size}",
            "height": "{spacing.link.size.lg.icon-size}"
          }
        }
      }
    },
    "defaultVariants": {
      "size": "md"
    }
  },
  "list-item": {
    "className": "dsdd-list-item",
    "slots": [
      "root",
      "fila",
      "inicio",
      "medio",
      "textos",
      "overline",
      "titulo",
      "descripcion",
      "final",
      "icono"
    ],
    "base": {
      "root": {
        "display": "block",
        "listStyleType": "none",
        "margin": 0,
        "padding": 0
      },
      "fila": {
        "display": "flex",
        "alignItems": "center",
        "width": "100%",
        "boxSizing": "border-box",
        "margin": 0,
        "border": 0,
        "textAlign": "start",
        "textDecoration": "none",
        "font": "inherit",
        "fontFamily": "{fonts.list-item.font-family}",
        "lineHeight": "{lineHeights.list-item.line-height}",
        "color": "{colors.list-item.text.default}",
        "bg": "{colors.list-item.bg.default}",
        "borderRadius": "{radii.list-item.radius}",
        "outline": "none",
        "appearance": "none",
        "cursor": "default",
        "transitionProperty": "background-color, color",
        "transitionDuration": "{durations.list-item.transition-duration}",
        "transitionTimingFunction": "{easings.list-item.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        },
        "&[data-pulsable]:not([data-disabled])": {
          "cursor": "pointer"
        },
        "&[data-pulsable]:not([data-disabled]):is(:hover, [data-hover])": {
          "bg": "{colors.list-item.bg.hover}",
          "color": "{colors.list-item.text.hover}"
        },
        "&[data-pulsable]:not([data-disabled]):is(:active, [data-active])": {
          "bg": "{colors.list-item.bg.active}",
          "color": "{colors.list-item.text.active}"
        },
        "&[data-disabled]": {
          "bg": "{colors.list-item.bg.disabled}",
          "color": "{colors.list-item.text.disabled}",
          "cursor": "not-allowed"
        },
        "&:is(a, button):focus-visible": {
          "outlineStyle": "solid",
          "outlineWidth": "{borderWidths.list-item.focus-ring-width}",
          "outlineColor": "{colors.list-item.focus-ring}",
          "outlineOffset": "calc({borderWidths.list-item.focus-ring-width} * -1)"
        },
        "&[data-con-control]:has(:focus-visible)": {
          "outlineStyle": "solid",
          "outlineWidth": "{borderWidths.list-item.focus-ring-width}",
          "outlineColor": "{colors.list-item.focus-ring}",
          "outlineOffset": "calc({borderWidths.list-item.focus-ring-width} * -1)"
        }
      },
      "inicio": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "flexShrink": 0,
        "color": "{colors.list-item.icon.default}",
        "[data-disabled] &": {
          "color": "{colors.list-item.icon.disabled}"
        }
      },
      "medio": {
        "display": "block",
        "flexShrink": 0
      },
      "textos": {
        "display": "flex",
        "flexDirection": "column",
        "flex": "1 1 auto",
        "minWidth": 0
      },
      "overline": {
        "display": "block",
        "fontWeight": "{fontWeights.list-item.overline-font-weight}",
        "color": "{colors.list-item.secondary.text.default}",
        "overflowWrap": "anywhere",
        "[data-disabled] &": {
          "color": "{colors.list-item.secondary.text.disabled}"
        }
      },
      "titulo": {
        "display": "block",
        "fontWeight": "{fontWeights.list-item.font-weight}",
        "overflowWrap": "anywhere"
      },
      "descripcion": {
        "display": "block",
        "fontWeight": "{fontWeights.list-item.secondary-font-weight}",
        "color": "{colors.list-item.secondary.text.default}",
        "overflowWrap": "anywhere",
        "[data-disabled] &": {
          "color": "{colors.list-item.secondary.text.disabled}"
        }
      },
      "final": {
        "display": "block",
        "flexShrink": 0,
        "textAlign": "end",
        "fontWeight": "{fontWeights.list-item.secondary-font-weight}",
        "color": "{colors.list-item.secondary.text.default}",
        "[data-disabled] &": {
          "color": "{colors.list-item.secondary.text.disabled}"
        }
      },
      "icono": {
        "display": "inline-flex",
        "flexShrink": 0,
        "color": "{colors.list-item.icon.default}",
        "[data-disabled] &": {
          "color": "{colors.list-item.icon.disabled}"
        }
      }
    },
    "variants": {
      "size": {
        "sm": {
          "fila": {
            "minHeight": "{spacing.list-item.size.sm.height}",
            "paddingInline": "{spacing.list-item.size.sm.padding-horizontal}",
            "paddingBlock": "{spacing.list-item.size.sm.padding-vertical}",
            "gap": "{spacing.list-item.size.sm.gap}"
          },
          "titulo": {
            "fontSize": "{fontSizes.list-item.size.sm.font-size}"
          },
          "overline": {
            "fontSize": "{fontSizes.list-item.size.sm.overline-font-size}"
          },
          "descripcion": {
            "fontSize": "{fontSizes.list-item.size.sm.secondary-font-size}"
          },
          "final": {
            "fontSize": "{fontSizes.list-item.size.sm.secondary-font-size}"
          },
          "inicio": {
            "& > svg": {
              "width": "{spacing.list-item.size.sm.icon}",
              "height": "{spacing.list-item.size.sm.icon}"
            }
          },
          "icono": {
            "& > svg": {
              "width": "{spacing.list-item.size.sm.icon}",
              "height": "{spacing.list-item.size.sm.icon}"
            }
          },
          "medio": {
            "width": "{spacing.list-item.size.sm.media}",
            "height": "{spacing.list-item.size.sm.media}"
          }
        },
        "md": {
          "fila": {
            "minHeight": "{spacing.list-item.size.md.height}",
            "paddingInline": "{spacing.list-item.size.md.padding-horizontal}",
            "paddingBlock": "{spacing.list-item.size.md.padding-vertical}",
            "gap": "{spacing.list-item.size.md.gap}"
          },
          "titulo": {
            "fontSize": "{fontSizes.list-item.size.md.font-size}"
          },
          "overline": {
            "fontSize": "{fontSizes.list-item.size.md.overline-font-size}"
          },
          "descripcion": {
            "fontSize": "{fontSizes.list-item.size.md.secondary-font-size}"
          },
          "final": {
            "fontSize": "{fontSizes.list-item.size.md.secondary-font-size}"
          },
          "inicio": {
            "& > svg": {
              "width": "{spacing.list-item.size.md.icon}",
              "height": "{spacing.list-item.size.md.icon}"
            }
          },
          "icono": {
            "& > svg": {
              "width": "{spacing.list-item.size.md.icon}",
              "height": "{spacing.list-item.size.md.icon}"
            }
          },
          "medio": {
            "width": "{spacing.list-item.size.md.media}",
            "height": "{spacing.list-item.size.md.media}"
          }
        },
        "lg": {
          "fila": {
            "minHeight": "{spacing.list-item.size.lg.height}",
            "paddingInline": "{spacing.list-item.size.lg.padding-horizontal}",
            "paddingBlock": "{spacing.list-item.size.lg.padding-vertical}",
            "gap": "{spacing.list-item.size.lg.gap}"
          },
          "titulo": {
            "fontSize": "{fontSizes.list-item.size.lg.font-size}"
          },
          "overline": {
            "fontSize": "{fontSizes.list-item.size.lg.overline-font-size}"
          },
          "descripcion": {
            "fontSize": "{fontSizes.list-item.size.lg.secondary-font-size}"
          },
          "final": {
            "fontSize": "{fontSizes.list-item.size.lg.secondary-font-size}"
          },
          "inicio": {
            "& > svg": {
              "width": "{spacing.list-item.size.lg.icon}",
              "height": "{spacing.list-item.size.lg.icon}"
            }
          },
          "icono": {
            "& > svg": {
              "width": "{spacing.list-item.size.lg.icon}",
              "height": "{spacing.list-item.size.lg.icon}"
            }
          },
          "medio": {
            "width": "{spacing.list-item.size.lg.media}",
            "height": "{spacing.list-item.size.lg.media}"
          }
        }
      }
    },
    "defaultVariants": {
      "size": "md"
    }
  },
  "modal": {
    "className": "dsdd-modal",
    "slots": [
      "capa",
      "velo",
      "posicion",
      "caja",
      "cabecera",
      "icono",
      "titulo",
      "cuerpo",
      "descripcion",
      "acciones"
    ],
    "base": {
      "capa": {
        "display": "contents"
      },
      "velo": {
        "position": "fixed",
        "inset": 0,
        "zIndex": "{zIndex.modal.scrim.layer}",
        "bg": "{colors.modal.scrim.bg.default}",
        "opacity": 1,
        "transitionProperty": "opacity, display",
        "transitionBehavior": "allow-discrete",
        "transitionDuration": "{durations.modal.transition-duration}",
        "transitionTimingFunction": "{easings.modal.transition-easing-enter}",
        "&[hidden], &[data-state=closed]": {
          "opacity": 0,
          "transitionTimingFunction": "{easings.modal.transition-easing-exit}"
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        },
        "&[hidden]": {
          "display": "none"
        },
        "@starting-style": {
          "opacity": 0
        }
      },
      "posicion": {
        "position": "fixed",
        "inset": 0,
        "zIndex": "{zIndex.modal.layer}",
        "display": "flex",
        "alignItems": "center",
        "justifyContent": "center",
        "padding": "{spacing.modal.margin}",
        "boxSizing": "border-box"
      },
      "caja": {
        "position": "relative",
        "display": "flex",
        "flexDirection": "column",
        "gap": "{spacing.modal.gap}",
        "boxSizing": "border-box",
        "width": "100%",
        "minWidth": "min({spacing.modal.min-width}, 100%)",
        "maxHeight": "100%",
        "padding": "{spacing.modal.padding}",
        "borderStyle": "solid",
        "borderWidth": "{borderWidths.modal.border-width}",
        "borderRadius": "{radii.modal.radius}",
        "boxShadow": "{shadows.modal.shadow}",
        "outline": "none",
        "opacity": 1,
        "transform": "none",
        "transitionProperty": "opacity, transform, display",
        "transitionBehavior": "allow-discrete",
        "transitionDuration": "{durations.modal.transition-duration}",
        "transitionTimingFunction": "{easings.modal.transition-easing-enter}",
        "&[hidden], &[data-state=closed]": {
          "opacity": 0,
          "transform": "translateY({spacing.modal.margin})",
          "transitionTimingFunction": "{easings.modal.transition-easing-exit}"
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        },
        "&[hidden]": {
          "display": "none"
        },
        "@starting-style": {
          "opacity": 0,
          "transform": "translateY({spacing.modal.margin})"
        },
        "@media (forced-colors: active)": {
          "boxShadow": "none",
          "borderColor": "CanvasText"
        }
      },
      "cabecera": {
        "display": "flex",
        "alignItems": "flex-start",
        "gap": "{spacing.modal.header-gap}",
        "flexShrink": 0
      },
      "icono": {
        "display": "inline-flex",
        "flexShrink": 0,
        "width": "{spacing.modal.icon-size}",
        "height": "{spacing.modal.icon-size}",
        "& svg": {
          "width": "{spacing.modal.icon-size}",
          "height": "{spacing.modal.icon-size}"
        }
      },
      "titulo": {
        "flex": "1 1 auto",
        "minWidth": 0,
        "margin": 0,
        "textStyle": "modal.title.typography",
        "color": "{colors.modal.title.text.default}",
        "overflowWrap": "anywhere",
        "alignSelf": "center"
      },
      "cuerpo": {
        "display": "flex",
        "flexDirection": "column",
        "gap": "{spacing.modal.gap}",
        "minHeight": 0,
        "overflowY": "auto"
      },
      "descripcion": {
        "margin": 0,
        "textStyle": "modal.description.typography",
        "color": "{colors.modal.description.text.default}",
        "overflowWrap": "anywhere"
      },
      "acciones": {
        "display": "flex",
        "flexDirection": {
          "base": "column-reverse",
          "sm": "row"
        },
        "alignItems": {
          "base": "stretch",
          "sm": "center"
        },
        "justifyContent": "flex-end",
        "gap": "{spacing.modal.actions-gap}",
        "flexShrink": 0
      }
    },
    "variants": {
      "variant": {
        "default": {
          "caja": {
            "bg": "{colors.modal.default.bg.default}",
            "borderColor": "{colors.modal.default.border.default}"
          },
          "cuerpo": {
            "color": "{colors.modal.default.text.default}"
          }
        },
        "info": {
          "caja": {
            "bg": "{colors.modal.info.bg.default}",
            "borderColor": "{colors.modal.info.border.default}"
          },
          "cuerpo": {
            "color": "{colors.modal.info.text.default}"
          },
          "icono": {
            "color": "{colors.modal.info.icon.default}"
          }
        },
        "success": {
          "caja": {
            "bg": "{colors.modal.success.bg.default}",
            "borderColor": "{colors.modal.success.border.default}"
          },
          "cuerpo": {
            "color": "{colors.modal.success.text.default}"
          },
          "icono": {
            "color": "{colors.modal.success.icon.default}"
          }
        },
        "warning": {
          "caja": {
            "bg": "{colors.modal.warning.bg.default}",
            "borderColor": "{colors.modal.warning.border.default}"
          },
          "cuerpo": {
            "color": "{colors.modal.warning.text.default}"
          },
          "icono": {
            "color": "{colors.modal.warning.icon.default}"
          }
        },
        "error": {
          "caja": {
            "bg": "{colors.modal.error.bg.default}",
            "borderColor": "{colors.modal.error.border.default}"
          },
          "cuerpo": {
            "color": "{colors.modal.error.text.default}"
          },
          "icono": {
            "color": "{colors.modal.error.icon.default}"
          }
        }
      },
      "size": {
        "sm": {
          "caja": {
            "maxWidth": "{spacing.modal.size.sm.max-width}"
          }
        },
        "md": {
          "caja": {
            "maxWidth": "{spacing.modal.size.md.max-width}"
          }
        },
        "lg": {
          "caja": {
            "maxWidth": "{spacing.modal.size.lg.max-width}"
          }
        }
      }
    },
    "defaultVariants": {
      "variant": "default",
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
  "pagination": {
    "className": "dsdd-pagination",
    "slots": [
      "root",
      "list",
      "cell",
      "item",
      "ellipsis",
      "pageText"
    ],
    "base": {
      "root": {
        "display": "block",
        "maxWidth": "100%"
      },
      "list": {
        "display": "flex",
        "alignItems": "center",
        "flexWrap": "wrap",
        "gap": "{spacing.pagination.gap}",
        "listStyle": "none",
        "margin": 0,
        "padding": 0,
        "fontFamily": "{fonts.pagination.font-family}",
        "fontWeight": "{fontWeights.pagination.font-weight}",
        "lineHeight": "{lineHeights.pagination.line-height}"
      },
      "cell": {
        "display": "flex",
        "alignItems": "center",
        "margin": 0,
        "padding": 0
      },
      "item": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "boxSizing": "border-box",
        "margin": 0,
        "fontFamily": "{fonts.pagination-item.font-family}",
        "fontWeight": "{fontWeights.pagination-item.font-weight}",
        "lineHeight": "{lineHeights.pagination-item.line-height}",
        "borderRadius": "{radii.pagination-item.radius}",
        "borderWidth": "{borderWidths.pagination-item.border-width}",
        "borderStyle": "solid",
        "cursor": "pointer",
        "appearance": "none",
        "userSelect": "none",
        "textDecoration": "none",
        "whiteSpace": "nowrap",
        "outline": "none",
        "fontVariantNumeric": "tabular-nums",
        "transitionProperty": "background-color, color, border-color",
        "transitionDuration": "{durations.pagination-item.transition-duration}",
        "transitionTimingFunction": "{easings.pagination-item.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        },
        "bg": "{colors.pagination-item.unselected.bg.default}",
        "color": "{colors.pagination-item.unselected.text.default}",
        "borderColor": "{colors.pagination-item.unselected.border.default}",
        "&:is(:hover, [data-hover]):not(:disabled, [aria-disabled=true], [data-disabled])": {
          "bg": "{colors.pagination-item.unselected.bg.hover}",
          "color": "{colors.pagination-item.unselected.text.hover}",
          "borderColor": "{colors.pagination-item.unselected.border.hover}"
        },
        "&:is(:active, [data-active]):not(:disabled, [aria-disabled=true], [data-disabled])": {
          "bg": "{colors.pagination-item.unselected.bg.active}",
          "color": "{colors.pagination-item.unselected.text.active}",
          "borderColor": "{colors.pagination-item.unselected.border.active}"
        },
        "&:is(:disabled, [aria-disabled=true], [data-disabled])": {
          "bg": "{colors.pagination-item.unselected.bg.disabled}",
          "color": "{colors.pagination-item.unselected.text.disabled}",
          "borderColor": "{colors.pagination-item.unselected.border.disabled}",
          "cursor": "not-allowed"
        },
        "&[aria-current=page]": {
          "bg": "{colors.pagination-item.selected.bg.default}",
          "color": "{colors.pagination-item.selected.text.default}",
          "borderColor": "{colors.pagination-item.selected.border.default}",
          "fontWeight": "{fontWeights.pagination-item.selected-font-weight}"
        },
        "&[aria-current=page]:is(:hover, [data-hover]):not(:disabled, [aria-disabled=true], [data-disabled])": {
          "bg": "{colors.pagination-item.selected.bg.hover}",
          "color": "{colors.pagination-item.selected.text.hover}",
          "borderColor": "{colors.pagination-item.selected.border.hover}"
        },
        "&[aria-current=page]:is(:active, [data-active]):not(:disabled, [aria-disabled=true], [data-disabled])": {
          "bg": "{colors.pagination-item.selected.bg.active}",
          "color": "{colors.pagination-item.selected.text.active}",
          "borderColor": "{colors.pagination-item.selected.border.active}"
        },
        "&[aria-current=page]:is(:disabled, [aria-disabled=true], [data-disabled])": {
          "bg": "{colors.pagination-item.selected.bg.disabled}",
          "color": "{colors.pagination-item.selected.text.disabled}",
          "borderColor": "{colors.pagination-item.selected.border.disabled}"
        },
        "_focusVisible": {
          "outlineStyle": "solid",
          "outlineWidth": "{spacing.pagination-item.focus-ring.width}",
          "outlineOffset": "{spacing.pagination-item.focus-ring.offset}",
          "outlineColor": "{colors.pagination-item.unselected.focus-ring}"
        },
        "&[aria-current=page]:focus-visible": {
          "outlineColor": "{colors.pagination-item.selected.focus-ring}"
        }
      },
      "ellipsis": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "color": "{colors.pagination.ellipsis.text.default}",
        "userSelect": "none"
      },
      "pageText": {
        "color": "{colors.pagination.current-page.text.default}",
        "whiteSpace": "nowrap"
      }
    },
    "variants": {
      "variant": {
        "numbered": {},
        "compact": {}
      },
      "size": {
        "sm": {
          "list": {
            "fontSize": "{fontSizes.pagination.size.sm.font-size}"
          },
          "item": {
            "minWidth": "{spacing.pagination-item.size.sm.min-width}",
            "height": "{spacing.pagination-item.size.sm.height}",
            "paddingInline": "{spacing.pagination-item.size.sm.padding-horizontal}",
            "fontSize": "{fontSizes.pagination-item.size.sm.font-size}"
          },
          "ellipsis": {
            "minWidth": "{spacing.pagination-item.size.sm.min-width}",
            "height": "{spacing.pagination-item.size.sm.height}"
          },
          "pageText": {
            "fontSize": "{fontSizes.pagination.size.sm.font-size}"
          }
        },
        "md": {
          "list": {
            "fontSize": "{fontSizes.pagination.size.md.font-size}"
          },
          "item": {
            "minWidth": "{spacing.pagination-item.size.md.min-width}",
            "height": "{spacing.pagination-item.size.md.height}",
            "paddingInline": "{spacing.pagination-item.size.md.padding-horizontal}",
            "fontSize": "{fontSizes.pagination-item.size.md.font-size}"
          },
          "ellipsis": {
            "minWidth": "{spacing.pagination-item.size.md.min-width}",
            "height": "{spacing.pagination-item.size.md.height}"
          },
          "pageText": {
            "fontSize": "{fontSizes.pagination.size.md.font-size}"
          }
        }
      },
      "fullWidth": {
        "true": {
          "root": {
            "width": "100%"
          },
          "list": {
            "width": "100%",
            "& > [data-dsdd-pagination-prev]": {
              "marginInlineEnd": "auto"
            },
            "& > [data-dsdd-pagination-next]": {
              "marginInlineStart": "auto"
            }
          }
        },
        "false": {
          "root": {
            "width": "fit-content"
          }
        }
      }
    },
    "defaultVariants": {
      "variant": "numbered",
      "size": "md",
      "fullWidth": false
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
        "display": "inline-block",
        "marginBottom": "{spacing.select.label-gap}",
        "fontSize": "{fontSizes.select.label-font-size}",
        "fontWeight": "{fontWeights.select.label-font-weight}",
        "color": "{colors.select.label.text.default}",
        "[data-dsdd-select][data-disabled] &": {
          "color": "{colors.select.label.text.disabled}"
        }
      },
      "indicador": {
        "display": "inline",
        "marginInlineStart": "0.25em",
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
        "[data-placeholder-shown] &": {
          "color": "{colors.select.value_.text.placeholder}"
        },
        "[data-dsdd-select][data-readonly]:not([data-disabled]) [data-placeholder-shown] &": {
          "color": "{colors.select.value_.text.placeholder-read-only}"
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
        },
        "[data-disabled] &": {
          "color": "{colors.select-option.check.icon-disabled}"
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
        "[data-invalid][data-active]:not([data-disabled]):not([data-state=checked]) &": {
          "borderColor": "{colors.selection-card-option.unselected-invalid.indicator.active}"
        },
        "[data-state=checked][data-invalid]:not([data-disabled]) &": {
          "borderColor": "{colors.selection-card-option.selected-invalid.indicator.default}"
        },
        "[data-state=checked][data-invalid][data-hover]:not([data-disabled]) &": {
          "borderColor": "{colors.selection-card-option.selected-invalid.indicator.hover}"
        },
        "[data-state=checked][data-invalid][data-active]:not([data-disabled]) &": {
          "borderColor": "{colors.selection-card-option.selected-invalid.indicator.active}"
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
        "[data-state=checked][data-invalid][data-active]:not([data-disabled]) &": {
          "backgroundColor": "{colors.selection-card-option.selected-invalid.dot.active}"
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
        "flexShrink": 0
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
        "color": "{colors.stepper-step.description.text.default}",
        "fontWeight": "{fontWeights.stepper-step.description-font-weight}"
      }
    },
    "variants": {
      "orientation": {
        "horizontal": {
          "container": {
            "flexDirection": "row",
            "columnGap": "{spacing.stepper.gap.horizontal}"
          },
          "item": {
            "flexDirection": "column",
            "alignItems": "flex-start",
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
            "marginInlineStart": "{spacing.stepper.gap.horizontal}",
            "minWidth": 0
          },
          "progress": {
            "height": "100%",
            "top": 0,
            "insetInlineStart": 0
          },
          "progressDot": {
            "top": "50%",
            "transform": "translateY(-50%)"
          },
          "text": {
            "textAlign": "start",
            "maxWidth": "100%",
            "overflowWrap": "break-word"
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
            "alignItems": "center",
            "alignSelf": "stretch"
          },
          "connector": {
            "flex": "1 1 auto",
            "width": "{borderWidths.stepper-step.connector-width}",
            "minHeight": "{spacing.stepper.gap.vertical}",
            "marginBlock": "{spacing.stepper-step.connector-gap}"
          },
          "progress": {
            "width": "100%",
            "top": 0,
            "insetInlineStart": 0
          },
          "progressDot": {
            "left": "50%",
            "transform": "translateX(-50%)"
          },
          "text": {
            "textAlign": "start"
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
            "color": "{colors.stepper-step.current.label.text.default}",
            "fontWeight": "{fontWeights.stepper-step.current-font-weight}"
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
          },
          "progressDot": {
            "insetInlineEnd": "calc({spacing.stepper-step.size.sm.progress-dot} / -2)"
          }
        }
      },
      {
        "orientation": "vertical",
        "size": "sm",
        "css": {
          "text": {
            "marginInlineStart": "{spacing.stepper-step.size.sm.gap}",
            "paddingTop": "{spacing.stepper-step.size.sm.content-offset}",
            "paddingBottom": "{spacing.stepper.gap.vertical}"
          },
          "progressDot": {
            "bottom": "calc({spacing.stepper-step.size.sm.progress-dot} / -2)"
          }
        }
      },
      {
        "orientation": "horizontal",
        "size": "md",
        "css": {
          "text": {
            "marginTop": "{spacing.stepper-step.size.md.gap}"
          },
          "progressDot": {
            "insetInlineEnd": "calc({spacing.stepper-step.size.md.progress-dot} / -2)"
          }
        }
      },
      {
        "orientation": "vertical",
        "size": "md",
        "css": {
          "text": {
            "marginInlineStart": "{spacing.stepper-step.size.md.gap}",
            "paddingTop": "{spacing.stepper-step.size.md.content-offset}",
            "paddingBottom": "{spacing.stepper.gap.vertical}"
          },
          "progressDot": {
            "bottom": "calc({spacing.stepper-step.size.md.progress-dot} / -2)"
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
          "textos": {
            "paddingTop": "{spacing.switch.size.sm.content-offset}"
          },
          "label": {
            "fontSize": "{fontSizes.switch.size.sm.font-size}"
          },
          "carril": {
            "width": "{spacing.switch.size.sm.width}",
            "height": "{spacing.switch.size.sm.height}",
            "marginBlock": "max(0px, calc((24px - {spacing.switch.size.sm.height}) / 2))"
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
          "textos": {
            "paddingTop": "{spacing.switch.size.md.content-offset}"
          },
          "label": {
            "fontSize": "{fontSizes.switch.size.md.font-size}"
          },
          "carril": {
            "width": "{spacing.switch.size.md.width}",
            "height": "{spacing.switch.size.md.height}",
            "marginBlock": "max(0px, calc((24px - {spacing.switch.size.md.height}) / 2))"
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
          "textos": {
            "paddingTop": "{spacing.switch.size.lg.content-offset}"
          },
          "label": {
            "fontSize": "{fontSizes.switch.size.lg.font-size}"
          },
          "carril": {
            "width": "{spacing.switch.size.lg.width}",
            "height": "{spacing.switch.size.lg.height}",
            "marginBlock": "max(0px, calc((24px - {spacing.switch.size.lg.height}) / 2))"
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
  "table": {
    "className": "dsdd-table",
    "slots": [
      "root",
      "scroll",
      "table",
      "caption",
      "title",
      "description",
      "headerCell",
      "sortButton",
      "sortIcon",
      "row",
      "cell",
      "selectCell",
      "main",
      "secondary",
      "check",
      "actions",
      "empty",
      "footer",
      "range",
      "oculto"
    ],
    "base": {
      "root": {
        "display": "flex",
        "flexDirection": "column",
        "gap": "{spacing.table.gap}",
        "width": "100%",
        "minWidth": 0,
        "fontFamily": "{fonts.table.font-family}",
        "fontWeight": "{fontWeights.table.font-weight}",
        "lineHeight": "{lineHeights.table.line-height}"
      },
      "scroll": {
        "width": "100%",
        "minWidth": 0,
        "outline": "none",
        "_focusVisible": {
          "outlineStyle": "solid",
          "outlineWidth": "{borderWidths.table-header-cell.focus-ring-width}",
          "outlineColor": "{colors.table-header-cell.focus-ring}"
        }
      },
      "table": {
        "width": "100%",
        "borderCollapse": "separate",
        "borderSpacing": 0,
        "bg": "{colors.table.bg.default}",
        "textAlign": "start"
      },
      "caption": {
        "captionSide": "top",
        "textAlign": "start",
        "paddingBottom": "{spacing.table.gap}"
      },
      "title": {
        "display": "block",
        "fontSize": "{fontSizes.table.caption.font-size}",
        "fontWeight": "{fontWeights.table.caption.font-weight}",
        "color": "{colors.table.caption.text.default}"
      },
      "description": {
        "display": "block",
        "marginTop": "{spacing.table.caption.gap}",
        "fontSize": "{fontSizes.table.description.font-size}",
        "fontWeight": "{fontWeights.table.font-weight}",
        "color": "{colors.table.description.text.default}"
      },
      "headerCell": {
        "bg": "{colors.table-header-cell.bg.default}",
        "color": "{colors.table-header-cell.text.default}",
        "borderColor": "{colors.table-header-cell.border.default}",
        "& [data-dsdd-table-sort-icon]": {
          "color": "{colors.table-header-cell.icon.default}"
        },
        "fontFamily": "{fonts.table-header-cell.font-family}",
        "fontWeight": "{fontWeights.table-header-cell.font-weight}",
        "lineHeight": "{lineHeights.table-header-cell.line-height}",
        "textAlign": "start",
        "verticalAlign": "middle",
        "paddingBlock": 0,
        "borderBottomStyle": "solid",
        "borderBottomWidth": "{borderWidths.table.header.border-width}",
        "borderBottomColor": "{colors.table.header.border.default}",
        "borderRadius": "{radii.table-header-cell.radius}",
        "&[data-align=end]": {
          "textAlign": "end"
        },
        "&[data-sortable]": {
          "paddingInline": "0 !important"
        },
        "[data-sticky] &": {
          "position": "sticky",
          "top": 0,
          "zIndex": "{zIndex.table.header.layer}"
        }
      },
      "sortButton": {
        "display": "flex",
        "alignItems": "center",
        "gap": "{spacing.table-header-cell.gap}",
        "width": "100%",
        "height": "100%",
        "margin": 0,
        "borderWidth": 0,
        "font": "inherit",
        "textAlign": "inherit",
        "cursor": "pointer",
        "appearance": "none",
        "outline": "none",
        "transitionProperty": "background-color, color",
        "transitionDuration": "{durations.table-header-cell.transition-duration}",
        "transitionTimingFunction": "{easings.table-header-cell.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        },
        "bg": "{colors.table-header-cell.bg.default}",
        "color": "{colors.table-header-cell.text.default}",
        "borderColor": "{colors.table-header-cell.border.default}",
        "& [data-dsdd-table-sort-icon]": {
          "color": "{colors.table-header-cell.icon.default}"
        },
        "[data-align=end] > &": {
          "justifyContent": "flex-end"
        },
        "&:is(:hover, [data-hover]):not(:disabled, [data-disabled])": {
          "bg": "{colors.table-header-cell.bg.hover}",
          "color": "{colors.table-header-cell.text.hover}",
          "borderColor": "{colors.table-header-cell.border.hover}",
          "& [data-dsdd-table-sort-icon]": {
            "color": "{colors.table-header-cell.icon.hover}"
          }
        },
        "&:is(:active, [data-active]):not(:disabled, [data-disabled])": {
          "bg": "{colors.table-header-cell.bg.active}",
          "color": "{colors.table-header-cell.text.active}",
          "borderColor": "{colors.table-header-cell.border.active}",
          "& [data-dsdd-table-sort-icon]": {
            "color": "{colors.table-header-cell.icon.active}"
          }
        },
        "&:is(:disabled, [data-disabled])": {
          "bg": "{colors.table-header-cell.bg.disabled}",
          "color": "{colors.table-header-cell.text.disabled}",
          "borderColor": "{colors.table-header-cell.border.disabled}",
          "& [data-dsdd-table-sort-icon]": {
            "color": "{colors.table-header-cell.icon.disabled}"
          },
          "cursor": "not-allowed"
        },
        "_focusVisible": {
          "outlineStyle": "solid",
          "outlineWidth": "{borderWidths.table-header-cell.focus-ring-width}",
          "outlineColor": "{colors.table-header-cell.focus-ring}",
          "outlineOffset": "{spacing.table-header-cell.focus-ring-offset}"
        }
      },
      "sortIcon": {
        "display": "inline-flex",
        "flexShrink": 0,
        "& svg": {
          "width": "100%",
          "height": "100%"
        }
      },
      "row": {
        "bg": "{colors.table-row.default.bg.default}",
        "color": "{colors.table-row.default.text.default}",
        "& > td, & > th": {
          "borderBottomColor": "{colors.table-row.default.border.default}"
        },
        "transitionProperty": "background-color",
        "transitionDuration": "{durations.table-row.transition-duration}",
        "transitionTimingFunction": "{easings.table-row.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        },
        "[data-dsdd-table]:not([data-striped]) &:is(:hover, [data-hover]):not([data-selected], [data-dsdd-table-empty-row])": {
          "bg": "{colors.table-row.default.bg.hover}",
          "color": "{colors.table-row.default.text.hover}",
          "& > td, & > th": {
            "borderBottomColor": "{colors.table-row.default.border.hover}"
          }
        },
        "&[data-selected]": {
          "bg": "{colors.table-row.selected.bg.default}",
          "color": "{colors.table-row.selected.text.default}",
          "& > td, & > th": {
            "borderBottomColor": "{colors.table-row.selected.border.default}"
          }
        },
        "&[data-selected] > :first-child": {
          "boxShadow": "inset {spacing.table-row.indicator-width} 0 0 0 {colors.table-row.indicator.default}"
        }
      },
      "cell": {
        "fontFamily": "{fonts.table-row.font-family}",
        "fontWeight": "{fontWeights.table-row.font-weight}",
        "lineHeight": "{lineHeights.table-row.line-height}",
        "color": "inherit",
        "textAlign": "start",
        "verticalAlign": "top",
        "borderBottomStyle": "solid",
        "borderBottomWidth": "{borderWidths.table-row.border-width}",
        "&[data-align=end]": {
          "textAlign": "end",
          "fontVariantNumeric": "tabular-nums"
        },
        "&[data-compact]": {
          "whiteSpace": "nowrap"
        },
        "&[scope=row]": {
          "fontWeight": "{fontWeights.table-row.emphasis-font-weight}"
        },
        "&[data-con-acciones]": {
          "paddingBlock": "{spacing.table-row.actions.padding-vertical}"
        }
      },
      "selectCell": {
        "width": "1%",
        "verticalAlign": "middle"
      },
      "main": {
        "display": "block",
        "fontWeight": "{fontWeights.table-row.emphasis-font-weight}"
      },
      "secondary": {
        "display": "block",
        "marginTop": "{spacing.table-row.description-gap}",
        "color": "{colors.table-row.description.text.default}"
      },
      "check": {
        "display": "inline-flex",
        "verticalAlign": "middle",
        "&[data-incluido]": {
          "color": "{colors.table-row.included.icon.default}"
        },
        "&[data-excluido]": {
          "color": "{colors.table-row.excluded.icon.default}"
        },
        "& svg": {
          "width": "100%",
          "height": "100%"
        }
      },
      "actions": {
        "display": "inline-flex",
        "gap": "{spacing.table-header-cell.gap}",
        "verticalAlign": "middle"
      },
      "empty": {
        "textAlign": "center !important",
        "paddingBlock": "{spacing.table.empty-message.padding-vertical} !important",
        "fontSize": "{fontSizes.table.empty-message.font-size}",
        "color": "{colors.table.empty-message.text.default}"
      },
      "footer": {
        "display": "flex",
        "alignItems": "center",
        "justifyContent": "space-between",
        "flexWrap": "wrap",
        "gap": "{spacing.table.footer.gap}"
      },
      "range": {
        "fontSize": "{fontSizes.table.range.font-size}",
        "color": "{colors.table.range.text.default}",
        "fontVariantNumeric": "tabular-nums"
      },
      "oculto": {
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
    },
    "variants": {
      "size": {
        "sm": {
          "headerCell": {
            "height": "{spacing.table-header-cell.size.sm.height}",
            "fontSize": "{fontSizes.table-header-cell.size.sm.font-size}",
            "paddingInline": "{spacing.table.size.sm.padding-horizontal}",
            "&[data-compact]": {
              "paddingInline": "{spacing.table.size.sm.padding-horizontal-compact}"
            }
          },
          "sortButton": {
            "minHeight": "{spacing.table-header-cell.size.sm.height}",
            "paddingInline": "{spacing.table.size.sm.padding-horizontal}",
            "[data-compact] > &": {
              "paddingInline": "{spacing.table.size.sm.padding-horizontal-compact}"
            }
          },
          "sortIcon": {
            "width": "{spacing.table-header-cell.size.sm.icon-size}",
            "height": "{spacing.table-header-cell.size.sm.icon-size}"
          },
          "row": {
            "height": "{spacing.table-row.size.sm.height}"
          },
          "cell": {
            "fontSize": "{fontSizes.table-row.size.sm.font-size}",
            "paddingBlock": "{spacing.table-row.size.sm.padding-vertical}",
            "paddingInline": "{spacing.table.size.sm.padding-horizontal}",
            "&[data-compact]": {
              "paddingInline": "{spacing.table.size.sm.padding-horizontal-compact}"
            }
          },
          "secondary": {
            "fontSize": "{fontSizes.table-row.size.sm.secondary-font-size}"
          },
          "check": {
            "width": "{spacing.table-row.size.sm.icon-size}",
            "height": "{spacing.table-row.size.sm.icon-size}"
          }
        },
        "md": {
          "headerCell": {
            "height": "{spacing.table-header-cell.size.md.height}",
            "fontSize": "{fontSizes.table-header-cell.size.md.font-size}",
            "paddingInline": "{spacing.table.size.md.padding-horizontal}",
            "&[data-compact]": {
              "paddingInline": "{spacing.table.size.md.padding-horizontal-compact}"
            }
          },
          "sortButton": {
            "minHeight": "{spacing.table-header-cell.size.md.height}",
            "paddingInline": "{spacing.table.size.md.padding-horizontal}",
            "[data-compact] > &": {
              "paddingInline": "{spacing.table.size.md.padding-horizontal-compact}"
            }
          },
          "sortIcon": {
            "width": "{spacing.table-header-cell.size.md.icon-size}",
            "height": "{spacing.table-header-cell.size.md.icon-size}"
          },
          "row": {
            "height": "{spacing.table-row.size.md.height}"
          },
          "cell": {
            "fontSize": "{fontSizes.table-row.size.md.font-size}",
            "paddingBlock": "{spacing.table-row.size.md.padding-vertical}",
            "paddingInline": "{spacing.table.size.md.padding-horizontal}",
            "&[data-compact]": {
              "paddingInline": "{spacing.table.size.md.padding-horizontal-compact}"
            }
          },
          "secondary": {
            "fontSize": "{fontSizes.table-row.size.md.secondary-font-size}"
          },
          "check": {
            "width": "{spacing.table-row.size.md.icon-size}",
            "height": "{spacing.table-row.size.md.icon-size}"
          }
        }
      },
      "striped": {
        "true": {
          "row": {
            "&:nth-of-type(even):not([data-selected])": {
              "bg": "{colors.table-row.striped.bg.default}",
              "color": "{colors.table-row.striped.text.default}",
              "& > td, & > th": {
                "borderBottomColor": "{colors.table-row.striped.border.default}"
              }
            }
          }
        },
        "false": {}
      },
      "mobileLayout": {
        "stacked": {
          "table": {
            "smDown": {
              "display": "block",
              "& > thead, & > tbody, & > tbody > tr, & > thead > tr": {
                "display": "block"
              }
            }
          },
          "headerCell": {
            "smDown": {
              "display": "inline-block",
              "height": "auto",
              "borderBottomWidth": 0,
              "&:not([data-sortable], [data-dsdd-table-select-all])": {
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
          },
          "row": {
            "smDown": {
              "display": "flex !important",
              "flexDirection": "column",
              "gap": "{spacing.table.stacked.gap}",
              "padding": "{spacing.table.stacked.padding}",
              "height": "auto",
              "borderBottomStyle": "solid",
              "borderBottomWidth": "{borderWidths.table-row.border-width}",
              "borderBottomColor": "{colors.table-row.default.border.default}"
            }
          },
          "cell": {
            "smDown": {
              "display": "flex",
              "flexDirection": "column",
              "gap": "{spacing.table.stacked.pair-gap}",
              "padding": "0 !important",
              "borderBottomWidth": 0,
              "textAlign": "start !important",
              "&[data-label]::before": {
                "content": "attr(data-label)",
                "color": "{colors.table.stacked.label.text.default}",
                "fontWeight": "{fontWeights.table-row.font-weight}"
              }
            }
          },
          "empty": {
            "smDown": {
              "display": "block"
            }
          }
        },
        "scroll": {
          "scroll": {
            "overflowX": "auto"
          },
          "table": {
            "smDown": {
              "width": "max-content",
              "minWidth": "100%"
            }
          },
          "headerCell": {
            "smDown": {
              "&:first-of-type": {
                "position": "sticky",
                "left": 0,
                "zIndex": "{zIndex.table.header.layer}"
              }
            }
          },
          "cell": {
            "smDown": {
              "&:first-child": {
                "position": "sticky",
                "left": 0,
                "bg": "{colors.table.bg.default}"
              }
            }
          }
        }
      }
    },
    "defaultVariants": {
      "size": "md",
      "striped": false,
      "mobileLayout": "stacked"
    }
  },
  "tabs": {
    "className": "dsdd-tabs",
    "slots": [
      "root",
      "list",
      "trigger",
      "label",
      "indicator",
      "panel"
    ],
    "base": {
      "root": {
        "display": "block",
        "minWidth": 0,
        "maxWidth": "100%"
      },
      "list": {
        "display": "flex",
        "position": "relative",
        "gap": "{spacing.tabs.gap}",
        "overflowX": "auto",
        "overflowY": "hidden",
        "scrollbarWidth": "none",
        "&::-webkit-scrollbar": {
          "display": "none"
        },
        "boxShadow": "inset 0 calc(0px - {borderWidths.tabs.border-width}) 0 0 {colors.tabs.border}",
        "--dsdd-tabs-scroll-duration": "{durations.tabs.scroll-duration}",
        "--dsdd-tabs-scroll-easing": "{easings.tabs.scroll-easing}",
        "&:has([role=tab][aria-selected=true]:hover) > [data-scope=tabs][data-part=indicator]": {
          "bg": "{colors.tab.selected.indicator.hover}"
        },
        "&:has([role=tab][aria-selected=true]:active) > [data-scope=tabs][data-part=indicator]": {
          "bg": "{colors.tab.selected.indicator.active}"
        }
      },
      "trigger": {
        "display": "inline-flex",
        "alignItems": "center",
        "justifyContent": "center",
        "gap": "{spacing.tab.gap}",
        "flexShrink": 0,
        "minHeight": "{spacing.tab.height}",
        "paddingInline": "{spacing.tab.padding-horizontal}",
        "paddingBlock": 0,
        "margin": 0,
        "borderWidth": 0,
        "fontFamily": "{fonts.tab.font-family}",
        "fontSize": "{fontSizes.tab.font-size}",
        "fontWeight": "{fontWeights.tab.font-weight}",
        "lineHeight": "{lineHeights.tab.line-height}",
        "whiteSpace": "nowrap",
        "cursor": "pointer",
        "appearance": "none",
        "userSelect": "none",
        "position": "relative",
        "outline": "none",
        "textDecoration": "none",
        "transitionProperty": "background-color, color",
        "transitionDuration": "{durations.tab.transition-duration}",
        "transitionTimingFunction": "{easings.tab.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        },
        "bg": "{colors.tab.unselected.bg.default}",
        "color": "{colors.tab.unselected.text.default}",
        "&:is(:hover, [data-hover])": {
          "bg": "{colors.tab.unselected.bg.hover}",
          "color": "{colors.tab.unselected.text.hover}"
        },
        "&:is(:active, [data-active])": {
          "bg": "{colors.tab.unselected.bg.active}",
          "color": "{colors.tab.unselected.text.active}"
        },
        "&[aria-selected=true]": {
          "bg": "{colors.tab.selected.bg.default}",
          "color": "{colors.tab.selected.text.default}"
        },
        "&[aria-selected=true]:is(:hover, [data-hover])": {
          "bg": "{colors.tab.selected.bg.hover}",
          "color": "{colors.tab.selected.text.hover}"
        },
        "&[aria-selected=true]:is(:active, [data-active])": {
          "bg": "{colors.tab.selected.bg.active}",
          "color": "{colors.tab.selected.text.active}"
        },
        "_focusVisible": {
          "outlineStyle": "solid",
          "outlineWidth": "{spacing.tab.focus-ring.width}",
          "outlineOffset": "calc(0px - {spacing.tab.focus-ring.offset})",
          "outlineColor": "{colors.tab.unselected.focus-ring}"
        },
        "&[aria-selected=true]:focus-visible": {
          "outlineColor": "{colors.tab.selected.focus-ring}"
        }
      },
      "label": {
        "display": "inline-block"
      },
      "indicator": {
        "bottom": 0,
        "width": "var(--width)",
        "height": "{spacing.tab.indicator-height}",
        "bg": "{colors.tab.selected.indicator.default}",
        "pointerEvents": "none",
        "--transition-duration": "{durations.tab.transition-duration}",
        "--transition-timing-function": "{easings.tab.transition-easing}",
        "@media (prefers-reduced-motion: reduce)": {
          "--transition-duration": "0ms"
        }
      },
      "panel": {
        "outline": "none",
        "_focusVisible": {
          "outlineStyle": "solid",
          "outlineWidth": "{spacing.tab.focus-ring.width}",
          "outlineOffset": "{spacing.tab.focus-ring.offset}",
          "outlineColor": "{colors.tab.unselected.focus-ring}"
        }
      }
    },
    "variants": {
      "fullWidth": {
        "true": {
          "trigger": {
            "flex": "1 1 0",
            "minWidth": "max-content",
            "[data-dsdd-midiendo] > &, [data-dsdd-sin-reparto] > &": {
              "flex": "0 0 auto"
            }
          }
        },
        "false": {
          "trigger": {
            "flex": "0 0 auto"
          }
        }
      }
    },
    "defaultVariants": {
      "fullWidth": false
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
        "display": "inline-block",
        "marginBottom": "{spacing.text-area.label-gap}",
        "fontSize": "{fontSizes.text-area.label-font-size}",
        "fontWeight": "{fontWeights.text-area.label-font-weight}",
        "color": "{colors.text-area.label.text.default}",
        "[data-dsdd-area][data-disabled] &": {
          "color": "{colors.text-area.label.text.disabled}"
        }
      },
      "indicador": {
        "display": "inline",
        "marginInlineStart": "0.25em",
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
        "[data-dsdd-area][data-readonly] &::placeholder": {
          "color": "{colors.text-area.value_.text.placeholder-read-only}"
        },
        "[data-dsdd-area][data-disabled] &::placeholder": {
          "color": "{colors.text-area.value_.text.disabled}"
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
        "display": "inline-block",
        "marginBottom": "{spacing.text-field.label-gap}",
        "fontSize": "{fontSizes.text-field.label-font-size}",
        "fontWeight": "{fontWeights.text-field.label-font-weight}",
        "color": "{colors.text-field.label.text.default}",
        "[data-dsdd-campo][data-disabled] &": {
          "color": "{colors.text-field.label.text.disabled}"
        }
      },
      "indicador": {
        "display": "inline",
        "marginInlineStart": "0.25em",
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
        "[data-dsdd-campo][data-readonly] &::placeholder": {
          "color": "{colors.text-field.value_.text.placeholder-read-only}"
        },
        "[data-dsdd-campo][data-disabled] &::placeholder": {
          "color": "{colors.text-field.value_.text.disabled}"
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
  "toast": {
    "className": "dsdd-toast",
    "slots": [
      "region",
      "raiz",
      "icono",
      "textos",
      "titulo",
      "mensaje"
    ],
    "base": {
      "region": {
        "--ds-toast-borde": "{spacing.toast.edge-offset}",
        "--ds-toast-capa": "{zIndex.toast.layer}",
        "insetInlineStart": {
          "base": "var(--ds-toast-borde)",
          "sm": "auto"
        }
      },
      "raiz": {
        "display": "flex",
        "alignItems": "flex-start",
        "gap": "{spacing.toast.gap}",
        "boxSizing": "border-box",
        "width": {
          "base": "100%",
          "sm": "auto"
        },
        "minWidth": {
          "sm": "{spacing.toast.min-width}"
        },
        "maxWidth": {
          "sm": "{spacing.toast.max-width}"
        },
        "paddingInline": "{spacing.toast.padding-horizontal}",
        "paddingBlock": "{spacing.toast.padding-vertical}",
        "borderStyle": "solid",
        "borderWidth": "{borderWidths.toast.border-width}",
        "borderRadius": "{radii.toast.radius}",
        "boxShadow": "{shadows.toast.shadow}",
        "fontFamily": "{fonts.toast.font-family}",
        "fontSize": "{fontSizes.toast.font-size}",
        "fontWeight": "{fontWeights.toast.font-weight}",
        "lineHeight": "{lineHeights.toast.line-height}",
        "outline": "none",
        "opacity": 0,
        "transitionProperty": "opacity",
        "transitionDuration": "{durations.toast.transition-duration}",
        "transitionTimingFunction": "{easings.toast.transition-easing}",
        "&[data-mounted][data-state=open]": {
          "opacity": 1
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        }
      },
      "icono": {
        "display": "inline-flex",
        "flexShrink": 0,
        "& svg": {
          "width": "{spacing.toast.icon-size}",
          "height": "{spacing.toast.icon-size}"
        }
      },
      "textos": {
        "display": "flex",
        "flexDirection": "column",
        "flex": "1 1 auto",
        "minWidth": 0,
        "gap": "{spacing.toast.content-gap}",
        "paddingTop": "{spacing.toast.content-offset}"
      },
      "titulo": {
        "fontFamily": "{fonts.toast.title.font-family}",
        "fontSize": "{fontSizes.toast.title.font-size}",
        "fontWeight": "{fontWeights.toast.title.font-weight}",
        "lineHeight": "{lineHeights.toast.title.line-height}",
        "color": "{colors.toast.title.text.default}"
      },
      "mensaje": {
        "overflowWrap": "break-word"
      }
    },
    "variants": {
      "variant": {
        "info": {
          "raiz": {
            "bg": "{colors.toast.info.bg.default}",
            "borderColor": "{colors.toast.info.border.default}"
          },
          "icono": {
            "color": "{colors.toast.info.icon.default}"
          },
          "mensaje": {
            "color": "{colors.toast.info.text.default}"
          }
        },
        "success": {
          "raiz": {
            "bg": "{colors.toast.success.bg.default}",
            "borderColor": "{colors.toast.success.border.default}"
          },
          "icono": {
            "color": "{colors.toast.success.icon.default}"
          },
          "mensaje": {
            "color": "{colors.toast.success.text.default}"
          }
        },
        "error": {
          "raiz": {
            "bg": "{colors.toast.error.bg.default}",
            "borderColor": "{colors.toast.error.border.default}"
          },
          "icono": {
            "color": "{colors.toast.error.icon.default}"
          },
          "mensaje": {
            "color": "{colors.toast.error.text.default}"
          }
        },
        "warning": {
          "raiz": {
            "bg": "{colors.toast.warning.bg.default}",
            "borderColor": "{colors.toast.warning.border.default}"
          },
          "icono": {
            "color": "{colors.toast.warning.icon.default}"
          },
          "mensaje": {
            "color": "{colors.toast.warning.text.default}"
          }
        }
      }
    },
    "defaultVariants": {
      "variant": "info"
    }
  },
  "tooltip": {
    "className": "dsdd-tooltip",
    "slots": [
      "capa",
      "burbuja",
      "pico"
    ],
    "base": {
      "capa": {
        "display": "flex",
        "zIndex": "{zIndex.tooltip.layer}"
      },
      "burbuja": {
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
        "--ds-tooltip-hueco": "{spacing.tooltip.offset}",
        "&[data-con-pico]": {
          "--ds-tooltip-hueco": "calc({spacing.tooltip.offset} + {spacing.tooltip.arrow-size})"
        },
        "&[data-side=top]": {
          "marginBottom": "var(--ds-tooltip-hueco)"
        },
        "&[data-side=bottom]": {
          "marginTop": "var(--ds-tooltip-hueco)"
        },
        "&[data-side=left]": {
          "marginRight": "var(--ds-tooltip-hueco)"
        },
        "&[data-side=right]": {
          "marginLeft": "var(--ds-tooltip-hueco)"
        },
        "position": "relative",
        "overflowWrap": "break-word",
        "opacity": 1,
        "transitionProperty": "opacity, display",
        "transitionBehavior": "allow-discrete",
        "transitionDuration": "{durations.tooltip.transition-duration}",
        "transitionTimingFunction": "{easings.tooltip.transition-easing}",
        "&[hidden], &[data-state=closed]": {
          "opacity": 0
        },
        "@starting-style": {
          "opacity": 0
        },
        "@media (prefers-reduced-motion: reduce)": {
          "transitionProperty": "none"
        }
      },
      "pico": {
        "position": "absolute",
        "bg": "{colors.tooltip.bg.default}",
        "[data-side=top] > &": {
          "top": "100%",
          "width": "calc({spacing.tooltip.arrow-size} * 2)",
          "height": "{spacing.tooltip.arrow-size}",
          "clipPath": "polygon(0 0, 100% 0, 50% 100%)"
        },
        "[data-placement=top] > &": {
          "left": "50%",
          "translate": "-50% 0"
        },
        "[data-placement=top-start] > &": {
          "insetInlineStart": "{radii.tooltip.radius}"
        },
        "[data-placement=top-end] > &": {
          "insetInlineEnd": "{radii.tooltip.radius}"
        },
        "[data-side=bottom] > &": {
          "bottom": "100%",
          "width": "calc({spacing.tooltip.arrow-size} * 2)",
          "height": "{spacing.tooltip.arrow-size}",
          "clipPath": "polygon(50% 0, 100% 100%, 0 100%)"
        },
        "[data-placement=bottom] > &": {
          "left": "50%",
          "translate": "-50% 0"
        },
        "[data-placement=bottom-start] > &": {
          "insetInlineStart": "{radii.tooltip.radius}"
        },
        "[data-placement=bottom-end] > &": {
          "insetInlineEnd": "{radii.tooltip.radius}"
        },
        "[data-side=left] > &": {
          "left": "100%",
          "width": "{spacing.tooltip.arrow-size}",
          "height": "calc({spacing.tooltip.arrow-size} * 2)",
          "clipPath": "polygon(0 0, 100% 50%, 0 100%)"
        },
        "[data-placement=left] > &": {
          "top": "50%",
          "translate": "0 -50%"
        },
        "[data-placement=left-start] > &": {
          "top": "{radii.tooltip.radius}"
        },
        "[data-placement=left-end] > &": {
          "bottom": "{radii.tooltip.radius}"
        },
        "[data-side=right] > &": {
          "right": "100%",
          "width": "{spacing.tooltip.arrow-size}",
          "height": "calc({spacing.tooltip.arrow-size} * 2)",
          "clipPath": "polygon(100% 0, 100% 100%, 0 50%)"
        },
        "[data-placement=right] > &": {
          "top": "50%",
          "translate": "0 -50%"
        },
        "[data-placement=right-start] > &": {
          "top": "{radii.tooltip.radius}"
        },
        "[data-placement=right-end] > &": {
          "bottom": "{radii.tooltip.radius}"
        }
      }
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
      "swatchFill",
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
        "lineHeight": "{lineHeights.variant-selector-option.line-height}",
        "[data-sold-out] &": {
          "position": "relative",
          "zIndex": 1,
          "paintOrder": "stroke fill",
          "WebkitTextStroke": "calc(2 * {borderWidths.variant-selector-option.sold-out-line-width}) {colors.variant-selector-option.unselected.bg.disabled}"
        }
      },
      "swatch": {
        "position": "relative",
        "display": "flex",
        "alignItems": "center",
        "justifyContent": "center",
        "width": "{spacing.variant-selector-option.swatch-target}",
        "height": "{spacing.variant-selector-option.swatch-target}",
        "&::before": {
          "content": "\"\"",
          "position": "absolute",
          "top": "50%",
          "left": "50%",
          "transform": "translate(-50%, -50%)",
          "boxSizing": "border-box",
          "width": "calc({spacing.variant-selector-option.swatch-size} + 2 * ({spacing.variant-selector-option.swatch-ring-offset} + {borderWidths.variant-selector-option.swatch-ring-width}))",
          "height": "calc({spacing.variant-selector-option.swatch-size} + 2 * ({spacing.variant-selector-option.swatch-ring-offset} + {borderWidths.variant-selector-option.swatch-ring-width}))",
          "borderRadius": "50%",
          "borderStyle": "solid",
          "borderWidth": "{borderWidths.variant-selector-option.swatch-ring-width}",
          "borderColor": "{colors.variant-selector-option.swatch-unselected.ring.default}",
          "pointerEvents": "none"
        },
        "[data-hover]:not([data-disabled]):not([data-state=checked]) &::before": {
          "borderColor": "{colors.variant-selector-option.swatch-unselected.ring.hover}"
        },
        "[data-active]:not([data-disabled]):not([data-state=checked]) &::before": {
          "borderColor": "{colors.variant-selector-option.swatch-unselected.ring.active}"
        },
        "[data-state=checked] &::before": {
          "borderColor": "{colors.variant-selector-option.swatch-selected.ring.default}"
        },
        "[data-state=checked][data-hover]:not([data-disabled]) &::before": {
          "borderColor": "{colors.variant-selector-option.swatch-selected.ring.hover}"
        },
        "[data-state=checked][data-active]:not([data-disabled]) &::before": {
          "borderColor": "{colors.variant-selector-option.swatch-selected.ring.active}"
        },
        "[data-invalid][data-state]:not([data-disabled]) &::before": {
          "borderColor": "{colors.variant-selector-option.swatch-unselected-invalid.ring.default}"
        },
        "[data-invalid][data-state][data-hover]:not([data-disabled]) &::before": {
          "borderColor": "{colors.variant-selector-option.swatch-unselected-invalid.ring.hover}"
        },
        "[data-invalid][data-state][data-active]:not([data-disabled]) &::before": {
          "borderColor": "{colors.variant-selector-option.swatch-unselected-invalid.ring.active}"
        },
        "[data-state=checked][data-disabled] &::before": {
          "borderColor": "{colors.variant-selector-option.swatch-selected.ring.disabled}"
        },
        "[data-disabled][data-sold-out][data-state] &::before": {
          "borderColor": "{colors.variant-selector-option.swatch-unselected.ring.disabled}"
        },
        "[data-focus-visible]:not([data-disabled]) &::before": {
          "outlineStyle": "solid",
          "outlineWidth": "{borderWidths.variant-selector-option.focus-ring-width}",
          "outlineOffset": "{spacing.variant-selector-option.focus-ring-offset}",
          "outlineColor": "{colors.variant-selector-option.swatch-unselected.focus-ring}"
        },
        "[data-state=checked][data-focus-visible]:not([data-disabled]) &::before": {
          "outlineColor": "{colors.variant-selector-option.swatch-selected.focus-ring}"
        }
      },
      "swatchCircle": {
        "position": "relative",
        "boxSizing": "border-box",
        "borderRadius": "50%",
        "width": "{spacing.variant-selector-option.swatch-size}",
        "height": "{spacing.variant-selector-option.swatch-size}",
        "border": "{borderWidths.variant-selector-option.swatch-border-width} solid {colors.variant-selector-option.swatch.border}",
        "overflow": "hidden"
      },
      "swatchFill": {
        "position": "absolute",
        "inset": 0,
        "backgroundColor": "{colors.variant-selector-option.swatch.placeholder}",
        "backgroundSize": "cover",
        "backgroundPosition": "center",
        "[data-disabled] &": {
          "opacity": "{opacity.variant-selector-option.disabled-opacity}"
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
        "[data-invalid][data-active]:not([data-disabled]):not([data-state=checked]) &": {
          "backgroundColor": "{colors.variant-selector-option.unselected-invalid.bg.active}",
          "borderColor": "{colors.variant-selector-option.unselected-invalid.border.active}",
          "color": "{colors.variant-selector-option.unselected-invalid.text.active}"
        },
        "[data-state=checked][data-invalid]:not([data-disabled]) &": {
          "backgroundColor": "{colors.variant-selector-option.selected.bg.default}",
          "borderColor": "{colors.variant-selector-option.unselected-invalid.border.default}",
          "boxShadow": "inset 0 0 0 calc({borderWidths.variant-selector-option.border-width-selected} - {borderWidths.variant-selector-option.border-width}) {colors.variant-selector-option.unselected-invalid.border.default}",
          "color": "{colors.variant-selector-option.selected.text.default}"
        },
        "[data-state=checked][data-invalid][data-hover]:not([data-disabled]) &": {
          "borderColor": "{colors.variant-selector-option.unselected-invalid.border.hover}",
          "boxShadow": "inset 0 0 0 calc({borderWidths.variant-selector-option.border-width-selected} - {borderWidths.variant-selector-option.border-width}) {colors.variant-selector-option.unselected-invalid.border.hover}"
        },
        "[data-state=checked][data-invalid][data-active]:not([data-disabled]) &": {
          "borderColor": "{colors.variant-selector-option.unselected-invalid.border.active}",
          "boxShadow": "inset 0 0 0 calc({borderWidths.variant-selector-option.border-width-selected} - {borderWidths.variant-selector-option.border-width}) {colors.variant-selector-option.unselected-invalid.border.active}"
        },
        "[data-disabled]:not([data-state=checked]) &": {
          "backgroundColor": "{colors.variant-selector-option.unselected.bg.disabled}",
          "borderColor": "{colors.variant-selector-option.unselected.border.disabled}",
          "color": "{colors.variant-selector-option.unselected.text.disabled}"
        },
        "[data-state=checked][data-disabled] &": {
          "backgroundColor": "{colors.variant-selector-option.selected.bg.disabled}",
          "borderColor": "{colors.variant-selector-option.selected.border.disabled}",
          "boxShadow": "inset 0 0 0 calc({borderWidths.variant-selector-option.border-width-selected} - {borderWidths.variant-selector-option.border-width}) {colors.variant-selector-option.selected.border.disabled}",
          "color": "{colors.variant-selector-option.selected.text.disabled}"
        },
        "[data-disabled][data-sold-out][data-state] &": {
          "backgroundColor": "{colors.variant-selector-option.unselected.bg.disabled}",
          "borderColor": "{colors.variant-selector-option.unselected.border.disabled}",
          "boxShadow": "none",
          "color": "{colors.variant-selector-option.sold-out.text}"
        },
        "[data-disabled][data-sold-out=disabled][data-state] &": {
          "color": "{colors.variant-selector-option.unselected.text.disabled}"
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
        "fontWeight": "{fontWeights.variant-selector-option.font-weight}",
        "color": "inherit",
        "marginTop": "{spacing.variant-selector-option.text-gap}",
        "display": "block",
        "position": "relative",
        "zIndex": 1,
        "paintOrder": "stroke fill",
        "WebkitTextStroke": "calc(2 * {borderWidths.variant-selector-option.sold-out-line-width}) {colors.variant-selector-option.unselected.bg.disabled}"
      },
      "soldOutLine": {
        "position": "absolute",
        "inset": 0,
        "width": "100%",
        "height": "100%",
        "pointerEvents": "none",
        "borderRadius": "{radii.variant-selector-option.radius}",
        "overflow": "hidden",
        "& line:first-of-type": {
          "stroke": "{colors.variant-selector-option.sold-out.halo}",
          "strokeWidth": "calc({borderWidths.variant-selector-option.sold-out-line-width} + 2 * {borderWidths.variant-selector-option.sold-out-halo-width})"
        },
        "& line:last-of-type": {
          "stroke": "{colors.variant-selector-option.sold-out.text-line}",
          "strokeWidth": "{borderWidths.variant-selector-option.sold-out-line-width}"
        },
        "[data-dsdd-vs-swatch] & line:last-of-type": {
          "stroke": "{colors.variant-selector-option.sold-out.line}"
        },
        "[data-sold-out=disabled][data-state] & line:last-of-type": {
          "stroke": "{colors.variant-selector-option.unselected.text.disabled}"
        }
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
    "dsddDivider": "divider",
    "dsddHeading": "heading",
    "dsddIconButton": "icon-button",
    "dsddLink": "link",
    "dsddSkeleton": "skeleton",
    "dsddText": "text"
  },
  "slotRecipes": {
    "dsddAccordion": "accordion",
    "dsddAlert": "alert",
    "dsddAnnouncementBar": "announcement-bar",
    "dsddAvatar": "avatar",
    "dsddBreadcrumb": "breadcrumb",
    "dsddCard": "card",
    "dsddCarousel": "carousel",
    "dsddCheckboxGroup": "checkbox-group",
    "dsddCheckbox": "checkbox",
    "dsddCoachmark": "coachmark",
    "dsddCountdown": "countdown",
    "dsddCounterBadge": "counter-badge",
    "dsddDatePicker": "date-picker",
    "dsddDescriptionList": "description-list",
    "dsddDrawer": "drawer",
    "dsddEmptyState": "empty-state",
    "dsddImage": "image",
    "dsddListItem": "list-item",
    "dsddModal": "modal",
    "dsddNumberField": "number-field",
    "dsddPagination": "pagination",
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
    "dsddTable": "table",
    "dsddTabs": "tabs",
    "dsddTag": "tag",
    "dsddTextArea": "text-area",
    "dsddTextField": "text-field",
    "dsddToast": "toast",
    "dsddTooltip": "tooltip",
    "dsddVariantSelector": "variant-selector"
  }
}
