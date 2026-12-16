// Generado por herramientas/tokens/generar.mjs desde fuente/tokens. No editar: se regenera con «npm run tokens».
// Colores: un getter que mira el tema del sistema (Coppel Light / Coppel Dark). Medidas: 1 px = 1 dp; letra, en sp.
// La familia tipográfica va como lista de nombres: el FontFamily de Compose necesita los ficheros de fuente de la app.
package com.coppel.dsdd.tokens

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.Easing
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.ReadOnlyComposable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

data class DsShadow(val offsetX: Dp, val offsetY: Dp, val blur: Dp, val spread: Dp, val color: Color, val inset: Boolean)

object DsTokens {
    /// La cabecera no lleva contorno.
    val AccordionItemBorderWidth = 0.dp
    /// Grosor del anillo de foco.
    val AccordionItemFocusRingWidth = 2.dp
    /// Familia del título.
    val AccordionItemFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Peso del título: el de los encabezados, 600.
    val AccordionItemFontWeight: FontWeight = FontWeight(600)
    /// Separación entre el título y el icono de desplegar.
    val AccordionItemGap = 8.dp
    val AccordionItemHeaderBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    val AccordionItemHeaderBgDefault: Color = Color(0x00000000)
    val AccordionItemHeaderBgDisabled: Color = Color(0x00000000)
    val AccordionItemHeaderBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    val AccordionItemHeaderBorderActive: Color = Color(0x00000000)
    val AccordionItemHeaderBorderDefault: Color = Color(0x00000000)
    val AccordionItemHeaderBorderDisabled: Color = Color(0x00000000)
    val AccordionItemHeaderBorderHover: Color = Color(0x00000000)
    /// Anillo de foco de teclado, por dentro de la cabecera.
    val AccordionItemHeaderFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val AccordionItemHeaderIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val AccordionItemHeaderIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val AccordionItemHeaderIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val AccordionItemHeaderIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val AccordionItemHeaderTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val AccordionItemHeaderTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val AccordionItemHeaderTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val AccordionItemHeaderTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Interlineado del título, que puede ocupar varias líneas.
    val AccordionItemLineHeight: Float = 1.3f
    /// Color del texto del panel: más claro que el título, para que se lean como dos niveles.
    val AccordionItemPanelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Color del texto del panel de una sección abierta y deshabilitada.
    val AccordionItemPanelTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Radio de las esquinas del sombreado y del anillo de foco de la cabecera.
    val AccordionItemRadius = 4.dp
    /// Tamaño del título.
    val AccordionItemSizeLgFontSize = 16.sp
    /// Tamaño del icono de desplegar.
    val AccordionItemSizeLgIconSize = 24.dp
    /// Alto mínimo de la cabecera: 48, el área táctil de Android.
    val AccordionItemSizeLgMinHeight = 48.dp
    /// Relleno a los lados de la cabecera y del panel.
    val AccordionItemSizeLgPaddingHorizontal = 16.dp
    /// Relleno arriba y abajo de la cabecera.
    val AccordionItemSizeLgPaddingVertical = 12.dp
    /// Relleno debajo del contenido del panel.
    val AccordionItemSizeLgPanelPaddingBottom = 16.dp
    /// Tamaño del título.
    val AccordionItemSizeMdFontSize = 16.sp
    /// Tamaño del icono de desplegar.
    val AccordionItemSizeMdIconSize = 20.dp
    /// Alto mínimo de la cabecera.
    val AccordionItemSizeMdMinHeight = 40.dp
    /// Relleno a los lados de la cabecera y del panel.
    val AccordionItemSizeMdPaddingHorizontal = 12.dp
    /// Relleno arriba y abajo de la cabecera.
    val AccordionItemSizeMdPaddingVertical = 8.dp
    /// Relleno debajo del contenido del panel.
    val AccordionItemSizeMdPanelPaddingBottom = 12.dp
    /// Tamaño del título.
    val AccordionItemSizeSmFontSize = 14.sp
    /// Tamaño del icono de desplegar.
    val AccordionItemSizeSmIconSize = 16.dp
    /// Alto mínimo de la cabecera.
    val AccordionItemSizeSmMinHeight = 32.dp
    /// Relleno a los lados de la cabecera y del panel.
    val AccordionItemSizeSmPaddingHorizontal = 8.dp
    /// Relleno arriba y abajo de la cabecera.
    val AccordionItemSizeSmPaddingVertical = 6.dp
    /// Relleno debajo del contenido del panel.
    val AccordionItemSizeSmPanelPaddingBottom = 8.dp
    /// Lo que tarda en abrirse o cerrarse el panel y en girar el icono. Con «reducir movimiento», nada se anima.
    val AccordionItemTransitionDurationMs: Int = 200
    /// Curva de esa transición.
    val AccordionItemTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Grosor del separador.
    val AccordionBorderWidth = 1.dp
    /// Separador. Decorativo: la estructura la dicen las cabeceras, nunca solo la línea.
    val AccordionBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Fondo pulsado.
    val ActionDangerBgActive: Color = Color(0xFF70150F)
    /// Fondo en reposo.
    val ActionDangerBgDefault: Color = Color(0xFFD43328)
    /// Fondo deshabilitado.
    val ActionDangerBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Fondo con el cursor encima.
    val ActionDangerBgHover: Color = Color(0xFFA1221A)
    /// Borde pulsado. Transparente: esta variante no lo pinta.
    val ActionDangerBorderActive: Color = Color(0x00000000)
    /// Borde en reposo. Transparente: esta variante no lo pinta.
    val ActionDangerBorderDefault: Color = Color(0x00000000)
    /// Borde deshabilitado. Transparente: esta variante no lo pinta.
    val ActionDangerBorderDisabled: Color = Color(0x00000000)
    /// Borde con el cursor encima. Transparente: esta variante no lo pinta.
    val ActionDangerBorderHover: Color = Color(0x00000000)
    /// Texto e icono pulsado.
    val ActionDangerTextActive: Color = Color(0xFFFFFFFF)
    /// Texto e icono en reposo.
    val ActionDangerTextDefault: Color = Color(0xFFFFFFFF)
    /// Texto e icono deshabilitado.
    val ActionDangerTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFFFFFFFF)
    /// Texto e icono con el cursor encima.
    val ActionDangerTextHover: Color = Color(0xFFFFFFFF)
    /// Fondo pulsado.
    val ActionInverseBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Fondo en reposo. Transparente: esta variante no lo pinta.
    val ActionInverseBgDefault: Color = Color(0x00000000)
    /// Fondo deshabilitado. Transparente: esta variante no lo pinta.
    val ActionInverseBgDisabled: Color = Color(0x00000000)
    /// Fondo con el cursor encima.
    val ActionInverseBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Borde pulsado.
    val ActionInverseBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Borde en reposo.
    val ActionInverseBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Borde deshabilitado.
    val ActionInverseBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA0A0A0) else Color(0xFF4A4A4A)
    /// Borde con el cursor encima.
    val ActionInverseBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Texto e icono pulsado.
    val ActionInverseTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Texto e icono en reposo.
    val ActionInverseTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Texto e icono deshabilitado.
    val ActionInverseTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    /// Texto e icono con el cursor encima.
    val ActionInverseTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Fondo pulsado.
    val ActionNeutralBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Fondo en reposo. Transparente: esta variante no lo pinta.
    val ActionNeutralBgDefault: Color = Color(0x00000000)
    /// Fondo deshabilitado. Transparente: esta variante no lo pinta.
    val ActionNeutralBgDisabled: Color = Color(0x00000000)
    /// Fondo con el cursor encima.
    val ActionNeutralBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFE3E3E3)
    /// Borde pulsado.
    val ActionNeutralBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Borde en reposo.
    val ActionNeutralBorderDefault: Color = Color(0xFF8C8C8C)
    /// Borde deshabilitado.
    val ActionNeutralBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Borde con el cursor encima.
    val ActionNeutralBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA0A0A0) else Color(0xFF6B6B6B)
    /// Texto e icono pulsado.
    val ActionNeutralTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF4A4A4A)
    /// Texto e icono en reposo.
    val ActionNeutralTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF4A4A4A)
    /// Texto e icono deshabilitado.
    val ActionNeutralTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Texto e icono con el cursor encima.
    val ActionNeutralTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF4A4A4A)
    /// Fondo pulsado.
    val ActionPrimaryBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1430A9) else Color(0xFF102375)
    /// Fondo en reposo.
    val ActionPrimaryBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4866EA) else Color(0xFF1C42E8)
    /// Fondo deshabilitado.
    val ActionPrimaryBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Fondo con el cursor encima.
    val ActionPrimaryBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1C42E8) else Color(0xFF1430A9)
    /// Borde pulsado. Transparente: esta variante no lo pinta.
    val ActionPrimaryBorderActive: Color = Color(0x00000000)
    /// Borde en reposo. Transparente: esta variante no lo pinta.
    val ActionPrimaryBorderDefault: Color = Color(0x00000000)
    /// Borde deshabilitado. Transparente: esta variante no lo pinta.
    val ActionPrimaryBorderDisabled: Color = Color(0x00000000)
    /// Borde con el cursor encima. Transparente: esta variante no lo pinta.
    val ActionPrimaryBorderHover: Color = Color(0x00000000)
    /// Texto e icono pulsado.
    val ActionPrimaryTextActive: Color = Color(0xFFFFFFFF)
    /// Texto e icono en reposo.
    val ActionPrimaryTextDefault: Color = Color(0xFFFFFFFF)
    /// Texto e icono deshabilitado.
    val ActionPrimaryTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFFFFFFFF)
    /// Texto e icono con el cursor encima.
    val ActionPrimaryTextHover: Color = Color(0xFFFFFFFF)
    /// Fondo pulsado.
    val ActionSecondaryBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    /// Fondo en reposo. Transparente: esta variante no lo pinta.
    val ActionSecondaryBgDefault: Color = Color(0x00000000)
    /// Fondo deshabilitado. Transparente: esta variante no lo pinta.
    val ActionSecondaryBgDisabled: Color = Color(0x00000000)
    /// Fondo con el cursor encima.
    val ActionSecondaryBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    /// Borde pulsado.
    val ActionSecondaryBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF102375)
    /// Borde en reposo.
    val ActionSecondaryBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Borde deshabilitado.
    val ActionSecondaryBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Borde con el cursor encima.
    val ActionSecondaryBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Texto e icono pulsado.
    val ActionSecondaryTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFEBEEF9) else Color(0xFF102375)
    /// Texto e icono en reposo.
    val ActionSecondaryTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1C42E8)
    /// Texto e icono deshabilitado.
    val ActionSecondaryTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Texto e icono con el cursor encima.
    val ActionSecondaryTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF1430A9)
    /// Fondo pulsado. Transparente: esta variante no lo pinta.
    val ActionTertiaryBgActive: Color = Color(0x00000000)
    /// Fondo en reposo. Transparente: esta variante no lo pinta.
    val ActionTertiaryBgDefault: Color = Color(0x00000000)
    /// Fondo deshabilitado. Transparente: esta variante no lo pinta.
    val ActionTertiaryBgDisabled: Color = Color(0x00000000)
    /// Fondo con el cursor encima. Transparente: esta variante no lo pinta.
    val ActionTertiaryBgHover: Color = Color(0x00000000)
    /// Borde pulsado. Transparente: esta variante no lo pinta.
    val ActionTertiaryBorderActive: Color = Color(0x00000000)
    /// Borde en reposo. Transparente: esta variante no lo pinta.
    val ActionTertiaryBorderDefault: Color = Color(0x00000000)
    /// Borde deshabilitado. Transparente: esta variante no lo pinta.
    val ActionTertiaryBorderDisabled: Color = Color(0x00000000)
    /// Borde con el cursor encima. Transparente: esta variante no lo pinta.
    val ActionTertiaryBorderHover: Color = Color(0x00000000)
    /// Texto e icono pulsado.
    val ActionTertiaryTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFEBEEF9) else Color(0xFF102375)
    /// Texto e icono en reposo.
    val ActionTertiaryTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1C42E8)
    /// Texto e icono deshabilitado.
    val ActionTertiaryTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Texto e icono con el cursor encima.
    val ActionTertiaryTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF1430A9)
    /// Grosor del borde.
    val AlertBorderWidth = 1.dp
    /// Separación entre título, mensaje y enlace.
    val AlertContentGap = 4.dp
    /// Lo que baja el mensaje para alinear su primera línea con el icono.
    val AlertContentOffset = 2.dp
    /// Fondo.
    val AlertErrorBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Borde.
    val AlertErrorBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF7269) else Color(0xFFFF594D)
    /// Icono del estado.
    val AlertErrorIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF8E85) else Color(0xFFD43328)
    /// Mensaje.
    val AlertErrorTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Familia del mensaje y del enlace.
    val AlertFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Tamaño del mensaje y del enlace.
    val AlertFontSize = 14.sp
    /// Peso del mensaje y del enlace.
    val AlertFontWeight: FontWeight = FontWeight(600)
    /// Separación entre icono, mensaje y cerrar.
    val AlertGap = 8.dp
    /// Tamaño del icono del estado.
    val AlertIconSize = 24.dp
    /// Fondo.
    val AlertInfoBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Borde.
    val AlertInfoBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1CA8F7) else Color(0xFF0594E8)
    /// Icono del estado.
    val AlertInfoIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6AC2F6) else Color(0xFF0778BB)
    /// Mensaje.
    val AlertInfoTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Interlineado del mensaje y del enlace.
    val AlertLineHeight: Float = 1.5f
    /// Ancho máximo: por encima, las líneas son demasiado largas para leerse bien.
    val AlertMaxWidth = 640.dp
    /// Ancho mínimo: por debajo, el texto se parte demasiado.
    val AlertMinWidth = 288.dp
    /// Relleno a izquierda y derecha.
    val AlertPaddingHorizontal = 16.dp
    /// Relleno arriba y abajo.
    val AlertPaddingVertical = 12.dp
    /// Radio de las esquinas.
    val AlertRadius = 8.dp
    /// Fondo.
    val AlertSuccessBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Borde.
    val AlertSuccessBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF25E970) else Color(0xFF0ABF4F)
    /// Icono del estado.
    val AlertSuccessIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6DE99C) else Color(0xFF079E41)
    /// Mensaje.
    val AlertSuccessTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Familia del título.
    val AlertTitleFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Tamaño del título.
    val AlertTitleFontSize = 16.sp
    /// Peso del título. En Sharp Sans, el 700 pinta el 89 % de la tinta del título original (Poppins 700) a 16 px.
    val AlertTitleFontWeight: FontWeight = FontWeight(700)
    /// Interlineado del título.
    val AlertTitleLineHeight: Float = 1.3f
    /// Título.
    val AlertTitleTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Fondo.
    val AlertWarningBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Borde.
    val AlertWarningBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAE43) else Color(0xFFF3971B)
    /// Icono del estado.
    val AlertWarningIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFC06B) else Color(0xFFCA7B12)
    /// Mensaje.
    val AlertWarningTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val Alpha50: Float = 0.5f
    /// Fondo de la franja al pulsar (solo con enlace).
    val AnnouncementBarBrandBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1430A9) else Color(0xFF102375)
    /// Fondo de la franja en reposo.
    val AnnouncementBarBrandBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4866EA) else Color(0xFF1C42E8)
    /// Fondo de la franja con el cursor encima (solo con enlace).
    val AnnouncementBarBrandBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1C42E8) else Color(0xFF1430A9)
    /// Anillo de foco de teclado, por dentro de la franja y del color del texto: 7,01:1 sobre el fondo en Coppel Light y 4,81:1 en Coppel Dark. Va por dentro porque la franja ocupa todo el ancho y uno por fuera se cortaría en los bordes de la pantalla; por eso se mide contra el fondo de la franja y no contra la página (sondas/contraste.py).
    val AnnouncementBarBrandFocusRingInset: Color = Color(0xFFFFFFFF)
    /// Mensaje, etiqueta del enlace e icono al pulsar (solo con enlace).
    val AnnouncementBarBrandTextActive: Color = Color(0xFFFFFFFF)
    /// Mensaje, etiqueta del enlace e icono en reposo.
    val AnnouncementBarBrandTextDefault: Color = Color(0xFFFFFFFF)
    /// Mensaje, etiqueta del enlace e icono con el cursor encima (solo con enlace).
    val AnnouncementBarBrandTextHover: Color = Color(0xFFFFFFFF)
    /// Distancia del anillo al borde de la franja, hacia dentro.
    val AnnouncementBarFocusRingOffset = 2.dp
    /// Grosor del anillo de foco.
    val AnnouncementBarFocusRingWidth = 2.dp
    /// Familia del mensaje y de la etiqueta.
    val AnnouncementBarFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Tamaño del mensaje y de la etiqueta.
    val AnnouncementBarFontSize = 14.sp
    /// Peso del mensaje.
    val AnnouncementBarFontWeight: FontWeight = FontWeight(400)
    /// Separación entre el mensaje y la etiqueta del enlace.
    val AnnouncementBarGap = 8.dp
    /// Tamaño del icono chevron-right.
    val AnnouncementBarIconSize = 16.dp
    /// Interlineado del mensaje y de la etiqueta.
    val AnnouncementBarLineHeight: Float = 1.5f
    /// Separación entre la etiqueta del enlace y su icono.
    val AnnouncementBarLinkGap = 4.dp
    /// Peso de la etiqueta del enlace.
    val AnnouncementBarLinkFontWeight: FontWeight = FontWeight(600)
    /// Alto mínimo de la franja: crece si el texto pasa a dos líneas.
    val AnnouncementBarMinHeight = 48.dp
    /// Relleno a izquierda y derecha.
    val AnnouncementBarPaddingHorizontal = 16.dp
    /// Relleno arriba y abajo, para cuando el texto ocupa dos líneas.
    val AnnouncementBarPaddingVertical = 8.dp
    /// Fondo de la franja al pulsar (solo con enlace).
    val AnnouncementBarPromotionBgActive: Color = Color(0xFF70150F)
    /// Fondo de la franja en reposo.
    val AnnouncementBarPromotionBgDefault: Color = Color(0xFFD43328)
    /// Fondo de la franja con el cursor encima (solo con enlace).
    val AnnouncementBarPromotionBgHover: Color = Color(0xFFA1221A)
    /// Anillo de foco de teclado, por dentro de la franja y del color del texto: 4,88:1 sobre el fondo en los dos temas. Va por dentro porque la franja ocupa todo el ancho y uno por fuera se cortaría en los bordes de la pantalla; por eso se mide contra el fondo de la franja y no contra la página (sondas/contraste.py).
    val AnnouncementBarPromotionFocusRingInset: Color = Color(0xFFFFFFFF)
    /// Mensaje, etiqueta del enlace e icono al pulsar (solo con enlace).
    val AnnouncementBarPromotionTextActive: Color = Color(0xFFFFFFFF)
    /// Mensaje, etiqueta del enlace e icono en reposo.
    val AnnouncementBarPromotionTextDefault: Color = Color(0xFFFFFFFF)
    /// Mensaje, etiqueta del enlace e icono con el cursor encima (solo con enlace).
    val AnnouncementBarPromotionTextHover: Color = Color(0xFFFFFFFF)
    /// Duración del cambio de fondo al pasar el cursor o pulsar.
    val AnnouncementBarTransitionDurationMs: Int = 100
    /// Curva del cambio de fondo.
    val AnnouncementBarTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Fondo neutro: el mismo para todas las personas. Sin color por persona.
    val AvatarBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFC9C9C9)
    /// Familia de las iniciales.
    val AvatarFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Peso de las iniciales: 600, para que dos letras pequeñas se lean.
    val AvatarFontWeight: FontWeight = FontWeight(600)
    /// Color del icono: 3:1 sobre avatar.bg.default en los dos temas.
    val AvatarIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Interlineado de las iniciales: una sola línea.
    val AvatarLineHeight: Float = 1.3f
    /// El Avatar es un círculo.
    val AvatarRadius = 999.dp
    /// Lado del círculo en la cabecera de una cuenta.
    val AvatarSizeLgBox = 48.dp
    /// Tamaño de las iniciales.
    val AvatarSizeLgFontSize = 16.sp
    /// Lado del icono.
    val AvatarSizeLgIconSize = 24.dp
    /// Lado del punto de disponibilidad, sin el aro.
    val AvatarSizeLgStatusSize = 12.dp
    /// Lado del círculo en una fila de lista. Por defecto.
    val AvatarSizeMdBox = 40.dp
    /// Tamaño de las iniciales.
    val AvatarSizeMdFontSize = 14.sp
    /// Lado del icono.
    val AvatarSizeMdIconSize = 20.dp
    /// Lado del punto de disponibilidad, sin el aro.
    val AvatarSizeMdStatusSize = 10.dp
    /// Lado del círculo en una línea de texto o en un comentario.
    val AvatarSizeSmBox = 32.dp
    /// Tamaño de las iniciales.
    val AvatarSizeSmFontSize = 12.sp
    /// Lado del icono.
    val AvatarSizeSmIconSize = 16.dp
    /// Lado del punto de disponibilidad, sin el aro.
    val AvatarSizeSmStatusSize = 8.dp
    /// Disponible: 3:1 sobre el aro en los dos temas.
    val AvatarStatusAvailableBg: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6DE99C) else Color(0xFF079E41)
    /// Grosor del contorno del punto vacío.
    val AvatarStatusBorderWidth = 2.dp
    /// Sin actividad: el punto va vacío, para que no dependa solo del color.
    val AvatarStatusInactiveBg: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Contorno del punto vacío: 3:1 sobre su relleno y sobre el aro.
    val AvatarStatusInactiveBorder: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    /// Aro que separa el punto del círculo y de la foto: el color de la superficie de una tarjeta o una lista.
    val AvatarStatusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Grosor del aro.
    val AvatarStatusRingWidth = 2.dp
    /// No disponible: 3:1 sobre el aro en los dos temas.
    val AvatarStatusUnavailableBg: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF8E85) else Color(0xFFD43328)
    /// Color de las iniciales: 4,5:1 sobre avatar.bg.default en los dos temas.
    val AvatarTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Fondo.
    val BadgeErrorBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF3D0804) else Color(0xFFFFEBEA)
    /// Icono, del color de la etiqueta.
    val BadgeErrorIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// Etiqueta.
    val BadgeErrorTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// Familia de la etiqueta.
    val BadgeFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Tamaño de la etiqueta.
    val BadgeFontSize = 12.sp
    /// Peso de la etiqueta: 600, como las etiquetas del sistema.
    val BadgeFontWeight: FontWeight = FontWeight(600)
    /// Separación entre el icono y la etiqueta.
    val BadgeGap = 4.dp
    /// Tamaño del icono.
    val BadgeIconSize = 14.dp
    /// Fondo.
    val BadgeInfoBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF042437) else Color(0xFFEEF8FE)
    /// Icono, del color de la etiqueta.
    val BadgeInfoIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF96D7FD) else Color(0xFF075E8F)
    /// Etiqueta.
    val BadgeInfoTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF96D7FD) else Color(0xFF075E8F)
    /// Interlineado de la etiqueta.
    val BadgeLineHeight: Float = 1.3f
    /// Fondo.
    val BadgeNeutralBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFE3E3E3)
    /// Icono, del color de la etiqueta.
    val BadgeNeutralIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Etiqueta.
    val BadgeNeutralTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Relleno a izquierda y derecha.
    val BadgePaddingHorizontal = 8.dp
    /// Relleno arriba y abajo.
    val BadgePaddingVertical = 4.dp
    /// Icono: el del tono, el mismo que con caja.
    val BadgePlainErrorIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// Etiqueta: el texto del cuerpo, no el del tono.
    val BadgePlainErrorTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Icono: el del tono, el mismo que con caja.
    val BadgePlainInfoIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF96D7FD) else Color(0xFF075E8F)
    /// Etiqueta: el texto del cuerpo, no el del tono.
    val BadgePlainInfoTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Icono: el del tono, el mismo que con caja.
    val BadgePlainNeutralIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Etiqueta: el texto del cuerpo, no el del tono.
    val BadgePlainNeutralTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Relleno a izquierda y derecha: ninguno, para que el icono se alinee con el texto de al lado. Arriba y abajo, badge.padding-vertical, como con caja: así miden lo mismo en una fila.
    val BadgePlainPaddingHorizontal = 0.dp
    /// Icono: el del tono, el mismo que con caja.
    val BadgePlainSuccessIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1EDBE) else Color(0xFF037F32)
    /// Etiqueta: el texto del cuerpo, no el del tono.
    val BadgePlainSuccessTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Icono: el del tono, el mismo que con caja.
    val BadgePlainWarningIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFD399) else Color(0xFF9D5F0C)
    /// Etiqueta: el texto del cuerpo, no el del tono.
    val BadgePlainWarningTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Fondo.
    val BadgePromotionBgDefault: Color = Color(0xFFD43328)
    /// Icono, del color de la etiqueta.
    val BadgePromotionIconDefault: Color = Color(0xFFFFFFFF)
    /// Etiqueta.
    val BadgePromotionTextDefault: Color = Color(0xFFFFFFFF)
    /// Esquinas pequeñas: lo que no se pulsa no lleva forma de píldora.
    val BadgeRadius = 4.dp
    /// Fondo.
    val BadgeSuccessBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF013214) else Color(0xFFE5FAED)
    /// Icono, del color de la etiqueta.
    val BadgeSuccessIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1EDBE) else Color(0xFF037F32)
    /// Etiqueta.
    val BadgeSuccessTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1EDBE) else Color(0xFF037F32)
    /// Fondo.
    val BadgeWarningBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF442804) else Color(0xFFFFF6EB)
    /// Icono, del color de la etiqueta.
    val BadgeWarningIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFD399) else Color(0xFF9D5F0C)
    /// Etiqueta.
    val BadgeWarningTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFD399) else Color(0xFF9D5F0C)
    /// Grosor de borde de 1 px
    val BorderWidth1 = 1.dp
    /// Grosor de borde de 2 px
    val BorderWidth2 = 2.dp
    /// Grosor de borde de 3 px
    val BorderWidth3 = 3.dp
    /// Grosor de borde de 0 px
    val BorderWidthNone = 0.dp
    /// Borde de máximo contraste con la superficie
    val BorderContrast: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    /// Borde de máximo contraste sobre una superficie invertida
    val BorderContrastInverse: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFC9C9C9)
    /// Borde de campos y controles: 3,36:1 sobre blanco, por encima del 3:1 de WCAG 1.4.11.
    val BorderDefault: Color = Color(0xFF8C8C8C)
    /// Borde deshabilitado
    val BorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Borde de una opción seleccionada.
    val BorderSelected: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Borde en active
    val BorderStatesActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    /// Borde de error profundo
    val BorderStatesErrorDeep: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// Borde de error
    val BorderStatesErrorDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF7269) else Color(0xFFFF594D)
    /// Borde de error suave
    val BorderStatesErrorSoft: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF594D) else Color(0xFFFF8E85)
    /// Borde en hover
    val BorderStatesHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Borde informativo profundo
    val BorderStatesInformationDeep: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF96D7FD) else Color(0xFF075E8F)
    /// Borde informativo
    val BorderStatesInformationDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1CA8F7) else Color(0xFF0594E8)
    /// Borde informativo suave
    val BorderStatesInformationSoft: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0594E8) else Color(0xFF6AC2F6)
    /// Borde de éxito profundo
    val BorderStatesSuccessDeep: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1EDBE) else Color(0xFF037F32)
    /// Borde de éxito
    val BorderStatesSuccessDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF25E970) else Color(0xFF0ABF4F)
    /// Borde de éxito suave
    val BorderStatesSuccessSoft: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0ABF4F) else Color(0xFF6DE99C)
    /// Borde de advertencia profundo
    val BorderStatesWarningDeep: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFD399) else Color(0xFF9D5F0C)
    /// Borde de advertencia
    val BorderStatesWarningDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAE43) else Color(0xFFF3971B)
    /// Borde de advertencia suave
    val BorderStatesWarningSoft: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFF3971B) else Color(0xFFFFC06B)
    /// Divisores y bordes de tarjeta (decorativos).
    val BorderSubtle: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val BottomNavItemFocusRingOffset = 2.dp
    val BottomNavItemFocusRingWidth = 2.dp
    val BottomNavItemFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Tamaño de la etiqueta.
    val BottomNavItemFontSize = 12.sp
    /// Peso de la etiqueta de un destino sin elegir.
    val BottomNavItemFontWeight: FontWeight = FontWeight(400)
    /// Del indicador a la etiqueta.
    val BottomNavItemGap = 4.dp
    /// Tamaño del icono.
    val BottomNavItemIconSize = 24.dp
    /// Alto del indicador.
    val BottomNavItemIndicatorHeight = 32.dp
    /// Ancho del indicador.
    val BottomNavItemIndicatorWidth = 56.dp
    val BottomNavItemLineHeight: Float = 1.3f
    /// De la etiqueta al borde de abajo de la barra, antes de la zona segura del sistema.
    val BottomNavItemPaddingBottom = 16.dp
    /// Margen a cada lado de la etiqueta, dentro de su columna.
    val BottomNavItemPaddingHorizontal = 4.dp
    /// Del borde de arriba de la barra al indicador.
    val BottomNavItemPaddingTop = 12.dp
    /// Radio del indicador: una píldora.
    val BottomNavItemRadius = 999.dp
    /// Peso de la etiqueta del destino elegido: la señal que no depende del color.
    val BottomNavItemSelectedFontWeight: FontWeight = FontWeight(600)
    /// Anillo de foco de teclado, alrededor del destino.
    val BottomNavItemSelectedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val BottomNavItemSelectedIndicatorBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    val BottomNavItemSelectedIndicatorBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF060A1E) else Color(0xFFCAD2F3)
    val BottomNavItemSelectedIndicatorBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF060A1E) else Color(0xFFCAD2F3)
    val BottomNavItemSelectedIndicatorIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFEBEEF9) else Color(0xFF102375)
    val BottomNavItemSelectedIndicatorIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1C42E8)
    val BottomNavItemSelectedIndicatorIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF1430A9)
    val BottomNavItemSelectedLabelTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFEBEEF9) else Color(0xFF102375)
    val BottomNavItemSelectedLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1C42E8)
    val BottomNavItemSelectedLabelTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF1430A9)
    /// Lo que tarda el indicador en aparecer al elegir el destino.
    val BottomNavItemTransitionDurationMs: Int = 100
    val BottomNavItemTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Anillo de foco de teclado, alrededor del destino.
    val BottomNavItemUnselectedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val BottomNavItemUnselectedIndicatorBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    val BottomNavItemUnselectedIndicatorBgDefault: Color = Color(0x00000000)
    val BottomNavItemUnselectedIndicatorBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFE3E3E3)
    val BottomNavItemUnselectedIndicatorIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val BottomNavItemUnselectedIndicatorIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val BottomNavItemUnselectedIndicatorIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val BottomNavItemUnselectedLabelTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val BottomNavItemUnselectedLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val BottomNavItemUnselectedLabelTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Fondo de la barra, el de una superficie elevada: en Coppel Dark se separa del fondo de la pantalla.
    val BottomNavBg: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// La línea divisoria de arriba, que separa la barra del contenido que pasa por debajo. Decorativa.
    val BottomNavBorder: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Grosor de la línea divisoria.
    val BottomNavBorderWidth = 1.dp
    /// Separación entre los Button de las acciones, como en el Modal.
    val BottomSheetActionsGap = 12.dp
    /// Fondo de la hoja.
    val BottomSheetBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Grosor del borde de la hoja.
    val BottomSheetBorderWidth = 1.dp
    /// Borde de la hoja. En Coppel Dark es lo que la separa del velo: la hoja da 1,43:1 contra el fondo velado y el borde, 5,78:1.
    val BottomSheetBorderDefault: Color = Color(0xFF8C8C8C)
    /// Separación entre la cabecera, el contenido y las acciones.
    val BottomSheetGap = 16.dp
    /// Separación entre el asa y la cabecera.
    val BottomSheetHandleGap = 8.dp
    /// Color del asa: 3,36:1 sobre la hoja en Coppel Light y 4,04:1 en Coppel Dark.
    val BottomSheetHandleBgDefault: Color = Color(0xFF8C8C8C)
    /// Alto del asa.
    val BottomSheetHandleHeight = 4.dp
    /// Radio del asa: extremos redondos.
    val BottomSheetHandleRadius = 999.dp
    /// Ancho del asa.
    val BottomSheetHandleWidth = 32.dp
    /// Separación entre el título y cerrar.
    val BottomSheetHeaderGap = 12.dp
    /// Orden de apilado de la hoja, encima del velo.
    val BottomSheetLayer: Float = 1400f
    /// Ancho máximo de la hoja: con el teléfono en horizontal queda centrada.
    val BottomSheetMaxWidth = 640.dp
    /// Relleno de abajo, que se suma a la zona segura del sistema.
    val BottomSheetPaddingBottom = 24.dp
    /// Relleno a izquierda y derecha.
    val BottomSheetPaddingHorizontal = 16.dp
    /// Relleno de arriba, encima del asa.
    val BottomSheetPaddingTop = 8.dp
    /// Relleno de arriba cuando la hoja no lleva asa: el mismo que abajo.
    val BottomSheetPaddingTopWithoutHandle = 24.dp
    /// Radio de las dos esquinas de arriba de la hoja; las de abajo van a escuadra.
    val BottomSheetRadius = 16.dp
    /// Color del velo.
    val BottomSheetScrimBgDefault: Color = Color(0x80000000)
    /// Orden de apilado del velo.
    val BottomSheetScrimLayer: Float = 1300f
    /// Sombra de la hoja sobre el velo.
    val BottomSheetShadow: List<DsShadow> = listOf(DsShadow(0.dp, 16.dp, 32.dp, 0.dp, Color(0x4D000000), false))
    /// Color del título.
    val BottomSheetTitleTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Estilo del título: subheader 1, el del título del Modal.
    val BottomSheetTitleTypography: TextStyle = TextStyle(fontSize = 20.sp, fontWeight = FontWeight(600), lineHeight = 26.sp, letterSpacing = 0.sp)
    /// Distancia mínima de la hoja al borde de arriba de la pantalla cuando el contenido la llena: lo de detrás se sigue viendo.
    val BottomSheetTopMargin = 56.dp
    /// Duración de la entrada y la salida: la hoja recorre más pantalla que la caja del Modal.
    val BottomSheetTransitionDurationMs: Int = 300
    /// Curva de entrada.
    val BottomSheetTransitionEasingEnter: Easing = CubicBezierEasing(0f, 0f, 0.58f, 1f)
    /// Curva de salida.
    val BottomSheetTransitionEasingExit: Easing = CubicBezierEasing(0.42f, 0f, 1f, 1f)
    /// Texto de la página actual.
    val BreadcrumbCurrentTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Familia del texto de la página actual.
    val BreadcrumbFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Peso de la página actual: 400, frente al 600 de los Links.
    val BreadcrumbFontWeight: FontWeight = FontWeight(400)
    /// Separación entre un nivel y su separador, y entre filas si los niveles pasan a otra línea.
    val BreadcrumbGap = 4.dp
    /// Interlineado de la página actual, igual que el de los Links.
    val BreadcrumbLineHeight: Float = 1.5f
    /// Color del separador.
    val BreadcrumbSeparatorIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Tamaño del texto de la página actual.
    val BreadcrumbSizeLgFontSize = 16.sp
    /// Tamaño del separador.
    val BreadcrumbSizeLgSeparatorSize = 20.dp
    /// Tamaño del texto de la página actual.
    val BreadcrumbSizeMdFontSize = 14.sp
    /// Tamaño del separador.
    val BreadcrumbSizeMdSeparatorSize = 16.dp
    /// Tamaño del texto de la página actual.
    val BreadcrumbSizeSmFontSize = 12.sp
    /// Tamaño del separador.
    val BreadcrumbSizeSmSeparatorSize = 14.dp
    val Breakpoint2xl = 1536.dp
    val BreakpointLg = 1024.dp
    val BreakpointMd = 768.dp
    val BreakpointSm = 640.dp
    val BreakpointXl = 1280.dp
    /// Grosor del borde. Las variantes sin borde lo pintan transparente: todas miden lo mismo.
    val ButtonBorderWidth = 1.dp
    /// Fondo pulsado.
    val ButtonDangerBgActive: Color = Color(0xFF70150F)
    /// Fondo en reposo.
    val ButtonDangerBgDefault: Color = Color(0xFFD43328)
    /// Fondo deshabilitado.
    val ButtonDangerBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Fondo con el cursor encima.
    val ButtonDangerBgHover: Color = Color(0xFFA1221A)
    /// Borde pulsado.
    val ButtonDangerBorderActive: Color = Color(0x00000000)
    /// Borde en reposo.
    val ButtonDangerBorderDefault: Color = Color(0x00000000)
    /// Borde deshabilitado.
    val ButtonDangerBorderDisabled: Color = Color(0x00000000)
    /// Borde con el cursor encima.
    val ButtonDangerBorderHover: Color = Color(0x00000000)
    /// Color del anillo de foco.
    val ButtonDangerFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF7269) else Color(0xFFA1221A)
    /// Texto e icono pulsado.
    val ButtonDangerTextActive: Color = Color(0xFFFFFFFF)
    /// Texto e icono en reposo.
    val ButtonDangerTextDefault: Color = Color(0xFFFFFFFF)
    /// Texto e icono deshabilitado.
    val ButtonDangerTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFFFFFFFF)
    /// Texto e icono con el cursor encima.
    val ButtonDangerTextHover: Color = Color(0xFFFFFFFF)
    /// Separación entre el botón y su anillo.
    val ButtonFocusRingOffset = 2.dp
    /// Grosor del anillo de foco.
    val ButtonFocusRingWidth = 2.dp
    /// Familia del texto.
    val ButtonFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Peso del texto.
    val ButtonFontWeight: FontWeight = FontWeight(600)
    /// Interlineado del texto.
    val ButtonLineHeight: Float = 1.3f
    /// Fondo pulsado.
    val ButtonPrimaryBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1430A9) else Color(0xFF102375)
    /// Fondo en reposo.
    val ButtonPrimaryBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4866EA) else Color(0xFF1C42E8)
    /// Fondo deshabilitado.
    val ButtonPrimaryBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Fondo con el cursor encima.
    val ButtonPrimaryBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1C42E8) else Color(0xFF1430A9)
    /// Borde pulsado.
    val ButtonPrimaryBorderActive: Color = Color(0x00000000)
    /// Borde en reposo.
    val ButtonPrimaryBorderDefault: Color = Color(0x00000000)
    /// Borde deshabilitado.
    val ButtonPrimaryBorderDisabled: Color = Color(0x00000000)
    /// Borde con el cursor encima.
    val ButtonPrimaryBorderHover: Color = Color(0x00000000)
    /// Color del anillo de foco.
    val ButtonPrimaryFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Texto e icono pulsado.
    val ButtonPrimaryTextActive: Color = Color(0xFFFFFFFF)
    /// Texto e icono en reposo.
    val ButtonPrimaryTextDefault: Color = Color(0xFFFFFFFF)
    /// Texto e icono deshabilitado.
    val ButtonPrimaryTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFFFFFFFF)
    /// Texto e icono con el cursor encima.
    val ButtonPrimaryTextHover: Color = Color(0xFFFFFFFF)
    /// Esquinas: forma de píldora en los tres tamaños.
    val ButtonRadius = 999.dp
    /// Fondo pulsado.
    val ButtonSecondaryInverseBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Fondo en reposo.
    val ButtonSecondaryInverseBgDefault: Color = Color(0x00000000)
    /// Fondo deshabilitado.
    val ButtonSecondaryInverseBgDisabled: Color = Color(0x00000000)
    /// Fondo con el cursor encima.
    val ButtonSecondaryInverseBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Borde pulsado.
    val ButtonSecondaryInverseBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Borde en reposo.
    val ButtonSecondaryInverseBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Borde deshabilitado.
    val ButtonSecondaryInverseBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA0A0A0) else Color(0xFF4A4A4A)
    /// Borde con el cursor encima.
    val ButtonSecondaryInverseBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Color del anillo de foco.
    val ButtonSecondaryInverseFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1C42E8) else Color(0xFF758BEC)
    /// Texto e icono pulsado.
    val ButtonSecondaryInverseTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Texto e icono en reposo.
    val ButtonSecondaryInverseTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Texto e icono deshabilitado.
    val ButtonSecondaryInverseTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    /// Texto e icono con el cursor encima.
    val ButtonSecondaryInverseTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Fondo pulsado.
    val ButtonSecondaryNeutralBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Fondo en reposo.
    val ButtonSecondaryNeutralBgDefault: Color = Color(0x00000000)
    /// Fondo deshabilitado.
    val ButtonSecondaryNeutralBgDisabled: Color = Color(0x00000000)
    /// Fondo con el cursor encima.
    val ButtonSecondaryNeutralBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFE3E3E3)
    /// Borde pulsado.
    val ButtonSecondaryNeutralBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Borde en reposo.
    val ButtonSecondaryNeutralBorderDefault: Color = Color(0xFF8C8C8C)
    /// Borde deshabilitado.
    val ButtonSecondaryNeutralBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Borde con el cursor encima.
    val ButtonSecondaryNeutralBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA0A0A0) else Color(0xFF6B6B6B)
    /// Color del anillo de foco.
    val ButtonSecondaryNeutralFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF6B6B6B)
    /// Texto e icono pulsado.
    val ButtonSecondaryNeutralTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF4A4A4A)
    /// Texto e icono en reposo.
    val ButtonSecondaryNeutralTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF4A4A4A)
    /// Texto e icono deshabilitado.
    val ButtonSecondaryNeutralTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Texto e icono con el cursor encima.
    val ButtonSecondaryNeutralTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF4A4A4A)
    /// Fondo pulsado.
    val ButtonSecondaryBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    /// Fondo en reposo.
    val ButtonSecondaryBgDefault: Color = Color(0x00000000)
    /// Fondo deshabilitado.
    val ButtonSecondaryBgDisabled: Color = Color(0x00000000)
    /// Fondo con el cursor encima.
    val ButtonSecondaryBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    /// Borde pulsado.
    val ButtonSecondaryBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF102375)
    /// Borde en reposo.
    val ButtonSecondaryBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Borde deshabilitado.
    val ButtonSecondaryBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Borde con el cursor encima.
    val ButtonSecondaryBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Color del anillo de foco.
    val ButtonSecondaryFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Texto e icono pulsado.
    val ButtonSecondaryTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFEBEEF9) else Color(0xFF102375)
    /// Texto e icono en reposo.
    val ButtonSecondaryTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1C42E8)
    /// Texto e icono deshabilitado.
    val ButtonSecondaryTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Texto e icono con el cursor encima.
    val ButtonSecondaryTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF1430A9)
    /// Tamaño del texto.
    val ButtonSizeLgFontSize = 14.sp
    /// Separación entre icono y texto.
    val ButtonSizeLgGap = 8.dp
    /// Alto del botón.
    val ButtonSizeLgHeight = 48.dp
    /// Tamaño del icono y del indicador de carga. Igual que el md: el icono no pasa del alto de línea de la etiqueta.
    val ButtonSizeLgIconSize = 16.dp
    /// Relleno a izquierda y derecha.
    val ButtonSizeLgPaddingHorizontal = 24.dp
    /// Tamaño del texto.
    val ButtonSizeMdFontSize = 14.sp
    /// Separación entre icono y texto.
    val ButtonSizeMdGap = 8.dp
    /// Alto del botón.
    val ButtonSizeMdHeight = 40.dp
    /// Tamaño del icono y del indicador de carga.
    val ButtonSizeMdIconSize = 16.dp
    /// Relleno a izquierda y derecha.
    val ButtonSizeMdPaddingHorizontal = 20.dp
    /// Tamaño del texto.
    val ButtonSizeSmFontSize = 12.sp
    /// Separación entre icono y texto.
    val ButtonSizeSmGap = 6.dp
    /// Alto del botón.
    val ButtonSizeSmHeight = 32.dp
    /// Tamaño del icono y del indicador de carga.
    val ButtonSizeSmIconSize = 14.dp
    /// Relleno a izquierda y derecha.
    val ButtonSizeSmPaddingHorizontal = 16.dp
    /// Fondo pulsado.
    val ButtonTertiaryBgActive: Color = Color(0x00000000)
    /// Fondo en reposo.
    val ButtonTertiaryBgDefault: Color = Color(0x00000000)
    /// Fondo deshabilitado.
    val ButtonTertiaryBgDisabled: Color = Color(0x00000000)
    /// Fondo con el cursor encima.
    val ButtonTertiaryBgHover: Color = Color(0x00000000)
    /// Borde pulsado.
    val ButtonTertiaryBorderActive: Color = Color(0x00000000)
    /// Borde en reposo.
    val ButtonTertiaryBorderDefault: Color = Color(0x00000000)
    /// Borde deshabilitado.
    val ButtonTertiaryBorderDisabled: Color = Color(0x00000000)
    /// Borde con el cursor encima.
    val ButtonTertiaryBorderHover: Color = Color(0x00000000)
    /// Color del anillo de foco.
    val ButtonTertiaryFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Texto e icono pulsado.
    val ButtonTertiaryTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFEBEEF9) else Color(0xFF102375)
    /// Texto e icono en reposo.
    val ButtonTertiaryTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1C42E8)
    /// Texto e icono deshabilitado.
    val ButtonTertiaryTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Texto e icono con el cursor encima.
    val ButtonTertiaryTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF1430A9)
    /// Duración del cambio de fondo, texto y borde.
    val ButtonTransitionDurationMs: Int = 200
    /// Curva del cambio de fondo, texto y borde.
    val ButtonTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Grosor del borde de outline, igual en todos los estados: al pulsar cambia el color, no el grosor.
    val CardBorderWidth = 1.dp
    /// Opacidad de una tarjeta deshabilitada: atenúa también su contenido, que no tiene colores propios de deshabilitado.
    val CardDisabledOpacity: Float = 0.5f
    /// Fondo.
    val CardElevatedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Sombra que la separa del fondo. No llega a 3:1: por eso no se pulsa.
    val CardElevatedShadow: List<DsShadow> = listOf(DsShadow(0.dp, 2.dp, 4.dp, 0.dp, Color(0x4D000000), false))
    /// Anillo de foco de una tarjeta que se pulsa, por fuera.
    val CardFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Separación entre el anillo y el borde.
    val CardFocusRingOffset = 2.dp
    /// Grosor del anillo de foco.
    val CardFocusRingWidth = 2.dp
    /// Separación con relleno lg.
    val CardGapLg = 16.dp
    /// Separación con relleno md.
    val CardGapMd = 12.dp
    /// Separación con relleno sm.
    val CardGapSm = 8.dp
    /// Fondo al pulsar: no cambia, cambia el borde.
    val CardOutlineBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fondo.
    val CardOutlineBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fondo de una tarjeta deshabilitada: la atenúa card.disabled-opacity.
    val CardOutlineBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fondo con el cursor encima: no cambia, cambia el borde.
    val CardOutlineBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Borde al pulsar.
    val CardOutlineBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    /// Borde: el contorno de algo que solo se reconoce por su borde, 3:1 sobre las tres superficies.
    val CardOutlineBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    /// Borde de una tarjeta deshabilitada.
    val CardOutlineBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Borde con el cursor encima, en una tarjeta que se pulsa.
    val CardOutlineBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Relleno de una tarjeta destacada.
    val CardPaddingLg = 24.dp
    /// Relleno por defecto.
    val CardPaddingMd = 16.dp
    /// Relleno en listas densas.
    val CardPaddingSm = 12.dp
    /// Radio de las esquinas.
    val CardRadius = 8.dp
    /// Lo que tarda el borde en cambiar con el cursor y al pulsar.
    val CardTransitionDurationMs: Int = 100
    /// Curva de ese cambio.
    val CardTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Del borde de las diapositivas a cada flecha, que va encima de ellas y centrada en alto.
    val CarouselArrowInset = 8.dp
    /// Entre dos diapositivas.
    val CarouselGap = 16.dp
    /// Entre la fila del título y las diapositivas.
    val CarouselHeaderGap = 16.dp
    /// Entre las diapositivas y la fila del indicador.
    val CarouselIndicatorGap = 12.dp
    /// Alto de todos los puntos y ancho de los que no son la página actual.
    val CarouselPageIndicatorDotSize = 8.dp
    /// Entre dos puntos.
    val CarouselPageIndicatorGap = 8.dp
    /// Radio de los puntos y de la píldora.
    val CarouselPageIndicatorRadius = 999.dp
    /// Ancho de la píldora de la página actual: la distingue por la forma, no solo por el color (WCAG 1.4.1).
    val CarouselPageIndicatorSelectedWidth = 24.dp
    /// Relleno de la página actual: el azul de acción que da 3:1 o más contra las tres superficies en los dos temas (WCAG 1.4.11). action.primary.bg.default daría 2,82:1 en Coppel Dark.
    val CarouselPageIndicatorSelectedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Relleno de las demás páginas: el gris del contorno de lo que solo se reconoce por su forma, el de la casilla sin marcar del Checkbox, 3:1 o más contra las tres superficies en los dos temas. border.default da 2,03:1 en Coppel Light sobre surface.background.primary.
    val CarouselPageIndicatorUnselectedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    /// Lo que asoma la siguiente diapositiva por debajo del punto de corte md, para que se vea que hay más. La primera no se corta.
    val CarouselPeek = 32.dp
    /// En las apps, el margen de la rejilla a cada lado: el título, «Ver todo», la primera diapositiva, la pausa y el final del desplazamiento quedan a esta distancia del borde de la pantalla, y las diapositivas lo atraviesan al desplazarse. En web el carrusel vive dentro del contenedor de la página y no lo usa. Vale lo que el margen de la rejilla en teléfono (grid.base.margin), por el semántico de espaciado, como el margen del Modal.
    val CarouselScreenMargin = 12.dp
    /// Entre el título y «Ver todo», en la misma fila.
    val CarouselTitleGap = 16.dp
    /// Color del título.
    val CarouselTitleTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Estilo del título: subheader 1, el del Drawer, el Modal y el BottomSheet.
    val CarouselTitleTypography: TextStyle = TextStyle(fontSize = 20.sp, fontWeight = FontWeight(600), lineHeight = 26.sp, letterSpacing = 0.sp)
    /// Lo que tardan las diapositivas en desplazarse de una página a otra, y la píldora del indicador en cambiar de sitio. Con movimiento reducido, nada.
    val CarouselTransitionDurationMs: Int = 300
    /// Curva del desplazamiento.
    val CarouselTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// El tono deep, como el del Checkbox y el del RadioGroup.
    val CheckboxGroupErrorTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val CheckboxGroupFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Entre opciones en fila.
    val CheckboxGroupGapHorizontal = 24.dp
    /// Entre opciones en columna.
    val CheckboxGroupGapVertical = 8.dp
    val CheckboxGroupHelperFontSize = 12.sp
    val CheckboxGroupHelperFontWeight: FontWeight = FontWeight(400)
    val CheckboxGroupHelperTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val CheckboxGroupHelperTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val CheckboxGroupLegendFontSize = 16.sp
    val CheckboxGroupLegendFontWeight: FontWeight = FontWeight(600)
    /// De la leyenda a la primera opción, o a la casilla madre.
    val CheckboxGroupLegendGap = 8.dp
    val CheckboxGroupLegendTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val CheckboxGroupLegendTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val CheckboxGroupLineHeight: Float = 1.5f
    /// De la última opción al texto de ayuda o de error.
    val CheckboxGroupTextGap = 4.dp
    /// Grosor del contorno de la casilla.
    val CheckboxBorderWidth = 2.dp
    val CheckboxCheckedInvalidBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val CheckboxCheckedInvalidBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val CheckboxCheckedInvalidBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    val CheckboxCheckedInvalidBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val CheckboxCheckedInvalidBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val CheckboxCheckedInvalidBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val CheckboxCheckedInvalidBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    val CheckboxCheckedInvalidBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// Anillo de foco de teclado.
    val CheckboxCheckedInvalidFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val CheckboxCheckedInvalidIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val CheckboxCheckedInvalidIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val CheckboxCheckedInvalidIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFFFFFFFF)
    val CheckboxCheckedInvalidIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val CheckboxCheckedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    val CheckboxCheckedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val CheckboxCheckedBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    val CheckboxCheckedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    val CheckboxCheckedBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    val CheckboxCheckedBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val CheckboxCheckedBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    val CheckboxCheckedBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Anillo de foco de teclado.
    val CheckboxCheckedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val CheckboxCheckedIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val CheckboxCheckedIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val CheckboxCheckedIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFFFFFFFF)
    val CheckboxCheckedIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val CheckboxErrorTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val CheckboxFocusRingOffset = 2.dp
    val CheckboxFocusRingWidth = 2.dp
    val CheckboxFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Peso de la etiqueta. En Book (font-weight.body) pintaba el 65 % de la tinta del original de producción; en SmBd, el 116 % (13/11/2026).
    val CheckboxFontWeight: FontWeight = FontWeight(600)
    val CheckboxHaloBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    val CheckboxHaloBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    /// Texto de ayuda y de error.
    val CheckboxHelperFontSize = 12.sp
    /// Peso del texto de ayuda y del de error.
    val CheckboxHelperFontWeight: FontWeight = FontWeight(400)
    val CheckboxHelperTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val CheckboxHelperTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val CheckboxLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val CheckboxLabelTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val CheckboxLineHeight: Float = 1.5f
    /// Grosor del trazo de la marca.
    val CheckboxMarkWidth = 2.dp
    /// Radio de la casilla.
    val CheckboxRadius = 4.dp
    val CheckboxSizeLgBox = 20.dp
    val CheckboxSizeLgFontSize = 16.sp
    val CheckboxSizeLgGap = 8.dp
    val CheckboxSizeLgHalo = 32.dp
    val CheckboxSizeMdBox = 16.dp
    val CheckboxSizeMdFontSize = 16.sp
    val CheckboxSizeMdGap = 8.dp
    val CheckboxSizeMdHalo = 24.dp
    /// Lado de la casilla.
    val CheckboxSizeSmBox = 12.dp
    /// Etiqueta.
    val CheckboxSizeSmFontSize = 14.sp
    /// Separación entre la casilla y la etiqueta. El texto de ayuda y el de error se sangran box + gap.
    val CheckboxSizeSmGap = 6.dp
    /// Diámetro del halo: sobresale de la casilla menos que la separación hasta la etiqueta, para no pisarla (13/11/2026).
    val CheckboxSizeSmHalo = 20.dp
    /// Separación entre la etiqueta y el texto de ayuda o de error.
    val CheckboxTextGap = 2.dp
    val CheckboxTransitionDurationMs: Int = 100
    val CheckboxTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    val CheckboxUncheckedInvalidBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val CheckboxUncheckedInvalidBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val CheckboxUncheckedInvalidBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val CheckboxUncheckedInvalidBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val CheckboxUncheckedInvalidBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val CheckboxUncheckedInvalidBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val CheckboxUncheckedInvalidBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    val CheckboxUncheckedInvalidBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// Anillo de foco de teclado.
    val CheckboxUncheckedInvalidFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val CheckboxUncheckedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val CheckboxUncheckedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val CheckboxUncheckedBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val CheckboxUncheckedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val CheckboxUncheckedBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    val CheckboxUncheckedBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val CheckboxUncheckedBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    val CheckboxUncheckedBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    /// Anillo de foco de teclado.
    val CheckboxUncheckedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Espacio entre anterior y siguiente.
    val CoachmarkActionsGap = 12.dp
    /// Alto de la flecha; su base mide el doble. El mismo que tooltip.arrow-size.
    val CoachmarkArrowSize = 8.dp
    /// Color del borde visible de la flecha (los dos lados que salen de la tarjeta). Debe coincidir con coachmark.border.default.
    val CoachmarkArrowBorder: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    /// Relleno del triángulo de la flecha. Debe coincidir con coachmark.bg.default.
    val CoachmarkArrowFill: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fondo de la tarjeta. Da 1,28:1 contra surface.background.subtle en Coppel Light y en Coppel Dark: la separa de la página el borde coachmark.border.default.
    val CoachmarkBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Grosor del borde de la tarjeta.
    val CoachmarkBorderWidth = 1.dp
    /// Borde de la tarjeta: sin velo, es lo único que la separa de la página. Contra surface.background.subtle da 4,15:1 en Coppel Light y 5,18:1 en Coppel Dark, por encima del 3:1 de WCAG 2.2 para componentes (border.default daba 2,62:1 en Light). El mismo criterio que la Card outline.
    val CoachmarkBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    /// Color del contador de pasos «2 de 5». Secundario para no competir con el título.
    val CoachmarkCounterText: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Tipografía del contador.
    val CoachmarkCounterTypography: TextStyle = TextStyle(fontSize = 12.sp, fontWeight = FontWeight(400), lineHeight = 18.sp, letterSpacing = 0.sp)
    /// Color del texto de apoyo: más claro que el título, para que se lean como dos niveles.
    val CoachmarkDescriptionText: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Tipografía del texto de apoyo.
    val CoachmarkDescriptionTypography: TextStyle = TextStyle(fontSize = 14.sp, fontWeight = FontWeight(400), lineHeight = 21.sp, letterSpacing = 0.sp)
    /// Espacio entre la cabecera, la descripción y las acciones.
    val CoachmarkGap = 12.dp
    /// Espacio entre el contador, el título y el cerrar dentro de la cabecera.
    val CoachmarkHeaderGap = 8.dp
    /// Capa del coachmark. Por encima de los dropdowns, por debajo de los modales.
    val CoachmarkLayer: Float = 1500f
    /// Ancho máximo de la tarjeta. Reutiliza size.message.min-width (288 px) a la espera de que se apruebe size.coachmark.max-width a 320 px.
    val CoachmarkMaxWidth = 288.dp
    /// Relleno interior de la tarjeta.
    val CoachmarkPadding = 16.dp
    /// Radio de la tarjeta.
    val CoachmarkRadius = 16.dp
    /// Sombra de la tarjeta. Popover-level: más visible que un dropdown, menos que un modal.
    val CoachmarkShadow: List<DsShadow> = listOf(DsShadow(0.dp, 4.dp, 8.dp, 0.dp, Color(0x4D000000), false))
    /// Color del título del paso.
    val CoachmarkTitleText: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Tipografía del título. subheader.2 (semibold, 18 px en escritorio y 16 en móvil) equilibra jerarquía y compacidad en una tarjeta de 288 px.
    val CoachmarkTitleTypography: TextStyle = TextStyle(fontSize = 18.sp, fontWeight = FontWeight(600), lineHeight = 23.4.sp, letterSpacing = 0.sp)
    /// Duración de la animación de entrada y salida.
    val CoachmarkTransitionDurationMs: Int = 200
    /// Curva de aceleración al entrar.
    val CoachmarkTransitionEasingEnter: Easing = CubicBezierEasing(0f, 0f, 0.58f, 1f)
    /// Curva de aceleración al salir.
    val CoachmarkTransitionEasingExit: Easing = CubicBezierEasing(0.42f, 0f, 1f, 1f)
    /// Negro al 50 %: velo detrás de un modal.
    val ColorAlphaBlack50: Color = Color(0x80000000)
    /// Negro puro: base de las sombras y del velo.
    val ColorBaseBlack: Color = Color(0xFF000000)
    /// Sin color: fondo o borde que no se pinta.
    val ColorBaseTransparent: Color = Color(0x00000000)
    /// Blanco puro: texto sobre los rellenos de acción y fondo de las superficies elevadas.
    val ColorBaseWhite: Color = Color(0xFFFFFFFF)
    val ColorBlue50: Color = Color(0xFFEBEEF9)
    val ColorBlue100: Color = Color(0xFFCAD2F3)
    val ColorBlue200: Color = Color(0xFFA1AFEF)
    val ColorBlue300: Color = Color(0xFF758BEC)
    val ColorBlue400: Color = Color(0xFF4866EA)
    val ColorBlue500: Color = Color(0xFF1C42E8)
    val ColorBlue600: Color = Color(0xFF1430A9)
    val ColorBlue700: Color = Color(0xFF102375)
    val ColorBlue800: Color = Color(0xFF0B1542)
    val ColorBlue900: Color = Color(0xFF060A1E)
    val ColorBrown50: Color = Color(0xFFF8F3EF)
    val ColorBrown100: Color = Color(0xFFEEE8E3)
    val ColorBrown200: Color = Color(0xFFD8CCC0)
    val ColorBrown300: Color = Color(0xFFC7B39E)
    val ColorBrown400: Color = Color(0xFFB99B7B)
    val ColorBrown500: Color = Color(0xFFA27E53)
    val ColorBrown600: Color = Color(0xFF8C6331)
    val ColorBrown700: Color = Color(0xFF66451D)
    val ColorBrown800: Color = Color(0xFF4B2F0C)
    val ColorBrown900: Color = Color(0xFF2E1C05)
    val ColorCrimson50: Color = Color(0xFFFCF3F3)
    val ColorCrimson100: Color = Color(0xFFF7DEDF)
    val ColorCrimson200: Color = Color(0xFFF2C0C1)
    val ColorCrimson300: Color = Color(0xFFEB9495)
    val ColorCrimson400: Color = Color(0xFFE26A6C)
    val ColorCrimson500: Color = Color(0xFFD53F42)
    val ColorCrimson600: Color = Color(0xFFA92D2F)
    val ColorCrimson700: Color = Color(0xFF7A2627)
    val ColorCrimson800: Color = Color(0xFF4B1B1C)
    val ColorCrimson900: Color = Color(0xFF281010)
    val ColorGreen50: Color = Color(0xFFE5FAED)
    val ColorGreen100: Color = Color(0xFFCDF3DC)
    val ColorGreen200: Color = Color(0xFFA1EDBE)
    val ColorGreen300: Color = Color(0xFF6DE99C)
    val ColorGreen400: Color = Color(0xFF25E970)
    val ColorGreen500: Color = Color(0xFF0ABF4F)
    val ColorGreen600: Color = Color(0xFF079E41)
    val ColorGreen700: Color = Color(0xFF037F32)
    val ColorGreen800: Color = Color(0xFF005E3E)
    val ColorGreen900: Color = Color(0xFF013214)
    val ColorGrey50: Color = Color(0xFFF8F8F8)
    val ColorGrey100: Color = Color(0xFFE3E3E3)
    val ColorGrey200: Color = Color(0xFFC9C9C9)
    val ColorGrey300: Color = Color(0xFFB5B5B5)
    val ColorGrey400: Color = Color(0xFFA0A0A0)
    val ColorGrey500: Color = Color(0xFF8C8C8C)
    val ColorGrey600: Color = Color(0xFF6B6B6B)
    val ColorGrey700: Color = Color(0xFF4A4A4A)
    val ColorGrey800: Color = Color(0xFF2E2E2E)
    val ColorGrey900: Color = Color(0xFF1A1A1A)
    val ColorLime50: Color = Color(0xFFF1FFEB)
    val ColorLime100: Color = Color(0xFFD6FFC2)
    val ColorLime200: Color = Color(0xFFC2FFA3)
    val ColorLime300: Color = Color(0xFFADFF85)
    val ColorLime400: Color = Color(0xFF88FF4D)
    val ColorLime500: Color = Color(0xFF62ED1D)
    val ColorLime600: Color = Color(0xFF48C00C)
    val ColorLime700: Color = Color(0xFF328807)
    val ColorLime800: Color = Color(0xFF205804)
    val ColorLime900: Color = Color(0xFF113201)
    val ColorNavy50: Color = Color(0xFFECF0F9)
    val ColorNavy100: Color = Color(0xFFCDD7ED)
    val ColorNavy200: Color = Color(0xFF9BAEDC)
    val ColorNavy300: Color = Color(0xFF6985C7)
    val ColorNavy400: Color = Color(0xFF375CB3)
    val ColorNavy500: Color = Color(0xFF05297A)
    val ColorNavy600: Color = Color(0xFF081754)
    val ColorNavy700: Color = Color(0xFF031045)
    val ColorNavy800: Color = Color(0xFF020B2C)
    val ColorNavy900: Color = Color(0xFF010619)
    val ColorOrange50: Color = Color(0xFFFFF6EB)
    val ColorOrange100: Color = Color(0xFFFFE7C7)
    val ColorOrange200: Color = Color(0xFFFFD399)
    val ColorOrange300: Color = Color(0xFFFFC06B)
    val ColorOrange400: Color = Color(0xFFFFAE43)
    val ColorOrange500: Color = Color(0xFFF3971B)
    val ColorOrange600: Color = Color(0xFFCA7B12)
    val ColorOrange700: Color = Color(0xFF9D5F0C)
    val ColorOrange800: Color = Color(0xFF6E4207)
    val ColorOrange900: Color = Color(0xFF442804)
    val ColorPink50: Color = Color(0xFFFEF1FE)
    val ColorPink100: Color = Color(0xFFFDE3FD)
    val ColorPink200: Color = Color(0xFFFDC4FC)
    val ColorPink300: Color = Color(0xFFFDA1FB)
    val ColorPink400: Color = Color(0xFFF872F5)
    val ColorPink500: Color = Color(0xFFF33FEF)
    val ColorPink600: Color = Color(0xFFDF16DA)
    val ColorPink700: Color = Color(0xFFA2169F)
    val ColorPink800: Color = Color(0xFF681266)
    val ColorPink900: Color = Color(0xFF3B0D3A)
    val ColorPurple50: Color = Color(0xFFF0E9FE)
    val ColorPurple100: Color = Color(0xFFE0D3FD)
    val ColorPurple200: Color = Color(0xFFC1A5FD)
    val ColorPurple300: Color = Color(0xFFA177FE)
    val ColorPurple400: Color = Color(0xFF8F5DFE)
    val ColorPurple500: Color = Color(0xFF7D42FF)
    val ColorPurple600: Color = Color(0xFF6A03F9)
    val ColorPurple700: Color = Color(0xFF4C04B2)
    val ColorPurple800: Color = Color(0xFF2B0264)
    val ColorPurple900: Color = Color(0xFF1A013D)
    val ColorRed50: Color = Color(0xFFFFEBEA)
    val ColorRed100: Color = Color(0xFFFFD1CE)
    val ColorRed200: Color = Color(0xFFFFAFAA)
    val ColorRed300: Color = Color(0xFFFF8E85)
    val ColorRed400: Color = Color(0xFFFF7269)
    val ColorRed500: Color = Color(0xFFFF594D)
    val ColorRed600: Color = Color(0xFFD43328)
    val ColorRed700: Color = Color(0xFFA1221A)
    val ColorRed800: Color = Color(0xFF70150F)
    val ColorRed900: Color = Color(0xFF3D0804)
    val ColorSky50: Color = Color(0xFFEEF8FE)
    val ColorSky100: Color = Color(0xFFCAEAFD)
    val ColorSky200: Color = Color(0xFF96D7FD)
    val ColorSky300: Color = Color(0xFF6AC2F6)
    val ColorSky400: Color = Color(0xFF1CA8F7)
    val ColorSky500: Color = Color(0xFF0594E8)
    val ColorSky600: Color = Color(0xFF0778BB)
    val ColorSky700: Color = Color(0xFF075E8F)
    val ColorSky800: Color = Color(0xFF054165)
    val ColorSky900: Color = Color(0xFF042437)
    val ColorYellow50: Color = Color(0xFFFDF9E2)
    val ColorYellow100: Color = Color(0xFFFDF5C9)
    val ColorYellow200: Color = Color(0xFFFCEE9C)
    val ColorYellow300: Color = Color(0xFFFCE66A)
    val ColorYellow400: Color = Color(0xFFFBE047)
    val ColorYellow500: Color = Color(0xFFF0D224)
    val ColorYellow600: Color = Color(0xFFE4C306)
    val ColorYellow700: Color = Color(0xFFB99E05)
    val ColorYellow800: Color = Color(0xFF8F7A04)
    val ColorYellow900: Color = Color(0xFF635503)
    /// El fondo de cada caja: el inverso de la superficie, como el Tooltip, para que la cuenta destaque en Coppel Light y en Coppel Dark.
    val CountdownBoxedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCDD7ED) else Color(0xFF081754)
    /// La cifra y el nombre de la unidad dentro de la caja.
    val CountdownBoxedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// «La oferta terminó»: el color del texto, no el de un error. Que terminó lo dice el texto.
    val CountdownEndedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// La cifra y el nombre de la unidad.
    val CountdownInlineTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// La cifra, en 600 sobre el estilo del texto, para que se distinga de la etiqueta.
    val CountdownInlineValueFontWeight: FontWeight = FontWeight(600)
    /// Separación entre la etiqueta y las unidades: debajo en boxed, al lado en inline.
    val CountdownLabelGap = 8.dp
    /// La etiqueta, en las dos variantes.
    val CountdownLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Separación entre la última unidad y la pausa.
    val CountdownPauseGap = 8.dp
    /// Radio de cada caja en boxed.
    val CountdownRadius = 8.dp
    /// Separación entre dos cajas en boxed, y entre dos unidades en inline.
    val CountdownSizeLgGap = 8.dp
    /// La etiqueta, la línea de inline y el texto del final, en lg: 16.
    val CountdownSizeLgLabelTypography: TextStyle = TextStyle(fontSize = 16.sp, fontWeight = FontWeight(400), lineHeight = 24.sp, letterSpacing = 0.sp)
    /// Ancho mínimo de cada caja en boxed lg. Todas las cajas de una cuenta miden lo que la más ancha.
    val CountdownSizeLgMinWidth = 48.dp
    /// Relleno a cada lado de la caja.
    val CountdownSizeLgPaddingHorizontal = 12.dp
    /// Relleno de arriba y de abajo de cada caja.
    val CountdownSizeLgPaddingVertical = 8.dp
    /// La cifra en boxed lg: 24, en 600.
    val CountdownSizeLgTypography: TextStyle = TextStyle(fontSize = 24.sp, fontWeight = FontWeight(600), lineHeight = 31.2.sp, letterSpacing = 0.sp)
    /// El nombre de la unidad en boxed lg: 14.
    val CountdownSizeLgUnitLabelTypography: TextStyle = TextStyle(fontSize = 14.sp, fontWeight = FontWeight(400), lineHeight = 21.sp, letterSpacing = 0.sp)
    /// Separación entre dos cajas en boxed, y entre dos unidades en inline.
    val CountdownSizeMdGap = 4.dp
    /// La etiqueta, la línea de inline y el texto del final, en md: 14.
    val CountdownSizeMdLabelTypography: TextStyle = TextStyle(fontSize = 14.sp, fontWeight = FontWeight(400), lineHeight = 21.sp, letterSpacing = 0.sp)
    /// Ancho mínimo de cada caja en boxed md. Todas las cajas de una cuenta miden lo que la más ancha.
    val CountdownSizeMdMinWidth = 48.dp
    /// Relleno a cada lado de la caja.
    val CountdownSizeMdPaddingHorizontal = 8.dp
    /// Relleno de arriba y de abajo de cada caja; su alto es el de la cifra y el nombre de la unidad.
    val CountdownSizeMdPaddingVertical = 4.dp
    /// La cifra en boxed md: 18, en 600.
    val CountdownSizeMdTypography: TextStyle = TextStyle(fontSize = 18.sp, fontWeight = FontWeight(600), lineHeight = 23.4.sp, letterSpacing = 0.sp)
    /// El nombre de la unidad en boxed md: 12.
    val CountdownSizeMdUnitLabelTypography: TextStyle = TextStyle(fontSize = 12.sp, fontWeight = FontWeight(400), lineHeight = 18.sp, letterSpacing = 0.sp)
    /// Relleno del punto: 3:1 sobre las tres superficies en los dos temas.
    val CounterBadgeDotBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF7269) else Color(0xFFA1221A)
    /// Cuánto entra el borde inicial del punto desde el borde final del icono del ancla: queda dentro de su esquina.
    val CounterBadgeDotOffsetX = 8.dp
    /// Cuánto sobresale el punto por encima del icono del ancla: nada.
    val CounterBadgeDotOffsetY = 0.dp
    /// Lado del punto.
    val CounterBadgeDotSize = 8.dp
    /// Familia de la cifra.
    val CounterBadgeFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Tamaño de la cifra.
    val CounterBadgeFontSize = 12.sp
    /// Peso de la cifra: 600, para que se lea pequeña y sobre rojo.
    val CounterBadgeFontWeight: FontWeight = FontWeight(600)
    /// Fondo de la píldora en línea.
    val CounterBadgeInlineBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFC9C9C9)
    /// La cifra en línea: 4,5:1 o más sobre su fondo en los dos temas.
    val CounterBadgeInlineTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Interlineado de la cifra: una sola línea.
    val CounterBadgeLineHeight: Float = 1.3f
    /// Fondo de la píldora.
    val CounterBadgeNumberBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF7269) else Color(0xFFA1221A)
    /// Alto de la píldora.
    val CounterBadgeNumberHeight = 16.dp
    /// Ancho mínimo: con una cifra, un círculo.
    val CounterBadgeNumberMinWidth = 16.dp
    /// Cuánto entra el borde inicial de la píldora desde el borde final del icono del ancla.
    val CounterBadgeNumberOffsetX = 12.dp
    /// Cuánto sobresale la píldora por encima del icono del ancla.
    val CounterBadgeNumberOffsetY = 4.dp
    /// Relleno a izquierda y derecha, con dos cifras o más.
    val CounterBadgeNumberPaddingHorizontal = 4.dp
    /// La cifra: 4,5:1 sobre su fondo en los dos temas.
    val CounterBadgeNumberTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFFFFFFF)
    /// Radio completo: la píldora y el punto son redondos.
    val CounterBadgeRadius = 999.dp
    val DatePickerActionFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val DatePickerActionHaloActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    val DatePickerActionHaloHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    val DatePickerActionIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val DatePickerActionIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val DatePickerActionIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    val DatePickerActionIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    val DatePickerBoxBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val DatePickerBoxBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val DatePickerBoxBgFocus: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val DatePickerBoxBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val DatePickerBoxBgReadOnly: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFE3E3E3)
    val DatePickerBoxBorderWidthDefault = 1.dp
    /// Con foco y con error.
    val DatePickerBoxBorderWidthFocus = 2.dp
    /// Borde de reposo: 3:1 sobre las tres superficies, como el TextField.
    val DatePickerBoxBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val DatePickerBoxBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    val DatePickerBoxBorderFocus: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val DatePickerBoxBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    val DatePickerBoxBorderInvalid: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val DatePickerBoxBorderReadOnly: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val DatePickerCalendarBg: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val DatePickerCalendarBorder: Color = Color(0xFF8C8C8C)
    val DatePickerCalendarBorderWidth = 1.dp
    /// Separación entre la caja y el calendario, en web.
    val DatePickerCalendarGap = 4.dp
    val DatePickerCalendarLayer: Float = 1000f
    val DatePickerCalendarPadding = 12.dp
    val DatePickerCalendarRadius = 12.dp
    val DatePickerCalendarShadow: List<DsShadow> = listOf(DsShadow(0.dp, 4.dp, 8.dp, 0.dp, Color(0x4D000000), false))
    val DatePickerDayRadius = 999.dp
    val DatePickerDayBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    val DatePickerDayBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val DatePickerDayBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val DatePickerDayBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    val DatePickerDayFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val DatePickerDayTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val DatePickerDayTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Fuera de rango o no disponible: exento de contraste (WCAG 1.4.3). El no disponible lleva además el texto tachado.
    val DatePickerDayTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val DatePickerDayTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val DatePickerErrorIcon: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val DatePickerErrorText: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val DatePickerFocusRingOffset = 2.dp
    val DatePickerFocusRingWidth = 2.dp
    val DatePickerFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    val DatePickerFontWeight: FontWeight = FontWeight(400)
    val DatePickerHelperFontSize = 12.sp
    val DatePickerHelperGap = 4.dp
    val DatePickerHelperIcon = 16.dp
    val DatePickerHelperTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val DatePickerHelperTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val DatePickerLabelFontSize = 14.sp
    val DatePickerLabelFontWeight: FontWeight = FontWeight(600)
    val DatePickerLabelGap = 6.dp
    val DatePickerLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val DatePickerLabelTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val DatePickerLineHeight: Float = 1.5f
    val DatePickerMonthFontSize = 16.sp
    val DatePickerMonthFontWeight: FontWeight = FontWeight(600)
    /// Mes y año de la cabecera: «agosto de 2026».
    val DatePickerMonthText: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val DatePickerNavFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val DatePickerNavHaloActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    val DatePickerNavHaloHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    val DatePickerNavIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val DatePickerNavIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// En el mes de config.min o de config.max.
    val DatePickerNavIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    val DatePickerNavIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    val DatePickerRadius = 8.dp
    val DatePickerSelectedFontWeight: FontWeight = FontWeight(600)
    val DatePickerSelectedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF102375)
    val DatePickerSelectedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val DatePickerSelectedBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    val DatePickerSelectedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    val DatePickerSelectedTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val DatePickerSelectedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val DatePickerSelectedTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFFFFFFFF)
    val DatePickerSelectedTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val DatePickerSizeLgAction = 32.dp
    /// Lado de la celda de cada día y de los botones de mes, que es también su área de pulsación.
    val DatePickerSizeLgDay = 48.dp
    val DatePickerSizeLgDayFontSize = 16.sp
    val DatePickerSizeLgFontSize = 16.sp
    val DatePickerSizeLgGap = 8.dp
    val DatePickerSizeLgHeight = 48.dp
    val DatePickerSizeLgIcon = 20.dp
    val DatePickerSizeLgPaddingHorizontal = 16.dp
    val DatePickerSizeMdAction = 32.dp
    /// Lado de la celda de cada día y de los botones de mes, que es también su área de pulsación.
    val DatePickerSizeMdDay = 40.dp
    val DatePickerSizeMdDayFontSize = 14.sp
    val DatePickerSizeMdFontSize = 16.sp
    val DatePickerSizeMdGap = 8.dp
    val DatePickerSizeMdHeight = 40.dp
    val DatePickerSizeMdIcon = 20.dp
    val DatePickerSizeMdPaddingHorizontal = 12.dp
    val DatePickerSizeSmAction = 24.dp
    /// Lado de la celda de cada día y de los botones de mes, que es también su área de pulsación.
    val DatePickerSizeSmDay = 32.dp
    val DatePickerSizeSmDayFontSize = 12.sp
    val DatePickerSizeSmFontSize = 14.sp
    val DatePickerSizeSmGap = 6.dp
    val DatePickerSizeSmHeight = 32.dp
    val DatePickerSizeSmIcon = 16.dp
    val DatePickerSizeSmPaddingHorizontal = 8.dp
    val DatePickerTodayBorderWidth = 1.dp
    /// El anillo del día de hoy: lo marca sin depender del color, con el anillo y con «hoy» en su nombre accesible.
    val DatePickerTodayBorder: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val DatePickerTransitionDurationMs: Int = 100
    val DatePickerTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    val DatePickerValueTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val DatePickerValueTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    /// El formato DD/MM/AAAA con la caja vacía.
    val DatePickerValueTextPlaceholder: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA0A0A0) else Color(0xFF6B6B6B)
    /// El placeholder de un campo vacío de solo lectura, sobre box.bg.read-only: 6,91:1 en Coppel Light y 8,49:1 en Coppel Dark. Con field.text.placeholder se quedaba en 4,15:1 en Light.
    val DatePickerValueTextPlaceholderReadOnly: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val DatePickerWeekdayFontSize = 12.sp
    /// Las abreviaturas de los días de la semana, de lunes a domingo.
    val DatePickerWeekdayText: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// En config.orientation horizontal, entre la columna del término y la del valor, y entre el valor y la acción.
    val DescriptionListItemColumnGap = 16.dp
    val DescriptionListItemEmphasizedFontWeight: FontWeight = FontWeight(700)
    val DescriptionListItemEmphasizedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val DescriptionListItemFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Tamaño del término y del valor, igual en los dos tamaños y en las tres plataformas.
    val DescriptionListItemFontSize = 14.sp
    /// Peso del término y del valor; la fila destacada lleva description-list-item.emphasized.font-weight.
    val DescriptionListItemFontWeight: FontWeight = FontWeight(400)
    val DescriptionListItemLineHeight: Float = 1.5f
    /// En config.orientation vertical, entre el término y el valor.
    val DescriptionListItemRowGap = 4.dp
    /// Por defecto: especificaciones, detalle del pedido y Mi cuenta.
    val DescriptionListItemSizeMdPaddingVertical = 12.dp
    /// Compacta: el resumen de compra o de crédito, con filas cortas.
    val DescriptionListItemSizeSmPaddingVertical = 8.dp
    /// Más suave que el valor: se lee primero el dato, y el término lo nombra.
    val DescriptionListItemTermTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val DescriptionListItemValueTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val DescriptionListFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Peso de la lista; el título lleva description-list.title.font-weight.
    val DescriptionListFontWeight: FontWeight = FontWeight(400)
    /// Entre el título y la primera fila.
    val DescriptionListGap = 8.dp
    /// Interlineado del título, que suele ir en una línea.
    val DescriptionListLineHeight: Float = 1.3f
    val DescriptionListTitleFontSize = 16.sp
    val DescriptionListTitleFontWeight: FontWeight = FontWeight(600)
    val DescriptionListTitleTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Grosor de la línea, el mismo en las dos variantes y en las dos orientaciones.
    val DividerBorderWidth = 1.dp
    /// Margen que deja config.inset al inicio, o a los dos lados, de la línea.
    val DividerInset = 16.dp
    /// Color de la línea.
    val DividerStrongBorderDefault: Color = Color(0xFF8C8C8C)
    /// Color de la línea.
    val DividerSubtleBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Separación entre los Button de las acciones, como en el Modal y el BottomSheet.
    val DrawerActionsGap = 12.dp
    /// Fondo del panel.
    val DrawerBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Grosor del borde del panel.
    val DrawerBorderWidth = 1.dp
    /// Borde del panel. En Coppel Dark es lo que lo separa del velo: el panel no llega a 3:1 contra el fondo velado y el borde sí.
    val DrawerBorderDefault: Color = Color(0xFF8C8C8C)
    /// Relleno de abajo.
    val DrawerBottomPaddingBottom = 24.dp
    /// Relleno a izquierda y derecha.
    val DrawerBottomPaddingHorizontal = 16.dp
    /// Relleno de arriba, encima del asa.
    val DrawerBottomPaddingTop = 8.dp
    /// Relleno de arriba cuando la hoja no lleva asa: el mismo que abajo.
    val DrawerBottomPaddingTopWithoutHandle = 24.dp
    /// Separación entre la cabecera, el contenido y las acciones.
    val DrawerGap = 16.dp
    /// Separación entre el asa y la cabecera, en la hoja inferior.
    val DrawerHandleGap = 8.dp
    /// Color del asa.
    val DrawerHandleBgDefault: Color = Color(0xFF8C8C8C)
    /// Alto del asa.
    val DrawerHandleHeight = 4.dp
    /// Radio del asa: extremos redondos.
    val DrawerHandleRadius = 999.dp
    /// Ancho del asa.
    val DrawerHandleWidth = 32.dp
    /// Separación entre el título y cerrar.
    val DrawerHeaderGap = 12.dp
    /// Orden de apilado del panel, encima del velo.
    val DrawerLayer: Float = 1400f
    /// Lo que queda libre de pantalla al otro lado del panel: a la izquierda del lateral y encima de la hoja inferior cuando el contenido la llena. Lo de detrás se sigue viendo y el velo se puede pulsar.
    val DrawerMargin = 56.dp
    /// Radio de las dos esquinas que no tocan el borde de la pantalla: las de la izquierda en el panel lateral y las de arriba en la hoja inferior. Las otras dos van a escuadra.
    val DrawerRadius = 16.dp
    /// Color del velo.
    val DrawerScrimBgDefault: Color = Color(0x80000000)
    /// Orden de apilado del velo.
    val DrawerScrimLayer: Float = 1300f
    /// Sombra del panel sobre el velo.
    val DrawerShadow: List<DsShadow> = listOf(DsShadow(0.dp, 16.dp, 32.dp, 0.dp, Color(0x4D000000), false))
    /// Relleno del panel lateral, en los cuatro lados, como el del Modal.
    val DrawerSidePadding = 24.dp
    /// Color del título.
    val DrawerTitleTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Estilo del título: subheader 1, el del Modal y el BottomSheet.
    val DrawerTitleTypography: TextStyle = TextStyle(fontSize = 20.sp, fontWeight = FontWeight(600), lineHeight = 26.sp, letterSpacing = 0.sp)
    /// Duración de la entrada y la salida: el panel recorre más pantalla que la caja del Modal, como la hoja del BottomSheet.
    val DrawerTransitionDurationMs: Int = 300
    /// Curva de entrada.
    val DrawerTransitionEasingEnter: Easing = CubicBezierEasing(0f, 0f, 0.58f, 1f)
    /// Curva de salida.
    val DrawerTransitionEasingExit: Easing = CubicBezierEasing(0.42f, 0f, 1f, 1f)
    /// Ancho del panel lateral, y ancho máximo de la hoja inferior: con el teléfono en horizontal queda centrada.
    val DrawerWidth = 640.dp
    val Duration0Ms: Int = 0
    val Duration100Ms: Int = 100
    val Duration200Ms: Int = 200
    val Duration300Ms: Int = 300
    val Duration500Ms: Int = 500
    val Duration1000Ms: Int = 1000
    val EasingEase: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    val EasingEaseIn: Easing = CubicBezierEasing(0.42f, 0f, 1f, 1f)
    val EasingEaseInOut: Easing = CubicBezierEasing(0.42f, 0f, 0.58f, 1f)
    val EasingEaseOut: Easing = CubicBezierEasing(0f, 0f, 0.58f, 1f)
    val EasingLinear: Easing = CubicBezierEasing(0f, 0f, 1f, 1f)
    val ElevationHigh: List<DsShadow> = listOf(DsShadow(0.dp, 8.dp, 16.dp, 0.dp, Color(0x4D000000), false))
    val ElevationLow: List<DsShadow> = listOf(DsShadow(0.dp, 2.dp, 4.dp, 0.dp, Color(0x4D000000), false))
    val ElevationMid: List<DsShadow> = listOf(DsShadow(0.dp, 4.dp, 8.dp, 0.dp, Color(0x4D000000), false))
    val ElevationOverlay: List<DsShadow> = listOf(DsShadow(0.dp, 16.dp, 32.dp, 0.dp, Color(0x4D000000), false))
    /// Color del texto: un paso por debajo del título, a 4,5:1 sobre las superficies de los dos temas.
    val EmptyStateDescriptionTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// El círculo de color del spot, el de Coppel. Es ornamento: no lleva información.
    val EmptyStateIllustrationAccent: Color = Color(0xFFF0D224)
    /// La línea del spot y el icono: la que fija Fundamentos › Spots.
    val EmptyStateIllustrationIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Entre las dos acciones, en fila o apiladas.
    val EmptyStateSizeLgActionGap = 12.dp
    /// De los textos a las acciones.
    val EmptyStateSizeLgActionsGap = 24.dp
    /// El texto.
    val EmptyStateSizeLgDescriptionTypography: TextStyle = TextStyle(fontSize = 16.sp, fontWeight = FontWeight(400), lineHeight = 24.sp, letterSpacing = 0.sp)
    /// Del dibujo al título.
    val EmptyStateSizeLgIllustrationGap = 16.dp
    /// El spot, a su tamaño de construcción: 48 con línea de 2 (Fundamentos › Spots).
    val EmptyStateSizeLgIllustrationSize = 48.dp
    /// Ancho máximo del bloque: el de un mensaje, para que las líneas del texto se lean bien.
    val EmptyStateSizeLgMaxWidth = 640.dp
    /// Relleno de los lados.
    val EmptyStateSizeLgPaddingHorizontal = 24.dp
    /// Relleno de arriba y de abajo.
    val EmptyStateSizeLgPaddingVertical = 48.dp
    /// Del título al texto.
    val EmptyStateSizeLgTextGap = 8.dp
    /// El título.
    val EmptyStateSizeLgTitleTypography: TextStyle = TextStyle(fontSize = 24.sp, fontWeight = FontWeight(600), lineHeight = 31.2.sp, letterSpacing = 0.sp)
    /// Entre las dos acciones.
    val EmptyStateSizeSmActionGap = 8.dp
    /// De los textos a las acciones.
    val EmptyStateSizeSmActionsGap = 16.dp
    /// El texto.
    val EmptyStateSizeSmDescriptionTypography: TextStyle = TextStyle(fontSize = 14.sp, fontWeight = FontWeight(400), lineHeight = 21.sp, letterSpacing = 0.sp)
    /// Del dibujo al título.
    val EmptyStateSizeSmIllustrationGap = 12.dp
    /// El icono.
    val EmptyStateSizeSmIllustrationSize = 32.dp
    /// Ancho máximo del bloque.
    val EmptyStateSizeSmMaxWidth = 640.dp
    /// Relleno de los lados.
    val EmptyStateSizeSmPaddingHorizontal = 16.dp
    /// Relleno de arriba y de abajo.
    val EmptyStateSizeSmPaddingVertical = 24.dp
    /// Del título al texto.
    val EmptyStateSizeSmTextGap = 4.dp
    /// El título.
    val EmptyStateSizeSmTitleTypography: TextStyle = TextStyle(fontSize = 18.sp, fontWeight = FontWeight(600), lineHeight = 23.4.sp, letterSpacing = 0.sp)
    /// Color del título.
    val EmptyStateTitleTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Fondo del campo.
    val FieldBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fondo del campo deshabilitado.
    val FieldBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Borde en reposo.
    val FieldBorderDefault: Color = Color(0xFF8C8C8C)
    /// Borde deshabilitado.
    val FieldBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Borde con un error de validación.
    val FieldBorderError: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF7269) else Color(0xFFFF594D)
    /// Borde con el foco (además del anillo).
    val FieldBorderFocus: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Borde con el cursor encima: el gris de más contraste, para que se distinga del reposo.
    val FieldBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    /// Contorno de un control que solo se reconoce por su borde, como la casilla de un Checkbox sin marcar: 3:1 sobre las tres superficies (WCAG 1.4.11).
    val FieldBorderStrong: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    /// Valor escrito.
    val FieldTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Valor de un campo deshabilitado.
    val FieldTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    /// Texto de ayuda.
    val FieldTextPlaceholder: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA0A0A0) else Color(0xFF6B6B6B)
    val FloatingActionButtonBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF102375)
    val FloatingActionButtonBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val FloatingActionButtonBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    val FloatingActionButtonBorderActive: Color = Color(0x00000000)
    val FloatingActionButtonBorderDefault: Color = Color(0x00000000)
    val FloatingActionButtonBorderHover: Color = Color(0x00000000)
    /// Separación entre el botón y el borde de la pantalla o la barra que tenga debajo (el BottomNav), la misma que el Toast.
    val FloatingActionButtonEdgeOffset = 16.dp
    /// Anillo de foco de teclado, por fuera del botón.
    val FloatingActionButtonFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Separación entre el botón y su anillo de foco.
    val FloatingActionButtonFocusRingOffset = 2.dp
    /// Grosor del anillo de foco.
    val FloatingActionButtonFocusRingWidth = 2.dp
    /// Familia de la etiqueta del extendido.
    val FloatingActionButtonFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Tamaño de la etiqueta del extendido: el del Button lg.
    val FloatingActionButtonFontSize = 14.sp
    /// Peso de la etiqueta del extendido: el de las etiquetas de los botones.
    val FloatingActionButtonFontWeight: FontWeight = FontWeight(600)
    /// Del icono a la etiqueta del extendido.
    val FloatingActionButtonGap = 12.dp
    /// Alto del botón, y lado del botón de solo icono.
    val FloatingActionButtonHeight = 56.dp
    /// Tamaño del icono.
    val FloatingActionButtonIconSize = 24.dp
    val FloatingActionButtonIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val FloatingActionButtonIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val FloatingActionButtonIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Interlineado de la etiqueta.
    val FloatingActionButtonLineHeight: Float = 1.3f
    /// De la etiqueta del extendido al borde final.
    val FloatingActionButtonPaddingEnd = 20.dp
    /// Del borde de inicio del extendido al icono.
    val FloatingActionButtonPaddingStart = 16.dp
    /// Radio de las esquinas: un cuadrado redondeado, como el FAB de Material 3. El extendido, con el mismo radio.
    val FloatingActionButtonRadius = 16.dp
    /// Sombra de un elemento que flota sobre el contenido (Fundamentos › Elevación), la misma que el Toast.
    val FloatingActionButtonShadow: List<DsShadow> = listOf(DsShadow(0.dp, 8.dp, 16.dp, 0.dp, Color(0x4D000000), false))
    val FloatingActionButtonTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val FloatingActionButtonTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val FloatingActionButtonTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Lo que tardan el cambio de color al pulsar y el pliegue del extendido.
    val FloatingActionButtonTransitionDurationMs: Int = 200
    /// Curva de esos cambios.
    val FloatingActionButtonTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Anillo de foco de las acciones destructivas: 7,61:1 sobre blanco, 5,93:1 sobre el fondo de página y 4,60:1 sobre el fondo primario.
    val FocusColorDanger: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF7269) else Color(0xFFA1221A)
    /// Anillo de foco de los controles de marca: 7,01:1 sobre blanco, 5,47:1 sobre el fondo de página y 4,24:1 sobre el fondo primario.
    val FocusColorDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Anillo de foco sobre una superficie invertida (surface.inverse.default): 5,28:1 en Coppel Light y 4,86:1 en Coppel Dark.
    val FocusColorInverse: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1C42E8) else Color(0xFF758BEC)
    /// Anillo de foco de los controles neutros: 5,33:1 sobre blanco, 4,15:1 sobre el fondo de página y 3,22:1 sobre el fondo primario.
    val FocusColorNeutral: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF6B6B6B)
    /// Separación entre el control y su anillo de foco.
    val FocusOffset = 2.dp
    /// Grosor del anillo de foco.
    val FocusWidth = 2.dp
    /// Igual que typography.body.lg.
    val FontSizeBodyLg = 16.sp
    /// Igual que typography.body.md.
    val FontSizeBodyMd = 14.sp
    /// Igual que typography.body.sm.
    val FontSizeBodySm = 12.sp
    /// Control grande (mismo tamaño que md).
    val FontSizeLabelLg = 14.sp
    /// Control por defecto.
    val FontSizeLabelMd = 14.sp
    /// Control pequeño.
    val FontSizeLabelSm = 12.sp
    /// Texto corrido.
    val FontWeightBody: FontWeight = FontWeight(400)
    /// Titulares de campaña (Display).
    val FontWeightDisplay: FontWeight = FontWeight(500)
    /// Énfasis dentro del texto.
    val FontWeightEmphasis: FontWeight = FontWeight(700)
    /// Títulos y subtítulos.
    val FontWeightHeading: FontWeight = FontWeight(600)
    /// Texto de controles.
    val FontWeightLabel: FontWeight = FontWeight(600)
    val FontFamilyDisplay: List<String> = listOf("Reckless Neue", "Playfair Display", "Times New Roman", "serif")
    val FontFamilyMono: List<String> = listOf("Monosten Pro", "Courier Prime", "Courier New", "monospace")
    val FontFamilySans: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Sin espaciado entre letras: el de todos los estilos de texto.
    val FontLetterSpacing0 = 0.sp
    val FontLineHeight130: Float = 1.3f
    val FontLineHeight150: Float = 1.5f
    val FontParagraphSpacing0 = 0.dp
    val FontParagraphSpacing14 = 14.dp
    val FontParagraphSpacing16 = 16.dp
    val FontParagraphSpacing18 = 18.dp
    val FontSize11 = 11.sp
    val FontSize12 = 12.sp
    val FontSize14 = 14.sp
    val FontSize16 = 16.sp
    val FontSize18 = 18.sp
    val FontSize20 = 20.sp
    val FontSize24 = 24.sp
    val FontSize28 = 28.sp
    val FontSize36 = 36.sp
    val FontSize48 = 48.sp
    /// Bold
    val FontWeightBold: FontWeight = FontWeight(700)
    /// Medium
    val FontWeightMedium: FontWeight = FontWeight(500)
    /// Regular
    val FontWeightRegular: FontWeight = FontWeight(400)
    /// Semi Bold
    val FontWeightSemibold: FontWeight = FontWeight(600)
    val Grid2xlColumns: Float = 12f
    /// Ancho máximo del contenedor: el del breakpoint 2xl
    val Grid2xlContainer = 1536.dp
    val Grid2xlGutter = 24.dp
    val Grid2xlMargin = 32.dp
    val GridBaseColumns: Float = 4f
    val GridBaseGutter = 12.dp
    val GridBaseMargin = 12.dp
    val GridLgColumns: Float = 12f
    /// Ancho máximo del contenedor: el del breakpoint lg
    val GridLgContainer = 1024.dp
    val GridLgGutter = 16.dp
    val GridLgMargin = 24.dp
    val GridMdColumns: Float = 12f
    /// Ancho máximo del contenedor: el del breakpoint md
    val GridMdContainer = 768.dp
    val GridMdGutter = 16.dp
    val GridMdMargin = 24.dp
    val GridSmColumns: Float = 4f
    /// Ancho máximo del contenedor: el del breakpoint sm
    val GridSmContainer = 640.dp
    val GridSmGutter = 12.dp
    val GridSmMargin = 12.dp
    val GridXlColumns: Float = 12f
    /// Ancho máximo del contenedor: el del breakpoint xl
    val GridXlContainer = 1280.dp
    val GridXlGutter = 24.dp
    val GridXlMargin = 32.dp
    /// Grosor del borde, en las variantes que lo tienen.
    val IconButtonBorderWidth = 1.dp
    /// Fondo pulsado.
    val IconButtonDangerBgActive: Color = Color(0xFF70150F)
    /// Fondo en reposo.
    val IconButtonDangerBgDefault: Color = Color(0xFFD43328)
    /// Fondo deshabilitado.
    val IconButtonDangerBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Fondo con el cursor encima.
    val IconButtonDangerBgHover: Color = Color(0xFFA1221A)
    /// Borde pulsado.
    val IconButtonDangerBorderActive: Color = Color(0x00000000)
    /// Borde en reposo.
    val IconButtonDangerBorderDefault: Color = Color(0x00000000)
    /// Borde deshabilitado.
    val IconButtonDangerBorderDisabled: Color = Color(0x00000000)
    /// Borde con el cursor encima.
    val IconButtonDangerBorderHover: Color = Color(0x00000000)
    /// Anillo de foco con teclado.
    val IconButtonDangerFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF7269) else Color(0xFFA1221A)
    /// Icono pulsado.
    val IconButtonDangerIconActive: Color = Color(0xFFFFFFFF)
    /// Icono en reposo.
    val IconButtonDangerIconDefault: Color = Color(0xFFFFFFFF)
    /// Icono deshabilitado.
    val IconButtonDangerIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFFFFFFFF)
    /// Icono con el cursor encima.
    val IconButtonDangerIconHover: Color = Color(0xFFFFFFFF)
    /// Fondo pulsado.
    val IconButtonElevatedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    /// Fondo en reposo.
    val IconButtonElevatedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fondo deshabilitado.
    val IconButtonElevatedBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fondo con el cursor encima.
    val IconButtonElevatedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    /// Borde pulsado.
    val IconButtonElevatedBorderActive: Color = Color(0x00000000)
    /// Borde en reposo. Transparente: el elevated lo separa la sombra, no un borde.
    val IconButtonElevatedBorderDefault: Color = Color(0x00000000)
    /// Borde deshabilitado.
    val IconButtonElevatedBorderDisabled: Color = Color(0x00000000)
    /// Borde con el cursor encima.
    val IconButtonElevatedBorderHover: Color = Color(0x00000000)
    /// Anillo de foco con teclado.
    val IconButtonElevatedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Icono pulsado.
    val IconButtonElevatedIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Icono en reposo.
    val IconButtonElevatedIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Icono deshabilitado.
    val IconButtonElevatedIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Icono con el cursor encima.
    val IconButtonElevatedIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Fondo activado y pulsado.
    val IconButtonElevatedSelectedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1430A9) else Color(0xFF102375)
    /// Fondo activado.
    val IconButtonElevatedSelectedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4866EA) else Color(0xFF1C42E8)
    /// Fondo activado con el cursor encima.
    val IconButtonElevatedSelectedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1C42E8) else Color(0xFF1430A9)
    /// Borde activado.
    val IconButtonElevatedSelectedBorderDefault: Color = Color(0x00000000)
    /// Icono activado y pulsado.
    val IconButtonElevatedSelectedIconActive: Color = Color(0xFFFFFFFF)
    /// Icono activado.
    val IconButtonElevatedSelectedIconDefault: Color = Color(0xFFFFFFFF)
    /// Icono activado con el cursor encima.
    val IconButtonElevatedSelectedIconHover: Color = Color(0xFFFFFFFF)
    /// Sombra que lo hace flotar sobre la imagen de debajo, la misma que la Card elevated.
    val IconButtonElevatedShadow: List<DsShadow> = listOf(DsShadow(0.dp, 2.dp, 4.dp, 0.dp, Color(0x4D000000), false))
    /// Separación entre el círculo y el anillo de foco.
    val IconButtonFocusRingOffset = 2.dp
    /// Grosor del anillo de foco.
    val IconButtonFocusRingWidth = 2.dp
    /// Fondo pulsado.
    val IconButtonPrimaryBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1430A9) else Color(0xFF102375)
    /// Fondo en reposo.
    val IconButtonPrimaryBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4866EA) else Color(0xFF1C42E8)
    /// Fondo deshabilitado.
    val IconButtonPrimaryBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Fondo con el cursor encima.
    val IconButtonPrimaryBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1C42E8) else Color(0xFF1430A9)
    /// Borde pulsado.
    val IconButtonPrimaryBorderActive: Color = Color(0x00000000)
    /// Borde en reposo.
    val IconButtonPrimaryBorderDefault: Color = Color(0x00000000)
    /// Borde deshabilitado.
    val IconButtonPrimaryBorderDisabled: Color = Color(0x00000000)
    /// Borde con el cursor encima.
    val IconButtonPrimaryBorderHover: Color = Color(0x00000000)
    /// Anillo de foco con teclado.
    val IconButtonPrimaryFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Icono pulsado.
    val IconButtonPrimaryIconActive: Color = Color(0xFFFFFFFF)
    /// Icono en reposo.
    val IconButtonPrimaryIconDefault: Color = Color(0xFFFFFFFF)
    /// Icono deshabilitado.
    val IconButtonPrimaryIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFFFFFFFF)
    /// Icono con el cursor encima.
    val IconButtonPrimaryIconHover: Color = Color(0xFFFFFFFF)
    /// Radio completo: un círculo.
    val IconButtonRadius = 999.dp
    /// Fondo pulsado.
    val IconButtonSecondaryNeutralBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Fondo en reposo.
    val IconButtonSecondaryNeutralBgDefault: Color = Color(0x00000000)
    /// Fondo deshabilitado.
    val IconButtonSecondaryNeutralBgDisabled: Color = Color(0x00000000)
    /// Fondo con el cursor encima.
    val IconButtonSecondaryNeutralBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFE3E3E3)
    /// Borde pulsado.
    val IconButtonSecondaryNeutralBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Borde en reposo.
    val IconButtonSecondaryNeutralBorderDefault: Color = Color(0xFF8C8C8C)
    /// Borde deshabilitado.
    val IconButtonSecondaryNeutralBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Borde con el cursor encima.
    val IconButtonSecondaryNeutralBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA0A0A0) else Color(0xFF6B6B6B)
    /// Anillo de foco con teclado.
    val IconButtonSecondaryNeutralFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF6B6B6B)
    /// Icono pulsado.
    val IconButtonSecondaryNeutralIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF4A4A4A)
    /// Icono en reposo.
    val IconButtonSecondaryNeutralIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF4A4A4A)
    /// Icono deshabilitado.
    val IconButtonSecondaryNeutralIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Icono con el cursor encima.
    val IconButtonSecondaryNeutralIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF4A4A4A)
    /// Fondo pulsado.
    val IconButtonSecondaryBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    /// Fondo en reposo.
    val IconButtonSecondaryBgDefault: Color = Color(0x00000000)
    /// Fondo deshabilitado.
    val IconButtonSecondaryBgDisabled: Color = Color(0x00000000)
    /// Fondo con el cursor encima.
    val IconButtonSecondaryBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    /// Borde pulsado.
    val IconButtonSecondaryBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF102375)
    /// Borde en reposo.
    val IconButtonSecondaryBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Borde deshabilitado.
    val IconButtonSecondaryBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Borde con el cursor encima.
    val IconButtonSecondaryBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Anillo de foco con teclado.
    val IconButtonSecondaryFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Icono pulsado.
    val IconButtonSecondaryIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFEBEEF9) else Color(0xFF102375)
    /// Icono en reposo.
    val IconButtonSecondaryIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1C42E8)
    /// Icono deshabilitado.
    val IconButtonSecondaryIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Icono con el cursor encima.
    val IconButtonSecondaryIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF1430A9)
    /// Lado del círculo: alto y ancho.
    val IconButtonSizeLgHeight = 48.dp
    /// Lado del icono.
    val IconButtonSizeLgIconSize = 24.dp
    /// Lado del círculo: alto y ancho.
    val IconButtonSizeMdHeight = 40.dp
    /// Lado del icono.
    val IconButtonSizeMdIconSize = 20.dp
    /// Lado del círculo: alto y ancho.
    val IconButtonSizeSmHeight = 32.dp
    /// Lado del icono.
    val IconButtonSizeSmIconSize = 16.dp
    /// Fondo pulsado.
    val IconButtonTertiaryInverseBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Fondo en reposo.
    val IconButtonTertiaryInverseBgDefault: Color = Color(0x00000000)
    /// Fondo deshabilitado.
    val IconButtonTertiaryInverseBgDisabled: Color = Color(0x00000000)
    /// Fondo con el cursor encima.
    val IconButtonTertiaryInverseBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Borde pulsado.
    val IconButtonTertiaryInverseBorderActive: Color = Color(0x00000000)
    /// Borde en reposo.
    val IconButtonTertiaryInverseBorderDefault: Color = Color(0x00000000)
    /// Borde deshabilitado.
    val IconButtonTertiaryInverseBorderDisabled: Color = Color(0x00000000)
    /// Borde con el cursor encima.
    val IconButtonTertiaryInverseBorderHover: Color = Color(0x00000000)
    /// Anillo de foco con teclado.
    val IconButtonTertiaryInverseFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1C42E8) else Color(0xFF758BEC)
    /// Icono pulsado.
    val IconButtonTertiaryInverseIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Icono en reposo.
    val IconButtonTertiaryInverseIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Icono deshabilitado.
    val IconButtonTertiaryInverseIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    /// Icono con el cursor encima.
    val IconButtonTertiaryInverseIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Fondo pulsado.
    val IconButtonTertiaryNeutralBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    /// Fondo en reposo.
    val IconButtonTertiaryNeutralBgDefault: Color = Color(0x00000000)
    /// Fondo deshabilitado.
    val IconButtonTertiaryNeutralBgDisabled: Color = Color(0x00000000)
    /// Fondo con el cursor encima.
    val IconButtonTertiaryNeutralBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    /// Borde pulsado.
    val IconButtonTertiaryNeutralBorderActive: Color = Color(0x00000000)
    /// Borde en reposo.
    val IconButtonTertiaryNeutralBorderDefault: Color = Color(0x00000000)
    /// Borde deshabilitado.
    val IconButtonTertiaryNeutralBorderDisabled: Color = Color(0x00000000)
    /// Borde con el cursor encima.
    val IconButtonTertiaryNeutralBorderHover: Color = Color(0x00000000)
    /// Anillo de foco con teclado.
    val IconButtonTertiaryNeutralFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Icono pulsado.
    val IconButtonTertiaryNeutralIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Icono en reposo.
    val IconButtonTertiaryNeutralIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Icono deshabilitado.
    val IconButtonTertiaryNeutralIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Icono con el cursor encima.
    val IconButtonTertiaryNeutralIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Fondo activado y pulsado.
    val IconButtonTertiaryNeutralSelectedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1430A9) else Color(0xFF102375)
    /// Fondo activado.
    val IconButtonTertiaryNeutralSelectedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4866EA) else Color(0xFF1C42E8)
    /// Fondo activado con el cursor encima.
    val IconButtonTertiaryNeutralSelectedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1C42E8) else Color(0xFF1430A9)
    /// Borde activado.
    val IconButtonTertiaryNeutralSelectedBorderDefault: Color = Color(0x00000000)
    /// Icono activado y pulsado.
    val IconButtonTertiaryNeutralSelectedIconActive: Color = Color(0xFFFFFFFF)
    /// Icono activado.
    val IconButtonTertiaryNeutralSelectedIconDefault: Color = Color(0xFFFFFFFF)
    /// Icono activado con el cursor encima.
    val IconButtonTertiaryNeutralSelectedIconHover: Color = Color(0xFFFFFFFF)
    /// Duración del cambio de color entre estados.
    val IconButtonTransitionDurationMs: Int = 200
    /// Curva del cambio de color entre estados.
    val IconButtonTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Icono de máximo contraste con la superficie
    val IconContrast: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFF8F8F8) else Color(0xFF1A1A1A)
    /// Icono de máximo contraste sobre una superficie invertida
    val IconContrastInverse: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFE3E3E3)
    /// Color por defecto de los iconos de la biblioteca.
    val IconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Icono o parte de un icono sobre una superficie invertida.
    val IconInverse: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Icono sobre surface.promotion.default.
    val IconPromotionDefault: Color = Color(0xFFFFFFFF)
    /// Icono en active
    val IconStatesActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    /// Icono de error profundo
    val IconStatesErrorDeep: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// Icono de error
    val IconStatesErrorDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF7269) else Color(0xFFFF594D)
    /// Icono de error sobre una superficie invertida (surface.inverse.default)
    val IconStatesErrorInverse: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1221A) else Color(0xFFFF8E85)
    /// Icono de error suave
    val IconStatesErrorSoft: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF594D) else Color(0xFFFF8E85)
    /// Icono de error con contraste de 3:1 y cercano a su borde
    val IconStatesErrorStrong: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF8E85) else Color(0xFFD43328)
    /// Icono en hover
    val IconStatesHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Icono informativo profundo
    val IconStatesInformationDeep: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF96D7FD) else Color(0xFF075E8F)
    /// Icono informativo
    val IconStatesInformationDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1CA8F7) else Color(0xFF0594E8)
    /// Icono de información sobre una superficie invertida (surface.inverse.default)
    val IconStatesInformationInverse: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF075E8F) else Color(0xFF6AC2F6)
    /// Icono informativo suave
    val IconStatesInformationSoft: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0594E8) else Color(0xFF6AC2F6)
    /// Icono de información con contraste de 3:1 y cercano a su borde
    val IconStatesInformationStrong: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6AC2F6) else Color(0xFF0778BB)
    /// Icono de éxito profundo
    val IconStatesSuccessDeep: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1EDBE) else Color(0xFF037F32)
    /// Icono de éxito
    val IconStatesSuccessDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF25E970) else Color(0xFF0ABF4F)
    /// Icono de éxito sobre una superficie invertida (surface.inverse.default)
    val IconStatesSuccessInverse: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF037F32) else Color(0xFF6DE99C)
    /// Icono de éxito suave
    val IconStatesSuccessSoft: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0ABF4F) else Color(0xFF6DE99C)
    /// Icono de éxito con contraste de 3:1 y cercano a su borde
    val IconStatesSuccessStrong: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6DE99C) else Color(0xFF079E41)
    /// Icono de advertencia profundo
    val IconStatesWarningDeep: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFD399) else Color(0xFF9D5F0C)
    /// Icono de advertencia
    val IconStatesWarningDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAE43) else Color(0xFFF3971B)
    /// Icono de advertencia sobre una superficie invertida (surface.inverse.default)
    val IconStatesWarningInverse: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF9D5F0C) else Color(0xFFFFC06B)
    /// Icono de advertencia suave
    val IconStatesWarningSoft: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFF3971B) else Color(0xFFFFC06B)
    /// Icono de advertencia con contraste de 3:1 y cercano a su borde
    val IconStatesWarningStrong: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFC06B) else Color(0xFFCA7B12)
    /// Fundido de entrada de la imagen cuando llega. Con «reducir movimiento», aparece sin fundido.
    val ImageFadeDurationMs: Int = 200
    /// Curva del fundido: la de lo que aparece.
    val ImageFadeEasing: Easing = CubicBezierEasing(0f, 0f, 0.58f, 1f)
    /// Fondo del marco mientras no hay imagen, y el que se ve alrededor de una imagen en contain que no lo llena. El mismo gris que el Skeleton.
    val ImagePlaceholderBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Tamaño del icono de respaldo: el de un estado vacío.
    val ImagePlaceholderIconSize = 32.dp
    /// Color del icono de respaldo cuando la imagen no llega.
    val ImagePlaceholderIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Esquinas del marco y de la imagen, que se recorta con ellas.
    val ImageRadius = 8.dp
    /// Lo que ya se completó. Llega a 3:1 sobre las tres superficies en los dos temas: es lo que hay que ver.
    val IndicatorFill: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// La pista que queda por completar. Va separada del relleno por un hueco y su final lo marca un punto con indicator.fill, así que no carga con el 3:1.
    val IndicatorTrack: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Contenido normal de la página.
    val LayerBase: Float = 0f
    /// Menú desplegable, select abierto, combobox.
    val LayerDropdown: Float = 1000f
    /// Modal y drawer.
    val LayerModal: Float = 1400f
    /// Velo detrás de un modal o un drawer.
    val LayerOverlay: Float = 1300f
    /// Popover sobre un modal.
    val LayerPopover: Float = 1500f
    /// Cabecera o barra fija al hacer scroll.
    val LayerSticky: Float = 1100f
    /// Toast y notificación.
    val LayerToast: Float = 1700f
    /// Tooltip: siempre encima de todo.
    val LayerTooltip: Float = 1800f
    /// Texto corrido.
    val LineHeightBody: Float = 1.5f
    /// Títulos y subtítulos.
    val LineHeightHeading: Float = 1.3f
    /// Texto de controles: botones, pestañas, chips.
    val LineHeightLabel: Float = 1.3f
    /// Color del anillo de foco.
    val LinkFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Separación entre el enlace y su anillo.
    val LinkFocusRingOffset = 2.dp
    /// Grosor del anillo de foco.
    val LinkFocusRingWidth = 2.dp
    /// Familia del texto.
    val LinkFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Peso del texto: 600, como el enlace del Alert.
    val LinkFontWeight: FontWeight = FontWeight(600)
    /// Separación entre los iconos y el texto.
    val LinkGap = 4.dp
    /// Interlineado: el del texto corrido, por si el enlace ocupa dos líneas.
    val LinkLineHeight: Float = 1.5f
    /// Radio del anillo de foco.
    val LinkRadius = 4.dp
    /// Tamaño del texto.
    val LinkSizeLgFontSize = 16.sp
    /// Tamaño de los iconos.
    val LinkSizeLgIconSize = 20.dp
    /// Tamaño del texto.
    val LinkSizeMdFontSize = 14.sp
    /// Tamaño de los iconos.
    val LinkSizeMdIconSize = 16.dp
    /// Tamaño del texto.
    val LinkSizeSmFontSize = 12.sp
    /// Tamaño de los iconos.
    val LinkSizeSmIconSize = 14.dp
    /// Texto, subrayado e iconos pulsados: el pulsado del Button tertiary, que da 10,77:1 sobre el fondo de página en Coppel Light y 15,03:1 en Coppel Dark. text.link.active no llega a 4,5:1 en Light, y el de hover no se distinguiría del cursor (regla 27).
    val LinkTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFEBEEF9) else Color(0xFF102375)
    /// Texto, subrayado e iconos en reposo.
    val LinkTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1C42E8)
    /// Texto, subrayado e iconos deshabilitados.
    val LinkTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Texto, subrayado e iconos con el cursor encima.
    val LinkTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF1430A9)
    /// Duración del cambio de color.
    val LinkTransitionDurationMs: Int = 100
    /// Curva del cambio de color.
    val LinkTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Separación entre la línea base del texto y el subrayado.
    val LinkUnderlineOffset = 2.dp
    /// Grosor del subrayado.
    val LinkUnderlineWidth = 1.dp
    /// Mientras se pulsa.
    val ListItemBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    /// Fondo de la fila en reposo.
    val ListItemBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Deshabilitada: el fondo no cambia; cambian los textos y el icono.
    val ListItemBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Con el cursor encima de una fila que se pulsa.
    val ListItemBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    /// Anillo de foco por dentro de la fila, al llegar con el teclado.
    val ListItemFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val ListItemFocusRingWidth = 2.dp
    val ListItemFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// El título, en seminegrita, como las etiquetas del Checkbox, del Radio y de la SelectionCard.
    val ListItemFontWeight: FontWeight = FontWeight(600)
    /// El icono del inicio y la flecha del final.
    val ListItemIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val ListItemIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val ListItemLineHeight: Float = 1.5f
    /// El texto superior, en seminegrita: con su tamaño, lo distingue de la descripción, que va en el mismo color.
    val ListItemOverlineFontWeight: FontWeight = FontWeight(600)
    /// Sin radio: la fila ocupa el ancho de su lista, y el radio, si lo hay, es el de la lista o el de la Card que la contiene.
    val ListItemRadius = 0.dp
    /// La descripción y el dato final.
    val ListItemSecondaryFontWeight: FontWeight = FontWeight(400)
    /// Mientras se pulsa, el texto secundario pasa al color del título: sobre surface.states.active-subtle, text.body.secondary se queda por debajo de 4,5:1 en Coppel Light.
    val ListItemSecondaryTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val ListItemSecondaryTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val ListItemSecondaryTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val ListItemSecondaryTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val ListItemSizeLgFontSize = 16.sp
    val ListItemSizeLgGap = 16.dp
    /// Alto mínimo de la fila: el de una línea. Con imagen o con dos líneas, la fila crece con su relleno.
    val ListItemSizeLgHeight = 56.dp
    val ListItemSizeLgIcon = 24.dp
    val ListItemSizeLgMedia = 56.dp
    val ListItemSizeLgOverlineFontSize = 12.sp
    val ListItemSizeLgPaddingHorizontal = 24.dp
    val ListItemSizeLgPaddingVertical = 16.dp
    val ListItemSizeLgSecondaryFontSize = 14.sp
    val ListItemSizeMdFontSize = 16.sp
    val ListItemSizeMdGap = 16.dp
    /// Alto mínimo de la fila: el de una línea.
    val ListItemSizeMdHeight = 56.dp
    val ListItemSizeMdIcon = 24.dp
    val ListItemSizeMdMedia = 48.dp
    val ListItemSizeMdOverlineFontSize = 12.sp
    val ListItemSizeMdPaddingHorizontal = 16.dp
    val ListItemSizeMdPaddingVertical = 12.dp
    val ListItemSizeMdSecondaryFontSize = 14.sp
    /// El título.
    val ListItemSizeSmFontSize = 14.sp
    /// Entre el inicio, los textos, el dato final y el control.
    val ListItemSizeSmGap = 12.dp
    /// Alto mínimo de la fila: el de una línea. En Android es también el área táctil mínima.
    val ListItemSizeSmHeight = 48.dp
    /// El icono del inicio y la flecha del final.
    val ListItemSizeSmIcon = 20.dp
    /// Lado de la Image cuadrada del inicio.
    val ListItemSizeSmMedia = 40.dp
    /// El texto superior: el tamaño más pequeño de la fila.
    val ListItemSizeSmOverlineFontSize = 12.sp
    val ListItemSizeSmPaddingHorizontal = 12.dp
    val ListItemSizeSmPaddingVertical = 8.dp
    /// La descripción y el dato final.
    val ListItemSizeSmSecondaryFontSize = 12.sp
    val ListItemTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// El título.
    val ListItemTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val ListItemTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val ListItemTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val ListItemTransitionDurationMs: Int = 100
    val ListItemTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Separación entre los Button de las acciones.
    val ModalActionsGap = 12.dp
    /// Grosor del borde de la caja.
    val ModalBorderWidth = 1.dp
    /// Fondo de la caja.
    val ModalDefaultBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Borde de la caja. En Coppel Dark es lo que la separa del velo: la caja da 1,43:1 contra el fondo velado y el borde, 5,78:1.
    val ModalDefaultBorderDefault: Color = Color(0xFF8C8C8C)
    /// Texto escrito directamente en el contenido.
    val ModalDefaultTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Color de la descripción: más claro que el título, para que se lean como dos niveles.
    val ModalDescriptionTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Estilo de la descripción.
    val ModalDescriptionTypography: TextStyle = TextStyle(fontSize = 14.sp, fontWeight = FontWeight(400), lineHeight = 21.sp, letterSpacing = 0.sp)
    /// Fondo de la caja.
    val ModalErrorBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Borde de la caja. En Coppel Dark es lo que la separa del velo: la caja da 1,43:1 contra el fondo velado y el borde, 5,78:1.
    val ModalErrorBorderDefault: Color = Color(0xFF8C8C8C)
    /// Icono del tipo, delante del título.
    val ModalErrorIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF8E85) else Color(0xFFD43328)
    /// Texto escrito directamente en el contenido.
    val ModalErrorTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Separación entre la cabecera, la descripción, el contenido y las acciones.
    val ModalGap = 16.dp
    /// Separación entre el icono, el título y cerrar.
    val ModalHeaderGap = 12.dp
    /// Lado del icono del tipo.
    val ModalIconSize = 32.dp
    /// Fondo de la caja.
    val ModalInfoBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Borde de la caja. En Coppel Dark es lo que la separa del velo: la caja da 1,43:1 contra el fondo velado y el borde, 5,78:1.
    val ModalInfoBorderDefault: Color = Color(0xFF8C8C8C)
    /// Icono del tipo, delante del título.
    val ModalInfoIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6AC2F6) else Color(0xFF0778BB)
    /// Texto escrito directamente en el contenido.
    val ModalInfoTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Orden de apilado de la caja, encima del velo.
    val ModalLayer: Float = 1400f
    /// Distancia mínima de la caja a los bordes de la pantalla.
    val ModalMargin = 16.dp
    /// Ancho mínimo: cabe en la pantalla más estrecha con su margen.
    val ModalMinWidth = 288.dp
    /// Relleno de la caja.
    val ModalPadding = 24.dp
    /// Radio de la caja.
    val ModalRadius = 16.dp
    /// Color del velo.
    val ModalScrimBgDefault: Color = Color(0x80000000)
    /// Orden de apilado del velo.
    val ModalScrimLayer: Float = 1300f
    /// Sombra de la caja sobre el velo.
    val ModalShadow: List<DsShadow> = listOf(DsShadow(0.dp, 16.dp, 32.dp, 0.dp, Color(0x4D000000), false))
    /// Ancho máximo.
    val ModalSizeLgMaxWidth = 640.dp
    /// Ancho máximo.
    val ModalSizeMdMaxWidth = 560.dp
    /// Ancho máximo.
    val ModalSizeSmMaxWidth = 400.dp
    /// Fondo de la caja.
    val ModalSuccessBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Borde de la caja. En Coppel Dark es lo que la separa del velo: la caja da 1,43:1 contra el fondo velado y el borde, 5,78:1.
    val ModalSuccessBorderDefault: Color = Color(0xFF8C8C8C)
    /// Icono del tipo, delante del título.
    val ModalSuccessIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6DE99C) else Color(0xFF079E41)
    /// Texto escrito directamente en el contenido.
    val ModalSuccessTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Color del título.
    val ModalTitleTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Estilo del título: subheader 1, que en el móvil baja de tamaño.
    val ModalTitleTypography: TextStyle = TextStyle(fontSize = 20.sp, fontWeight = FontWeight(600), lineHeight = 26.sp, letterSpacing = 0.sp)
    /// Duración de la entrada y la salida.
    val ModalTransitionDurationMs: Int = 200
    /// Curva de entrada.
    val ModalTransitionEasingEnter: Easing = CubicBezierEasing(0f, 0f, 0.58f, 1f)
    /// Curva de salida.
    val ModalTransitionEasingExit: Easing = CubicBezierEasing(0.42f, 0f, 1f, 1f)
    /// Fondo de la caja.
    val ModalWarningBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Borde de la caja. En Coppel Dark es lo que la separa del velo: la caja da 1,43:1 contra el fondo velado y el borde, 5,78:1.
    val ModalWarningBorderDefault: Color = Color(0xFF8C8C8C)
    /// Icono del tipo, delante del título.
    val ModalWarningIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFC06B) else Color(0xFFCA7B12)
    /// Texto escrito directamente en el contenido.
    val ModalWarningTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Por defecto: cambios de color, fondo y borde.
    val MotionDurationBaseMs: Int = 200
    /// Microinteracciones: hover, foco, cambio de color.
    val MotionDurationFastMs: Int = 100
    /// Una vuelta de una animación que se repite mientras dura una espera, como el giro del Spinner.
    val MotionDurationLoopMs: Int = 1000
    /// Elementos que entran o salen: menús, toasts.
    val MotionDurationSlowMs: Int = 300
    /// Cambios de estado.
    val MotionEasingDefault: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Lo que aparece: arranca rápido y frena.
    val MotionEasingEnter: Easing = CubicBezierEasing(0f, 0f, 0.58f, 1f)
    /// Lo que se va: arranca lento y acelera.
    val MotionEasingExit: Easing = CubicBezierEasing(0.42f, 0f, 1f, 1f)
    /// Animación que se repite sin parar: velocidad constante, sin acelerar ni frenar.
    val MotionEasingLoop: Easing = CubicBezierEasing(0f, 0f, 1f, 1f)
    val NumberFieldActionHaloActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    val NumberFieldActionHaloHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    /// Icono del botón pulsado: icon.default, 7,85:1 sobre el sombreado pulsado en Light y 10,77:1 en Dark. icon.states.active daba 2,27:1 en Light. El pulsado se distingue del cursor por el icono y por el sombreado.
    val NumberFieldActionIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val NumberFieldActionIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val NumberFieldActionIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    val NumberFieldActionIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    val NumberFieldArrowsIcon = 16.dp
    val NumberFieldArrowsWidth = 24.dp
    val NumberFieldBoxBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val NumberFieldBoxBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val NumberFieldBoxBgFocus: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val NumberFieldBoxBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val NumberFieldBoxBgReadOnly: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFE3E3E3)
    val NumberFieldBoxBorderWidthDefault = 1.dp
    val NumberFieldBoxBorderWidthFocus = 2.dp
    val NumberFieldBoxBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val NumberFieldBoxBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    val NumberFieldBoxBorderFocus: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val NumberFieldBoxBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    val NumberFieldBoxBorderInvalid: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val NumberFieldBoxBorderReadOnly: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val NumberFieldBoxBorderWarning: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFD399) else Color(0xFF9D5F0C)
    val NumberFieldErrorIcon: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val NumberFieldErrorText: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val NumberFieldFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    val NumberFieldFontWeight: FontWeight = FontWeight(400)
    val NumberFieldHelperFontSize = 12.sp
    val NumberFieldHelperGap = 4.dp
    val NumberFieldHelperIcon = 16.dp
    val NumberFieldHelperTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val NumberFieldHelperTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val NumberFieldLabelFontSize = 14.sp
    val NumberFieldLabelFontWeight: FontWeight = FontWeight(600)
    val NumberFieldLabelGap = 6.dp
    val NumberFieldLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val NumberFieldLabelTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val NumberFieldLineHeight: Float = 1.5f
    val NumberFieldRadius = 8.dp
    val NumberFieldSizeLgAction = 48.dp
    val NumberFieldSizeLgFontSize = 16.sp
    val NumberFieldSizeLgHeight = 48.dp
    val NumberFieldSizeLgIcon = 20.dp
    val NumberFieldSizeLgPaddingHorizontal = 16.dp
    val NumberFieldSizeLgValueWidth = 48.dp
    val NumberFieldSizeMdAction = 40.dp
    val NumberFieldSizeMdFontSize = 16.sp
    val NumberFieldSizeMdHeight = 40.dp
    val NumberFieldSizeMdIcon = 20.dp
    val NumberFieldSizeMdPaddingHorizontal = 12.dp
    val NumberFieldSizeMdValueWidth = 40.dp
    val NumberFieldSizeSmAction = 32.dp
    val NumberFieldSizeSmFontSize = 14.sp
    val NumberFieldSizeSmHeight = 32.dp
    val NumberFieldSizeSmIcon = 16.dp
    val NumberFieldSizeSmPaddingHorizontal = 8.dp
    val NumberFieldSizeSmValueWidth = 32.dp
    val NumberFieldTransitionDurationMs: Int = 100
    val NumberFieldTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    val NumberFieldValueTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val NumberFieldValueTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    val NumberFieldWarningIcon: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFD399) else Color(0xFF9D5F0C)
    val NumberFieldWarningText: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFD399) else Color(0xFF9D5F0C)
    /// Elemento deshabilitado que no tiene colores propios. El Button no la usa: ya tiene colores de deshabilitado y las dos cosas juntas lo atenuarían dos veces.
    val OpacityDisabled: Float = 0.5f
    /// El punto más tenue del pulso de una espera: la forma va de opacidad completa a esta y vuelve, y cada ida o vuelta dura motion.duration.loop.
    val OpacityLoading: Float = 0.5f
    /// Grosor del borde.
    val PaginationItemBorderWidth = 1.dp
    val PaginationItemFocusRingOffset = 2.dp
    val PaginationItemFocusRingWidth = 2.dp
    val PaginationItemFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Peso del número de una página que no es la actual.
    val PaginationItemFontWeight: FontWeight = FontWeight(400)
    val PaginationItemLineHeight: Float = 1.3f
    /// Radio: un círculo, o una píldora con un número largo.
    val PaginationItemRadius = 999.dp
    /// Peso del número de la página actual: la señal que no depende del color, junto con el relleno.
    val PaginationItemSelectedFontWeight: FontWeight = FontWeight(600)
    val PaginationItemSelectedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF102375)
    val PaginationItemSelectedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val PaginationItemSelectedBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    val PaginationItemSelectedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    val PaginationItemSelectedBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF102375)
    val PaginationItemSelectedBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val PaginationItemSelectedBorderDisabled: Color = Color(0x00000000)
    val PaginationItemSelectedBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Anillo de foco de teclado, alrededor de la píldora.
    val PaginationItemSelectedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val PaginationItemSelectedTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val PaginationItemSelectedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val PaginationItemSelectedTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFFFFFFFF)
    val PaginationItemSelectedTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Tamaño del número.
    val PaginationItemSizeMdFontSize = 14.sp
    /// Alto de la píldora: el mismo que el IconButton md de las flechas.
    val PaginationItemSizeMdHeight = 40.dp
    /// Ancho mínimo: igual al alto.
    val PaginationItemSizeMdMinWidth = 40.dp
    /// Relleno a cada lado.
    val PaginationItemSizeMdPaddingHorizontal = 8.dp
    /// Tamaño del número.
    val PaginationItemSizeSmFontSize = 12.sp
    /// Alto de la píldora: el mismo que el IconButton sm de las flechas.
    val PaginationItemSizeSmHeight = 32.dp
    /// Ancho mínimo: igual al alto, para que un número de una o dos cifras sea un círculo.
    val PaginationItemSizeSmMinWidth = 32.dp
    /// Relleno a cada lado: la píldora crece con un número de tres o cuatro cifras.
    val PaginationItemSizeSmPaddingHorizontal = 8.dp
    /// Lo que tarda el cambio de color entre estados.
    val PaginationItemTransitionDurationMs: Int = 100
    val PaginationItemTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    val PaginationItemUnselectedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    val PaginationItemUnselectedBgDefault: Color = Color(0x00000000)
    val PaginationItemUnselectedBgDisabled: Color = Color(0x00000000)
    val PaginationItemUnselectedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    val PaginationItemUnselectedBorderActive: Color = Color(0x00000000)
    val PaginationItemUnselectedBorderDefault: Color = Color(0x00000000)
    val PaginationItemUnselectedBorderDisabled: Color = Color(0x00000000)
    val PaginationItemUnselectedBorderHover: Color = Color(0x00000000)
    /// Anillo de foco de teclado, alrededor de la píldora.
    val PaginationItemUnselectedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val PaginationItemUnselectedTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val PaginationItemUnselectedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val PaginationItemUnselectedTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val PaginationItemUnselectedTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Color del texto.
    val PaginationCurrentPageTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Color de la elipsis.
    val PaginationEllipsisTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val PaginationFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Peso del texto de la elipsis y de compact.
    val PaginationFontWeight: FontWeight = FontWeight(400)
    /// Entre dos piezas de la fila: flechas, números y elipsis.
    val PaginationGap = 4.dp
    val PaginationLineHeight: Float = 1.3f
    /// Tamaño del texto.
    val PaginationSizeMdFontSize = 14.sp
    /// Tamaño del texto.
    val PaginationSizeSmFontSize = 12.sp
    val PinFieldCellBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val PinFieldCellBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val PinFieldCellBgFocus: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val PinFieldCellBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val PinFieldCellBgReadOnly: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFE3E3E3)
    val PinFieldCellBorderWidthDefault = 1.dp
    /// En la celda con el foco y en todas con error: el grosor y el color cambian a la vez, así que no depende solo del color.
    val PinFieldCellBorderWidthFocus = 2.dp
    /// 3:1 sobre las tres superficies en los dos temas (WCAG 1.4.11): el borde es lo único que dibuja una celda vacía.
    val PinFieldCellBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val PinFieldCellBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Solo en la celda que recibe el siguiente carácter.
    val PinFieldCellBorderFocus: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val PinFieldCellBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    /// En todas las celdas: el error es del código entero.
    val PinFieldCellBorderInvalid: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// El mismo que el reposo: el solo lectura recibe el foco, y WCAG 1.4.11 solo exime a lo inactivo.
    val PinFieldCellBorderReadOnly: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val PinFieldErrorIcon: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val PinFieldErrorText: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val PinFieldFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Carácter de la celda, en seminegrita: es texto de un control y se lee suelto, sin palabra que lo apoye.
    val PinFieldFontWeight: FontWeight = FontWeight(600)
    /// Texto de ayuda y de error.
    val PinFieldHelperFontSize = 12.sp
    /// Texto de ayuda y de error.
    val PinFieldHelperFontWeight: FontWeight = FontWeight(400)
    /// Entre las celdas y el texto de ayuda o de error.
    val PinFieldHelperGap = 4.dp
    /// Icono del texto de error.
    val PinFieldHelperIcon = 16.dp
    val PinFieldHelperTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val PinFieldHelperTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Etiqueta, en los tres tamaños.
    val PinFieldLabelFontSize = 14.sp
    /// Etiqueta en seminegrita, como en los demás campos.
    val PinFieldLabelFontWeight: FontWeight = FontWeight(600)
    /// Entre la etiqueta y las celdas.
    val PinFieldLabelGap = 6.dp
    val PinFieldLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val PinFieldLabelTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val PinFieldLineHeight: Float = 1.5f
    /// Radio de cada celda, el mismo en los tres tamaños y el mismo que el de los demás campos.
    val PinFieldRadius = 8.dp
    val PinFieldSizeLgBox = 48.dp
    val PinFieldSizeLgFontSize = 16.sp
    val PinFieldSizeLgGap = 8.dp
    val PinFieldSizeMdBox = 40.dp
    val PinFieldSizeMdFontSize = 16.sp
    val PinFieldSizeMdGap = 8.dp
    /// Lado de la celda.
    val PinFieldSizeSmBox = 32.dp
    /// Carácter de la celda.
    val PinFieldSizeSmFontSize = 14.sp
    /// Entre celdas.
    val PinFieldSizeSmGap = 6.dp
    val PinFieldTransitionDurationMs: Int = 100
    val PinFieldTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    val PinFieldValueTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val PinFieldValueTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    /// Peso del porcentaje: 600, sobre el estilo del precio de antes.
    val PriceDiscountFontWeight: FontWeight = FontWeight(600)
    /// El porcentaje, del color del precio de oferta.
    val PriceDiscountTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF8E85) else Color(0xFFA1221A)
    /// Separación entre el precio, el precio de antes y el porcentaje.
    val PriceGap = 8.dp
    /// «Precio por confirmar», en el color secundario, para que no parezca una cifra.
    val PricePendingTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// El precio de antes, tachado.
    val PricePreviousTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Separación a cada lado del guion del rango.
    val PriceRangeGap = 4.dp
    /// Los dos precios y el guion.
    val PriceRangeTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// El precio.
    val PriceRegularTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// El precio de oferta, en el rojo de la promoción: 4,5:1 sobre las tres superficies en los dos temas.
    val PriceSaleTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF8E85) else Color(0xFFA1221A)
    /// «Precio por confirmar».
    val PriceSizeLgPendingTypography: TextStyle = TextStyle(fontSize = 16.sp, fontWeight = FontWeight(400), lineHeight = 24.sp, letterSpacing = 0.sp)
    /// El precio de antes y el porcentaje.
    val PriceSizeLgPreviousTypography: TextStyle = TextStyle(fontSize = 16.sp, fontWeight = FontWeight(400), lineHeight = 24.sp, letterSpacing = 0.sp)
    /// El precio en la ficha de producto.
    val PriceSizeLgTypography: TextStyle = TextStyle(fontSize = 24.sp, fontWeight = FontWeight(600), lineHeight = 31.2.sp, letterSpacing = 0.sp)
    /// «Precio por confirmar».
    val PriceSizeMdPendingTypography: TextStyle = TextStyle(fontSize = 16.sp, fontWeight = FontWeight(400), lineHeight = 24.sp, letterSpacing = 0.sp)
    /// El precio de antes y el porcentaje.
    val PriceSizeMdPreviousTypography: TextStyle = TextStyle(fontSize = 14.sp, fontWeight = FontWeight(400), lineHeight = 21.sp, letterSpacing = 0.sp)
    /// El precio en la tarjeta de producto. Por defecto.
    val PriceSizeMdTypography: TextStyle = TextStyle(fontSize = 20.sp, fontWeight = FontWeight(600), lineHeight = 26.sp, letterSpacing = 0.sp)
    /// «Precio por confirmar».
    val PriceSizeSmPendingTypography: TextStyle = TextStyle(fontSize = 14.sp, fontWeight = FontWeight(400), lineHeight = 21.sp, letterSpacing = 0.sp)
    /// El precio de antes y el porcentaje.
    val PriceSizeSmPreviousTypography: TextStyle = TextStyle(fontSize = 12.sp, fontWeight = FontWeight(400), lineHeight = 18.sp, letterSpacing = 0.sp)
    /// El precio en una lista densa o en el carrito.
    val PriceSizeSmTypography: TextStyle = TextStyle(fontSize = 18.sp, fontWeight = FontWeight(600), lineHeight = 23.4.sp, letterSpacing = 0.sp)
    /// Color del relleno, y del tramo que se mueve en la indeterminada.
    val ProgressBarFillBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Familia de la etiqueta y del valor.
    val ProgressBarFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Peso de la etiqueta y del valor. En Sharp Sans, el 400 pinta muy poca tinta para un texto de 12 a 16 px.
    val ProgressBarFontWeight: FontWeight = FontWeight(600)
    /// Separación entre la línea de la etiqueta y el valor, y la barra.
    val ProgressBarLabelGap = 8.dp
    /// Color de la etiqueta.
    val ProgressBarLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Interlineado de la etiqueta y del valor.
    val ProgressBarLineHeight: Float = 1.3f
    /// Lo que tarda el tramo de la indeterminada en recorrer la pista de un extremo al otro; con «reducir movimiento», cada ida o vuelta de su pulso.
    val ProgressBarLoopDurationMs: Int = 1000
    /// Curva del recorrido y del pulso de la indeterminada: arranca y frena, porque empieza y acaba. La lineal, motion.easing.loop, es la de un giro continuo.
    val ProgressBarLoopEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Con «reducir movimiento», la indeterminada no se desplaza: su tramo, quieto en el centro, va de opacidad completa a esta y vuelve.
    val ProgressBarPulseOpacity: Float = 0.5f
    /// Esquinas de la pista, del relleno y de la marca de fin: redondas.
    val ProgressBarRadius = 999.dp
    /// Tamaño de la etiqueta y del valor.
    val ProgressBarSizeLgFontSize = 16.sp
    /// Grosor de la pista, del relleno y del diámetro de la marca de fin.
    val ProgressBarSizeLgHeight = 8.dp
    /// Tamaño de la etiqueta y del valor.
    val ProgressBarSizeMdFontSize = 14.sp
    /// Grosor de la pista, del relleno y del diámetro de la marca de fin.
    val ProgressBarSizeMdHeight = 6.dp
    /// Tamaño de la etiqueta y del valor.
    val ProgressBarSizeSmFontSize = 12.sp
    /// Grosor de la pista, del relleno y del diámetro de la marca de fin.
    val ProgressBarSizeSmHeight = 4.dp
    /// Color de la marca de fin: el del relleno, para que el final de la pista se vea con 3:1.
    val ProgressBarStopBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Hueco entre el relleno y la pista, y entre el tramo de la indeterminada y la pista.
    val ProgressBarTrackGap = 4.dp
    /// Color de la pista.
    val ProgressBarTrackBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Lo que tarda el relleno en llegar a su valor nuevo.
    val ProgressBarTransitionDurationMs: Int = 200
    /// Curva con la que el relleno llega a su valor nuevo.
    val ProgressBarTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Separación entre la etiqueta y el valor, en la misma línea: la etiqueta ocupa lo que sobra y no llega a tocar el valor.
    val ProgressBarValueGap = 8.dp
    /// Color del valor.
    val ProgressBarValueTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// El tono deep, como el del Checkbox.
    val RadioGroupErrorTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val RadioGroupFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Entre opciones en fila.
    val RadioGroupGapHorizontal = 24.dp
    /// Entre opciones en columna.
    val RadioGroupGapVertical = 8.dp
    val RadioGroupHelperFontSize = 12.sp
    val RadioGroupHelperFontWeight: FontWeight = FontWeight(400)
    val RadioGroupHelperTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val RadioGroupHelperTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val RadioGroupLegendFontSize = 16.sp
    val RadioGroupLegendFontWeight: FontWeight = FontWeight(600)
    /// De la leyenda a la primera opción.
    val RadioGroupLegendGap = 8.dp
    val RadioGroupLegendTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val RadioGroupLegendTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val RadioGroupLineHeight: Float = 1.5f
    /// De la última opción al texto de ayuda o de error.
    val RadioGroupTextGap = 4.dp
    /// Grosor del contorno del control.
    val RadioBorderWidth = 2.dp
    val RadioCheckedInvalidBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val RadioCheckedInvalidBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val RadioCheckedInvalidBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val RadioCheckedInvalidBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val RadioCheckedInvalidBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val RadioCheckedInvalidBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val RadioCheckedInvalidBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    val RadioCheckedInvalidBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val RadioCheckedInvalidDotActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val RadioCheckedInvalidDotDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val RadioCheckedInvalidDotDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    val RadioCheckedInvalidDotHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val RadioCheckedInvalidFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val RadioCheckedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val RadioCheckedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val RadioCheckedBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val RadioCheckedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val RadioCheckedBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    val RadioCheckedBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val RadioCheckedBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    val RadioCheckedBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    val RadioCheckedDotActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    val RadioCheckedDotDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val RadioCheckedDotDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    val RadioCheckedDotHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    val RadioCheckedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val RadioFocusRingOffset = 2.dp
    val RadioFocusRingWidth = 2.dp
    val RadioFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Peso de la etiqueta. En Book (font-weight.body) pintaba el 65 % de la tinta del original de producción; en SmBd, el 116 % (13/11/2026).
    val RadioFontWeight: FontWeight = FontWeight(600)
    val RadioHaloBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    val RadioHaloBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    /// Texto de ayuda.
    val RadioHelperFontSize = 12.sp
    /// Peso del texto de ayuda.
    val RadioHelperFontWeight: FontWeight = FontWeight(400)
    val RadioHelperTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val RadioHelperTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val RadioLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val RadioLabelTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val RadioLineHeight: Float = 1.5f
    /// El control es un círculo.
    val RadioRadius = 999.dp
    val RadioSizeLgBox = 20.dp
    val RadioSizeLgDot = 10.dp
    val RadioSizeLgFontSize = 16.sp
    val RadioSizeLgGap = 8.dp
    val RadioSizeLgHalo = 32.dp
    val RadioSizeMdBox = 16.dp
    val RadioSizeMdDot = 8.dp
    val RadioSizeMdFontSize = 16.sp
    val RadioSizeMdGap = 8.dp
    val RadioSizeMdHalo = 24.dp
    /// Diámetro del control.
    val RadioSizeSmBox = 12.dp
    /// Diámetro del punto: la mitad del control.
    val RadioSizeSmDot = 6.dp
    /// Etiqueta.
    val RadioSizeSmFontSize = 14.sp
    /// Separación entre el control y la etiqueta. El texto de ayuda se sangra box + gap.
    val RadioSizeSmGap = 6.dp
    /// Diámetro del halo: sobresale del control menos que la separación hasta la etiqueta, para no pisarla (13/11/2026).
    val RadioSizeSmHalo = 20.dp
    /// Separación entre la etiqueta y el texto de ayuda.
    val RadioTextGap = 2.dp
    val RadioTransitionDurationMs: Int = 100
    val RadioTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    val RadioUncheckedInvalidBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val RadioUncheckedInvalidBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val RadioUncheckedInvalidBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val RadioUncheckedInvalidBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val RadioUncheckedInvalidBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val RadioUncheckedInvalidBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val RadioUncheckedInvalidBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    val RadioUncheckedInvalidBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val RadioUncheckedInvalidFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val RadioUncheckedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val RadioUncheckedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val RadioUncheckedBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val RadioUncheckedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val RadioUncheckedBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    val RadioUncheckedBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val RadioUncheckedBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    val RadioUncheckedBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    /// Anillo de foco de teclado.
    val RadioUncheckedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val Radius0 = 0.dp
    val Radius4 = 4.dp
    val Radius8 = 8.dp
    val Radius12 = 12.dp
    val Radius16 = 16.dp
    val Radius24 = 24.dp
    val Radius32 = 32.dp
    val Radius40 = 40.dp
    /// 999 px es una convención para «píldora»: más que la mitad de cualquier alto, así que las esquinas quedan redondas del todo. No es una medida.
    val RadiusFull = 999.dp
    /// Radio de 32 px
    val Rounded2xl = 32.dp
    /// Radio de 40 px
    val Rounded3xl = 40.dp
    /// Radio de 999 px
    val RoundedFull = 999.dp
    /// Radio de 16 px
    val RoundedLg = 16.dp
    /// Radio de 12 px
    val RoundedMd = 12.dp
    /// Radio de 0 px
    val RoundedNone = 0.dp
    /// Radio de 8 px
    val RoundedSm = 8.dp
    /// Radio de 24 px
    val RoundedXl = 24.dp
    /// Radio de 4 px
    val RoundedXs = 4.dp
    val SearchFieldActionFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val SearchFieldActionHaloActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    val SearchFieldActionHaloHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    /// Icono del botón pulsado: icon.default, 7,85:1 sobre el sombreado pulsado en Light y 10,77:1 en Dark. icon.states.active daba 2,27:1 en Light. El pulsado se distingue del cursor por el icono y por el sombreado.
    val SearchFieldActionIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val SearchFieldActionIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val SearchFieldActionIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    val SearchFieldBoxBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val SearchFieldBoxBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val SearchFieldBoxBgFocus: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val SearchFieldBoxBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val SearchFieldBoxBorderWidthDefault = 1.dp
    /// Con foco: el grosor y el color cambian a la vez, así que el foco no depende solo del color.
    val SearchFieldBoxBorderWidthFocus = 2.dp
    /// 3:1 sobre las tres superficies en los dos temas (WCAG 1.4.11), como el TextField: field.border.default no llega.
    val SearchFieldBoxBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val SearchFieldBoxBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    val SearchFieldBoxBorderFocus: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val SearchFieldBoxBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    val SearchFieldCancelTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFEBEEF9) else Color(0xFF102375)
    val SearchFieldCancelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1C42E8)
    /// «Cancelar» con el buscador deshabilitado: no responde.
    val SearchFieldCancelTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val SearchFieldCancelTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF1430A9)
    val SearchFieldFocusRingOffset = 2.dp
    val SearchFieldFocusRingWidth = 2.dp
    val SearchFieldFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    val SearchFieldFontWeight: FontWeight = FontWeight(400)
    val SearchFieldIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val SearchFieldIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    val SearchFieldLabelFontSize = 14.sp
    val SearchFieldLabelFontWeight: FontWeight = FontWeight(600)
    val SearchFieldLabelGap = 6.dp
    val SearchFieldLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val SearchFieldLabelTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val SearchFieldLineHeight: Float = 1.5f
    /// El mismo radio que los demás campos, en los tres tamaños. El botón de buscar lo toma en sus dos esquinas de fuera.
    val SearchFieldRadius = 8.dp
    /// Sombreado del botón de borrar. El área que se pulsa la fija cada plataforma.
    val SearchFieldSizeLgAction = 32.dp
    /// Texto escrito y texto del botón de buscar.
    val SearchFieldSizeLgFontSize = 16.sp
    /// Entre la lupa, el valor y los botones.
    val SearchFieldSizeLgGap = 8.dp
    /// Alto de la caja, el mismo que el del TextField.
    val SearchFieldSizeLgHeight = 48.dp
    /// La lupa y el icono de borrar.
    val SearchFieldSizeLgIcon = 20.dp
    val SearchFieldSizeLgPaddingHorizontal = 16.dp
    /// Sombreado del botón de borrar. El área que se pulsa la fija cada plataforma.
    val SearchFieldSizeMdAction = 32.dp
    /// Texto escrito y texto del botón de buscar.
    val SearchFieldSizeMdFontSize = 16.sp
    /// Entre la lupa, el valor y los botones.
    val SearchFieldSizeMdGap = 8.dp
    /// Alto de la caja, el mismo que el del TextField.
    val SearchFieldSizeMdHeight = 40.dp
    /// La lupa y el icono de borrar.
    val SearchFieldSizeMdIcon = 20.dp
    val SearchFieldSizeMdPaddingHorizontal = 12.dp
    /// Sombreado del botón de borrar. El área que se pulsa la fija cada plataforma.
    val SearchFieldSizeSmAction = 24.dp
    /// Texto escrito y texto del botón de buscar.
    val SearchFieldSizeSmFontSize = 14.sp
    /// Entre la lupa, el valor y los botones.
    val SearchFieldSizeSmGap = 6.dp
    /// Alto de la caja, el mismo que el del TextField.
    val SearchFieldSizeSmHeight = 32.dp
    /// La lupa y el icono de borrar.
    val SearchFieldSizeSmIcon = 16.dp
    val SearchFieldSizeSmPaddingHorizontal = 8.dp
    val SearchFieldTransitionDurationMs: Int = 100
    val SearchFieldTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    val SearchFieldValueTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val SearchFieldValueTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    val SearchFieldValueTextPlaceholder: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA0A0A0) else Color(0xFF6B6B6B)
    /// Grosor del borde del segmento: se ve en el elegido; en los demás es transparente, para que todos midan lo mismo.
    val SegmentedButtonItemBorderWidth = 1.dp
    /// Relleno de marca del elegido. Al pulsar.
    val SegmentedButtonItemEmphasizedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF102375)
    /// Relleno de marca del elegido. En reposo.
    val SegmentedButtonItemEmphasizedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Relleno de marca del elegido. Con el cursor encima.
    val SegmentedButtonItemEmphasizedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Borde del elegido, del mismo color que su relleno. Al pulsar.
    val SegmentedButtonItemEmphasizedBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF102375)
    /// Borde del elegido, del mismo color que su relleno. En reposo.
    val SegmentedButtonItemEmphasizedBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Borde del elegido, del mismo color que su relleno. Con el cursor encima.
    val SegmentedButtonItemEmphasizedBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Color del anillo de foco: va por fuera del relleno de marca, separado por focus.offset de carril, porque es el mismo azul que el relleno en los dos temas (1,00:1).
    val SegmentedButtonItemEmphasizedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Icono sobre el relleno de marca. Al pulsar.
    val SegmentedButtonItemEmphasizedIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Icono sobre el relleno de marca. En reposo.
    val SegmentedButtonItemEmphasizedIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Icono sobre el relleno de marca. Con el cursor encima.
    val SegmentedButtonItemEmphasizedIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Etiqueta y detalle sobre el relleno de marca. Al pulsar.
    val SegmentedButtonItemEmphasizedTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Etiqueta y detalle sobre el relleno de marca. En reposo.
    val SegmentedButtonItemEmphasizedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Etiqueta y detalle sobre el relleno de marca. Con el cursor encima.
    val SegmentedButtonItemEmphasizedTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Separación del anillo por fuera del segmento: el anillo cae en el aire del carril (segmented-button.padding) y sobre el relleno lateral del vecino, sin tapar su contenido.
    val SegmentedButtonItemFocusRingOffset = 2.dp
    /// Grosor del anillo de foco.
    val SegmentedButtonItemFocusRingWidth = 2.dp
    /// Opacidad de la imagen en un segmento deshabilitado: una imagen no tiene color de deshabilitado, como la muestra del Tag (tag.swatch.disabled-opacity).
    val SegmentedButtonItemImageDisabledOpacity: Float = 0.5f
    /// Esquinas de cada segmento y de la caja del elegido: las del contenedor menos su relleno y su borde, para que las dos curvas vayan paralelas.
    val SegmentedButtonItemRadius = 4.dp
    /// Fondo del segmento elegido, la superficie elevada: se distingue del carril por su borde. Al pulsar.
    val SegmentedButtonItemSelectedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fondo del segmento elegido, la superficie elevada: se distingue del carril por su borde. En reposo.
    val SegmentedButtonItemSelectedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fondo del segmento elegido, la superficie elevada: se distingue del carril por su borde. Con el cursor encima.
    val SegmentedButtonItemSelectedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Borde de la caja del elegido, el de los campos: es lo que marca la elección, con 3:1 o más contra el carril y contra su propio fondo en los dos temas (WCAG 1.4.11). Al pulsar.
    val SegmentedButtonItemSelectedBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    /// Borde de la caja del elegido, el de los campos: es lo que marca la elección, con 3:1 o más contra el carril y contra su propio fondo en los dos temas (WCAG 1.4.11). En reposo.
    val SegmentedButtonItemSelectedBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    /// Borde de la caja del elegido, el de los campos: es lo que marca la elección, con 3:1 o más contra el carril y contra su propio fondo en los dos temas (WCAG 1.4.11). Con el cursor encima.
    val SegmentedButtonItemSelectedBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    /// Color del anillo de foco.
    val SegmentedButtonItemSelectedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Icono del segmento elegido. Al pulsar.
    val SegmentedButtonItemSelectedIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Icono del segmento elegido. En reposo.
    val SegmentedButtonItemSelectedIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Icono del segmento elegido. Con el cursor encima.
    val SegmentedButtonItemSelectedIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Etiqueta y detalle del segmento elegido. Al pulsar.
    val SegmentedButtonItemSelectedTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Etiqueta y detalle del segmento elegido. En reposo.
    val SegmentedButtonItemSelectedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Etiqueta y detalle del segmento elegido. Con el cursor encima.
    val SegmentedButtonItemSelectedTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Fondo del segmento sin elegir: transparente, y sombreado con el cursor y al pulsar. Al pulsar.
    val SegmentedButtonItemUnselectedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    /// Fondo del segmento sin elegir: transparente, y sombreado con el cursor y al pulsar. En reposo.
    val SegmentedButtonItemUnselectedBgDefault: Color = Color(0x00000000)
    /// Fondo del segmento sin elegir: transparente, y sombreado con el cursor y al pulsar. Deshabilitado.
    val SegmentedButtonItemUnselectedBgDisabled: Color = Color(0x00000000)
    /// Fondo del segmento sin elegir: transparente, y sombreado con el cursor y al pulsar. Con el cursor encima.
    val SegmentedButtonItemUnselectedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    /// Borde del segmento sin elegir: transparente. Al pulsar.
    val SegmentedButtonItemUnselectedBorderActive: Color = Color(0x00000000)
    /// Borde del segmento sin elegir: transparente. En reposo.
    val SegmentedButtonItemUnselectedBorderDefault: Color = Color(0x00000000)
    /// Borde del segmento sin elegir: transparente. Deshabilitado.
    val SegmentedButtonItemUnselectedBorderDisabled: Color = Color(0x00000000)
    /// Borde del segmento sin elegir: transparente. Con el cursor encima.
    val SegmentedButtonItemUnselectedBorderHover: Color = Color(0x00000000)
    /// Color del anillo de foco.
    val SegmentedButtonItemUnselectedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Icono del segmento sin elegir. Al pulsar.
    val SegmentedButtonItemUnselectedIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Icono del segmento sin elegir. En reposo.
    val SegmentedButtonItemUnselectedIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Icono del segmento sin elegir. Deshabilitado.
    val SegmentedButtonItemUnselectedIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Icono del segmento sin elegir. Con el cursor encima.
    val SegmentedButtonItemUnselectedIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Etiqueta y detalle del segmento sin elegir: apagados en reposo, como en Lyft, y en el color del texto con el cursor y al pulsar. Al pulsar.
    val SegmentedButtonItemUnselectedTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Etiqueta y detalle del segmento sin elegir: apagados en reposo, como en Lyft, y en el color del texto con el cursor y al pulsar. En reposo.
    val SegmentedButtonItemUnselectedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Etiqueta y detalle del segmento sin elegir: apagados en reposo, como en Lyft, y en el color del texto con el cursor y al pulsar. Deshabilitado.
    val SegmentedButtonItemUnselectedTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Etiqueta y detalle del segmento sin elegir: apagados en reposo, como en Lyft, y en el color del texto con el cursor y al pulsar. Con el cursor encima.
    val SegmentedButtonItemUnselectedTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Fondo del contenedor, el del campo de solo lectura (text-field.box.bg.read-only): un carril hundido, para que la caja de superficie del elegido se vea encima. El fondo del campo editable, field.bg.default, es el mismo color que surface.raised en los dos temas (1,00:1) y la caja no se vería.
    val SegmentedButtonBg: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFE3E3E3)
    /// Borde del contenedor, el de los campos: es el límite del control y da 3:1 o más contra su fondo y contra las superficies en los dos temas (WCAG 1.4.11).
    val SegmentedButtonBorder: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    /// Grosor del borde del contenedor.
    val SegmentedButtonBorderWidth = 1.dp
    /// Tamaño del texto de detalle, menor que la etiqueta.
    val SegmentedButtonDetailFontSize = 12.sp
    /// Peso del texto de detalle, el del texto corrido: la etiqueta manda.
    val SegmentedButtonDetailFontWeight: FontWeight = FontWeight(400)
    /// Relleno encima de la etiqueta y debajo del detalle: con detalle, el alto lo da el contenido.
    val SegmentedButtonDetailPaddingVertical = 6.dp
    /// Familia de la etiqueta y del texto de detalle.
    val SegmentedButtonFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Tamaño de la etiqueta.
    val SegmentedButtonFontSize = 14.sp
    /// Peso de la etiqueta, el mismo elegida o no: cambiar de peso al elegir ensancharía el texto.
    val SegmentedButtonFontWeight: FontWeight = FontWeight(600)
    /// Separación entre dos segmentos: ninguna, para que sus áreas se toquen sin pisarse; el aire lo da el relleno horizontal de cada segmento.
    val SegmentedButtonGap = 0.dp
    /// Alto del contenedor con su borde y su relleno, el de un campo md (text-field.size.md.height), con config.type text o icon; con text es el mínimo: si una etiqueta se parte en dos líneas, el carril crece (padding-vertical). Con detail lo da el contenido (detail.padding-vertical). El segmento mide height menos dos veces padding y border-width; el área que se pulsa la escribe cada implementación de plataforma.
    val SegmentedButtonHeight = 40.dp
    /// Tamaño del icono con config.type icon, el icono solo en el segmento. El de delante de la etiqueta es leading.icon-size; la imagen de config.type image mide de alto lo mismo (image.height).
    val SegmentedButtonIconSize = 20.dp
    /// Alto de la imagen, el del icono solo (icon-size): el contenido del segmento mide 28 con el carril de 40, y deja 4 de aire arriba y abajo. El ancho sale de sus proporciones, como top-bar.logo.height, y como mucho es el del segmento sin su relleno (padding-horizontal a cada lado): si es más ancha, se reduce entera.
    val SegmentedButtonImageHeight = 20.dp
    /// Hueco entre el icono y la etiqueta, el del Button md (button.size.md.gap). No es segmented-button.gap, que separa dos segmentos.
    val SegmentedButtonLeadingGap = 8.dp
    /// Tamaño del icono delante de la etiqueta, el del Button md (button.size.md.icon-size) con la etiqueta de 14. No es segmented-button.icon-size, el del icono solo de config.type icon.
    val SegmentedButtonLeadingIconSize = 16.dp
    /// Interlineado de la etiqueta y del texto de detalle, también entre las dos líneas de una etiqueta partida.
    val SegmentedButtonLineHeight: Float = 1.3f
    /// Aire entre el borde del contenedor y los segmentos, por los cuatro lados: la caja del elegido se ve dentro del carril, y cabe el anillo de foco (focus.width más focus.offset) sin salirse del borde.
    val SegmentedButtonPadding = 4.dp
    /// Relleno a izquierda y derecha del texto o del icono de cada segmento.
    val SegmentedButtonPaddingHorizontal = 16.dp
    /// Aire mínimo encima y debajo del contenido del segmento con config.type text: con una línea no se nota, porque manda el alto (height menos dos veces padding y border-width); con la etiqueta partida en dos líneas, la separa del borde, y el segmento mide las dos líneas, este aire y su borde. Con detail manda detail.padding-vertical.
    val SegmentedButtonPaddingVertical = 4.dp
    /// Esquinas del contenedor, las de un campo (text-field.radius): ni la píldora del Tag ni la fila sin caja del Tabs.
    val SegmentedButtonRadius = 8.dp
    /// Lo que tarda la caja del elegido en deslizarse de un segmento a otro. Sin movimiento si la persona lo ha pedido en su sistema.
    val SegmentedButtonTransitionDurationMs: Int = 200
    /// Curva del deslizamiento de la caja: sale rápida y frena al llegar.
    val SegmentedButtonTransitionEasing: Easing = CubicBezierEasing(0f, 0f, 0.58f, 1f)
    val SelectOptionBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    val SelectOptionBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val SelectOptionBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Con el cursor y la opción activa con el teclado.
    val SelectOptionBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    /// El check de la elegida. Con la seminegrita, la marca sin depender del color.
    val SelectOptionCheckIcon: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// El check de la elegida cuando está deshabilitada: el mismo gris que su texto.
    val SelectOptionCheckIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    /// Anillo por dentro de la opción activa con el teclado, sobre el fondo de hover.
    val SelectOptionFocusRingColor: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val SelectOptionFocusRingWidth = 2.dp
    val SelectOptionFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Opción sin elegir.
    val SelectOptionFontWeight: FontWeight = FontWeight(400)
    val SelectOptionLineHeight: Float = 1.5f
    /// Sin radio: la opción ocupa el ancho de la lista y el radio es el de la lista.
    val SelectOptionRadius = 0.dp
    /// Opción elegida, en seminegrita.
    val SelectOptionSelectedFontWeight: FontWeight = FontWeight(600)
    val SelectOptionSizeLgFontSize = 16.sp
    val SelectOptionSizeLgGap = 8.dp
    /// En las apps, el alto de la fila es su área táctil: 48 dp en Android y 48 pt en iOS.
    val SelectOptionSizeLgHeight = 48.dp
    val SelectOptionSizeLgIcon = 20.dp
    val SelectOptionSizeLgPaddingHorizontal = 16.dp
    val SelectOptionSizeMdFontSize = 16.sp
    val SelectOptionSizeMdGap = 8.dp
    val SelectOptionSizeMdHeight = 40.dp
    val SelectOptionSizeMdIcon = 20.dp
    val SelectOptionSizeMdPaddingHorizontal = 12.dp
    val SelectOptionSizeSmFontSize = 14.sp
    /// Entre la etiqueta y el check.
    val SelectOptionSizeSmGap = 8.dp
    /// Alto de la fila.
    val SelectOptionSizeSmHeight = 32.dp
    val SelectOptionSizeSmIcon = 16.dp
    val SelectOptionSizeSmPaddingHorizontal = 8.dp
    val SelectOptionTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val SelectOptionTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val SelectOptionTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    val SelectOptionTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val SelectOptionTransitionDurationMs: Int = 100
    val SelectOptionTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    val SelectBoxBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val SelectBoxBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val SelectBoxBgFocus: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val SelectBoxBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val SelectBoxBgReadOnly: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFE3E3E3)
    val SelectBoxBorderWidthDefault = 1.dp
    /// Con foco, con la lista abierta y con error: el grosor y el color cambian a la vez, así que el foco no depende solo del color.
    val SelectBoxBorderWidthFocus = 2.dp
    /// 3:1 sobre las tres superficies en los dos temas (WCAG 1.4.11): field.border.default no llega.
    val SelectBoxBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val SelectBoxBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Con foco y con la lista abierta.
    val SelectBoxBorderFocus: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val SelectBoxBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    val SelectBoxBorderInvalid: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// El mismo que el reposo: 3:1 sobre las superficies (WCAG 1.4.11), porque el solo lectura recibe el foco. Se distingue por el fondo y porque no abre la lista.
    val SelectBoxBorderReadOnly: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val SelectErrorIcon: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val SelectErrorText: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val SelectFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Valor, ayuda y error.
    val SelectFontWeight: FontWeight = FontWeight(400)
    /// Texto de ayuda y de error.
    val SelectHelperFontSize = 12.sp
    /// Entre la caja y el texto de ayuda o de error.
    val SelectHelperGap = 4.dp
    /// Icono del texto de error.
    val SelectHelperIcon = 16.dp
    val SelectHelperTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val SelectHelperTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// El chevron, 3:1 sobre la caja.
    val SelectIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val SelectIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    /// Etiqueta, en los tres tamaños.
    val SelectLabelFontSize = 14.sp
    /// Etiqueta en seminegrita: se distingue del valor sin depender del color.
    val SelectLabelFontWeight: FontWeight = FontWeight(600)
    /// Entre la etiqueta y la caja.
    val SelectLabelGap = 6.dp
    val SelectLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val SelectLabelTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val SelectLineHeight: Float = 1.5f
    val SelectListBg: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Separa la lista de lo que tapa, también en Coppel Dark, donde la sombra apenas se ve.
    val SelectListBorder: Color = Color(0xFF8C8C8C)
    val SelectListBorderWidth = 1.dp
    /// Entre la caja y la lista.
    val SelectListGap = 4.dp
    /// La lista queda por encima del contenido de la página.
    val SelectListLayer: Float = 1000f
    /// Arriba y abajo de la primera y la última opción.
    val SelectListPaddingVertical = 4.dp
    val SelectListRadius = 8.dp
    val SelectListShadow: List<DsShadow> = listOf(DsShadow(0.dp, 4.dp, 8.dp, 0.dp, Color(0x4D000000), false))
    /// Radio de la caja, el mismo en los tres tamaños.
    val SelectRadius = 8.dp
    val SelectSizeLgFontSize = 16.sp
    val SelectSizeLgGap = 8.dp
    val SelectSizeLgHeight = 48.dp
    val SelectSizeLgIcon = 20.dp
    val SelectSizeLgPaddingHorizontal = 16.dp
    val SelectSizeMdFontSize = 16.sp
    val SelectSizeMdGap = 8.dp
    val SelectSizeMdHeight = 40.dp
    val SelectSizeMdIcon = 20.dp
    val SelectSizeMdPaddingHorizontal = 12.dp
    /// Texto de la opción elegida o del placeholder.
    val SelectSizeSmFontSize = 14.sp
    /// Entre el valor y el chevron.
    val SelectSizeSmGap = 6.dp
    /// Alto de la caja.
    val SelectSizeSmHeight = 32.dp
    val SelectSizeSmIcon = 16.dp
    val SelectSizeSmPaddingHorizontal = 8.dp
    /// Giro del chevron y aparición de la lista.
    val SelectTransitionDurationMs: Int = 100
    val SelectTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    val SelectValueTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val SelectValueTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    val SelectValueTextPlaceholder: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA0A0A0) else Color(0xFF6B6B6B)
    /// El placeholder de un campo vacío de solo lectura, sobre box.bg.read-only: 6,91:1 en Coppel Light y 8,49:1 en Coppel Dark. Con field.text.placeholder se quedaba en 4,15:1 en Light.
    val SelectValueTextPlaceholderReadOnly: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Grosor del borde sin elegir. Con field.border.strong da 3:1 sobre las tres superficies.
    val SelectionCardOptionBorderWidth = 1.dp
    /// Grosor del borde de la elegida y de la que tiene error. El grosor de más se dibuja hacia dentro: el contenido no se mueve.
    val SelectionCardOptionBorderWidthSelected = 2.dp
    /// Peso de la descripción.
    val SelectionCardOptionDescriptionFontWeight: FontWeight = FontWeight(400)
    /// Descripción.
    val SelectionCardOptionDescriptionTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Descripción de una tarjeta deshabilitada.
    val SelectionCardOptionDescriptionTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Separación entre el anillo y el borde.
    val SelectionCardOptionFocusRingOffset = 2.dp
    /// Grosor del anillo de foco.
    val SelectionCardOptionFocusRingWidth = 2.dp
    val SelectionCardOptionFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Peso del título, el de las etiquetas del Radio y del Checkbox. No cambia al elegir: el texto no se mueve.
    val SelectionCardOptionFontWeight: FontWeight = FontWeight(600)
    /// Relleno del círculo del indicador.
    val SelectionCardOptionIndicatorBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Relleno del círculo de una tarjeta deshabilitada.
    val SelectionCardOptionIndicatorBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Grosor del contorno del indicador, el del Radio.
    val SelectionCardOptionIndicatorBorderWidth = 2.dp
    val SelectionCardOptionLineHeight: Float = 1.5f
    /// Radio de las esquinas, el de la Card.
    val SelectionCardOptionRadius = 8.dp
    /// Fondo al pulsar.
    val SelectionCardOptionSelectedInvalidBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF3D0804) else Color(0xFFFFEBEA)
    /// Fondo.
    val SelectionCardOptionSelectedInvalidBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF3D0804) else Color(0xFFFFEBEA)
    /// Fondo de una tarjeta deshabilitada.
    val SelectionCardOptionSelectedInvalidBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Fondo con el cursor encima.
    val SelectionCardOptionSelectedInvalidBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF3D0804) else Color(0xFFFFEBEA)
    /// Borde al pulsar.
    val SelectionCardOptionSelectedInvalidBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    /// Borde.
    val SelectionCardOptionSelectedInvalidBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// Borde de una tarjeta deshabilitada.
    val SelectionCardOptionSelectedInvalidBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Borde con el cursor encima.
    val SelectionCardOptionSelectedInvalidBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF8E85) else Color(0xFFD43328)
    /// Punto del indicador al pulsar.
    val SelectionCardOptionSelectedInvalidDotActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    /// Punto del indicador.
    val SelectionCardOptionSelectedInvalidDotDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// Punto del indicador de una tarjeta deshabilitada.
    val SelectionCardOptionSelectedInvalidDotDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Punto del indicador con el cursor encima.
    val SelectionCardOptionSelectedInvalidDotHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF8E85) else Color(0xFFD43328)
    /// Anillo de foco de teclado, por fuera de la tarjeta.
    val SelectionCardOptionSelectedInvalidFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Contorno del indicador al pulsar.
    val SelectionCardOptionSelectedInvalidIndicatorActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    /// Contorno del indicador.
    val SelectionCardOptionSelectedInvalidIndicatorDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// Contorno del indicador de una tarjeta deshabilitada.
    val SelectionCardOptionSelectedInvalidIndicatorDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Contorno del indicador con el cursor encima.
    val SelectionCardOptionSelectedInvalidIndicatorHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF8E85) else Color(0xFFD43328)
    /// Título e icono al pulsar.
    val SelectionCardOptionSelectedInvalidTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Título e icono.
    val SelectionCardOptionSelectedInvalidTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Título e icono de una tarjeta deshabilitada.
    val SelectionCardOptionSelectedInvalidTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Título e icono con el cursor encima.
    val SelectionCardOptionSelectedInvalidTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Fondo al pulsar.
    val SelectionCardOptionSelectedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF060A1E) else Color(0xFFCAD2F3)
    /// Fondo.
    val SelectionCardOptionSelectedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF060A1E) else Color(0xFFCAD2F3)
    /// Fondo de una tarjeta deshabilitada.
    val SelectionCardOptionSelectedBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Fondo con el cursor encima.
    val SelectionCardOptionSelectedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF060A1E) else Color(0xFFCAD2F3)
    /// Borde al pulsar.
    val SelectionCardOptionSelectedBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    /// Borde.
    val SelectionCardOptionSelectedBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Borde de una tarjeta deshabilitada.
    val SelectionCardOptionSelectedBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Borde con el cursor encima.
    val SelectionCardOptionSelectedBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Punto del indicador al pulsar.
    val SelectionCardOptionSelectedDotActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    /// Punto del indicador.
    val SelectionCardOptionSelectedDotDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Punto del indicador de una tarjeta deshabilitada.
    val SelectionCardOptionSelectedDotDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Punto del indicador con el cursor encima.
    val SelectionCardOptionSelectedDotHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Anillo de foco de teclado, por fuera de la tarjeta.
    val SelectionCardOptionSelectedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Contorno del indicador al pulsar.
    val SelectionCardOptionSelectedIndicatorActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    /// Contorno del indicador.
    val SelectionCardOptionSelectedIndicatorDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Contorno del indicador de una tarjeta deshabilitada.
    val SelectionCardOptionSelectedIndicatorDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Contorno del indicador con el cursor encima.
    val SelectionCardOptionSelectedIndicatorHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Título e icono al pulsar.
    val SelectionCardOptionSelectedTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Título e icono.
    val SelectionCardOptionSelectedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Título e icono de una tarjeta deshabilitada.
    val SelectionCardOptionSelectedTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Título e icono con el cursor encima.
    val SelectionCardOptionSelectedTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val SelectionCardOptionSizeMdDescriptionFontSize = 14.sp
    val SelectionCardOptionSizeMdDot = 10.dp
    val SelectionCardOptionSizeMdFontSize = 16.sp
    val SelectionCardOptionSizeMdGap = 12.dp
    val SelectionCardOptionSizeMdIconSize = 24.dp
    val SelectionCardOptionSizeMdIndicator = 20.dp
    val SelectionCardOptionSizeMdPaddingHorizontal = 16.dp
    val SelectionCardOptionSizeMdPaddingVertical = 16.dp
    /// Descripción.
    val SelectionCardOptionSizeSmDescriptionFontSize = 12.sp
    /// Diámetro del punto: la mitad del indicador.
    val SelectionCardOptionSizeSmDot = 8.dp
    /// Título.
    val SelectionCardOptionSizeSmFontSize = 14.sp
    /// Separación entre el icono, los textos y el indicador.
    val SelectionCardOptionSizeSmGap = 8.dp
    /// Lado del icono.
    val SelectionCardOptionSizeSmIconSize = 20.dp
    /// Diámetro del indicador.
    val SelectionCardOptionSizeSmIndicator = 16.dp
    /// Relleno de los lados.
    val SelectionCardOptionSizeSmPaddingHorizontal = 12.dp
    /// Relleno de arriba y de abajo.
    val SelectionCardOptionSizeSmPaddingVertical = 12.dp
    /// Separación entre el título y la descripción.
    val SelectionCardOptionTextGap = 2.dp
    /// Lo que tardan el borde, el fondo y el punto en cambiar.
    val SelectionCardOptionTransitionDurationMs: Int = 100
    /// Curva de ese cambio.
    val SelectionCardOptionTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Fondo al pulsar.
    val SelectionCardOptionUnselectedInvalidBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fondo.
    val SelectionCardOptionUnselectedInvalidBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fondo de una tarjeta deshabilitada.
    val SelectionCardOptionUnselectedInvalidBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Fondo con el cursor encima.
    val SelectionCardOptionUnselectedInvalidBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Borde al pulsar.
    val SelectionCardOptionUnselectedInvalidBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    /// Borde.
    val SelectionCardOptionUnselectedInvalidBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// Borde de una tarjeta deshabilitada.
    val SelectionCardOptionUnselectedInvalidBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Borde con el cursor encima.
    val SelectionCardOptionUnselectedInvalidBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF8E85) else Color(0xFFD43328)
    /// Anillo de foco de teclado, por fuera de la tarjeta.
    val SelectionCardOptionUnselectedInvalidFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Contorno del indicador al pulsar.
    val SelectionCardOptionUnselectedInvalidIndicatorActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    /// Contorno del indicador.
    val SelectionCardOptionUnselectedInvalidIndicatorDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// Contorno del indicador de una tarjeta deshabilitada.
    val SelectionCardOptionUnselectedInvalidIndicatorDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Contorno del indicador con el cursor encima.
    val SelectionCardOptionUnselectedInvalidIndicatorHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF8E85) else Color(0xFFD43328)
    /// Título e icono al pulsar.
    val SelectionCardOptionUnselectedInvalidTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Título e icono.
    val SelectionCardOptionUnselectedInvalidTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Título e icono de una tarjeta deshabilitada.
    val SelectionCardOptionUnselectedInvalidTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Título e icono con el cursor encima.
    val SelectionCardOptionUnselectedInvalidTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Fondo al pulsar.
    val SelectionCardOptionUnselectedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fondo.
    val SelectionCardOptionUnselectedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fondo de una tarjeta deshabilitada.
    val SelectionCardOptionUnselectedBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Fondo con el cursor encima.
    val SelectionCardOptionUnselectedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Borde al pulsar.
    val SelectionCardOptionUnselectedBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    /// Borde.
    val SelectionCardOptionUnselectedBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    /// Borde de una tarjeta deshabilitada.
    val SelectionCardOptionUnselectedBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Borde con el cursor encima.
    val SelectionCardOptionUnselectedBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Anillo de foco de teclado, por fuera de la tarjeta.
    val SelectionCardOptionUnselectedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Contorno del indicador al pulsar.
    val SelectionCardOptionUnselectedIndicatorActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    /// Contorno del indicador.
    val SelectionCardOptionUnselectedIndicatorDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    /// Contorno del indicador de una tarjeta deshabilitada.
    val SelectionCardOptionUnselectedIndicatorDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Contorno del indicador con el cursor encima.
    val SelectionCardOptionUnselectedIndicatorHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Título e icono al pulsar.
    val SelectionCardOptionUnselectedTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Título e icono.
    val SelectionCardOptionUnselectedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Título e icono de una tarjeta deshabilitada.
    val SelectionCardOptionUnselectedTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Título e icono con el cursor encima.
    val SelectionCardOptionUnselectedTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// El tono deep, como el del RadioGroup.
    val SelectionCardErrorTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val SelectionCardFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Entre tarjetas en fila, y entre filas cuando pasan a la siguiente.
    val SelectionCardGapHorizontal = 12.dp
    /// Entre tarjetas en columna.
    val SelectionCardGapVertical = 12.dp
    val SelectionCardHelperFontSize = 12.sp
    val SelectionCardHelperFontWeight: FontWeight = FontWeight(400)
    val SelectionCardHelperTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val SelectionCardHelperTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val SelectionCardLegendFontSize = 16.sp
    val SelectionCardLegendFontWeight: FontWeight = FontWeight(600)
    /// De la leyenda a las tarjetas.
    val SelectionCardLegendGap = 8.dp
    val SelectionCardLegendTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val SelectionCardLegendTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val SelectionCardLineHeight: Float = 1.5f
    /// De las tarjetas al texto de ayuda o de error.
    val SelectionCardTextGap = 4.dp
    val ShadowLg: List<DsShadow> = listOf(DsShadow(0.dp, 8.dp, 16.dp, 0.dp, Color(0x4D000000), false))
    val ShadowMd: List<DsShadow> = listOf(DsShadow(0.dp, 4.dp, 8.dp, 0.dp, Color(0x4D000000), false))
    val ShadowSm: List<DsShadow> = listOf(DsShadow(0.dp, 2.dp, 4.dp, 0.dp, Color(0x4D000000), false))
    val ShadowXl: List<DsShadow> = listOf(DsShadow(0.dp, 16.dp, 32.dp, 0.dp, Color(0x4D000000), false))
    val ShadowXs: List<DsShadow> = listOf(DsShadow(0.dp, 1.dp, 2.dp, 0.dp, Color(0x4D000000), false))
    /// Control grande.
    val SizeControlLg = 48.dp
    /// Control por defecto.
    val SizeControlMd = 40.dp
    /// Control pequeño.
    val SizeControlSm = 32.dp
    /// Ancho máximo grande: el del contenedor sm.
    val SizeDialogLg = 640.dp
    /// Ancho máximo mediano.
    val SizeDialogMd = 560.dp
    /// Ancho máximo pequeño.
    val SizeDialogSm = 400.dp
    /// Indicadores que ocupan una sección o una pantalla entera, como el Spinner grande.
    val SizeIcon2xl = 48.dp
    /// Por defecto: botones y navegación.
    val SizeIconLg = 24.dp
    /// Botones pequeños, campos de formulario.
    val SizeIconMd = 20.dp
    /// En línea con texto, badges, indicadores.
    val SizeIconSm = 16.dp
    /// Cabeceras, estados vacíos, destacados.
    val SizeIconXl = 32.dp
    /// Icono de un control pequeño.
    val SizeIconXs = 14.dp
    /// Ancho máximo: el del contenedor sm.
    val SizeMessageMaxWidth = 640.dp
    /// Ancho mínimo.
    val SizeMessageMinWidth = 288.dp
    /// Color del círculo.
    val SkeletonCircleBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Esquinas: redondo del todo.
    val SkeletonCircleRadius = 999.dp
    /// Cada ida o vuelta del pulso: de opacidad completa a pulse-opacity, o de vuelta. El ciclo entero dura el doble.
    val SkeletonPulseDurationMs: Int = 1000
    /// Curva del pulso: arranca y frena en cada ida o vuelta. La lineal, motion.easing.loop, es la de un giro continuo.
    val SkeletonPulseEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// El punto más tenue del pulso. Con «reducir movimiento» no hay pulso: la forma se queda con opacidad completa.
    val SkeletonPulseOpacity: Float = 0.5f
    /// Color del rectángulo.
    val SkeletonRectangleBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Esquinas del rectángulo.
    val SkeletonRectangleRadius = 8.dp
    /// Color de cada línea.
    val SkeletonTextBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Alto de cada línea: el de un texto de cuerpo md.
    val SkeletonTextHeight = 14.dp
    /// Separación entre líneas: con el alto, una línea de texto de cuerpo.
    val SkeletonTextLineGap = 8.dp
    /// Esquinas de cada línea.
    val SkeletonTextRadius = 4.dp
    /// Color del relleno.
    val SliderFillBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Color del relleno con state.disabled.
    val SliderFillBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Separación entre el pulgar y su anillo de foco.
    val SliderFocusRingOffset = 2.dp
    /// Grosor del anillo de foco.
    val SliderFocusRingWidth = 2.dp
    /// Familia de la etiqueta, el valor y los límites.
    val SliderFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Peso de la etiqueta y del valor. En Sharp Sans, el 400 pinta muy poca tinta para un texto de 14 a 16 px.
    val SliderFontWeight: FontWeight = FontWeight(600)
    /// Separación entre la línea de la etiqueta y el valor, y la pista.
    val SliderLabelGap = 8.dp
    /// Color de la etiqueta.
    val SliderLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Color de la etiqueta con state.disabled.
    val SliderLabelTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Tamaño de los límites.
    val SliderLimitFontSize = 12.sp
    /// Peso de los límites: secundarios a la etiqueta y al valor.
    val SliderLimitFontWeight: FontWeight = FontWeight(400)
    /// Separación entre la pista y los límites.
    val SliderLimitGap = 4.dp
    /// Color de los límites.
    val SliderLimitTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Color de los límites con state.disabled.
    val SliderLimitTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Interlineado de la etiqueta, el valor y los límites.
    val SliderLineHeight: Float = 1.3f
    /// Diámetro de una marca de paso.
    val SliderMarkSize = 2.dp
    /// Color de una marca sobre el relleno.
    val SliderMarkFillDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Color de una marca sobre el relleno con state.disabled.
    val SliderMarkFillDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Color de una marca sobre la pista.
    val SliderMarkTrackDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Color de una marca sobre la pista con state.disabled.
    val SliderMarkTrackDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Esquinas de la pista, del relleno, de las marcas, de los puntos de fin y del pulgar: redondas.
    val SliderRadius = 999.dp
    /// Tamaño de la etiqueta y del valor.
    val SliderSizeLgFontSize = 16.sp
    /// Grosor de la pista y del relleno, y diámetro de los puntos de fin.
    val SliderSizeLgHeight = 6.dp
    /// Diámetro del pulgar.
    val SliderSizeLgThumb = 24.dp
    /// Tamaño de la etiqueta y del valor.
    val SliderSizeMdFontSize = 14.sp
    /// Grosor de la pista y del relleno, y diámetro de los puntos de fin.
    val SliderSizeMdHeight = 4.dp
    /// Diámetro del pulgar.
    val SliderSizeMdThumb = 20.dp
    /// Color de los puntos de fin: el del relleno, para que el final de la escala se vea con 3:1.
    val SliderStopBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Color de los puntos de fin con state.disabled.
    val SliderStopBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Color del pulgar mientras se pulsa o se arrastra.
    val SliderThumbBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF102375)
    /// Color del pulgar en reposo: el del relleno.
    val SliderThumbBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Color del pulgar con state.disabled.
    val SliderThumbBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Color del pulgar con el cursor encima.
    val SliderThumbBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Anillo de foco de teclado alrededor del pulgar enfocado.
    val SliderThumbFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Hueco entre cada pulgar y la pista: el pulgar y el relleno solo tocan la superficie.
    val SliderTrackGap = 4.dp
    /// Color de la pista. Es decorativa: el final lo marcan los puntos de fin y el valor lo dice el texto.
    val SliderTrackBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Color de la pista con state.disabled: no cambia.
    val SliderTrackBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Lo que tarda el pulgar en cambiar de color, y en llegar a su sitio al tocar en la pista o con las teclas. Con «reducir movimiento», sin transición.
    val SliderTransitionDurationMs: Int = 100
    /// Curva de esa transición.
    val SliderTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Separación entre la etiqueta y el valor, en la misma línea.
    val SliderValueGap = 8.dp
    /// Color del valor.
    val SliderValueTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Color del valor con state.disabled.
    val SliderValueTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val Space0 = 0.dp
    val Space1 = 1.dp
    val Space2 = 2.dp
    val Space3 = 3.dp
    val Space4 = 4.dp
    val Space6 = 6.dp
    val Space8 = 8.dp
    val Space10 = 10.dp
    val Space11 = 11.dp
    val Space12 = 12.dp
    val Space14 = 14.dp
    val Space16 = 16.dp
    val Space18 = 18.dp
    val Space20 = 20.dp
    val Space24 = 24.dp
    val Space28 = 28.dp
    val Space32 = 32.dp
    val Space36 = 36.dp
    val Space40 = 40.dp
    val Space48 = 48.dp
    val Space52 = 52.dp
    val Space56 = 56.dp
    val Space64 = 64.dp
    val Space76 = 76.dp
    val Space90 = 90.dp
    val Space114 = 114.dp
    val Space140 = 140.dp
    val Space288 = 288.dp
    val Space400 = 400.dp
    val Space560 = 560.dp
    /// Ajuste óptico de 2 px, para alinear texto con un icono.
    val Spacing2 = 2.dp
    /// Espaciado de 4 px
    val Spacing4 = 4.dp
    /// Separación entre icono y texto en un control pequeño.
    val Spacing6 = 6.dp
    /// Espaciado de 8 px
    val Spacing8 = 8.dp
    /// Espaciado de 10 px. Nace para el punto del Radio de tamaño lg, la mitad de su control.
    val Spacing10 = 10.dp
    /// Espaciado de 12 px
    val Spacing12 = 12.dp
    /// Espaciado de 16 px
    val Spacing16 = 16.dp
    /// Espaciado de 20 px
    val Spacing20 = 20.dp
    /// Espaciado de 24 px
    val Spacing24 = 24.dp
    /// Espaciado de 32 px
    val Spacing32 = 32.dp
    /// Espaciado de 40 px
    val Spacing40 = 40.dp
    /// Espaciado de 48 px
    val Spacing48 = 48.dp
    /// Espaciado de 56 px
    val Spacing56 = 56.dp
    /// Espaciado de 0 px
    val SpacingNone = 0.dp
    /// El azul marino de Coppel (color.navy.600) en Coppel Light; en Coppel Dark, el claro de los iconos, para que se siga viendo.
    val SpinnerBrandNavyDot: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// El amarillo del símbolo de Coppel, igual en los dos temas. Da 1,51:1 sobre una superficie clara: con brand, la etiqueta se ve siempre.
    val SpinnerBrandDot: Color = Color(0xFFF0D224)
    /// Familia de la etiqueta.
    val SpinnerFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Peso de la etiqueta: 600, como el mensaje del Alert.
    val SpinnerFontWeight: FontWeight = FontWeight(600)
    /// Color del icono loader: 3:1 sobre las tres superficies en los dos temas.
    val SpinnerIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Interlineado de la etiqueta.
    val SpinnerLineHeight: Float = 1.5f
    /// Lo que tarda una vuelta del indicador. Con «reducir movimiento», no gira.
    val SpinnerRotationDurationMs: Int = 1000
    /// Curva del giro: constante, para que no parezca que se atasca.
    val SpinnerRotationEasing: Easing = CubicBezierEasing(0f, 0f, 1f, 1f)
    /// Lado del indicador, para una sección o una pantalla entera: el mayor de la escala de iconos.
    val SpinnerSizeLgBox = 48.dp
    /// Tamaño de la etiqueta.
    val SpinnerSizeLgFontSize = 16.sp
    /// Separación entre el indicador y la etiqueta.
    val SpinnerSizeLgGap = 12.dp
    /// Lado del indicador, para un bloque de la pantalla.
    val SpinnerSizeMdBox = 32.dp
    /// Tamaño de la etiqueta.
    val SpinnerSizeMdFontSize = 14.sp
    /// Separación entre el indicador y la etiqueta.
    val SpinnerSizeMdGap = 8.dp
    /// Lado del indicador, junto a un texto o dentro de una fila.
    val SpinnerSizeSmBox = 16.dp
    /// Tamaño de la etiqueta.
    val SpinnerSizeSmFontSize = 12.sp
    /// Separación entre el indicador y la etiqueta.
    val SpinnerSizeSmGap = 4.dp
    /// Color de la etiqueta.
    val SpinnerTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Color principal de un spot de BanCoppel y Afore.
    val SpotAccentBancoppel: Color = Color(0xFF1CA8F7)
    /// Color principal de un spot de Coppel.
    val SpotAccentCoppel: Color = Color(0xFFF0D224)
    /// Color principal de un spot de Coppel Max.
    val SpotAccentMax: Color = Color(0xFF7D42FF)
    /// Contorno del indicador.
    val StepperStepBorderWidth = 2.dp
    /// Relleno del indicador: lo que ya se completó.
    val StepperStepCompleteBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val StepperStepCompleteBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Del indicador al del paso siguiente: tramo ya recorrido.
    val StepperStepCompleteConnector: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// La marca check sobre el relleno.
    val StepperStepCompleteIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val StepperStepCompleteLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// En columna: hueco entre el conector y cada indicador. En fila es stepper.gap.horizontal.
    val StepperStepConnectorGap = 4.dp
    /// Grosor del conector.
    val StepperStepConnectorWidth = 2.dp
    /// Etiqueta del paso actual, con el mismo peso que las demás: lo distinguen su relleno y su número.
    val StepperStepCurrentFontWeight: FontWeight = FontWeight(600)
    val StepperStepCurrentBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val StepperStepCurrentBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Tramo que queda por recorrer.
    val StepperStepCurrentConnector: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// El icono de data.icon sobre el relleno.
    val StepperStepCurrentIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val StepperStepCurrentLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Tramo del conector ya recorrido dentro del paso actual (state.progress): lo que ya se completó, como el relleno del ProgressBar.
    val StepperStepCurrentProgress: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Punto al final del avance: dónde va la tarea del paso. Del color del relleno, que llega a 3:1 sobre las tres superficies.
    val StepperStepCurrentProgressDot: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// El número sobre el relleno.
    val StepperStepCurrentTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// La descripción.
    val StepperStepDescriptionFontWeight: FontWeight = FontWeight(400)
    /// La descripción del paso, en cualquier estado.
    val StepperStepDescriptionTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val StepperStepFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Etiqueta de los pasos completados y pendientes: el nombre del paso pesa más que su descripción.
    val StepperStepFontWeight: FontWeight = FontWeight(600)
    val StepperStepLineHeight: Float = 1.5f
    /// El número dentro del indicador.
    val StepperStepNumberFontWeight: FontWeight = FontWeight(600)
    val StepperStepPendingBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// El mismo contorno que el Radio sin marcar: llega a 3:1 sobre las tres superficies en los dos temas.
    val StepperStepPendingBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val StepperStepPendingConnector: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// El icono de data.icon, del color del número.
    val StepperStepPendingIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val StepperStepPendingLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// El número.
    val StepperStepPendingTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// El indicador es un círculo.
    val StepperStepRadius = 999.dp
    val StepperStepSizeMdBox = 32.dp
    val StepperStepSizeMdContentOffset = 4.dp
    val StepperStepSizeMdDescriptionFontSize = 14.sp
    val StepperStepSizeMdFontSize = 16.sp
    val StepperStepSizeMdGap = 8.dp
    val StepperStepSizeMdIcon = 20.dp
    val StepperStepSizeMdNumberFontSize = 14.sp
    val StepperStepSizeMdProgressDot = 8.dp
    /// Diámetro del indicador.
    val StepperStepSizeSmBox = 24.dp
    /// En columna: lo que baja el texto para alinear su primera línea con el indicador.
    val StepperStepSizeSmContentOffset = 2.dp
    val StepperStepSizeSmDescriptionFontSize = 12.sp
    /// La etiqueta.
    val StepperStepSizeSmFontSize = 14.sp
    /// Entre el indicador y la etiqueta.
    val StepperStepSizeSmGap = 8.dp
    /// La marca y el icono dentro del indicador.
    val StepperStepSizeSmIcon = 16.dp
    /// El número dentro del indicador.
    val StepperStepSizeSmNumberFontSize = 12.sp
    /// Diámetro del punto del avance: mayor que el grosor del conector, para que se vea.
    val StepperStepSizeSmProgressDot = 6.dp
    /// En fila: entre la etiqueta de un paso y la del siguiente, y a cada lado de la línea, entre ella y los dos círculos.
    val StepperGapHorizontal = 12.dp
    /// En columna: entre el final de un paso (su etiqueta o su descripción) y el siguiente. El conector lo cruza.
    val StepperGapVertical = 24.dp
    val Stroke0 = 0.dp
    val Stroke1 = 1.dp
    val Stroke2 = 2.dp
    val Stroke3 = 3.dp
    /// Fondo general de la página, en la web y en la app: blanco en Coppel Light. Para un relleno gris sutil, surface.background.subtle.
    val SurfaceBackgroundDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFFFFFFF)
    /// Fondo primario elevado
    val SurfaceBackgroundPrimary: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFC9C9C9)
    /// Relleno gris sutil sobre la página: un campo de solo lectura, la banda de una tabla, la caja del badge neutral.
    val SurfaceBackgroundSubtle: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFE3E3E3)
    /// Fondo de un campo o control deshabilitado.
    val SurfaceDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Superficie invertida, azul marino de la marca.
    val SurfaceInverseDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCDD7ED) else Color(0xFF081754)
    /// Fondo del aviso de cantidad: 3:1 sobre surface.raised, surface.background.subtle y surface.background.primary.
    val SurfaceNotificationDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF7269) else Color(0xFFA1221A)
    /// Velo detrás de un modal o un drawer.
    val SurfaceOverlay: Color = Color(0x80000000)
    /// Fondo de una promoción que se pulsa, al pulsarla. Texto blanco: 11,65:1.
    val SurfacePromotionActive: Color = Color(0xFF70150F)
    /// Fondo de una promoción.
    val SurfacePromotionDefault: Color = Color(0xFFD43328)
    /// Fondo de una promoción que se pulsa, con el cursor encima. Texto blanco: 7,61:1.
    val SurfacePromotionHover: Color = Color(0xFFA1221A)
    /// Tarjetas, menús, popovers y modales sobre el fondo.
    val SurfaceRaised: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fila, opción o pestaña seleccionada. En Coppel Light vale lo mismo que surface.states.hover-subtle; en Coppel Dark es un azul más oscuro (blue.900), para que la fila seleccionada se separe de la banda y del cursor.
    val SurfaceSelected: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF060A1E) else Color(0xFFCAD2F3)
    /// Fondo suave en active (sobre transparente)
    val SurfaceStatesActiveSubtle: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    /// Error: fondo intenso (badge o barra). Mismo valor que text.states.error.default.
    val SurfaceStatesErrorStrong: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF7269) else Color(0xFFFF594D)
    /// Error: fondo suave de alertas, toasts y badges.
    val SurfaceStatesErrorSubtle: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF3D0804) else Color(0xFFFFEBEA)
    /// Fondo suave en hover (sobre transparente)
    val SurfaceStatesHoverSubtle: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    /// Información: fondo intenso (badge o barra). Mismo valor que text.states.information.default.
    val SurfaceStatesInformationStrong: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1CA8F7) else Color(0xFF0594E8)
    /// Información: fondo suave de alertas, toasts y badges.
    val SurfaceStatesInformationSubtle: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF042437) else Color(0xFFEEF8FE)
    /// Éxito: fondo intenso (badge o barra). Mismo valor que text.states.success.default.
    val SurfaceStatesSuccessStrong: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF25E970) else Color(0xFF0ABF4F)
    /// Éxito: fondo suave de alertas, toasts y badges.
    val SurfaceStatesSuccessSubtle: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF013214) else Color(0xFFE5FAED)
    /// Advertencia: fondo intenso (badge o barra). Mismo valor que text.states.warning.default.
    val SurfaceStatesWarningStrong: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAE43) else Color(0xFFF3971B)
    /// Advertencia: fondo suave de alertas, toasts y badges.
    val SurfaceStatesWarningSubtle: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF442804) else Color(0xFFFFF6EB)
    /// Grosor del contorno del carril.
    val SwitchBorderWidth = 2.dp
    val SwitchCheckedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    val SwitchCheckedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val SwitchCheckedBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    val SwitchCheckedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    val SwitchCheckedBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    val SwitchCheckedBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val SwitchCheckedBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    val SwitchCheckedBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Anillo de foco de teclado alrededor del carril.
    val SwitchCheckedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val SwitchCheckedThumbActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val SwitchCheckedThumbDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val SwitchCheckedThumbDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFFFFFFFF)
    val SwitchCheckedThumbHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    val SwitchFocusRingOffset = 2.dp
    val SwitchFocusRingWidth = 2.dp
    val SwitchFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Peso de la etiqueta, el mismo que en el Checkbox: en Book (font-weight.body), la familia del DSDD pinta el 65 % de la tinta del Poppins Regular de producción.
    val SwitchFontWeight: FontWeight = FontWeight(600)
    /// Texto de ayuda.
    val SwitchHelperFontSize = 12.sp
    /// Peso del texto de ayuda.
    val SwitchHelperFontWeight: FontWeight = FontWeight(400)
    val SwitchHelperTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val SwitchHelperTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val SwitchLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val SwitchLabelTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val SwitchLineHeight: Float = 1.5f
    /// Radio del carril y del pulgar: píldora y círculo.
    val SwitchRadius = 999.dp
    val SwitchSizeLgContentOffset = 4.dp
    val SwitchSizeLgFontSize = 16.sp
    val SwitchSizeLgGap = 16.dp
    val SwitchSizeLgHeight = 32.dp
    val SwitchSizeLgThumb = 24.dp
    val SwitchSizeLgWidth = 56.dp
    val SwitchSizeMdContentOffset = 0.dp
    val SwitchSizeMdFontSize = 16.sp
    val SwitchSizeMdGap = 12.dp
    val SwitchSizeMdHeight = 24.dp
    val SwitchSizeMdThumb = 16.dp
    val SwitchSizeMdWidth = 40.dp
    /// Lo que baja el texto para alinear su primera línea con el carril.
    val SwitchSizeSmContentOffset = 2.dp
    /// Etiqueta.
    val SwitchSizeSmFontSize = 14.sp
    /// Separación entre la etiqueta y el carril.
    val SwitchSizeSmGap = 8.dp
    /// Alto del carril.
    val SwitchSizeSmHeight = 20.dp
    /// Diámetro del pulgar.
    val SwitchSizeSmThumb = 12.dp
    /// Ancho del carril.
    val SwitchSizeSmWidth = 32.dp
    /// Separación entre la etiqueta y el texto de ayuda.
    val SwitchTextGap = 2.dp
    /// Separación entre el pulgar y el borde exterior del carril, en los dos extremos.
    val SwitchThumbInset = 4.dp
    /// El pulgar se desliza y el carril cambia de color. Con «reducir movimiento», cambia sin desplazamiento.
    val SwitchTransitionDurationMs: Int = 100
    val SwitchTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    val SwitchUncheckedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val SwitchUncheckedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val SwitchUncheckedBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val SwitchUncheckedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val SwitchUncheckedBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    val SwitchUncheckedBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val SwitchUncheckedBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    val SwitchUncheckedBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    /// Anillo de foco de teclado alrededor del carril.
    val SwitchUncheckedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val SwitchUncheckedThumbActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    val SwitchUncheckedThumbDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val SwitchUncheckedThumbDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val SwitchUncheckedThumbHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    /// Separación del anillo de foco, por dentro de la pestaña para que no lo corte la fila al desplazarse.
    val TabFocusRingOffset = 2.dp
    /// Grosor del anillo de foco.
    val TabFocusRingWidth = 2.dp
    /// Familia de la etiqueta.
    val TabFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Tamaño de la etiqueta.
    val TabFontSize = 14.sp
    /// Peso de la etiqueta, el mismo elegida o no: cambiar de peso al elegir movería las pestañas vecinas.
    val TabFontWeight: FontWeight = FontWeight(600)
    /// Separación entre la etiqueta y el contador.
    val TabGap = 8.dp
    /// Alto de la pestaña, que es también su área táctil en las apps.
    val TabHeight = 48.dp
    /// Grosor de la línea del indicador de la pestaña elegida.
    val TabIndicatorHeight = 3.dp
    /// Interlineado de la etiqueta: una sola línea.
    val TabLineHeight: Float = 1.3f
    /// Relleno a izquierda y derecha de la etiqueta.
    val TabPaddingHorizontal = 16.dp
    /// Fondo de la pestaña: transparente en reposo y sombreado al interactuar. Al pulsar.
    val TabSelectedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    /// Fondo de la pestaña: transparente en reposo y sombreado al interactuar. En reposo.
    val TabSelectedBgDefault: Color = Color(0x00000000)
    /// Fondo de la pestaña: transparente en reposo y sombreado al interactuar. Con el cursor encima.
    val TabSelectedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    /// Anillo de foco de teclado.
    val TabSelectedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Línea del indicador. Del color de acción. Al pulsar.
    val TabSelectedIndicatorActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF102375)
    /// Línea del indicador. Del color de acción. En reposo.
    val TabSelectedIndicatorDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Línea del indicador. Del color de acción. Con el cursor encima.
    val TabSelectedIndicatorHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Etiqueta. Al pulsar.
    val TabSelectedTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Etiqueta. En reposo.
    val TabSelectedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Etiqueta. Con el cursor encima.
    val TabSelectedTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Lo que tarda en cambiar el fondo, el color de la etiqueta y el indicador.
    val TabTransitionDurationMs: Int = 100
    /// Curva de esa transición.
    val TabTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Fondo de la pestaña: transparente en reposo y sombreado al interactuar. Al pulsar.
    val TabUnselectedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    /// Fondo de la pestaña: transparente en reposo y sombreado al interactuar. En reposo.
    val TabUnselectedBgDefault: Color = Color(0x00000000)
    /// Fondo de la pestaña: transparente en reposo y sombreado al interactuar. Con el cursor encima.
    val TabUnselectedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    /// Anillo de foco de teclado.
    val TabUnselectedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Línea del indicador. Transparente: solo la lleva la elegida. Al pulsar.
    val TabUnselectedIndicatorActive: Color = Color(0x00000000)
    /// Línea del indicador. Transparente: solo la lleva la elegida. En reposo.
    val TabUnselectedIndicatorDefault: Color = Color(0x00000000)
    /// Línea del indicador. Transparente: solo la lleva la elegida. Con el cursor encima.
    val TabUnselectedIndicatorHover: Color = Color(0x00000000)
    /// Etiqueta. Se oscurece con el cursor y al pulsar. Al pulsar.
    val TabUnselectedTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Etiqueta. Se oscurece con el cursor y al pulsar. En reposo.
    val TabUnselectedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Etiqueta. Se oscurece con el cursor y al pulsar. Con el cursor encima.
    val TabUnselectedTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TableHeaderCellBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    val TableHeaderCellBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val TableHeaderCellBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val TableHeaderCellBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    val TableHeaderCellBorderActive: Color = Color(0x00000000)
    val TableHeaderCellBorderDefault: Color = Color(0x00000000)
    val TableHeaderCellBorderDisabled: Color = Color(0x00000000)
    val TableHeaderCellBorderHover: Color = Color(0x00000000)
    /// Anillo de foco de teclado, dentro de la celda que se puede ordenar.
    val TableHeaderCellFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// El anillo va dentro de la celda: fuera lo taparían sus vecinas.
    val TableHeaderCellFocusRingOffset = 0.dp
    val TableHeaderCellFocusRingWidth = 2.dp
    val TableHeaderCellFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Seminegrita: el título de la columna se distingue de los datos sin mayúsculas sostenidas.
    val TableHeaderCellFontWeight: FontWeight = FontWeight(600)
    /// Entre el título y el indicador de orden.
    val TableHeaderCellGap = 4.dp
    val TableHeaderCellIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TableHeaderCellIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TableHeaderCellIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val TableHeaderCellIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TableHeaderCellLineHeight: Float = 1.3f
    /// Sin redondeo: la celda casa con sus vecinas.
    val TableHeaderCellRadius = 0.dp
    val TableHeaderCellSizeMdFontSize = 14.sp
    /// Alto mínimo de la celda: el de las filas md.
    val TableHeaderCellSizeMdHeight = 48.dp
    val TableHeaderCellSizeMdIconSize = 16.dp
    val TableHeaderCellSizeSmFontSize = 14.sp
    /// Alto mínimo de la celda: el de las filas sm.
    val TableHeaderCellSizeSmHeight = 40.dp
    val TableHeaderCellSizeSmIconSize = 16.dp
    val TableHeaderCellTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TableHeaderCellTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TableHeaderCellTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val TableHeaderCellTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TableHeaderCellTransitionDurationMs: Int = 100
    val TableHeaderCellTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Relleno arriba y abajo de las acciones: los IconButton ya miden casi el alto de la fila.
    val TableRowActionsPaddingVertical = 4.dp
    val TableRowBorderWidth = 1.dp
    val TableRowDefaultBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFE3E3E3)
    val TableRowDefaultBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val TableRowDefaultBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val TableRowDefaultBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFE3E3E3)
    val TableRowDefaultBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val TableRowDefaultBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val TableRowDefaultBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val TableRowDefaultBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val TableRowDefaultTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TableRowDefaultTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TableRowDefaultTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val TableRowDefaultTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Entre el dato principal y el secundario de una celda combinada.
    val TableRowDescriptionGap = 2.dp
    val TableRowDescriptionTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Peso del dato principal de una celda combinada y del dato que más ayuda a decidir.
    val TableRowEmphasisFontWeight: FontWeight = FontWeight(600)
    /// Color del ✗.
    val TableRowExcludedIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val TableRowFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    val TableRowFontWeight: FontWeight = FontWeight(400)
    /// Color del ✓: 3,43:1 o más sobre los fondos de la fila en Light y 9,94:1 en Dark.
    val TableRowIncludedIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1EDBE) else Color(0xFF037F32)
    val TableRowIndicatorWidth = 3.dp
    /// La franja de la fila seleccionada, en su borde de inicio: 4,68:1 (Coppel Light) y 5,55:1 (Coppel Dark) contra su fondo.
    val TableRowIndicatorDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val TableRowLineHeight: Float = 1.5f
    /// Sin redondeo: la fila ocupa el ancho de la tabla.
    val TableRowRadius = 0.dp
    /// Fondo de la fila seleccionada.
    val TableRowSelectedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF060A1E) else Color(0xFFCAD2F3)
    val TableRowSelectedBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val TableRowSelectedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TableRowSizeMdFontSize = 14.sp
    /// Alto mínimo de la fila: cabe un IconButton md con aire arriba y abajo.
    val TableRowSizeMdHeight = 48.dp
    /// Lado del ✓ o el ✗.
    val TableRowSizeMdIconSize = 20.dp
    /// Relleno arriba y abajo de cada celda.
    val TableRowSizeMdPaddingVertical = 12.dp
    val TableRowSizeMdSecondaryFontSize = 12.sp
    val TableRowSizeSmFontSize = 14.sp
    /// Alto mínimo de la fila: cabe un IconButton sm con aire arriba y abajo.
    val TableRowSizeSmHeight = 40.dp
    /// Lado del ✓ o el ✗.
    val TableRowSizeSmIconSize = 20.dp
    /// Relleno arriba y abajo de cada celda.
    val TableRowSizeSmPaddingVertical = 8.dp
    val TableRowSizeSmSecondaryFontSize = 12.sp
    /// Fondo de la banda: 1,28:1 contra el de las demás filas en los dos temas.
    val TableRowStripedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFE3E3E3)
    val TableRowStripedBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val TableRowStripedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TableRowTransitionDurationMs: Int = 100
    val TableRowTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Fondo de la tabla, opaco para que la cabecera fija tape las filas al desplazarse.
    val TableBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val TableCaptionFontSize = 16.sp
    val TableCaptionFontWeight: FontWeight = FontWeight(600)
    /// Entre el título y la descripción.
    val TableCaptionGap = 4.dp
    val TableCaptionTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TableDescriptionFontSize = 14.sp
    val TableDescriptionTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val TableEmptyMessageFontSize = 14.sp
    /// Relleno arriba y abajo del mensaje, dentro del cuerpo.
    val TableEmptyMessagePaddingVertical = 32.dp
    val TableEmptyMessageTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val TableFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Peso del rango, del mensaje de vacía y de la descripción.
    val TableFontWeight: FontWeight = FontWeight(400)
    /// Entre el rango y el Pagination.
    val TableFooterGap = 16.dp
    /// Entre el título y la tabla, entre la tabla y el pie, y entre las líneas de carga.
    val TableGap = 16.dp
    val TableHeaderBorderWidth = 1.dp
    /// Línea bajo la cabecera: separa los títulos de las columnas de los datos, más marcada que la de entre filas.
    val TableHeaderBorderDefault: Color = Color(0xFF8C8C8C)
    /// Orden de apilado de la cabecera con config.stickyHeader: queda encima de las filas al desplazarse.
    val TableHeaderLayer: Float = 1100f
    val TableLineHeight: Float = 1.5f
    val TableRangeFontSize = 14.sp
    val TableRangeTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Relleno a cada lado de una celda.
    val TableSizeMdPaddingHorizontal = 16.dp
    /// Relleno de una columna compacta (config.compact de su TableHeaderCell).
    val TableSizeMdPaddingHorizontalCompact = 8.dp
    /// Relleno a cada lado de una celda.
    val TableSizeSmPaddingHorizontal = 12.dp
    /// Relleno de una columna compacta (config.compact de su TableHeaderCell): datos de largo fijo, como fechas, importes o estados.
    val TableSizeSmPaddingHorizontalCompact = 8.dp
    /// Entre dos registros.
    val TableStackedGap = 12.dp
    /// Color de la cabecera de cada par.
    val TableStackedLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Relleno de cada registro.
    val TableStackedPadding = 16.dp
    /// Entre dos pares de un registro.
    val TableStackedPairGap = 4.dp
    /// Línea divisoria de todo el ancho, debajo de la fila: decorativa, separa las pestañas de su vista. El indicador de la elegida va encima.
    val TabsBorder: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Grosor de la línea divisoria.
    val TabsBorderWidth = 1.dp
    /// Separación entre dos pestañas: ninguna, para que sus áreas se toquen sin pisarse; el aire lo da tab.padding-horizontal.
    val TabsGap = 0.dp
    /// Lo que tarda la fila en desplazarse hasta dejar a la vista la pestaña elegida, si no cabían todas. Sin movimiento si la persona lo pide al sistema.
    val TabsScrollDurationMs: Int = 200
    /// Curva de ese desplazamiento.
    val TabsScrollEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    /// Grosor del contorno, el mismo marcado y sin marcar.
    val TagBorderWidth = 1.dp
    /// Separación entre la píldora y el anillo.
    val TagFocusRingOffset = 2.dp
    /// Grosor del anillo de foco.
    val TagFocusRingWidth = 2.dp
    /// Familia de la etiqueta y del contador.
    val TagFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Peso de la etiqueta y del contador: 600, como las etiquetas del Button.
    val TagFontWeight: FontWeight = FontWeight(600)
    /// Separación entre Tags vecinos, en la fila y entre filas.
    val TagGroupGap = 8.dp
    /// Interlineado de la etiqueta y del contador.
    val TagLineHeight: Float = 1.3f
    /// Esquinas: píldora.
    val TagRadius = 999.dp
    val TagSelectedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1430A9) else Color(0xFF102375)
    val TagSelectedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4866EA) else Color(0xFF1C42E8)
    val TagSelectedBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    val TagSelectedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1C42E8) else Color(0xFF1430A9)
    val TagSelectedBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1430A9) else Color(0xFF102375)
    val TagSelectedBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4866EA) else Color(0xFF1C42E8)
    val TagSelectedBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    val TagSelectedBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1C42E8) else Color(0xFF1430A9)
    /// Anillo de foco de teclado alrededor de la píldora.
    val TagSelectedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val TagSelectedIconDefault: Color = Color(0xFFFFFFFF)
    val TagSelectedIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFFFFFFFF)
    val TagSelectedTextActive: Color = Color(0xFFFFFFFF)
    val TagSelectedTextDefault: Color = Color(0xFFFFFFFF)
    val TagSelectedTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFFFFFFFF)
    val TagSelectedTextHover: Color = Color(0xFFFFFFFF)
    /// Tamaño de la etiqueta y del contador.
    val TagSizeMdFontSize = 14.sp
    /// Separación entre la marca o el icono, la etiqueta, el contador y la X.
    val TagSizeMdGap = 8.dp
    /// Alto de la píldora.
    val TagSizeMdHeight = 40.dp
    /// Tamaño de la marca, del icono, de las dos muestras y de la X.
    val TagSizeMdIconSize = 16.dp
    /// Relleno a izquierda y derecha.
    val TagSizeMdPaddingHorizontal = 16.dp
    /// Tamaño de la etiqueta y del contador.
    val TagSizeSmFontSize = 12.sp
    /// Separación entre la marca o el icono, la etiqueta, el contador y la X.
    val TagSizeSmGap = 4.dp
    /// Alto de la píldora.
    val TagSizeSmHeight = 32.dp
    /// Tamaño de la marca, del icono, de las dos muestras y de la X.
    val TagSizeSmIconSize = 14.dp
    /// Relleno a izquierda y derecha.
    val TagSizeSmPaddingHorizontal = 12.dp
    /// Contorno de las dos muestras: hace visibles el blanco, el transparente y el borde de una imagen clara.
    val TagSwatchBorder: Color = Color(0xFF8C8C8C)
    /// Opacidad de las dos muestras en un Tag deshabilitado: su color y su imagen son datos sin color de deshabilitado, como el contenido de una Card.
    val TagSwatchDisabledOpacity: Float = 0.5f
    /// Relleno de la muestra con imagen mientras carga o si no llega: el gris del Image y del Skeleton.
    val TagSwatchPlaceholder: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val TagUnselectedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    val TagUnselectedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val TagUnselectedBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val TagUnselectedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    val TagUnselectedBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    val TagUnselectedBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val TagUnselectedBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    val TagUnselectedBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    /// Anillo de foco de teclado alrededor de la píldora.
    val TagUnselectedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val TagUnselectedIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TagUnselectedIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val TagUnselectedTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TagUnselectedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TagUnselectedTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    val TagUnselectedTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TextAreaBoxBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val TextAreaBoxBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val TextAreaBoxBgFocus: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val TextAreaBoxBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val TextAreaBoxBgReadOnly: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFE3E3E3)
    val TextAreaBoxBorderWidthDefault = 1.dp
    /// Con foco y con error: el grosor y el color cambian a la vez, así que el foco no depende solo del color.
    val TextAreaBoxBorderWidthFocus = 2.dp
    /// 3:1 sobre las tres superficies en los dos temas (WCAG 1.4.11): field.border.default no llega.
    val TextAreaBoxBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val TextAreaBoxBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    val TextAreaBoxBorderFocus: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val TextAreaBoxBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    val TextAreaBoxBorderInvalid: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// El mismo que el reposo: 3:1 sobre las superficies (WCAG 1.4.11), porque el solo lectura recibe el foco. Se distingue por el fondo y porque no deja escribir.
    val TextAreaBoxBorderReadOnly: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val TextAreaErrorIcon: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val TextAreaErrorText: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val TextAreaFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Valor, ayuda, error y contador.
    val TextAreaFontWeight: FontWeight = FontWeight(400)
    /// Texto de ayuda, de error y contador.
    val TextAreaHelperFontSize = 12.sp
    /// Entre la caja y el texto de ayuda, de error o el contador.
    val TextAreaHelperGap = 4.dp
    /// Icono del texto de error.
    val TextAreaHelperIcon = 16.dp
    val TextAreaHelperTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val TextAreaHelperTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Etiqueta, en los tres tamaños.
    val TextAreaLabelFontSize = 14.sp
    /// Etiqueta en seminegrita: se distingue del valor sin depender del color.
    val TextAreaLabelFontWeight: FontWeight = FontWeight(600)
    /// Entre la etiqueta y la caja.
    val TextAreaLabelGap = 6.dp
    val TextAreaLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TextAreaLabelTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val TextAreaLineHeight: Float = 1.5f
    /// Radio de la caja, el mismo en los tres tamaños.
    val TextAreaRadius = 8.dp
    /// El mismo gris que el borde: 3:1 sobre la caja.
    val TextAreaScrollThumb: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val TextAreaSizeLgFontSize = 16.sp
    val TextAreaSizeLgPaddingHorizontal = 16.dp
    val TextAreaSizeLgPaddingVertical = 12.dp
    val TextAreaSizeMdFontSize = 16.sp
    val TextAreaSizeMdPaddingHorizontal = 12.dp
    val TextAreaSizeMdPaddingVertical = 8.dp
    /// Texto escrito.
    val TextAreaSizeSmFontSize = 14.sp
    val TextAreaSizeSmPaddingHorizontal = 8.dp
    /// Arriba y abajo del texto.
    val TextAreaSizeSmPaddingVertical = 6.dp
    val TextAreaTransitionDurationMs: Int = 100
    val TextAreaTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    val TextAreaValueTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TextAreaValueTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    val TextAreaValueTextPlaceholder: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA0A0A0) else Color(0xFF6B6B6B)
    /// El placeholder de un campo vacío de solo lectura, sobre box.bg.read-only: 6,91:1 en Coppel Light y 8,49:1 en Coppel Dark. Con field.text.placeholder se quedaba en 4,15:1 en Light.
    val TextAreaValueTextPlaceholderReadOnly: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val TextFieldActionFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val TextFieldActionHaloActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    val TextFieldActionHaloHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    /// Icono del botón pulsado: icon.default, 7,85:1 sobre el sombreado pulsado en Light y 10,77:1 en Dark. icon.states.active daba 2,27:1 en Light. El pulsado se distingue del cursor por el icono y por el sombreado.
    val TextFieldActionIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TextFieldActionIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TextFieldActionIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    val TextFieldAffixTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val TextFieldAffixTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    val TextFieldBoxBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val TextFieldBoxBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    val TextFieldBoxBgFocus: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val TextFieldBoxBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    val TextFieldBoxBgReadOnly: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFE3E3E3)
    val TextFieldBoxBorderWidthDefault = 1.dp
    /// Con foco y con error: el grosor y el color cambian a la vez, así que el foco no depende solo del color.
    val TextFieldBoxBorderWidthFocus = 2.dp
    /// 3:1 sobre las tres superficies en los dos temas (WCAG 1.4.11): field.border.default no llega.
    val TextFieldBoxBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val TextFieldBoxBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    val TextFieldBoxBorderFocus: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    val TextFieldBoxBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    val TextFieldBoxBorderInvalid: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// El mismo que el reposo: 3:1 sobre las superficies (WCAG 1.4.11), porque el solo lectura recibe el foco. Se distingue por el fondo y porque no deja escribir.
    val TextFieldBoxBorderReadOnly: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    val TextFieldErrorIcon: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val TextFieldErrorText: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    val TextFieldFocusRingOffset = 2.dp
    val TextFieldFocusRingWidth = 2.dp
    val TextFieldFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Valor, prefijo, sufijo, ayuda, error y contador.
    val TextFieldFontWeight: FontWeight = FontWeight(400)
    /// Texto de ayuda, de error y contador.
    val TextFieldHelperFontSize = 12.sp
    /// Entre la caja y el texto de ayuda, de error o el contador.
    val TextFieldHelperGap = 4.dp
    /// Icono del texto de error.
    val TextFieldHelperIcon = 16.dp
    val TextFieldHelperTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val TextFieldHelperTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val TextFieldIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val TextFieldIconDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    /// Etiqueta, en los tres tamaños.
    val TextFieldLabelFontSize = 14.sp
    /// Etiqueta en seminegrita: se distingue del valor sin depender del color.
    val TextFieldLabelFontWeight: FontWeight = FontWeight(600)
    /// Entre la etiqueta y la caja.
    val TextFieldLabelGap = 6.dp
    val TextFieldLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TextFieldLabelTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val TextFieldLineHeight: Float = 1.5f
    /// Radio de la caja, el mismo en los tres tamaños.
    val TextFieldRadius = 8.dp
    val TextFieldSizeLgAction = 32.dp
    val TextFieldSizeLgFontSize = 16.sp
    val TextFieldSizeLgGap = 8.dp
    val TextFieldSizeLgHeight = 48.dp
    val TextFieldSizeLgIcon = 20.dp
    val TextFieldSizeLgPaddingHorizontal = 16.dp
    val TextFieldSizeMdAction = 32.dp
    val TextFieldSizeMdFontSize = 16.sp
    val TextFieldSizeMdGap = 8.dp
    val TextFieldSizeMdHeight = 40.dp
    val TextFieldSizeMdIcon = 20.dp
    val TextFieldSizeMdPaddingHorizontal = 12.dp
    /// Diámetro del sombreado de los botones.
    val TextFieldSizeSmAction = 24.dp
    /// Texto escrito, prefijo y sufijo.
    val TextFieldSizeSmFontSize = 14.sp
    /// Entre iconos, prefijo, valor, sufijo y botones.
    val TextFieldSizeSmGap = 6.dp
    /// Alto de la caja.
    val TextFieldSizeSmHeight = 32.dp
    val TextFieldSizeSmIcon = 16.dp
    val TextFieldSizeSmPaddingHorizontal = 8.dp
    val TextFieldTransitionDurationMs: Int = 100
    val TextFieldTransitionEasing: Easing = CubicBezierEasing(0.25f, 0.1f, 0.25f, 1f)
    val TextFieldValueTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TextFieldValueTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFF8C8C8C)
    val TextFieldValueTextPlaceholder: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA0A0A0) else Color(0xFF6B6B6B)
    /// El placeholder de un campo vacío de solo lectura, sobre box.bg.read-only: 6,91:1 en Coppel Light y 8,49:1 en Coppel Dark. Con field.text.placeholder se quedaba en 4,15:1 en Light.
    val TextFieldValueTextPlaceholderReadOnly: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Texto de cuerpo sobre las superficies del tema
    val TextBodyDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Texto de cuerpo sobre una superficie invertida
    val TextBodyInverse: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Texto cuerpo secundario, menos contraste
    val TextBodySecondary: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Texto de un elemento deshabilitado. No tiene que cumplir contraste (WCAG 1.4.3 exime los componentes inactivos).
    val TextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Encabezado sobre las superficies del tema
    val TextHeadingDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Encabezado sobre una superficie invertida
    val TextHeadingInverse: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Enlace activo
    val TextLinkActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFEBEEF9) else Color(0xFF4866EA)
    /// Enlace por defecto
    val TextLinkDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1C42E8)
    /// Enlace hover
    val TextLinkHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF1430A9)
    /// Texto sobre surface.notification.default: 7,61:1.
    val TextNotificationDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFFFFFFF)
    /// Texto de ayuda dentro de un campo vacío.
    val TextPlaceholder: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA0A0A0) else Color(0xFF6B6B6B)
    /// El precio de una oferta sobre una superficie: 4,5:1 sobre surface.raised, surface.background.subtle y surface.background.primary.
    val TextPromotionDeep: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF8E85) else Color(0xFFA1221A)
    /// Texto sobre surface.promotion.default: 4,88:1.
    val TextPromotionDefault: Color = Color(0xFFFFFFFF)
    /// Etiqueta de lo elegido cuando va sin relleno, como una pestaña: 4,5:1 o más sobre las tres superficies y sobre el sombreado del cursor y del pulsado, en los dos temas.
    val TextSelected: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Texto en estado active
    val TextStatesActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    /// Texto de error profundo
    val TextStatesErrorDeep: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// Texto de error
    val TextStatesErrorDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF7269) else Color(0xFFFF594D)
    /// Texto de error suave
    val TextStatesErrorSoft: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF594D) else Color(0xFFFF8E85)
    /// Texto en estado hover
    val TextStatesHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Texto informativo profundo
    val TextStatesInformationDeep: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF96D7FD) else Color(0xFF075E8F)
    /// Texto informativo
    val TextStatesInformationDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1CA8F7) else Color(0xFF0594E8)
    /// Texto informativo suave
    val TextStatesInformationSoft: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0594E8) else Color(0xFF6AC2F6)
    /// Texto de éxito profundo
    val TextStatesSuccessDeep: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1EDBE) else Color(0xFF037F32)
    /// Texto de éxito
    val TextStatesSuccessDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF25E970) else Color(0xFF0ABF4F)
    /// Texto de éxito suave
    val TextStatesSuccessSoft: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0ABF4F) else Color(0xFF6DE99C)
    /// Texto de advertencia profundo
    val TextStatesWarningDeep: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFD399) else Color(0xFF9D5F0C)
    /// Texto de advertencia
    val TextStatesWarningDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAE43) else Color(0xFFF3971B)
    /// Texto de advertencia suave
    val TextStatesWarningSoft: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFF3971B) else Color(0xFFFFC06B)
    /// Grosor del borde.
    val ToastBorderWidth = 1.dp
    /// Separación entre título y mensaje.
    val ToastContentGap = 4.dp
    /// Lo que baja el bloque de textos para alinear su primera línea con el icono.
    val ToastContentOffset = 2.dp
    /// Separación entre el toast y el borde de la pantalla o de la barra que tenga al lado.
    val ToastEdgeOffset = 16.dp
    /// Fondo: azul marino en Coppel Light y azul claro en Coppel Dark.
    val ToastErrorBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCDD7ED) else Color(0xFF081754)
    /// Borde, del color del fondo: no se ve, y con los colores forzados del sistema dibuja el contorno.
    val ToastErrorBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCDD7ED) else Color(0xFF081754)
    /// Icono del estado.
    val ToastErrorIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1221A) else Color(0xFFFF8E85)
    /// Mensaje.
    val ToastErrorTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Familia del mensaje y de la acción.
    val ToastFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Tamaño del mensaje y de la acción.
    val ToastFontSize = 14.sp
    /// Peso del mensaje.
    val ToastFontWeight: FontWeight = FontWeight(600)
    /// Separación entre icono, textos, acción y cerrar.
    val ToastGap = 8.dp
    /// Tamaño del icono del estado.
    val ToastIconSize = 24.dp
    /// Fondo: azul marino en Coppel Light y azul claro en Coppel Dark.
    val ToastInfoBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCDD7ED) else Color(0xFF081754)
    /// Borde, del color del fondo: no se ve, y con los colores forzados del sistema dibuja el contorno.
    val ToastInfoBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCDD7ED) else Color(0xFF081754)
    /// Icono del estado.
    val ToastInfoIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF075E8F) else Color(0xFF6AC2F6)
    /// Mensaje.
    val ToastInfoTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Queda por encima del contenido, de un modal y de su velo; solo el tooltip queda encima.
    val ToastLayer: Float = 1700f
    /// Interlineado del mensaje y de la acción.
    val ToastLineHeight: Float = 1.5f
    /// Ancho máximo: por encima, las líneas son demasiado largas para leerse bien.
    val ToastMaxWidth = 640.dp
    /// Ancho mínimo: por debajo, el texto se parte demasiado.
    val ToastMinWidth = 288.dp
    /// Relleno a izquierda y derecha.
    val ToastPaddingHorizontal = 16.dp
    /// Relleno arriba y abajo.
    val ToastPaddingVertical = 12.dp
    /// Radio de las esquinas.
    val ToastRadius = 8.dp
    /// Sombra: el toast flota sobre el contenido.
    val ToastShadow: List<DsShadow> = listOf(DsShadow(0.dp, 8.dp, 16.dp, 0.dp, Color(0x4D000000), false))
    /// Fondo: azul marino en Coppel Light y azul claro en Coppel Dark.
    val ToastSuccessBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCDD7ED) else Color(0xFF081754)
    /// Borde, del color del fondo: no se ve, y con los colores forzados del sistema dibuja el contorno.
    val ToastSuccessBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCDD7ED) else Color(0xFF081754)
    /// Icono del estado.
    val ToastSuccessIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF037F32) else Color(0xFF6DE99C)
    /// Mensaje.
    val ToastSuccessTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Familia del título.
    val ToastTitleFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Tamaño del título.
    val ToastTitleFontSize = 16.sp
    /// Peso del título, el mismo que el del título del Alert.
    val ToastTitleFontWeight: FontWeight = FontWeight(700)
    /// Interlineado del título.
    val ToastTitleLineHeight: Float = 1.3f
    /// Título.
    val ToastTitleTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Duración de la entrada y la salida.
    val ToastTransitionDurationMs: Int = 200
    /// Curva de la entrada y la salida.
    val ToastTransitionEasing: Easing = CubicBezierEasing(0f, 0f, 0.58f, 1f)
    /// Fondo: azul marino en Coppel Light y azul claro en Coppel Dark.
    val ToastWarningBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCDD7ED) else Color(0xFF081754)
    /// Borde, del color del fondo: no se ve, y con los colores forzados del sistema dibuja el contorno.
    val ToastWarningBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCDD7ED) else Color(0xFF081754)
    /// Icono del estado.
    val ToastWarningIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF9D5F0C) else Color(0xFFFFC06B)
    /// Mensaje.
    val ToastWarningTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Alto de la flecha; su base mide el doble.
    val TooltipArrowSize = 8.dp
    /// Fondo del contenedor y de la flecha: la superficie invertida, azul marino en Coppel Light y azul muy claro en Coppel Dark.
    val TooltipBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCDD7ED) else Color(0xFF081754)
    /// Familia del texto.
    val TooltipFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Tamaño del texto.
    val TooltipFontSize = 12.sp
    /// Peso del texto. En 400, Sharp Sans pinta mucho menos que el Poppins del original (medido en el Alert).
    val TooltipFontWeight: FontWeight = FontWeight(600)
    /// Queda por encima de todo, también de un modal y de un toast.
    val TooltipLayer: Float = 1800f
    /// Interlineado del texto.
    val TooltipLineHeight: Float = 1.5f
    /// Ancho máximo: a partir de aquí el texto se parte en otra línea. Provisional, con el valor del ancho mínimo de un mensaje, hasta que exista un rol propio para las pistas (informe).
    val TooltipMaxWidth = 288.dp
    /// Separación entre la punta de la flecha y el control.
    val TooltipOffset = 4.dp
    /// Relleno a izquierda y derecha.
    val TooltipPaddingHorizontal = 8.dp
    /// Relleno arriba y abajo.
    val TooltipPaddingVertical = 4.dp
    /// Radio de las esquinas.
    val TooltipRadius = 4.dp
    /// Texto sobre la superficie invertida.
    val TooltipTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF081754) else Color(0xFFFFFFFF)
    /// Duración del fundido al aparecer y al irse.
    val TooltipTransitionDurationMs: Int = 100
    /// Curva del fundido.
    val TooltipTransitionEasing: Easing = CubicBezierEasing(0f, 0f, 0.58f, 1f)
    /// Fondo de la barra, el de una superficie elevada: en Coppel Dark se separa del fondo de la pantalla. Sube por detrás de la barra de estado.
    val TopBarBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Grosor de la línea divisoria.
    val TopBarBorderWidth = 1.dp
    /// La línea divisoria de abajo, que separa la barra del contenido que pasa por debajo al hacer scroll. Decorativa.
    val TopBarBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Del título grande al borde de abajo, o a la segunda fila.
    val TopBarLargeTitlePaddingBottom = 16.dp
    /// Relleno a los lados del título grande.
    val TopBarLargeTitlePaddingHorizontal = 16.dp
    /// De la fila de la barra al título grande.
    val TopBarLargeTitlePaddingTop = 8.dp
    /// Estilo del título grande. Su color es top-bar.title.text.
    val TopBarLargeTitleTypography: TextStyle = TextStyle(fontSize = 28.sp, fontWeight = FontWeight(600), lineHeight = 36.4.sp, letterSpacing = 0.sp)
    /// Capa de la barra: por encima del contenido que pasa por debajo al hacer scroll.
    val TopBarLayer: Float = 1100f
    val TopBarLocationBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF102375) else Color(0xFFA1AFEF)
    val TopBarLocationBgDefault: Color = Color(0x00000000)
    val TopBarLocationBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF0B1542) else Color(0xFFCAD2F3)
    /// Anillo de foco de teclado, por dentro de la fila.
    val TopBarLocationFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Entre el icono, los textos y la flecha.
    val TopBarLocationGap = 4.dp
    /// Tamaño del icono location y de la flecha.
    val TopBarLocationIconSize = 16.dp
    val TopBarLocationIconActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TopBarLocationIconDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TopBarLocationIconHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TopBarLocationLabelTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    val TopBarLocationLabelTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    val TopBarLocationLabelTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Alto mínimo de la fila: el de su área táctil, para que no pise la del buscador.
    val TopBarLocationMinHeight = 48.dp
    /// Relleno a los lados de la fila, alineado con el buscador.
    val TopBarLocationPaddingHorizontal = 16.dp
    /// Estilo del texto de la fila.
    val TopBarLocationTypography: TextStyle = TextStyle(fontSize = 14.sp, fontWeight = FontWeight(400), lineHeight = 21.sp, letterSpacing = 0.sp)
    /// La ciudad, en seminegrita.
    val TopBarLocationValueFontWeight: FontWeight = FontWeight(600)
    val TopBarLocationValueTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFEBEEF9) else Color(0xFF102375)
    val TopBarLocationValueTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1C42E8)
    val TopBarLocationValueTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF1430A9)
    /// Alto del logo: el ancho sale de sus proporciones.
    val TopBarLogoHeight = 24.dp
    /// Relleno a los lados de la fila de la barra. Con el IconButton lg, su icono queda a 16 del borde.
    val TopBarPaddingHorizontal = 4.dp
    /// Relleno arriba y abajo de la fila de la barra. Con el IconButton lg (size.control.lg) dentro, la fila mide 64 en Android y en iOS.
    val TopBarPaddingVertical = 8.dp
    /// Del buscador al borde de abajo, o a la fila de la ciudad de entrega.
    val TopBarSearchPaddingBottom = 8.dp
    /// Relleno a los lados del buscador.
    val TopBarSearchPaddingHorizontal = 16.dp
    /// Relleno a los lados del título, o del logo en home: lo separa de volver y de las acciones, y sin volver lo deja a 16 del borde. En search, en iOS, va delante del buscador y lo separa del texto de volver; en Android ese hueco ya lo deja el área del IconButton de volver.
    val TopBarTitlePaddingHorizontal = 12.dp
    /// Color del título, sobre top-bar.bg.
    val TopBarTitleTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Estilo del título en la barra.
    val TopBarTitleTypography: TextStyle = TextStyle(fontSize = 18.sp, fontWeight = FontWeight(600), lineHeight = 23.4.sp, letterSpacing = 0.sp)
    /// Texto corrido y valores de campos.
    val TypefaceBody: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Código y valores técnicos.
    val TypefaceCode: List<String> = listOf("Monosten Pro", "Courier Prime", "Courier New", "monospace")
    /// Titulares de campaña.
    val TypefaceDisplay: List<String> = listOf("Reckless Neue", "Playfair Display", "Times New Roman", "serif")
    /// Títulos y subtítulos.
    val TypefaceHeading: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Texto de controles: botones, pestañas, chips.
    val TypefaceLabel: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    val TypographyBodyLg: TextStyle = TextStyle(fontSize = 16.sp, fontWeight = FontWeight(400), lineHeight = 24.sp, letterSpacing = 0.sp)
    val TypographyBodyMd: TextStyle = TextStyle(fontSize = 14.sp, fontWeight = FontWeight(400), lineHeight = 21.sp, letterSpacing = 0.sp)
    val TypographyBodySm: TextStyle = TextStyle(fontSize = 12.sp, fontWeight = FontWeight(400), lineHeight = 18.sp, letterSpacing = 0.sp)
    val TypographyDisplay: TextStyle = TextStyle(fontSize = 48.sp, fontWeight = FontWeight(500), lineHeight = 62.4.sp, letterSpacing = 0.sp)
    val TypographyHeader1: TextStyle = TextStyle(fontSize = 36.sp, fontWeight = FontWeight(600), lineHeight = 46.8.sp, letterSpacing = 0.sp)
    val TypographyHeader2: TextStyle = TextStyle(fontSize = 28.sp, fontWeight = FontWeight(600), lineHeight = 36.4.sp, letterSpacing = 0.sp)
    val TypographyHeader3: TextStyle = TextStyle(fontSize = 24.sp, fontWeight = FontWeight(600), lineHeight = 31.2.sp, letterSpacing = 0.sp)
    val TypographySubheader1: TextStyle = TextStyle(fontSize = 20.sp, fontWeight = FontWeight(600), lineHeight = 26.sp, letterSpacing = 0.sp)
    val TypographySubheader2: TextStyle = TextStyle(fontSize = 18.sp, fontWeight = FontWeight(600), lineHeight = 23.4.sp, letterSpacing = 0.sp)
    /// Borde de la opción de texto sin elegir.
    val VariantSelectorOptionBorderWidth = 1.dp
    /// Borde de la opción de texto elegida o con error: más grueso hacia dentro, sin mover el contenido.
    val VariantSelectorOptionBorderWidthSelected = 2.dp
    /// Opacidad de la muestra (de color o de imagen) y del Price de una opción deshabilitada o agotada: son datos sin color de deshabilitado.
    val VariantSelectorOptionDisabledOpacity: Float = 0.5f
    /// Separación del anillo de foco.
    val VariantSelectorOptionFocusRingOffset = 2.dp
    /// Grosor del anillo de foco.
    val VariantSelectorOptionFocusRingWidth = 2.dp
    /// Familia del nombre de la opción.
    val VariantSelectorOptionFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Tamaño del nombre de la opción.
    val VariantSelectorOptionFontSize = 14.sp
    /// Peso del nombre de la opción, igual elegida o no.
    val VariantSelectorOptionFontWeight: FontWeight = FontWeight(600)
    /// Interlineado del nombre de la opción.
    val VariantSelectorOptionLineHeight: Float = 1.3f
    /// Alto mínimo de la opción de texto: con precio crece con su contenido.
    val VariantSelectorOptionMinHeight = 48.dp
    /// Ancho mínimo de la opción de texto: una talla de dos cifras queda cuadrada y es su área táctil.
    val VariantSelectorOptionMinWidth = 48.dp
    /// Relleno a los lados del nombre.
    val VariantSelectorOptionPaddingHorizontal = 12.dp
    /// Relleno arriba y abajo cuando la opción lleva precio.
    val VariantSelectorOptionPaddingVertical = 4.dp
    /// Radio de la opción de texto.
    val VariantSelectorOptionRadius = 8.dp
    /// Fondo, al pulsar.
    val VariantSelectorOptionSelectedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF060A1E) else Color(0xFFCAD2F3)
    /// Fondo, en reposo.
    val VariantSelectorOptionSelectedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF060A1E) else Color(0xFFCAD2F3)
    /// Fondo, deshabilitada o agotada.
    val VariantSelectorOptionSelectedBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Fondo, con el cursor encima.
    val VariantSelectorOptionSelectedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF060A1E) else Color(0xFFCAD2F3)
    /// Borde, al pulsar.
    val VariantSelectorOptionSelectedBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    /// Borde, en reposo.
    val VariantSelectorOptionSelectedBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Borde, deshabilitada o agotada.
    val VariantSelectorOptionSelectedBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Borde, con el cursor encima.
    val VariantSelectorOptionSelectedBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Anillo de foco del teclado, por fuera del borde.
    val VariantSelectorOptionSelectedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Texto de la opción, al pulsar.
    val VariantSelectorOptionSelectedTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Texto de la opción, en reposo.
    val VariantSelectorOptionSelectedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Texto de la opción, deshabilitada o agotada.
    val VariantSelectorOptionSelectedTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Texto de la opción, con el cursor encima.
    val VariantSelectorOptionSelectedTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Tamaño de «Agotada».
    val VariantSelectorOptionSoldOutFontSize = 12.sp
    /// Grosor del borde del tachado, a cada lado.
    val VariantSelectorOptionSoldOutHaloWidth = 1.dp
    /// Grosor del tachado.
    val VariantSelectorOptionSoldOutLineWidth = 2.dp
    /// El borde de la línea del tachado, que la separa de una muestra o una imagen del mismo tono que la línea.
    val VariantSelectorOptionSoldOutHalo: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF1A1A1A) else Color(0xFFE3E3E3)
    /// El tachado de una muestra, de color o de imagen: una línea de esquina a esquina. Con su borde, da 4,22:1 o más en Coppel Light y 3,69:1 o más en Coppel Dark sobre cualquier muestra atenuada.
    val VariantSelectorOptionSoldOutLine: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// El nombre de una opción de texto agotada y «Agotada», en el lugar del precio. 5,35:1 en Coppel Light y 4,32:1 en Coppel Dark sobre el fondo de la opción.
    val VariantSelectorOptionSoldOutText: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// El tachado de una caja de texto: una línea de esquina a esquina, en el mismo gris que el nombre y «Agotada». 5,35:1 en Coppel Light y 4,32:1 en Coppel Dark sobre el fondo de la opción. Sobre una muestra bajaría a 2,64:1, y por eso la muestra lleva sold-out.line.
    val VariantSelectorOptionSoldOutTextLine: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Contorno de la muestra.
    val VariantSelectorOptionSwatchBorderWidth = 1.dp
    /// Separación entre la muestra y su anillo, con el color de la superficie.
    val VariantSelectorOptionSwatchRingOffset = 2.dp
    /// Anillo de la muestra elegida, de cursor, de pulsado o de error.
    val VariantSelectorOptionSwatchRingWidth = 2.dp
    /// Anillo de foco del teclado, por fuera del anillo de la muestra.
    val VariantSelectorOptionSwatchSelectedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, al pulsar.
    val VariantSelectorOptionSwatchSelectedRingActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, en reposo.
    val VariantSelectorOptionSwatchSelectedRingDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, deshabilitada o agotada.
    val VariantSelectorOptionSwatchSelectedRingDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFA0A0A0)
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, con el cursor encima.
    val VariantSelectorOptionSwatchSelectedRingHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Diámetro de la muestra de color.
    val VariantSelectorOptionSwatchSize = 32.dp
    /// Lado del área de la muestra: la muestra, su anillo y el anillo de foco caben dentro.
    val VariantSelectorOptionSwatchTarget = 48.dp
    /// Anillo de foco del teclado, por fuera del anillo de la muestra.
    val VariantSelectorOptionSwatchUnselectedInvalidFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, al pulsar.
    val VariantSelectorOptionSwatchUnselectedInvalidRingActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, en reposo.
    val VariantSelectorOptionSwatchUnselectedInvalidRingDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, deshabilitada o agotada.
    val VariantSelectorOptionSwatchUnselectedInvalidRingDisabled: Color = Color(0x00000000)
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, con el cursor encima.
    val VariantSelectorOptionSwatchUnselectedInvalidRingHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF8E85) else Color(0xFFD43328)
    /// Anillo de foco del teclado, por fuera del anillo de la muestra.
    val VariantSelectorOptionSwatchUnselectedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, al pulsar.
    val VariantSelectorOptionSwatchUnselectedRingActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, en reposo.
    val VariantSelectorOptionSwatchUnselectedRingDefault: Color = Color(0x00000000)
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, deshabilitada o agotada.
    val VariantSelectorOptionSwatchUnselectedRingDisabled: Color = Color(0x00000000)
    /// Anillo exterior de la muestra, separado de ella por swatch-ring-offset, con el cursor encima.
    val VariantSelectorOptionSwatchUnselectedRingHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Contorno de la muestra, encima del color: 3,22:1 o más sobre las tres superficies en Coppel Light y 4,04:1 en Coppel Dark.
    val VariantSelectorOptionSwatchBorder: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    /// Relleno de la muestra con imagen mientras carga, o si no llega: la opción no cambia de tamaño y sigue funcionando, porque la nombra data.label. El mismo gris que tag.swatch.placeholder.
    val VariantSelectorOptionSwatchPlaceholder: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Separación entre el nombre y el precio, o «Agotada».
    val VariantSelectorOptionTextGap = 2.dp
    /// Fondo, al pulsar.
    val VariantSelectorOptionUnselectedInvalidBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fondo, en reposo.
    val VariantSelectorOptionUnselectedInvalidBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fondo, deshabilitada o agotada.
    val VariantSelectorOptionUnselectedInvalidBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Fondo, con el cursor encima.
    val VariantSelectorOptionUnselectedInvalidBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Borde, al pulsar.
    val VariantSelectorOptionUnselectedInvalidBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFC9C9C9) else Color(0xFF2E2E2E)
    /// Borde, en reposo.
    val VariantSelectorOptionUnselectedInvalidBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// Borde, deshabilitada o agotada.
    val VariantSelectorOptionUnselectedInvalidBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Borde, con el cursor encima.
    val VariantSelectorOptionUnselectedInvalidBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFF8E85) else Color(0xFFD43328)
    /// Anillo de foco del teclado, por fuera del borde.
    val VariantSelectorOptionUnselectedInvalidFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Texto de la opción, al pulsar.
    val VariantSelectorOptionUnselectedInvalidTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Texto de la opción, en reposo.
    val VariantSelectorOptionUnselectedInvalidTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Texto de la opción, deshabilitada o agotada.
    val VariantSelectorOptionUnselectedInvalidTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Texto de la opción, con el cursor encima.
    val VariantSelectorOptionUnselectedInvalidTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Fondo, al pulsar.
    val VariantSelectorOptionUnselectedBgActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fondo, en reposo.
    val VariantSelectorOptionUnselectedBgDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Fondo, deshabilitada o agotada.
    val VariantSelectorOptionUnselectedBgDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFC9C9C9)
    /// Fondo, con el cursor encima.
    val VariantSelectorOptionUnselectedBgHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF2E2E2E) else Color(0xFFFFFFFF)
    /// Borde, al pulsar.
    val VariantSelectorOptionUnselectedBorderActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFCAD2F3) else Color(0xFF4866EA)
    /// Borde, en reposo.
    val VariantSelectorOptionUnselectedBorderDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF8C8C8C) else Color(0xFF6B6B6B)
    /// Borde, deshabilitada o agotada.
    val VariantSelectorOptionUnselectedBorderDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF4A4A4A) else Color(0xFFB5B5B5)
    /// Borde, con el cursor encima.
    val VariantSelectorOptionUnselectedBorderHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFA1AFEF) else Color(0xFF1430A9)
    /// Anillo de foco del teclado, por fuera del borde.
    val VariantSelectorOptionUnselectedFocusRing: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF758BEC) else Color(0xFF1C42E8)
    /// Texto de la opción, al pulsar.
    val VariantSelectorOptionUnselectedTextActive: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Texto de la opción, en reposo.
    val VariantSelectorOptionUnselectedTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Texto de la opción, deshabilitada o agotada.
    val VariantSelectorOptionUnselectedTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Texto de la opción, con el cursor encima.
    val VariantSelectorOptionUnselectedTextHover: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Texto de error.
    val VariantSelectorErrorTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFFFAFAA) else Color(0xFFA1221A)
    /// Familia de la leyenda y de los textos.
    val VariantSelectorFontFamily: List<String> = listOf("Sharp Sans Disp No2", "Poppins", "Arial", "sans-serif")
    /// Separación entre las áreas de las muestras de color, en horizontal y en vertical.
    val VariantSelectorGapSwatch = 4.dp
    /// Separación entre opciones de texto, en horizontal y en vertical: con el mínimo de 48 de cada opción, las áreas de dos vecinas no se pisan.
    val VariantSelectorGapText = 8.dp
    /// Tamaño del texto de ayuda y del de error.
    val VariantSelectorHelperFontSize = 12.sp
    /// Peso del texto de ayuda y del de error.
    val VariantSelectorHelperFontWeight: FontWeight = FontWeight(400)
    /// Texto de ayuda.
    val VariantSelectorHelperTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFB5B5B5) else Color(0xFF4A4A4A)
    /// Texto de ayuda de un grupo deshabilitado.
    val VariantSelectorHelperTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Tamaño de la leyenda y del nombre de la elegida.
    val VariantSelectorLegendFontSize = 14.sp
    /// Peso de la leyenda.
    val VariantSelectorLegendFontWeight: FontWeight = FontWeight(400)
    /// Separación entre la leyenda y las opciones.
    val VariantSelectorLegendGap = 8.dp
    /// Leyenda.
    val VariantSelectorLegendTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Leyenda de un grupo deshabilitado.
    val VariantSelectorLegendTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    /// Interlineado de la leyenda y de los textos.
    val VariantSelectorLineHeight: Float = 1.5f
    /// Separación entre las opciones y el texto de ayuda o de error.
    val VariantSelectorTextGap = 4.dp
    /// Peso del nombre de la elegida: lo que cambia al elegir destaca sobre la pregunta.
    val VariantSelectorValueFontWeight: FontWeight = FontWeight(600)
    /// Separación entre «Talla:» y el nombre de la elegida.
    val VariantSelectorValueGap = 4.dp
    /// Nombre de la opción elegida, junto a la leyenda.
    val VariantSelectorValueTextDefault: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFFE3E3E3) else Color(0xFF081754)
    /// Nombre de la elegida en un grupo deshabilitado.
    val VariantSelectorValueTextDisabled: Color
        @Composable @ReadOnlyComposable get() = if (isSystemInDarkTheme()) Color(0xFF6B6B6B) else Color(0xFFA0A0A0)
    val ZIndex0: Float = 0f
    val ZIndex1000: Float = 1000f
    val ZIndex1100: Float = 1100f
    val ZIndex1300: Float = 1300f
    val ZIndex1400: Float = 1400f
    val ZIndex1500: Float = 1500f
    val ZIndex1700: Float = 1700f
    val ZIndex1800: Float = 1800f
}
