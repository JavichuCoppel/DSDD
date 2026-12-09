import { addons } from 'storybook/manager-api'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'
import temaCoppel from './temaCoppel.js'

addons.setConfig({ theme: temaCoppel })
