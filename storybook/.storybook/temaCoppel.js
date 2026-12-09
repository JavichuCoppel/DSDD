// Tema de Storybook con la estética del site de consulta del DSDD: los colores de su chasis (apps-script/Pagina.html, :root,
// tema claro) y Poppins. Lo usan la interfaz (manager.js) y las páginas de documentación (preview.js).
import { create } from 'storybook/theming/create'

export const CHASIS = {
  papel: '#F3F4FB', carril: '#0B1751', tinta: '#0B1751', tintaSuave: '#3B4053', tintaTenue: '#646980',
  linea: '#DDDEE6', acento: '#2641DF', acentoFondo: '#E7EAFC', resalte: '#F9DB4A', superficie: '#FFFFFF', codigoFondo: '#EEF0FA',
}
const LETRA = "'Poppins', 'Century Gothic', system-ui, -apple-system, sans-serif"

export default create({
  base: 'light',
  brandTitle: 'Coppel · Design System Dirección Digital',
  colorPrimary: CHASIS.acento,
  colorSecondary: CHASIS.acento,
  appBg: CHASIS.superficie,
  appContentBg: CHASIS.papel,
  appPreviewBg: CHASIS.superficie,
  appBorderColor: CHASIS.linea,
  appBorderRadius: 14,
  textColor: CHASIS.tinta,
  textMutedColor: CHASIS.tintaTenue,
  barBg: CHASIS.carril,
  barTextColor: '#FFFFFF',
  barSelectedColor: CHASIS.resalte,
  barHoverColor: CHASIS.resalte,
  inputBg: CHASIS.superficie,
  inputBorder: CHASIS.linea,
  inputTextColor: CHASIS.tinta,
  fontBase: LETRA,
  fontCode: 'ui-monospace, Menlo, Consolas, monospace',
})
