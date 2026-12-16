// Generado por herramientas/tokens/generar.mjs desde fuente/tokens. No editar: se regenera con «npm run tokens».
// Colores: los del catálogo DsTokens.xcassets, con su apariencia oscura (Color("<id del token>")).
// Medidas: 1 px = 1 pt. Duraciones, en segundos.
import SwiftUI
#if canImport(UIKit)
import UIKit
#else
import AppKit
#endif

public struct DsShadow { public let color: Color; public let x: CGFloat; public let y: CGFloat; public let blur: CGFloat; public let spread: CGFloat; public let inset: Bool }
public struct DsTextStyle { public let size: CGFloat; public let weight: Font.Weight; public let lineHeight: CGFloat; public let letterSpacing: CGFloat; public let family: [String] }
public struct DsEasing { public let x1: Double; public let y1: Double; public let x2: Double; public let y2: Double
    public init(_ x1: Double, _ y1: Double, _ x2: Double, _ y2: Double) { self.x1 = x1; self.y1 = y1; self.x2 = x2; self.y2 = y2 } }

extension Color {
    /// Color con apariencia clara y oscura, para lo que no vive en el catálogo (el color de las sombras).
    init(dsClaro: UInt32, alfa: Double, oscuro: UInt32, alfaOscuro: Double) {
        func c(_ h: UInt32) -> (CGFloat, CGFloat, CGFloat) { (CGFloat((h >> 16) & 0xFF) / 255, CGFloat((h >> 8) & 0xFF) / 255, CGFloat(h & 0xFF) / 255) }
        let (r1, g1, b1) = c(dsClaro), (r2, g2, b2) = c(oscuro)
        #if canImport(UIKit)
        self.init(UIColor { $0.userInterfaceStyle == .dark ? UIColor(red: r2, green: g2, blue: b2, alpha: CGFloat(alfaOscuro)) : UIColor(red: r1, green: g1, blue: b1, alpha: CGFloat(alfa)) })
        #else
        self.init(NSColor(name: nil) { $0.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua ? NSColor(srgbRed: r2, green: g2, blue: b2, alpha: CGFloat(alfaOscuro)) : NSColor(srgbRed: r1, green: g1, blue: b1, alpha: CGFloat(alfa)) })
        #endif
    }
}

public enum DsTokens {
    /// La cabecera no lleva contorno.
    public static let accordionItemBorderWidth: CGFloat = 0
    /// Grosor del anillo de foco.
    public static let accordionItemFocusRingWidth: CGFloat = 2
    /// Familia del título.
    public static let accordionItemFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Peso del título: el de los encabezados, 600.
    public static let accordionItemFontWeight: Font.Weight = .semibold
    /// Separación entre el título y el icono de desplegar.
    public static let accordionItemGap: CGFloat = 8
    public static var accordionItemHeaderBgActive: Color { Color("accordion-item.header.bg.active") }
    public static var accordionItemHeaderBgDefault: Color { Color("accordion-item.header.bg.default") }
    public static var accordionItemHeaderBgDisabled: Color { Color("accordion-item.header.bg.disabled") }
    public static var accordionItemHeaderBgHover: Color { Color("accordion-item.header.bg.hover") }
    public static var accordionItemHeaderBorderActive: Color { Color("accordion-item.header.border.active") }
    public static var accordionItemHeaderBorderDefault: Color { Color("accordion-item.header.border.default") }
    public static var accordionItemHeaderBorderDisabled: Color { Color("accordion-item.header.border.disabled") }
    public static var accordionItemHeaderBorderHover: Color { Color("accordion-item.header.border.hover") }
    /// Anillo de foco de teclado, por dentro de la cabecera.
    public static var accordionItemHeaderFocusRing: Color { Color("accordion-item.header.focus-ring") }
    public static var accordionItemHeaderIconActive: Color { Color("accordion-item.header.icon.active") }
    public static var accordionItemHeaderIconDefault: Color { Color("accordion-item.header.icon.default") }
    public static var accordionItemHeaderIconDisabled: Color { Color("accordion-item.header.icon.disabled") }
    public static var accordionItemHeaderIconHover: Color { Color("accordion-item.header.icon.hover") }
    public static var accordionItemHeaderTextActive: Color { Color("accordion-item.header.text.active") }
    public static var accordionItemHeaderTextDefault: Color { Color("accordion-item.header.text.default") }
    public static var accordionItemHeaderTextDisabled: Color { Color("accordion-item.header.text.disabled") }
    public static var accordionItemHeaderTextHover: Color { Color("accordion-item.header.text.hover") }
    /// Interlineado del título, que puede ocupar varias líneas.
    public static let accordionItemLineHeight: Double = 1.3
    /// Color del texto del panel: más claro que el título, para que se lean como dos niveles.
    public static var accordionItemPanelTextDefault: Color { Color("accordion-item.panel.text.default") }
    /// Color del texto del panel de una sección abierta y deshabilitada.
    public static var accordionItemPanelTextDisabled: Color { Color("accordion-item.panel.text.disabled") }
    /// Radio de las esquinas del sombreado y del anillo de foco de la cabecera.
    public static let accordionItemRadius: CGFloat = 4
    /// Tamaño del título.
    public static let accordionItemSizeLgFontSize: CGFloat = 16
    /// Tamaño del icono de desplegar.
    public static let accordionItemSizeLgIconSize: CGFloat = 24
    /// Alto mínimo de la cabecera: 48, el área táctil de Android.
    public static let accordionItemSizeLgMinHeight: CGFloat = 48
    /// Relleno a los lados de la cabecera y del panel.
    public static let accordionItemSizeLgPaddingHorizontal: CGFloat = 16
    /// Relleno arriba y abajo de la cabecera.
    public static let accordionItemSizeLgPaddingVertical: CGFloat = 12
    /// Relleno debajo del contenido del panel.
    public static let accordionItemSizeLgPanelPaddingBottom: CGFloat = 16
    /// Tamaño del título.
    public static let accordionItemSizeMdFontSize: CGFloat = 16
    /// Tamaño del icono de desplegar.
    public static let accordionItemSizeMdIconSize: CGFloat = 20
    /// Alto mínimo de la cabecera.
    public static let accordionItemSizeMdMinHeight: CGFloat = 40
    /// Relleno a los lados de la cabecera y del panel.
    public static let accordionItemSizeMdPaddingHorizontal: CGFloat = 12
    /// Relleno arriba y abajo de la cabecera.
    public static let accordionItemSizeMdPaddingVertical: CGFloat = 8
    /// Relleno debajo del contenido del panel.
    public static let accordionItemSizeMdPanelPaddingBottom: CGFloat = 12
    /// Tamaño del título.
    public static let accordionItemSizeSmFontSize: CGFloat = 14
    /// Tamaño del icono de desplegar.
    public static let accordionItemSizeSmIconSize: CGFloat = 16
    /// Alto mínimo de la cabecera.
    public static let accordionItemSizeSmMinHeight: CGFloat = 32
    /// Relleno a los lados de la cabecera y del panel.
    public static let accordionItemSizeSmPaddingHorizontal: CGFloat = 8
    /// Relleno arriba y abajo de la cabecera.
    public static let accordionItemSizeSmPaddingVertical: CGFloat = 6
    /// Relleno debajo del contenido del panel.
    public static let accordionItemSizeSmPanelPaddingBottom: CGFloat = 8
    /// Lo que tarda en abrirse o cerrarse el panel y en girar el icono. Con «reducir movimiento», nada se anima.
    public static let accordionItemTransitionDuration: TimeInterval = 0.2
    /// Curva de esa transición.
    public static let accordionItemTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Grosor del separador.
    public static let accordionBorderWidth: CGFloat = 1
    /// Separador. Decorativo: la estructura la dicen las cabeceras, nunca solo la línea.
    public static var accordionBorderDefault: Color { Color("accordion.border.default") }
    /// Fondo pulsado.
    public static var actionDangerBgActive: Color { Color("action.danger.bg.active") }
    /// Fondo en reposo.
    public static var actionDangerBgDefault: Color { Color("action.danger.bg.default") }
    /// Fondo deshabilitado.
    public static var actionDangerBgDisabled: Color { Color("action.danger.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var actionDangerBgHover: Color { Color("action.danger.bg.hover") }
    /// Borde pulsado. Transparente: esta variante no lo pinta.
    public static var actionDangerBorderActive: Color { Color("action.danger.border.active") }
    /// Borde en reposo. Transparente: esta variante no lo pinta.
    public static var actionDangerBorderDefault: Color { Color("action.danger.border.default") }
    /// Borde deshabilitado. Transparente: esta variante no lo pinta.
    public static var actionDangerBorderDisabled: Color { Color("action.danger.border.disabled") }
    /// Borde con el cursor encima. Transparente: esta variante no lo pinta.
    public static var actionDangerBorderHover: Color { Color("action.danger.border.hover") }
    /// Texto e icono pulsado.
    public static var actionDangerTextActive: Color { Color("action.danger.text.active") }
    /// Texto e icono en reposo.
    public static var actionDangerTextDefault: Color { Color("action.danger.text.default") }
    /// Texto e icono deshabilitado.
    public static var actionDangerTextDisabled: Color { Color("action.danger.text.disabled") }
    /// Texto e icono con el cursor encima.
    public static var actionDangerTextHover: Color { Color("action.danger.text.hover") }
    /// Fondo pulsado.
    public static var actionInverseBgActive: Color { Color("action.inverse.bg.active") }
    /// Fondo en reposo. Transparente: esta variante no lo pinta.
    public static var actionInverseBgDefault: Color { Color("action.inverse.bg.default") }
    /// Fondo deshabilitado. Transparente: esta variante no lo pinta.
    public static var actionInverseBgDisabled: Color { Color("action.inverse.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var actionInverseBgHover: Color { Color("action.inverse.bg.hover") }
    /// Borde pulsado.
    public static var actionInverseBorderActive: Color { Color("action.inverse.border.active") }
    /// Borde en reposo.
    public static var actionInverseBorderDefault: Color { Color("action.inverse.border.default") }
    /// Borde deshabilitado.
    public static var actionInverseBorderDisabled: Color { Color("action.inverse.border.disabled") }
    /// Borde con el cursor encima.
    public static var actionInverseBorderHover: Color { Color("action.inverse.border.hover") }
    /// Texto e icono pulsado.
    public static var actionInverseTextActive: Color { Color("action.inverse.text.active") }
    /// Texto e icono en reposo.
    public static var actionInverseTextDefault: Color { Color("action.inverse.text.default") }
    /// Texto e icono deshabilitado.
    public static var actionInverseTextDisabled: Color { Color("action.inverse.text.disabled") }
    /// Texto e icono con el cursor encima.
    public static var actionInverseTextHover: Color { Color("action.inverse.text.hover") }
    /// Fondo pulsado.
    public static var actionNeutralBgActive: Color { Color("action.neutral.bg.active") }
    /// Fondo en reposo. Transparente: esta variante no lo pinta.
    public static var actionNeutralBgDefault: Color { Color("action.neutral.bg.default") }
    /// Fondo deshabilitado. Transparente: esta variante no lo pinta.
    public static var actionNeutralBgDisabled: Color { Color("action.neutral.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var actionNeutralBgHover: Color { Color("action.neutral.bg.hover") }
    /// Borde pulsado.
    public static var actionNeutralBorderActive: Color { Color("action.neutral.border.active") }
    /// Borde en reposo.
    public static var actionNeutralBorderDefault: Color { Color("action.neutral.border.default") }
    /// Borde deshabilitado.
    public static var actionNeutralBorderDisabled: Color { Color("action.neutral.border.disabled") }
    /// Borde con el cursor encima.
    public static var actionNeutralBorderHover: Color { Color("action.neutral.border.hover") }
    /// Texto e icono pulsado.
    public static var actionNeutralTextActive: Color { Color("action.neutral.text.active") }
    /// Texto e icono en reposo.
    public static var actionNeutralTextDefault: Color { Color("action.neutral.text.default") }
    /// Texto e icono deshabilitado.
    public static var actionNeutralTextDisabled: Color { Color("action.neutral.text.disabled") }
    /// Texto e icono con el cursor encima.
    public static var actionNeutralTextHover: Color { Color("action.neutral.text.hover") }
    /// Fondo pulsado.
    public static var actionPrimaryBgActive: Color { Color("action.primary.bg.active") }
    /// Fondo en reposo.
    public static var actionPrimaryBgDefault: Color { Color("action.primary.bg.default") }
    /// Fondo deshabilitado.
    public static var actionPrimaryBgDisabled: Color { Color("action.primary.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var actionPrimaryBgHover: Color { Color("action.primary.bg.hover") }
    /// Borde pulsado. Transparente: esta variante no lo pinta.
    public static var actionPrimaryBorderActive: Color { Color("action.primary.border.active") }
    /// Borde en reposo. Transparente: esta variante no lo pinta.
    public static var actionPrimaryBorderDefault: Color { Color("action.primary.border.default") }
    /// Borde deshabilitado. Transparente: esta variante no lo pinta.
    public static var actionPrimaryBorderDisabled: Color { Color("action.primary.border.disabled") }
    /// Borde con el cursor encima. Transparente: esta variante no lo pinta.
    public static var actionPrimaryBorderHover: Color { Color("action.primary.border.hover") }
    /// Texto e icono pulsado.
    public static var actionPrimaryTextActive: Color { Color("action.primary.text.active") }
    /// Texto e icono en reposo.
    public static var actionPrimaryTextDefault: Color { Color("action.primary.text.default") }
    /// Texto e icono deshabilitado.
    public static var actionPrimaryTextDisabled: Color { Color("action.primary.text.disabled") }
    /// Texto e icono con el cursor encima.
    public static var actionPrimaryTextHover: Color { Color("action.primary.text.hover") }
    /// Fondo pulsado.
    public static var actionSecondaryBgActive: Color { Color("action.secondary.bg.active") }
    /// Fondo en reposo. Transparente: esta variante no lo pinta.
    public static var actionSecondaryBgDefault: Color { Color("action.secondary.bg.default") }
    /// Fondo deshabilitado. Transparente: esta variante no lo pinta.
    public static var actionSecondaryBgDisabled: Color { Color("action.secondary.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var actionSecondaryBgHover: Color { Color("action.secondary.bg.hover") }
    /// Borde pulsado.
    public static var actionSecondaryBorderActive: Color { Color("action.secondary.border.active") }
    /// Borde en reposo.
    public static var actionSecondaryBorderDefault: Color { Color("action.secondary.border.default") }
    /// Borde deshabilitado.
    public static var actionSecondaryBorderDisabled: Color { Color("action.secondary.border.disabled") }
    /// Borde con el cursor encima.
    public static var actionSecondaryBorderHover: Color { Color("action.secondary.border.hover") }
    /// Texto e icono pulsado.
    public static var actionSecondaryTextActive: Color { Color("action.secondary.text.active") }
    /// Texto e icono en reposo.
    public static var actionSecondaryTextDefault: Color { Color("action.secondary.text.default") }
    /// Texto e icono deshabilitado.
    public static var actionSecondaryTextDisabled: Color { Color("action.secondary.text.disabled") }
    /// Texto e icono con el cursor encima.
    public static var actionSecondaryTextHover: Color { Color("action.secondary.text.hover") }
    /// Fondo pulsado. Transparente: esta variante no lo pinta.
    public static var actionTertiaryBgActive: Color { Color("action.tertiary.bg.active") }
    /// Fondo en reposo. Transparente: esta variante no lo pinta.
    public static var actionTertiaryBgDefault: Color { Color("action.tertiary.bg.default") }
    /// Fondo deshabilitado. Transparente: esta variante no lo pinta.
    public static var actionTertiaryBgDisabled: Color { Color("action.tertiary.bg.disabled") }
    /// Fondo con el cursor encima. Transparente: esta variante no lo pinta.
    public static var actionTertiaryBgHover: Color { Color("action.tertiary.bg.hover") }
    /// Borde pulsado. Transparente: esta variante no lo pinta.
    public static var actionTertiaryBorderActive: Color { Color("action.tertiary.border.active") }
    /// Borde en reposo. Transparente: esta variante no lo pinta.
    public static var actionTertiaryBorderDefault: Color { Color("action.tertiary.border.default") }
    /// Borde deshabilitado. Transparente: esta variante no lo pinta.
    public static var actionTertiaryBorderDisabled: Color { Color("action.tertiary.border.disabled") }
    /// Borde con el cursor encima. Transparente: esta variante no lo pinta.
    public static var actionTertiaryBorderHover: Color { Color("action.tertiary.border.hover") }
    /// Texto e icono pulsado.
    public static var actionTertiaryTextActive: Color { Color("action.tertiary.text.active") }
    /// Texto e icono en reposo.
    public static var actionTertiaryTextDefault: Color { Color("action.tertiary.text.default") }
    /// Texto e icono deshabilitado.
    public static var actionTertiaryTextDisabled: Color { Color("action.tertiary.text.disabled") }
    /// Texto e icono con el cursor encima.
    public static var actionTertiaryTextHover: Color { Color("action.tertiary.text.hover") }
    /// Grosor del borde.
    public static let alertBorderWidth: CGFloat = 1
    /// Separación entre título, mensaje y enlace.
    public static let alertContentGap: CGFloat = 4
    /// Lo que baja el mensaje para alinear su primera línea con el icono.
    public static let alertContentOffset: CGFloat = 2
    /// Fondo.
    public static var alertErrorBgDefault: Color { Color("alert.error.bg.default") }
    /// Borde.
    public static var alertErrorBorderDefault: Color { Color("alert.error.border.default") }
    /// Icono del estado.
    public static var alertErrorIconDefault: Color { Color("alert.error.icon.default") }
    /// Mensaje.
    public static var alertErrorTextDefault: Color { Color("alert.error.text.default") }
    /// Familia del mensaje y del enlace.
    public static let alertFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Tamaño del mensaje y del enlace.
    public static let alertFontSize: CGFloat = 14
    /// Peso del mensaje y del enlace.
    public static let alertFontWeight: Font.Weight = .semibold
    /// Separación entre icono, mensaje y cerrar.
    public static let alertGap: CGFloat = 8
    /// Tamaño del icono del estado.
    public static let alertIconSize: CGFloat = 24
    /// Fondo.
    public static var alertInfoBgDefault: Color { Color("alert.info.bg.default") }
    /// Borde.
    public static var alertInfoBorderDefault: Color { Color("alert.info.border.default") }
    /// Icono del estado.
    public static var alertInfoIconDefault: Color { Color("alert.info.icon.default") }
    /// Mensaje.
    public static var alertInfoTextDefault: Color { Color("alert.info.text.default") }
    /// Interlineado del mensaje y del enlace.
    public static let alertLineHeight: Double = 1.5
    /// Ancho máximo: por encima, las líneas son demasiado largas para leerse bien.
    public static let alertMaxWidth: CGFloat = 640
    /// Ancho mínimo: por debajo, el texto se parte demasiado.
    public static let alertMinWidth: CGFloat = 288
    /// Relleno a izquierda y derecha.
    public static let alertPaddingHorizontal: CGFloat = 16
    /// Relleno arriba y abajo.
    public static let alertPaddingVertical: CGFloat = 12
    /// Radio de las esquinas.
    public static let alertRadius: CGFloat = 8
    /// Fondo.
    public static var alertSuccessBgDefault: Color { Color("alert.success.bg.default") }
    /// Borde.
    public static var alertSuccessBorderDefault: Color { Color("alert.success.border.default") }
    /// Icono del estado.
    public static var alertSuccessIconDefault: Color { Color("alert.success.icon.default") }
    /// Mensaje.
    public static var alertSuccessTextDefault: Color { Color("alert.success.text.default") }
    /// Familia del título.
    public static let alertTitleFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Tamaño del título.
    public static let alertTitleFontSize: CGFloat = 16
    /// Peso del título. En Sharp Sans, el 700 pinta el 89 % de la tinta del título original (Poppins 700) a 16 px.
    public static let alertTitleFontWeight: Font.Weight = .bold
    /// Interlineado del título.
    public static let alertTitleLineHeight: Double = 1.3
    /// Título.
    public static var alertTitleTextDefault: Color { Color("alert.title.text.default") }
    /// Fondo.
    public static var alertWarningBgDefault: Color { Color("alert.warning.bg.default") }
    /// Borde.
    public static var alertWarningBorderDefault: Color { Color("alert.warning.border.default") }
    /// Icono del estado.
    public static var alertWarningIconDefault: Color { Color("alert.warning.icon.default") }
    /// Mensaje.
    public static var alertWarningTextDefault: Color { Color("alert.warning.text.default") }
    public static let alpha50: Double = 0.5
    /// Fondo de la franja al pulsar (solo con enlace).
    public static var announcementBarBrandBgActive: Color { Color("announcement-bar.brand.bg.active") }
    /// Fondo de la franja en reposo.
    public static var announcementBarBrandBgDefault: Color { Color("announcement-bar.brand.bg.default") }
    /// Fondo de la franja con el cursor encima (solo con enlace).
    public static var announcementBarBrandBgHover: Color { Color("announcement-bar.brand.bg.hover") }
    /// Anillo de foco de teclado, por dentro de la franja y del color del texto: 7,01:1 sobre el fondo en Coppel Light y 4,81:1 en Coppel Dark. Va por dentro porque la franja ocupa todo el ancho y uno por fuera se cortaría en los bordes de la pantalla; por eso se mide contra el fondo de la franja y no contra la página (sondas/contraste.py).
    public static var announcementBarBrandFocusRingInset: Color { Color("announcement-bar.brand.focus-ring-inset") }
    /// Mensaje, etiqueta del enlace e icono al pulsar (solo con enlace).
    public static var announcementBarBrandTextActive: Color { Color("announcement-bar.brand.text.active") }
    /// Mensaje, etiqueta del enlace e icono en reposo.
    public static var announcementBarBrandTextDefault: Color { Color("announcement-bar.brand.text.default") }
    /// Mensaje, etiqueta del enlace e icono con el cursor encima (solo con enlace).
    public static var announcementBarBrandTextHover: Color { Color("announcement-bar.brand.text.hover") }
    /// Distancia del anillo al borde de la franja, hacia dentro.
    public static let announcementBarFocusRingOffset: CGFloat = 2
    /// Grosor del anillo de foco.
    public static let announcementBarFocusRingWidth: CGFloat = 2
    /// Familia del mensaje y de la etiqueta.
    public static let announcementBarFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Tamaño del mensaje y de la etiqueta.
    public static let announcementBarFontSize: CGFloat = 14
    /// Peso del mensaje.
    public static let announcementBarFontWeight: Font.Weight = .regular
    /// Separación entre el mensaje y la etiqueta del enlace.
    public static let announcementBarGap: CGFloat = 8
    /// Tamaño del icono chevron-right.
    public static let announcementBarIconSize: CGFloat = 16
    /// Interlineado del mensaje y de la etiqueta.
    public static let announcementBarLineHeight: Double = 1.5
    /// Separación entre la etiqueta del enlace y su icono.
    public static let announcementBarLinkGap: CGFloat = 4
    /// Peso de la etiqueta del enlace.
    public static let announcementBarLinkFontWeight: Font.Weight = .semibold
    /// Alto mínimo de la franja: crece si el texto pasa a dos líneas.
    public static let announcementBarMinHeight: CGFloat = 48
    /// Relleno a izquierda y derecha.
    public static let announcementBarPaddingHorizontal: CGFloat = 16
    /// Relleno arriba y abajo, para cuando el texto ocupa dos líneas.
    public static let announcementBarPaddingVertical: CGFloat = 8
    /// Fondo de la franja al pulsar (solo con enlace).
    public static var announcementBarPromotionBgActive: Color { Color("announcement-bar.promotion.bg.active") }
    /// Fondo de la franja en reposo.
    public static var announcementBarPromotionBgDefault: Color { Color("announcement-bar.promotion.bg.default") }
    /// Fondo de la franja con el cursor encima (solo con enlace).
    public static var announcementBarPromotionBgHover: Color { Color("announcement-bar.promotion.bg.hover") }
    /// Anillo de foco de teclado, por dentro de la franja y del color del texto: 4,88:1 sobre el fondo en los dos temas. Va por dentro porque la franja ocupa todo el ancho y uno por fuera se cortaría en los bordes de la pantalla; por eso se mide contra el fondo de la franja y no contra la página (sondas/contraste.py).
    public static var announcementBarPromotionFocusRingInset: Color { Color("announcement-bar.promotion.focus-ring-inset") }
    /// Mensaje, etiqueta del enlace e icono al pulsar (solo con enlace).
    public static var announcementBarPromotionTextActive: Color { Color("announcement-bar.promotion.text.active") }
    /// Mensaje, etiqueta del enlace e icono en reposo.
    public static var announcementBarPromotionTextDefault: Color { Color("announcement-bar.promotion.text.default") }
    /// Mensaje, etiqueta del enlace e icono con el cursor encima (solo con enlace).
    public static var announcementBarPromotionTextHover: Color { Color("announcement-bar.promotion.text.hover") }
    /// Duración del cambio de fondo al pasar el cursor o pulsar.
    public static let announcementBarTransitionDuration: TimeInterval = 0.1
    /// Curva del cambio de fondo.
    public static let announcementBarTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Fondo neutro: el mismo para todas las personas. Sin color por persona.
    public static var avatarBgDefault: Color { Color("avatar.bg.default") }
    /// Familia de las iniciales.
    public static let avatarFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Peso de las iniciales: 600, para que dos letras pequeñas se lean.
    public static let avatarFontWeight: Font.Weight = .semibold
    /// Color del icono: 3:1 sobre avatar.bg.default en los dos temas.
    public static var avatarIconDefault: Color { Color("avatar.icon.default") }
    /// Interlineado de las iniciales: una sola línea.
    public static let avatarLineHeight: Double = 1.3
    /// El Avatar es un círculo.
    public static let avatarRadius: CGFloat = 999
    /// Lado del círculo en la cabecera de una cuenta.
    public static let avatarSizeLgBox: CGFloat = 48
    /// Tamaño de las iniciales.
    public static let avatarSizeLgFontSize: CGFloat = 16
    /// Lado del icono.
    public static let avatarSizeLgIconSize: CGFloat = 24
    /// Lado del punto de disponibilidad, sin el aro.
    public static let avatarSizeLgStatusSize: CGFloat = 12
    /// Lado del círculo en una fila de lista. Por defecto.
    public static let avatarSizeMdBox: CGFloat = 40
    /// Tamaño de las iniciales.
    public static let avatarSizeMdFontSize: CGFloat = 14
    /// Lado del icono.
    public static let avatarSizeMdIconSize: CGFloat = 20
    /// Lado del punto de disponibilidad, sin el aro.
    public static let avatarSizeMdStatusSize: CGFloat = 10
    /// Lado del círculo en una línea de texto o en un comentario.
    public static let avatarSizeSmBox: CGFloat = 32
    /// Tamaño de las iniciales.
    public static let avatarSizeSmFontSize: CGFloat = 12
    /// Lado del icono.
    public static let avatarSizeSmIconSize: CGFloat = 16
    /// Lado del punto de disponibilidad, sin el aro.
    public static let avatarSizeSmStatusSize: CGFloat = 8
    /// Disponible: 3:1 sobre el aro en los dos temas.
    public static var avatarStatusAvailableBg: Color { Color("avatar.status.available.bg") }
    /// Grosor del contorno del punto vacío.
    public static let avatarStatusBorderWidth: CGFloat = 2
    /// Sin actividad: el punto va vacío, para que no dependa solo del color.
    public static var avatarStatusInactiveBg: Color { Color("avatar.status.inactive.bg") }
    /// Contorno del punto vacío: 3:1 sobre su relleno y sobre el aro.
    public static var avatarStatusInactiveBorder: Color { Color("avatar.status.inactive.border") }
    /// Aro que separa el punto del círculo y de la foto: el color de la superficie de una tarjeta o una lista.
    public static var avatarStatusRing: Color { Color("avatar.status.ring") }
    /// Grosor del aro.
    public static let avatarStatusRingWidth: CGFloat = 2
    /// No disponible: 3:1 sobre el aro en los dos temas.
    public static var avatarStatusUnavailableBg: Color { Color("avatar.status.unavailable.bg") }
    /// Color de las iniciales: 4,5:1 sobre avatar.bg.default en los dos temas.
    public static var avatarTextDefault: Color { Color("avatar.text.default") }
    /// Fondo.
    public static var badgeErrorBgDefault: Color { Color("badge.error.bg.default") }
    /// Icono, del color de la etiqueta.
    public static var badgeErrorIconDefault: Color { Color("badge.error.icon.default") }
    /// Etiqueta.
    public static var badgeErrorTextDefault: Color { Color("badge.error.text.default") }
    /// Familia de la etiqueta.
    public static let badgeFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Tamaño de la etiqueta.
    public static let badgeFontSize: CGFloat = 12
    /// Peso de la etiqueta: 600, como las etiquetas del sistema.
    public static let badgeFontWeight: Font.Weight = .semibold
    /// Separación entre el icono y la etiqueta.
    public static let badgeGap: CGFloat = 4
    /// Tamaño del icono.
    public static let badgeIconSize: CGFloat = 14
    /// Fondo.
    public static var badgeInfoBgDefault: Color { Color("badge.info.bg.default") }
    /// Icono, del color de la etiqueta.
    public static var badgeInfoIconDefault: Color { Color("badge.info.icon.default") }
    /// Etiqueta.
    public static var badgeInfoTextDefault: Color { Color("badge.info.text.default") }
    /// Interlineado de la etiqueta.
    public static let badgeLineHeight: Double = 1.3
    /// Fondo.
    public static var badgeNeutralBgDefault: Color { Color("badge.neutral.bg.default") }
    /// Icono, del color de la etiqueta.
    public static var badgeNeutralIconDefault: Color { Color("badge.neutral.icon.default") }
    /// Etiqueta.
    public static var badgeNeutralTextDefault: Color { Color("badge.neutral.text.default") }
    /// Relleno a izquierda y derecha.
    public static let badgePaddingHorizontal: CGFloat = 8
    /// Relleno arriba y abajo.
    public static let badgePaddingVertical: CGFloat = 4
    /// Icono: el del tono, el mismo que con caja.
    public static var badgePlainErrorIconDefault: Color { Color("badge.plain.error.icon.default") }
    /// Etiqueta: el texto del cuerpo, no el del tono.
    public static var badgePlainErrorTextDefault: Color { Color("badge.plain.error.text.default") }
    /// Icono: el del tono, el mismo que con caja.
    public static var badgePlainInfoIconDefault: Color { Color("badge.plain.info.icon.default") }
    /// Etiqueta: el texto del cuerpo, no el del tono.
    public static var badgePlainInfoTextDefault: Color { Color("badge.plain.info.text.default") }
    /// Icono: el del tono, el mismo que con caja.
    public static var badgePlainNeutralIconDefault: Color { Color("badge.plain.neutral.icon.default") }
    /// Etiqueta: el texto del cuerpo, no el del tono.
    public static var badgePlainNeutralTextDefault: Color { Color("badge.plain.neutral.text.default") }
    /// Relleno a izquierda y derecha: ninguno, para que el icono se alinee con el texto de al lado. Arriba y abajo, badge.padding-vertical, como con caja: así miden lo mismo en una fila.
    public static let badgePlainPaddingHorizontal: CGFloat = 0
    /// Icono: el del tono, el mismo que con caja.
    public static var badgePlainSuccessIconDefault: Color { Color("badge.plain.success.icon.default") }
    /// Etiqueta: el texto del cuerpo, no el del tono.
    public static var badgePlainSuccessTextDefault: Color { Color("badge.plain.success.text.default") }
    /// Icono: el del tono, el mismo que con caja.
    public static var badgePlainWarningIconDefault: Color { Color("badge.plain.warning.icon.default") }
    /// Etiqueta: el texto del cuerpo, no el del tono.
    public static var badgePlainWarningTextDefault: Color { Color("badge.plain.warning.text.default") }
    /// Fondo.
    public static var badgePromotionBgDefault: Color { Color("badge.promotion.bg.default") }
    /// Icono, del color de la etiqueta.
    public static var badgePromotionIconDefault: Color { Color("badge.promotion.icon.default") }
    /// Etiqueta.
    public static var badgePromotionTextDefault: Color { Color("badge.promotion.text.default") }
    /// Esquinas pequeñas: lo que no se pulsa no lleva forma de píldora.
    public static let badgeRadius: CGFloat = 4
    /// Fondo.
    public static var badgeSuccessBgDefault: Color { Color("badge.success.bg.default") }
    /// Icono, del color de la etiqueta.
    public static var badgeSuccessIconDefault: Color { Color("badge.success.icon.default") }
    /// Etiqueta.
    public static var badgeSuccessTextDefault: Color { Color("badge.success.text.default") }
    /// Fondo.
    public static var badgeWarningBgDefault: Color { Color("badge.warning.bg.default") }
    /// Icono, del color de la etiqueta.
    public static var badgeWarningIconDefault: Color { Color("badge.warning.icon.default") }
    /// Etiqueta.
    public static var badgeWarningTextDefault: Color { Color("badge.warning.text.default") }
    /// Grosor de borde de 1 px
    public static let borderWidth1: CGFloat = 1
    /// Grosor de borde de 2 px
    public static let borderWidth2: CGFloat = 2
    /// Grosor de borde de 3 px
    public static let borderWidth3: CGFloat = 3
    /// Grosor de borde de 0 px
    public static let borderWidthNone: CGFloat = 0
    /// Borde de máximo contraste con la superficie
    public static var borderContrast: Color { Color("border.contrast") }
    /// Borde de máximo contraste sobre una superficie invertida
    public static var borderContrastInverse: Color { Color("border.contrast-inverse") }
    /// Borde de campos y controles: 3,36:1 sobre blanco, por encima del 3:1 de WCAG 1.4.11.
    public static var borderDefault: Color { Color("border.default") }
    /// Borde deshabilitado
    public static var borderDisabled: Color { Color("border.disabled") }
    /// Borde de una opción seleccionada.
    public static var borderSelected: Color { Color("border.selected") }
    /// Borde en active
    public static var borderStatesActive: Color { Color("border.states.active") }
    /// Borde de error profundo
    public static var borderStatesErrorDeep: Color { Color("border.states.error.deep") }
    /// Borde de error
    public static var borderStatesErrorDefault: Color { Color("border.states.error.default") }
    /// Borde de error suave
    public static var borderStatesErrorSoft: Color { Color("border.states.error.soft") }
    /// Borde en hover
    public static var borderStatesHover: Color { Color("border.states.hover") }
    /// Borde informativo profundo
    public static var borderStatesInformationDeep: Color { Color("border.states.information.deep") }
    /// Borde informativo
    public static var borderStatesInformationDefault: Color { Color("border.states.information.default") }
    /// Borde informativo suave
    public static var borderStatesInformationSoft: Color { Color("border.states.information.soft") }
    /// Borde de éxito profundo
    public static var borderStatesSuccessDeep: Color { Color("border.states.success.deep") }
    /// Borde de éxito
    public static var borderStatesSuccessDefault: Color { Color("border.states.success.default") }
    /// Borde de éxito suave
    public static var borderStatesSuccessSoft: Color { Color("border.states.success.soft") }
    /// Borde de advertencia profundo
    public static var borderStatesWarningDeep: Color { Color("border.states.warning.deep") }
    /// Borde de advertencia
    public static var borderStatesWarningDefault: Color { Color("border.states.warning.default") }
    /// Borde de advertencia suave
    public static var borderStatesWarningSoft: Color { Color("border.states.warning.soft") }
    /// Divisores y bordes de tarjeta (decorativos).
    public static var borderSubtle: Color { Color("border.subtle") }
    public static let bottomNavItemFocusRingOffset: CGFloat = 2
    public static let bottomNavItemFocusRingWidth: CGFloat = 2
    public static let bottomNavItemFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Tamaño de la etiqueta.
    public static let bottomNavItemFontSize: CGFloat = 12
    /// Peso de la etiqueta de un destino sin elegir.
    public static let bottomNavItemFontWeight: Font.Weight = .regular
    /// Del indicador a la etiqueta.
    public static let bottomNavItemGap: CGFloat = 4
    /// Tamaño del icono.
    public static let bottomNavItemIconSize: CGFloat = 24
    /// Alto del indicador.
    public static let bottomNavItemIndicatorHeight: CGFloat = 32
    /// Ancho del indicador.
    public static let bottomNavItemIndicatorWidth: CGFloat = 56
    public static let bottomNavItemLineHeight: Double = 1.3
    /// De la etiqueta al borde de abajo de la barra, antes de la zona segura del sistema.
    public static let bottomNavItemPaddingBottom: CGFloat = 16
    /// Margen a cada lado de la etiqueta, dentro de su columna.
    public static let bottomNavItemPaddingHorizontal: CGFloat = 4
    /// Del borde de arriba de la barra al indicador.
    public static let bottomNavItemPaddingTop: CGFloat = 12
    /// Radio del indicador: una píldora.
    public static let bottomNavItemRadius: CGFloat = 999
    /// Peso de la etiqueta del destino elegido: la señal que no depende del color.
    public static let bottomNavItemSelectedFontWeight: Font.Weight = .semibold
    /// Anillo de foco de teclado, alrededor del destino.
    public static var bottomNavItemSelectedFocusRing: Color { Color("bottom-nav-item.selected.focus-ring") }
    public static var bottomNavItemSelectedIndicatorBgActive: Color { Color("bottom-nav-item.selected.indicator.bg.active") }
    public static var bottomNavItemSelectedIndicatorBgDefault: Color { Color("bottom-nav-item.selected.indicator.bg.default") }
    public static var bottomNavItemSelectedIndicatorBgHover: Color { Color("bottom-nav-item.selected.indicator.bg.hover") }
    public static var bottomNavItemSelectedIndicatorIconActive: Color { Color("bottom-nav-item.selected.indicator.icon.active") }
    public static var bottomNavItemSelectedIndicatorIconDefault: Color { Color("bottom-nav-item.selected.indicator.icon.default") }
    public static var bottomNavItemSelectedIndicatorIconHover: Color { Color("bottom-nav-item.selected.indicator.icon.hover") }
    public static var bottomNavItemSelectedLabelTextActive: Color { Color("bottom-nav-item.selected.label.text.active") }
    public static var bottomNavItemSelectedLabelTextDefault: Color { Color("bottom-nav-item.selected.label.text.default") }
    public static var bottomNavItemSelectedLabelTextHover: Color { Color("bottom-nav-item.selected.label.text.hover") }
    /// Lo que tarda el indicador en aparecer al elegir el destino.
    public static let bottomNavItemTransitionDuration: TimeInterval = 0.1
    public static let bottomNavItemTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Anillo de foco de teclado, alrededor del destino.
    public static var bottomNavItemUnselectedFocusRing: Color { Color("bottom-nav-item.unselected.focus-ring") }
    public static var bottomNavItemUnselectedIndicatorBgActive: Color { Color("bottom-nav-item.unselected.indicator.bg.active") }
    public static var bottomNavItemUnselectedIndicatorBgDefault: Color { Color("bottom-nav-item.unselected.indicator.bg.default") }
    public static var bottomNavItemUnselectedIndicatorBgHover: Color { Color("bottom-nav-item.unselected.indicator.bg.hover") }
    public static var bottomNavItemUnselectedIndicatorIconActive: Color { Color("bottom-nav-item.unselected.indicator.icon.active") }
    public static var bottomNavItemUnselectedIndicatorIconDefault: Color { Color("bottom-nav-item.unselected.indicator.icon.default") }
    public static var bottomNavItemUnselectedIndicatorIconHover: Color { Color("bottom-nav-item.unselected.indicator.icon.hover") }
    public static var bottomNavItemUnselectedLabelTextActive: Color { Color("bottom-nav-item.unselected.label.text.active") }
    public static var bottomNavItemUnselectedLabelTextDefault: Color { Color("bottom-nav-item.unselected.label.text.default") }
    public static var bottomNavItemUnselectedLabelTextHover: Color { Color("bottom-nav-item.unselected.label.text.hover") }
    /// Fondo de la barra, el de una superficie elevada: en Coppel Dark se separa del fondo de la pantalla.
    public static var bottomNavBg: Color { Color("bottom-nav.bg") }
    /// La línea divisoria de arriba, que separa la barra del contenido que pasa por debajo. Decorativa.
    public static var bottomNavBorder: Color { Color("bottom-nav.border") }
    /// Grosor de la línea divisoria.
    public static let bottomNavBorderWidth: CGFloat = 1
    /// Separación entre los Button de las acciones, como en el Modal.
    public static let bottomSheetActionsGap: CGFloat = 12
    /// Fondo de la hoja.
    public static var bottomSheetBgDefault: Color { Color("bottom-sheet.bg.default") }
    /// Grosor del borde de la hoja.
    public static let bottomSheetBorderWidth: CGFloat = 1
    /// Borde de la hoja. En Coppel Dark es lo que la separa del velo: la hoja da 1,43:1 contra el fondo velado y el borde, 5,78:1.
    public static var bottomSheetBorderDefault: Color { Color("bottom-sheet.border.default") }
    /// Separación entre la cabecera, el contenido y las acciones.
    public static let bottomSheetGap: CGFloat = 16
    /// Separación entre el asa y la cabecera.
    public static let bottomSheetHandleGap: CGFloat = 8
    /// Color del asa: 3,36:1 sobre la hoja en Coppel Light y 4,04:1 en Coppel Dark.
    public static var bottomSheetHandleBgDefault: Color { Color("bottom-sheet.handle.bg.default") }
    /// Alto del asa.
    public static let bottomSheetHandleHeight: CGFloat = 4
    /// Radio del asa: extremos redondos.
    public static let bottomSheetHandleRadius: CGFloat = 999
    /// Ancho del asa.
    public static let bottomSheetHandleWidth: CGFloat = 32
    /// Separación entre el título y cerrar.
    public static let bottomSheetHeaderGap: CGFloat = 12
    /// Orden de apilado de la hoja, encima del velo.
    public static let bottomSheetLayer: Double = 1400
    /// Ancho máximo de la hoja: con el teléfono en horizontal queda centrada.
    public static let bottomSheetMaxWidth: CGFloat = 640
    /// Relleno de abajo, que se suma a la zona segura del sistema.
    public static let bottomSheetPaddingBottom: CGFloat = 24
    /// Relleno a izquierda y derecha.
    public static let bottomSheetPaddingHorizontal: CGFloat = 16
    /// Relleno de arriba, encima del asa.
    public static let bottomSheetPaddingTop: CGFloat = 8
    /// Relleno de arriba cuando la hoja no lleva asa: el mismo que abajo.
    public static let bottomSheetPaddingTopWithoutHandle: CGFloat = 24
    /// Radio de las dos esquinas de arriba de la hoja; las de abajo van a escuadra.
    public static let bottomSheetRadius: CGFloat = 16
    /// Color del velo.
    public static var bottomSheetScrimBgDefault: Color { Color("bottom-sheet.scrim.bg.default") }
    /// Orden de apilado del velo.
    public static let bottomSheetScrimLayer: Double = 1300
    /// Sombra de la hoja sobre el velo.
    public static var bottomSheetShadow: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 16, blur: 32, spread: 0, inset: false)] }
    /// Color del título.
    public static var bottomSheetTitleTextDefault: Color { Color("bottom-sheet.title.text.default") }
    /// Estilo del título: subheader 1, el del título del Modal.
    public static let bottomSheetTitleTypography: DsTextStyle = DsTextStyle(size: 20, weight: .semibold, lineHeight: 26, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Distancia mínima de la hoja al borde de arriba de la pantalla cuando el contenido la llena: lo de detrás se sigue viendo.
    public static let bottomSheetTopMargin: CGFloat = 56
    /// Duración de la entrada y la salida: la hoja recorre más pantalla que la caja del Modal.
    public static let bottomSheetTransitionDuration: TimeInterval = 0.3
    /// Curva de entrada.
    public static let bottomSheetTransitionEasingEnter: DsEasing = DsEasing(0, 0, 0.58, 1)
    /// Curva de salida.
    public static let bottomSheetTransitionEasingExit: DsEasing = DsEasing(0.42, 0, 1, 1)
    /// Texto de la página actual.
    public static var breadcrumbCurrentTextDefault: Color { Color("breadcrumb.current.text.default") }
    /// Familia del texto de la página actual.
    public static let breadcrumbFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Peso de la página actual: 400, frente al 600 de los Links.
    public static let breadcrumbFontWeight: Font.Weight = .regular
    /// Separación entre un nivel y su separador, y entre filas si los niveles pasan a otra línea.
    public static let breadcrumbGap: CGFloat = 4
    /// Interlineado de la página actual, igual que el de los Links.
    public static let breadcrumbLineHeight: Double = 1.5
    /// Color del separador.
    public static var breadcrumbSeparatorIconDefault: Color { Color("breadcrumb.separator.icon.default") }
    /// Tamaño del texto de la página actual.
    public static let breadcrumbSizeLgFontSize: CGFloat = 16
    /// Tamaño del separador.
    public static let breadcrumbSizeLgSeparatorSize: CGFloat = 20
    /// Tamaño del texto de la página actual.
    public static let breadcrumbSizeMdFontSize: CGFloat = 14
    /// Tamaño del separador.
    public static let breadcrumbSizeMdSeparatorSize: CGFloat = 16
    /// Tamaño del texto de la página actual.
    public static let breadcrumbSizeSmFontSize: CGFloat = 12
    /// Tamaño del separador.
    public static let breadcrumbSizeSmSeparatorSize: CGFloat = 14
    public static let breakpoint2xl: CGFloat = 1536
    public static let breakpointLg: CGFloat = 1024
    public static let breakpointMd: CGFloat = 768
    public static let breakpointSm: CGFloat = 640
    public static let breakpointXl: CGFloat = 1280
    /// Grosor del borde. Las variantes sin borde lo pintan transparente: todas miden lo mismo.
    public static let buttonBorderWidth: CGFloat = 1
    /// Fondo pulsado.
    public static var buttonDangerBgActive: Color { Color("button.danger.bg.active") }
    /// Fondo en reposo.
    public static var buttonDangerBgDefault: Color { Color("button.danger.bg.default") }
    /// Fondo deshabilitado.
    public static var buttonDangerBgDisabled: Color { Color("button.danger.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var buttonDangerBgHover: Color { Color("button.danger.bg.hover") }
    /// Borde pulsado.
    public static var buttonDangerBorderActive: Color { Color("button.danger.border.active") }
    /// Borde en reposo.
    public static var buttonDangerBorderDefault: Color { Color("button.danger.border.default") }
    /// Borde deshabilitado.
    public static var buttonDangerBorderDisabled: Color { Color("button.danger.border.disabled") }
    /// Borde con el cursor encima.
    public static var buttonDangerBorderHover: Color { Color("button.danger.border.hover") }
    /// Color del anillo de foco.
    public static var buttonDangerFocusRing: Color { Color("button.danger.focus-ring") }
    /// Texto e icono pulsado.
    public static var buttonDangerTextActive: Color { Color("button.danger.text.active") }
    /// Texto e icono en reposo.
    public static var buttonDangerTextDefault: Color { Color("button.danger.text.default") }
    /// Texto e icono deshabilitado.
    public static var buttonDangerTextDisabled: Color { Color("button.danger.text.disabled") }
    /// Texto e icono con el cursor encima.
    public static var buttonDangerTextHover: Color { Color("button.danger.text.hover") }
    /// Separación entre el botón y su anillo.
    public static let buttonFocusRingOffset: CGFloat = 2
    /// Grosor del anillo de foco.
    public static let buttonFocusRingWidth: CGFloat = 2
    /// Familia del texto.
    public static let buttonFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Peso del texto.
    public static let buttonFontWeight: Font.Weight = .semibold
    /// Interlineado del texto.
    public static let buttonLineHeight: Double = 1.3
    /// Fondo pulsado.
    public static var buttonPrimaryBgActive: Color { Color("button.primary.bg.active") }
    /// Fondo en reposo.
    public static var buttonPrimaryBgDefault: Color { Color("button.primary.bg.default") }
    /// Fondo deshabilitado.
    public static var buttonPrimaryBgDisabled: Color { Color("button.primary.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var buttonPrimaryBgHover: Color { Color("button.primary.bg.hover") }
    /// Borde pulsado.
    public static var buttonPrimaryBorderActive: Color { Color("button.primary.border.active") }
    /// Borde en reposo.
    public static var buttonPrimaryBorderDefault: Color { Color("button.primary.border.default") }
    /// Borde deshabilitado.
    public static var buttonPrimaryBorderDisabled: Color { Color("button.primary.border.disabled") }
    /// Borde con el cursor encima.
    public static var buttonPrimaryBorderHover: Color { Color("button.primary.border.hover") }
    /// Color del anillo de foco.
    public static var buttonPrimaryFocusRing: Color { Color("button.primary.focus-ring") }
    /// Texto e icono pulsado.
    public static var buttonPrimaryTextActive: Color { Color("button.primary.text.active") }
    /// Texto e icono en reposo.
    public static var buttonPrimaryTextDefault: Color { Color("button.primary.text.default") }
    /// Texto e icono deshabilitado.
    public static var buttonPrimaryTextDisabled: Color { Color("button.primary.text.disabled") }
    /// Texto e icono con el cursor encima.
    public static var buttonPrimaryTextHover: Color { Color("button.primary.text.hover") }
    /// Esquinas: forma de píldora en los tres tamaños.
    public static let buttonRadius: CGFloat = 999
    /// Fondo pulsado.
    public static var buttonSecondaryInverseBgActive: Color { Color("button.secondary-inverse.bg.active") }
    /// Fondo en reposo.
    public static var buttonSecondaryInverseBgDefault: Color { Color("button.secondary-inverse.bg.default") }
    /// Fondo deshabilitado.
    public static var buttonSecondaryInverseBgDisabled: Color { Color("button.secondary-inverse.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var buttonSecondaryInverseBgHover: Color { Color("button.secondary-inverse.bg.hover") }
    /// Borde pulsado.
    public static var buttonSecondaryInverseBorderActive: Color { Color("button.secondary-inverse.border.active") }
    /// Borde en reposo.
    public static var buttonSecondaryInverseBorderDefault: Color { Color("button.secondary-inverse.border.default") }
    /// Borde deshabilitado.
    public static var buttonSecondaryInverseBorderDisabled: Color { Color("button.secondary-inverse.border.disabled") }
    /// Borde con el cursor encima.
    public static var buttonSecondaryInverseBorderHover: Color { Color("button.secondary-inverse.border.hover") }
    /// Color del anillo de foco.
    public static var buttonSecondaryInverseFocusRing: Color { Color("button.secondary-inverse.focus-ring") }
    /// Texto e icono pulsado.
    public static var buttonSecondaryInverseTextActive: Color { Color("button.secondary-inverse.text.active") }
    /// Texto e icono en reposo.
    public static var buttonSecondaryInverseTextDefault: Color { Color("button.secondary-inverse.text.default") }
    /// Texto e icono deshabilitado.
    public static var buttonSecondaryInverseTextDisabled: Color { Color("button.secondary-inverse.text.disabled") }
    /// Texto e icono con el cursor encima.
    public static var buttonSecondaryInverseTextHover: Color { Color("button.secondary-inverse.text.hover") }
    /// Fondo pulsado.
    public static var buttonSecondaryNeutralBgActive: Color { Color("button.secondary-neutral.bg.active") }
    /// Fondo en reposo.
    public static var buttonSecondaryNeutralBgDefault: Color { Color("button.secondary-neutral.bg.default") }
    /// Fondo deshabilitado.
    public static var buttonSecondaryNeutralBgDisabled: Color { Color("button.secondary-neutral.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var buttonSecondaryNeutralBgHover: Color { Color("button.secondary-neutral.bg.hover") }
    /// Borde pulsado.
    public static var buttonSecondaryNeutralBorderActive: Color { Color("button.secondary-neutral.border.active") }
    /// Borde en reposo.
    public static var buttonSecondaryNeutralBorderDefault: Color { Color("button.secondary-neutral.border.default") }
    /// Borde deshabilitado.
    public static var buttonSecondaryNeutralBorderDisabled: Color { Color("button.secondary-neutral.border.disabled") }
    /// Borde con el cursor encima.
    public static var buttonSecondaryNeutralBorderHover: Color { Color("button.secondary-neutral.border.hover") }
    /// Color del anillo de foco.
    public static var buttonSecondaryNeutralFocusRing: Color { Color("button.secondary-neutral.focus-ring") }
    /// Texto e icono pulsado.
    public static var buttonSecondaryNeutralTextActive: Color { Color("button.secondary-neutral.text.active") }
    /// Texto e icono en reposo.
    public static var buttonSecondaryNeutralTextDefault: Color { Color("button.secondary-neutral.text.default") }
    /// Texto e icono deshabilitado.
    public static var buttonSecondaryNeutralTextDisabled: Color { Color("button.secondary-neutral.text.disabled") }
    /// Texto e icono con el cursor encima.
    public static var buttonSecondaryNeutralTextHover: Color { Color("button.secondary-neutral.text.hover") }
    /// Fondo pulsado.
    public static var buttonSecondaryBgActive: Color { Color("button.secondary.bg.active") }
    /// Fondo en reposo.
    public static var buttonSecondaryBgDefault: Color { Color("button.secondary.bg.default") }
    /// Fondo deshabilitado.
    public static var buttonSecondaryBgDisabled: Color { Color("button.secondary.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var buttonSecondaryBgHover: Color { Color("button.secondary.bg.hover") }
    /// Borde pulsado.
    public static var buttonSecondaryBorderActive: Color { Color("button.secondary.border.active") }
    /// Borde en reposo.
    public static var buttonSecondaryBorderDefault: Color { Color("button.secondary.border.default") }
    /// Borde deshabilitado.
    public static var buttonSecondaryBorderDisabled: Color { Color("button.secondary.border.disabled") }
    /// Borde con el cursor encima.
    public static var buttonSecondaryBorderHover: Color { Color("button.secondary.border.hover") }
    /// Color del anillo de foco.
    public static var buttonSecondaryFocusRing: Color { Color("button.secondary.focus-ring") }
    /// Texto e icono pulsado.
    public static var buttonSecondaryTextActive: Color { Color("button.secondary.text.active") }
    /// Texto e icono en reposo.
    public static var buttonSecondaryTextDefault: Color { Color("button.secondary.text.default") }
    /// Texto e icono deshabilitado.
    public static var buttonSecondaryTextDisabled: Color { Color("button.secondary.text.disabled") }
    /// Texto e icono con el cursor encima.
    public static var buttonSecondaryTextHover: Color { Color("button.secondary.text.hover") }
    /// Tamaño del texto.
    public static let buttonSizeLgFontSize: CGFloat = 14
    /// Separación entre icono y texto.
    public static let buttonSizeLgGap: CGFloat = 8
    /// Alto del botón.
    public static let buttonSizeLgHeight: CGFloat = 48
    /// Tamaño del icono y del indicador de carga. Igual que el md: el icono no pasa del alto de línea de la etiqueta.
    public static let buttonSizeLgIconSize: CGFloat = 16
    /// Relleno a izquierda y derecha.
    public static let buttonSizeLgPaddingHorizontal: CGFloat = 24
    /// Tamaño del texto.
    public static let buttonSizeMdFontSize: CGFloat = 14
    /// Separación entre icono y texto.
    public static let buttonSizeMdGap: CGFloat = 8
    /// Alto del botón.
    public static let buttonSizeMdHeight: CGFloat = 40
    /// Tamaño del icono y del indicador de carga.
    public static let buttonSizeMdIconSize: CGFloat = 16
    /// Relleno a izquierda y derecha.
    public static let buttonSizeMdPaddingHorizontal: CGFloat = 20
    /// Tamaño del texto.
    public static let buttonSizeSmFontSize: CGFloat = 12
    /// Separación entre icono y texto.
    public static let buttonSizeSmGap: CGFloat = 6
    /// Alto del botón.
    public static let buttonSizeSmHeight: CGFloat = 32
    /// Tamaño del icono y del indicador de carga.
    public static let buttonSizeSmIconSize: CGFloat = 14
    /// Relleno a izquierda y derecha.
    public static let buttonSizeSmPaddingHorizontal: CGFloat = 16
    /// Fondo pulsado.
    public static var buttonTertiaryBgActive: Color { Color("button.tertiary.bg.active") }
    /// Fondo en reposo.
    public static var buttonTertiaryBgDefault: Color { Color("button.tertiary.bg.default") }
    /// Fondo deshabilitado.
    public static var buttonTertiaryBgDisabled: Color { Color("button.tertiary.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var buttonTertiaryBgHover: Color { Color("button.tertiary.bg.hover") }
    /// Borde pulsado.
    public static var buttonTertiaryBorderActive: Color { Color("button.tertiary.border.active") }
    /// Borde en reposo.
    public static var buttonTertiaryBorderDefault: Color { Color("button.tertiary.border.default") }
    /// Borde deshabilitado.
    public static var buttonTertiaryBorderDisabled: Color { Color("button.tertiary.border.disabled") }
    /// Borde con el cursor encima.
    public static var buttonTertiaryBorderHover: Color { Color("button.tertiary.border.hover") }
    /// Color del anillo de foco.
    public static var buttonTertiaryFocusRing: Color { Color("button.tertiary.focus-ring") }
    /// Texto e icono pulsado.
    public static var buttonTertiaryTextActive: Color { Color("button.tertiary.text.active") }
    /// Texto e icono en reposo.
    public static var buttonTertiaryTextDefault: Color { Color("button.tertiary.text.default") }
    /// Texto e icono deshabilitado.
    public static var buttonTertiaryTextDisabled: Color { Color("button.tertiary.text.disabled") }
    /// Texto e icono con el cursor encima.
    public static var buttonTertiaryTextHover: Color { Color("button.tertiary.text.hover") }
    /// Duración del cambio de fondo, texto y borde.
    public static let buttonTransitionDuration: TimeInterval = 0.2
    /// Curva del cambio de fondo, texto y borde.
    public static let buttonTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Grosor del borde de outline, igual en todos los estados: al pulsar cambia el color, no el grosor.
    public static let cardBorderWidth: CGFloat = 1
    /// Opacidad de una tarjeta deshabilitada: atenúa también su contenido, que no tiene colores propios de deshabilitado.
    public static let cardDisabledOpacity: Double = 0.5
    /// Fondo.
    public static var cardElevatedBgDefault: Color { Color("card.elevated.bg.default") }
    /// Sombra que la separa del fondo. No llega a 3:1: por eso no se pulsa.
    public static var cardElevatedShadow: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 2, blur: 4, spread: 0, inset: false)] }
    /// Anillo de foco de una tarjeta que se pulsa, por fuera.
    public static var cardFocusRing: Color { Color("card.focus-ring") }
    /// Separación entre el anillo y el borde.
    public static let cardFocusRingOffset: CGFloat = 2
    /// Grosor del anillo de foco.
    public static let cardFocusRingWidth: CGFloat = 2
    /// Separación con relleno lg.
    public static let cardGapLg: CGFloat = 16
    /// Separación con relleno md.
    public static let cardGapMd: CGFloat = 12
    /// Separación con relleno sm.
    public static let cardGapSm: CGFloat = 8
    /// Fondo al pulsar: no cambia, cambia el borde.
    public static var cardOutlineBgActive: Color { Color("card.outline.bg.active") }
    /// Fondo.
    public static var cardOutlineBgDefault: Color { Color("card.outline.bg.default") }
    /// Fondo de una tarjeta deshabilitada: la atenúa card.disabled-opacity.
    public static var cardOutlineBgDisabled: Color { Color("card.outline.bg.disabled") }
    /// Fondo con el cursor encima: no cambia, cambia el borde.
    public static var cardOutlineBgHover: Color { Color("card.outline.bg.hover") }
    /// Borde al pulsar.
    public static var cardOutlineBorderActive: Color { Color("card.outline.border.active") }
    /// Borde: el contorno de algo que solo se reconoce por su borde, 3:1 sobre las tres superficies.
    public static var cardOutlineBorderDefault: Color { Color("card.outline.border.default") }
    /// Borde de una tarjeta deshabilitada.
    public static var cardOutlineBorderDisabled: Color { Color("card.outline.border.disabled") }
    /// Borde con el cursor encima, en una tarjeta que se pulsa.
    public static var cardOutlineBorderHover: Color { Color("card.outline.border.hover") }
    /// Relleno de una tarjeta destacada.
    public static let cardPaddingLg: CGFloat = 24
    /// Relleno por defecto.
    public static let cardPaddingMd: CGFloat = 16
    /// Relleno en listas densas.
    public static let cardPaddingSm: CGFloat = 12
    /// Radio de las esquinas.
    public static let cardRadius: CGFloat = 8
    /// Lo que tarda el borde en cambiar con el cursor y al pulsar.
    public static let cardTransitionDuration: TimeInterval = 0.1
    /// Curva de ese cambio.
    public static let cardTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Del borde de las diapositivas a cada flecha, que va encima de ellas y centrada en alto.
    public static let carouselArrowInset: CGFloat = 8
    /// Entre dos diapositivas.
    public static let carouselGap: CGFloat = 16
    /// Entre la fila del título y las diapositivas.
    public static let carouselHeaderGap: CGFloat = 16
    /// Entre las diapositivas y la fila del indicador.
    public static let carouselIndicatorGap: CGFloat = 12
    /// Alto de todos los puntos y ancho de los que no son la página actual.
    public static let carouselPageIndicatorDotSize: CGFloat = 8
    /// Entre dos puntos.
    public static let carouselPageIndicatorGap: CGFloat = 8
    /// Radio de los puntos y de la píldora.
    public static let carouselPageIndicatorRadius: CGFloat = 999
    /// Ancho de la píldora de la página actual: la distingue por la forma, no solo por el color (WCAG 1.4.1).
    public static let carouselPageIndicatorSelectedWidth: CGFloat = 24
    /// Relleno de la página actual: el azul de acción que da 3:1 o más contra las tres superficies en los dos temas (WCAG 1.4.11). action.primary.bg.default daría 2,82:1 en Coppel Dark.
    public static var carouselPageIndicatorSelectedBgDefault: Color { Color("carousel.page-indicator.selected.bg.default") }
    /// Relleno de las demás páginas: el gris del contorno de lo que solo se reconoce por su forma, el de la casilla sin marcar del Checkbox, 3:1 o más contra las tres superficies en los dos temas. border.default da 2,03:1 en Coppel Light sobre surface.background.primary.
    public static var carouselPageIndicatorUnselectedBgDefault: Color { Color("carousel.page-indicator.unselected.bg.default") }
    /// Lo que asoma la siguiente diapositiva por debajo del punto de corte md, para que se vea que hay más. La primera no se corta.
    public static let carouselPeek: CGFloat = 32
    /// En las apps, el margen de la rejilla a cada lado: el título, «Ver todo», la primera diapositiva, la pausa y el final del desplazamiento quedan a esta distancia del borde de la pantalla, y las diapositivas lo atraviesan al desplazarse. En web el carrusel vive dentro del contenedor de la página y no lo usa. Vale lo que el margen de la rejilla en teléfono (grid.base.margin), por el semántico de espaciado, como el margen del Modal.
    public static let carouselScreenMargin: CGFloat = 12
    /// Entre el título y «Ver todo», en la misma fila.
    public static let carouselTitleGap: CGFloat = 16
    /// Color del título.
    public static var carouselTitleTextDefault: Color { Color("carousel.title.text.default") }
    /// Estilo del título: subheader 1, el del Drawer, el Modal y el BottomSheet.
    public static let carouselTitleTypography: DsTextStyle = DsTextStyle(size: 20, weight: .semibold, lineHeight: 26, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Lo que tardan las diapositivas en desplazarse de una página a otra, y la píldora del indicador en cambiar de sitio. Con movimiento reducido, nada.
    public static let carouselTransitionDuration: TimeInterval = 0.3
    /// Curva del desplazamiento.
    public static let carouselTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// El tono deep, como el del Checkbox y el del RadioGroup.
    public static var checkboxGroupErrorTextDefault: Color { Color("checkbox-group.error.text.default") }
    public static let checkboxGroupFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Entre opciones en fila.
    public static let checkboxGroupGapHorizontal: CGFloat = 24
    /// Entre opciones en columna.
    public static let checkboxGroupGapVertical: CGFloat = 8
    public static let checkboxGroupHelperFontSize: CGFloat = 12
    public static let checkboxGroupHelperFontWeight: Font.Weight = .regular
    public static var checkboxGroupHelperTextDefault: Color { Color("checkbox-group.helper.text.default") }
    public static var checkboxGroupHelperTextDisabled: Color { Color("checkbox-group.helper.text.disabled") }
    public static let checkboxGroupLegendFontSize: CGFloat = 16
    public static let checkboxGroupLegendFontWeight: Font.Weight = .semibold
    /// De la leyenda a la primera opción, o a la casilla madre.
    public static let checkboxGroupLegendGap: CGFloat = 8
    public static var checkboxGroupLegendTextDefault: Color { Color("checkbox-group.legend.text.default") }
    public static var checkboxGroupLegendTextDisabled: Color { Color("checkbox-group.legend.text.disabled") }
    public static let checkboxGroupLineHeight: Double = 1.5
    /// De la última opción al texto de ayuda o de error.
    public static let checkboxGroupTextGap: CGFloat = 4
    /// Grosor del contorno de la casilla.
    public static let checkboxBorderWidth: CGFloat = 2
    public static var checkboxCheckedInvalidBgActive: Color { Color("checkbox.checked-invalid.bg.active") }
    public static var checkboxCheckedInvalidBgDefault: Color { Color("checkbox.checked-invalid.bg.default") }
    public static var checkboxCheckedInvalidBgDisabled: Color { Color("checkbox.checked-invalid.bg.disabled") }
    public static var checkboxCheckedInvalidBgHover: Color { Color("checkbox.checked-invalid.bg.hover") }
    public static var checkboxCheckedInvalidBorderActive: Color { Color("checkbox.checked-invalid.border.active") }
    public static var checkboxCheckedInvalidBorderDefault: Color { Color("checkbox.checked-invalid.border.default") }
    public static var checkboxCheckedInvalidBorderDisabled: Color { Color("checkbox.checked-invalid.border.disabled") }
    public static var checkboxCheckedInvalidBorderHover: Color { Color("checkbox.checked-invalid.border.hover") }
    /// Anillo de foco de teclado.
    public static var checkboxCheckedInvalidFocusRing: Color { Color("checkbox.checked-invalid.focus-ring") }
    public static var checkboxCheckedInvalidIconActive: Color { Color("checkbox.checked-invalid.icon.active") }
    public static var checkboxCheckedInvalidIconDefault: Color { Color("checkbox.checked-invalid.icon.default") }
    public static var checkboxCheckedInvalidIconDisabled: Color { Color("checkbox.checked-invalid.icon.disabled") }
    public static var checkboxCheckedInvalidIconHover: Color { Color("checkbox.checked-invalid.icon.hover") }
    public static var checkboxCheckedBgActive: Color { Color("checkbox.checked.bg.active") }
    public static var checkboxCheckedBgDefault: Color { Color("checkbox.checked.bg.default") }
    public static var checkboxCheckedBgDisabled: Color { Color("checkbox.checked.bg.disabled") }
    public static var checkboxCheckedBgHover: Color { Color("checkbox.checked.bg.hover") }
    public static var checkboxCheckedBorderActive: Color { Color("checkbox.checked.border.active") }
    public static var checkboxCheckedBorderDefault: Color { Color("checkbox.checked.border.default") }
    public static var checkboxCheckedBorderDisabled: Color { Color("checkbox.checked.border.disabled") }
    public static var checkboxCheckedBorderHover: Color { Color("checkbox.checked.border.hover") }
    /// Anillo de foco de teclado.
    public static var checkboxCheckedFocusRing: Color { Color("checkbox.checked.focus-ring") }
    public static var checkboxCheckedIconActive: Color { Color("checkbox.checked.icon.active") }
    public static var checkboxCheckedIconDefault: Color { Color("checkbox.checked.icon.default") }
    public static var checkboxCheckedIconDisabled: Color { Color("checkbox.checked.icon.disabled") }
    public static var checkboxCheckedIconHover: Color { Color("checkbox.checked.icon.hover") }
    public static var checkboxErrorTextDefault: Color { Color("checkbox.error.text.default") }
    public static let checkboxFocusRingOffset: CGFloat = 2
    public static let checkboxFocusRingWidth: CGFloat = 2
    public static let checkboxFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Peso de la etiqueta. En Book (font-weight.body) pintaba el 65 % de la tinta del original de producción; en SmBd, el 116 % (13/11/2026).
    public static let checkboxFontWeight: Font.Weight = .semibold
    public static var checkboxHaloBgActive: Color { Color("checkbox.halo.bg.active") }
    public static var checkboxHaloBgHover: Color { Color("checkbox.halo.bg.hover") }
    /// Texto de ayuda y de error.
    public static let checkboxHelperFontSize: CGFloat = 12
    /// Peso del texto de ayuda y del de error.
    public static let checkboxHelperFontWeight: Font.Weight = .regular
    public static var checkboxHelperTextDefault: Color { Color("checkbox.helper.text.default") }
    public static var checkboxHelperTextDisabled: Color { Color("checkbox.helper.text.disabled") }
    public static var checkboxLabelTextDefault: Color { Color("checkbox.label.text.default") }
    public static var checkboxLabelTextDisabled: Color { Color("checkbox.label.text.disabled") }
    public static let checkboxLineHeight: Double = 1.5
    /// Grosor del trazo de la marca.
    public static let checkboxMarkWidth: CGFloat = 2
    /// Radio de la casilla.
    public static let checkboxRadius: CGFloat = 4
    public static let checkboxSizeLgBox: CGFloat = 20
    public static let checkboxSizeLgFontSize: CGFloat = 16
    public static let checkboxSizeLgGap: CGFloat = 8
    public static let checkboxSizeLgHalo: CGFloat = 32
    public static let checkboxSizeMdBox: CGFloat = 16
    public static let checkboxSizeMdFontSize: CGFloat = 16
    public static let checkboxSizeMdGap: CGFloat = 8
    public static let checkboxSizeMdHalo: CGFloat = 24
    /// Lado de la casilla.
    public static let checkboxSizeSmBox: CGFloat = 12
    /// Etiqueta.
    public static let checkboxSizeSmFontSize: CGFloat = 14
    /// Separación entre la casilla y la etiqueta. El texto de ayuda y el de error se sangran box + gap.
    public static let checkboxSizeSmGap: CGFloat = 6
    /// Diámetro del halo: sobresale de la casilla menos que la separación hasta la etiqueta, para no pisarla (13/11/2026).
    public static let checkboxSizeSmHalo: CGFloat = 20
    /// Separación entre la etiqueta y el texto de ayuda o de error.
    public static let checkboxTextGap: CGFloat = 2
    public static let checkboxTransitionDuration: TimeInterval = 0.1
    public static let checkboxTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    public static var checkboxUncheckedInvalidBgActive: Color { Color("checkbox.unchecked-invalid.bg.active") }
    public static var checkboxUncheckedInvalidBgDefault: Color { Color("checkbox.unchecked-invalid.bg.default") }
    public static var checkboxUncheckedInvalidBgDisabled: Color { Color("checkbox.unchecked-invalid.bg.disabled") }
    public static var checkboxUncheckedInvalidBgHover: Color { Color("checkbox.unchecked-invalid.bg.hover") }
    public static var checkboxUncheckedInvalidBorderActive: Color { Color("checkbox.unchecked-invalid.border.active") }
    public static var checkboxUncheckedInvalidBorderDefault: Color { Color("checkbox.unchecked-invalid.border.default") }
    public static var checkboxUncheckedInvalidBorderDisabled: Color { Color("checkbox.unchecked-invalid.border.disabled") }
    public static var checkboxUncheckedInvalidBorderHover: Color { Color("checkbox.unchecked-invalid.border.hover") }
    /// Anillo de foco de teclado.
    public static var checkboxUncheckedInvalidFocusRing: Color { Color("checkbox.unchecked-invalid.focus-ring") }
    public static var checkboxUncheckedBgActive: Color { Color("checkbox.unchecked.bg.active") }
    public static var checkboxUncheckedBgDefault: Color { Color("checkbox.unchecked.bg.default") }
    public static var checkboxUncheckedBgDisabled: Color { Color("checkbox.unchecked.bg.disabled") }
    public static var checkboxUncheckedBgHover: Color { Color("checkbox.unchecked.bg.hover") }
    public static var checkboxUncheckedBorderActive: Color { Color("checkbox.unchecked.border.active") }
    public static var checkboxUncheckedBorderDefault: Color { Color("checkbox.unchecked.border.default") }
    public static var checkboxUncheckedBorderDisabled: Color { Color("checkbox.unchecked.border.disabled") }
    public static var checkboxUncheckedBorderHover: Color { Color("checkbox.unchecked.border.hover") }
    /// Anillo de foco de teclado.
    public static var checkboxUncheckedFocusRing: Color { Color("checkbox.unchecked.focus-ring") }
    /// Espacio entre anterior y siguiente.
    public static let coachmarkActionsGap: CGFloat = 12
    /// Alto de la flecha; su base mide el doble. El mismo que tooltip.arrow-size.
    public static let coachmarkArrowSize: CGFloat = 8
    /// Color del borde visible de la flecha (los dos lados que salen de la tarjeta). Debe coincidir con coachmark.border.default.
    public static var coachmarkArrowBorder: Color { Color("coachmark.arrow.border") }
    /// Relleno del triángulo de la flecha. Debe coincidir con coachmark.bg.default.
    public static var coachmarkArrowFill: Color { Color("coachmark.arrow.fill") }
    /// Fondo de la tarjeta. Da 1,28:1 contra surface.background.subtle en Coppel Light y en Coppel Dark: la separa de la página el borde coachmark.border.default.
    public static var coachmarkBgDefault: Color { Color("coachmark.bg.default") }
    /// Grosor del borde de la tarjeta.
    public static let coachmarkBorderWidth: CGFloat = 1
    /// Borde de la tarjeta: sin velo, es lo único que la separa de la página. Contra surface.background.subtle da 4,15:1 en Coppel Light y 5,18:1 en Coppel Dark, por encima del 3:1 de WCAG 2.2 para componentes (border.default daba 2,62:1 en Light). El mismo criterio que la Card outline.
    public static var coachmarkBorderDefault: Color { Color("coachmark.border.default") }
    /// Color del contador de pasos «2 de 5». Secundario para no competir con el título.
    public static var coachmarkCounterText: Color { Color("coachmark.counter.text") }
    /// Tipografía del contador.
    public static let coachmarkCounterTypography: DsTextStyle = DsTextStyle(size: 12, weight: .regular, lineHeight: 18, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Color del texto de apoyo: más claro que el título, para que se lean como dos niveles.
    public static var coachmarkDescriptionText: Color { Color("coachmark.description.text") }
    /// Tipografía del texto de apoyo.
    public static let coachmarkDescriptionTypography: DsTextStyle = DsTextStyle(size: 14, weight: .regular, lineHeight: 21, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Espacio entre la cabecera, la descripción y las acciones.
    public static let coachmarkGap: CGFloat = 12
    /// Espacio entre el contador, el título y el cerrar dentro de la cabecera.
    public static let coachmarkHeaderGap: CGFloat = 8
    /// Capa del coachmark. Por encima de los dropdowns, por debajo de los modales.
    public static let coachmarkLayer: Double = 1500
    /// Ancho máximo de la tarjeta. Reutiliza size.message.min-width (288 px) a la espera de que se apruebe size.coachmark.max-width a 320 px.
    public static let coachmarkMaxWidth: CGFloat = 288
    /// Relleno interior de la tarjeta.
    public static let coachmarkPadding: CGFloat = 16
    /// Radio de la tarjeta.
    public static let coachmarkRadius: CGFloat = 16
    /// Sombra de la tarjeta. Popover-level: más visible que un dropdown, menos que un modal.
    public static var coachmarkShadow: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 4, blur: 8, spread: 0, inset: false)] }
    /// Color del título del paso.
    public static var coachmarkTitleText: Color { Color("coachmark.title.text") }
    /// Tipografía del título. subheader.2 (semibold, 18 px en escritorio y 16 en móvil) equilibra jerarquía y compacidad en una tarjeta de 288 px.
    public static let coachmarkTitleTypography: DsTextStyle = DsTextStyle(size: 18, weight: .semibold, lineHeight: 23.4, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Duración de la animación de entrada y salida.
    public static let coachmarkTransitionDuration: TimeInterval = 0.2
    /// Curva de aceleración al entrar.
    public static let coachmarkTransitionEasingEnter: DsEasing = DsEasing(0, 0, 0.58, 1)
    /// Curva de aceleración al salir.
    public static let coachmarkTransitionEasingExit: DsEasing = DsEasing(0.42, 0, 1, 1)
    /// Negro al 50 %: velo detrás de un modal.
    public static var colorAlphaBlack50: Color { Color("color.alpha.black-50") }
    /// Negro puro: base de las sombras y del velo.
    public static var colorBaseBlack: Color { Color("color.base.black") }
    /// Sin color: fondo o borde que no se pinta.
    public static var colorBaseTransparent: Color { Color("color.base.transparent") }
    /// Blanco puro: texto sobre los rellenos de acción y fondo de las superficies elevadas.
    public static var colorBaseWhite: Color { Color("color.base.white") }
    public static var colorBlue50: Color { Color("color.blue.50") }
    public static var colorBlue100: Color { Color("color.blue.100") }
    public static var colorBlue200: Color { Color("color.blue.200") }
    public static var colorBlue300: Color { Color("color.blue.300") }
    public static var colorBlue400: Color { Color("color.blue.400") }
    public static var colorBlue500: Color { Color("color.blue.500") }
    public static var colorBlue600: Color { Color("color.blue.600") }
    public static var colorBlue700: Color { Color("color.blue.700") }
    public static var colorBlue800: Color { Color("color.blue.800") }
    public static var colorBlue900: Color { Color("color.blue.900") }
    public static var colorBrown50: Color { Color("color.brown.50") }
    public static var colorBrown100: Color { Color("color.brown.100") }
    public static var colorBrown200: Color { Color("color.brown.200") }
    public static var colorBrown300: Color { Color("color.brown.300") }
    public static var colorBrown400: Color { Color("color.brown.400") }
    public static var colorBrown500: Color { Color("color.brown.500") }
    public static var colorBrown600: Color { Color("color.brown.600") }
    public static var colorBrown700: Color { Color("color.brown.700") }
    public static var colorBrown800: Color { Color("color.brown.800") }
    public static var colorBrown900: Color { Color("color.brown.900") }
    public static var colorCrimson50: Color { Color("color.crimson.50") }
    public static var colorCrimson100: Color { Color("color.crimson.100") }
    public static var colorCrimson200: Color { Color("color.crimson.200") }
    public static var colorCrimson300: Color { Color("color.crimson.300") }
    public static var colorCrimson400: Color { Color("color.crimson.400") }
    public static var colorCrimson500: Color { Color("color.crimson.500") }
    public static var colorCrimson600: Color { Color("color.crimson.600") }
    public static var colorCrimson700: Color { Color("color.crimson.700") }
    public static var colorCrimson800: Color { Color("color.crimson.800") }
    public static var colorCrimson900: Color { Color("color.crimson.900") }
    public static var colorGreen50: Color { Color("color.green.50") }
    public static var colorGreen100: Color { Color("color.green.100") }
    public static var colorGreen200: Color { Color("color.green.200") }
    public static var colorGreen300: Color { Color("color.green.300") }
    public static var colorGreen400: Color { Color("color.green.400") }
    public static var colorGreen500: Color { Color("color.green.500") }
    public static var colorGreen600: Color { Color("color.green.600") }
    public static var colorGreen700: Color { Color("color.green.700") }
    public static var colorGreen800: Color { Color("color.green.800") }
    public static var colorGreen900: Color { Color("color.green.900") }
    public static var colorGrey50: Color { Color("color.grey.50") }
    public static var colorGrey100: Color { Color("color.grey.100") }
    public static var colorGrey200: Color { Color("color.grey.200") }
    public static var colorGrey300: Color { Color("color.grey.300") }
    public static var colorGrey400: Color { Color("color.grey.400") }
    public static var colorGrey500: Color { Color("color.grey.500") }
    public static var colorGrey600: Color { Color("color.grey.600") }
    public static var colorGrey700: Color { Color("color.grey.700") }
    public static var colorGrey800: Color { Color("color.grey.800") }
    public static var colorGrey900: Color { Color("color.grey.900") }
    public static var colorLime50: Color { Color("color.lime.50") }
    public static var colorLime100: Color { Color("color.lime.100") }
    public static var colorLime200: Color { Color("color.lime.200") }
    public static var colorLime300: Color { Color("color.lime.300") }
    public static var colorLime400: Color { Color("color.lime.400") }
    public static var colorLime500: Color { Color("color.lime.500") }
    public static var colorLime600: Color { Color("color.lime.600") }
    public static var colorLime700: Color { Color("color.lime.700") }
    public static var colorLime800: Color { Color("color.lime.800") }
    public static var colorLime900: Color { Color("color.lime.900") }
    public static var colorNavy50: Color { Color("color.navy.50") }
    public static var colorNavy100: Color { Color("color.navy.100") }
    public static var colorNavy200: Color { Color("color.navy.200") }
    public static var colorNavy300: Color { Color("color.navy.300") }
    public static var colorNavy400: Color { Color("color.navy.400") }
    public static var colorNavy500: Color { Color("color.navy.500") }
    public static var colorNavy600: Color { Color("color.navy.600") }
    public static var colorNavy700: Color { Color("color.navy.700") }
    public static var colorNavy800: Color { Color("color.navy.800") }
    public static var colorNavy900: Color { Color("color.navy.900") }
    public static var colorOrange50: Color { Color("color.orange.50") }
    public static var colorOrange100: Color { Color("color.orange.100") }
    public static var colorOrange200: Color { Color("color.orange.200") }
    public static var colorOrange300: Color { Color("color.orange.300") }
    public static var colorOrange400: Color { Color("color.orange.400") }
    public static var colorOrange500: Color { Color("color.orange.500") }
    public static var colorOrange600: Color { Color("color.orange.600") }
    public static var colorOrange700: Color { Color("color.orange.700") }
    public static var colorOrange800: Color { Color("color.orange.800") }
    public static var colorOrange900: Color { Color("color.orange.900") }
    public static var colorPink50: Color { Color("color.pink.50") }
    public static var colorPink100: Color { Color("color.pink.100") }
    public static var colorPink200: Color { Color("color.pink.200") }
    public static var colorPink300: Color { Color("color.pink.300") }
    public static var colorPink400: Color { Color("color.pink.400") }
    public static var colorPink500: Color { Color("color.pink.500") }
    public static var colorPink600: Color { Color("color.pink.600") }
    public static var colorPink700: Color { Color("color.pink.700") }
    public static var colorPink800: Color { Color("color.pink.800") }
    public static var colorPink900: Color { Color("color.pink.900") }
    public static var colorPurple50: Color { Color("color.purple.50") }
    public static var colorPurple100: Color { Color("color.purple.100") }
    public static var colorPurple200: Color { Color("color.purple.200") }
    public static var colorPurple300: Color { Color("color.purple.300") }
    public static var colorPurple400: Color { Color("color.purple.400") }
    public static var colorPurple500: Color { Color("color.purple.500") }
    public static var colorPurple600: Color { Color("color.purple.600") }
    public static var colorPurple700: Color { Color("color.purple.700") }
    public static var colorPurple800: Color { Color("color.purple.800") }
    public static var colorPurple900: Color { Color("color.purple.900") }
    public static var colorRed50: Color { Color("color.red.50") }
    public static var colorRed100: Color { Color("color.red.100") }
    public static var colorRed200: Color { Color("color.red.200") }
    public static var colorRed300: Color { Color("color.red.300") }
    public static var colorRed400: Color { Color("color.red.400") }
    public static var colorRed500: Color { Color("color.red.500") }
    public static var colorRed600: Color { Color("color.red.600") }
    public static var colorRed700: Color { Color("color.red.700") }
    public static var colorRed800: Color { Color("color.red.800") }
    public static var colorRed900: Color { Color("color.red.900") }
    public static var colorSky50: Color { Color("color.sky.50") }
    public static var colorSky100: Color { Color("color.sky.100") }
    public static var colorSky200: Color { Color("color.sky.200") }
    public static var colorSky300: Color { Color("color.sky.300") }
    public static var colorSky400: Color { Color("color.sky.400") }
    public static var colorSky500: Color { Color("color.sky.500") }
    public static var colorSky600: Color { Color("color.sky.600") }
    public static var colorSky700: Color { Color("color.sky.700") }
    public static var colorSky800: Color { Color("color.sky.800") }
    public static var colorSky900: Color { Color("color.sky.900") }
    public static var colorYellow50: Color { Color("color.yellow.50") }
    public static var colorYellow100: Color { Color("color.yellow.100") }
    public static var colorYellow200: Color { Color("color.yellow.200") }
    public static var colorYellow300: Color { Color("color.yellow.300") }
    public static var colorYellow400: Color { Color("color.yellow.400") }
    public static var colorYellow500: Color { Color("color.yellow.500") }
    public static var colorYellow600: Color { Color("color.yellow.600") }
    public static var colorYellow700: Color { Color("color.yellow.700") }
    public static var colorYellow800: Color { Color("color.yellow.800") }
    public static var colorYellow900: Color { Color("color.yellow.900") }
    /// El fondo de cada caja: el inverso de la superficie, como el Tooltip, para que la cuenta destaque en Coppel Light y en Coppel Dark.
    public static var countdownBoxedBgDefault: Color { Color("countdown.boxed.bg.default") }
    /// La cifra y el nombre de la unidad dentro de la caja.
    public static var countdownBoxedTextDefault: Color { Color("countdown.boxed.text.default") }
    /// «La oferta terminó»: el color del texto, no el de un error. Que terminó lo dice el texto.
    public static var countdownEndedTextDefault: Color { Color("countdown.ended.text.default") }
    /// La cifra y el nombre de la unidad.
    public static var countdownInlineTextDefault: Color { Color("countdown.inline.text.default") }
    /// La cifra, en 600 sobre el estilo del texto, para que se distinga de la etiqueta.
    public static let countdownInlineValueFontWeight: Font.Weight = .semibold
    /// Separación entre la etiqueta y las unidades: debajo en boxed, al lado en inline.
    public static let countdownLabelGap: CGFloat = 8
    /// La etiqueta, en las dos variantes.
    public static var countdownLabelTextDefault: Color { Color("countdown.label.text.default") }
    /// Separación entre la última unidad y la pausa.
    public static let countdownPauseGap: CGFloat = 8
    /// Radio de cada caja en boxed.
    public static let countdownRadius: CGFloat = 8
    /// Separación entre dos cajas en boxed, y entre dos unidades en inline.
    public static let countdownSizeLgGap: CGFloat = 8
    /// La etiqueta, la línea de inline y el texto del final, en lg: 16.
    public static let countdownSizeLgLabelTypography: DsTextStyle = DsTextStyle(size: 16, weight: .regular, lineHeight: 24, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Ancho mínimo de cada caja en boxed lg. Todas las cajas de una cuenta miden lo que la más ancha.
    public static let countdownSizeLgMinWidth: CGFloat = 48
    /// Relleno a cada lado de la caja.
    public static let countdownSizeLgPaddingHorizontal: CGFloat = 12
    /// Relleno de arriba y de abajo de cada caja.
    public static let countdownSizeLgPaddingVertical: CGFloat = 8
    /// La cifra en boxed lg: 24, en 600.
    public static let countdownSizeLgTypography: DsTextStyle = DsTextStyle(size: 24, weight: .semibold, lineHeight: 31.2, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// El nombre de la unidad en boxed lg: 14.
    public static let countdownSizeLgUnitLabelTypography: DsTextStyle = DsTextStyle(size: 14, weight: .regular, lineHeight: 21, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Separación entre dos cajas en boxed, y entre dos unidades en inline.
    public static let countdownSizeMdGap: CGFloat = 4
    /// La etiqueta, la línea de inline y el texto del final, en md: 14.
    public static let countdownSizeMdLabelTypography: DsTextStyle = DsTextStyle(size: 14, weight: .regular, lineHeight: 21, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Ancho mínimo de cada caja en boxed md. Todas las cajas de una cuenta miden lo que la más ancha.
    public static let countdownSizeMdMinWidth: CGFloat = 48
    /// Relleno a cada lado de la caja.
    public static let countdownSizeMdPaddingHorizontal: CGFloat = 8
    /// Relleno de arriba y de abajo de cada caja; su alto es el de la cifra y el nombre de la unidad.
    public static let countdownSizeMdPaddingVertical: CGFloat = 4
    /// La cifra en boxed md: 18, en 600.
    public static let countdownSizeMdTypography: DsTextStyle = DsTextStyle(size: 18, weight: .semibold, lineHeight: 23.4, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// El nombre de la unidad en boxed md: 12.
    public static let countdownSizeMdUnitLabelTypography: DsTextStyle = DsTextStyle(size: 12, weight: .regular, lineHeight: 18, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Relleno del punto: 3:1 sobre las tres superficies en los dos temas.
    public static var counterBadgeDotBgDefault: Color { Color("counter-badge.dot.bg.default") }
    /// Cuánto entra el borde inicial del punto desde el borde final del icono del ancla: queda dentro de su esquina.
    public static let counterBadgeDotOffsetX: CGFloat = 8
    /// Cuánto sobresale el punto por encima del icono del ancla: nada.
    public static let counterBadgeDotOffsetY: CGFloat = 0
    /// Lado del punto.
    public static let counterBadgeDotSize: CGFloat = 8
    /// Familia de la cifra.
    public static let counterBadgeFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Tamaño de la cifra.
    public static let counterBadgeFontSize: CGFloat = 12
    /// Peso de la cifra: 600, para que se lea pequeña y sobre rojo.
    public static let counterBadgeFontWeight: Font.Weight = .semibold
    /// Fondo de la píldora en línea.
    public static var counterBadgeInlineBgDefault: Color { Color("counter-badge.inline.bg.default") }
    /// La cifra en línea: 4,5:1 o más sobre su fondo en los dos temas.
    public static var counterBadgeInlineTextDefault: Color { Color("counter-badge.inline.text.default") }
    /// Interlineado de la cifra: una sola línea.
    public static let counterBadgeLineHeight: Double = 1.3
    /// Fondo de la píldora.
    public static var counterBadgeNumberBgDefault: Color { Color("counter-badge.number.bg.default") }
    /// Alto de la píldora.
    public static let counterBadgeNumberHeight: CGFloat = 16
    /// Ancho mínimo: con una cifra, un círculo.
    public static let counterBadgeNumberMinWidth: CGFloat = 16
    /// Cuánto entra el borde inicial de la píldora desde el borde final del icono del ancla.
    public static let counterBadgeNumberOffsetX: CGFloat = 12
    /// Cuánto sobresale la píldora por encima del icono del ancla.
    public static let counterBadgeNumberOffsetY: CGFloat = 4
    /// Relleno a izquierda y derecha, con dos cifras o más.
    public static let counterBadgeNumberPaddingHorizontal: CGFloat = 4
    /// La cifra: 4,5:1 sobre su fondo en los dos temas.
    public static var counterBadgeNumberTextDefault: Color { Color("counter-badge.number.text.default") }
    /// Radio completo: la píldora y el punto son redondos.
    public static let counterBadgeRadius: CGFloat = 999
    public static var datePickerActionFocusRing: Color { Color("date-picker.action.focus-ring") }
    public static var datePickerActionHaloActive: Color { Color("date-picker.action.halo.active") }
    public static var datePickerActionHaloHover: Color { Color("date-picker.action.halo.hover") }
    public static var datePickerActionIconActive: Color { Color("date-picker.action.icon.active") }
    public static var datePickerActionIconDefault: Color { Color("date-picker.action.icon.default") }
    public static var datePickerActionIconDisabled: Color { Color("date-picker.action.icon.disabled") }
    public static var datePickerActionIconHover: Color { Color("date-picker.action.icon.hover") }
    public static var datePickerBoxBgDefault: Color { Color("date-picker.box.bg.default") }
    public static var datePickerBoxBgDisabled: Color { Color("date-picker.box.bg.disabled") }
    public static var datePickerBoxBgFocus: Color { Color("date-picker.box.bg.focus") }
    public static var datePickerBoxBgHover: Color { Color("date-picker.box.bg.hover") }
    public static var datePickerBoxBgReadOnly: Color { Color("date-picker.box.bg.read-only") }
    public static let datePickerBoxBorderWidthDefault: CGFloat = 1
    /// Con foco y con error.
    public static let datePickerBoxBorderWidthFocus: CGFloat = 2
    /// Borde de reposo: 3:1 sobre las tres superficies, como el TextField.
    public static var datePickerBoxBorderDefault: Color { Color("date-picker.box.border.default") }
    public static var datePickerBoxBorderDisabled: Color { Color("date-picker.box.border.disabled") }
    public static var datePickerBoxBorderFocus: Color { Color("date-picker.box.border.focus") }
    public static var datePickerBoxBorderHover: Color { Color("date-picker.box.border.hover") }
    public static var datePickerBoxBorderInvalid: Color { Color("date-picker.box.border.invalid") }
    public static var datePickerBoxBorderReadOnly: Color { Color("date-picker.box.border.read-only") }
    public static var datePickerCalendarBg: Color { Color("date-picker.calendar.bg") }
    public static var datePickerCalendarBorder: Color { Color("date-picker.calendar.border") }
    public static let datePickerCalendarBorderWidth: CGFloat = 1
    /// Separación entre la caja y el calendario, en web.
    public static let datePickerCalendarGap: CGFloat = 4
    public static let datePickerCalendarLayer: Double = 1000
    public static let datePickerCalendarPadding: CGFloat = 12
    public static let datePickerCalendarRadius: CGFloat = 12
    public static var datePickerCalendarShadow: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 4, blur: 8, spread: 0, inset: false)] }
    public static let datePickerDayRadius: CGFloat = 999
    public static var datePickerDayBgActive: Color { Color("date-picker.day.bg.active") }
    public static var datePickerDayBgDefault: Color { Color("date-picker.day.bg.default") }
    public static var datePickerDayBgDisabled: Color { Color("date-picker.day.bg.disabled") }
    public static var datePickerDayBgHover: Color { Color("date-picker.day.bg.hover") }
    public static var datePickerDayFocusRing: Color { Color("date-picker.day.focus-ring") }
    public static var datePickerDayTextActive: Color { Color("date-picker.day.text.active") }
    public static var datePickerDayTextDefault: Color { Color("date-picker.day.text.default") }
    /// Fuera de rango o no disponible: exento de contraste (WCAG 1.4.3). El no disponible lleva además el texto tachado.
    public static var datePickerDayTextDisabled: Color { Color("date-picker.day.text.disabled") }
    public static var datePickerDayTextHover: Color { Color("date-picker.day.text.hover") }
    public static var datePickerErrorIcon: Color { Color("date-picker.error.icon") }
    public static var datePickerErrorText: Color { Color("date-picker.error.text") }
    public static let datePickerFocusRingOffset: CGFloat = 2
    public static let datePickerFocusRingWidth: CGFloat = 2
    public static let datePickerFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    public static let datePickerFontWeight: Font.Weight = .regular
    public static let datePickerHelperFontSize: CGFloat = 12
    public static let datePickerHelperGap: CGFloat = 4
    public static let datePickerHelperIcon: CGFloat = 16
    public static var datePickerHelperTextDefault: Color { Color("date-picker.helper.text.default") }
    public static var datePickerHelperTextDisabled: Color { Color("date-picker.helper.text.disabled") }
    public static let datePickerLabelFontSize: CGFloat = 14
    public static let datePickerLabelFontWeight: Font.Weight = .semibold
    public static let datePickerLabelGap: CGFloat = 6
    public static var datePickerLabelTextDefault: Color { Color("date-picker.label.text.default") }
    public static var datePickerLabelTextDisabled: Color { Color("date-picker.label.text.disabled") }
    public static let datePickerLineHeight: Double = 1.5
    public static let datePickerMonthFontSize: CGFloat = 16
    public static let datePickerMonthFontWeight: Font.Weight = .semibold
    /// Mes y año de la cabecera: «agosto de 2026».
    public static var datePickerMonthText: Color { Color("date-picker.month.text") }
    public static var datePickerNavFocusRing: Color { Color("date-picker.nav.focus-ring") }
    public static var datePickerNavHaloActive: Color { Color("date-picker.nav.halo.active") }
    public static var datePickerNavHaloHover: Color { Color("date-picker.nav.halo.hover") }
    public static var datePickerNavIconActive: Color { Color("date-picker.nav.icon.active") }
    public static var datePickerNavIconDefault: Color { Color("date-picker.nav.icon.default") }
    /// En el mes de config.min o de config.max.
    public static var datePickerNavIconDisabled: Color { Color("date-picker.nav.icon.disabled") }
    public static var datePickerNavIconHover: Color { Color("date-picker.nav.icon.hover") }
    public static let datePickerRadius: CGFloat = 8
    public static let datePickerSelectedFontWeight: Font.Weight = .semibold
    public static var datePickerSelectedBgActive: Color { Color("date-picker.selected.bg.active") }
    public static var datePickerSelectedBgDefault: Color { Color("date-picker.selected.bg.default") }
    public static var datePickerSelectedBgDisabled: Color { Color("date-picker.selected.bg.disabled") }
    public static var datePickerSelectedBgHover: Color { Color("date-picker.selected.bg.hover") }
    public static var datePickerSelectedTextActive: Color { Color("date-picker.selected.text.active") }
    public static var datePickerSelectedTextDefault: Color { Color("date-picker.selected.text.default") }
    public static var datePickerSelectedTextDisabled: Color { Color("date-picker.selected.text.disabled") }
    public static var datePickerSelectedTextHover: Color { Color("date-picker.selected.text.hover") }
    public static let datePickerSizeLgAction: CGFloat = 32
    /// Lado de la celda de cada día y de los botones de mes, que es también su área de pulsación.
    public static let datePickerSizeLgDay: CGFloat = 48
    public static let datePickerSizeLgDayFontSize: CGFloat = 16
    public static let datePickerSizeLgFontSize: CGFloat = 16
    public static let datePickerSizeLgGap: CGFloat = 8
    public static let datePickerSizeLgHeight: CGFloat = 48
    public static let datePickerSizeLgIcon: CGFloat = 20
    public static let datePickerSizeLgPaddingHorizontal: CGFloat = 16
    public static let datePickerSizeMdAction: CGFloat = 32
    /// Lado de la celda de cada día y de los botones de mes, que es también su área de pulsación.
    public static let datePickerSizeMdDay: CGFloat = 40
    public static let datePickerSizeMdDayFontSize: CGFloat = 14
    public static let datePickerSizeMdFontSize: CGFloat = 16
    public static let datePickerSizeMdGap: CGFloat = 8
    public static let datePickerSizeMdHeight: CGFloat = 40
    public static let datePickerSizeMdIcon: CGFloat = 20
    public static let datePickerSizeMdPaddingHorizontal: CGFloat = 12
    public static let datePickerSizeSmAction: CGFloat = 24
    /// Lado de la celda de cada día y de los botones de mes, que es también su área de pulsación.
    public static let datePickerSizeSmDay: CGFloat = 32
    public static let datePickerSizeSmDayFontSize: CGFloat = 12
    public static let datePickerSizeSmFontSize: CGFloat = 14
    public static let datePickerSizeSmGap: CGFloat = 6
    public static let datePickerSizeSmHeight: CGFloat = 32
    public static let datePickerSizeSmIcon: CGFloat = 16
    public static let datePickerSizeSmPaddingHorizontal: CGFloat = 8
    public static let datePickerTodayBorderWidth: CGFloat = 1
    /// El anillo del día de hoy: lo marca sin depender del color, con el anillo y con «hoy» en su nombre accesible.
    public static var datePickerTodayBorder: Color { Color("date-picker.today.border") }
    public static let datePickerTransitionDuration: TimeInterval = 0.1
    public static let datePickerTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    public static var datePickerValueTextDefault: Color { Color("date-picker.value.text.default") }
    public static var datePickerValueTextDisabled: Color { Color("date-picker.value.text.disabled") }
    /// El formato DD/MM/AAAA con la caja vacía.
    public static var datePickerValueTextPlaceholder: Color { Color("date-picker.value.text.placeholder") }
    /// El placeholder de un campo vacío de solo lectura, sobre box.bg.read-only: 6,91:1 en Coppel Light y 8,49:1 en Coppel Dark. Con field.text.placeholder se quedaba en 4,15:1 en Light.
    public static var datePickerValueTextPlaceholderReadOnly: Color { Color("date-picker.value.text.placeholder-read-only") }
    public static let datePickerWeekdayFontSize: CGFloat = 12
    /// Las abreviaturas de los días de la semana, de lunes a domingo.
    public static var datePickerWeekdayText: Color { Color("date-picker.weekday.text") }
    /// En config.orientation horizontal, entre la columna del término y la del valor, y entre el valor y la acción.
    public static let descriptionListItemColumnGap: CGFloat = 16
    public static let descriptionListItemEmphasizedFontWeight: Font.Weight = .bold
    public static var descriptionListItemEmphasizedTextDefault: Color { Color("description-list-item.emphasized.text.default") }
    public static let descriptionListItemFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Tamaño del término y del valor, igual en los dos tamaños y en las tres plataformas.
    public static let descriptionListItemFontSize: CGFloat = 14
    /// Peso del término y del valor; la fila destacada lleva description-list-item.emphasized.font-weight.
    public static let descriptionListItemFontWeight: Font.Weight = .regular
    public static let descriptionListItemLineHeight: Double = 1.5
    /// En config.orientation vertical, entre el término y el valor.
    public static let descriptionListItemRowGap: CGFloat = 4
    /// Por defecto: especificaciones, detalle del pedido y Mi cuenta.
    public static let descriptionListItemSizeMdPaddingVertical: CGFloat = 12
    /// Compacta: el resumen de compra o de crédito, con filas cortas.
    public static let descriptionListItemSizeSmPaddingVertical: CGFloat = 8
    /// Más suave que el valor: se lee primero el dato, y el término lo nombra.
    public static var descriptionListItemTermTextDefault: Color { Color("description-list-item.term.text.default") }
    public static var descriptionListItemValueTextDefault: Color { Color("description-list-item.value.text.default") }
    public static let descriptionListFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Peso de la lista; el título lleva description-list.title.font-weight.
    public static let descriptionListFontWeight: Font.Weight = .regular
    /// Entre el título y la primera fila.
    public static let descriptionListGap: CGFloat = 8
    /// Interlineado del título, que suele ir en una línea.
    public static let descriptionListLineHeight: Double = 1.3
    public static let descriptionListTitleFontSize: CGFloat = 16
    public static let descriptionListTitleFontWeight: Font.Weight = .semibold
    public static var descriptionListTitleTextDefault: Color { Color("description-list.title.text.default") }
    /// Grosor de la línea, el mismo en las dos variantes y en las dos orientaciones.
    public static let dividerBorderWidth: CGFloat = 1
    /// Margen que deja config.inset al inicio, o a los dos lados, de la línea.
    public static let dividerInset: CGFloat = 16
    /// Color de la línea.
    public static var dividerStrongBorderDefault: Color { Color("divider.strong.border.default") }
    /// Color de la línea.
    public static var dividerSubtleBorderDefault: Color { Color("divider.subtle.border.default") }
    /// Separación entre los Button de las acciones, como en el Modal y el BottomSheet.
    public static let drawerActionsGap: CGFloat = 12
    /// Fondo del panel.
    public static var drawerBgDefault: Color { Color("drawer.bg.default") }
    /// Grosor del borde del panel.
    public static let drawerBorderWidth: CGFloat = 1
    /// Borde del panel. En Coppel Dark es lo que lo separa del velo: el panel no llega a 3:1 contra el fondo velado y el borde sí.
    public static var drawerBorderDefault: Color { Color("drawer.border.default") }
    /// Relleno de abajo.
    public static let drawerBottomPaddingBottom: CGFloat = 24
    /// Relleno a izquierda y derecha.
    public static let drawerBottomPaddingHorizontal: CGFloat = 16
    /// Relleno de arriba, encima del asa.
    public static let drawerBottomPaddingTop: CGFloat = 8
    /// Relleno de arriba cuando la hoja no lleva asa: el mismo que abajo.
    public static let drawerBottomPaddingTopWithoutHandle: CGFloat = 24
    /// Separación entre la cabecera, el contenido y las acciones.
    public static let drawerGap: CGFloat = 16
    /// Separación entre el asa y la cabecera, en la hoja inferior.
    public static let drawerHandleGap: CGFloat = 8
    /// Color del asa.
    public static var drawerHandleBgDefault: Color { Color("drawer.handle.bg.default") }
    /// Alto del asa.
    public static let drawerHandleHeight: CGFloat = 4
    /// Radio del asa: extremos redondos.
    public static let drawerHandleRadius: CGFloat = 999
    /// Ancho del asa.
    public static let drawerHandleWidth: CGFloat = 32
    /// Separación entre el título y cerrar.
    public static let drawerHeaderGap: CGFloat = 12
    /// Orden de apilado del panel, encima del velo.
    public static let drawerLayer: Double = 1400
    /// Lo que queda libre de pantalla al otro lado del panel: a la izquierda del lateral y encima de la hoja inferior cuando el contenido la llena. Lo de detrás se sigue viendo y el velo se puede pulsar.
    public static let drawerMargin: CGFloat = 56
    /// Radio de las dos esquinas que no tocan el borde de la pantalla: las de la izquierda en el panel lateral y las de arriba en la hoja inferior. Las otras dos van a escuadra.
    public static let drawerRadius: CGFloat = 16
    /// Color del velo.
    public static var drawerScrimBgDefault: Color { Color("drawer.scrim.bg.default") }
    /// Orden de apilado del velo.
    public static let drawerScrimLayer: Double = 1300
    /// Sombra del panel sobre el velo.
    public static var drawerShadow: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 16, blur: 32, spread: 0, inset: false)] }
    /// Relleno del panel lateral, en los cuatro lados, como el del Modal.
    public static let drawerSidePadding: CGFloat = 24
    /// Color del título.
    public static var drawerTitleTextDefault: Color { Color("drawer.title.text.default") }
    /// Estilo del título: subheader 1, el del Modal y el BottomSheet.
    public static let drawerTitleTypography: DsTextStyle = DsTextStyle(size: 20, weight: .semibold, lineHeight: 26, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Duración de la entrada y la salida: el panel recorre más pantalla que la caja del Modal, como la hoja del BottomSheet.
    public static let drawerTransitionDuration: TimeInterval = 0.3
    /// Curva de entrada.
    public static let drawerTransitionEasingEnter: DsEasing = DsEasing(0, 0, 0.58, 1)
    /// Curva de salida.
    public static let drawerTransitionEasingExit: DsEasing = DsEasing(0.42, 0, 1, 1)
    /// Ancho del panel lateral, y ancho máximo de la hoja inferior: con el teléfono en horizontal queda centrada.
    public static let drawerWidth: CGFloat = 640
    public static let duration0: TimeInterval = 0
    public static let duration100: TimeInterval = 0.1
    public static let duration200: TimeInterval = 0.2
    public static let duration300: TimeInterval = 0.3
    public static let duration500: TimeInterval = 0.5
    public static let duration1000: TimeInterval = 1
    public static let easingEase: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    public static let easingEaseIn: DsEasing = DsEasing(0.42, 0, 1, 1)
    public static let easingEaseInOut: DsEasing = DsEasing(0.42, 0, 0.58, 1)
    public static let easingEaseOut: DsEasing = DsEasing(0, 0, 0.58, 1)
    public static let easingLinear: DsEasing = DsEasing(0, 0, 1, 1)
    public static var elevationHigh: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 8, blur: 16, spread: 0, inset: false)] }
    public static var elevationLow: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 2, blur: 4, spread: 0, inset: false)] }
    public static var elevationMid: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 4, blur: 8, spread: 0, inset: false)] }
    public static var elevationOverlay: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 16, blur: 32, spread: 0, inset: false)] }
    /// Color del texto: un paso por debajo del título, a 4,5:1 sobre las superficies de los dos temas.
    public static var emptyStateDescriptionTextDefault: Color { Color("empty-state.description.text.default") }
    /// El círculo de color del spot, el de Coppel. Es ornamento: no lleva información.
    public static var emptyStateIllustrationAccent: Color { Color("empty-state.illustration.accent") }
    /// La línea del spot y el icono: la que fija Fundamentos › Spots.
    public static var emptyStateIllustrationIconDefault: Color { Color("empty-state.illustration.icon.default") }
    /// Entre las dos acciones, en fila o apiladas.
    public static let emptyStateSizeLgActionGap: CGFloat = 12
    /// De los textos a las acciones.
    public static let emptyStateSizeLgActionsGap: CGFloat = 24
    /// El texto.
    public static let emptyStateSizeLgDescriptionTypography: DsTextStyle = DsTextStyle(size: 16, weight: .regular, lineHeight: 24, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Del dibujo al título.
    public static let emptyStateSizeLgIllustrationGap: CGFloat = 16
    /// El spot, a su tamaño de construcción: 48 con línea de 2 (Fundamentos › Spots).
    public static let emptyStateSizeLgIllustrationSize: CGFloat = 48
    /// Ancho máximo del bloque: el de un mensaje, para que las líneas del texto se lean bien.
    public static let emptyStateSizeLgMaxWidth: CGFloat = 640
    /// Relleno de los lados.
    public static let emptyStateSizeLgPaddingHorizontal: CGFloat = 24
    /// Relleno de arriba y de abajo.
    public static let emptyStateSizeLgPaddingVertical: CGFloat = 48
    /// Del título al texto.
    public static let emptyStateSizeLgTextGap: CGFloat = 8
    /// El título.
    public static let emptyStateSizeLgTitleTypography: DsTextStyle = DsTextStyle(size: 24, weight: .semibold, lineHeight: 31.2, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Entre las dos acciones.
    public static let emptyStateSizeSmActionGap: CGFloat = 8
    /// De los textos a las acciones.
    public static let emptyStateSizeSmActionsGap: CGFloat = 16
    /// El texto.
    public static let emptyStateSizeSmDescriptionTypography: DsTextStyle = DsTextStyle(size: 14, weight: .regular, lineHeight: 21, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Del dibujo al título.
    public static let emptyStateSizeSmIllustrationGap: CGFloat = 12
    /// El icono.
    public static let emptyStateSizeSmIllustrationSize: CGFloat = 32
    /// Ancho máximo del bloque.
    public static let emptyStateSizeSmMaxWidth: CGFloat = 640
    /// Relleno de los lados.
    public static let emptyStateSizeSmPaddingHorizontal: CGFloat = 16
    /// Relleno de arriba y de abajo.
    public static let emptyStateSizeSmPaddingVertical: CGFloat = 24
    /// Del título al texto.
    public static let emptyStateSizeSmTextGap: CGFloat = 4
    /// El título.
    public static let emptyStateSizeSmTitleTypography: DsTextStyle = DsTextStyle(size: 18, weight: .semibold, lineHeight: 23.4, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Color del título.
    public static var emptyStateTitleTextDefault: Color { Color("empty-state.title.text.default") }
    /// Fondo del campo.
    public static var fieldBgDefault: Color { Color("field.bg.default") }
    /// Fondo del campo deshabilitado.
    public static var fieldBgDisabled: Color { Color("field.bg.disabled") }
    /// Borde en reposo.
    public static var fieldBorderDefault: Color { Color("field.border.default") }
    /// Borde deshabilitado.
    public static var fieldBorderDisabled: Color { Color("field.border.disabled") }
    /// Borde con un error de validación.
    public static var fieldBorderError: Color { Color("field.border.error") }
    /// Borde con el foco (además del anillo).
    public static var fieldBorderFocus: Color { Color("field.border.focus") }
    /// Borde con el cursor encima: el gris de más contraste, para que se distinga del reposo.
    public static var fieldBorderHover: Color { Color("field.border.hover") }
    /// Contorno de un control que solo se reconoce por su borde, como la casilla de un Checkbox sin marcar: 3:1 sobre las tres superficies (WCAG 1.4.11).
    public static var fieldBorderStrong: Color { Color("field.border.strong") }
    /// Valor escrito.
    public static var fieldTextDefault: Color { Color("field.text.default") }
    /// Valor de un campo deshabilitado.
    public static var fieldTextDisabled: Color { Color("field.text.disabled") }
    /// Texto de ayuda.
    public static var fieldTextPlaceholder: Color { Color("field.text.placeholder") }
    public static var floatingActionButtonBgActive: Color { Color("floating-action-button.bg.active") }
    public static var floatingActionButtonBgDefault: Color { Color("floating-action-button.bg.default") }
    public static var floatingActionButtonBgHover: Color { Color("floating-action-button.bg.hover") }
    public static var floatingActionButtonBorderActive: Color { Color("floating-action-button.border.active") }
    public static var floatingActionButtonBorderDefault: Color { Color("floating-action-button.border.default") }
    public static var floatingActionButtonBorderHover: Color { Color("floating-action-button.border.hover") }
    /// Separación entre el botón y el borde de la pantalla o la barra que tenga debajo (el BottomNav), la misma que el Toast.
    public static let floatingActionButtonEdgeOffset: CGFloat = 16
    /// Anillo de foco de teclado, por fuera del botón.
    public static var floatingActionButtonFocusRing: Color { Color("floating-action-button.focus-ring") }
    /// Separación entre el botón y su anillo de foco.
    public static let floatingActionButtonFocusRingOffset: CGFloat = 2
    /// Grosor del anillo de foco.
    public static let floatingActionButtonFocusRingWidth: CGFloat = 2
    /// Familia de la etiqueta del extendido.
    public static let floatingActionButtonFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Tamaño de la etiqueta del extendido: el del Button lg.
    public static let floatingActionButtonFontSize: CGFloat = 14
    /// Peso de la etiqueta del extendido: el de las etiquetas de los botones.
    public static let floatingActionButtonFontWeight: Font.Weight = .semibold
    /// Del icono a la etiqueta del extendido.
    public static let floatingActionButtonGap: CGFloat = 12
    /// Alto del botón, y lado del botón de solo icono.
    public static let floatingActionButtonHeight: CGFloat = 56
    /// Tamaño del icono.
    public static let floatingActionButtonIconSize: CGFloat = 24
    public static var floatingActionButtonIconActive: Color { Color("floating-action-button.icon.active") }
    public static var floatingActionButtonIconDefault: Color { Color("floating-action-button.icon.default") }
    public static var floatingActionButtonIconHover: Color { Color("floating-action-button.icon.hover") }
    /// Interlineado de la etiqueta.
    public static let floatingActionButtonLineHeight: Double = 1.3
    /// De la etiqueta del extendido al borde final.
    public static let floatingActionButtonPaddingEnd: CGFloat = 20
    /// Del borde de inicio del extendido al icono.
    public static let floatingActionButtonPaddingStart: CGFloat = 16
    /// Radio de las esquinas: un cuadrado redondeado, como el FAB de Material 3. El extendido, con el mismo radio.
    public static let floatingActionButtonRadius: CGFloat = 16
    /// Sombra de un elemento que flota sobre el contenido (Fundamentos › Elevación), la misma que el Toast.
    public static var floatingActionButtonShadow: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 8, blur: 16, spread: 0, inset: false)] }
    public static var floatingActionButtonTextActive: Color { Color("floating-action-button.text.active") }
    public static var floatingActionButtonTextDefault: Color { Color("floating-action-button.text.default") }
    public static var floatingActionButtonTextHover: Color { Color("floating-action-button.text.hover") }
    /// Lo que tardan el cambio de color al pulsar y el pliegue del extendido.
    public static let floatingActionButtonTransitionDuration: TimeInterval = 0.2
    /// Curva de esos cambios.
    public static let floatingActionButtonTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Anillo de foco de las acciones destructivas: 7,61:1 sobre blanco, 5,93:1 sobre el fondo de página y 4,60:1 sobre el fondo primario.
    public static var focusColorDanger: Color { Color("focus.color.danger") }
    /// Anillo de foco de los controles de marca: 7,01:1 sobre blanco, 5,47:1 sobre el fondo de página y 4,24:1 sobre el fondo primario.
    public static var focusColorDefault: Color { Color("focus.color.default") }
    /// Anillo de foco sobre una superficie invertida (surface.inverse.default): 5,28:1 en Coppel Light y 4,86:1 en Coppel Dark.
    public static var focusColorInverse: Color { Color("focus.color.inverse") }
    /// Anillo de foco de los controles neutros: 5,33:1 sobre blanco, 4,15:1 sobre el fondo de página y 3,22:1 sobre el fondo primario.
    public static var focusColorNeutral: Color { Color("focus.color.neutral") }
    /// Separación entre el control y su anillo de foco.
    public static let focusOffset: CGFloat = 2
    /// Grosor del anillo de foco.
    public static let focusWidth: CGFloat = 2
    /// Igual que typography.body.lg.
    public static let fontSizeBodyLg: CGFloat = 16
    /// Igual que typography.body.md.
    public static let fontSizeBodyMd: CGFloat = 14
    /// Igual que typography.body.sm.
    public static let fontSizeBodySm: CGFloat = 12
    /// Control grande (mismo tamaño que md).
    public static let fontSizeLabelLg: CGFloat = 14
    /// Control por defecto.
    public static let fontSizeLabelMd: CGFloat = 14
    /// Control pequeño.
    public static let fontSizeLabelSm: CGFloat = 12
    /// Texto corrido.
    public static let fontWeightBody: Font.Weight = .regular
    /// Titulares de campaña (Display).
    public static let fontWeightDisplay: Font.Weight = .medium
    /// Énfasis dentro del texto.
    public static let fontWeightEmphasis: Font.Weight = .bold
    /// Títulos y subtítulos.
    public static let fontWeightHeading: Font.Weight = .semibold
    /// Texto de controles.
    public static let fontWeightLabel: Font.Weight = .semibold
    public static let fontFamilyDisplay: [String] = ["Reckless Neue", "Playfair Display", "Times New Roman", "serif"]
    public static let fontFamilyMono: [String] = ["Monosten Pro", "Courier Prime", "Courier New", "monospace"]
    public static let fontFamilySans: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Sin espaciado entre letras: el de todos los estilos de texto.
    public static let fontLetterSpacing0: CGFloat = 0
    public static let fontLineHeight130: Double = 1.3
    public static let fontLineHeight150: Double = 1.5
    public static let fontParagraphSpacing0: CGFloat = 0
    public static let fontParagraphSpacing14: CGFloat = 14
    public static let fontParagraphSpacing16: CGFloat = 16
    public static let fontParagraphSpacing18: CGFloat = 18
    public static let fontSize11: CGFloat = 11
    public static let fontSize12: CGFloat = 12
    public static let fontSize14: CGFloat = 14
    public static let fontSize16: CGFloat = 16
    public static let fontSize18: CGFloat = 18
    public static let fontSize20: CGFloat = 20
    public static let fontSize24: CGFloat = 24
    public static let fontSize28: CGFloat = 28
    public static let fontSize36: CGFloat = 36
    public static let fontSize48: CGFloat = 48
    /// Bold
    public static let fontWeightBold: Font.Weight = .bold
    /// Medium
    public static let fontWeightMedium: Font.Weight = .medium
    /// Regular
    public static let fontWeightRegular: Font.Weight = .regular
    /// Semi Bold
    public static let fontWeightSemibold: Font.Weight = .semibold
    public static let grid2xlColumns: Double = 12
    /// Ancho máximo del contenedor: el del breakpoint 2xl
    public static let grid2xlContainer: CGFloat = 1536
    public static let grid2xlGutter: CGFloat = 24
    public static let grid2xlMargin: CGFloat = 32
    public static let gridBaseColumns: Double = 4
    public static let gridBaseGutter: CGFloat = 12
    public static let gridBaseMargin: CGFloat = 12
    public static let gridLgColumns: Double = 12
    /// Ancho máximo del contenedor: el del breakpoint lg
    public static let gridLgContainer: CGFloat = 1024
    public static let gridLgGutter: CGFloat = 16
    public static let gridLgMargin: CGFloat = 24
    public static let gridMdColumns: Double = 12
    /// Ancho máximo del contenedor: el del breakpoint md
    public static let gridMdContainer: CGFloat = 768
    public static let gridMdGutter: CGFloat = 16
    public static let gridMdMargin: CGFloat = 24
    public static let gridSmColumns: Double = 4
    /// Ancho máximo del contenedor: el del breakpoint sm
    public static let gridSmContainer: CGFloat = 640
    public static let gridSmGutter: CGFloat = 12
    public static let gridSmMargin: CGFloat = 12
    public static let gridXlColumns: Double = 12
    /// Ancho máximo del contenedor: el del breakpoint xl
    public static let gridXlContainer: CGFloat = 1280
    public static let gridXlGutter: CGFloat = 24
    public static let gridXlMargin: CGFloat = 32
    /// Grosor del borde, en las variantes que lo tienen.
    public static let iconButtonBorderWidth: CGFloat = 1
    /// Fondo pulsado.
    public static var iconButtonDangerBgActive: Color { Color("icon-button.danger.bg.active") }
    /// Fondo en reposo.
    public static var iconButtonDangerBgDefault: Color { Color("icon-button.danger.bg.default") }
    /// Fondo deshabilitado.
    public static var iconButtonDangerBgDisabled: Color { Color("icon-button.danger.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var iconButtonDangerBgHover: Color { Color("icon-button.danger.bg.hover") }
    /// Borde pulsado.
    public static var iconButtonDangerBorderActive: Color { Color("icon-button.danger.border.active") }
    /// Borde en reposo.
    public static var iconButtonDangerBorderDefault: Color { Color("icon-button.danger.border.default") }
    /// Borde deshabilitado.
    public static var iconButtonDangerBorderDisabled: Color { Color("icon-button.danger.border.disabled") }
    /// Borde con el cursor encima.
    public static var iconButtonDangerBorderHover: Color { Color("icon-button.danger.border.hover") }
    /// Anillo de foco con teclado.
    public static var iconButtonDangerFocusRing: Color { Color("icon-button.danger.focus-ring") }
    /// Icono pulsado.
    public static var iconButtonDangerIconActive: Color { Color("icon-button.danger.icon.active") }
    /// Icono en reposo.
    public static var iconButtonDangerIconDefault: Color { Color("icon-button.danger.icon.default") }
    /// Icono deshabilitado.
    public static var iconButtonDangerIconDisabled: Color { Color("icon-button.danger.icon.disabled") }
    /// Icono con el cursor encima.
    public static var iconButtonDangerIconHover: Color { Color("icon-button.danger.icon.hover") }
    /// Fondo pulsado.
    public static var iconButtonElevatedBgActive: Color { Color("icon-button.elevated.bg.active") }
    /// Fondo en reposo.
    public static var iconButtonElevatedBgDefault: Color { Color("icon-button.elevated.bg.default") }
    /// Fondo deshabilitado.
    public static var iconButtonElevatedBgDisabled: Color { Color("icon-button.elevated.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var iconButtonElevatedBgHover: Color { Color("icon-button.elevated.bg.hover") }
    /// Borde pulsado.
    public static var iconButtonElevatedBorderActive: Color { Color("icon-button.elevated.border.active") }
    /// Borde en reposo. Transparente: el elevated lo separa la sombra, no un borde.
    public static var iconButtonElevatedBorderDefault: Color { Color("icon-button.elevated.border.default") }
    /// Borde deshabilitado.
    public static var iconButtonElevatedBorderDisabled: Color { Color("icon-button.elevated.border.disabled") }
    /// Borde con el cursor encima.
    public static var iconButtonElevatedBorderHover: Color { Color("icon-button.elevated.border.hover") }
    /// Anillo de foco con teclado.
    public static var iconButtonElevatedFocusRing: Color { Color("icon-button.elevated.focus-ring") }
    /// Icono pulsado.
    public static var iconButtonElevatedIconActive: Color { Color("icon-button.elevated.icon.active") }
    /// Icono en reposo.
    public static var iconButtonElevatedIconDefault: Color { Color("icon-button.elevated.icon.default") }
    /// Icono deshabilitado.
    public static var iconButtonElevatedIconDisabled: Color { Color("icon-button.elevated.icon.disabled") }
    /// Icono con el cursor encima.
    public static var iconButtonElevatedIconHover: Color { Color("icon-button.elevated.icon.hover") }
    /// Fondo activado y pulsado.
    public static var iconButtonElevatedSelectedBgActive: Color { Color("icon-button.elevated.selected.bg.active") }
    /// Fondo activado.
    public static var iconButtonElevatedSelectedBgDefault: Color { Color("icon-button.elevated.selected.bg.default") }
    /// Fondo activado con el cursor encima.
    public static var iconButtonElevatedSelectedBgHover: Color { Color("icon-button.elevated.selected.bg.hover") }
    /// Borde activado.
    public static var iconButtonElevatedSelectedBorderDefault: Color { Color("icon-button.elevated.selected.border.default") }
    /// Icono activado y pulsado.
    public static var iconButtonElevatedSelectedIconActive: Color { Color("icon-button.elevated.selected.icon.active") }
    /// Icono activado.
    public static var iconButtonElevatedSelectedIconDefault: Color { Color("icon-button.elevated.selected.icon.default") }
    /// Icono activado con el cursor encima.
    public static var iconButtonElevatedSelectedIconHover: Color { Color("icon-button.elevated.selected.icon.hover") }
    /// Sombra que lo hace flotar sobre la imagen de debajo, la misma que la Card elevated.
    public static var iconButtonElevatedShadow: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 2, blur: 4, spread: 0, inset: false)] }
    /// Separación entre el círculo y el anillo de foco.
    public static let iconButtonFocusRingOffset: CGFloat = 2
    /// Grosor del anillo de foco.
    public static let iconButtonFocusRingWidth: CGFloat = 2
    /// Fondo pulsado.
    public static var iconButtonPrimaryBgActive: Color { Color("icon-button.primary.bg.active") }
    /// Fondo en reposo.
    public static var iconButtonPrimaryBgDefault: Color { Color("icon-button.primary.bg.default") }
    /// Fondo deshabilitado.
    public static var iconButtonPrimaryBgDisabled: Color { Color("icon-button.primary.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var iconButtonPrimaryBgHover: Color { Color("icon-button.primary.bg.hover") }
    /// Borde pulsado.
    public static var iconButtonPrimaryBorderActive: Color { Color("icon-button.primary.border.active") }
    /// Borde en reposo.
    public static var iconButtonPrimaryBorderDefault: Color { Color("icon-button.primary.border.default") }
    /// Borde deshabilitado.
    public static var iconButtonPrimaryBorderDisabled: Color { Color("icon-button.primary.border.disabled") }
    /// Borde con el cursor encima.
    public static var iconButtonPrimaryBorderHover: Color { Color("icon-button.primary.border.hover") }
    /// Anillo de foco con teclado.
    public static var iconButtonPrimaryFocusRing: Color { Color("icon-button.primary.focus-ring") }
    /// Icono pulsado.
    public static var iconButtonPrimaryIconActive: Color { Color("icon-button.primary.icon.active") }
    /// Icono en reposo.
    public static var iconButtonPrimaryIconDefault: Color { Color("icon-button.primary.icon.default") }
    /// Icono deshabilitado.
    public static var iconButtonPrimaryIconDisabled: Color { Color("icon-button.primary.icon.disabled") }
    /// Icono con el cursor encima.
    public static var iconButtonPrimaryIconHover: Color { Color("icon-button.primary.icon.hover") }
    /// Radio completo: un círculo.
    public static let iconButtonRadius: CGFloat = 999
    /// Fondo pulsado.
    public static var iconButtonSecondaryNeutralBgActive: Color { Color("icon-button.secondary-neutral.bg.active") }
    /// Fondo en reposo.
    public static var iconButtonSecondaryNeutralBgDefault: Color { Color("icon-button.secondary-neutral.bg.default") }
    /// Fondo deshabilitado.
    public static var iconButtonSecondaryNeutralBgDisabled: Color { Color("icon-button.secondary-neutral.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var iconButtonSecondaryNeutralBgHover: Color { Color("icon-button.secondary-neutral.bg.hover") }
    /// Borde pulsado.
    public static var iconButtonSecondaryNeutralBorderActive: Color { Color("icon-button.secondary-neutral.border.active") }
    /// Borde en reposo.
    public static var iconButtonSecondaryNeutralBorderDefault: Color { Color("icon-button.secondary-neutral.border.default") }
    /// Borde deshabilitado.
    public static var iconButtonSecondaryNeutralBorderDisabled: Color { Color("icon-button.secondary-neutral.border.disabled") }
    /// Borde con el cursor encima.
    public static var iconButtonSecondaryNeutralBorderHover: Color { Color("icon-button.secondary-neutral.border.hover") }
    /// Anillo de foco con teclado.
    public static var iconButtonSecondaryNeutralFocusRing: Color { Color("icon-button.secondary-neutral.focus-ring") }
    /// Icono pulsado.
    public static var iconButtonSecondaryNeutralIconActive: Color { Color("icon-button.secondary-neutral.icon.active") }
    /// Icono en reposo.
    public static var iconButtonSecondaryNeutralIconDefault: Color { Color("icon-button.secondary-neutral.icon.default") }
    /// Icono deshabilitado.
    public static var iconButtonSecondaryNeutralIconDisabled: Color { Color("icon-button.secondary-neutral.icon.disabled") }
    /// Icono con el cursor encima.
    public static var iconButtonSecondaryNeutralIconHover: Color { Color("icon-button.secondary-neutral.icon.hover") }
    /// Fondo pulsado.
    public static var iconButtonSecondaryBgActive: Color { Color("icon-button.secondary.bg.active") }
    /// Fondo en reposo.
    public static var iconButtonSecondaryBgDefault: Color { Color("icon-button.secondary.bg.default") }
    /// Fondo deshabilitado.
    public static var iconButtonSecondaryBgDisabled: Color { Color("icon-button.secondary.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var iconButtonSecondaryBgHover: Color { Color("icon-button.secondary.bg.hover") }
    /// Borde pulsado.
    public static var iconButtonSecondaryBorderActive: Color { Color("icon-button.secondary.border.active") }
    /// Borde en reposo.
    public static var iconButtonSecondaryBorderDefault: Color { Color("icon-button.secondary.border.default") }
    /// Borde deshabilitado.
    public static var iconButtonSecondaryBorderDisabled: Color { Color("icon-button.secondary.border.disabled") }
    /// Borde con el cursor encima.
    public static var iconButtonSecondaryBorderHover: Color { Color("icon-button.secondary.border.hover") }
    /// Anillo de foco con teclado.
    public static var iconButtonSecondaryFocusRing: Color { Color("icon-button.secondary.focus-ring") }
    /// Icono pulsado.
    public static var iconButtonSecondaryIconActive: Color { Color("icon-button.secondary.icon.active") }
    /// Icono en reposo.
    public static var iconButtonSecondaryIconDefault: Color { Color("icon-button.secondary.icon.default") }
    /// Icono deshabilitado.
    public static var iconButtonSecondaryIconDisabled: Color { Color("icon-button.secondary.icon.disabled") }
    /// Icono con el cursor encima.
    public static var iconButtonSecondaryIconHover: Color { Color("icon-button.secondary.icon.hover") }
    /// Lado del círculo: alto y ancho.
    public static let iconButtonSizeLgHeight: CGFloat = 48
    /// Lado del icono.
    public static let iconButtonSizeLgIconSize: CGFloat = 24
    /// Lado del círculo: alto y ancho.
    public static let iconButtonSizeMdHeight: CGFloat = 40
    /// Lado del icono.
    public static let iconButtonSizeMdIconSize: CGFloat = 20
    /// Lado del círculo: alto y ancho.
    public static let iconButtonSizeSmHeight: CGFloat = 32
    /// Lado del icono.
    public static let iconButtonSizeSmIconSize: CGFloat = 16
    /// Fondo pulsado.
    public static var iconButtonTertiaryInverseBgActive: Color { Color("icon-button.tertiary-inverse.bg.active") }
    /// Fondo en reposo.
    public static var iconButtonTertiaryInverseBgDefault: Color { Color("icon-button.tertiary-inverse.bg.default") }
    /// Fondo deshabilitado.
    public static var iconButtonTertiaryInverseBgDisabled: Color { Color("icon-button.tertiary-inverse.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var iconButtonTertiaryInverseBgHover: Color { Color("icon-button.tertiary-inverse.bg.hover") }
    /// Borde pulsado.
    public static var iconButtonTertiaryInverseBorderActive: Color { Color("icon-button.tertiary-inverse.border.active") }
    /// Borde en reposo.
    public static var iconButtonTertiaryInverseBorderDefault: Color { Color("icon-button.tertiary-inverse.border.default") }
    /// Borde deshabilitado.
    public static var iconButtonTertiaryInverseBorderDisabled: Color { Color("icon-button.tertiary-inverse.border.disabled") }
    /// Borde con el cursor encima.
    public static var iconButtonTertiaryInverseBorderHover: Color { Color("icon-button.tertiary-inverse.border.hover") }
    /// Anillo de foco con teclado.
    public static var iconButtonTertiaryInverseFocusRing: Color { Color("icon-button.tertiary-inverse.focus-ring") }
    /// Icono pulsado.
    public static var iconButtonTertiaryInverseIconActive: Color { Color("icon-button.tertiary-inverse.icon.active") }
    /// Icono en reposo.
    public static var iconButtonTertiaryInverseIconDefault: Color { Color("icon-button.tertiary-inverse.icon.default") }
    /// Icono deshabilitado.
    public static var iconButtonTertiaryInverseIconDisabled: Color { Color("icon-button.tertiary-inverse.icon.disabled") }
    /// Icono con el cursor encima.
    public static var iconButtonTertiaryInverseIconHover: Color { Color("icon-button.tertiary-inverse.icon.hover") }
    /// Fondo pulsado.
    public static var iconButtonTertiaryNeutralBgActive: Color { Color("icon-button.tertiary-neutral.bg.active") }
    /// Fondo en reposo.
    public static var iconButtonTertiaryNeutralBgDefault: Color { Color("icon-button.tertiary-neutral.bg.default") }
    /// Fondo deshabilitado.
    public static var iconButtonTertiaryNeutralBgDisabled: Color { Color("icon-button.tertiary-neutral.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var iconButtonTertiaryNeutralBgHover: Color { Color("icon-button.tertiary-neutral.bg.hover") }
    /// Borde pulsado.
    public static var iconButtonTertiaryNeutralBorderActive: Color { Color("icon-button.tertiary-neutral.border.active") }
    /// Borde en reposo.
    public static var iconButtonTertiaryNeutralBorderDefault: Color { Color("icon-button.tertiary-neutral.border.default") }
    /// Borde deshabilitado.
    public static var iconButtonTertiaryNeutralBorderDisabled: Color { Color("icon-button.tertiary-neutral.border.disabled") }
    /// Borde con el cursor encima.
    public static var iconButtonTertiaryNeutralBorderHover: Color { Color("icon-button.tertiary-neutral.border.hover") }
    /// Anillo de foco con teclado.
    public static var iconButtonTertiaryNeutralFocusRing: Color { Color("icon-button.tertiary-neutral.focus-ring") }
    /// Icono pulsado.
    public static var iconButtonTertiaryNeutralIconActive: Color { Color("icon-button.tertiary-neutral.icon.active") }
    /// Icono en reposo.
    public static var iconButtonTertiaryNeutralIconDefault: Color { Color("icon-button.tertiary-neutral.icon.default") }
    /// Icono deshabilitado.
    public static var iconButtonTertiaryNeutralIconDisabled: Color { Color("icon-button.tertiary-neutral.icon.disabled") }
    /// Icono con el cursor encima.
    public static var iconButtonTertiaryNeutralIconHover: Color { Color("icon-button.tertiary-neutral.icon.hover") }
    /// Fondo activado y pulsado.
    public static var iconButtonTertiaryNeutralSelectedBgActive: Color { Color("icon-button.tertiary-neutral.selected.bg.active") }
    /// Fondo activado.
    public static var iconButtonTertiaryNeutralSelectedBgDefault: Color { Color("icon-button.tertiary-neutral.selected.bg.default") }
    /// Fondo activado con el cursor encima.
    public static var iconButtonTertiaryNeutralSelectedBgHover: Color { Color("icon-button.tertiary-neutral.selected.bg.hover") }
    /// Borde activado.
    public static var iconButtonTertiaryNeutralSelectedBorderDefault: Color { Color("icon-button.tertiary-neutral.selected.border.default") }
    /// Icono activado y pulsado.
    public static var iconButtonTertiaryNeutralSelectedIconActive: Color { Color("icon-button.tertiary-neutral.selected.icon.active") }
    /// Icono activado.
    public static var iconButtonTertiaryNeutralSelectedIconDefault: Color { Color("icon-button.tertiary-neutral.selected.icon.default") }
    /// Icono activado con el cursor encima.
    public static var iconButtonTertiaryNeutralSelectedIconHover: Color { Color("icon-button.tertiary-neutral.selected.icon.hover") }
    /// Duración del cambio de color entre estados.
    public static let iconButtonTransitionDuration: TimeInterval = 0.2
    /// Curva del cambio de color entre estados.
    public static let iconButtonTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Icono de máximo contraste con la superficie
    public static var iconContrast: Color { Color("icon.contrast") }
    /// Icono de máximo contraste sobre una superficie invertida
    public static var iconContrastInverse: Color { Color("icon.contrast-inverse") }
    /// Color por defecto de los iconos de la biblioteca.
    public static var iconDefault: Color { Color("icon.default") }
    /// Icono o parte de un icono sobre una superficie invertida.
    public static var iconInverse: Color { Color("icon.inverse") }
    /// Icono sobre surface.promotion.default.
    public static var iconPromotionDefault: Color { Color("icon.promotion.default") }
    /// Icono en active
    public static var iconStatesActive: Color { Color("icon.states.active") }
    /// Icono de error profundo
    public static var iconStatesErrorDeep: Color { Color("icon.states.error.deep") }
    /// Icono de error
    public static var iconStatesErrorDefault: Color { Color("icon.states.error.default") }
    /// Icono de error sobre una superficie invertida (surface.inverse.default)
    public static var iconStatesErrorInverse: Color { Color("icon.states.error.inverse") }
    /// Icono de error suave
    public static var iconStatesErrorSoft: Color { Color("icon.states.error.soft") }
    /// Icono de error con contraste de 3:1 y cercano a su borde
    public static var iconStatesErrorStrong: Color { Color("icon.states.error.strong") }
    /// Icono en hover
    public static var iconStatesHover: Color { Color("icon.states.hover") }
    /// Icono informativo profundo
    public static var iconStatesInformationDeep: Color { Color("icon.states.information.deep") }
    /// Icono informativo
    public static var iconStatesInformationDefault: Color { Color("icon.states.information.default") }
    /// Icono de información sobre una superficie invertida (surface.inverse.default)
    public static var iconStatesInformationInverse: Color { Color("icon.states.information.inverse") }
    /// Icono informativo suave
    public static var iconStatesInformationSoft: Color { Color("icon.states.information.soft") }
    /// Icono de información con contraste de 3:1 y cercano a su borde
    public static var iconStatesInformationStrong: Color { Color("icon.states.information.strong") }
    /// Icono de éxito profundo
    public static var iconStatesSuccessDeep: Color { Color("icon.states.success.deep") }
    /// Icono de éxito
    public static var iconStatesSuccessDefault: Color { Color("icon.states.success.default") }
    /// Icono de éxito sobre una superficie invertida (surface.inverse.default)
    public static var iconStatesSuccessInverse: Color { Color("icon.states.success.inverse") }
    /// Icono de éxito suave
    public static var iconStatesSuccessSoft: Color { Color("icon.states.success.soft") }
    /// Icono de éxito con contraste de 3:1 y cercano a su borde
    public static var iconStatesSuccessStrong: Color { Color("icon.states.success.strong") }
    /// Icono de advertencia profundo
    public static var iconStatesWarningDeep: Color { Color("icon.states.warning.deep") }
    /// Icono de advertencia
    public static var iconStatesWarningDefault: Color { Color("icon.states.warning.default") }
    /// Icono de advertencia sobre una superficie invertida (surface.inverse.default)
    public static var iconStatesWarningInverse: Color { Color("icon.states.warning.inverse") }
    /// Icono de advertencia suave
    public static var iconStatesWarningSoft: Color { Color("icon.states.warning.soft") }
    /// Icono de advertencia con contraste de 3:1 y cercano a su borde
    public static var iconStatesWarningStrong: Color { Color("icon.states.warning.strong") }
    /// Fundido de entrada de la imagen cuando llega. Con «reducir movimiento», aparece sin fundido.
    public static let imageFadeDuration: TimeInterval = 0.2
    /// Curva del fundido: la de lo que aparece.
    public static let imageFadeEasing: DsEasing = DsEasing(0, 0, 0.58, 1)
    /// Fondo del marco mientras no hay imagen, y el que se ve alrededor de una imagen en contain que no lo llena. El mismo gris que el Skeleton.
    public static var imagePlaceholderBgDefault: Color { Color("image.placeholder.bg.default") }
    /// Tamaño del icono de respaldo: el de un estado vacío.
    public static let imagePlaceholderIconSize: CGFloat = 32
    /// Color del icono de respaldo cuando la imagen no llega.
    public static var imagePlaceholderIconDefault: Color { Color("image.placeholder.icon.default") }
    /// Esquinas del marco y de la imagen, que se recorta con ellas.
    public static let imageRadius: CGFloat = 8
    /// Lo que ya se completó. Llega a 3:1 sobre las tres superficies en los dos temas: es lo que hay que ver.
    public static var indicatorFill: Color { Color("indicator.fill") }
    /// La pista que queda por completar. Va separada del relleno por un hueco y su final lo marca un punto con indicator.fill, así que no carga con el 3:1.
    public static var indicatorTrack: Color { Color("indicator.track") }
    /// Contenido normal de la página.
    public static let layerBase: Double = 0
    /// Menú desplegable, select abierto, combobox.
    public static let layerDropdown: Double = 1000
    /// Modal y drawer.
    public static let layerModal: Double = 1400
    /// Velo detrás de un modal o un drawer.
    public static let layerOverlay: Double = 1300
    /// Popover sobre un modal.
    public static let layerPopover: Double = 1500
    /// Cabecera o barra fija al hacer scroll.
    public static let layerSticky: Double = 1100
    /// Toast y notificación.
    public static let layerToast: Double = 1700
    /// Tooltip: siempre encima de todo.
    public static let layerTooltip: Double = 1800
    /// Texto corrido.
    public static let lineHeightBody: Double = 1.5
    /// Títulos y subtítulos.
    public static let lineHeightHeading: Double = 1.3
    /// Texto de controles: botones, pestañas, chips.
    public static let lineHeightLabel: Double = 1.3
    /// Color del anillo de foco.
    public static var linkFocusRing: Color { Color("link.focus-ring") }
    /// Separación entre el enlace y su anillo.
    public static let linkFocusRingOffset: CGFloat = 2
    /// Grosor del anillo de foco.
    public static let linkFocusRingWidth: CGFloat = 2
    /// Familia del texto.
    public static let linkFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Peso del texto: 600, como el enlace del Alert.
    public static let linkFontWeight: Font.Weight = .semibold
    /// Separación entre los iconos y el texto.
    public static let linkGap: CGFloat = 4
    /// Interlineado: el del texto corrido, por si el enlace ocupa dos líneas.
    public static let linkLineHeight: Double = 1.5
    /// Radio del anillo de foco.
    public static let linkRadius: CGFloat = 4
    /// Tamaño del texto.
    public static let linkSizeLgFontSize: CGFloat = 16
    /// Tamaño de los iconos.
    public static let linkSizeLgIconSize: CGFloat = 20
    /// Tamaño del texto.
    public static let linkSizeMdFontSize: CGFloat = 14
    /// Tamaño de los iconos.
    public static let linkSizeMdIconSize: CGFloat = 16
    /// Tamaño del texto.
    public static let linkSizeSmFontSize: CGFloat = 12
    /// Tamaño de los iconos.
    public static let linkSizeSmIconSize: CGFloat = 14
    /// Texto, subrayado e iconos pulsados: el pulsado del Button tertiary, que da 10,77:1 sobre el fondo de página en Coppel Light y 15,03:1 en Coppel Dark. text.link.active no llega a 4,5:1 en Light, y el de hover no se distinguiría del cursor (regla 27).
    public static var linkTextActive: Color { Color("link.text.active") }
    /// Texto, subrayado e iconos en reposo.
    public static var linkTextDefault: Color { Color("link.text.default") }
    /// Texto, subrayado e iconos deshabilitados.
    public static var linkTextDisabled: Color { Color("link.text.disabled") }
    /// Texto, subrayado e iconos con el cursor encima.
    public static var linkTextHover: Color { Color("link.text.hover") }
    /// Duración del cambio de color.
    public static let linkTransitionDuration: TimeInterval = 0.1
    /// Curva del cambio de color.
    public static let linkTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Separación entre la línea base del texto y el subrayado.
    public static let linkUnderlineOffset: CGFloat = 2
    /// Grosor del subrayado.
    public static let linkUnderlineWidth: CGFloat = 1
    /// Mientras se pulsa.
    public static var listItemBgActive: Color { Color("list-item.bg.active") }
    /// Fondo de la fila en reposo.
    public static var listItemBgDefault: Color { Color("list-item.bg.default") }
    /// Deshabilitada: el fondo no cambia; cambian los textos y el icono.
    public static var listItemBgDisabled: Color { Color("list-item.bg.disabled") }
    /// Con el cursor encima de una fila que se pulsa.
    public static var listItemBgHover: Color { Color("list-item.bg.hover") }
    /// Anillo de foco por dentro de la fila, al llegar con el teclado.
    public static var listItemFocusRing: Color { Color("list-item.focus-ring") }
    public static let listItemFocusRingWidth: CGFloat = 2
    public static let listItemFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// El título, en seminegrita, como las etiquetas del Checkbox, del Radio y de la SelectionCard.
    public static let listItemFontWeight: Font.Weight = .semibold
    /// El icono del inicio y la flecha del final.
    public static var listItemIconDefault: Color { Color("list-item.icon.default") }
    public static var listItemIconDisabled: Color { Color("list-item.icon.disabled") }
    public static let listItemLineHeight: Double = 1.5
    /// El texto superior, en seminegrita: con su tamaño, lo distingue de la descripción, que va en el mismo color.
    public static let listItemOverlineFontWeight: Font.Weight = .semibold
    /// Sin radio: la fila ocupa el ancho de su lista, y el radio, si lo hay, es el de la lista o el de la Card que la contiene.
    public static let listItemRadius: CGFloat = 0
    /// La descripción y el dato final.
    public static let listItemSecondaryFontWeight: Font.Weight = .regular
    /// Mientras se pulsa, el texto secundario pasa al color del título: sobre surface.states.active-subtle, text.body.secondary se queda por debajo de 4,5:1 en Coppel Light.
    public static var listItemSecondaryTextActive: Color { Color("list-item.secondary.text.active") }
    public static var listItemSecondaryTextDefault: Color { Color("list-item.secondary.text.default") }
    public static var listItemSecondaryTextDisabled: Color { Color("list-item.secondary.text.disabled") }
    public static var listItemSecondaryTextHover: Color { Color("list-item.secondary.text.hover") }
    public static let listItemSizeLgFontSize: CGFloat = 16
    public static let listItemSizeLgGap: CGFloat = 16
    /// Alto mínimo de la fila: el de una línea. Con imagen o con dos líneas, la fila crece con su relleno.
    public static let listItemSizeLgHeight: CGFloat = 56
    public static let listItemSizeLgIcon: CGFloat = 24
    public static let listItemSizeLgMedia: CGFloat = 56
    public static let listItemSizeLgOverlineFontSize: CGFloat = 12
    public static let listItemSizeLgPaddingHorizontal: CGFloat = 24
    public static let listItemSizeLgPaddingVertical: CGFloat = 16
    public static let listItemSizeLgSecondaryFontSize: CGFloat = 14
    public static let listItemSizeMdFontSize: CGFloat = 16
    public static let listItemSizeMdGap: CGFloat = 16
    /// Alto mínimo de la fila: el de una línea.
    public static let listItemSizeMdHeight: CGFloat = 56
    public static let listItemSizeMdIcon: CGFloat = 24
    public static let listItemSizeMdMedia: CGFloat = 48
    public static let listItemSizeMdOverlineFontSize: CGFloat = 12
    public static let listItemSizeMdPaddingHorizontal: CGFloat = 16
    public static let listItemSizeMdPaddingVertical: CGFloat = 12
    public static let listItemSizeMdSecondaryFontSize: CGFloat = 14
    /// El título.
    public static let listItemSizeSmFontSize: CGFloat = 14
    /// Entre el inicio, los textos, el dato final y el control.
    public static let listItemSizeSmGap: CGFloat = 12
    /// Alto mínimo de la fila: el de una línea. En Android es también el área táctil mínima.
    public static let listItemSizeSmHeight: CGFloat = 48
    /// El icono del inicio y la flecha del final.
    public static let listItemSizeSmIcon: CGFloat = 20
    /// Lado de la Image cuadrada del inicio.
    public static let listItemSizeSmMedia: CGFloat = 40
    /// El texto superior: el tamaño más pequeño de la fila.
    public static let listItemSizeSmOverlineFontSize: CGFloat = 12
    public static let listItemSizeSmPaddingHorizontal: CGFloat = 12
    public static let listItemSizeSmPaddingVertical: CGFloat = 8
    /// La descripción y el dato final.
    public static let listItemSizeSmSecondaryFontSize: CGFloat = 12
    public static var listItemTextActive: Color { Color("list-item.text.active") }
    /// El título.
    public static var listItemTextDefault: Color { Color("list-item.text.default") }
    public static var listItemTextDisabled: Color { Color("list-item.text.disabled") }
    public static var listItemTextHover: Color { Color("list-item.text.hover") }
    public static let listItemTransitionDuration: TimeInterval = 0.1
    public static let listItemTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Separación entre los Button de las acciones.
    public static let modalActionsGap: CGFloat = 12
    /// Grosor del borde de la caja.
    public static let modalBorderWidth: CGFloat = 1
    /// Fondo de la caja.
    public static var modalDefaultBgDefault: Color { Color("modal.default.bg.default") }
    /// Borde de la caja. En Coppel Dark es lo que la separa del velo: la caja da 1,43:1 contra el fondo velado y el borde, 5,78:1.
    public static var modalDefaultBorderDefault: Color { Color("modal.default.border.default") }
    /// Texto escrito directamente en el contenido.
    public static var modalDefaultTextDefault: Color { Color("modal.default.text.default") }
    /// Color de la descripción: más claro que el título, para que se lean como dos niveles.
    public static var modalDescriptionTextDefault: Color { Color("modal.description.text.default") }
    /// Estilo de la descripción.
    public static let modalDescriptionTypography: DsTextStyle = DsTextStyle(size: 14, weight: .regular, lineHeight: 21, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Fondo de la caja.
    public static var modalErrorBgDefault: Color { Color("modal.error.bg.default") }
    /// Borde de la caja. En Coppel Dark es lo que la separa del velo: la caja da 1,43:1 contra el fondo velado y el borde, 5,78:1.
    public static var modalErrorBorderDefault: Color { Color("modal.error.border.default") }
    /// Icono del tipo, delante del título.
    public static var modalErrorIconDefault: Color { Color("modal.error.icon.default") }
    /// Texto escrito directamente en el contenido.
    public static var modalErrorTextDefault: Color { Color("modal.error.text.default") }
    /// Separación entre la cabecera, la descripción, el contenido y las acciones.
    public static let modalGap: CGFloat = 16
    /// Separación entre el icono, el título y cerrar.
    public static let modalHeaderGap: CGFloat = 12
    /// Lado del icono del tipo.
    public static let modalIconSize: CGFloat = 32
    /// Fondo de la caja.
    public static var modalInfoBgDefault: Color { Color("modal.info.bg.default") }
    /// Borde de la caja. En Coppel Dark es lo que la separa del velo: la caja da 1,43:1 contra el fondo velado y el borde, 5,78:1.
    public static var modalInfoBorderDefault: Color { Color("modal.info.border.default") }
    /// Icono del tipo, delante del título.
    public static var modalInfoIconDefault: Color { Color("modal.info.icon.default") }
    /// Texto escrito directamente en el contenido.
    public static var modalInfoTextDefault: Color { Color("modal.info.text.default") }
    /// Orden de apilado de la caja, encima del velo.
    public static let modalLayer: Double = 1400
    /// Distancia mínima de la caja a los bordes de la pantalla.
    public static let modalMargin: CGFloat = 16
    /// Ancho mínimo: cabe en la pantalla más estrecha con su margen.
    public static let modalMinWidth: CGFloat = 288
    /// Relleno de la caja.
    public static let modalPadding: CGFloat = 24
    /// Radio de la caja.
    public static let modalRadius: CGFloat = 16
    /// Color del velo.
    public static var modalScrimBgDefault: Color { Color("modal.scrim.bg.default") }
    /// Orden de apilado del velo.
    public static let modalScrimLayer: Double = 1300
    /// Sombra de la caja sobre el velo.
    public static var modalShadow: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 16, blur: 32, spread: 0, inset: false)] }
    /// Ancho máximo.
    public static let modalSizeLgMaxWidth: CGFloat = 640
    /// Ancho máximo.
    public static let modalSizeMdMaxWidth: CGFloat = 560
    /// Ancho máximo.
    public static let modalSizeSmMaxWidth: CGFloat = 400
    /// Fondo de la caja.
    public static var modalSuccessBgDefault: Color { Color("modal.success.bg.default") }
    /// Borde de la caja. En Coppel Dark es lo que la separa del velo: la caja da 1,43:1 contra el fondo velado y el borde, 5,78:1.
    public static var modalSuccessBorderDefault: Color { Color("modal.success.border.default") }
    /// Icono del tipo, delante del título.
    public static var modalSuccessIconDefault: Color { Color("modal.success.icon.default") }
    /// Texto escrito directamente en el contenido.
    public static var modalSuccessTextDefault: Color { Color("modal.success.text.default") }
    /// Color del título.
    public static var modalTitleTextDefault: Color { Color("modal.title.text.default") }
    /// Estilo del título: subheader 1, que en el móvil baja de tamaño.
    public static let modalTitleTypography: DsTextStyle = DsTextStyle(size: 20, weight: .semibold, lineHeight: 26, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Duración de la entrada y la salida.
    public static let modalTransitionDuration: TimeInterval = 0.2
    /// Curva de entrada.
    public static let modalTransitionEasingEnter: DsEasing = DsEasing(0, 0, 0.58, 1)
    /// Curva de salida.
    public static let modalTransitionEasingExit: DsEasing = DsEasing(0.42, 0, 1, 1)
    /// Fondo de la caja.
    public static var modalWarningBgDefault: Color { Color("modal.warning.bg.default") }
    /// Borde de la caja. En Coppel Dark es lo que la separa del velo: la caja da 1,43:1 contra el fondo velado y el borde, 5,78:1.
    public static var modalWarningBorderDefault: Color { Color("modal.warning.border.default") }
    /// Icono del tipo, delante del título.
    public static var modalWarningIconDefault: Color { Color("modal.warning.icon.default") }
    /// Texto escrito directamente en el contenido.
    public static var modalWarningTextDefault: Color { Color("modal.warning.text.default") }
    /// Por defecto: cambios de color, fondo y borde.
    public static let motionDurationBase: TimeInterval = 0.2
    /// Microinteracciones: hover, foco, cambio de color.
    public static let motionDurationFast: TimeInterval = 0.1
    /// Una vuelta de una animación que se repite mientras dura una espera, como el giro del Spinner.
    public static let motionDurationLoop: TimeInterval = 1
    /// Elementos que entran o salen: menús, toasts.
    public static let motionDurationSlow: TimeInterval = 0.3
    /// Cambios de estado.
    public static let motionEasingDefault: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Lo que aparece: arranca rápido y frena.
    public static let motionEasingEnter: DsEasing = DsEasing(0, 0, 0.58, 1)
    /// Lo que se va: arranca lento y acelera.
    public static let motionEasingExit: DsEasing = DsEasing(0.42, 0, 1, 1)
    /// Animación que se repite sin parar: velocidad constante, sin acelerar ni frenar.
    public static let motionEasingLoop: DsEasing = DsEasing(0, 0, 1, 1)
    public static var numberFieldActionHaloActive: Color { Color("number-field.action.halo.active") }
    public static var numberFieldActionHaloHover: Color { Color("number-field.action.halo.hover") }
    /// Icono del botón pulsado: icon.default, 7,85:1 sobre el sombreado pulsado en Light y 10,77:1 en Dark. icon.states.active daba 2,27:1 en Light. El pulsado se distingue del cursor por el icono y por el sombreado.
    public static var numberFieldActionIconActive: Color { Color("number-field.action.icon.active") }
    public static var numberFieldActionIconDefault: Color { Color("number-field.action.icon.default") }
    public static var numberFieldActionIconDisabled: Color { Color("number-field.action.icon.disabled") }
    public static var numberFieldActionIconHover: Color { Color("number-field.action.icon.hover") }
    public static let numberFieldArrowsIcon: CGFloat = 16
    public static let numberFieldArrowsWidth: CGFloat = 24
    public static var numberFieldBoxBgDefault: Color { Color("number-field.box.bg.default") }
    public static var numberFieldBoxBgDisabled: Color { Color("number-field.box.bg.disabled") }
    public static var numberFieldBoxBgFocus: Color { Color("number-field.box.bg.focus") }
    public static var numberFieldBoxBgHover: Color { Color("number-field.box.bg.hover") }
    public static var numberFieldBoxBgReadOnly: Color { Color("number-field.box.bg.read-only") }
    public static let numberFieldBoxBorderWidthDefault: CGFloat = 1
    public static let numberFieldBoxBorderWidthFocus: CGFloat = 2
    public static var numberFieldBoxBorderDefault: Color { Color("number-field.box.border.default") }
    public static var numberFieldBoxBorderDisabled: Color { Color("number-field.box.border.disabled") }
    public static var numberFieldBoxBorderFocus: Color { Color("number-field.box.border.focus") }
    public static var numberFieldBoxBorderHover: Color { Color("number-field.box.border.hover") }
    public static var numberFieldBoxBorderInvalid: Color { Color("number-field.box.border.invalid") }
    public static var numberFieldBoxBorderReadOnly: Color { Color("number-field.box.border.read-only") }
    public static var numberFieldBoxBorderWarning: Color { Color("number-field.box.border.warning") }
    public static var numberFieldErrorIcon: Color { Color("number-field.error.icon") }
    public static var numberFieldErrorText: Color { Color("number-field.error.text") }
    public static let numberFieldFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    public static let numberFieldFontWeight: Font.Weight = .regular
    public static let numberFieldHelperFontSize: CGFloat = 12
    public static let numberFieldHelperGap: CGFloat = 4
    public static let numberFieldHelperIcon: CGFloat = 16
    public static var numberFieldHelperTextDefault: Color { Color("number-field.helper.text.default") }
    public static var numberFieldHelperTextDisabled: Color { Color("number-field.helper.text.disabled") }
    public static let numberFieldLabelFontSize: CGFloat = 14
    public static let numberFieldLabelFontWeight: Font.Weight = .semibold
    public static let numberFieldLabelGap: CGFloat = 6
    public static var numberFieldLabelTextDefault: Color { Color("number-field.label.text.default") }
    public static var numberFieldLabelTextDisabled: Color { Color("number-field.label.text.disabled") }
    public static let numberFieldLineHeight: Double = 1.5
    public static let numberFieldRadius: CGFloat = 8
    public static let numberFieldSizeLgAction: CGFloat = 48
    public static let numberFieldSizeLgFontSize: CGFloat = 16
    public static let numberFieldSizeLgHeight: CGFloat = 48
    public static let numberFieldSizeLgIcon: CGFloat = 20
    public static let numberFieldSizeLgPaddingHorizontal: CGFloat = 16
    public static let numberFieldSizeLgValueWidth: CGFloat = 48
    public static let numberFieldSizeMdAction: CGFloat = 40
    public static let numberFieldSizeMdFontSize: CGFloat = 16
    public static let numberFieldSizeMdHeight: CGFloat = 40
    public static let numberFieldSizeMdIcon: CGFloat = 20
    public static let numberFieldSizeMdPaddingHorizontal: CGFloat = 12
    public static let numberFieldSizeMdValueWidth: CGFloat = 40
    public static let numberFieldSizeSmAction: CGFloat = 32
    public static let numberFieldSizeSmFontSize: CGFloat = 14
    public static let numberFieldSizeSmHeight: CGFloat = 32
    public static let numberFieldSizeSmIcon: CGFloat = 16
    public static let numberFieldSizeSmPaddingHorizontal: CGFloat = 8
    public static let numberFieldSizeSmValueWidth: CGFloat = 32
    public static let numberFieldTransitionDuration: TimeInterval = 0.1
    public static let numberFieldTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    public static var numberFieldValueTextDefault: Color { Color("number-field.value.text.default") }
    public static var numberFieldValueTextDisabled: Color { Color("number-field.value.text.disabled") }
    public static var numberFieldWarningIcon: Color { Color("number-field.warning.icon") }
    public static var numberFieldWarningText: Color { Color("number-field.warning.text") }
    /// Elemento deshabilitado que no tiene colores propios. El Button no la usa: ya tiene colores de deshabilitado y las dos cosas juntas lo atenuarían dos veces.
    public static let opacityDisabled: Double = 0.5
    /// El punto más tenue del pulso de una espera: la forma va de opacidad completa a esta y vuelve, y cada ida o vuelta dura motion.duration.loop.
    public static let opacityLoading: Double = 0.5
    /// Grosor del borde.
    public static let paginationItemBorderWidth: CGFloat = 1
    public static let paginationItemFocusRingOffset: CGFloat = 2
    public static let paginationItemFocusRingWidth: CGFloat = 2
    public static let paginationItemFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Peso del número de una página que no es la actual.
    public static let paginationItemFontWeight: Font.Weight = .regular
    public static let paginationItemLineHeight: Double = 1.3
    /// Radio: un círculo, o una píldora con un número largo.
    public static let paginationItemRadius: CGFloat = 999
    /// Peso del número de la página actual: la señal que no depende del color, junto con el relleno.
    public static let paginationItemSelectedFontWeight: Font.Weight = .semibold
    public static var paginationItemSelectedBgActive: Color { Color("pagination-item.selected.bg.active") }
    public static var paginationItemSelectedBgDefault: Color { Color("pagination-item.selected.bg.default") }
    public static var paginationItemSelectedBgDisabled: Color { Color("pagination-item.selected.bg.disabled") }
    public static var paginationItemSelectedBgHover: Color { Color("pagination-item.selected.bg.hover") }
    public static var paginationItemSelectedBorderActive: Color { Color("pagination-item.selected.border.active") }
    public static var paginationItemSelectedBorderDefault: Color { Color("pagination-item.selected.border.default") }
    public static var paginationItemSelectedBorderDisabled: Color { Color("pagination-item.selected.border.disabled") }
    public static var paginationItemSelectedBorderHover: Color { Color("pagination-item.selected.border.hover") }
    /// Anillo de foco de teclado, alrededor de la píldora.
    public static var paginationItemSelectedFocusRing: Color { Color("pagination-item.selected.focus-ring") }
    public static var paginationItemSelectedTextActive: Color { Color("pagination-item.selected.text.active") }
    public static var paginationItemSelectedTextDefault: Color { Color("pagination-item.selected.text.default") }
    public static var paginationItemSelectedTextDisabled: Color { Color("pagination-item.selected.text.disabled") }
    public static var paginationItemSelectedTextHover: Color { Color("pagination-item.selected.text.hover") }
    /// Tamaño del número.
    public static let paginationItemSizeMdFontSize: CGFloat = 14
    /// Alto de la píldora: el mismo que el IconButton md de las flechas.
    public static let paginationItemSizeMdHeight: CGFloat = 40
    /// Ancho mínimo: igual al alto.
    public static let paginationItemSizeMdMinWidth: CGFloat = 40
    /// Relleno a cada lado.
    public static let paginationItemSizeMdPaddingHorizontal: CGFloat = 8
    /// Tamaño del número.
    public static let paginationItemSizeSmFontSize: CGFloat = 12
    /// Alto de la píldora: el mismo que el IconButton sm de las flechas.
    public static let paginationItemSizeSmHeight: CGFloat = 32
    /// Ancho mínimo: igual al alto, para que un número de una o dos cifras sea un círculo.
    public static let paginationItemSizeSmMinWidth: CGFloat = 32
    /// Relleno a cada lado: la píldora crece con un número de tres o cuatro cifras.
    public static let paginationItemSizeSmPaddingHorizontal: CGFloat = 8
    /// Lo que tarda el cambio de color entre estados.
    public static let paginationItemTransitionDuration: TimeInterval = 0.1
    public static let paginationItemTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    public static var paginationItemUnselectedBgActive: Color { Color("pagination-item.unselected.bg.active") }
    public static var paginationItemUnselectedBgDefault: Color { Color("pagination-item.unselected.bg.default") }
    public static var paginationItemUnselectedBgDisabled: Color { Color("pagination-item.unselected.bg.disabled") }
    public static var paginationItemUnselectedBgHover: Color { Color("pagination-item.unselected.bg.hover") }
    public static var paginationItemUnselectedBorderActive: Color { Color("pagination-item.unselected.border.active") }
    public static var paginationItemUnselectedBorderDefault: Color { Color("pagination-item.unselected.border.default") }
    public static var paginationItemUnselectedBorderDisabled: Color { Color("pagination-item.unselected.border.disabled") }
    public static var paginationItemUnselectedBorderHover: Color { Color("pagination-item.unselected.border.hover") }
    /// Anillo de foco de teclado, alrededor de la píldora.
    public static var paginationItemUnselectedFocusRing: Color { Color("pagination-item.unselected.focus-ring") }
    public static var paginationItemUnselectedTextActive: Color { Color("pagination-item.unselected.text.active") }
    public static var paginationItemUnselectedTextDefault: Color { Color("pagination-item.unselected.text.default") }
    public static var paginationItemUnselectedTextDisabled: Color { Color("pagination-item.unselected.text.disabled") }
    public static var paginationItemUnselectedTextHover: Color { Color("pagination-item.unselected.text.hover") }
    /// Color del texto.
    public static var paginationCurrentPageTextDefault: Color { Color("pagination.current-page.text.default") }
    /// Color de la elipsis.
    public static var paginationEllipsisTextDefault: Color { Color("pagination.ellipsis.text.default") }
    public static let paginationFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Peso del texto de la elipsis y de compact.
    public static let paginationFontWeight: Font.Weight = .regular
    /// Entre dos piezas de la fila: flechas, números y elipsis.
    public static let paginationGap: CGFloat = 4
    public static let paginationLineHeight: Double = 1.3
    /// Tamaño del texto.
    public static let paginationSizeMdFontSize: CGFloat = 14
    /// Tamaño del texto.
    public static let paginationSizeSmFontSize: CGFloat = 12
    public static var pinFieldCellBgDefault: Color { Color("pin-field.cell.bg.default") }
    public static var pinFieldCellBgDisabled: Color { Color("pin-field.cell.bg.disabled") }
    public static var pinFieldCellBgFocus: Color { Color("pin-field.cell.bg.focus") }
    public static var pinFieldCellBgHover: Color { Color("pin-field.cell.bg.hover") }
    public static var pinFieldCellBgReadOnly: Color { Color("pin-field.cell.bg.read-only") }
    public static let pinFieldCellBorderWidthDefault: CGFloat = 1
    /// En la celda con el foco y en todas con error: el grosor y el color cambian a la vez, así que no depende solo del color.
    public static let pinFieldCellBorderWidthFocus: CGFloat = 2
    /// 3:1 sobre las tres superficies en los dos temas (WCAG 1.4.11): el borde es lo único que dibuja una celda vacía.
    public static var pinFieldCellBorderDefault: Color { Color("pin-field.cell.border.default") }
    public static var pinFieldCellBorderDisabled: Color { Color("pin-field.cell.border.disabled") }
    /// Solo en la celda que recibe el siguiente carácter.
    public static var pinFieldCellBorderFocus: Color { Color("pin-field.cell.border.focus") }
    public static var pinFieldCellBorderHover: Color { Color("pin-field.cell.border.hover") }
    /// En todas las celdas: el error es del código entero.
    public static var pinFieldCellBorderInvalid: Color { Color("pin-field.cell.border.invalid") }
    /// El mismo que el reposo: el solo lectura recibe el foco, y WCAG 1.4.11 solo exime a lo inactivo.
    public static var pinFieldCellBorderReadOnly: Color { Color("pin-field.cell.border.read-only") }
    public static var pinFieldErrorIcon: Color { Color("pin-field.error.icon") }
    public static var pinFieldErrorText: Color { Color("pin-field.error.text") }
    public static let pinFieldFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Carácter de la celda, en seminegrita: es texto de un control y se lee suelto, sin palabra que lo apoye.
    public static let pinFieldFontWeight: Font.Weight = .semibold
    /// Texto de ayuda y de error.
    public static let pinFieldHelperFontSize: CGFloat = 12
    /// Texto de ayuda y de error.
    public static let pinFieldHelperFontWeight: Font.Weight = .regular
    /// Entre las celdas y el texto de ayuda o de error.
    public static let pinFieldHelperGap: CGFloat = 4
    /// Icono del texto de error.
    public static let pinFieldHelperIcon: CGFloat = 16
    public static var pinFieldHelperTextDefault: Color { Color("pin-field.helper.text.default") }
    public static var pinFieldHelperTextDisabled: Color { Color("pin-field.helper.text.disabled") }
    /// Etiqueta, en los tres tamaños.
    public static let pinFieldLabelFontSize: CGFloat = 14
    /// Etiqueta en seminegrita, como en los demás campos.
    public static let pinFieldLabelFontWeight: Font.Weight = .semibold
    /// Entre la etiqueta y las celdas.
    public static let pinFieldLabelGap: CGFloat = 6
    public static var pinFieldLabelTextDefault: Color { Color("pin-field.label.text.default") }
    public static var pinFieldLabelTextDisabled: Color { Color("pin-field.label.text.disabled") }
    public static let pinFieldLineHeight: Double = 1.5
    /// Radio de cada celda, el mismo en los tres tamaños y el mismo que el de los demás campos.
    public static let pinFieldRadius: CGFloat = 8
    public static let pinFieldSizeLgBox: CGFloat = 48
    public static let pinFieldSizeLgFontSize: CGFloat = 16
    public static let pinFieldSizeLgGap: CGFloat = 8
    public static let pinFieldSizeMdBox: CGFloat = 40
    public static let pinFieldSizeMdFontSize: CGFloat = 16
    public static let pinFieldSizeMdGap: CGFloat = 8
    /// Lado de la celda.
    public static let pinFieldSizeSmBox: CGFloat = 32
    /// Carácter de la celda.
    public static let pinFieldSizeSmFontSize: CGFloat = 14
    /// Entre celdas.
    public static let pinFieldSizeSmGap: CGFloat = 6
    public static let pinFieldTransitionDuration: TimeInterval = 0.1
    public static let pinFieldTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    public static var pinFieldValueTextDefault: Color { Color("pin-field.value.text.default") }
    public static var pinFieldValueTextDisabled: Color { Color("pin-field.value.text.disabled") }
    /// Peso del porcentaje: 600, sobre el estilo del precio de antes.
    public static let priceDiscountFontWeight: Font.Weight = .semibold
    /// El porcentaje, del color del precio de oferta.
    public static var priceDiscountTextDefault: Color { Color("price.discount.text.default") }
    /// Separación entre el precio, el precio de antes y el porcentaje.
    public static let priceGap: CGFloat = 8
    /// «Precio por confirmar», en el color secundario, para que no parezca una cifra.
    public static var pricePendingTextDefault: Color { Color("price.pending.text.default") }
    /// El precio de antes, tachado.
    public static var pricePreviousTextDefault: Color { Color("price.previous.text.default") }
    /// Separación a cada lado del guion del rango.
    public static let priceRangeGap: CGFloat = 4
    /// Los dos precios y el guion.
    public static var priceRangeTextDefault: Color { Color("price.range.text.default") }
    /// El precio.
    public static var priceRegularTextDefault: Color { Color("price.regular.text.default") }
    /// El precio de oferta, en el rojo de la promoción: 4,5:1 sobre las tres superficies en los dos temas.
    public static var priceSaleTextDefault: Color { Color("price.sale.text.default") }
    /// «Precio por confirmar».
    public static let priceSizeLgPendingTypography: DsTextStyle = DsTextStyle(size: 16, weight: .regular, lineHeight: 24, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// El precio de antes y el porcentaje.
    public static let priceSizeLgPreviousTypography: DsTextStyle = DsTextStyle(size: 16, weight: .regular, lineHeight: 24, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// El precio en la ficha de producto.
    public static let priceSizeLgTypography: DsTextStyle = DsTextStyle(size: 24, weight: .semibold, lineHeight: 31.2, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// «Precio por confirmar».
    public static let priceSizeMdPendingTypography: DsTextStyle = DsTextStyle(size: 16, weight: .regular, lineHeight: 24, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// El precio de antes y el porcentaje.
    public static let priceSizeMdPreviousTypography: DsTextStyle = DsTextStyle(size: 14, weight: .regular, lineHeight: 21, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// El precio en la tarjeta de producto. Por defecto.
    public static let priceSizeMdTypography: DsTextStyle = DsTextStyle(size: 20, weight: .semibold, lineHeight: 26, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// «Precio por confirmar».
    public static let priceSizeSmPendingTypography: DsTextStyle = DsTextStyle(size: 14, weight: .regular, lineHeight: 21, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// El precio de antes y el porcentaje.
    public static let priceSizeSmPreviousTypography: DsTextStyle = DsTextStyle(size: 12, weight: .regular, lineHeight: 18, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// El precio en una lista densa o en el carrito.
    public static let priceSizeSmTypography: DsTextStyle = DsTextStyle(size: 18, weight: .semibold, lineHeight: 23.4, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Color del relleno, y del tramo que se mueve en la indeterminada.
    public static var progressBarFillBgDefault: Color { Color("progress-bar.fill.bg.default") }
    /// Familia de la etiqueta y del valor.
    public static let progressBarFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Peso de la etiqueta y del valor. En Sharp Sans, el 400 pinta muy poca tinta para un texto de 12 a 16 px.
    public static let progressBarFontWeight: Font.Weight = .semibold
    /// Separación entre la línea de la etiqueta y el valor, y la barra.
    public static let progressBarLabelGap: CGFloat = 8
    /// Color de la etiqueta.
    public static var progressBarLabelTextDefault: Color { Color("progress-bar.label.text.default") }
    /// Interlineado de la etiqueta y del valor.
    public static let progressBarLineHeight: Double = 1.3
    /// Lo que tarda el tramo de la indeterminada en recorrer la pista de un extremo al otro; con «reducir movimiento», cada ida o vuelta de su pulso.
    public static let progressBarLoopDuration: TimeInterval = 1
    /// Curva del recorrido y del pulso de la indeterminada: arranca y frena, porque empieza y acaba. La lineal, motion.easing.loop, es la de un giro continuo.
    public static let progressBarLoopEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Con «reducir movimiento», la indeterminada no se desplaza: su tramo, quieto en el centro, va de opacidad completa a esta y vuelve.
    public static let progressBarPulseOpacity: Double = 0.5
    /// Esquinas de la pista, del relleno y de la marca de fin: redondas.
    public static let progressBarRadius: CGFloat = 999
    /// Tamaño de la etiqueta y del valor.
    public static let progressBarSizeLgFontSize: CGFloat = 16
    /// Grosor de la pista, del relleno y del diámetro de la marca de fin.
    public static let progressBarSizeLgHeight: CGFloat = 8
    /// Tamaño de la etiqueta y del valor.
    public static let progressBarSizeMdFontSize: CGFloat = 14
    /// Grosor de la pista, del relleno y del diámetro de la marca de fin.
    public static let progressBarSizeMdHeight: CGFloat = 6
    /// Tamaño de la etiqueta y del valor.
    public static let progressBarSizeSmFontSize: CGFloat = 12
    /// Grosor de la pista, del relleno y del diámetro de la marca de fin.
    public static let progressBarSizeSmHeight: CGFloat = 4
    /// Color de la marca de fin: el del relleno, para que el final de la pista se vea con 3:1.
    public static var progressBarStopBgDefault: Color { Color("progress-bar.stop.bg.default") }
    /// Hueco entre el relleno y la pista, y entre el tramo de la indeterminada y la pista.
    public static let progressBarTrackGap: CGFloat = 4
    /// Color de la pista.
    public static var progressBarTrackBgDefault: Color { Color("progress-bar.track.bg.default") }
    /// Lo que tarda el relleno en llegar a su valor nuevo.
    public static let progressBarTransitionDuration: TimeInterval = 0.2
    /// Curva con la que el relleno llega a su valor nuevo.
    public static let progressBarTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Separación entre la etiqueta y el valor, en la misma línea: la etiqueta ocupa lo que sobra y no llega a tocar el valor.
    public static let progressBarValueGap: CGFloat = 8
    /// Color del valor.
    public static var progressBarValueTextDefault: Color { Color("progress-bar.value.text.default") }
    /// El tono deep, como el del Checkbox.
    public static var radioGroupErrorTextDefault: Color { Color("radio-group.error.text.default") }
    public static let radioGroupFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Entre opciones en fila.
    public static let radioGroupGapHorizontal: CGFloat = 24
    /// Entre opciones en columna.
    public static let radioGroupGapVertical: CGFloat = 8
    public static let radioGroupHelperFontSize: CGFloat = 12
    public static let radioGroupHelperFontWeight: Font.Weight = .regular
    public static var radioGroupHelperTextDefault: Color { Color("radio-group.helper.text.default") }
    public static var radioGroupHelperTextDisabled: Color { Color("radio-group.helper.text.disabled") }
    public static let radioGroupLegendFontSize: CGFloat = 16
    public static let radioGroupLegendFontWeight: Font.Weight = .semibold
    /// De la leyenda a la primera opción.
    public static let radioGroupLegendGap: CGFloat = 8
    public static var radioGroupLegendTextDefault: Color { Color("radio-group.legend.text.default") }
    public static var radioGroupLegendTextDisabled: Color { Color("radio-group.legend.text.disabled") }
    public static let radioGroupLineHeight: Double = 1.5
    /// De la última opción al texto de ayuda o de error.
    public static let radioGroupTextGap: CGFloat = 4
    /// Grosor del contorno del control.
    public static let radioBorderWidth: CGFloat = 2
    public static var radioCheckedInvalidBgActive: Color { Color("radio.checked-invalid.bg.active") }
    public static var radioCheckedInvalidBgDefault: Color { Color("radio.checked-invalid.bg.default") }
    public static var radioCheckedInvalidBgDisabled: Color { Color("radio.checked-invalid.bg.disabled") }
    public static var radioCheckedInvalidBgHover: Color { Color("radio.checked-invalid.bg.hover") }
    public static var radioCheckedInvalidBorderActive: Color { Color("radio.checked-invalid.border.active") }
    public static var radioCheckedInvalidBorderDefault: Color { Color("radio.checked-invalid.border.default") }
    public static var radioCheckedInvalidBorderDisabled: Color { Color("radio.checked-invalid.border.disabled") }
    public static var radioCheckedInvalidBorderHover: Color { Color("radio.checked-invalid.border.hover") }
    public static var radioCheckedInvalidDotActive: Color { Color("radio.checked-invalid.dot.active") }
    public static var radioCheckedInvalidDotDefault: Color { Color("radio.checked-invalid.dot.default") }
    public static var radioCheckedInvalidDotDisabled: Color { Color("radio.checked-invalid.dot.disabled") }
    public static var radioCheckedInvalidDotHover: Color { Color("radio.checked-invalid.dot.hover") }
    public static var radioCheckedInvalidFocusRing: Color { Color("radio.checked-invalid.focus-ring") }
    public static var radioCheckedBgActive: Color { Color("radio.checked.bg.active") }
    public static var radioCheckedBgDefault: Color { Color("radio.checked.bg.default") }
    public static var radioCheckedBgDisabled: Color { Color("radio.checked.bg.disabled") }
    public static var radioCheckedBgHover: Color { Color("radio.checked.bg.hover") }
    public static var radioCheckedBorderActive: Color { Color("radio.checked.border.active") }
    public static var radioCheckedBorderDefault: Color { Color("radio.checked.border.default") }
    public static var radioCheckedBorderDisabled: Color { Color("radio.checked.border.disabled") }
    public static var radioCheckedBorderHover: Color { Color("radio.checked.border.hover") }
    public static var radioCheckedDotActive: Color { Color("radio.checked.dot.active") }
    public static var radioCheckedDotDefault: Color { Color("radio.checked.dot.default") }
    public static var radioCheckedDotDisabled: Color { Color("radio.checked.dot.disabled") }
    public static var radioCheckedDotHover: Color { Color("radio.checked.dot.hover") }
    public static var radioCheckedFocusRing: Color { Color("radio.checked.focus-ring") }
    public static let radioFocusRingOffset: CGFloat = 2
    public static let radioFocusRingWidth: CGFloat = 2
    public static let radioFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Peso de la etiqueta. En Book (font-weight.body) pintaba el 65 % de la tinta del original de producción; en SmBd, el 116 % (13/11/2026).
    public static let radioFontWeight: Font.Weight = .semibold
    public static var radioHaloBgActive: Color { Color("radio.halo.bg.active") }
    public static var radioHaloBgHover: Color { Color("radio.halo.bg.hover") }
    /// Texto de ayuda.
    public static let radioHelperFontSize: CGFloat = 12
    /// Peso del texto de ayuda.
    public static let radioHelperFontWeight: Font.Weight = .regular
    public static var radioHelperTextDefault: Color { Color("radio.helper.text.default") }
    public static var radioHelperTextDisabled: Color { Color("radio.helper.text.disabled") }
    public static var radioLabelTextDefault: Color { Color("radio.label.text.default") }
    public static var radioLabelTextDisabled: Color { Color("radio.label.text.disabled") }
    public static let radioLineHeight: Double = 1.5
    /// El control es un círculo.
    public static let radioRadius: CGFloat = 999
    public static let radioSizeLgBox: CGFloat = 20
    public static let radioSizeLgDot: CGFloat = 10
    public static let radioSizeLgFontSize: CGFloat = 16
    public static let radioSizeLgGap: CGFloat = 8
    public static let radioSizeLgHalo: CGFloat = 32
    public static let radioSizeMdBox: CGFloat = 16
    public static let radioSizeMdDot: CGFloat = 8
    public static let radioSizeMdFontSize: CGFloat = 16
    public static let radioSizeMdGap: CGFloat = 8
    public static let radioSizeMdHalo: CGFloat = 24
    /// Diámetro del control.
    public static let radioSizeSmBox: CGFloat = 12
    /// Diámetro del punto: la mitad del control.
    public static let radioSizeSmDot: CGFloat = 6
    /// Etiqueta.
    public static let radioSizeSmFontSize: CGFloat = 14
    /// Separación entre el control y la etiqueta. El texto de ayuda se sangra box + gap.
    public static let radioSizeSmGap: CGFloat = 6
    /// Diámetro del halo: sobresale del control menos que la separación hasta la etiqueta, para no pisarla (13/11/2026).
    public static let radioSizeSmHalo: CGFloat = 20
    /// Separación entre la etiqueta y el texto de ayuda.
    public static let radioTextGap: CGFloat = 2
    public static let radioTransitionDuration: TimeInterval = 0.1
    public static let radioTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    public static var radioUncheckedInvalidBgActive: Color { Color("radio.unchecked-invalid.bg.active") }
    public static var radioUncheckedInvalidBgDefault: Color { Color("radio.unchecked-invalid.bg.default") }
    public static var radioUncheckedInvalidBgDisabled: Color { Color("radio.unchecked-invalid.bg.disabled") }
    public static var radioUncheckedInvalidBgHover: Color { Color("radio.unchecked-invalid.bg.hover") }
    public static var radioUncheckedInvalidBorderActive: Color { Color("radio.unchecked-invalid.border.active") }
    public static var radioUncheckedInvalidBorderDefault: Color { Color("radio.unchecked-invalid.border.default") }
    public static var radioUncheckedInvalidBorderDisabled: Color { Color("radio.unchecked-invalid.border.disabled") }
    public static var radioUncheckedInvalidBorderHover: Color { Color("radio.unchecked-invalid.border.hover") }
    public static var radioUncheckedInvalidFocusRing: Color { Color("radio.unchecked-invalid.focus-ring") }
    public static var radioUncheckedBgActive: Color { Color("radio.unchecked.bg.active") }
    public static var radioUncheckedBgDefault: Color { Color("radio.unchecked.bg.default") }
    public static var radioUncheckedBgDisabled: Color { Color("radio.unchecked.bg.disabled") }
    public static var radioUncheckedBgHover: Color { Color("radio.unchecked.bg.hover") }
    public static var radioUncheckedBorderActive: Color { Color("radio.unchecked.border.active") }
    public static var radioUncheckedBorderDefault: Color { Color("radio.unchecked.border.default") }
    public static var radioUncheckedBorderDisabled: Color { Color("radio.unchecked.border.disabled") }
    public static var radioUncheckedBorderHover: Color { Color("radio.unchecked.border.hover") }
    /// Anillo de foco de teclado.
    public static var radioUncheckedFocusRing: Color { Color("radio.unchecked.focus-ring") }
    public static let radius0: CGFloat = 0
    public static let radius4: CGFloat = 4
    public static let radius8: CGFloat = 8
    public static let radius12: CGFloat = 12
    public static let radius16: CGFloat = 16
    public static let radius24: CGFloat = 24
    public static let radius32: CGFloat = 32
    public static let radius40: CGFloat = 40
    /// 999 px es una convención para «píldora»: más que la mitad de cualquier alto, así que las esquinas quedan redondas del todo. No es una medida.
    public static let radiusFull: CGFloat = 999
    /// Radio de 32 px
    public static let rounded2xl: CGFloat = 32
    /// Radio de 40 px
    public static let rounded3xl: CGFloat = 40
    /// Radio de 999 px
    public static let roundedFull: CGFloat = 999
    /// Radio de 16 px
    public static let roundedLg: CGFloat = 16
    /// Radio de 12 px
    public static let roundedMd: CGFloat = 12
    /// Radio de 0 px
    public static let roundedNone: CGFloat = 0
    /// Radio de 8 px
    public static let roundedSm: CGFloat = 8
    /// Radio de 24 px
    public static let roundedXl: CGFloat = 24
    /// Radio de 4 px
    public static let roundedXs: CGFloat = 4
    public static var searchFieldActionFocusRing: Color { Color("search-field.action.focus-ring") }
    public static var searchFieldActionHaloActive: Color { Color("search-field.action.halo.active") }
    public static var searchFieldActionHaloHover: Color { Color("search-field.action.halo.hover") }
    /// Icono del botón pulsado: icon.default, 7,85:1 sobre el sombreado pulsado en Light y 10,77:1 en Dark. icon.states.active daba 2,27:1 en Light. El pulsado se distingue del cursor por el icono y por el sombreado.
    public static var searchFieldActionIconActive: Color { Color("search-field.action.icon.active") }
    public static var searchFieldActionIconDefault: Color { Color("search-field.action.icon.default") }
    public static var searchFieldActionIconHover: Color { Color("search-field.action.icon.hover") }
    public static var searchFieldBoxBgDefault: Color { Color("search-field.box.bg.default") }
    public static var searchFieldBoxBgDisabled: Color { Color("search-field.box.bg.disabled") }
    public static var searchFieldBoxBgFocus: Color { Color("search-field.box.bg.focus") }
    public static var searchFieldBoxBgHover: Color { Color("search-field.box.bg.hover") }
    public static let searchFieldBoxBorderWidthDefault: CGFloat = 1
    /// Con foco: el grosor y el color cambian a la vez, así que el foco no depende solo del color.
    public static let searchFieldBoxBorderWidthFocus: CGFloat = 2
    /// 3:1 sobre las tres superficies en los dos temas (WCAG 1.4.11), como el TextField: field.border.default no llega.
    public static var searchFieldBoxBorderDefault: Color { Color("search-field.box.border.default") }
    public static var searchFieldBoxBorderDisabled: Color { Color("search-field.box.border.disabled") }
    public static var searchFieldBoxBorderFocus: Color { Color("search-field.box.border.focus") }
    public static var searchFieldBoxBorderHover: Color { Color("search-field.box.border.hover") }
    public static var searchFieldCancelTextActive: Color { Color("search-field.cancel.text.active") }
    public static var searchFieldCancelTextDefault: Color { Color("search-field.cancel.text.default") }
    /// «Cancelar» con el buscador deshabilitado: no responde.
    public static var searchFieldCancelTextDisabled: Color { Color("search-field.cancel.text.disabled") }
    public static var searchFieldCancelTextHover: Color { Color("search-field.cancel.text.hover") }
    public static let searchFieldFocusRingOffset: CGFloat = 2
    public static let searchFieldFocusRingWidth: CGFloat = 2
    public static let searchFieldFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    public static let searchFieldFontWeight: Font.Weight = .regular
    public static var searchFieldIconDefault: Color { Color("search-field.icon.default") }
    public static var searchFieldIconDisabled: Color { Color("search-field.icon.disabled") }
    public static let searchFieldLabelFontSize: CGFloat = 14
    public static let searchFieldLabelFontWeight: Font.Weight = .semibold
    public static let searchFieldLabelGap: CGFloat = 6
    public static var searchFieldLabelTextDefault: Color { Color("search-field.label.text.default") }
    public static var searchFieldLabelTextDisabled: Color { Color("search-field.label.text.disabled") }
    public static let searchFieldLineHeight: Double = 1.5
    /// El mismo radio que los demás campos, en los tres tamaños. El botón de buscar lo toma en sus dos esquinas de fuera.
    public static let searchFieldRadius: CGFloat = 8
    /// Sombreado del botón de borrar. El área que se pulsa la fija cada plataforma.
    public static let searchFieldSizeLgAction: CGFloat = 32
    /// Texto escrito y texto del botón de buscar.
    public static let searchFieldSizeLgFontSize: CGFloat = 16
    /// Entre la lupa, el valor y los botones.
    public static let searchFieldSizeLgGap: CGFloat = 8
    /// Alto de la caja, el mismo que el del TextField.
    public static let searchFieldSizeLgHeight: CGFloat = 48
    /// La lupa y el icono de borrar.
    public static let searchFieldSizeLgIcon: CGFloat = 20
    public static let searchFieldSizeLgPaddingHorizontal: CGFloat = 16
    /// Sombreado del botón de borrar. El área que se pulsa la fija cada plataforma.
    public static let searchFieldSizeMdAction: CGFloat = 32
    /// Texto escrito y texto del botón de buscar.
    public static let searchFieldSizeMdFontSize: CGFloat = 16
    /// Entre la lupa, el valor y los botones.
    public static let searchFieldSizeMdGap: CGFloat = 8
    /// Alto de la caja, el mismo que el del TextField.
    public static let searchFieldSizeMdHeight: CGFloat = 40
    /// La lupa y el icono de borrar.
    public static let searchFieldSizeMdIcon: CGFloat = 20
    public static let searchFieldSizeMdPaddingHorizontal: CGFloat = 12
    /// Sombreado del botón de borrar. El área que se pulsa la fija cada plataforma.
    public static let searchFieldSizeSmAction: CGFloat = 24
    /// Texto escrito y texto del botón de buscar.
    public static let searchFieldSizeSmFontSize: CGFloat = 14
    /// Entre la lupa, el valor y los botones.
    public static let searchFieldSizeSmGap: CGFloat = 6
    /// Alto de la caja, el mismo que el del TextField.
    public static let searchFieldSizeSmHeight: CGFloat = 32
    /// La lupa y el icono de borrar.
    public static let searchFieldSizeSmIcon: CGFloat = 16
    public static let searchFieldSizeSmPaddingHorizontal: CGFloat = 8
    public static let searchFieldTransitionDuration: TimeInterval = 0.1
    public static let searchFieldTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    public static var searchFieldValueTextDefault: Color { Color("search-field.value.text.default") }
    public static var searchFieldValueTextDisabled: Color { Color("search-field.value.text.disabled") }
    public static var searchFieldValueTextPlaceholder: Color { Color("search-field.value.text.placeholder") }
    /// Grosor del borde del segmento: se ve en el elegido; en los demás es transparente, para que todos midan lo mismo.
    public static let segmentedButtonItemBorderWidth: CGFloat = 1
    /// Relleno de marca del elegido. Al pulsar.
    public static var segmentedButtonItemEmphasizedBgActive: Color { Color("segmented-button-item.emphasized.bg.active") }
    /// Relleno de marca del elegido. En reposo.
    public static var segmentedButtonItemEmphasizedBgDefault: Color { Color("segmented-button-item.emphasized.bg.default") }
    /// Relleno de marca del elegido. Con el cursor encima.
    public static var segmentedButtonItemEmphasizedBgHover: Color { Color("segmented-button-item.emphasized.bg.hover") }
    /// Borde del elegido, del mismo color que su relleno. Al pulsar.
    public static var segmentedButtonItemEmphasizedBorderActive: Color { Color("segmented-button-item.emphasized.border.active") }
    /// Borde del elegido, del mismo color que su relleno. En reposo.
    public static var segmentedButtonItemEmphasizedBorderDefault: Color { Color("segmented-button-item.emphasized.border.default") }
    /// Borde del elegido, del mismo color que su relleno. Con el cursor encima.
    public static var segmentedButtonItemEmphasizedBorderHover: Color { Color("segmented-button-item.emphasized.border.hover") }
    /// Color del anillo de foco: va por fuera del relleno de marca, separado por focus.offset de carril, porque es el mismo azul que el relleno en los dos temas (1,00:1).
    public static var segmentedButtonItemEmphasizedFocusRing: Color { Color("segmented-button-item.emphasized.focus-ring") }
    /// Icono sobre el relleno de marca. Al pulsar.
    public static var segmentedButtonItemEmphasizedIconActive: Color { Color("segmented-button-item.emphasized.icon.active") }
    /// Icono sobre el relleno de marca. En reposo.
    public static var segmentedButtonItemEmphasizedIconDefault: Color { Color("segmented-button-item.emphasized.icon.default") }
    /// Icono sobre el relleno de marca. Con el cursor encima.
    public static var segmentedButtonItemEmphasizedIconHover: Color { Color("segmented-button-item.emphasized.icon.hover") }
    /// Etiqueta y detalle sobre el relleno de marca. Al pulsar.
    public static var segmentedButtonItemEmphasizedTextActive: Color { Color("segmented-button-item.emphasized.text.active") }
    /// Etiqueta y detalle sobre el relleno de marca. En reposo.
    public static var segmentedButtonItemEmphasizedTextDefault: Color { Color("segmented-button-item.emphasized.text.default") }
    /// Etiqueta y detalle sobre el relleno de marca. Con el cursor encima.
    public static var segmentedButtonItemEmphasizedTextHover: Color { Color("segmented-button-item.emphasized.text.hover") }
    /// Separación del anillo por fuera del segmento: el anillo cae en el aire del carril (segmented-button.padding) y sobre el relleno lateral del vecino, sin tapar su contenido.
    public static let segmentedButtonItemFocusRingOffset: CGFloat = 2
    /// Grosor del anillo de foco.
    public static let segmentedButtonItemFocusRingWidth: CGFloat = 2
    /// Opacidad de la imagen en un segmento deshabilitado: una imagen no tiene color de deshabilitado, como la muestra del Tag (tag.swatch.disabled-opacity).
    public static let segmentedButtonItemImageDisabledOpacity: Double = 0.5
    /// Esquinas de cada segmento y de la caja del elegido: las del contenedor menos su relleno y su borde, para que las dos curvas vayan paralelas.
    public static let segmentedButtonItemRadius: CGFloat = 4
    /// Fondo del segmento elegido, la superficie elevada: se distingue del carril por su borde. Al pulsar.
    public static var segmentedButtonItemSelectedBgActive: Color { Color("segmented-button-item.selected.bg.active") }
    /// Fondo del segmento elegido, la superficie elevada: se distingue del carril por su borde. En reposo.
    public static var segmentedButtonItemSelectedBgDefault: Color { Color("segmented-button-item.selected.bg.default") }
    /// Fondo del segmento elegido, la superficie elevada: se distingue del carril por su borde. Con el cursor encima.
    public static var segmentedButtonItemSelectedBgHover: Color { Color("segmented-button-item.selected.bg.hover") }
    /// Borde de la caja del elegido, el de los campos: es lo que marca la elección, con 3:1 o más contra el carril y contra su propio fondo en los dos temas (WCAG 1.4.11). Al pulsar.
    public static var segmentedButtonItemSelectedBorderActive: Color { Color("segmented-button-item.selected.border.active") }
    /// Borde de la caja del elegido, el de los campos: es lo que marca la elección, con 3:1 o más contra el carril y contra su propio fondo en los dos temas (WCAG 1.4.11). En reposo.
    public static var segmentedButtonItemSelectedBorderDefault: Color { Color("segmented-button-item.selected.border.default") }
    /// Borde de la caja del elegido, el de los campos: es lo que marca la elección, con 3:1 o más contra el carril y contra su propio fondo en los dos temas (WCAG 1.4.11). Con el cursor encima.
    public static var segmentedButtonItemSelectedBorderHover: Color { Color("segmented-button-item.selected.border.hover") }
    /// Color del anillo de foco.
    public static var segmentedButtonItemSelectedFocusRing: Color { Color("segmented-button-item.selected.focus-ring") }
    /// Icono del segmento elegido. Al pulsar.
    public static var segmentedButtonItemSelectedIconActive: Color { Color("segmented-button-item.selected.icon.active") }
    /// Icono del segmento elegido. En reposo.
    public static var segmentedButtonItemSelectedIconDefault: Color { Color("segmented-button-item.selected.icon.default") }
    /// Icono del segmento elegido. Con el cursor encima.
    public static var segmentedButtonItemSelectedIconHover: Color { Color("segmented-button-item.selected.icon.hover") }
    /// Etiqueta y detalle del segmento elegido. Al pulsar.
    public static var segmentedButtonItemSelectedTextActive: Color { Color("segmented-button-item.selected.text.active") }
    /// Etiqueta y detalle del segmento elegido. En reposo.
    public static var segmentedButtonItemSelectedTextDefault: Color { Color("segmented-button-item.selected.text.default") }
    /// Etiqueta y detalle del segmento elegido. Con el cursor encima.
    public static var segmentedButtonItemSelectedTextHover: Color { Color("segmented-button-item.selected.text.hover") }
    /// Fondo del segmento sin elegir: transparente, y sombreado con el cursor y al pulsar. Al pulsar.
    public static var segmentedButtonItemUnselectedBgActive: Color { Color("segmented-button-item.unselected.bg.active") }
    /// Fondo del segmento sin elegir: transparente, y sombreado con el cursor y al pulsar. En reposo.
    public static var segmentedButtonItemUnselectedBgDefault: Color { Color("segmented-button-item.unselected.bg.default") }
    /// Fondo del segmento sin elegir: transparente, y sombreado con el cursor y al pulsar. Deshabilitado.
    public static var segmentedButtonItemUnselectedBgDisabled: Color { Color("segmented-button-item.unselected.bg.disabled") }
    /// Fondo del segmento sin elegir: transparente, y sombreado con el cursor y al pulsar. Con el cursor encima.
    public static var segmentedButtonItemUnselectedBgHover: Color { Color("segmented-button-item.unselected.bg.hover") }
    /// Borde del segmento sin elegir: transparente. Al pulsar.
    public static var segmentedButtonItemUnselectedBorderActive: Color { Color("segmented-button-item.unselected.border.active") }
    /// Borde del segmento sin elegir: transparente. En reposo.
    public static var segmentedButtonItemUnselectedBorderDefault: Color { Color("segmented-button-item.unselected.border.default") }
    /// Borde del segmento sin elegir: transparente. Deshabilitado.
    public static var segmentedButtonItemUnselectedBorderDisabled: Color { Color("segmented-button-item.unselected.border.disabled") }
    /// Borde del segmento sin elegir: transparente. Con el cursor encima.
    public static var segmentedButtonItemUnselectedBorderHover: Color { Color("segmented-button-item.unselected.border.hover") }
    /// Color del anillo de foco.
    public static var segmentedButtonItemUnselectedFocusRing: Color { Color("segmented-button-item.unselected.focus-ring") }
    /// Icono del segmento sin elegir. Al pulsar.
    public static var segmentedButtonItemUnselectedIconActive: Color { Color("segmented-button-item.unselected.icon.active") }
    /// Icono del segmento sin elegir. En reposo.
    public static var segmentedButtonItemUnselectedIconDefault: Color { Color("segmented-button-item.unselected.icon.default") }
    /// Icono del segmento sin elegir. Deshabilitado.
    public static var segmentedButtonItemUnselectedIconDisabled: Color { Color("segmented-button-item.unselected.icon.disabled") }
    /// Icono del segmento sin elegir. Con el cursor encima.
    public static var segmentedButtonItemUnselectedIconHover: Color { Color("segmented-button-item.unselected.icon.hover") }
    /// Etiqueta y detalle del segmento sin elegir: apagados en reposo, como en Lyft, y en el color del texto con el cursor y al pulsar. Al pulsar.
    public static var segmentedButtonItemUnselectedTextActive: Color { Color("segmented-button-item.unselected.text.active") }
    /// Etiqueta y detalle del segmento sin elegir: apagados en reposo, como en Lyft, y en el color del texto con el cursor y al pulsar. En reposo.
    public static var segmentedButtonItemUnselectedTextDefault: Color { Color("segmented-button-item.unselected.text.default") }
    /// Etiqueta y detalle del segmento sin elegir: apagados en reposo, como en Lyft, y en el color del texto con el cursor y al pulsar. Deshabilitado.
    public static var segmentedButtonItemUnselectedTextDisabled: Color { Color("segmented-button-item.unselected.text.disabled") }
    /// Etiqueta y detalle del segmento sin elegir: apagados en reposo, como en Lyft, y en el color del texto con el cursor y al pulsar. Con el cursor encima.
    public static var segmentedButtonItemUnselectedTextHover: Color { Color("segmented-button-item.unselected.text.hover") }
    /// Fondo del contenedor, el del campo de solo lectura (text-field.box.bg.read-only): un carril hundido, para que la caja de superficie del elegido se vea encima. El fondo del campo editable, field.bg.default, es el mismo color que surface.raised en los dos temas (1,00:1) y la caja no se vería.
    public static var segmentedButtonBg: Color { Color("segmented-button.bg") }
    /// Borde del contenedor, el de los campos: es el límite del control y da 3:1 o más contra su fondo y contra las superficies en los dos temas (WCAG 1.4.11).
    public static var segmentedButtonBorder: Color { Color("segmented-button.border") }
    /// Grosor del borde del contenedor.
    public static let segmentedButtonBorderWidth: CGFloat = 1
    /// Tamaño del texto de detalle, menor que la etiqueta.
    public static let segmentedButtonDetailFontSize: CGFloat = 12
    /// Peso del texto de detalle, el del texto corrido: la etiqueta manda.
    public static let segmentedButtonDetailFontWeight: Font.Weight = .regular
    /// Relleno encima de la etiqueta y debajo del detalle: con detalle, el alto lo da el contenido.
    public static let segmentedButtonDetailPaddingVertical: CGFloat = 6
    /// Familia de la etiqueta y del texto de detalle.
    public static let segmentedButtonFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Tamaño de la etiqueta.
    public static let segmentedButtonFontSize: CGFloat = 14
    /// Peso de la etiqueta, el mismo elegida o no: cambiar de peso al elegir ensancharía el texto.
    public static let segmentedButtonFontWeight: Font.Weight = .semibold
    /// Separación entre dos segmentos: ninguna, para que sus áreas se toquen sin pisarse; el aire lo da el relleno horizontal de cada segmento.
    public static let segmentedButtonGap: CGFloat = 0
    /// Alto del contenedor con su borde y su relleno, el de un campo md (text-field.size.md.height), con config.type text o icon; con text es el mínimo: si una etiqueta se parte en dos líneas, el carril crece (padding-vertical). Con detail lo da el contenido (detail.padding-vertical). El segmento mide height menos dos veces padding y border-width; el área que se pulsa la escribe cada implementación de plataforma.
    public static let segmentedButtonHeight: CGFloat = 40
    /// Tamaño del icono con config.type icon, el icono solo en el segmento. El de delante de la etiqueta es leading.icon-size; la imagen de config.type image mide de alto lo mismo (image.height).
    public static let segmentedButtonIconSize: CGFloat = 20
    /// Alto de la imagen, el del icono solo (icon-size): el contenido del segmento mide 28 con el carril de 40, y deja 4 de aire arriba y abajo. El ancho sale de sus proporciones, como top-bar.logo.height, y como mucho es el del segmento sin su relleno (padding-horizontal a cada lado): si es más ancha, se reduce entera.
    public static let segmentedButtonImageHeight: CGFloat = 20
    /// Hueco entre el icono y la etiqueta, el del Button md (button.size.md.gap). No es segmented-button.gap, que separa dos segmentos.
    public static let segmentedButtonLeadingGap: CGFloat = 8
    /// Tamaño del icono delante de la etiqueta, el del Button md (button.size.md.icon-size) con la etiqueta de 14. No es segmented-button.icon-size, el del icono solo de config.type icon.
    public static let segmentedButtonLeadingIconSize: CGFloat = 16
    /// Interlineado de la etiqueta y del texto de detalle, también entre las dos líneas de una etiqueta partida.
    public static let segmentedButtonLineHeight: Double = 1.3
    /// Aire entre el borde del contenedor y los segmentos, por los cuatro lados: la caja del elegido se ve dentro del carril, y cabe el anillo de foco (focus.width más focus.offset) sin salirse del borde.
    public static let segmentedButtonPadding: CGFloat = 4
    /// Relleno a izquierda y derecha del texto o del icono de cada segmento.
    public static let segmentedButtonPaddingHorizontal: CGFloat = 16
    /// Aire mínimo encima y debajo del contenido del segmento con config.type text: con una línea no se nota, porque manda el alto (height menos dos veces padding y border-width); con la etiqueta partida en dos líneas, la separa del borde, y el segmento mide las dos líneas, este aire y su borde. Con detail manda detail.padding-vertical.
    public static let segmentedButtonPaddingVertical: CGFloat = 4
    /// Esquinas del contenedor, las de un campo (text-field.radius): ni la píldora del Tag ni la fila sin caja del Tabs.
    public static let segmentedButtonRadius: CGFloat = 8
    /// Lo que tarda la caja del elegido en deslizarse de un segmento a otro. Sin movimiento si la persona lo ha pedido en su sistema.
    public static let segmentedButtonTransitionDuration: TimeInterval = 0.2
    /// Curva del deslizamiento de la caja: sale rápida y frena al llegar.
    public static let segmentedButtonTransitionEasing: DsEasing = DsEasing(0, 0, 0.58, 1)
    public static var selectOptionBgActive: Color { Color("select-option.bg.active") }
    public static var selectOptionBgDefault: Color { Color("select-option.bg.default") }
    public static var selectOptionBgDisabled: Color { Color("select-option.bg.disabled") }
    /// Con el cursor y la opción activa con el teclado.
    public static var selectOptionBgHover: Color { Color("select-option.bg.hover") }
    /// El check de la elegida. Con la seminegrita, la marca sin depender del color.
    public static var selectOptionCheckIcon: Color { Color("select-option.check.icon") }
    /// El check de la elegida cuando está deshabilitada: el mismo gris que su texto.
    public static var selectOptionCheckIconDisabled: Color { Color("select-option.check.icon-disabled") }
    /// Anillo por dentro de la opción activa con el teclado, sobre el fondo de hover.
    public static var selectOptionFocusRingColor: Color { Color("select-option.focus-ring.color") }
    public static let selectOptionFocusRingWidth: CGFloat = 2
    public static let selectOptionFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Opción sin elegir.
    public static let selectOptionFontWeight: Font.Weight = .regular
    public static let selectOptionLineHeight: Double = 1.5
    /// Sin radio: la opción ocupa el ancho de la lista y el radio es el de la lista.
    public static let selectOptionRadius: CGFloat = 0
    /// Opción elegida, en seminegrita.
    public static let selectOptionSelectedFontWeight: Font.Weight = .semibold
    public static let selectOptionSizeLgFontSize: CGFloat = 16
    public static let selectOptionSizeLgGap: CGFloat = 8
    /// En las apps, el alto de la fila es su área táctil: 48 dp en Android y 48 pt en iOS.
    public static let selectOptionSizeLgHeight: CGFloat = 48
    public static let selectOptionSizeLgIcon: CGFloat = 20
    public static let selectOptionSizeLgPaddingHorizontal: CGFloat = 16
    public static let selectOptionSizeMdFontSize: CGFloat = 16
    public static let selectOptionSizeMdGap: CGFloat = 8
    public static let selectOptionSizeMdHeight: CGFloat = 40
    public static let selectOptionSizeMdIcon: CGFloat = 20
    public static let selectOptionSizeMdPaddingHorizontal: CGFloat = 12
    public static let selectOptionSizeSmFontSize: CGFloat = 14
    /// Entre la etiqueta y el check.
    public static let selectOptionSizeSmGap: CGFloat = 8
    /// Alto de la fila.
    public static let selectOptionSizeSmHeight: CGFloat = 32
    public static let selectOptionSizeSmIcon: CGFloat = 16
    public static let selectOptionSizeSmPaddingHorizontal: CGFloat = 8
    public static var selectOptionTextActive: Color { Color("select-option.text.active") }
    public static var selectOptionTextDefault: Color { Color("select-option.text.default") }
    public static var selectOptionTextDisabled: Color { Color("select-option.text.disabled") }
    public static var selectOptionTextHover: Color { Color("select-option.text.hover") }
    public static let selectOptionTransitionDuration: TimeInterval = 0.1
    public static let selectOptionTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    public static var selectBoxBgDefault: Color { Color("select.box.bg.default") }
    public static var selectBoxBgDisabled: Color { Color("select.box.bg.disabled") }
    public static var selectBoxBgFocus: Color { Color("select.box.bg.focus") }
    public static var selectBoxBgHover: Color { Color("select.box.bg.hover") }
    public static var selectBoxBgReadOnly: Color { Color("select.box.bg.read-only") }
    public static let selectBoxBorderWidthDefault: CGFloat = 1
    /// Con foco, con la lista abierta y con error: el grosor y el color cambian a la vez, así que el foco no depende solo del color.
    public static let selectBoxBorderWidthFocus: CGFloat = 2
    /// 3:1 sobre las tres superficies en los dos temas (WCAG 1.4.11): field.border.default no llega.
    public static var selectBoxBorderDefault: Color { Color("select.box.border.default") }
    public static var selectBoxBorderDisabled: Color { Color("select.box.border.disabled") }
    /// Con foco y con la lista abierta.
    public static var selectBoxBorderFocus: Color { Color("select.box.border.focus") }
    public static var selectBoxBorderHover: Color { Color("select.box.border.hover") }
    public static var selectBoxBorderInvalid: Color { Color("select.box.border.invalid") }
    /// El mismo que el reposo: 3:1 sobre las superficies (WCAG 1.4.11), porque el solo lectura recibe el foco. Se distingue por el fondo y porque no abre la lista.
    public static var selectBoxBorderReadOnly: Color { Color("select.box.border.read-only") }
    public static var selectErrorIcon: Color { Color("select.error.icon") }
    public static var selectErrorText: Color { Color("select.error.text") }
    public static let selectFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Valor, ayuda y error.
    public static let selectFontWeight: Font.Weight = .regular
    /// Texto de ayuda y de error.
    public static let selectHelperFontSize: CGFloat = 12
    /// Entre la caja y el texto de ayuda o de error.
    public static let selectHelperGap: CGFloat = 4
    /// Icono del texto de error.
    public static let selectHelperIcon: CGFloat = 16
    public static var selectHelperTextDefault: Color { Color("select.helper.text.default") }
    public static var selectHelperTextDisabled: Color { Color("select.helper.text.disabled") }
    /// El chevron, 3:1 sobre la caja.
    public static var selectIconDefault: Color { Color("select.icon.default") }
    public static var selectIconDisabled: Color { Color("select.icon.disabled") }
    /// Etiqueta, en los tres tamaños.
    public static let selectLabelFontSize: CGFloat = 14
    /// Etiqueta en seminegrita: se distingue del valor sin depender del color.
    public static let selectLabelFontWeight: Font.Weight = .semibold
    /// Entre la etiqueta y la caja.
    public static let selectLabelGap: CGFloat = 6
    public static var selectLabelTextDefault: Color { Color("select.label.text.default") }
    public static var selectLabelTextDisabled: Color { Color("select.label.text.disabled") }
    public static let selectLineHeight: Double = 1.5
    public static var selectListBg: Color { Color("select.list.bg") }
    /// Separa la lista de lo que tapa, también en Coppel Dark, donde la sombra apenas se ve.
    public static var selectListBorder: Color { Color("select.list.border") }
    public static let selectListBorderWidth: CGFloat = 1
    /// Entre la caja y la lista.
    public static let selectListGap: CGFloat = 4
    /// La lista queda por encima del contenido de la página.
    public static let selectListLayer: Double = 1000
    /// Arriba y abajo de la primera y la última opción.
    public static let selectListPaddingVertical: CGFloat = 4
    public static let selectListRadius: CGFloat = 8
    public static var selectListShadow: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 4, blur: 8, spread: 0, inset: false)] }
    /// Radio de la caja, el mismo en los tres tamaños.
    public static let selectRadius: CGFloat = 8
    public static let selectSizeLgFontSize: CGFloat = 16
    public static let selectSizeLgGap: CGFloat = 8
    public static let selectSizeLgHeight: CGFloat = 48
    public static let selectSizeLgIcon: CGFloat = 20
    public static let selectSizeLgPaddingHorizontal: CGFloat = 16
    public static let selectSizeMdFontSize: CGFloat = 16
    public static let selectSizeMdGap: CGFloat = 8
    public static let selectSizeMdHeight: CGFloat = 40
    public static let selectSizeMdIcon: CGFloat = 20
    public static let selectSizeMdPaddingHorizontal: CGFloat = 12
    /// Texto de la opción elegida o del placeholder.
    public static let selectSizeSmFontSize: CGFloat = 14
    /// Entre el valor y el chevron.
    public static let selectSizeSmGap: CGFloat = 6
    /// Alto de la caja.
    public static let selectSizeSmHeight: CGFloat = 32
    public static let selectSizeSmIcon: CGFloat = 16
    public static let selectSizeSmPaddingHorizontal: CGFloat = 8
    /// Giro del chevron y aparición de la lista.
    public static let selectTransitionDuration: TimeInterval = 0.1
    public static let selectTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    public static var selectValueTextDefault: Color { Color("select.value.text.default") }
    public static var selectValueTextDisabled: Color { Color("select.value.text.disabled") }
    public static var selectValueTextPlaceholder: Color { Color("select.value.text.placeholder") }
    /// El placeholder de un campo vacío de solo lectura, sobre box.bg.read-only: 6,91:1 en Coppel Light y 8,49:1 en Coppel Dark. Con field.text.placeholder se quedaba en 4,15:1 en Light.
    public static var selectValueTextPlaceholderReadOnly: Color { Color("select.value.text.placeholder-read-only") }
    /// Grosor del borde sin elegir. Con field.border.strong da 3:1 sobre las tres superficies.
    public static let selectionCardOptionBorderWidth: CGFloat = 1
    /// Grosor del borde de la elegida y de la que tiene error. El grosor de más se dibuja hacia dentro: el contenido no se mueve.
    public static let selectionCardOptionBorderWidthSelected: CGFloat = 2
    /// Peso de la descripción.
    public static let selectionCardOptionDescriptionFontWeight: Font.Weight = .regular
    /// Descripción.
    public static var selectionCardOptionDescriptionTextDefault: Color { Color("selection-card-option.description.text.default") }
    /// Descripción de una tarjeta deshabilitada.
    public static var selectionCardOptionDescriptionTextDisabled: Color { Color("selection-card-option.description.text.disabled") }
    /// Separación entre el anillo y el borde.
    public static let selectionCardOptionFocusRingOffset: CGFloat = 2
    /// Grosor del anillo de foco.
    public static let selectionCardOptionFocusRingWidth: CGFloat = 2
    public static let selectionCardOptionFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Peso del título, el de las etiquetas del Radio y del Checkbox. No cambia al elegir: el texto no se mueve.
    public static let selectionCardOptionFontWeight: Font.Weight = .semibold
    /// Relleno del círculo del indicador.
    public static var selectionCardOptionIndicatorBgDefault: Color { Color("selection-card-option.indicator-bg.default") }
    /// Relleno del círculo de una tarjeta deshabilitada.
    public static var selectionCardOptionIndicatorBgDisabled: Color { Color("selection-card-option.indicator-bg.disabled") }
    /// Grosor del contorno del indicador, el del Radio.
    public static let selectionCardOptionIndicatorBorderWidth: CGFloat = 2
    public static let selectionCardOptionLineHeight: Double = 1.5
    /// Radio de las esquinas, el de la Card.
    public static let selectionCardOptionRadius: CGFloat = 8
    /// Fondo al pulsar.
    public static var selectionCardOptionSelectedInvalidBgActive: Color { Color("selection-card-option.selected-invalid.bg.active") }
    /// Fondo.
    public static var selectionCardOptionSelectedInvalidBgDefault: Color { Color("selection-card-option.selected-invalid.bg.default") }
    /// Fondo de una tarjeta deshabilitada.
    public static var selectionCardOptionSelectedInvalidBgDisabled: Color { Color("selection-card-option.selected-invalid.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var selectionCardOptionSelectedInvalidBgHover: Color { Color("selection-card-option.selected-invalid.bg.hover") }
    /// Borde al pulsar.
    public static var selectionCardOptionSelectedInvalidBorderActive: Color { Color("selection-card-option.selected-invalid.border.active") }
    /// Borde.
    public static var selectionCardOptionSelectedInvalidBorderDefault: Color { Color("selection-card-option.selected-invalid.border.default") }
    /// Borde de una tarjeta deshabilitada.
    public static var selectionCardOptionSelectedInvalidBorderDisabled: Color { Color("selection-card-option.selected-invalid.border.disabled") }
    /// Borde con el cursor encima.
    public static var selectionCardOptionSelectedInvalidBorderHover: Color { Color("selection-card-option.selected-invalid.border.hover") }
    /// Punto del indicador al pulsar.
    public static var selectionCardOptionSelectedInvalidDotActive: Color { Color("selection-card-option.selected-invalid.dot.active") }
    /// Punto del indicador.
    public static var selectionCardOptionSelectedInvalidDotDefault: Color { Color("selection-card-option.selected-invalid.dot.default") }
    /// Punto del indicador de una tarjeta deshabilitada.
    public static var selectionCardOptionSelectedInvalidDotDisabled: Color { Color("selection-card-option.selected-invalid.dot.disabled") }
    /// Punto del indicador con el cursor encima.
    public static var selectionCardOptionSelectedInvalidDotHover: Color { Color("selection-card-option.selected-invalid.dot.hover") }
    /// Anillo de foco de teclado, por fuera de la tarjeta.
    public static var selectionCardOptionSelectedInvalidFocusRing: Color { Color("selection-card-option.selected-invalid.focus-ring") }
    /// Contorno del indicador al pulsar.
    public static var selectionCardOptionSelectedInvalidIndicatorActive: Color { Color("selection-card-option.selected-invalid.indicator.active") }
    /// Contorno del indicador.
    public static var selectionCardOptionSelectedInvalidIndicatorDefault: Color { Color("selection-card-option.selected-invalid.indicator.default") }
    /// Contorno del indicador de una tarjeta deshabilitada.
    public static var selectionCardOptionSelectedInvalidIndicatorDisabled: Color { Color("selection-card-option.selected-invalid.indicator.disabled") }
    /// Contorno del indicador con el cursor encima.
    public static var selectionCardOptionSelectedInvalidIndicatorHover: Color { Color("selection-card-option.selected-invalid.indicator.hover") }
    /// Título e icono al pulsar.
    public static var selectionCardOptionSelectedInvalidTextActive: Color { Color("selection-card-option.selected-invalid.text.active") }
    /// Título e icono.
    public static var selectionCardOptionSelectedInvalidTextDefault: Color { Color("selection-card-option.selected-invalid.text.default") }
    /// Título e icono de una tarjeta deshabilitada.
    public static var selectionCardOptionSelectedInvalidTextDisabled: Color { Color("selection-card-option.selected-invalid.text.disabled") }
    /// Título e icono con el cursor encima.
    public static var selectionCardOptionSelectedInvalidTextHover: Color { Color("selection-card-option.selected-invalid.text.hover") }
    /// Fondo al pulsar.
    public static var selectionCardOptionSelectedBgActive: Color { Color("selection-card-option.selected.bg.active") }
    /// Fondo.
    public static var selectionCardOptionSelectedBgDefault: Color { Color("selection-card-option.selected.bg.default") }
    /// Fondo de una tarjeta deshabilitada.
    public static var selectionCardOptionSelectedBgDisabled: Color { Color("selection-card-option.selected.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var selectionCardOptionSelectedBgHover: Color { Color("selection-card-option.selected.bg.hover") }
    /// Borde al pulsar.
    public static var selectionCardOptionSelectedBorderActive: Color { Color("selection-card-option.selected.border.active") }
    /// Borde.
    public static var selectionCardOptionSelectedBorderDefault: Color { Color("selection-card-option.selected.border.default") }
    /// Borde de una tarjeta deshabilitada.
    public static var selectionCardOptionSelectedBorderDisabled: Color { Color("selection-card-option.selected.border.disabled") }
    /// Borde con el cursor encima.
    public static var selectionCardOptionSelectedBorderHover: Color { Color("selection-card-option.selected.border.hover") }
    /// Punto del indicador al pulsar.
    public static var selectionCardOptionSelectedDotActive: Color { Color("selection-card-option.selected.dot.active") }
    /// Punto del indicador.
    public static var selectionCardOptionSelectedDotDefault: Color { Color("selection-card-option.selected.dot.default") }
    /// Punto del indicador de una tarjeta deshabilitada.
    public static var selectionCardOptionSelectedDotDisabled: Color { Color("selection-card-option.selected.dot.disabled") }
    /// Punto del indicador con el cursor encima.
    public static var selectionCardOptionSelectedDotHover: Color { Color("selection-card-option.selected.dot.hover") }
    /// Anillo de foco de teclado, por fuera de la tarjeta.
    public static var selectionCardOptionSelectedFocusRing: Color { Color("selection-card-option.selected.focus-ring") }
    /// Contorno del indicador al pulsar.
    public static var selectionCardOptionSelectedIndicatorActive: Color { Color("selection-card-option.selected.indicator.active") }
    /// Contorno del indicador.
    public static var selectionCardOptionSelectedIndicatorDefault: Color { Color("selection-card-option.selected.indicator.default") }
    /// Contorno del indicador de una tarjeta deshabilitada.
    public static var selectionCardOptionSelectedIndicatorDisabled: Color { Color("selection-card-option.selected.indicator.disabled") }
    /// Contorno del indicador con el cursor encima.
    public static var selectionCardOptionSelectedIndicatorHover: Color { Color("selection-card-option.selected.indicator.hover") }
    /// Título e icono al pulsar.
    public static var selectionCardOptionSelectedTextActive: Color { Color("selection-card-option.selected.text.active") }
    /// Título e icono.
    public static var selectionCardOptionSelectedTextDefault: Color { Color("selection-card-option.selected.text.default") }
    /// Título e icono de una tarjeta deshabilitada.
    public static var selectionCardOptionSelectedTextDisabled: Color { Color("selection-card-option.selected.text.disabled") }
    /// Título e icono con el cursor encima.
    public static var selectionCardOptionSelectedTextHover: Color { Color("selection-card-option.selected.text.hover") }
    public static let selectionCardOptionSizeMdDescriptionFontSize: CGFloat = 14
    public static let selectionCardOptionSizeMdDot: CGFloat = 10
    public static let selectionCardOptionSizeMdFontSize: CGFloat = 16
    public static let selectionCardOptionSizeMdGap: CGFloat = 12
    public static let selectionCardOptionSizeMdIconSize: CGFloat = 24
    public static let selectionCardOptionSizeMdIndicator: CGFloat = 20
    public static let selectionCardOptionSizeMdPaddingHorizontal: CGFloat = 16
    public static let selectionCardOptionSizeMdPaddingVertical: CGFloat = 16
    /// Descripción.
    public static let selectionCardOptionSizeSmDescriptionFontSize: CGFloat = 12
    /// Diámetro del punto: la mitad del indicador.
    public static let selectionCardOptionSizeSmDot: CGFloat = 8
    /// Título.
    public static let selectionCardOptionSizeSmFontSize: CGFloat = 14
    /// Separación entre el icono, los textos y el indicador.
    public static let selectionCardOptionSizeSmGap: CGFloat = 8
    /// Lado del icono.
    public static let selectionCardOptionSizeSmIconSize: CGFloat = 20
    /// Diámetro del indicador.
    public static let selectionCardOptionSizeSmIndicator: CGFloat = 16
    /// Relleno de los lados.
    public static let selectionCardOptionSizeSmPaddingHorizontal: CGFloat = 12
    /// Relleno de arriba y de abajo.
    public static let selectionCardOptionSizeSmPaddingVertical: CGFloat = 12
    /// Separación entre el título y la descripción.
    public static let selectionCardOptionTextGap: CGFloat = 2
    /// Lo que tardan el borde, el fondo y el punto en cambiar.
    public static let selectionCardOptionTransitionDuration: TimeInterval = 0.1
    /// Curva de ese cambio.
    public static let selectionCardOptionTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Fondo al pulsar.
    public static var selectionCardOptionUnselectedInvalidBgActive: Color { Color("selection-card-option.unselected-invalid.bg.active") }
    /// Fondo.
    public static var selectionCardOptionUnselectedInvalidBgDefault: Color { Color("selection-card-option.unselected-invalid.bg.default") }
    /// Fondo de una tarjeta deshabilitada.
    public static var selectionCardOptionUnselectedInvalidBgDisabled: Color { Color("selection-card-option.unselected-invalid.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var selectionCardOptionUnselectedInvalidBgHover: Color { Color("selection-card-option.unselected-invalid.bg.hover") }
    /// Borde al pulsar.
    public static var selectionCardOptionUnselectedInvalidBorderActive: Color { Color("selection-card-option.unselected-invalid.border.active") }
    /// Borde.
    public static var selectionCardOptionUnselectedInvalidBorderDefault: Color { Color("selection-card-option.unselected-invalid.border.default") }
    /// Borde de una tarjeta deshabilitada.
    public static var selectionCardOptionUnselectedInvalidBorderDisabled: Color { Color("selection-card-option.unselected-invalid.border.disabled") }
    /// Borde con el cursor encima.
    public static var selectionCardOptionUnselectedInvalidBorderHover: Color { Color("selection-card-option.unselected-invalid.border.hover") }
    /// Anillo de foco de teclado, por fuera de la tarjeta.
    public static var selectionCardOptionUnselectedInvalidFocusRing: Color { Color("selection-card-option.unselected-invalid.focus-ring") }
    /// Contorno del indicador al pulsar.
    public static var selectionCardOptionUnselectedInvalidIndicatorActive: Color { Color("selection-card-option.unselected-invalid.indicator.active") }
    /// Contorno del indicador.
    public static var selectionCardOptionUnselectedInvalidIndicatorDefault: Color { Color("selection-card-option.unselected-invalid.indicator.default") }
    /// Contorno del indicador de una tarjeta deshabilitada.
    public static var selectionCardOptionUnselectedInvalidIndicatorDisabled: Color { Color("selection-card-option.unselected-invalid.indicator.disabled") }
    /// Contorno del indicador con el cursor encima.
    public static var selectionCardOptionUnselectedInvalidIndicatorHover: Color { Color("selection-card-option.unselected-invalid.indicator.hover") }
    /// Título e icono al pulsar.
    public static var selectionCardOptionUnselectedInvalidTextActive: Color { Color("selection-card-option.unselected-invalid.text.active") }
    /// Título e icono.
    public static var selectionCardOptionUnselectedInvalidTextDefault: Color { Color("selection-card-option.unselected-invalid.text.default") }
    /// Título e icono de una tarjeta deshabilitada.
    public static var selectionCardOptionUnselectedInvalidTextDisabled: Color { Color("selection-card-option.unselected-invalid.text.disabled") }
    /// Título e icono con el cursor encima.
    public static var selectionCardOptionUnselectedInvalidTextHover: Color { Color("selection-card-option.unselected-invalid.text.hover") }
    /// Fondo al pulsar.
    public static var selectionCardOptionUnselectedBgActive: Color { Color("selection-card-option.unselected.bg.active") }
    /// Fondo.
    public static var selectionCardOptionUnselectedBgDefault: Color { Color("selection-card-option.unselected.bg.default") }
    /// Fondo de una tarjeta deshabilitada.
    public static var selectionCardOptionUnselectedBgDisabled: Color { Color("selection-card-option.unselected.bg.disabled") }
    /// Fondo con el cursor encima.
    public static var selectionCardOptionUnselectedBgHover: Color { Color("selection-card-option.unselected.bg.hover") }
    /// Borde al pulsar.
    public static var selectionCardOptionUnselectedBorderActive: Color { Color("selection-card-option.unselected.border.active") }
    /// Borde.
    public static var selectionCardOptionUnselectedBorderDefault: Color { Color("selection-card-option.unselected.border.default") }
    /// Borde de una tarjeta deshabilitada.
    public static var selectionCardOptionUnselectedBorderDisabled: Color { Color("selection-card-option.unselected.border.disabled") }
    /// Borde con el cursor encima.
    public static var selectionCardOptionUnselectedBorderHover: Color { Color("selection-card-option.unselected.border.hover") }
    /// Anillo de foco de teclado, por fuera de la tarjeta.
    public static var selectionCardOptionUnselectedFocusRing: Color { Color("selection-card-option.unselected.focus-ring") }
    /// Contorno del indicador al pulsar.
    public static var selectionCardOptionUnselectedIndicatorActive: Color { Color("selection-card-option.unselected.indicator.active") }
    /// Contorno del indicador.
    public static var selectionCardOptionUnselectedIndicatorDefault: Color { Color("selection-card-option.unselected.indicator.default") }
    /// Contorno del indicador de una tarjeta deshabilitada.
    public static var selectionCardOptionUnselectedIndicatorDisabled: Color { Color("selection-card-option.unselected.indicator.disabled") }
    /// Contorno del indicador con el cursor encima.
    public static var selectionCardOptionUnselectedIndicatorHover: Color { Color("selection-card-option.unselected.indicator.hover") }
    /// Título e icono al pulsar.
    public static var selectionCardOptionUnselectedTextActive: Color { Color("selection-card-option.unselected.text.active") }
    /// Título e icono.
    public static var selectionCardOptionUnselectedTextDefault: Color { Color("selection-card-option.unselected.text.default") }
    /// Título e icono de una tarjeta deshabilitada.
    public static var selectionCardOptionUnselectedTextDisabled: Color { Color("selection-card-option.unselected.text.disabled") }
    /// Título e icono con el cursor encima.
    public static var selectionCardOptionUnselectedTextHover: Color { Color("selection-card-option.unselected.text.hover") }
    /// El tono deep, como el del RadioGroup.
    public static var selectionCardErrorTextDefault: Color { Color("selection-card.error.text.default") }
    public static let selectionCardFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Entre tarjetas en fila, y entre filas cuando pasan a la siguiente.
    public static let selectionCardGapHorizontal: CGFloat = 12
    /// Entre tarjetas en columna.
    public static let selectionCardGapVertical: CGFloat = 12
    public static let selectionCardHelperFontSize: CGFloat = 12
    public static let selectionCardHelperFontWeight: Font.Weight = .regular
    public static var selectionCardHelperTextDefault: Color { Color("selection-card.helper.text.default") }
    public static var selectionCardHelperTextDisabled: Color { Color("selection-card.helper.text.disabled") }
    public static let selectionCardLegendFontSize: CGFloat = 16
    public static let selectionCardLegendFontWeight: Font.Weight = .semibold
    /// De la leyenda a las tarjetas.
    public static let selectionCardLegendGap: CGFloat = 8
    public static var selectionCardLegendTextDefault: Color { Color("selection-card.legend.text.default") }
    public static var selectionCardLegendTextDisabled: Color { Color("selection-card.legend.text.disabled") }
    public static let selectionCardLineHeight: Double = 1.5
    /// De las tarjetas al texto de ayuda o de error.
    public static let selectionCardTextGap: CGFloat = 4
    public static var shadowLg: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 8, blur: 16, spread: 0, inset: false)] }
    public static var shadowMd: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 4, blur: 8, spread: 0, inset: false)] }
    public static var shadowSm: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 2, blur: 4, spread: 0, inset: false)] }
    public static var shadowXl: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 16, blur: 32, spread: 0, inset: false)] }
    public static var shadowXs: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 1, blur: 2, spread: 0, inset: false)] }
    /// Control grande.
    public static let sizeControlLg: CGFloat = 48
    /// Control por defecto.
    public static let sizeControlMd: CGFloat = 40
    /// Control pequeño.
    public static let sizeControlSm: CGFloat = 32
    /// Ancho máximo grande: el del contenedor sm.
    public static let sizeDialogLg: CGFloat = 640
    /// Ancho máximo mediano.
    public static let sizeDialogMd: CGFloat = 560
    /// Ancho máximo pequeño.
    public static let sizeDialogSm: CGFloat = 400
    /// Indicadores que ocupan una sección o una pantalla entera, como el Spinner grande.
    public static let sizeIcon2xl: CGFloat = 48
    /// Por defecto: botones y navegación.
    public static let sizeIconLg: CGFloat = 24
    /// Botones pequeños, campos de formulario.
    public static let sizeIconMd: CGFloat = 20
    /// En línea con texto, badges, indicadores.
    public static let sizeIconSm: CGFloat = 16
    /// Cabeceras, estados vacíos, destacados.
    public static let sizeIconXl: CGFloat = 32
    /// Icono de un control pequeño.
    public static let sizeIconXs: CGFloat = 14
    /// Ancho máximo: el del contenedor sm.
    public static let sizeMessageMaxWidth: CGFloat = 640
    /// Ancho mínimo.
    public static let sizeMessageMinWidth: CGFloat = 288
    /// Color del círculo.
    public static var skeletonCircleBgDefault: Color { Color("skeleton.circle.bg.default") }
    /// Esquinas: redondo del todo.
    public static let skeletonCircleRadius: CGFloat = 999
    /// Cada ida o vuelta del pulso: de opacidad completa a pulse-opacity, o de vuelta. El ciclo entero dura el doble.
    public static let skeletonPulseDuration: TimeInterval = 1
    /// Curva del pulso: arranca y frena en cada ida o vuelta. La lineal, motion.easing.loop, es la de un giro continuo.
    public static let skeletonPulseEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// El punto más tenue del pulso. Con «reducir movimiento» no hay pulso: la forma se queda con opacidad completa.
    public static let skeletonPulseOpacity: Double = 0.5
    /// Color del rectángulo.
    public static var skeletonRectangleBgDefault: Color { Color("skeleton.rectangle.bg.default") }
    /// Esquinas del rectángulo.
    public static let skeletonRectangleRadius: CGFloat = 8
    /// Color de cada línea.
    public static var skeletonTextBgDefault: Color { Color("skeleton.text.bg.default") }
    /// Alto de cada línea: el de un texto de cuerpo md.
    public static let skeletonTextHeight: CGFloat = 14
    /// Separación entre líneas: con el alto, una línea de texto de cuerpo.
    public static let skeletonTextLineGap: CGFloat = 8
    /// Esquinas de cada línea.
    public static let skeletonTextRadius: CGFloat = 4
    /// Color del relleno.
    public static var sliderFillBgDefault: Color { Color("slider.fill.bg.default") }
    /// Color del relleno con state.disabled.
    public static var sliderFillBgDisabled: Color { Color("slider.fill.bg.disabled") }
    /// Separación entre el pulgar y su anillo de foco.
    public static let sliderFocusRingOffset: CGFloat = 2
    /// Grosor del anillo de foco.
    public static let sliderFocusRingWidth: CGFloat = 2
    /// Familia de la etiqueta, el valor y los límites.
    public static let sliderFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Peso de la etiqueta y del valor. En Sharp Sans, el 400 pinta muy poca tinta para un texto de 14 a 16 px.
    public static let sliderFontWeight: Font.Weight = .semibold
    /// Separación entre la línea de la etiqueta y el valor, y la pista.
    public static let sliderLabelGap: CGFloat = 8
    /// Color de la etiqueta.
    public static var sliderLabelTextDefault: Color { Color("slider.label.text.default") }
    /// Color de la etiqueta con state.disabled.
    public static var sliderLabelTextDisabled: Color { Color("slider.label.text.disabled") }
    /// Tamaño de los límites.
    public static let sliderLimitFontSize: CGFloat = 12
    /// Peso de los límites: secundarios a la etiqueta y al valor.
    public static let sliderLimitFontWeight: Font.Weight = .regular
    /// Separación entre la pista y los límites.
    public static let sliderLimitGap: CGFloat = 4
    /// Color de los límites.
    public static var sliderLimitTextDefault: Color { Color("slider.limit.text.default") }
    /// Color de los límites con state.disabled.
    public static var sliderLimitTextDisabled: Color { Color("slider.limit.text.disabled") }
    /// Interlineado de la etiqueta, el valor y los límites.
    public static let sliderLineHeight: Double = 1.3
    /// Diámetro de una marca de paso.
    public static let sliderMarkSize: CGFloat = 2
    /// Color de una marca sobre el relleno.
    public static var sliderMarkFillDefault: Color { Color("slider.mark.fill.default") }
    /// Color de una marca sobre el relleno con state.disabled.
    public static var sliderMarkFillDisabled: Color { Color("slider.mark.fill.disabled") }
    /// Color de una marca sobre la pista.
    public static var sliderMarkTrackDefault: Color { Color("slider.mark.track.default") }
    /// Color de una marca sobre la pista con state.disabled.
    public static var sliderMarkTrackDisabled: Color { Color("slider.mark.track.disabled") }
    /// Esquinas de la pista, del relleno, de las marcas, de los puntos de fin y del pulgar: redondas.
    public static let sliderRadius: CGFloat = 999
    /// Tamaño de la etiqueta y del valor.
    public static let sliderSizeLgFontSize: CGFloat = 16
    /// Grosor de la pista y del relleno, y diámetro de los puntos de fin.
    public static let sliderSizeLgHeight: CGFloat = 6
    /// Diámetro del pulgar.
    public static let sliderSizeLgThumb: CGFloat = 24
    /// Tamaño de la etiqueta y del valor.
    public static let sliderSizeMdFontSize: CGFloat = 14
    /// Grosor de la pista y del relleno, y diámetro de los puntos de fin.
    public static let sliderSizeMdHeight: CGFloat = 4
    /// Diámetro del pulgar.
    public static let sliderSizeMdThumb: CGFloat = 20
    /// Color de los puntos de fin: el del relleno, para que el final de la escala se vea con 3:1.
    public static var sliderStopBgDefault: Color { Color("slider.stop.bg.default") }
    /// Color de los puntos de fin con state.disabled.
    public static var sliderStopBgDisabled: Color { Color("slider.stop.bg.disabled") }
    /// Color del pulgar mientras se pulsa o se arrastra.
    public static var sliderThumbBgActive: Color { Color("slider.thumb.bg.active") }
    /// Color del pulgar en reposo: el del relleno.
    public static var sliderThumbBgDefault: Color { Color("slider.thumb.bg.default") }
    /// Color del pulgar con state.disabled.
    public static var sliderThumbBgDisabled: Color { Color("slider.thumb.bg.disabled") }
    /// Color del pulgar con el cursor encima.
    public static var sliderThumbBgHover: Color { Color("slider.thumb.bg.hover") }
    /// Anillo de foco de teclado alrededor del pulgar enfocado.
    public static var sliderThumbFocusRing: Color { Color("slider.thumb.focus-ring") }
    /// Hueco entre cada pulgar y la pista: el pulgar y el relleno solo tocan la superficie.
    public static let sliderTrackGap: CGFloat = 4
    /// Color de la pista. Es decorativa: el final lo marcan los puntos de fin y el valor lo dice el texto.
    public static var sliderTrackBgDefault: Color { Color("slider.track.bg.default") }
    /// Color de la pista con state.disabled: no cambia.
    public static var sliderTrackBgDisabled: Color { Color("slider.track.bg.disabled") }
    /// Lo que tarda el pulgar en cambiar de color, y en llegar a su sitio al tocar en la pista o con las teclas. Con «reducir movimiento», sin transición.
    public static let sliderTransitionDuration: TimeInterval = 0.1
    /// Curva de esa transición.
    public static let sliderTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Separación entre la etiqueta y el valor, en la misma línea.
    public static let sliderValueGap: CGFloat = 8
    /// Color del valor.
    public static var sliderValueTextDefault: Color { Color("slider.value.text.default") }
    /// Color del valor con state.disabled.
    public static var sliderValueTextDisabled: Color { Color("slider.value.text.disabled") }
    public static let space0: CGFloat = 0
    public static let space1: CGFloat = 1
    public static let space2: CGFloat = 2
    public static let space3: CGFloat = 3
    public static let space4: CGFloat = 4
    public static let space6: CGFloat = 6
    public static let space8: CGFloat = 8
    public static let space10: CGFloat = 10
    public static let space11: CGFloat = 11
    public static let space12: CGFloat = 12
    public static let space14: CGFloat = 14
    public static let space16: CGFloat = 16
    public static let space18: CGFloat = 18
    public static let space20: CGFloat = 20
    public static let space24: CGFloat = 24
    public static let space28: CGFloat = 28
    public static let space32: CGFloat = 32
    public static let space36: CGFloat = 36
    public static let space40: CGFloat = 40
    public static let space48: CGFloat = 48
    public static let space52: CGFloat = 52
    public static let space56: CGFloat = 56
    public static let space64: CGFloat = 64
    public static let space76: CGFloat = 76
    public static let space90: CGFloat = 90
    public static let space114: CGFloat = 114
    public static let space140: CGFloat = 140
    public static let space288: CGFloat = 288
    public static let space400: CGFloat = 400
    public static let space560: CGFloat = 560
    /// Ajuste óptico de 2 px, para alinear texto con un icono.
    public static let spacing2: CGFloat = 2
    /// Espaciado de 4 px
    public static let spacing4: CGFloat = 4
    /// Separación entre icono y texto en un control pequeño.
    public static let spacing6: CGFloat = 6
    /// Espaciado de 8 px
    public static let spacing8: CGFloat = 8
    /// Espaciado de 10 px. Nace para el punto del Radio de tamaño lg, la mitad de su control.
    public static let spacing10: CGFloat = 10
    /// Espaciado de 12 px
    public static let spacing12: CGFloat = 12
    /// Espaciado de 16 px
    public static let spacing16: CGFloat = 16
    /// Espaciado de 20 px
    public static let spacing20: CGFloat = 20
    /// Espaciado de 24 px
    public static let spacing24: CGFloat = 24
    /// Espaciado de 32 px
    public static let spacing32: CGFloat = 32
    /// Espaciado de 40 px
    public static let spacing40: CGFloat = 40
    /// Espaciado de 48 px
    public static let spacing48: CGFloat = 48
    /// Espaciado de 56 px
    public static let spacing56: CGFloat = 56
    /// Espaciado de 0 px
    public static let spacingNone: CGFloat = 0
    /// El azul marino de Coppel (color.navy.600) en Coppel Light; en Coppel Dark, el claro de los iconos, para que se siga viendo.
    public static var spinnerBrandNavyDot: Color { Color("spinner.brand-navy.dot") }
    /// El amarillo del símbolo de Coppel, igual en los dos temas. Da 1,51:1 sobre una superficie clara: con brand, la etiqueta se ve siempre.
    public static var spinnerBrandDot: Color { Color("spinner.brand.dot") }
    /// Familia de la etiqueta.
    public static let spinnerFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Peso de la etiqueta: 600, como el mensaje del Alert.
    public static let spinnerFontWeight: Font.Weight = .semibold
    /// Color del icono loader: 3:1 sobre las tres superficies en los dos temas.
    public static var spinnerIconDefault: Color { Color("spinner.icon.default") }
    /// Interlineado de la etiqueta.
    public static let spinnerLineHeight: Double = 1.5
    /// Lo que tarda una vuelta del indicador. Con «reducir movimiento», no gira.
    public static let spinnerRotationDuration: TimeInterval = 1
    /// Curva del giro: constante, para que no parezca que se atasca.
    public static let spinnerRotationEasing: DsEasing = DsEasing(0, 0, 1, 1)
    /// Lado del indicador, para una sección o una pantalla entera: el mayor de la escala de iconos.
    public static let spinnerSizeLgBox: CGFloat = 48
    /// Tamaño de la etiqueta.
    public static let spinnerSizeLgFontSize: CGFloat = 16
    /// Separación entre el indicador y la etiqueta.
    public static let spinnerSizeLgGap: CGFloat = 12
    /// Lado del indicador, para un bloque de la pantalla.
    public static let spinnerSizeMdBox: CGFloat = 32
    /// Tamaño de la etiqueta.
    public static let spinnerSizeMdFontSize: CGFloat = 14
    /// Separación entre el indicador y la etiqueta.
    public static let spinnerSizeMdGap: CGFloat = 8
    /// Lado del indicador, junto a un texto o dentro de una fila.
    public static let spinnerSizeSmBox: CGFloat = 16
    /// Tamaño de la etiqueta.
    public static let spinnerSizeSmFontSize: CGFloat = 12
    /// Separación entre el indicador y la etiqueta.
    public static let spinnerSizeSmGap: CGFloat = 4
    /// Color de la etiqueta.
    public static var spinnerTextDefault: Color { Color("spinner.text.default") }
    /// Color principal de un spot de BanCoppel y Afore.
    public static var spotAccentBancoppel: Color { Color("spot.accent.bancoppel") }
    /// Color principal de un spot de Coppel.
    public static var spotAccentCoppel: Color { Color("spot.accent.coppel") }
    /// Color principal de un spot de Coppel Max.
    public static var spotAccentMax: Color { Color("spot.accent.max") }
    /// Contorno del indicador.
    public static let stepperStepBorderWidth: CGFloat = 2
    /// Relleno del indicador: lo que ya se completó.
    public static var stepperStepCompleteBgDefault: Color { Color("stepper-step.complete.bg.default") }
    public static var stepperStepCompleteBorderDefault: Color { Color("stepper-step.complete.border.default") }
    /// Del indicador al del paso siguiente: tramo ya recorrido.
    public static var stepperStepCompleteConnector: Color { Color("stepper-step.complete.connector") }
    /// La marca check sobre el relleno.
    public static var stepperStepCompleteIconDefault: Color { Color("stepper-step.complete.icon.default") }
    public static var stepperStepCompleteLabelTextDefault: Color { Color("stepper-step.complete.label.text.default") }
    /// En columna: hueco entre el conector y cada indicador. En fila es stepper.gap.horizontal.
    public static let stepperStepConnectorGap: CGFloat = 4
    /// Grosor del conector.
    public static let stepperStepConnectorWidth: CGFloat = 2
    /// Etiqueta del paso actual, con el mismo peso que las demás: lo distinguen su relleno y su número.
    public static let stepperStepCurrentFontWeight: Font.Weight = .semibold
    public static var stepperStepCurrentBgDefault: Color { Color("stepper-step.current.bg.default") }
    public static var stepperStepCurrentBorderDefault: Color { Color("stepper-step.current.border.default") }
    /// Tramo que queda por recorrer.
    public static var stepperStepCurrentConnector: Color { Color("stepper-step.current.connector") }
    /// El icono de data.icon sobre el relleno.
    public static var stepperStepCurrentIconDefault: Color { Color("stepper-step.current.icon.default") }
    public static var stepperStepCurrentLabelTextDefault: Color { Color("stepper-step.current.label.text.default") }
    /// Tramo del conector ya recorrido dentro del paso actual (state.progress): lo que ya se completó, como el relleno del ProgressBar.
    public static var stepperStepCurrentProgress: Color { Color("stepper-step.current.progress") }
    /// Punto al final del avance: dónde va la tarea del paso. Del color del relleno, que llega a 3:1 sobre las tres superficies.
    public static var stepperStepCurrentProgressDot: Color { Color("stepper-step.current.progress-dot") }
    /// El número sobre el relleno.
    public static var stepperStepCurrentTextDefault: Color { Color("stepper-step.current.text.default") }
    /// La descripción.
    public static let stepperStepDescriptionFontWeight: Font.Weight = .regular
    /// La descripción del paso, en cualquier estado.
    public static var stepperStepDescriptionTextDefault: Color { Color("stepper-step.description.text.default") }
    public static let stepperStepFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Etiqueta de los pasos completados y pendientes: el nombre del paso pesa más que su descripción.
    public static let stepperStepFontWeight: Font.Weight = .semibold
    public static let stepperStepLineHeight: Double = 1.5
    /// El número dentro del indicador.
    public static let stepperStepNumberFontWeight: Font.Weight = .semibold
    public static var stepperStepPendingBgDefault: Color { Color("stepper-step.pending.bg.default") }
    /// El mismo contorno que el Radio sin marcar: llega a 3:1 sobre las tres superficies en los dos temas.
    public static var stepperStepPendingBorderDefault: Color { Color("stepper-step.pending.border.default") }
    public static var stepperStepPendingConnector: Color { Color("stepper-step.pending.connector") }
    /// El icono de data.icon, del color del número.
    public static var stepperStepPendingIconDefault: Color { Color("stepper-step.pending.icon.default") }
    public static var stepperStepPendingLabelTextDefault: Color { Color("stepper-step.pending.label.text.default") }
    /// El número.
    public static var stepperStepPendingTextDefault: Color { Color("stepper-step.pending.text.default") }
    /// El indicador es un círculo.
    public static let stepperStepRadius: CGFloat = 999
    public static let stepperStepSizeMdBox: CGFloat = 32
    public static let stepperStepSizeMdContentOffset: CGFloat = 4
    public static let stepperStepSizeMdDescriptionFontSize: CGFloat = 14
    public static let stepperStepSizeMdFontSize: CGFloat = 16
    public static let stepperStepSizeMdGap: CGFloat = 8
    public static let stepperStepSizeMdIcon: CGFloat = 20
    public static let stepperStepSizeMdNumberFontSize: CGFloat = 14
    public static let stepperStepSizeMdProgressDot: CGFloat = 8
    /// Diámetro del indicador.
    public static let stepperStepSizeSmBox: CGFloat = 24
    /// En columna: lo que baja el texto para alinear su primera línea con el indicador.
    public static let stepperStepSizeSmContentOffset: CGFloat = 2
    public static let stepperStepSizeSmDescriptionFontSize: CGFloat = 12
    /// La etiqueta.
    public static let stepperStepSizeSmFontSize: CGFloat = 14
    /// Entre el indicador y la etiqueta.
    public static let stepperStepSizeSmGap: CGFloat = 8
    /// La marca y el icono dentro del indicador.
    public static let stepperStepSizeSmIcon: CGFloat = 16
    /// El número dentro del indicador.
    public static let stepperStepSizeSmNumberFontSize: CGFloat = 12
    /// Diámetro del punto del avance: mayor que el grosor del conector, para que se vea.
    public static let stepperStepSizeSmProgressDot: CGFloat = 6
    /// En fila: entre la etiqueta de un paso y la del siguiente, y a cada lado de la línea, entre ella y los dos círculos.
    public static let stepperGapHorizontal: CGFloat = 12
    /// En columna: entre el final de un paso (su etiqueta o su descripción) y el siguiente. El conector lo cruza.
    public static let stepperGapVertical: CGFloat = 24
    public static let stroke0: CGFloat = 0
    public static let stroke1: CGFloat = 1
    public static let stroke2: CGFloat = 2
    public static let stroke3: CGFloat = 3
    /// Fondo general de la página, en la web y en la app: blanco en Coppel Light. Para un relleno gris sutil, surface.background.subtle.
    public static var surfaceBackgroundDefault: Color { Color("surface.background.default") }
    /// Fondo primario elevado
    public static var surfaceBackgroundPrimary: Color { Color("surface.background.primary") }
    /// Relleno gris sutil sobre la página: un campo de solo lectura, la banda de una tabla, la caja del badge neutral.
    public static var surfaceBackgroundSubtle: Color { Color("surface.background.subtle") }
    /// Fondo de un campo o control deshabilitado.
    public static var surfaceDisabled: Color { Color("surface.disabled") }
    /// Superficie invertida, azul marino de la marca.
    public static var surfaceInverseDefault: Color { Color("surface.inverse.default") }
    /// Fondo del aviso de cantidad: 3:1 sobre surface.raised, surface.background.subtle y surface.background.primary.
    public static var surfaceNotificationDefault: Color { Color("surface.notification.default") }
    /// Velo detrás de un modal o un drawer.
    public static var surfaceOverlay: Color { Color("surface.overlay") }
    /// Fondo de una promoción que se pulsa, al pulsarla. Texto blanco: 11,65:1.
    public static var surfacePromotionActive: Color { Color("surface.promotion.active") }
    /// Fondo de una promoción.
    public static var surfacePromotionDefault: Color { Color("surface.promotion.default") }
    /// Fondo de una promoción que se pulsa, con el cursor encima. Texto blanco: 7,61:1.
    public static var surfacePromotionHover: Color { Color("surface.promotion.hover") }
    /// Tarjetas, menús, popovers y modales sobre el fondo.
    public static var surfaceRaised: Color { Color("surface.raised") }
    /// Fila, opción o pestaña seleccionada. En Coppel Light vale lo mismo que surface.states.hover-subtle; en Coppel Dark es un azul más oscuro (blue.900), para que la fila seleccionada se separe de la banda y del cursor.
    public static var surfaceSelected: Color { Color("surface.selected") }
    /// Fondo suave en active (sobre transparente)
    public static var surfaceStatesActiveSubtle: Color { Color("surface.states.active-subtle") }
    /// Error: fondo intenso (badge o barra). Mismo valor que text.states.error.default.
    public static var surfaceStatesErrorStrong: Color { Color("surface.states.error.strong") }
    /// Error: fondo suave de alertas, toasts y badges.
    public static var surfaceStatesErrorSubtle: Color { Color("surface.states.error.subtle") }
    /// Fondo suave en hover (sobre transparente)
    public static var surfaceStatesHoverSubtle: Color { Color("surface.states.hover-subtle") }
    /// Información: fondo intenso (badge o barra). Mismo valor que text.states.information.default.
    public static var surfaceStatesInformationStrong: Color { Color("surface.states.information.strong") }
    /// Información: fondo suave de alertas, toasts y badges.
    public static var surfaceStatesInformationSubtle: Color { Color("surface.states.information.subtle") }
    /// Éxito: fondo intenso (badge o barra). Mismo valor que text.states.success.default.
    public static var surfaceStatesSuccessStrong: Color { Color("surface.states.success.strong") }
    /// Éxito: fondo suave de alertas, toasts y badges.
    public static var surfaceStatesSuccessSubtle: Color { Color("surface.states.success.subtle") }
    /// Advertencia: fondo intenso (badge o barra). Mismo valor que text.states.warning.default.
    public static var surfaceStatesWarningStrong: Color { Color("surface.states.warning.strong") }
    /// Advertencia: fondo suave de alertas, toasts y badges.
    public static var surfaceStatesWarningSubtle: Color { Color("surface.states.warning.subtle") }
    /// Grosor del contorno del carril.
    public static let switchBorderWidth: CGFloat = 2
    public static var switchCheckedBgActive: Color { Color("switch.checked.bg.active") }
    public static var switchCheckedBgDefault: Color { Color("switch.checked.bg.default") }
    public static var switchCheckedBgDisabled: Color { Color("switch.checked.bg.disabled") }
    public static var switchCheckedBgHover: Color { Color("switch.checked.bg.hover") }
    public static var switchCheckedBorderActive: Color { Color("switch.checked.border.active") }
    public static var switchCheckedBorderDefault: Color { Color("switch.checked.border.default") }
    public static var switchCheckedBorderDisabled: Color { Color("switch.checked.border.disabled") }
    public static var switchCheckedBorderHover: Color { Color("switch.checked.border.hover") }
    /// Anillo de foco de teclado alrededor del carril.
    public static var switchCheckedFocusRing: Color { Color("switch.checked.focus-ring") }
    public static var switchCheckedThumbActive: Color { Color("switch.checked.thumb.active") }
    public static var switchCheckedThumbDefault: Color { Color("switch.checked.thumb.default") }
    public static var switchCheckedThumbDisabled: Color { Color("switch.checked.thumb.disabled") }
    public static var switchCheckedThumbHover: Color { Color("switch.checked.thumb.hover") }
    public static let switchFocusRingOffset: CGFloat = 2
    public static let switchFocusRingWidth: CGFloat = 2
    public static let switchFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Peso de la etiqueta, el mismo que en el Checkbox: en Book (font-weight.body), la familia del DSDD pinta el 65 % de la tinta del Poppins Regular de producción.
    public static let switchFontWeight: Font.Weight = .semibold
    /// Texto de ayuda.
    public static let switchHelperFontSize: CGFloat = 12
    /// Peso del texto de ayuda.
    public static let switchHelperFontWeight: Font.Weight = .regular
    public static var switchHelperTextDefault: Color { Color("switch.helper.text.default") }
    public static var switchHelperTextDisabled: Color { Color("switch.helper.text.disabled") }
    public static var switchLabelTextDefault: Color { Color("switch.label.text.default") }
    public static var switchLabelTextDisabled: Color { Color("switch.label.text.disabled") }
    public static let switchLineHeight: Double = 1.5
    /// Radio del carril y del pulgar: píldora y círculo.
    public static let switchRadius: CGFloat = 999
    public static let switchSizeLgContentOffset: CGFloat = 4
    public static let switchSizeLgFontSize: CGFloat = 16
    public static let switchSizeLgGap: CGFloat = 16
    public static let switchSizeLgHeight: CGFloat = 32
    public static let switchSizeLgThumb: CGFloat = 24
    public static let switchSizeLgWidth: CGFloat = 56
    public static let switchSizeMdContentOffset: CGFloat = 0
    public static let switchSizeMdFontSize: CGFloat = 16
    public static let switchSizeMdGap: CGFloat = 12
    public static let switchSizeMdHeight: CGFloat = 24
    public static let switchSizeMdThumb: CGFloat = 16
    public static let switchSizeMdWidth: CGFloat = 40
    /// Lo que baja el texto para alinear su primera línea con el carril.
    public static let switchSizeSmContentOffset: CGFloat = 2
    /// Etiqueta.
    public static let switchSizeSmFontSize: CGFloat = 14
    /// Separación entre la etiqueta y el carril.
    public static let switchSizeSmGap: CGFloat = 8
    /// Alto del carril.
    public static let switchSizeSmHeight: CGFloat = 20
    /// Diámetro del pulgar.
    public static let switchSizeSmThumb: CGFloat = 12
    /// Ancho del carril.
    public static let switchSizeSmWidth: CGFloat = 32
    /// Separación entre la etiqueta y el texto de ayuda.
    public static let switchTextGap: CGFloat = 2
    /// Separación entre el pulgar y el borde exterior del carril, en los dos extremos.
    public static let switchThumbInset: CGFloat = 4
    /// El pulgar se desliza y el carril cambia de color. Con «reducir movimiento», cambia sin desplazamiento.
    public static let switchTransitionDuration: TimeInterval = 0.1
    public static let switchTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    public static var switchUncheckedBgActive: Color { Color("switch.unchecked.bg.active") }
    public static var switchUncheckedBgDefault: Color { Color("switch.unchecked.bg.default") }
    public static var switchUncheckedBgDisabled: Color { Color("switch.unchecked.bg.disabled") }
    public static var switchUncheckedBgHover: Color { Color("switch.unchecked.bg.hover") }
    public static var switchUncheckedBorderActive: Color { Color("switch.unchecked.border.active") }
    public static var switchUncheckedBorderDefault: Color { Color("switch.unchecked.border.default") }
    public static var switchUncheckedBorderDisabled: Color { Color("switch.unchecked.border.disabled") }
    public static var switchUncheckedBorderHover: Color { Color("switch.unchecked.border.hover") }
    /// Anillo de foco de teclado alrededor del carril.
    public static var switchUncheckedFocusRing: Color { Color("switch.unchecked.focus-ring") }
    public static var switchUncheckedThumbActive: Color { Color("switch.unchecked.thumb.active") }
    public static var switchUncheckedThumbDefault: Color { Color("switch.unchecked.thumb.default") }
    public static var switchUncheckedThumbDisabled: Color { Color("switch.unchecked.thumb.disabled") }
    public static var switchUncheckedThumbHover: Color { Color("switch.unchecked.thumb.hover") }
    /// Separación del anillo de foco, por dentro de la pestaña para que no lo corte la fila al desplazarse.
    public static let tabFocusRingOffset: CGFloat = 2
    /// Grosor del anillo de foco.
    public static let tabFocusRingWidth: CGFloat = 2
    /// Familia de la etiqueta.
    public static let tabFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Tamaño de la etiqueta.
    public static let tabFontSize: CGFloat = 14
    /// Peso de la etiqueta, el mismo elegida o no: cambiar de peso al elegir movería las pestañas vecinas.
    public static let tabFontWeight: Font.Weight = .semibold
    /// Separación entre la etiqueta y el contador.
    public static let tabGap: CGFloat = 8
    /// Alto de la pestaña, que es también su área táctil en las apps.
    public static let tabHeight: CGFloat = 48
    /// Grosor de la línea del indicador de la pestaña elegida.
    public static let tabIndicatorHeight: CGFloat = 3
    /// Interlineado de la etiqueta: una sola línea.
    public static let tabLineHeight: Double = 1.3
    /// Relleno a izquierda y derecha de la etiqueta.
    public static let tabPaddingHorizontal: CGFloat = 16
    /// Fondo de la pestaña: transparente en reposo y sombreado al interactuar. Al pulsar.
    public static var tabSelectedBgActive: Color { Color("tab.selected.bg.active") }
    /// Fondo de la pestaña: transparente en reposo y sombreado al interactuar. En reposo.
    public static var tabSelectedBgDefault: Color { Color("tab.selected.bg.default") }
    /// Fondo de la pestaña: transparente en reposo y sombreado al interactuar. Con el cursor encima.
    public static var tabSelectedBgHover: Color { Color("tab.selected.bg.hover") }
    /// Anillo de foco de teclado.
    public static var tabSelectedFocusRing: Color { Color("tab.selected.focus-ring") }
    /// Línea del indicador. Del color de acción. Al pulsar.
    public static var tabSelectedIndicatorActive: Color { Color("tab.selected.indicator.active") }
    /// Línea del indicador. Del color de acción. En reposo.
    public static var tabSelectedIndicatorDefault: Color { Color("tab.selected.indicator.default") }
    /// Línea del indicador. Del color de acción. Con el cursor encima.
    public static var tabSelectedIndicatorHover: Color { Color("tab.selected.indicator.hover") }
    /// Etiqueta. Al pulsar.
    public static var tabSelectedTextActive: Color { Color("tab.selected.text.active") }
    /// Etiqueta. En reposo.
    public static var tabSelectedTextDefault: Color { Color("tab.selected.text.default") }
    /// Etiqueta. Con el cursor encima.
    public static var tabSelectedTextHover: Color { Color("tab.selected.text.hover") }
    /// Lo que tarda en cambiar el fondo, el color de la etiqueta y el indicador.
    public static let tabTransitionDuration: TimeInterval = 0.1
    /// Curva de esa transición.
    public static let tabTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Fondo de la pestaña: transparente en reposo y sombreado al interactuar. Al pulsar.
    public static var tabUnselectedBgActive: Color { Color("tab.unselected.bg.active") }
    /// Fondo de la pestaña: transparente en reposo y sombreado al interactuar. En reposo.
    public static var tabUnselectedBgDefault: Color { Color("tab.unselected.bg.default") }
    /// Fondo de la pestaña: transparente en reposo y sombreado al interactuar. Con el cursor encima.
    public static var tabUnselectedBgHover: Color { Color("tab.unselected.bg.hover") }
    /// Anillo de foco de teclado.
    public static var tabUnselectedFocusRing: Color { Color("tab.unselected.focus-ring") }
    /// Línea del indicador. Transparente: solo la lleva la elegida. Al pulsar.
    public static var tabUnselectedIndicatorActive: Color { Color("tab.unselected.indicator.active") }
    /// Línea del indicador. Transparente: solo la lleva la elegida. En reposo.
    public static var tabUnselectedIndicatorDefault: Color { Color("tab.unselected.indicator.default") }
    /// Línea del indicador. Transparente: solo la lleva la elegida. Con el cursor encima.
    public static var tabUnselectedIndicatorHover: Color { Color("tab.unselected.indicator.hover") }
    /// Etiqueta. Se oscurece con el cursor y al pulsar. Al pulsar.
    public static var tabUnselectedTextActive: Color { Color("tab.unselected.text.active") }
    /// Etiqueta. Se oscurece con el cursor y al pulsar. En reposo.
    public static var tabUnselectedTextDefault: Color { Color("tab.unselected.text.default") }
    /// Etiqueta. Se oscurece con el cursor y al pulsar. Con el cursor encima.
    public static var tabUnselectedTextHover: Color { Color("tab.unselected.text.hover") }
    public static var tableHeaderCellBgActive: Color { Color("table-header-cell.bg.active") }
    public static var tableHeaderCellBgDefault: Color { Color("table-header-cell.bg.default") }
    public static var tableHeaderCellBgDisabled: Color { Color("table-header-cell.bg.disabled") }
    public static var tableHeaderCellBgHover: Color { Color("table-header-cell.bg.hover") }
    public static var tableHeaderCellBorderActive: Color { Color("table-header-cell.border.active") }
    public static var tableHeaderCellBorderDefault: Color { Color("table-header-cell.border.default") }
    public static var tableHeaderCellBorderDisabled: Color { Color("table-header-cell.border.disabled") }
    public static var tableHeaderCellBorderHover: Color { Color("table-header-cell.border.hover") }
    /// Anillo de foco de teclado, dentro de la celda que se puede ordenar.
    public static var tableHeaderCellFocusRing: Color { Color("table-header-cell.focus-ring") }
    /// El anillo va dentro de la celda: fuera lo taparían sus vecinas.
    public static let tableHeaderCellFocusRingOffset: CGFloat = 0
    public static let tableHeaderCellFocusRingWidth: CGFloat = 2
    public static let tableHeaderCellFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Seminegrita: el título de la columna se distingue de los datos sin mayúsculas sostenidas.
    public static let tableHeaderCellFontWeight: Font.Weight = .semibold
    /// Entre el título y el indicador de orden.
    public static let tableHeaderCellGap: CGFloat = 4
    public static var tableHeaderCellIconActive: Color { Color("table-header-cell.icon.active") }
    public static var tableHeaderCellIconDefault: Color { Color("table-header-cell.icon.default") }
    public static var tableHeaderCellIconDisabled: Color { Color("table-header-cell.icon.disabled") }
    public static var tableHeaderCellIconHover: Color { Color("table-header-cell.icon.hover") }
    public static let tableHeaderCellLineHeight: Double = 1.3
    /// Sin redondeo: la celda casa con sus vecinas.
    public static let tableHeaderCellRadius: CGFloat = 0
    public static let tableHeaderCellSizeMdFontSize: CGFloat = 14
    /// Alto mínimo de la celda: el de las filas md.
    public static let tableHeaderCellSizeMdHeight: CGFloat = 48
    public static let tableHeaderCellSizeMdIconSize: CGFloat = 16
    public static let tableHeaderCellSizeSmFontSize: CGFloat = 14
    /// Alto mínimo de la celda: el de las filas sm.
    public static let tableHeaderCellSizeSmHeight: CGFloat = 40
    public static let tableHeaderCellSizeSmIconSize: CGFloat = 16
    public static var tableHeaderCellTextActive: Color { Color("table-header-cell.text.active") }
    public static var tableHeaderCellTextDefault: Color { Color("table-header-cell.text.default") }
    public static var tableHeaderCellTextDisabled: Color { Color("table-header-cell.text.disabled") }
    public static var tableHeaderCellTextHover: Color { Color("table-header-cell.text.hover") }
    public static let tableHeaderCellTransitionDuration: TimeInterval = 0.1
    public static let tableHeaderCellTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Relleno arriba y abajo de las acciones: los IconButton ya miden casi el alto de la fila.
    public static let tableRowActionsPaddingVertical: CGFloat = 4
    public static let tableRowBorderWidth: CGFloat = 1
    public static var tableRowDefaultBgActive: Color { Color("table-row.default.bg.active") }
    public static var tableRowDefaultBgDefault: Color { Color("table-row.default.bg.default") }
    public static var tableRowDefaultBgDisabled: Color { Color("table-row.default.bg.disabled") }
    public static var tableRowDefaultBgHover: Color { Color("table-row.default.bg.hover") }
    public static var tableRowDefaultBorderActive: Color { Color("table-row.default.border.active") }
    public static var tableRowDefaultBorderDefault: Color { Color("table-row.default.border.default") }
    public static var tableRowDefaultBorderDisabled: Color { Color("table-row.default.border.disabled") }
    public static var tableRowDefaultBorderHover: Color { Color("table-row.default.border.hover") }
    public static var tableRowDefaultTextActive: Color { Color("table-row.default.text.active") }
    public static var tableRowDefaultTextDefault: Color { Color("table-row.default.text.default") }
    public static var tableRowDefaultTextDisabled: Color { Color("table-row.default.text.disabled") }
    public static var tableRowDefaultTextHover: Color { Color("table-row.default.text.hover") }
    /// Entre el dato principal y el secundario de una celda combinada.
    public static let tableRowDescriptionGap: CGFloat = 2
    public static var tableRowDescriptionTextDefault: Color { Color("table-row.description.text.default") }
    /// Peso del dato principal de una celda combinada y del dato que más ayuda a decidir.
    public static let tableRowEmphasisFontWeight: Font.Weight = .semibold
    /// Color del ✗.
    public static var tableRowExcludedIconDefault: Color { Color("table-row.excluded.icon.default") }
    public static let tableRowFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    public static let tableRowFontWeight: Font.Weight = .regular
    /// Color del ✓: 3,43:1 o más sobre los fondos de la fila en Light y 9,94:1 en Dark.
    public static var tableRowIncludedIconDefault: Color { Color("table-row.included.icon.default") }
    public static let tableRowIndicatorWidth: CGFloat = 3
    /// La franja de la fila seleccionada, en su borde de inicio: 4,68:1 (Coppel Light) y 5,55:1 (Coppel Dark) contra su fondo.
    public static var tableRowIndicatorDefault: Color { Color("table-row.indicator.default") }
    public static let tableRowLineHeight: Double = 1.5
    /// Sin redondeo: la fila ocupa el ancho de la tabla.
    public static let tableRowRadius: CGFloat = 0
    /// Fondo de la fila seleccionada.
    public static var tableRowSelectedBgDefault: Color { Color("table-row.selected.bg.default") }
    public static var tableRowSelectedBorderDefault: Color { Color("table-row.selected.border.default") }
    public static var tableRowSelectedTextDefault: Color { Color("table-row.selected.text.default") }
    public static let tableRowSizeMdFontSize: CGFloat = 14
    /// Alto mínimo de la fila: cabe un IconButton md con aire arriba y abajo.
    public static let tableRowSizeMdHeight: CGFloat = 48
    /// Lado del ✓ o el ✗.
    public static let tableRowSizeMdIconSize: CGFloat = 20
    /// Relleno arriba y abajo de cada celda.
    public static let tableRowSizeMdPaddingVertical: CGFloat = 12
    public static let tableRowSizeMdSecondaryFontSize: CGFloat = 12
    public static let tableRowSizeSmFontSize: CGFloat = 14
    /// Alto mínimo de la fila: cabe un IconButton sm con aire arriba y abajo.
    public static let tableRowSizeSmHeight: CGFloat = 40
    /// Lado del ✓ o el ✗.
    public static let tableRowSizeSmIconSize: CGFloat = 20
    /// Relleno arriba y abajo de cada celda.
    public static let tableRowSizeSmPaddingVertical: CGFloat = 8
    public static let tableRowSizeSmSecondaryFontSize: CGFloat = 12
    /// Fondo de la banda: 1,28:1 contra el de las demás filas en los dos temas.
    public static var tableRowStripedBgDefault: Color { Color("table-row.striped.bg.default") }
    public static var tableRowStripedBorderDefault: Color { Color("table-row.striped.border.default") }
    public static var tableRowStripedTextDefault: Color { Color("table-row.striped.text.default") }
    public static let tableRowTransitionDuration: TimeInterval = 0.1
    public static let tableRowTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Fondo de la tabla, opaco para que la cabecera fija tape las filas al desplazarse.
    public static var tableBgDefault: Color { Color("table.bg.default") }
    public static let tableCaptionFontSize: CGFloat = 16
    public static let tableCaptionFontWeight: Font.Weight = .semibold
    /// Entre el título y la descripción.
    public static let tableCaptionGap: CGFloat = 4
    public static var tableCaptionTextDefault: Color { Color("table.caption.text.default") }
    public static let tableDescriptionFontSize: CGFloat = 14
    public static var tableDescriptionTextDefault: Color { Color("table.description.text.default") }
    public static let tableEmptyMessageFontSize: CGFloat = 14
    /// Relleno arriba y abajo del mensaje, dentro del cuerpo.
    public static let tableEmptyMessagePaddingVertical: CGFloat = 32
    public static var tableEmptyMessageTextDefault: Color { Color("table.empty-message.text.default") }
    public static let tableFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Peso del rango, del mensaje de vacía y de la descripción.
    public static let tableFontWeight: Font.Weight = .regular
    /// Entre el rango y el Pagination.
    public static let tableFooterGap: CGFloat = 16
    /// Entre el título y la tabla, entre la tabla y el pie, y entre las líneas de carga.
    public static let tableGap: CGFloat = 16
    public static let tableHeaderBorderWidth: CGFloat = 1
    /// Línea bajo la cabecera: separa los títulos de las columnas de los datos, más marcada que la de entre filas.
    public static var tableHeaderBorderDefault: Color { Color("table.header.border.default") }
    /// Orden de apilado de la cabecera con config.stickyHeader: queda encima de las filas al desplazarse.
    public static let tableHeaderLayer: Double = 1100
    public static let tableLineHeight: Double = 1.5
    public static let tableRangeFontSize: CGFloat = 14
    public static var tableRangeTextDefault: Color { Color("table.range.text.default") }
    /// Relleno a cada lado de una celda.
    public static let tableSizeMdPaddingHorizontal: CGFloat = 16
    /// Relleno de una columna compacta (config.compact de su TableHeaderCell).
    public static let tableSizeMdPaddingHorizontalCompact: CGFloat = 8
    /// Relleno a cada lado de una celda.
    public static let tableSizeSmPaddingHorizontal: CGFloat = 12
    /// Relleno de una columna compacta (config.compact de su TableHeaderCell): datos de largo fijo, como fechas, importes o estados.
    public static let tableSizeSmPaddingHorizontalCompact: CGFloat = 8
    /// Entre dos registros.
    public static let tableStackedGap: CGFloat = 12
    /// Color de la cabecera de cada par.
    public static var tableStackedLabelTextDefault: Color { Color("table.stacked.label.text.default") }
    /// Relleno de cada registro.
    public static let tableStackedPadding: CGFloat = 16
    /// Entre dos pares de un registro.
    public static let tableStackedPairGap: CGFloat = 4
    /// Línea divisoria de todo el ancho, debajo de la fila: decorativa, separa las pestañas de su vista. El indicador de la elegida va encima.
    public static var tabsBorder: Color { Color("tabs.border") }
    /// Grosor de la línea divisoria.
    public static let tabsBorderWidth: CGFloat = 1
    /// Separación entre dos pestañas: ninguna, para que sus áreas se toquen sin pisarse; el aire lo da tab.padding-horizontal.
    public static let tabsGap: CGFloat = 0
    /// Lo que tarda la fila en desplazarse hasta dejar a la vista la pestaña elegida, si no cabían todas. Sin movimiento si la persona lo pide al sistema.
    public static let tabsScrollDuration: TimeInterval = 0.2
    /// Curva de ese desplazamiento.
    public static let tabsScrollEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    /// Grosor del contorno, el mismo marcado y sin marcar.
    public static let tagBorderWidth: CGFloat = 1
    /// Separación entre la píldora y el anillo.
    public static let tagFocusRingOffset: CGFloat = 2
    /// Grosor del anillo de foco.
    public static let tagFocusRingWidth: CGFloat = 2
    /// Familia de la etiqueta y del contador.
    public static let tagFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Peso de la etiqueta y del contador: 600, como las etiquetas del Button.
    public static let tagFontWeight: Font.Weight = .semibold
    /// Separación entre Tags vecinos, en la fila y entre filas.
    public static let tagGroupGap: CGFloat = 8
    /// Interlineado de la etiqueta y del contador.
    public static let tagLineHeight: Double = 1.3
    /// Esquinas: píldora.
    public static let tagRadius: CGFloat = 999
    public static var tagSelectedBgActive: Color { Color("tag.selected.bg.active") }
    public static var tagSelectedBgDefault: Color { Color("tag.selected.bg.default") }
    public static var tagSelectedBgDisabled: Color { Color("tag.selected.bg.disabled") }
    public static var tagSelectedBgHover: Color { Color("tag.selected.bg.hover") }
    public static var tagSelectedBorderActive: Color { Color("tag.selected.border.active") }
    public static var tagSelectedBorderDefault: Color { Color("tag.selected.border.default") }
    public static var tagSelectedBorderDisabled: Color { Color("tag.selected.border.disabled") }
    public static var tagSelectedBorderHover: Color { Color("tag.selected.border.hover") }
    /// Anillo de foco de teclado alrededor de la píldora.
    public static var tagSelectedFocusRing: Color { Color("tag.selected.focus-ring") }
    public static var tagSelectedIconDefault: Color { Color("tag.selected.icon.default") }
    public static var tagSelectedIconDisabled: Color { Color("tag.selected.icon.disabled") }
    public static var tagSelectedTextActive: Color { Color("tag.selected.text.active") }
    public static var tagSelectedTextDefault: Color { Color("tag.selected.text.default") }
    public static var tagSelectedTextDisabled: Color { Color("tag.selected.text.disabled") }
    public static var tagSelectedTextHover: Color { Color("tag.selected.text.hover") }
    /// Tamaño de la etiqueta y del contador.
    public static let tagSizeMdFontSize: CGFloat = 14
    /// Separación entre la marca o el icono, la etiqueta, el contador y la X.
    public static let tagSizeMdGap: CGFloat = 8
    /// Alto de la píldora.
    public static let tagSizeMdHeight: CGFloat = 40
    /// Tamaño de la marca, del icono, de las dos muestras y de la X.
    public static let tagSizeMdIconSize: CGFloat = 16
    /// Relleno a izquierda y derecha.
    public static let tagSizeMdPaddingHorizontal: CGFloat = 16
    /// Tamaño de la etiqueta y del contador.
    public static let tagSizeSmFontSize: CGFloat = 12
    /// Separación entre la marca o el icono, la etiqueta, el contador y la X.
    public static let tagSizeSmGap: CGFloat = 4
    /// Alto de la píldora.
    public static let tagSizeSmHeight: CGFloat = 32
    /// Tamaño de la marca, del icono, de las dos muestras y de la X.
    public static let tagSizeSmIconSize: CGFloat = 14
    /// Relleno a izquierda y derecha.
    public static let tagSizeSmPaddingHorizontal: CGFloat = 12
    /// Contorno de las dos muestras: hace visibles el blanco, el transparente y el borde de una imagen clara.
    public static var tagSwatchBorder: Color { Color("tag.swatch.border") }
    /// Opacidad de las dos muestras en un Tag deshabilitado: su color y su imagen son datos sin color de deshabilitado, como el contenido de una Card.
    public static let tagSwatchDisabledOpacity: Double = 0.5
    /// Relleno de la muestra con imagen mientras carga o si no llega: el gris del Image y del Skeleton.
    public static var tagSwatchPlaceholder: Color { Color("tag.swatch.placeholder") }
    public static var tagUnselectedBgActive: Color { Color("tag.unselected.bg.active") }
    public static var tagUnselectedBgDefault: Color { Color("tag.unselected.bg.default") }
    public static var tagUnselectedBgDisabled: Color { Color("tag.unselected.bg.disabled") }
    public static var tagUnselectedBgHover: Color { Color("tag.unselected.bg.hover") }
    public static var tagUnselectedBorderActive: Color { Color("tag.unselected.border.active") }
    public static var tagUnselectedBorderDefault: Color { Color("tag.unselected.border.default") }
    public static var tagUnselectedBorderDisabled: Color { Color("tag.unselected.border.disabled") }
    public static var tagUnselectedBorderHover: Color { Color("tag.unselected.border.hover") }
    /// Anillo de foco de teclado alrededor de la píldora.
    public static var tagUnselectedFocusRing: Color { Color("tag.unselected.focus-ring") }
    public static var tagUnselectedIconDefault: Color { Color("tag.unselected.icon.default") }
    public static var tagUnselectedIconDisabled: Color { Color("tag.unselected.icon.disabled") }
    public static var tagUnselectedTextActive: Color { Color("tag.unselected.text.active") }
    public static var tagUnselectedTextDefault: Color { Color("tag.unselected.text.default") }
    public static var tagUnselectedTextDisabled: Color { Color("tag.unselected.text.disabled") }
    public static var tagUnselectedTextHover: Color { Color("tag.unselected.text.hover") }
    public static var textAreaBoxBgDefault: Color { Color("text-area.box.bg.default") }
    public static var textAreaBoxBgDisabled: Color { Color("text-area.box.bg.disabled") }
    public static var textAreaBoxBgFocus: Color { Color("text-area.box.bg.focus") }
    public static var textAreaBoxBgHover: Color { Color("text-area.box.bg.hover") }
    public static var textAreaBoxBgReadOnly: Color { Color("text-area.box.bg.read-only") }
    public static let textAreaBoxBorderWidthDefault: CGFloat = 1
    /// Con foco y con error: el grosor y el color cambian a la vez, así que el foco no depende solo del color.
    public static let textAreaBoxBorderWidthFocus: CGFloat = 2
    /// 3:1 sobre las tres superficies en los dos temas (WCAG 1.4.11): field.border.default no llega.
    public static var textAreaBoxBorderDefault: Color { Color("text-area.box.border.default") }
    public static var textAreaBoxBorderDisabled: Color { Color("text-area.box.border.disabled") }
    public static var textAreaBoxBorderFocus: Color { Color("text-area.box.border.focus") }
    public static var textAreaBoxBorderHover: Color { Color("text-area.box.border.hover") }
    public static var textAreaBoxBorderInvalid: Color { Color("text-area.box.border.invalid") }
    /// El mismo que el reposo: 3:1 sobre las superficies (WCAG 1.4.11), porque el solo lectura recibe el foco. Se distingue por el fondo y porque no deja escribir.
    public static var textAreaBoxBorderReadOnly: Color { Color("text-area.box.border.read-only") }
    public static var textAreaErrorIcon: Color { Color("text-area.error.icon") }
    public static var textAreaErrorText: Color { Color("text-area.error.text") }
    public static let textAreaFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Valor, ayuda, error y contador.
    public static let textAreaFontWeight: Font.Weight = .regular
    /// Texto de ayuda, de error y contador.
    public static let textAreaHelperFontSize: CGFloat = 12
    /// Entre la caja y el texto de ayuda, de error o el contador.
    public static let textAreaHelperGap: CGFloat = 4
    /// Icono del texto de error.
    public static let textAreaHelperIcon: CGFloat = 16
    public static var textAreaHelperTextDefault: Color { Color("text-area.helper.text.default") }
    public static var textAreaHelperTextDisabled: Color { Color("text-area.helper.text.disabled") }
    /// Etiqueta, en los tres tamaños.
    public static let textAreaLabelFontSize: CGFloat = 14
    /// Etiqueta en seminegrita: se distingue del valor sin depender del color.
    public static let textAreaLabelFontWeight: Font.Weight = .semibold
    /// Entre la etiqueta y la caja.
    public static let textAreaLabelGap: CGFloat = 6
    public static var textAreaLabelTextDefault: Color { Color("text-area.label.text.default") }
    public static var textAreaLabelTextDisabled: Color { Color("text-area.label.text.disabled") }
    public static let textAreaLineHeight: Double = 1.5
    /// Radio de la caja, el mismo en los tres tamaños.
    public static let textAreaRadius: CGFloat = 8
    /// El mismo gris que el borde: 3:1 sobre la caja.
    public static var textAreaScrollThumb: Color { Color("text-area.scroll.thumb") }
    public static let textAreaSizeLgFontSize: CGFloat = 16
    public static let textAreaSizeLgPaddingHorizontal: CGFloat = 16
    public static let textAreaSizeLgPaddingVertical: CGFloat = 12
    public static let textAreaSizeMdFontSize: CGFloat = 16
    public static let textAreaSizeMdPaddingHorizontal: CGFloat = 12
    public static let textAreaSizeMdPaddingVertical: CGFloat = 8
    /// Texto escrito.
    public static let textAreaSizeSmFontSize: CGFloat = 14
    public static let textAreaSizeSmPaddingHorizontal: CGFloat = 8
    /// Arriba y abajo del texto.
    public static let textAreaSizeSmPaddingVertical: CGFloat = 6
    public static let textAreaTransitionDuration: TimeInterval = 0.1
    public static let textAreaTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    public static var textAreaValueTextDefault: Color { Color("text-area.value.text.default") }
    public static var textAreaValueTextDisabled: Color { Color("text-area.value.text.disabled") }
    public static var textAreaValueTextPlaceholder: Color { Color("text-area.value.text.placeholder") }
    /// El placeholder de un campo vacío de solo lectura, sobre box.bg.read-only: 6,91:1 en Coppel Light y 8,49:1 en Coppel Dark. Con field.text.placeholder se quedaba en 4,15:1 en Light.
    public static var textAreaValueTextPlaceholderReadOnly: Color { Color("text-area.value.text.placeholder-read-only") }
    public static var textFieldActionFocusRing: Color { Color("text-field.action.focus-ring") }
    public static var textFieldActionHaloActive: Color { Color("text-field.action.halo.active") }
    public static var textFieldActionHaloHover: Color { Color("text-field.action.halo.hover") }
    /// Icono del botón pulsado: icon.default, 7,85:1 sobre el sombreado pulsado en Light y 10,77:1 en Dark. icon.states.active daba 2,27:1 en Light. El pulsado se distingue del cursor por el icono y por el sombreado.
    public static var textFieldActionIconActive: Color { Color("text-field.action.icon.active") }
    public static var textFieldActionIconDefault: Color { Color("text-field.action.icon.default") }
    public static var textFieldActionIconHover: Color { Color("text-field.action.icon.hover") }
    public static var textFieldAffixTextDefault: Color { Color("text-field.affix.text.default") }
    public static var textFieldAffixTextDisabled: Color { Color("text-field.affix.text.disabled") }
    public static var textFieldBoxBgDefault: Color { Color("text-field.box.bg.default") }
    public static var textFieldBoxBgDisabled: Color { Color("text-field.box.bg.disabled") }
    public static var textFieldBoxBgFocus: Color { Color("text-field.box.bg.focus") }
    public static var textFieldBoxBgHover: Color { Color("text-field.box.bg.hover") }
    public static var textFieldBoxBgReadOnly: Color { Color("text-field.box.bg.read-only") }
    public static let textFieldBoxBorderWidthDefault: CGFloat = 1
    /// Con foco y con error: el grosor y el color cambian a la vez, así que el foco no depende solo del color.
    public static let textFieldBoxBorderWidthFocus: CGFloat = 2
    /// 3:1 sobre las tres superficies en los dos temas (WCAG 1.4.11): field.border.default no llega.
    public static var textFieldBoxBorderDefault: Color { Color("text-field.box.border.default") }
    public static var textFieldBoxBorderDisabled: Color { Color("text-field.box.border.disabled") }
    public static var textFieldBoxBorderFocus: Color { Color("text-field.box.border.focus") }
    public static var textFieldBoxBorderHover: Color { Color("text-field.box.border.hover") }
    public static var textFieldBoxBorderInvalid: Color { Color("text-field.box.border.invalid") }
    /// El mismo que el reposo: 3:1 sobre las superficies (WCAG 1.4.11), porque el solo lectura recibe el foco. Se distingue por el fondo y porque no deja escribir.
    public static var textFieldBoxBorderReadOnly: Color { Color("text-field.box.border.read-only") }
    public static var textFieldErrorIcon: Color { Color("text-field.error.icon") }
    public static var textFieldErrorText: Color { Color("text-field.error.text") }
    public static let textFieldFocusRingOffset: CGFloat = 2
    public static let textFieldFocusRingWidth: CGFloat = 2
    public static let textFieldFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Valor, prefijo, sufijo, ayuda, error y contador.
    public static let textFieldFontWeight: Font.Weight = .regular
    /// Texto de ayuda, de error y contador.
    public static let textFieldHelperFontSize: CGFloat = 12
    /// Entre la caja y el texto de ayuda, de error o el contador.
    public static let textFieldHelperGap: CGFloat = 4
    /// Icono del texto de error.
    public static let textFieldHelperIcon: CGFloat = 16
    public static var textFieldHelperTextDefault: Color { Color("text-field.helper.text.default") }
    public static var textFieldHelperTextDisabled: Color { Color("text-field.helper.text.disabled") }
    public static var textFieldIconDefault: Color { Color("text-field.icon.default") }
    public static var textFieldIconDisabled: Color { Color("text-field.icon.disabled") }
    /// Etiqueta, en los tres tamaños.
    public static let textFieldLabelFontSize: CGFloat = 14
    /// Etiqueta en seminegrita: se distingue del valor sin depender del color.
    public static let textFieldLabelFontWeight: Font.Weight = .semibold
    /// Entre la etiqueta y la caja.
    public static let textFieldLabelGap: CGFloat = 6
    public static var textFieldLabelTextDefault: Color { Color("text-field.label.text.default") }
    public static var textFieldLabelTextDisabled: Color { Color("text-field.label.text.disabled") }
    public static let textFieldLineHeight: Double = 1.5
    /// Radio de la caja, el mismo en los tres tamaños.
    public static let textFieldRadius: CGFloat = 8
    public static let textFieldSizeLgAction: CGFloat = 32
    public static let textFieldSizeLgFontSize: CGFloat = 16
    public static let textFieldSizeLgGap: CGFloat = 8
    public static let textFieldSizeLgHeight: CGFloat = 48
    public static let textFieldSizeLgIcon: CGFloat = 20
    public static let textFieldSizeLgPaddingHorizontal: CGFloat = 16
    public static let textFieldSizeMdAction: CGFloat = 32
    public static let textFieldSizeMdFontSize: CGFloat = 16
    public static let textFieldSizeMdGap: CGFloat = 8
    public static let textFieldSizeMdHeight: CGFloat = 40
    public static let textFieldSizeMdIcon: CGFloat = 20
    public static let textFieldSizeMdPaddingHorizontal: CGFloat = 12
    /// Diámetro del sombreado de los botones.
    public static let textFieldSizeSmAction: CGFloat = 24
    /// Texto escrito, prefijo y sufijo.
    public static let textFieldSizeSmFontSize: CGFloat = 14
    /// Entre iconos, prefijo, valor, sufijo y botones.
    public static let textFieldSizeSmGap: CGFloat = 6
    /// Alto de la caja.
    public static let textFieldSizeSmHeight: CGFloat = 32
    public static let textFieldSizeSmIcon: CGFloat = 16
    public static let textFieldSizeSmPaddingHorizontal: CGFloat = 8
    public static let textFieldTransitionDuration: TimeInterval = 0.1
    public static let textFieldTransitionEasing: DsEasing = DsEasing(0.25, 0.1, 0.25, 1)
    public static var textFieldValueTextDefault: Color { Color("text-field.value.text.default") }
    public static var textFieldValueTextDisabled: Color { Color("text-field.value.text.disabled") }
    public static var textFieldValueTextPlaceholder: Color { Color("text-field.value.text.placeholder") }
    /// El placeholder de un campo vacío de solo lectura, sobre box.bg.read-only: 6,91:1 en Coppel Light y 8,49:1 en Coppel Dark. Con field.text.placeholder se quedaba en 4,15:1 en Light.
    public static var textFieldValueTextPlaceholderReadOnly: Color { Color("text-field.value.text.placeholder-read-only") }
    /// Texto de cuerpo sobre las superficies del tema
    public static var textBodyDefault: Color { Color("text.body.default") }
    /// Texto de cuerpo sobre una superficie invertida
    public static var textBodyInverse: Color { Color("text.body.inverse") }
    /// Texto cuerpo secundario, menos contraste
    public static var textBodySecondary: Color { Color("text.body.secondary") }
    /// Texto de un elemento deshabilitado. No tiene que cumplir contraste (WCAG 1.4.3 exime los componentes inactivos).
    public static var textDisabled: Color { Color("text.disabled") }
    /// Encabezado sobre las superficies del tema
    public static var textHeadingDefault: Color { Color("text.heading.default") }
    /// Encabezado sobre una superficie invertida
    public static var textHeadingInverse: Color { Color("text.heading.inverse") }
    /// Enlace activo
    public static var textLinkActive: Color { Color("text.link.active") }
    /// Enlace por defecto
    public static var textLinkDefault: Color { Color("text.link.default") }
    /// Enlace hover
    public static var textLinkHover: Color { Color("text.link.hover") }
    /// Texto sobre surface.notification.default: 7,61:1.
    public static var textNotificationDefault: Color { Color("text.notification.default") }
    /// Texto de ayuda dentro de un campo vacío.
    public static var textPlaceholder: Color { Color("text.placeholder") }
    /// El precio de una oferta sobre una superficie: 4,5:1 sobre surface.raised, surface.background.subtle y surface.background.primary.
    public static var textPromotionDeep: Color { Color("text.promotion.deep") }
    /// Texto sobre surface.promotion.default: 4,88:1.
    public static var textPromotionDefault: Color { Color("text.promotion.default") }
    /// Etiqueta de lo elegido cuando va sin relleno, como una pestaña: 4,5:1 o más sobre las tres superficies y sobre el sombreado del cursor y del pulsado, en los dos temas.
    public static var textSelected: Color { Color("text.selected") }
    /// Texto en estado active
    public static var textStatesActive: Color { Color("text.states.active") }
    /// Texto de error profundo
    public static var textStatesErrorDeep: Color { Color("text.states.error.deep") }
    /// Texto de error
    public static var textStatesErrorDefault: Color { Color("text.states.error.default") }
    /// Texto de error suave
    public static var textStatesErrorSoft: Color { Color("text.states.error.soft") }
    /// Texto en estado hover
    public static var textStatesHover: Color { Color("text.states.hover") }
    /// Texto informativo profundo
    public static var textStatesInformationDeep: Color { Color("text.states.information.deep") }
    /// Texto informativo
    public static var textStatesInformationDefault: Color { Color("text.states.information.default") }
    /// Texto informativo suave
    public static var textStatesInformationSoft: Color { Color("text.states.information.soft") }
    /// Texto de éxito profundo
    public static var textStatesSuccessDeep: Color { Color("text.states.success.deep") }
    /// Texto de éxito
    public static var textStatesSuccessDefault: Color { Color("text.states.success.default") }
    /// Texto de éxito suave
    public static var textStatesSuccessSoft: Color { Color("text.states.success.soft") }
    /// Texto de advertencia profundo
    public static var textStatesWarningDeep: Color { Color("text.states.warning.deep") }
    /// Texto de advertencia
    public static var textStatesWarningDefault: Color { Color("text.states.warning.default") }
    /// Texto de advertencia suave
    public static var textStatesWarningSoft: Color { Color("text.states.warning.soft") }
    /// Grosor del borde.
    public static let toastBorderWidth: CGFloat = 1
    /// Separación entre título y mensaje.
    public static let toastContentGap: CGFloat = 4
    /// Lo que baja el bloque de textos para alinear su primera línea con el icono.
    public static let toastContentOffset: CGFloat = 2
    /// Separación entre el toast y el borde de la pantalla o de la barra que tenga al lado.
    public static let toastEdgeOffset: CGFloat = 16
    /// Fondo: azul marino en Coppel Light y azul claro en Coppel Dark.
    public static var toastErrorBgDefault: Color { Color("toast.error.bg.default") }
    /// Borde, del color del fondo: no se ve, y con los colores forzados del sistema dibuja el contorno.
    public static var toastErrorBorderDefault: Color { Color("toast.error.border.default") }
    /// Icono del estado.
    public static var toastErrorIconDefault: Color { Color("toast.error.icon.default") }
    /// Mensaje.
    public static var toastErrorTextDefault: Color { Color("toast.error.text.default") }
    /// Familia del mensaje y de la acción.
    public static let toastFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Tamaño del mensaje y de la acción.
    public static let toastFontSize: CGFloat = 14
    /// Peso del mensaje.
    public static let toastFontWeight: Font.Weight = .semibold
    /// Separación entre icono, textos, acción y cerrar.
    public static let toastGap: CGFloat = 8
    /// Tamaño del icono del estado.
    public static let toastIconSize: CGFloat = 24
    /// Fondo: azul marino en Coppel Light y azul claro en Coppel Dark.
    public static var toastInfoBgDefault: Color { Color("toast.info.bg.default") }
    /// Borde, del color del fondo: no se ve, y con los colores forzados del sistema dibuja el contorno.
    public static var toastInfoBorderDefault: Color { Color("toast.info.border.default") }
    /// Icono del estado.
    public static var toastInfoIconDefault: Color { Color("toast.info.icon.default") }
    /// Mensaje.
    public static var toastInfoTextDefault: Color { Color("toast.info.text.default") }
    /// Queda por encima del contenido, de un modal y de su velo; solo el tooltip queda encima.
    public static let toastLayer: Double = 1700
    /// Interlineado del mensaje y de la acción.
    public static let toastLineHeight: Double = 1.5
    /// Ancho máximo: por encima, las líneas son demasiado largas para leerse bien.
    public static let toastMaxWidth: CGFloat = 640
    /// Ancho mínimo: por debajo, el texto se parte demasiado.
    public static let toastMinWidth: CGFloat = 288
    /// Relleno a izquierda y derecha.
    public static let toastPaddingHorizontal: CGFloat = 16
    /// Relleno arriba y abajo.
    public static let toastPaddingVertical: CGFloat = 12
    /// Radio de las esquinas.
    public static let toastRadius: CGFloat = 8
    /// Sombra: el toast flota sobre el contenido.
    public static var toastShadow: [DsShadow] { [DsShadow(color: Color(dsClaro: 0x000000, alfa: 0.3, oscuro: 0x000000, alfaOscuro: 0.3), x: 0, y: 8, blur: 16, spread: 0, inset: false)] }
    /// Fondo: azul marino en Coppel Light y azul claro en Coppel Dark.
    public static var toastSuccessBgDefault: Color { Color("toast.success.bg.default") }
    /// Borde, del color del fondo: no se ve, y con los colores forzados del sistema dibuja el contorno.
    public static var toastSuccessBorderDefault: Color { Color("toast.success.border.default") }
    /// Icono del estado.
    public static var toastSuccessIconDefault: Color { Color("toast.success.icon.default") }
    /// Mensaje.
    public static var toastSuccessTextDefault: Color { Color("toast.success.text.default") }
    /// Familia del título.
    public static let toastTitleFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Tamaño del título.
    public static let toastTitleFontSize: CGFloat = 16
    /// Peso del título, el mismo que el del título del Alert.
    public static let toastTitleFontWeight: Font.Weight = .bold
    /// Interlineado del título.
    public static let toastTitleLineHeight: Double = 1.3
    /// Título.
    public static var toastTitleTextDefault: Color { Color("toast.title.text.default") }
    /// Duración de la entrada y la salida.
    public static let toastTransitionDuration: TimeInterval = 0.2
    /// Curva de la entrada y la salida.
    public static let toastTransitionEasing: DsEasing = DsEasing(0, 0, 0.58, 1)
    /// Fondo: azul marino en Coppel Light y azul claro en Coppel Dark.
    public static var toastWarningBgDefault: Color { Color("toast.warning.bg.default") }
    /// Borde, del color del fondo: no se ve, y con los colores forzados del sistema dibuja el contorno.
    public static var toastWarningBorderDefault: Color { Color("toast.warning.border.default") }
    /// Icono del estado.
    public static var toastWarningIconDefault: Color { Color("toast.warning.icon.default") }
    /// Mensaje.
    public static var toastWarningTextDefault: Color { Color("toast.warning.text.default") }
    /// Alto de la flecha; su base mide el doble.
    public static let tooltipArrowSize: CGFloat = 8
    /// Fondo del contenedor y de la flecha: la superficie invertida, azul marino en Coppel Light y azul muy claro en Coppel Dark.
    public static var tooltipBgDefault: Color { Color("tooltip.bg.default") }
    /// Familia del texto.
    public static let tooltipFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Tamaño del texto.
    public static let tooltipFontSize: CGFloat = 12
    /// Peso del texto. En 400, Sharp Sans pinta mucho menos que el Poppins del original (medido en el Alert).
    public static let tooltipFontWeight: Font.Weight = .semibold
    /// Queda por encima de todo, también de un modal y de un toast.
    public static let tooltipLayer: Double = 1800
    /// Interlineado del texto.
    public static let tooltipLineHeight: Double = 1.5
    /// Ancho máximo: a partir de aquí el texto se parte en otra línea. Provisional, con el valor del ancho mínimo de un mensaje, hasta que exista un rol propio para las pistas (informe).
    public static let tooltipMaxWidth: CGFloat = 288
    /// Separación entre la punta de la flecha y el control.
    public static let tooltipOffset: CGFloat = 4
    /// Relleno a izquierda y derecha.
    public static let tooltipPaddingHorizontal: CGFloat = 8
    /// Relleno arriba y abajo.
    public static let tooltipPaddingVertical: CGFloat = 4
    /// Radio de las esquinas.
    public static let tooltipRadius: CGFloat = 4
    /// Texto sobre la superficie invertida.
    public static var tooltipTextDefault: Color { Color("tooltip.text.default") }
    /// Duración del fundido al aparecer y al irse.
    public static let tooltipTransitionDuration: TimeInterval = 0.1
    /// Curva del fundido.
    public static let tooltipTransitionEasing: DsEasing = DsEasing(0, 0, 0.58, 1)
    /// Fondo de la barra, el de una superficie elevada: en Coppel Dark se separa del fondo de la pantalla. Sube por detrás de la barra de estado.
    public static var topBarBgDefault: Color { Color("top-bar.bg.default") }
    /// Grosor de la línea divisoria.
    public static let topBarBorderWidth: CGFloat = 1
    /// La línea divisoria de abajo, que separa la barra del contenido que pasa por debajo al hacer scroll. Decorativa.
    public static var topBarBorderDefault: Color { Color("top-bar.border.default") }
    /// Del título grande al borde de abajo, o a la segunda fila.
    public static let topBarLargeTitlePaddingBottom: CGFloat = 16
    /// Relleno a los lados del título grande.
    public static let topBarLargeTitlePaddingHorizontal: CGFloat = 16
    /// De la fila de la barra al título grande.
    public static let topBarLargeTitlePaddingTop: CGFloat = 8
    /// Estilo del título grande. Su color es top-bar.title.text.
    public static let topBarLargeTitleTypography: DsTextStyle = DsTextStyle(size: 28, weight: .semibold, lineHeight: 36.4, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Capa de la barra: por encima del contenido que pasa por debajo al hacer scroll.
    public static let topBarLayer: Double = 1100
    public static var topBarLocationBgActive: Color { Color("top-bar.location.bg.active") }
    public static var topBarLocationBgDefault: Color { Color("top-bar.location.bg.default") }
    public static var topBarLocationBgHover: Color { Color("top-bar.location.bg.hover") }
    /// Anillo de foco de teclado, por dentro de la fila.
    public static var topBarLocationFocusRing: Color { Color("top-bar.location.focus-ring") }
    /// Entre el icono, los textos y la flecha.
    public static let topBarLocationGap: CGFloat = 4
    /// Tamaño del icono location y de la flecha.
    public static let topBarLocationIconSize: CGFloat = 16
    public static var topBarLocationIconActive: Color { Color("top-bar.location.icon.active") }
    public static var topBarLocationIconDefault: Color { Color("top-bar.location.icon.default") }
    public static var topBarLocationIconHover: Color { Color("top-bar.location.icon.hover") }
    public static var topBarLocationLabelTextActive: Color { Color("top-bar.location.label.text.active") }
    public static var topBarLocationLabelTextDefault: Color { Color("top-bar.location.label.text.default") }
    public static var topBarLocationLabelTextHover: Color { Color("top-bar.location.label.text.hover") }
    /// Alto mínimo de la fila: el de su área táctil, para que no pise la del buscador.
    public static let topBarLocationMinHeight: CGFloat = 48
    /// Relleno a los lados de la fila, alineado con el buscador.
    public static let topBarLocationPaddingHorizontal: CGFloat = 16
    /// Estilo del texto de la fila.
    public static let topBarLocationTypography: DsTextStyle = DsTextStyle(size: 14, weight: .regular, lineHeight: 21, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// La ciudad, en seminegrita.
    public static let topBarLocationValueFontWeight: Font.Weight = .semibold
    public static var topBarLocationValueTextActive: Color { Color("top-bar.location.value.text.active") }
    public static var topBarLocationValueTextDefault: Color { Color("top-bar.location.value.text.default") }
    public static var topBarLocationValueTextHover: Color { Color("top-bar.location.value.text.hover") }
    /// Alto del logo: el ancho sale de sus proporciones.
    public static let topBarLogoHeight: CGFloat = 24
    /// Relleno a los lados de la fila de la barra. Con el IconButton lg, su icono queda a 16 del borde.
    public static let topBarPaddingHorizontal: CGFloat = 4
    /// Relleno arriba y abajo de la fila de la barra. Con el IconButton lg (size.control.lg) dentro, la fila mide 64 en Android y en iOS.
    public static let topBarPaddingVertical: CGFloat = 8
    /// Del buscador al borde de abajo, o a la fila de la ciudad de entrega.
    public static let topBarSearchPaddingBottom: CGFloat = 8
    /// Relleno a los lados del buscador.
    public static let topBarSearchPaddingHorizontal: CGFloat = 16
    /// Relleno a los lados del título, o del logo en home: lo separa de volver y de las acciones, y sin volver lo deja a 16 del borde. En search, en iOS, va delante del buscador y lo separa del texto de volver; en Android ese hueco ya lo deja el área del IconButton de volver.
    public static let topBarTitlePaddingHorizontal: CGFloat = 12
    /// Color del título, sobre top-bar.bg.
    public static var topBarTitleTextDefault: Color { Color("top-bar.title.text.default") }
    /// Estilo del título en la barra.
    public static let topBarTitleTypography: DsTextStyle = DsTextStyle(size: 18, weight: .semibold, lineHeight: 23.4, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Texto corrido y valores de campos.
    public static let typefaceBody: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Código y valores técnicos.
    public static let typefaceCode: [String] = ["Monosten Pro", "Courier Prime", "Courier New", "monospace"]
    /// Titulares de campaña.
    public static let typefaceDisplay: [String] = ["Reckless Neue", "Playfair Display", "Times New Roman", "serif"]
    /// Títulos y subtítulos.
    public static let typefaceHeading: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Texto de controles: botones, pestañas, chips.
    public static let typefaceLabel: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    public static let typographyBodyLg: DsTextStyle = DsTextStyle(size: 16, weight: .regular, lineHeight: 24, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    public static let typographyBodyMd: DsTextStyle = DsTextStyle(size: 14, weight: .regular, lineHeight: 21, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    public static let typographyBodySm: DsTextStyle = DsTextStyle(size: 12, weight: .regular, lineHeight: 18, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    public static let typographyDisplay: DsTextStyle = DsTextStyle(size: 48, weight: .medium, lineHeight: 62.4, letterSpacing: 0, family: ["Reckless Neue", "Playfair Display", "Times New Roman", "serif"])
    public static let typographyHeader1: DsTextStyle = DsTextStyle(size: 36, weight: .semibold, lineHeight: 46.8, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    public static let typographyHeader2: DsTextStyle = DsTextStyle(size: 28, weight: .semibold, lineHeight: 36.4, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    public static let typographyHeader3: DsTextStyle = DsTextStyle(size: 24, weight: .semibold, lineHeight: 31.2, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    public static let typographySubheader1: DsTextStyle = DsTextStyle(size: 20, weight: .semibold, lineHeight: 26, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    public static let typographySubheader2: DsTextStyle = DsTextStyle(size: 18, weight: .semibold, lineHeight: 23.4, letterSpacing: 0, family: ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"])
    /// Borde de la opción de texto sin elegir.
    public static let variantSelectorOptionBorderWidth: CGFloat = 1
    /// Borde de la opción de texto elegida o con error: más grueso hacia dentro, sin mover el contenido.
    public static let variantSelectorOptionBorderWidthSelected: CGFloat = 2
    /// Opacidad de la muestra (de color o de imagen) y del Price de una opción deshabilitada o agotada: son datos sin color de deshabilitado.
    public static let variantSelectorOptionDisabledOpacity: Double = 0.5
    /// Separación del anillo de foco.
    public static let variantSelectorOptionFocusRingOffset: CGFloat = 2
    /// Grosor del anillo de foco.
    public static let variantSelectorOptionFocusRingWidth: CGFloat = 2
    /// Familia del nombre de la opción.
    public static let variantSelectorOptionFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Tamaño del nombre de la opción.
    public static let variantSelectorOptionFontSize: CGFloat = 14
    /// Peso del nombre de la opción, igual elegida o no.
    public static let variantSelectorOptionFontWeight: Font.Weight = .semibold
    /// Interlineado del nombre de la opción.
    public static let variantSelectorOptionLineHeight: Double = 1.3
    /// Alto mínimo de la opción de texto: con precio crece con su contenido.
    public static let variantSelectorOptionMinHeight: CGFloat = 48
    /// Ancho mínimo de la opción de texto: una talla de dos cifras queda cuadrada y es su área táctil.
    public static let variantSelectorOptionMinWidth: CGFloat = 48
    /// Relleno a los lados del nombre.
    public static let variantSelectorOptionPaddingHorizontal: CGFloat = 12
    /// Relleno arriba y abajo cuando la opción lleva precio.
    public static let variantSelectorOptionPaddingVertical: CGFloat = 4
    /// Radio de la opción de texto.
    public static let variantSelectorOptionRadius: CGFloat = 8
    /// Fondo, al pulsar.
    public static var variantSelectorOptionSelectedBgActive: Color { Color("variant-selector-option.selected.bg.active") }
    /// Fondo, en reposo.
    public static var variantSelectorOptionSelectedBgDefault: Color { Color("variant-selector-option.selected.bg.default") }
    /// Fondo, deshabilitada o agotada.
    public static var variantSelectorOptionSelectedBgDisabled: Color { Color("variant-selector-option.selected.bg.disabled") }
    /// Fondo, con el cursor encima.
    public static var variantSelectorOptionSelectedBgHover: Color { Color("variant-selector-option.selected.bg.hover") }
    /// Borde, al pulsar.
    public static var variantSelectorOptionSelectedBorderActive: Color { Color("variant-selector-option.selected.border.active") }
    /// Borde, en reposo.
    public static var variantSelectorOptionSelectedBorderDefault: Color { Color("variant-selector-option.selected.border.default") }
    /// Borde, deshabilitada o agotada.
    public static var variantSelectorOptionSelectedBorderDisabled: Color { Color("variant-selector-option.selected.border.disabled") }
    /// Borde, con el cursor encima.
    public static var variantSelectorOptionSelectedBorderHover: Color { Color("variant-selector-option.selected.border.hover") }
    /// Anillo de foco del teclado, por fuera del borde.
    public static var variantSelectorOptionSelectedFocusRing: Color { Color("variant-selector-option.selected.focus-ring") }
    /// Texto de la opción, al pulsar.
    public static var variantSelectorOptionSelectedTextActive: Color { Color("variant-selector-option.selected.text.active") }
    /// Texto de la opción, en reposo.
    public static var variantSelectorOptionSelectedTextDefault: Color { Color("variant-selector-option.selected.text.default") }
    /// Texto de la opción, deshabilitada o agotada.
    public static var variantSelectorOptionSelectedTextDisabled: Color { Color("variant-selector-option.selected.text.disabled") }
    /// Texto de la opción, con el cursor encima.
    public static var variantSelectorOptionSelectedTextHover: Color { Color("variant-selector-option.selected.text.hover") }
    /// Tamaño de «Agotada».
    public static let variantSelectorOptionSoldOutFontSize: CGFloat = 12
    /// Grosor del borde del tachado, a cada lado.
    public static let variantSelectorOptionSoldOutHaloWidth: CGFloat = 1
    /// Grosor del tachado.
    public static let variantSelectorOptionSoldOutLineWidth: CGFloat = 2
    /// El borde de la línea del tachado, que la separa de una muestra o una imagen del mismo tono que la línea.
    public static var variantSelectorOptionSoldOutHalo: Color { Color("variant-selector-option.sold-out.halo") }
    /// El tachado de una muestra, de color o de imagen: una línea de esquina a esquina. Con su borde, da 4,22:1 o más en Coppel Light y 3,69:1 o más en Coppel Dark sobre cualquier muestra atenuada.
    public static var variantSelectorOptionSoldOutLine: Color { Color("variant-selector-option.sold-out.line") }
    /// El nombre de una opción de texto agotada y «Agotada», en el lugar del precio. 5,35:1 en Coppel Light y 4,32:1 en Coppel Dark sobre el fondo de la opción.
    public static var variantSelectorOptionSoldOutText: Color { Color("variant-selector-option.sold-out.text") }
    /// El tachado de una caja de texto: una línea de esquina a esquina, en el mismo gris que el nombre y «Agotada». 5,35:1 en Coppel Light y 4,32:1 en Coppel Dark sobre el fondo de la opción. Sobre una muestra bajaría a 2,64:1, y por eso la muestra lleva sold-out.line.
    public static var variantSelectorOptionSoldOutTextLine: Color { Color("variant-selector-option.sold-out.text-line") }
    /// Contorno de la muestra.
    public static let variantSelectorOptionSwatchBorderWidth: CGFloat = 1
    /// Separación entre la muestra y su anillo, con el color de la superficie.
    public static let variantSelectorOptionSwatchRingOffset: CGFloat = 2
    /// Anillo de la muestra elegida, de cursor, de pulsado o de error.
    public static let variantSelectorOptionSwatchRingWidth: CGFloat = 2
    /// Anillo de foco del teclado, por fuera del anillo de la muestra.
    public static var variantSelectorOptionSwatchSelectedFocusRing: Color { Color("variant-selector-option.swatch-selected.focus-ring") }
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, al pulsar.
    public static var variantSelectorOptionSwatchSelectedRingActive: Color { Color("variant-selector-option.swatch-selected.ring.active") }
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, en reposo.
    public static var variantSelectorOptionSwatchSelectedRingDefault: Color { Color("variant-selector-option.swatch-selected.ring.default") }
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, deshabilitada o agotada.
    public static var variantSelectorOptionSwatchSelectedRingDisabled: Color { Color("variant-selector-option.swatch-selected.ring.disabled") }
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, con el cursor encima.
    public static var variantSelectorOptionSwatchSelectedRingHover: Color { Color("variant-selector-option.swatch-selected.ring.hover") }
    /// Diámetro de la muestra de color.
    public static let variantSelectorOptionSwatchSize: CGFloat = 32
    /// Lado del área de la muestra: la muestra, su anillo y el anillo de foco caben dentro.
    public static let variantSelectorOptionSwatchTarget: CGFloat = 48
    /// Anillo de foco del teclado, por fuera del anillo de la muestra.
    public static var variantSelectorOptionSwatchUnselectedInvalidFocusRing: Color { Color("variant-selector-option.swatch-unselected-invalid.focus-ring") }
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, al pulsar.
    public static var variantSelectorOptionSwatchUnselectedInvalidRingActive: Color { Color("variant-selector-option.swatch-unselected-invalid.ring.active") }
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, en reposo.
    public static var variantSelectorOptionSwatchUnselectedInvalidRingDefault: Color { Color("variant-selector-option.swatch-unselected-invalid.ring.default") }
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, deshabilitada o agotada.
    public static var variantSelectorOptionSwatchUnselectedInvalidRingDisabled: Color { Color("variant-selector-option.swatch-unselected-invalid.ring.disabled") }
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, con el cursor encima.
    public static var variantSelectorOptionSwatchUnselectedInvalidRingHover: Color { Color("variant-selector-option.swatch-unselected-invalid.ring.hover") }
    /// Anillo de foco del teclado, por fuera del anillo de la muestra.
    public static var variantSelectorOptionSwatchUnselectedFocusRing: Color { Color("variant-selector-option.swatch-unselected.focus-ring") }
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, al pulsar.
    public static var variantSelectorOptionSwatchUnselectedRingActive: Color { Color("variant-selector-option.swatch-unselected.ring.active") }
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, en reposo.
    public static var variantSelectorOptionSwatchUnselectedRingDefault: Color { Color("variant-selector-option.swatch-unselected.ring.default") }
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, deshabilitada o agotada.
    public static var variantSelectorOptionSwatchUnselectedRingDisabled: Color { Color("variant-selector-option.swatch-unselected.ring.disabled") }
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, con el cursor encima.
    public static var variantSelectorOptionSwatchUnselectedRingHover: Color { Color("variant-selector-option.swatch-unselected.ring.hover") }
    /// Contorno de la muestra, encima del color: 3,22:1 o más sobre las tres superficies en Coppel Light y 4,04:1 en Coppel Dark.
    public static var variantSelectorOptionSwatchBorder: Color { Color("variant-selector-option.swatch.border") }
    /// Relleno de la muestra con imagen mientras carga, o si no llega: la opción no cambia de tamaño y sigue funcionando, porque la nombra data.label. El mismo gris que tag.swatch.placeholder.
    public static var variantSelectorOptionSwatchPlaceholder: Color { Color("variant-selector-option.swatch.placeholder") }
    /// Separación entre el nombre y el precio, o «Agotada».
    public static let variantSelectorOptionTextGap: CGFloat = 2
    /// Fondo, al pulsar.
    public static var variantSelectorOptionUnselectedInvalidBgActive: Color { Color("variant-selector-option.unselected-invalid.bg.active") }
    /// Fondo, en reposo.
    public static var variantSelectorOptionUnselectedInvalidBgDefault: Color { Color("variant-selector-option.unselected-invalid.bg.default") }
    /// Fondo, deshabilitada o agotada.
    public static var variantSelectorOptionUnselectedInvalidBgDisabled: Color { Color("variant-selector-option.unselected-invalid.bg.disabled") }
    /// Fondo, con el cursor encima.
    public static var variantSelectorOptionUnselectedInvalidBgHover: Color { Color("variant-selector-option.unselected-invalid.bg.hover") }
    /// Borde, al pulsar.
    public static var variantSelectorOptionUnselectedInvalidBorderActive: Color { Color("variant-selector-option.unselected-invalid.border.active") }
    /// Borde, en reposo.
    public static var variantSelectorOptionUnselectedInvalidBorderDefault: Color { Color("variant-selector-option.unselected-invalid.border.default") }
    /// Borde, deshabilitada o agotada.
    public static var variantSelectorOptionUnselectedInvalidBorderDisabled: Color { Color("variant-selector-option.unselected-invalid.border.disabled") }
    /// Borde, con el cursor encima.
    public static var variantSelectorOptionUnselectedInvalidBorderHover: Color { Color("variant-selector-option.unselected-invalid.border.hover") }
    /// Anillo de foco del teclado, por fuera del borde.
    public static var variantSelectorOptionUnselectedInvalidFocusRing: Color { Color("variant-selector-option.unselected-invalid.focus-ring") }
    /// Texto de la opción, al pulsar.
    public static var variantSelectorOptionUnselectedInvalidTextActive: Color { Color("variant-selector-option.unselected-invalid.text.active") }
    /// Texto de la opción, en reposo.
    public static var variantSelectorOptionUnselectedInvalidTextDefault: Color { Color("variant-selector-option.unselected-invalid.text.default") }
    /// Texto de la opción, deshabilitada o agotada.
    public static var variantSelectorOptionUnselectedInvalidTextDisabled: Color { Color("variant-selector-option.unselected-invalid.text.disabled") }
    /// Texto de la opción, con el cursor encima.
    public static var variantSelectorOptionUnselectedInvalidTextHover: Color { Color("variant-selector-option.unselected-invalid.text.hover") }
    /// Fondo, al pulsar.
    public static var variantSelectorOptionUnselectedBgActive: Color { Color("variant-selector-option.unselected.bg.active") }
    /// Fondo, en reposo.
    public static var variantSelectorOptionUnselectedBgDefault: Color { Color("variant-selector-option.unselected.bg.default") }
    /// Fondo, deshabilitada o agotada.
    public static var variantSelectorOptionUnselectedBgDisabled: Color { Color("variant-selector-option.unselected.bg.disabled") }
    /// Fondo, con el cursor encima.
    public static var variantSelectorOptionUnselectedBgHover: Color { Color("variant-selector-option.unselected.bg.hover") }
    /// Borde, al pulsar.
    public static var variantSelectorOptionUnselectedBorderActive: Color { Color("variant-selector-option.unselected.border.active") }
    /// Borde, en reposo.
    public static var variantSelectorOptionUnselectedBorderDefault: Color { Color("variant-selector-option.unselected.border.default") }
    /// Borde, deshabilitada o agotada.
    public static var variantSelectorOptionUnselectedBorderDisabled: Color { Color("variant-selector-option.unselected.border.disabled") }
    /// Borde, con el cursor encima.
    public static var variantSelectorOptionUnselectedBorderHover: Color { Color("variant-selector-option.unselected.border.hover") }
    /// Anillo de foco del teclado, por fuera del borde.
    public static var variantSelectorOptionUnselectedFocusRing: Color { Color("variant-selector-option.unselected.focus-ring") }
    /// Texto de la opción, al pulsar.
    public static var variantSelectorOptionUnselectedTextActive: Color { Color("variant-selector-option.unselected.text.active") }
    /// Texto de la opción, en reposo.
    public static var variantSelectorOptionUnselectedTextDefault: Color { Color("variant-selector-option.unselected.text.default") }
    /// Texto de la opción, deshabilitada o agotada.
    public static var variantSelectorOptionUnselectedTextDisabled: Color { Color("variant-selector-option.unselected.text.disabled") }
    /// Texto de la opción, con el cursor encima.
    public static var variantSelectorOptionUnselectedTextHover: Color { Color("variant-selector-option.unselected.text.hover") }
    /// Texto de error.
    public static var variantSelectorErrorTextDefault: Color { Color("variant-selector.error.text.default") }
    /// Familia de la leyenda y de los textos.
    public static let variantSelectorFontFamily: [String] = ["Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif"]
    /// Separación entre las áreas de las muestras de color, en horizontal y en vertical.
    public static let variantSelectorGapSwatch: CGFloat = 4
    /// Separación entre opciones de texto, en horizontal y en vertical: con el mínimo de 48 de cada opción, las áreas de dos vecinas no se pisan.
    public static let variantSelectorGapText: CGFloat = 8
    /// Tamaño del texto de ayuda y del de error.
    public static let variantSelectorHelperFontSize: CGFloat = 12
    /// Peso del texto de ayuda y del de error.
    public static let variantSelectorHelperFontWeight: Font.Weight = .regular
    /// Texto de ayuda.
    public static var variantSelectorHelperTextDefault: Color { Color("variant-selector.helper.text.default") }
    /// Texto de ayuda de un grupo deshabilitado.
    public static var variantSelectorHelperTextDisabled: Color { Color("variant-selector.helper.text.disabled") }
    /// Tamaño de la leyenda y del nombre de la elegida.
    public static let variantSelectorLegendFontSize: CGFloat = 14
    /// Peso de la leyenda.
    public static let variantSelectorLegendFontWeight: Font.Weight = .regular
    /// Separación entre la leyenda y las opciones.
    public static let variantSelectorLegendGap: CGFloat = 8
    /// Leyenda.
    public static var variantSelectorLegendTextDefault: Color { Color("variant-selector.legend.text.default") }
    /// Leyenda de un grupo deshabilitado.
    public static var variantSelectorLegendTextDisabled: Color { Color("variant-selector.legend.text.disabled") }
    /// Interlineado de la leyenda y de los textos.
    public static let variantSelectorLineHeight: Double = 1.5
    /// Separación entre las opciones y el texto de ayuda o de error.
    public static let variantSelectorTextGap: CGFloat = 4
    /// Peso del nombre de la elegida: lo que cambia al elegir destaca sobre la pregunta.
    public static let variantSelectorValueFontWeight: Font.Weight = .semibold
    /// Separación entre «Talla:» y el nombre de la elegida.
    public static let variantSelectorValueGap: CGFloat = 4
    /// Nombre de la opción elegida, junto a la leyenda.
    public static var variantSelectorValueTextDefault: Color { Color("variant-selector.value.text.default") }
    /// Nombre de la elegida en un grupo deshabilitado.
    public static var variantSelectorValueTextDisabled: Color { Color("variant-selector.value.text.disabled") }
    public static let zIndex0: Double = 0
    public static let zIndex1000: Double = 1000
    public static let zIndex1100: Double = 1100
    public static let zIndex1300: Double = 1300
    public static let zIndex1400: Double = 1400
    public static let zIndex1500: Double = 1500
    public static let zIndex1700: Double = 1700
    public static let zIndex1800: Double = 1800
}
