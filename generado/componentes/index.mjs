// Generado por herramientas/componentes/compilar.mjs. No editar: se regenera con «npm run componentes».

// web/DsAccordion.jsx
import React2, { createContext, forwardRef, useContext, useEffect, useState } from "react";
import { Accordion, chakra as chakra2, useSlotRecipe } from "@chakra-ui/react";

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
  },
  "lupa": {
    "d": "M 9.75 2.25 C 5.607870101928711 2.25 2.25 5.607870101928711 2.25 9.75 C 2.25 13.892129898071289 5.607870101928711 17.25 9.75 17.25 C 13.892129898071289 17.25 17.25 13.892129898071289 17.25 9.75 C 17.25 5.607870101928711 13.892129898071289 2.25 9.75 2.25 Z M 0 9.75 C 0 4.365224838256836 4.365224838256836 0 9.75 0 C 15.134850025177002 0 19.5 4.365224838256836 19.5 9.75 C 19.5 11.901149988174438 18.80340015888214 13.88959538936615 17.623350143432617 15.502050399780273 L 19.5 17.378700256347656 C 20.085900008678436 17.964450240135193 20.085900008678436 18.914250016212463 19.5 19.5 C 18.914250016212463 20.085749983787537 17.964600265026093 20.085749983787537 17.378700256347656 19.5 L 15.502050399780273 17.623350143432617 C 13.889610409736633 18.80340015888214 11.901149988174438 19.5 9.75 19.5 C 4.365224838256836 19.5 0 15.134850025177002 0 9.75 Z",
    "desplazamiento": [
      2.03,
      2.03
    ]
  },
  "menos": {
    "d": "M17 11C17.5523 11 18 11.4477 18 12C18 12.5128 17.614 12.9355 17.1166 12.9933L7 13C6.44772 13 6 12.5523 6 12C6 11.4872 6.38604 11.0645 6.88338 11.0067L17 11Z"
  },
  "mas": {
    "d": "M12 6C12.5128 6 12.9355 6.38604 12.9933 6.88338L13 7L12.999 10.999L17 11C17.5523 11 18 11.4477 18 12C18 12.5128 17.614 12.9355 17.1166 12.9933L17 13L12.999 12.999L13 17C13 17.5523 12.5523 18 12 18C11.4872 18 11.0645 17.614 11.0067 17.1166L11 17L10.999 12.999L7 13C6.44772 13 6 12.5523 6 12C6 11.4872 6.38604 11.0645 6.88338 11.0067L7 11L10.999 10.999L11 7C11 6.44772 11.4477 6 12 6Z"
  },
  "subirFlecha": {
    "d": "M2.4184 17.0449C1.86053 16.4982 1.86053 15.6118 2.4184 15.0651L10.4848 7.15992C11.3216 6.33992 12.6784 6.33992 13.5153 7.15992L21.5816 15.0651C22.1395 15.6118 22.1395 16.4982 21.5816 17.0449C21.0237 17.5916 20.1192 17.5916 19.5613 17.0449L12 9.63478L4.4388 17.0449C3.88093 17.5916 2.97642 17.5916 2.4184 17.0449Z"
  },
  "bajarFlecha": {
    "d": "M2.4184 6.95496C1.86053 7.50167 1.86053 8.3881 2.4184 8.93496L10.4848 16.84C11.3216 17.66 12.6784 17.66 13.5153 16.84L21.5816 8.93496C22.1395 8.3881 22.1395 7.50167 21.5816 6.95496C21.0237 6.40824 20.1192 6.40824 19.5613 6.95496L12 14.3651L4.4388 6.95496C3.88093 6.40824 2.97642 6.40824 2.4184 6.95496Z"
  },
  "eliminar": {
    "d": "M9.89384 4.01884C10.3861 3.52656 11.0538 3.25 11.75 3.25C12.4462 3.25 13.1139 3.52656 13.6062 4.01884C13.9172 4.3299 14.1421 4.71095 14.2656 5.125H9.23443C9.35787 4.71095 9.5828 4.3299 9.89384 4.01884ZM6.93302 5.125C7.09107 4.10982 7.56729 3.1634 8.30285 2.42785C9.2171 1.51362 10.4571 1 11.75 1C13.0429 1 14.2829 1.51362 15.1972 2.42785C15.9327 3.1634 16.409 4.10982 16.5669 5.125H20.375C20.9963 5.125 21.5 5.62868 21.5 6.25C21.5 6.87132 20.9963 7.375 20.375 7.375H19.25V19.75C19.25 20.3467 19.013 20.9191 18.591 21.341C18.1691 21.763 17.5967 22 17 22H6.5C5.90325 22 5.33096 21.763 4.90901 21.341C4.48706 20.9191 4.25 20.3467 4.25 19.75V7.375H3.125C2.50368 7.375 2 6.87132 2 6.25C2 5.62868 2.50368 5.125 3.125 5.125H6.93302ZM9.125 9.81469C9.64277 9.81469 10.0625 10.2344 10.0625 10.7522V16.7545C10.0625 17.2722 9.64277 17.692 9.125 17.692C8.60723 17.692 8.1875 17.2722 8.1875 16.7545V10.7522C8.1875 10.2344 8.60723 9.81469 9.125 9.81469ZM15.3125 10.7522C15.3125 10.2344 14.8928 9.81469 14.375 9.81469C13.8572 9.81469 13.4375 10.2344 13.4375 10.7522V16.7545C13.4375 17.2722 13.8572 17.692 14.375 17.692C14.8928 17.692 15.3125 17.2722 15.3125 16.7545V10.7522Z"
  },
  "aviso": {
    "d": "M 8.08 1.11 C 8.94 -0.37 11.06 -0.37 11.92 1.11 L 19.69 14.62 C 20.56 16.12 19.49 18 17.78 18 L 2.22 18 C 0.51 18 -0.56 16.12 0.31 14.62 L 8.08 1.11 Z M 10 4.7 C 10.61 4.7 11.11 5.21 11.11 5.83 L 11.11 9.95 C 11.11 10.57 10.61 11.07 10 11.07 C 9.39 11.07 8.89 10.57 8.89 9.95 L 8.89 5.83 C 8.89 5.21 9.39 4.7 10 4.7 Z M 11.48 14.07 C 11.48 14.89 10.82 15.57 10 15.57 C 9.18 15.57 8.52 14.89 8.52 14.07 C 8.52 13.24 9.18 12.57 10 12.57 C 10.82 12.57 11.48 13.24 11.48 14.07 Z",
    "desplazamiento": [
      2,
      3
    ]
  },
  "desplegar": {
    "d": "M 0.4184022908731168 0.41003572940826416 C -0.13946743029103897 0.9567500352859497 -0.13946743029103897 1.8431785106658936 0.4184022908731168 2.390035629272461 L 8.484844710269925 10.295036315917969 C 9.3215763678219 11.115036308765411 10.678422841507105 11.115036308765411 11.515300286626752 10.295036315917969 L 19.581597344201807 2.390035629272461 C 20.139467065365963 1.8431785106658936 20.139467065365963 0.9567500352859497 19.581597344201807 0.41003572940826416 C 19.02372762303765 -0.1366785764694214 18.119212653227173 -0.1366785764694214 17.561342932063017 0.41003572940826416 L 10 7.820178508758545 L 2.4388030379671943 0.41003572940826416 C 1.8809333168030387 -0.1366785764694214 0.9764177387841009 -0.1366785764694214 0.4184022908731168 0.41003572940826416 Z",
    "desplazamiento": [
      2,
      6.544921875
    ]
  },
  "anterior": {
    "d": "M 10.714275360107422 0.41841864585876465 C 10.156418204307556 -0.13947290182113647 9.251875460147858 -0.13947290182113647 8.693975448608398 0.41841864585876465 L 0.6276321411132812 8.484771728515625 C -0.20921069383621216 9.321614563465118 -0.20921069383621216 10.678385436534882 0.6276321411132812 11.515228271484375 L 8.693975448608398 19.581571578979492 C 9.251875460147858 20.139428734779358 10.156418204307556 20.139428734779358 10.714275360107422 19.581571578979492 C 11.272132515907288 19.023714423179626 11.272132515907288 18.119142174720764 10.714275360107422 17.5612850189209 L 3.153003692626953 10 L 10.714275360107422 2.4387285709381104 C 11.272132515907288 1.8808285593986511 11.272132515907288 0.9763100743293762 10.714275360107422 0.41841864585876465 Z",
    "desplazamiento": [
      6.582,
      2
    ]
  },
  "siguiente": {
    "d": "M 0.41003572940826416 0.4184022908731168 C 0.9567500352859497 -0.13946743029103897 1.8431785106658936 -0.13946743029103897 2.390035629272461 0.4184022908731168 L 10.295036315917969 8.484844710269925 C 11.115036308765411 9.3215763678219 11.115036308765411 10.678422841507105 10.295036315917969 11.515300286626752 L 2.390035629272461 19.581597344201807 C 1.8431785106658936 20.139467065365963 0.9567500352859497 20.139467065365963 0.41003572940826416 19.581597344201807 C -0.1366785764694214 19.02372762303765 -0.1366785764694214 18.119212653227173 0.41003572940826416 17.561342932063017 L 7.820178508758545 10 L 0.41003572940826416 2.4388030379671943 C -0.1366785764694214 1.8809333168030387 -0.1366785764694214 0.9764177387841009 0.41003572940826416 0.4184022908731168 Z",
    "desplazamiento": [
      6.545,
      2
    ]
  },
  "calendario": {
    "d": "M 6 1.5 C 6 0.6715725064277649 5.328419983386993 0 4.5 0 C 3.6715800166130066 0 3 0.6715725064277649 3 1.5 L 3 3 L 2.25 3 C 1.007354974746704 3 0 4.007354974746704 0 5.25 L 0 17.25 C 0 18.492599964141846 1.007354974746704 19.5 2.25 19.5 L 17.25 19.5 C 18.492599964141846 19.5 19.5 18.492599964141846 19.5 17.25 L 19.5 5.25 C 19.5 4.007354974746704 18.492599964141846 3 17.25 3 L 16.5 3 L 16.5 1.5 C 16.5 0.6715725064277649 15.82845002412796 0 15 0 C 14.171564996242523 0 13.5 0.6715725064277649 13.5 1.5 L 13.5 3 L 6 3 L 6 1.5 Z M 4.5 10.125 C 5.328419983386993 10.125 6 9.453419983386993 6 8.625 C 6 7.796580016613007 5.328419983386993 7.125 4.5 7.125 C 3.6715800166130066 7.125 3 7.796580016613007 3 8.625 C 3 9.453419983386993 3.6715800166130066 10.125 4.5 10.125 Z M 9.75 10.125 C 10.578419983386993 10.125 11.25 9.453419983386993 11.25 8.625 C 11.25 7.796580016613007 10.578419983386993 7.125 9.75 7.125 C 8.921580016613007 7.125 8.25 7.796580016613007 8.25 8.625 C 8.25 9.453419983386993 8.921580016613007 10.125 9.75 10.125 Z M 6 14.625 C 6 15.45345002412796 5.328419983386993 16.125 4.5 16.125 C 3.6715800166130066 16.125 3 15.45345002412796 3 14.625 C 3 13.796564996242523 3.6715800166130066 13.125 4.5 13.125 C 5.328419983386993 13.125 6 13.796564996242523 6 14.625 Z M 9.75 16.125 C 10.578419983386993 16.125 11.25 15.45345002412796 11.25 14.625 C 11.25 13.796564996242523 10.578419983386993 13.125 9.75 13.125 C 8.921580016613007 13.125 8.25 13.796564996242523 8.25 14.625 C 8.25 15.45345002412796 8.921580016613007 16.125 9.75 16.125 Z M 16.5 8.625 C 16.5 9.453419983386993 15.82845002412796 10.125 15 10.125 C 14.171564996242523 10.125 13.5 9.453419983386993 13.5 8.625 C 13.5 7.796580016613007 14.171564996242523 7.125 15 7.125 C 15.82845002412796 7.125 16.5 7.796580016613007 16.5 8.625 Z",
    "desplazamiento": [
      2.25,
      2.25
    ]
  },
  "marca": {
    "d": "M 20.414609882898176 0.3618353509235738 C 21.08960989568465 0.9168353433458875 21.17961079741969 1.9368353270029246 20.639610751427725 2.6118352912063707 L 9.314609235530964 16.786834271257845 C 8.18960918441785 18.196834230258787 6.149609070275064 18.361834604965054 4.814609031078509 17.176834604229608 L 0.5396089798998288 13.351834419646565 C -0.12039104651025256 12.76683445663071 -0.18039108142279497 11.761834815898302 0.3896089373219585 11.086834851694856 C 0.959608956066712 10.42683487278818 1.9496090403853197 10.35183575096701 2.609609066795401 10.936835713982866 L 6.884609296788023 14.76183518331019 L 18.194610468680505 0.5868354880029971 C 18.749610501048867 -0.10316450620070228 19.739609512483817 -0.1931646414987399 20.3996095388939 0.3618353509235738 L 20.414609882898176 0.3618353509235738 Z",
    "desplazamiento": [
      1.5153876543045044,
      3.0131709575653076
    ]
  },
  "info": {
    "d": "M 10 20 C 15.8 20 20 15.8 20 10 C 20 4.2 15.8 0 10 0 C 4.2 0 0 4.2 0 10 C 0 15.8 4.2 20 10 20 Z M 7.75 13.56 C 7.23 13.56 6.81 13.98 6.81 14.5 C 6.81 15.02 7.23 15.44 7.75 15.44 L 12.25 15.44 C 12.77 15.44 13.19 15.02 13.19 14.5 C 13.19 13.98 12.77 13.56 12.25 13.56 L 10.94 13.56 L 10.94 9.25 C 10.94 8.73 10.52 8.31 10 8.31 L 8.5 8.31 C 7.98 8.31 7.56 8.73 7.56 9.25 C 7.56 9.77 7.98 10.19 8.5 10.19 L 9.06 10.19 L 9.06 13.56 L 7.75 13.56 Z M 11.5 5.5 C 11.5 6.33 10.83 7 10 7 C 9.17 7 8.5 6.33 8.5 5.5 C 8.5 4.67 9.17 4 10 4 C 10.83 4 11.5 4.67 11.5 5.5 Z",
    "desplazamiento": [
      2,
      2
    ]
  },
  "imagen": {
    "d": "M 17.75 18 C 18.99 18 20 16.99 20 15.75 L 20 2.25 C 20 1.01 18.99 0 17.75 0 L 2.25 0 C 1.01 0 0 1.01 0 2.25 L 0 15.75 C 0 16.99 1.01 18 2.25 18 L 17.75 18 Z M 16.32 16.13 L 7.07 5.87 C 6.77 5.58 6.3 5.58 6.01 5.87 L 1.88 10 L 1.88 15.75 C 1.88 15.96 2.04 16.13 2.25 16.13 L 16.32 16.13 Z M 16.25 6 C 16.25 4.55 15.07 3.38 13.62 3.38 C 12.18 3.38 11 4.55 11 6 C 11 7.45 12.18 8.63 13.62 8.63 C 15.07 8.63 16.25 7.45 16.25 6 Z",
    "desplazamiento": [
      2,
      3
    ]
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

// web/DsAccordion.jsx
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
var avisar = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsAccordion: ${msg}`);
};
var Ctx = createContext(null);
var lista = (x) => Array.isArray(x) ? x.map(String) : x === void 0 || x === null || x === "" ? [] : [String(x)];
var nivelDe = (x) => {
  const n = Math.round(Number(x));
  return Number.isFinite(n) ? Math.min(6, Math.max(2, n)) : 3;
};
var DsAccordionItem = forwardRef(function DsAccordionItem2(props, ref) {
  const { value, title, disabled = false, children, "data-testid": testId, ...resto } = props;
  const ctx = useContext(Ctx);
  const sinTitulo = !String(title ?? "").trim();
  useEffect(() => {
    if (ctx && sinTitulo) avisar(`la sección «${value}» no tiene título: su cabecera se anuncia vacía.`);
  }, [sinTitulo, value]);
  if (!ctx) {
    avisar("DsAccordion.Item solo vive dentro de un DsAccordion.");
    return null;
  }
  const { estilos, nivel } = ctx;
  return (
    // Sin disabled propio, undefined (no false): así manda el disabled del Accordion, que zag lee con `??`
    /* @__PURE__ */ jsxs(Accordion.Item, { ref, value: String(value), disabled: disabled ? true : void 0, css: estilos.item, "data-testid": testId, "data-dsdd-accordion-item": "", ...resto, children: [
      /* @__PURE__ */ jsx2(chakra2.h3, { as: `h${nivel}`, css: estilos.heading, children: /* @__PURE__ */ jsxs(
        Accordion.ItemTrigger,
        {
          css: estilos.trigger,
          "data-dsdd-accordion-trigger": "",
          onClickCapture: (e) => {
            if (document.activeElement !== e.currentTarget) e.currentTarget.focus({ preventScroll: true });
          },
          children: [
            /* @__PURE__ */ jsx2(chakra2.span, { css: estilos.title, "data-dsdd-accordion-title": "", children: title }),
            /* @__PURE__ */ jsx2(Accordion.ItemIndicator, { css: estilos.indicator, "aria-hidden": "true", "data-dsdd-accordion-icon": "", children: /* @__PURE__ */ jsx2(Icono, { nombre: "desplegar" }) })
          ]
        }
      ) }),
      /* @__PURE__ */ jsx2(Accordion.ItemContent, { css: estilos.content, "data-dsdd-accordion-panel": "", children: /* @__PURE__ */ jsx2(chakra2.div, { css: estilos.body, children }) })
    ] })
  );
});
var DsAccordion = forwardRef(function DsAccordion2(props, ref) {
  const {
    value: valueProp,
    defaultValue,
    onValueChange,
    size = "md",
    multiple = false,
    disabled = false,
    headingLevel = 3,
    "data-testid": testId,
    children,
    ...resto
  } = props;
  const controlado = valueProp !== void 0 && valueProp !== null;
  const [interno, setInterno] = useState(() => lista(defaultValue));
  const pedidas = lista(controlado ? valueProp : interno);
  const abiertas = !multiple && pedidas.length > 1 ? pedidas.slice(0, 1) : pedidas;
  const nivel = nivelDe(headingLevel);
  const estilos = useSlotRecipe({ key: "dsddAccordion" })({ size });
  useEffect(() => {
    if (!multiple && pedidas.length > 1) avisar(`sin multiple solo puede haber una sección abierta: se abre «${pedidas[0]}».`);
  }, [multiple, pedidas.join("|")]);
  useEffect(() => {
    if (headingLevel !== void 0 && nivelDe(headingLevel) !== Number(headingLevel)) avisar(`headingLevel va de 2 a 6: se usa h${nivelDe(headingLevel)}.`);
  }, [headingLevel]);
  const alCambiar = ({ value }) => {
    if (disabled) return;
    const nuevas = lista(value);
    if (!controlado) setInterno(nuevas);
    onValueChange?.(nuevas);
  };
  return /* @__PURE__ */ jsx2(Ctx.Provider, { value: { estilos, nivel }, children: /* @__PURE__ */ jsx2(
    Accordion.Root,
    {
      ref,
      value: abiertas,
      onValueChange: alCambiar,
      multiple: !!multiple,
      collapsible: true,
      disabled: !!disabled,
      css: estilos.root,
      "data-testid": testId,
      "data-dsdd-accordion": "",
      ...resto,
      children
    }
  ) });
});
DsAccordion.Item = DsAccordionItem;

// web/DsAlert.jsx
import React7, { forwardRef as forwardRef5, useState as useState3 } from "react";
import { Alert, chakra as chakra6, useSlotRecipe as useSlotRecipe3 } from "@chakra-ui/react";

// web/DsIconButton.jsx
import React5, { forwardRef as forwardRef3 } from "react";
import { Button } from "@chakra-ui/react";

// web/DsTooltip.jsx
import React3, { forwardRef as forwardRef2, useCallback, useEffect as useEffect2, useRef, useState as useState2, isValidElement } from "react";
import { Tooltip, chakra as chakra3, useLocaleContext, useSlotRecipe as useSlotRecipe2 } from "@chakra-ui/react";
import { jsx as jsx3, jsxs as jsxs2 } from "react/jsx-runtime";
var DsTooltip = forwardRef2(function DsTooltip2(props, ref) {
  const {
    text,
    children,
    placement = "top",
    align = "center",
    showArrow = true,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    "data-testid": testId,
    ...resto
  } = props;
  const estilos = useSlotRecipe2({ key: "dsddTooltip" })();
  const { dir } = useLocaleContext();
  const lado = { top: "top", bottom: "bottom", start: dir === "rtl" ? "right" : "left", end: dir === "rtl" ? "left" : "right" }[placement] || "top";
  const colocacion = align === "start" || align === "end" ? `${lado}-${align}` : lado;
  const [propio, setPropio] = useState2(defaultOpen);
  const controlado = openProp !== void 0;
  const abierto = controlado ? !!openProp : propio;
  const abiertoRef = useRef(abierto);
  abiertoRef.current = abierto;
  const foco = useRef(false), sobreControl = useRef(false), sobreCapa = useRef(false), descartado = useRef(false);
  const avisar20 = useRef(onOpenChange);
  avisar20.current = onOpenChange;
  const cambiar = useCallback((o) => {
    if (o === abiertoRef.current) return;
    if (!controlado) setPropio(o);
    abiertoRef.current = o;
    avisar20.current?.(o);
  }, [controlado]);
  const alCambiar = useCallback(({ open: o }) => {
    if (o) {
      descartado.current = false;
      cambiar(true);
      return;
    }
    const quedarse = !descartado.current && (foco.current || sobreControl.current || sobreCapa.current);
    if (quedarse) return;
    cambiar(false);
  }, [cambiar]);
  useEffect2(() => {
    if (!abierto) return void 0;
    const alTeclear = (e) => {
      if (e.key !== "Escape" || e.isComposing) return;
      e.stopPropagation();
      descartado.current = true;
      cambiar(false);
    };
    document.addEventListener("keydown", alTeclear, true);
    return () => document.removeEventListener("keydown", alTeclear, true);
  }, [abierto, cambiar]);
  const nombre = isValidElement(children) ? children.props["aria-label"] : void 0;
  const repite = typeof nombre === "string" && typeof text === "string" && nombre.trim() === text.trim();
  return /* @__PURE__ */ jsxs2(
    Tooltip.Root,
    {
      open: abierto,
      onOpenChange: alCambiar,
      interactive: true,
      closeOnEscape: false,
      positioning: { placement: colocacion, strategy: "fixed", gutter: 0 },
      unmountOnExit: false,
      children: [
        /* @__PURE__ */ jsx3(
          Tooltip.Trigger,
          {
            asChild: true,
            "aria-describedby": repite ? null : void 0,
            onFocusCapture: (e) => {
              foco.current = e.currentTarget.matches(":focus-visible");
            },
            onBlurCapture: () => {
              foco.current = false;
            },
            onPointerEnter: (e) => {
              if (e.pointerType !== "touch") sobreControl.current = true;
            },
            onPointerLeave: () => {
              sobreControl.current = false;
            },
            onPointerDownCapture: () => {
              descartado.current = true;
            },
            onClickCapture: () => {
              descartado.current = true;
            },
            children
          }
        ),
        /* @__PURE__ */ jsx3(chakra3.span, { display: "contents", "data-dsdd-tooltip-capa": "", children: /* @__PURE__ */ jsx3(Tooltip.Positioner, { css: estilos.capa, children: /* @__PURE__ */ jsxs2(
          Tooltip.Content,
          {
            ref,
            css: estilos.burbuja,
            "data-testid": testId,
            "data-dsdd-tooltip": "",
            "data-con-pico": showArrow ? "" : void 0,
            onPointerEnter: () => {
              sobreCapa.current = true;
            },
            onPointerLeave: () => {
              sobreCapa.current = false;
            },
            ...resto,
            children: [
              showArrow ? /* @__PURE__ */ jsx3(chakra3.span, { css: estilos.pico, "aria-hidden": "true", "data-dsdd-tooltip-pico": "" }) : null,
              text
            ]
          }
        ) }) })
      ]
    }
  );
});

// web/pista.jsx
import React4, { useId } from "react";
import { chakra as chakra4 } from "@chakra-ui/react";
import { jsx as jsx4 } from "react/jsx-runtime";
function usePista(hint, describedBy) {
  const id = "dsdd-pista-" + useId().replace(/[^A-Za-z0-9_-]/g, "");
  if (!hint) return [describedBy, null];
  return [[describedBy, id].filter(Boolean).join(" "), /* @__PURE__ */ jsx4(chakra4.span, { id, hidden: true, children: hint }, "pista")];
}

// generado/componentes/recetas.mjs
var recetas = {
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
              "content": '""',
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
              "content": '""',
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
              "content": '""',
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
          "content": '""',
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
        "content": '""',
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
          "content": '""',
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
};
var NIVEL_TAG_HEADING = { "header-1": "h1", "header-2": "h2", "header-3": "h3", "subheader-1": "h4", "subheader-2": "h5" };
var CONMUTABLES = ["tertiary-neutral", "elevated"];
var TEMA = {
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
};

// web/DsIconButton.jsx
import { Fragment, jsx as jsx5, jsxs as jsxs3 } from "react/jsx-runtime";
var avisar2 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsIconButton: ${msg}`);
};
var DsIconButton = forwardRef3(function DsIconButton2(props, ref) {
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
  if (!nombre) avisar2("falta aria-label (data.label): sin él, el botón se anuncia vacío.");
  const conmuta = toggleable && CONMUTABLES.includes(variant);
  if (toggleable && !conmuta) avisar2(`toggleable solo vale en ${CONMUTABLES.join(" y ")}, no en ${variant}.`);
  const alPulsar = (e) => {
    onClick?.(e);
    if (conmuta && !e.defaultPrevented) onSelectedChange?.(!selected);
  };
  const boton = /* @__PURE__ */ jsx5(
    Button,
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
  const conTooltip = !tooltip || !nombre ? boton : /* @__PURE__ */ jsx5(DsTooltip, { text: nombre, children: boton });
  return pista ? /* @__PURE__ */ jsxs3(Fragment, { children: [
    conTooltip,
    pista
  ] }) : conTooltip;
});

// web/DsLink.jsx
import React6, { forwardRef as forwardRef4, isValidElement as isValidElement2, cloneElement } from "react";
import { chakra as chakra5, Link, useRecipe } from "@chakra-ui/react";
import { Fragment as Fragment2, jsx as jsx6, jsxs as jsxs4 } from "react/jsx-runtime";
var avisar3 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsLink: ${msg}`);
};
var DsLink = forwardRef4(function DsLink2(props, ref) {
  const { href, size, disabled = false, startIcon, endIcon, children, onPress, onClick, target, rel, asChild = false, ...resto } = props;
  const estilos = useRecipe({ key: "dsddLink" })({ size });
  const hijo = asChild && !disabled && isValidElement2(children) ? children : null;
  const etiqueta = hijo ? hijo.props.children : children;
  const destino = hijo ? hijo.props.href : href;
  if (etiqueta === void 0 || etiqueta === null || etiqueta === "") avisar3("falta el texto (data.label): el enlace se anuncia vacío.");
  if (!disabled && !destino) avisar3("falta href (data.href): sin destino, el navegador no lo trata como enlace.");
  const alPulsar = (e) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
    onPress?.(typeof destino === "string" ? destino : String(destino ?? ""), e);
  };
  const contenido = /* @__PURE__ */ jsxs4(Fragment2, { children: [
    startIcon ? /* @__PURE__ */ jsx6(chakra5.span, { "data-dsdd-link-icono": "", "aria-hidden": "true", children: startIcon }) : null,
    /* @__PURE__ */ jsx6(chakra5.span, { "data-dsdd-link-texto": "", children: etiqueta }),
    endIcon ? /* @__PURE__ */ jsx6(chakra5.span, { "data-dsdd-link-icono": "", "aria-hidden": "true", children: endIcon }) : null
  ] });
  const relacion = target === "_blank" ? rel ?? "noopener noreferrer" : rel;
  const comunes = { ref, unstyled: true, css: estilos, "data-dsdd-link": "", onClick: alPulsar, ...resto };
  if (disabled) return /* @__PURE__ */ jsx6(Link, { ...comunes, role: "link", "aria-disabled": "true", children: contenido });
  if (hijo) return /* @__PURE__ */ jsx6(Link, { ...comunes, asChild: true, target, rel: relacion, children: cloneElement(hijo, void 0, contenido) });
  return /* @__PURE__ */ jsx6(Link, { ...comunes, href, target, rel: relacion, children: contenido });
});

// web/DsAlert.jsx
import { jsx as jsx7, jsxs as jsxs5 } from "react/jsx-runtime";
var avisar4 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsAlert: ${msg}`);
};
var ICONO = { info: "info", success: "checkmark", error: "error", warning: "aviso" };
var palabras = (t) => typeof t === "string" ? t.trim().split(/\s+/).filter(Boolean).length : 0;
var DsAlert = forwardRef5(function DsAlert2(props, ref) {
  const {
    variant = "info",
    title,
    message,
    linkLabel,
    linkHref,
    open,
    defaultOpen = true,
    onClose,
    onLinkPress,
    showIcon = true,
    dismissible = true,
    closeLabel = "Cerrar",
    role = "status",
    ...resto
  } = props;
  const estilos = useSlotRecipe3({ key: "dsddAlert" })({ variant });
  const [abiertaPropia, setAbiertaPropia] = useState3(defaultOpen);
  const abierta = open === void 0 ? abiertaPropia : open;
  if (!abierta) return null;
  if (message === void 0 || message === null || message === "") avisar4("falta el mensaje (data.message).");
  if (palabras(title) > 6) avisar4("el título pasa de seis palabras (data.title, maxWords): el detalle va en el mensaje.");
  const cerrar = () => {
    if (open === void 0) setAbiertaPropia(false);
    onClose?.();
  };
  const alEnlace = (destino, e) => {
    if (!linkHref) e.preventDefault();
    onLinkPress?.();
  };
  return /* @__PURE__ */ jsxs5(Alert.Root, { ref, unstyled: true, css: estilos.root, status: variant, role, "data-dsdd-alert": "", ...resto, children: [
    showIcon ? /* @__PURE__ */ jsx7(Alert.Indicator, { unstyled: true, css: estilos.indicator, "aria-hidden": "true", children: /* @__PURE__ */ jsx7(Icono, { nombre: ICONO[variant] || ICONO.info }) }) : null,
    /* @__PURE__ */ jsxs5(Alert.Content, { unstyled: true, css: estilos.content, children: [
      title ? /* @__PURE__ */ jsx7(Alert.Title, { unstyled: true, css: estilos.title, children: title }) : null,
      /* @__PURE__ */ jsx7(Alert.Description, { unstyled: true, css: estilos.description, children: message }),
      linkLabel ? /* @__PURE__ */ jsx7(DsLink, { size: "md", href: linkHref || "#", onPress: alEnlace, children: linkLabel }) : null
    ] }),
    dismissible ? /* @__PURE__ */ jsx7(chakra6.span, { css: estilos.close, children: /* @__PURE__ */ jsx7(DsIconButton, { variant: "tertiary-neutral", size: "sm", "aria-label": closeLabel, onClick: cerrar, children: /* @__PURE__ */ jsx7(Icono, { nombre: "borrar" }) }) }) : null
  ] });
});

// web/DsAnnouncementBar.jsx
import React8, { forwardRef as forwardRef6 } from "react";
import { chakra as chakra7, LinkBox, LinkOverlay, useSlotRecipe as useSlotRecipe4 } from "@chakra-ui/react";
import { jsx as jsx8, jsxs as jsxs6 } from "react/jsx-runtime";
var avisar5 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsAnnouncementBar: ${msg}`);
};
var EMOJI = /\s*(?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:\uFE0F|\p{Emoji_Modifier})*(?:\u200D(?:\p{Extended_Pictographic}|\p{Regional_Indicator})(?:\uFE0F|\p{Emoji_Modifier})*)*/gu;
var palabras2 = (t) => typeof t === "string" ? t.replace(EMOJI, " ").trim().split(/\s+/).filter(Boolean).length : 0;
function sinEmoji(texto) {
  if (typeof texto !== "string") return texto;
  const partes = [], re = new RegExp(EMOJI.source, "gu");
  let ultimo = 0, m;
  while (m = re.exec(texto)) {
    if (m.index > ultimo) partes.push(texto.slice(ultimo, m.index));
    partes.push(/* @__PURE__ */ jsx8(chakra7.span, { "aria-hidden": "true", "data-dsdd-emoji": "", children: m[0] }, m.index));
    ultimo = m.index + m[0].length;
  }
  if (ultimo < texto.length) partes.push(texto.slice(ultimo));
  return partes;
}
var DsAnnouncementBar = forwardRef6(function DsAnnouncementBar2(props, ref) {
  const { variant = "brand", message, linkLabel, href, onPress, "aria-label": nombre = "Anuncio", ...resto } = props;
  const estilos = useSlotRecipe4({ key: "dsddAnnouncementBar" })({ variant });
  if (!message) avisar5("falta el mensaje (data.message).");
  if (palabras2(message) > 8) avisar5("el mensaje pasa de ocho palabras (data.message, maxWords).");
  if (palabras2(linkLabel) > 3) avisar5("la etiqueta pasa de tres palabras (data.linkLabel, maxWords).");
  if (typeof message === "string" && (message.match(new RegExp(EMOJI.source, "gu")) || []).length > 1) avisar5("más de un emoji en el mensaje: como mucho uno, al final.");
  const alPulsar = (e) => {
    if (!href) e.preventDefault();
    onPress?.(e);
  };
  const mensaje = /* @__PURE__ */ jsx8(chakra7.span, { css: estilos.message, children: sinEmoji(message) });
  const limpio = typeof message === "string" ? message.replace(new RegExp(EMOJI.source, "gu"), "").trim() : "";
  return /* @__PURE__ */ jsx8(LinkBox, { as: "section", ref, css: estilos.root, "aria-label": nombre, "data-dsdd-announcement-bar": "", ...resto, children: linkLabel ? /* @__PURE__ */ jsxs6(LinkOverlay, { href: href || "#", onClick: alPulsar, css: estilos.overlay, "aria-label": `${limpio}. ${linkLabel}`, "data-dsdd-announcement-bar-enlace": "", children: [
    mensaje,
    /* @__PURE__ */ jsxs6(chakra7.span, { css: estilos.link, children: [
      linkLabel,
      /* @__PURE__ */ jsx8(Icono, { nombre: "siguiente" })
    ] })
  ] }) : mensaje });
});

// web/DsAvatar.jsx
import React9, { forwardRef as forwardRef7, useState as useState4 } from "react";
import { chakra as chakra8, Float, useSlotRecipe as useSlotRecipe5, VisuallyHidden } from "@chakra-ui/react";
import { jsx as jsx9, jsxs as jsxs7 } from "react/jsx-runtime";
var ESTADO = { available: "disponible", unavailable: "no disponible", inactive: "sin actividad" };
function iniciales(nombre) {
  if (!nombre) return null;
  const partes = nombre.trim().split(/\s+/);
  const letras = partes.length === 1 ? nombre.trim().slice(0, 2) : partes.map((p) => p[0]).join("").slice(0, 2);
  return letras.toUpperCase();
}
var DsAvatar = forwardRef7(function DsAvatar2(props, ref) {
  const { size = "md", src, name, status = "none", label, decorative = false, ...resto } = props;
  const [imgError, setImgError] = useState4(false);
  const receta = useSlotRecipe5({ key: "dsddAvatar" });
  const estilos = receta({ size });
  const nombreAccesible = [label || name, ESTADO[status]].filter(Boolean).join(", ");
  const ins = iniciales(name);
  const mostrarImagen = src && !imgError;
  return /* @__PURE__ */ jsxs7(
    chakra8.span,
    {
      ref,
      "data-dsdd-avatar": "",
      css: estilos.container,
      role: "img",
      "aria-label": decorative ? void 0 : nombreAccesible || void 0,
      "aria-hidden": decorative ? "true" : void 0,
      ...resto,
      children: [
        mostrarImagen && /* @__PURE__ */ jsx9(
          chakra8.img,
          {
            css: estilos.image,
            src,
            alt: "",
            onError: () => setImgError(true)
          }
        ),
        !mostrarImagen && (ins ? /* @__PURE__ */ jsx9(chakra8.span, { css: estilos.initials, "aria-hidden": "true", children: ins }) : /* @__PURE__ */ jsx9(chakra8.span, { css: estilos.icon, "aria-hidden": "true", children: /* @__PURE__ */ jsx9(Icono, { nombre: "userProfile" }) })),
        status !== "none" && /* @__PURE__ */ jsx9(Float, { placement: "bottom-end", children: /* @__PURE__ */ jsx9(
          chakra8.span,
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
import React10, { forwardRef as forwardRef8 } from "react";
import { chakra as chakra9, useRecipe as useRecipe2, VisuallyHidden as VisuallyHidden2 } from "@chakra-ui/react";
import { Fragment as Fragment3, jsx as jsx10, jsxs as jsxs8 } from "react/jsx-runtime";
var DsBadge = forwardRef8(function DsBadge2({ variant, appearance, accessibilityLabel, children, ...resto }, ref) {
  const estilos = useRecipe2({ key: "dsddBadge" })({ variant, appearance: variant === "promotion" ? "subtle" : appearance });
  return /* @__PURE__ */ jsx10(chakra9.span, { ref, css: estilos, "data-dsdd-badge": "", ...resto, children: accessibilityLabel ? /* @__PURE__ */ jsxs8(Fragment3, { children: [
    /* @__PURE__ */ jsx10(chakra9.span, { display: "contents", "aria-hidden": "true", children }),
    /* @__PURE__ */ jsx10(VisuallyHidden2, { children: accessibilityLabel })
  ] }) : children });
});

// web/DsBreadcrumb.jsx
import React11, { forwardRef as forwardRef9, Fragment as Fragment4, useCallback as useCallback2, useSyncExternalStore } from "react";
import { Breadcrumb, chakra as chakra10, useChakraContext, useSlotRecipe as useSlotRecipe6 } from "@chakra-ui/react";
import { jsx as jsx11, jsxs as jsxs9 } from "react/jsx-runtime";
var avisar6 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsBreadcrumb: ${msg}`);
};
function useEstrecho() {
  const sm = useChakraContext().breakpoints.values.find((b) => b.name === "sm");
  const consulta = `(min-width: ${sm.min})`;
  const suscribir = useCallback2((avisa) => {
    const m = window.matchMedia(consulta);
    m.addEventListener("change", avisa);
    return () => m.removeEventListener("change", avisa);
  }, [consulta]);
  return !useSyncExternalStore(suscribir, () => window.matchMedia(consulta).matches, () => false);
}
var DsBreadcrumb = forwardRef9(function DsBreadcrumb2(props, ref) {
  const { items, currentLabel, size, "aria-label": nombre = "Ruta de navegación", onLinkPress, ...resto } = props;
  const estilos = useSlotRecipe6({ key: "dsddBreadcrumb" })({ size });
  const niveles = Array.isArray(items) ? items : [];
  const actual = typeof currentLabel === "string" ? currentLabel.trim() : "";
  if (!niveles.length) avisar6("sin niveles superiores (items): no hay nada encima de esta página y el Breadcrumb no lleva a ningún sitio.");
  if (!actual) avisar6("falta la página actual (data.currentLabel): se pinta sin ella.");
  const estrecho = useEstrecho();
  const madre = niveles[niveles.length - 1];
  const enlace = (n, extra) => /* @__PURE__ */ jsx11(DsLink, { size, href: n.href, onPress: onLinkPress, ...extra, children: n.label });
  return /* @__PURE__ */ jsx11(Breadcrumb.Root, { ref, unstyled: true, css: estilos.root, "aria-label": nombre, "data-dsdd-breadcrumb": "", ...resto, children: estrecho && madre ? enlace(madre, { startIcon: /* @__PURE__ */ jsx11(Icono, { nombre: "anterior" }) }) : /* @__PURE__ */ jsxs9(Breadcrumb.List, { unstyled: true, css: estilos.list, children: [
    niveles.map((n, i) => /* @__PURE__ */ jsxs9(Fragment4, { children: [
      /* @__PURE__ */ jsx11(Breadcrumb.Item, { unstyled: true, css: estilos.item, children: enlace(n) }),
      i < niveles.length - 1 || actual ? /* @__PURE__ */ jsx11(Breadcrumb.Separator, { unstyled: true, css: estilos.separator, children: /* @__PURE__ */ jsx11(Icono, { nombre: "siguiente" }) }) : null
    ] }, i)),
    actual ? /* @__PURE__ */ jsx11(Breadcrumb.Item, { unstyled: true, css: estilos.item, children: /* @__PURE__ */ jsx11(chakra10.span, { css: estilos.current, "aria-current": "page", children: actual }) }) : null
  ] }) });
});

// web/DsButton.jsx
import React12, { forwardRef as forwardRef10 } from "react";
import { Button as Button2 } from "@chakra-ui/react";
import { Fragment as Fragment5, jsx as jsx12, jsxs as jsxs10 } from "react/jsx-runtime";
var DsButton = forwardRef10(function DsButton2({ loading = false, spinner, hint, "aria-describedby": describedBy, ...resto }, ref) {
  const [describe, pista] = usePista(hint, describedBy);
  const boton = /* @__PURE__ */ jsx12(Button2, { ref, loading, "aria-busy": loading || void 0, spinner: spinner ?? /* @__PURE__ */ jsx12(Cargando, {}), "aria-describedby": describe, ...resto });
  return pista ? /* @__PURE__ */ jsxs10(Fragment5, { children: [
    boton,
    pista
  ] }) : boton;
});

// web/DsCard.jsx
import React13, { createContext as createContext2, forwardRef as forwardRef11, useContext as useContext2, useEffect as useEffect3, useId as useId2, useLayoutEffect, useRef as useRef2, useState as useState5 } from "react";
import { Card, LinkOverlay as LinkOverlay2, useSlotRecipe as useSlotRecipe7 } from "@chakra-ui/react";
import { jsx as jsx13, jsxs as jsxs11 } from "react/jsx-runtime";
var avisar7 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsCard: ${msg}`);
};
var Contexto = createContext2(null);
var usarCard = (parte) => {
  const ctx = useContext2(Contexto);
  if (!ctx) avisar7(`DsCard.${parte} va dentro de una DsCard.`);
  return ctx;
};
function Enlace({ ctx, children, ...resto }) {
  const { href, onPress, disabled, estilos, etiqueta } = ctx;
  const comun = { css: estilos.enlace, "data-dsdd-card-enlace": "", "aria-label": etiqueta, ...resto };
  if (href) {
    return /* @__PURE__ */ jsx13(
      LinkOverlay2,
      {
        ...comun,
        href: disabled ? void 0 : href,
        role: disabled ? "link" : void 0,
        "aria-disabled": disabled || void 0,
        onClick: disabled ? (e) => e.preventDefault() : onPress,
        children
      }
    );
  }
  return /* @__PURE__ */ jsx13(LinkOverlay2, { asChild: true, ...comun, children: /* @__PURE__ */ jsx13("button", { type: "button", disabled, onClick: disabled ? void 0 : onPress, children }) });
}
var DsCardRoot = forwardRef11(function DsCard(props, ref) {
  const { variant: pedida = "outline", padding = "md", pressable = false, disabled: pedido = false, href, onPress, "aria-label": ariaLabel, className, children, ...resto } = props;
  if (pressable && pedida === "elevated") avisar7("una tarjeta que se pulsa necesita un borde de 3:1 que la delimite: se pinta outline (config.variant).");
  if (pedido && !pressable) avisar7("solo se deshabilita una tarjeta que se pulsa: disabled no hace nada sin pressable.");
  const variant = pressable ? "outline" : pedida;
  const disabled = pressable && pedido;
  const receta = useSlotRecipe7({ key: "dsddCard" }), estilos = receta({ variant, padding });
  const uid = useId2(), tituloId = `dsdd-card-${uid.replace(/[^a-zA-Z0-9_-]/g, "")}-titulo`;
  const [conTitulo, setConTitulo] = useState5(false), hayTitulo = useRef2(false);
  const marcar = useRef2((v) => {
    hayTitulo.current = v;
    setConTitulo(v);
  }).current;
  const ctx = { pressable, disabled, href, onPress, estilos, tituloId, etiqueta: ariaLabel, marcar, hayTitulo };
  const nombre = ariaLabel ? { "aria-label": ariaLabel } : conTitulo ? { "aria-labelledby": tituloId } : {};
  return /* @__PURE__ */ jsxs11(Contexto.Provider, { value: ctx, children: [
    /* @__PURE__ */ jsxs11(
      Card.Root,
      {
        ref,
        unstyled: true,
        css: estilos.root,
        role: "group",
        ...nombre,
        "data-dsdd-card": "",
        "data-variant": variant,
        "data-pulsable": pressable ? "" : void 0,
        "data-disabled": disabled ? "" : void 0,
        "aria-disabled": disabled || void 0,
        className: [receta.classNameMap && receta.classNameMap.root, className].filter(Boolean).join(" "),
        ...resto,
        children: [
          children,
          pressable && !conTitulo ? /* @__PURE__ */ jsx13(Enlace, { ctx }) : null
        ]
      }
    ),
    pressable ? /* @__PURE__ */ jsx13(Comprobar, { ctx }) : null
  ] });
});
function Comprobar({ ctx }) {
  const { hayTitulo, etiqueta } = ctx;
  useEffect3(() => {
    if (!hayTitulo.current && !etiqueta) avisar7("una tarjeta que se pulsa necesita un DsCard.Title o aria-label: es el nombre de su enlace.");
  });
  return null;
}
var DsCardHeader = forwardRef11(function DsCardHeader2(props, ref) {
  const ctx = usarCard("Header");
  return /* @__PURE__ */ jsx13(Card.Header, { ref, unstyled: true, css: ctx && ctx.estilos.header, "data-dsdd-card-header": "", ...props });
});
var DsCardBody = forwardRef11(function DsCardBody2(props, ref) {
  const ctx = usarCard("Body");
  return /* @__PURE__ */ jsx13(Card.Body, { ref, unstyled: true, css: ctx && ctx.estilos.body, "data-dsdd-card-body": "", ...props });
});
var DsCardFooter = forwardRef11(function DsCardFooter2(props, ref) {
  const ctx = usarCard("Footer");
  if (ctx && ctx.pressable) avisar7("una tarjeta que se pulsa entera no lleva acciones: dos cosas que se pulsan una dentro de otra.");
  return /* @__PURE__ */ jsx13(Card.Footer, { ref, unstyled: true, css: ctx && ctx.estilos.footer, "data-dsdd-card-footer": "", ...props });
});
var DsCardTitle = forwardRef11(function DsCardTitle2({ as = "h3", children, ...props }, ref) {
  const ctx = usarCard("Title");
  const registrar = ctx && ctx.marcar;
  useLayoutEffect(() => {
    if (!registrar) return void 0;
    registrar(true);
    return () => registrar(false);
  }, [registrar]);
  if (!ctx) return null;
  return /* @__PURE__ */ jsx13(Card.Title, { ref, unstyled: true, as, id: ctx.tituloId, css: ctx.estilos.title, "data-dsdd-card-title": "", ...props, children: ctx.pressable ? /* @__PURE__ */ jsx13(Enlace, { ctx, children }) : children });
});
var DsCard2 = Object.assign(DsCardRoot, { Header: DsCardHeader, Body: DsCardBody, Footer: DsCardFooter, Title: DsCardTitle });

// web/DsCarousel.jsx
import React14, { Children, forwardRef as forwardRef12, isValidElement as isValidElement3, useEffect as useEffect4, useId as useId3, useLayoutEffect as useLayoutEffect2, useRef as useRef3, useState as useState6 } from "react";
import { Carousel, chakra as chakra11, useCarousel, useSlotRecipe as useSlotRecipe8 } from "@chakra-ui/react";
import { jsx as jsx14, jsxs as jsxs12 } from "react/jsx-runtime";
var avisar8 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsCarousel: ${msg}`);
};
var useEfectoDeMaquetacion = typeof window !== "undefined" ? useLayoutEffect2 : useEffect4;
var INTERVALO_MINIMO = 5e3;
var entero = (x, si) => {
  const n = Number(x);
  return x === null || x === "" || x === void 0 || !Number.isFinite(n) ? si : Math.trunc(n);
};
var IconoPausa = () => /* @__PURE__ */ jsx14("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", focusable: "false", width: "1em", height: "1em", children: /* @__PURE__ */ jsx14("path", { d: "M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z" }) });
var IconoReanudar = () => /* @__PURE__ */ jsx14("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", focusable: "false", width: "1em", height: "1em", children: /* @__PURE__ */ jsx14("path", { d: "M8 5v14l11-7z" }) });
function curva(x1, y1, x2, y2) {
  const b = (a1, a2, s) => 3 * a1 * s * (1 - s) ** 2 + 3 * a2 * s * s * (1 - s) + s ** 3;
  return (t) => {
    let lo = 0, hi = 1, s = t;
    for (let i = 0; i < 30; i++) {
      const x = b(x1, x2, s);
      if (Math.abs(x - t) < 1e-5) break;
      if (x < t) lo = s;
      else hi = s;
      s = (lo + hi) / 2;
    }
    return b(y1, y2, s);
  };
}
function desplazar(raiz, grupo, hasta, alTerminar) {
  const s = getComputedStyle(raiz), d = s.getPropertyValue("--dsdd-carousel-duration").trim();
  const dur = parseFloat(d) * (/ms$/.test(d) ? 1 : 1e3);
  const c = ((s.getPropertyValue("--dsdd-carousel-easing").match(/\(([^)]*)\)/) || [])[1] || "").split(",").map(Number);
  const quieto = !window.requestAnimationFrame || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const desde = grupo.scrollLeft;
  if (quieto || !(dur > 0) || c.length !== 4 || c.some((x) => !Number.isFinite(x)) || Math.abs(hasta - desde) < 1) {
    grupo.scrollLeft = hasta;
    alTerminar();
    return () => {
    };
  }
  const f = curva(...c), t0 = performance.now();
  grupo.setAttribute("data-dsdd-carousel-moviendo", "");
  let marco = requestAnimationFrame(function paso(ahora2) {
    const t = Math.min(1, Math.max(0, (ahora2 - t0) / dur));
    grupo.scrollLeft = desde + (hasta - desde) * f(t);
    if (t < 1) {
      marco = requestAnimationFrame(paso);
      return;
    }
    grupo.removeAttribute("data-dsdd-carousel-moviendo");
    alTerminar();
  });
  return () => {
    cancelAnimationFrame(marco);
    grupo.removeAttribute("data-dsdd-carousel-moviendo");
  };
}
function useConsulta(leer, suscribir) {
  const [v, setV] = useState6(() => typeof window === "undefined" ? false : leer());
  useEffect4(() => {
    if (typeof window === "undefined") return void 0;
    const al = () => setV(leer());
    al();
    return suscribir(al);
  }, []);
  return v;
}
var DsCarousel = forwardRef12(function DsCarousel2(props, ref) {
  const {
    title,
    seeAllLabel,
    seeAllHref = "#",
    variant = "single",
    autoplay = false,
    interval = 6e3,
    showArrows = true,
    page: pageProp,
    defaultPage,
    paused: pausedProp,
    defaultPaused,
    onPageChange,
    onPausedChange,
    onSeeAll,
    "aria-label": ariaLabel,
    previousLabel = "Anterior",
    nextLabel = "Siguiente",
    pauseLabel = "Pausar",
    resumeLabel = "Reanudar",
    "data-testid": testId,
    children,
    ...resto
  } = props;
  const piezas = Children.toArray(children).filter(isValidElement3);
  const n = piezas.length;
  const single = variant !== "multiple";
  const estilos = useSlotRecipe8({ key: "dsddCarousel" })({ variant: single ? "single" : "multiple" });
  const idTitulo = useId3();
  const raizRef = useRef3(null), grupoRef = useRef3(null), prevRef = useRef3(null), nextRef = useRef3(null);
  const conTitulo = !!String(title ?? "").trim();
  const intervalo = Math.max(INTERVALO_MINIMO, entero(interval, 6e3));
  useEffect4(() => {
    if (!conTitulo && !String(ariaLabel ?? "").trim()) avisar8("necesita nombre accesible: title o, sin título, aria-label.");
  }, [conTitulo, ariaLabel]);
  useEffect4(() => {
    if (!single && autoplay) avisar8("multiple no avanza solo: autoplay solo funciona en single.");
  }, [single, autoplay]);
  useEffect4(() => {
    if (autoplay && entero(interval, 6e3) < INTERVALO_MINIMO) avisar8(`interval va de ${INTERVALO_MINIMO} ms en adelante: se usa ${INTERVALO_MINIMO}.`);
  }, [autoplay, interval]);
  useEffect4(() => {
    if (single && !showArrows) avisar8("en single las flechas van siempre (la alternativa al gesto de deslizar): se pintan igual.");
  }, [single, showArrows]);
  const conFlechas = single || !!showArrows;
  const [porPagina, setPorPagina] = useState6(1);
  useEfectoDeMaquetacion(() => {
    const g = grupoRef.current;
    if (single || !g) return void 0;
    const medir = () => {
      const it = g.querySelector("[data-dsdd-carousel-item]");
      if (!it) return;
      const hueco = parseFloat(getComputedStyle(g).columnGap) || 0, ancho = it.getBoundingClientRect().width;
      if (ancho > 0) setPorPagina(Math.max(1, Math.floor((g.clientWidth + hueco + 0.5) / (ancho + hueco))));
    };
    medir();
    if (typeof ResizeObserver === "undefined") return void 0;
    const obs = new ResizeObserver(medir);
    obs.observe(g);
    return () => obs.disconnect();
  }, [single, n]);
  const pagControlada = pageProp !== void 0 && pageProp !== null;
  const [paginaInt, setPaginaInt] = useState6(() => Math.max(0, entero(defaultPage, 1) - 1));
  const [vista, setVista] = useState6(() => Math.max(0, entero(pagControlada ? pageProp : defaultPage, 1) - 1));
  const moviendo = useRef3(false);
  const api = useCarousel({
    slideCount: Math.max(1, n),
    slidesPerPage: single ? 1 : porPagina,
    slidesPerMove: "auto",
    autoSize: !single,
    loop: single,
    spacing: "var(--dsdd-carousel-gap)",
    page: vista,
    allowMouseDrag: false,
    onPageChange: ({ page: p }) => {
      if (moviendo.current || p === vista) return;
      setVista(p);
      pedir(p);
    }
  });
  const total = Math.max(1, single ? n : api.pageSnapPoints.length || 1);
  const deseada = Math.min(Math.max(entero(pagControlada ? pageProp : paginaInt + 1, 1) - 1, 0), total - 1);
  function pedir(p) {
    if (p === deseada) return;
    if (!pagControlada) setPaginaInt(p);
    onPageChange?.(p + 1);
  }
  useEfectoDeMaquetacion(() => {
    const g = grupoRef.current, r = raizRef.current;
    if (deseada === vista) return void 0;
    const destino = api.pageSnapPoints[deseada];
    if (!g || !r || destino === void 0) {
      setVista(deseada);
      return void 0;
    }
    moviendo.current = true;
    const parar = desplazar(r, g, destino, () => {
      moviendo.current = false;
      setVista(deseada);
    });
    return () => {
      parar();
      moviendo.current = false;
    };
  }, [deseada, vista, api.pageSnapPoints.join(",")]);
  const detControlado = pausedProp !== void 0 && pausedProp !== null;
  const [detInt, setDetInt] = useState6(() => !!defaultPaused);
  const detenido = detControlado ? !!pausedProp : detInt;
  const alternarPausa = () => {
    const nuevo = !detenido;
    if (!detControlado) setDetInt(nuevo);
    onPausedChange?.(nuevo);
  };
  const [encima, setEncima] = useState6(false);
  const [foco, setFoco] = useState6(false);
  const reducir = useConsulta(() => !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches, (al) => {
    const m = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    m?.addEventListener("change", al);
    return () => m?.removeEventListener("change", al);
  });
  const oculta = useConsulta(() => document.visibilityState === "hidden", (al) => {
    document.addEventListener("visibilitychange", al);
    return () => document.removeEventListener("visibilitychange", al);
  });
  const conAutoplay = single && !!autoplay && n > 1;
  const corre = conAutoplay && !detenido && !encima && !foco && !reducir && !oculta;
  useEffect4(() => {
    if (!corre) return void 0;
    const t = setTimeout(() => pedir((deseada + 1) % total), intervalo);
    return () => clearTimeout(t);
  }, [corre, deseada, total, intervalo]);
  const enPrimera = deseada <= 0, enUltima = deseada >= total - 1;
  const ir = (paso) => {
    if (n < 2 && single) return;
    let p = deseada + paso;
    if (single) p = (p + total) % total;
    else p = Math.min(Math.max(p, 0), total - 1);
    if (!single) {
      if (p === 0 && document.activeElement === prevRef.current) nextRef.current?.focus();
      if (p === total - 1 && document.activeElement === nextRef.current) prevRef.current?.focus();
    }
    pedir(p);
  };
  const nombre = conTitulo ? { "aria-labelledby": idTitulo } : { "aria-label": ariaLabel || void 0 };
  return /* @__PURE__ */ jsxs12(
    Carousel.RootProvider,
    {
      ref: (el) => {
        raizRef.current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) ref.current = el;
      },
      value: api,
      css: estilos.root,
      "aria-roledescription": "carrusel",
      ...nombre,
      "data-testid": testId,
      "data-variant": single ? "single" : "multiple",
      "data-dsdd-carousel": "",
      onPointerEnter: () => setEncima(true),
      onPointerLeave: () => setEncima(false),
      onFocus: () => setFoco(true),
      onBlur: (e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFoco(false);
      },
      ...resto,
      children: [
        (conTitulo || seeAllLabel) && /* @__PURE__ */ jsxs12(chakra11.div, { css: estilos.header, "data-solo-enlace": !conTitulo ? "" : void 0, "data-dsdd-carousel-header": "", children: [
          conTitulo && /* @__PURE__ */ jsx14(chakra11.h2, { id: idTitulo, css: estilos.title, "data-dsdd-carousel-title": "", children: title }),
          seeAllLabel && /* @__PURE__ */ jsx14(DsLink, { size: "md", href: seeAllHref, endIcon: /* @__PURE__ */ jsx14(Icono, { nombre: "siguiente" }), onPress: () => onSeeAll?.(), "data-dsdd-carousel-see-all": "", children: seeAllLabel })
        ] }),
        /* @__PURE__ */ jsxs12(chakra11.div, { css: estilos.viewport, "data-dsdd-carousel-viewport": "", children: [
          conFlechas && /* @__PURE__ */ jsx14(chakra11.div, { css: estilos.arrow, "data-lado": "prev", children: /* @__PURE__ */ jsx14(
            DsIconButton,
            {
              ref: prevRef,
              variant: "elevated",
              size: "md",
              "aria-label": previousLabel,
              disabled: !single && enPrimera,
              "aria-controls": api.getItemGroupProps().id,
              onClick: () => ir(-1),
              "data-dsdd-carousel-prev": "",
              children: /* @__PURE__ */ jsx14(Icono, { nombre: "anterior" })
            }
          ) }),
          /* @__PURE__ */ jsx14(Carousel.ItemGroup, { ref: grupoRef, css: estilos.group, "aria-live": corre ? "off" : "polite", "data-dsdd-carousel-slides": "", children: piezas.map((pieza, i) => {
            const fuera = !api.isInView(i);
            return /* @__PURE__ */ jsx14(
              Carousel.Item,
              {
                index: i,
                css: estilos.item,
                "aria-roledescription": "diapositiva",
                "aria-label": `${i + 1} de ${n}`,
                inert: fuera || void 0,
                "data-dsdd-carousel-item": "",
                children: pieza
              },
              pieza.key ?? i
            );
          }) }),
          conFlechas && /* @__PURE__ */ jsx14(chakra11.div, { css: estilos.arrow, "data-lado": "next", children: /* @__PURE__ */ jsx14(
            DsIconButton,
            {
              ref: nextRef,
              variant: "elevated",
              size: "md",
              "aria-label": nextLabel,
              disabled: !single && enUltima,
              "aria-controls": api.getItemGroupProps().id,
              onClick: () => ir(1),
              "data-dsdd-carousel-next": "",
              children: /* @__PURE__ */ jsx14(Icono, { nombre: "siguiente" })
            }
          ) })
        ] }),
        single && /* @__PURE__ */ jsxs12(chakra11.div, { css: estilos.footer, "data-dsdd-carousel-footer": "", children: [
          conAutoplay && /* @__PURE__ */ jsx14(chakra11.div, { css: estilos.pause, children: /* @__PURE__ */ jsx14(
            DsIconButton,
            {
              variant: "tertiary-neutral",
              size: "sm",
              "aria-label": detenido ? resumeLabel : pauseLabel,
              onClick: alternarPausa,
              "data-dsdd-carousel-pause": "",
              "data-detenido": detenido ? "" : void 0,
              children: detenido ? /* @__PURE__ */ jsx14(IconoReanudar, {}) : /* @__PURE__ */ jsx14(IconoPausa, {})
            }
          ) }),
          /* @__PURE__ */ jsx14(chakra11.div, { css: estilos.indicators, "aria-hidden": "true", "data-dsdd-carousel-indicators": "", children: piezas.map((_, i) => /* @__PURE__ */ jsx14(chakra11.span, { css: estilos.dot, "data-current": i === deseada ? "" : void 0, "data-dsdd-carousel-dot": "" }, i)) })
        ] })
      ]
    }
  );
});

// web/DsCheckbox.jsx
import React15, { forwardRef as forwardRef13, useId as useId4 } from "react";
import { Checkbox, VisuallyHidden as VisuallyHidden3, chakra as chakra12, useSlotRecipe as useSlotRecipe9 } from "@chakra-ui/react";
import { jsx as jsx15, jsxs as jsxs13 } from "react/jsx-runtime";
var MarcaCheck = () => /* @__PURE__ */ jsx15("svg", { viewBox: "0 0 12 12", fill: "none", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ jsx15("polyline", { points: "1.5,6 4.5,9.5 10.5,2.5", stroke: "currentColor", strokeLinecap: "round", strokeLinejoin: "round" }) });
var MarcaParcial = () => /* @__PURE__ */ jsx15("svg", { viewBox: "0 0 12 12", fill: "none", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ jsx15("line", { x1: "2", y1: "6", x2: "10", y2: "6", stroke: "currentColor", strokeLinecap: "round" }) });
var DsCheckbox = forwardRef13(function DsCheckbox2(props, ref) {
  const {
    label,
    value,
    helperText,
    errorText,
    checked,
    defaultChecked,
    onCheckedChange,
    size,
    labelHidden = false,
    required = false,
    indeterminate = false,
    invalid = false,
    disabled = false,
    "aria-label": ariaLabel,
    hint,
    name,
    "data-testid": testId,
    ...resto
  } = props;
  const idPropio = useId4(), base = `dsdd-chk-${idPropio.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const ids = { ayuda: `${base}-ayuda`, error: `${base}-error`, pista: `${base}-pista` };
  const estilos = useSlotRecipe9({ key: "dsddCheckbox" })({ size });
  const estadoChecked = indeterminate ? "indeterminate" : checked;
  const conError = invalid && !disabled;
  const describe = [conError && errorText ? ids.error : helperText ? ids.ayuda : null, hint ? ids.pista : null].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ jsxs13(chakra12.div, { "data-dsdd-checkbox": "", ...resto, children: [
    /* @__PURE__ */ jsxs13(
      Checkbox.Root,
      {
        ref,
        checked: estadoChecked,
        defaultChecked,
        ...conError ? { invalid: true } : {},
        disabled,
        required,
        name,
        value,
        onCheckedChange: (e) => {
          if (!disabled) onCheckedChange?.(e.checked === true);
        },
        "aria-label": ariaLabel,
        "data-testid": testId,
        css: estilos.root,
        children: [
          /* @__PURE__ */ jsx15(Checkbox.HiddenInput, { "aria-describedby": describe }),
          /* @__PURE__ */ jsx15(chakra12.div, { "data-dsdd-checkbox-caja": "", css: estilos.caja, children: /* @__PURE__ */ jsx15(Checkbox.Control, { unstyled: true, css: estilos.control, children: /* @__PURE__ */ jsx15(
            Checkbox.Indicator,
            {
              checked: /* @__PURE__ */ jsx15(MarcaCheck, {}),
              indeterminate: /* @__PURE__ */ jsx15(MarcaParcial, {}),
              css: estilos.indicador
            }
          ) }) }),
          /* @__PURE__ */ jsx15(Checkbox.Label, { css: estilos.etiqueta, children: labelHidden ? /* @__PURE__ */ jsx15(VisuallyHidden3, { children: label }) : label })
        ]
      }
    ),
    conError && errorText ? /* @__PURE__ */ jsx15(chakra12.span, { id: ids.error, css: estilos.error, "data-disabled": disabled ? "" : void 0, children: errorText }) : helperText ? /* @__PURE__ */ jsx15(chakra12.span, { id: ids.ayuda, css: estilos.ayuda, "data-disabled": disabled ? "" : void 0, children: helperText }) : null,
    hint ? /* @__PURE__ */ jsx15(chakra12.span, { id: ids.pista, hidden: true, children: hint }) : null
  ] });
});

// web/DsCheckboxGroup.jsx
import React16, { forwardRef as forwardRef14, useId as useId5, Children as Children2, isValidElement as isValidElement4 } from "react";
import { Fieldset, Checkbox as Checkbox2, VisuallyHidden as VisuallyHidden4, chakra as chakra13, useSlotRecipe as useSlotRecipe10 } from "@chakra-ui/react";
import { jsx as jsx16, jsxs as jsxs14 } from "react/jsx-runtime";
var DsCheckboxGroup = forwardRef14(function DsCheckboxGroup2(props, ref) {
  const {
    label,
    selectAllLabel,
    helperText,
    errorText,
    value: valueProp,
    defaultValue,
    onValueChange,
    size,
    orientation = "vertical",
    labelHidden = false,
    selectAll = false,
    required = false,
    invalid = false,
    disabled = false,
    "aria-label": ariaLabel,
    hint,
    children,
    "data-testid": testId,
    ...resto
  } = props;
  const idPropio = useId5(), base = `dsdd-chkgrp-${idPropio.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const ids = { error: `${base}-error`, ayuda: `${base}-ayuda`, pista: `${base}-pista` };
  const estilos = useSlotRecipe10({ key: "dsddCheckboxGroup" })({ size, orientation });
  const conError = invalid && !disabled;
  const normalizar = (v) => {
    if (v === void 0 || v === null) return void 0;
    if (Array.isArray(v)) return v;
    if (v === "") return [];
    return [String(v)];
  };
  const valuePropNorm = normalizar(valueProp);
  const defaultValueNorm = normalizar(defaultValue) ?? [];
  const valoresPosibles = React16.useMemo(() => {
    const vals = [];
    Children2.forEach(children, (child) => {
      if (isValidElement4(child) && child.props.value) vals.push(String(child.props.value));
    });
    return vals;
  }, [children]);
  const describe = [conError && errorText ? ids.error : helperText ? ids.ayuda : null, hint ? ids.pista : null].filter(Boolean).join(" ") || void 0;
  const [valorLocal, setValorLocal] = React16.useState(valuePropNorm ?? defaultValueNorm);
  const valorActivo = valuePropNorm !== void 0 ? valuePropNorm : valorLocal;
  const manejarCambio = (vals) => {
    if (valuePropNorm === void 0) setValorLocal(vals);
    onValueChange?.(vals);
  };
  const todasMarcadas = valoresPosibles.length > 0 && valoresPosibles.every((v) => valorActivo.includes(v));
  const algunasMarcadas = !todasMarcadas && valoresPosibles.some((v) => valorActivo.includes(v));
  const estadoMadre = todasMarcadas ? true : algunasMarcadas ? "indeterminate" : false;
  const handleSelectAll = (checked) => {
    if (disabled) return;
    manejarCambio(checked ? [...valoresPosibles] : []);
  };
  return /* @__PURE__ */ jsxs14(
    Fieldset.Root,
    {
      ref,
      disabled,
      invalid: conError,
      "data-dsdd-checkbox-group": "",
      "data-disabled": disabled ? "" : void 0,
      "data-invalid": conError ? "" : void 0,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabel ? null : void 0,
      "aria-describedby": describe,
      "data-testid": testId,
      css: estilos.root,
      ...resto,
      children: [
        /* @__PURE__ */ jsx16(Fieldset.Legend, { css: estilos.legend, children: labelHidden ? /* @__PURE__ */ jsx16(VisuallyHidden4, { children: label }) : label }),
        selectAll && selectAllLabel && /* @__PURE__ */ jsx16(chakra13.div, { css: estilos.madre, children: /* @__PURE__ */ jsx16(
          DsCheckbox,
          {
            label: selectAllLabel,
            checked: estadoMadre,
            indeterminate: estadoMadre === "indeterminate",
            onCheckedChange: handleSelectAll,
            disabled,
            size
          }
        ) }),
        /* @__PURE__ */ jsx16(
          Checkbox2.Group,
          {
            value: valorActivo,
            onValueChange: manejarCambio,
            disabled,
            invalid: conError,
            required,
            name: base,
            css: estilos.opciones,
            children
          }
        ),
        conError && errorText ? /* @__PURE__ */ jsx16(chakra13.span, { id: ids.error, css: estilos.error, children: errorText }) : helperText ? /* @__PURE__ */ jsx16(chakra13.span, { id: ids.ayuda, css: estilos.ayuda, children: helperText }) : null,
        hint ? /* @__PURE__ */ jsx16(chakra13.span, { id: ids.pista, hidden: true, children: hint }) : null
      ]
    }
  );
});

// web/DsCoachmark.jsx
import React17, { forwardRef as forwardRef15, useEffect as useEffect5, useLayoutEffect as useLayoutEffect3, useRef as useRef4, useState as useState7 } from "react";
import { Popover, chakra as chakra14, useLocaleContext as useLocaleContext2, useSlotRecipe as useSlotRecipe11 } from "@chakra-ui/react";
import { jsx as jsx17, jsxs as jsxs15 } from "react/jsx-runtime";
var avisar9 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsCoachmark: ${msg}`);
};
var TABULABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
var DsCoachmark = forwardRef15(function DsCoachmark2(props, ref) {
  const {
    totalSteps,
    title,
    description,
    open: openProp,
    defaultOpen = false,
    onOpenChange,
    currentStep: pasoProp,
    defaultCurrentStep = 1,
    onStepChange,
    placement = "top",
    align = "start",
    stepLabel,
    closeLabel = "Cerrar recorrido",
    previousLabel = "Anterior",
    nextLabel = "Siguiente",
    finishLabel = "Entendido",
    children,
    "aria-label": label,
    "data-testid": testId,
    ...resto
  } = props;
  const estilos = useSlotRecipe11({ key: "dsddCoachmark" })();
  const { dir } = useLocaleContext2();
  const ladoFisico = { top: "top", bottom: "bottom", start: dir === "rtl" ? "right" : "left", end: dir === "rtl" ? "left" : "right" }[placement] || "top";
  const colocacion = align === "start" || align === "end" ? `${ladoFisico}-${align}` : ladoFisico;
  const [abiertoPropio, setAbiertoPropio] = useState7(defaultOpen);
  const abiertoControlado = openProp !== void 0;
  const abierto = abiertoControlado ? !!openProp : abiertoPropio;
  const [pasoPropio, setPasoPropio] = useState7(defaultCurrentStep);
  const pasoControlado = pasoProp !== void 0;
  const total = Math.max(1, Math.floor(Number(totalSteps) || 1));
  const paso = Math.min(total, Math.max(1, Math.floor(Number(pasoControlado ? pasoProp : pasoPropio) || 1)));
  const ultimo = paso >= total;
  const conTitulo = title !== void 0 && title !== null && title !== "";
  if (abierto && !conTitulo && !label) avisar9("abierto sin title ni aria-label: el diálogo no tiene nombre accesible.");
  if (abierto && !(Number(totalSteps) >= 1)) avisar9("abierto sin totalSteps: el contador no sabe cuántos pasos hay.");
  const ultimos = useRef4({});
  ultimos.current = { onOpenChange, onStepChange, abiertoControlado, pasoControlado };
  const cambiarAbierto = (o) => {
    if (!ultimos.current.abiertoControlado) setAbiertoPropio(o);
    ultimos.current.onOpenChange?.(o);
  };
  const irA = (n) => {
    if (!ultimos.current.pasoControlado) setPasoPropio(n);
    ultimos.current.onStepChange?.(n);
  };
  const tarjeta = useRef4(null), siguiente = useRef4(null), previo = useRef4(null);
  useLayoutEffect3(() => {
    if (abierto) {
      const a2 = document.activeElement;
      previo.current = a2 && a2 !== document.body ? a2 : null;
      return;
    }
    const t = tarjeta.current, a = document.activeElement, volver = previo.current;
    previo.current = null;
    if (volver && volver.isConnected && (!a || a === document.body || t && t.contains(a))) volver.focus({ preventScroll: true });
  }, [abierto]);
  useEffect5(() => {
    const t = tarjeta.current, a = document.activeElement;
    if (abierto && t && (!a || a === document.body)) siguiente.current?.focus({ preventScroll: true });
  }, [paso, abierto]);
  const alTeclear = (e) => {
    if (e.key !== "Tab") return;
    const lista3 = [...e.currentTarget.querySelectorAll(TABULABLE)].filter((x) => x.getClientRects().length > 0);
    if (!lista3.length) return;
    const i = lista3.indexOf(document.activeElement);
    if (!e.shiftKey && i === lista3.length - 1) {
      e.preventDefault();
      lista3[0].focus();
    } else if (e.shiftKey && i <= 0) {
      e.preventDefault();
      lista3[lista3.length - 1].focus();
    }
  };
  const refTarjeta = (n) => {
    tarjeta.current = n;
    if (typeof ref === "function") ref(n);
    else if (ref) ref.current = n;
  };
  return /* @__PURE__ */ jsxs15(
    Popover.Root,
    {
      open: abierto,
      onOpenChange: ({ open: o }) => {
        if (!o) cambiarAbierto(false);
      },
      modal: false,
      closeOnInteractOutside: false,
      closeOnEscape: true,
      autoFocus: true,
      initialFocusEl: () => siguiente.current,
      restoreFocus: false,
      positioning: { placement: colocacion, strategy: "fixed", gutter: 0 },
      lazyMount: true,
      unmountOnExit: false,
      children: [
        /* @__PURE__ */ jsx17(Popover.Anchor, { asChild: true, children }),
        /* @__PURE__ */ jsx17(chakra14.span, { display: "contents", "data-dsdd-coachmark-capa": "", children: /* @__PURE__ */ jsx17(Popover.Positioner, { css: estilos.capa, children: /* @__PURE__ */ jsxs15(
          Popover.Content,
          {
            ref: refTarjeta,
            css: estilos.tarjeta,
            "aria-modal": "false",
            "aria-label": conTitulo ? void 0 : label,
            "aria-labelledby": conTitulo ? void 0 : null,
            "data-testid": testId,
            "data-dsdd-coachmark": "",
            onKeyDown: alTeclear,
            ...resto,
            children: [
              /* @__PURE__ */ jsx17(chakra14.span, { css: estilos.pico, "aria-hidden": "true", "data-dsdd-coachmark-pico": "" }),
              /* @__PURE__ */ jsxs15(chakra14.div, { css: estilos.cabecera, children: [
                /* @__PURE__ */ jsxs15(chakra14.div, { flex: "1 1 auto", minWidth: "0", children: [
                  /* @__PURE__ */ jsx17(chakra14.div, { css: estilos.contador, "aria-hidden": "true", "data-dsdd-coachmark-contador": "", children: `${paso} de ${total}` }),
                  conTitulo ? /* @__PURE__ */ jsx17(Popover.Title, { css: estilos.titulo, children: title }) : null
                ] }),
                /* @__PURE__ */ jsx17(Popover.CloseTrigger, { asChild: true, children: /* @__PURE__ */ jsx17(DsIconButton, { variant: "tertiary-neutral", size: "md", "aria-label": closeLabel, tooltip: false, "data-dsdd-coachmark-cerrar": "", children: /* @__PURE__ */ jsx17(Icono, { nombre: "borrar" }) }) })
              ] }),
              description ? /* @__PURE__ */ jsx17(Popover.Description, { css: estilos.descripcion, children: description }) : null,
              /* @__PURE__ */ jsxs15(chakra14.div, { css: estilos.acciones, children: [
                paso > 1 ? /* @__PURE__ */ jsx17(DsButton, { variant: "secondary-neutral", size: "md", onClick: () => irA(paso - 1), "data-dsdd-coachmark-anterior": "", children: previousLabel }) : null,
                /* @__PURE__ */ jsx17(DsButton, { ref: siguiente, variant: "primary", size: "md", onClick: () => ultimo ? cambiarAbierto(false) : irA(paso + 1), "data-dsdd-coachmark-siguiente": "", children: ultimo ? finishLabel : nextLabel })
              ] }),
              /* @__PURE__ */ jsx17(chakra14.span, { css: estilos.anuncio, "aria-live": "polite", "data-dsdd-coachmark-anuncio": "", children: stepLabel || `Paso ${paso} de ${total}` })
            ]
          }
        ) }) })
      ]
    }
  );
});

// web/DsCountdown.jsx
import React18, { forwardRef as forwardRef16, useEffect as useEffect6, useMemo, useRef as useRef5, useState as useState8 } from "react";
import { chakra as chakra15, useSlotRecipe as useSlotRecipe12, VisuallyHidden as VisuallyHidden5 } from "@chakra-ui/react";
import { jsx as jsx18, jsxs as jsxs16 } from "react/jsx-runtime";
var ahora = () => Date.now();
function partesDeTiempo(ms, seconds) {
  const s = Math.max(0, Math.ceil(ms / 1e3));
  const conSegs = seconds === "always" || seconds !== "never" && s < 3600;
  const lista3 = s >= 86400 ? ["d", "h", "m"] : s >= 3600 ? ["h", "m"] : ["m"];
  if (conSegs) lista3.push("s");
  const tam = { d: 86400, h: 3600, m: 60, s: 1 };
  const ult = lista3[lista3.length - 1];
  let resto = Math.ceil(s / tam[ult]) * tam[ult];
  const out = [];
  for (const u of lista3) {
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
function IconoPausa2() {
  return /* @__PURE__ */ jsx18("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", focusable: "false", width: "1em", height: "1em", children: /* @__PURE__ */ jsx18("path", { d: "M7 4.5h3.5v15H7zM13.5 4.5H17v15h-3.5z" }) });
}
function IconoReanudar2() {
  return /* @__PURE__ */ jsx18("svg", { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", focusable: "false", width: "1em", height: "1em", children: /* @__PURE__ */ jsx18("path", { d: "M8 5v14l11-7z" }) });
}
var MAX_TIMEOUT = 2147483647;
var DsCountdown = forwardRef16(function DsCountdown2(props, ref) {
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
  const [ahora_, setAhora] = useState8(() => ahora());
  const onEndLlamado = useRef5(false);
  const terminada = ahora_ >= fin;
  useEffect6(() => {
    if (!paused) setAhora(ahora());
  }, [paused]);
  useEffect6(() => {
    if (paused || terminada) return;
    const faltaMs = fin - ahora();
    const unidades2 = partesDeTiempo(Math.max(0, faltaMs), seconds);
    const conSegs = unidades2.some((u) => u.unidad === "s");
    const delay = conSegs ? 1e3 : 6e4 - ahora() % 6e4;
    const t = setTimeout(() => setAhora(ahora()), Math.max(10, delay));
    return () => clearTimeout(t);
  }, [ahora_, paused, terminada, fin, seconds]);
  useEffect6(() => {
    const sincronizar = () => {
      if (!paused) setAhora(ahora());
    };
    document.addEventListener("visibilitychange", sincronizar);
    return () => document.removeEventListener("visibilitychange", sincronizar);
  }, [paused]);
  useEffect6(() => {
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
  const estilos = useSlotRecipe12({ key: "dsddCountdown" })({ variant, size });
  return /* @__PURE__ */ jsxs16(chakra15.div, { ref, "data-dsdd-countdown": "", "data-testid": testId, ...resto, children: [
    /* @__PURE__ */ jsx18(chakra15.span, { role: "status", "aria-atomic": "true", style: { position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap", border: 0 }, children: terminada && endedText ? endedText : "" }),
    /* @__PURE__ */ jsxs16(
      chakra15.div,
      {
        css: estilos.container,
        role: "timer",
        "aria-hidden": terminada && !!endedText ? true : void 0,
        "data-variant": variant,
        "data-size": size,
        children: [
          /* @__PURE__ */ jsx18(VisuallyHidden5, { "aria-live": "off", children: textoAccesible }),
          /* @__PURE__ */ jsx18(chakra15.span, { css: estilos.label, "aria-hidden": "true", "data-dsdd-countdown-label": "", children: label }),
          /* @__PURE__ */ jsxs16(chakra15.div, { css: estilos.unitsRow, children: [
            /* @__PURE__ */ jsx18(chakra15.div, { css: estilos.units, "aria-hidden": "true", children: terminada ? null : unidadesMostradas.map((u) => /* @__PURE__ */ jsxs16(chakra15.div, { css: estilos.unit, "data-dsdd-countdown-unit": "", children: [
              /* @__PURE__ */ jsx18(chakra15.span, { css: estilos.value, "data-dsdd-countdown-value": "", children: variant === "boxed" ? String(u.valor).padStart(2, "0") : u.valor }),
              /* @__PURE__ */ jsx18(chakra15.span, { css: estilos.unitLabel, "data-dsdd-countdown-unit-label": "", children: NOMBRES_CORTOS[u.unidad] })
            ] }, u.unidad)) }),
            pausable && !terminada && /* @__PURE__ */ jsx18(
              DsIconButton,
              {
                variant: "tertiary-neutral",
                size: "sm",
                "aria-label": paused ? resumeLabel : pauseLabel,
                "data-dsdd-countdown-pause": "",
                onClick: () => onPausedChange?.(!paused),
                children: paused ? /* @__PURE__ */ jsx18(IconoReanudar2, {}) : /* @__PURE__ */ jsx18(IconoPausa2, {})
              }
            )
          ] })
        ]
      }
    )
  ] });
});

// web/DsCounterBadge.jsx
import React19, { cloneElement as cloneElement2, forwardRef as forwardRef17, isValidElement as isValidElement5, useCallback as useCallback3, useEffect as useEffect7, useLayoutEffect as useLayoutEffect4, useRef as useRef6 } from "react";
import { chakra as chakra16, useSlotRecipe as useSlotRecipe13, VisuallyHidden as VisuallyHidden6 } from "@chakra-ui/react";
import { Fragment as Fragment6, jsx as jsx19, jsxs as jsxs17 } from "react/jsx-runtime";
var useEfectoDeMaquetacion2 = typeof window !== "undefined" ? useLayoutEffect4 : useEffect7;
var iconoDe = (raiz) => Array.from(raiz.querySelectorAll("svg, img")).find((x) => !x.closest("[data-dsdd-counter-indicator]"));
function medirAncla(raiz) {
  const icono = iconoDe(raiz);
  if (!icono) {
    raiz.style.removeProperty("--dsdd-cb-fin");
    raiz.style.removeProperty("--dsdd-cb-arriba");
    return;
  }
  const a = raiz.getBoundingClientRect(), b = icono.getBoundingClientRect();
  if (!a.width || !b.width) return;
  const escala = a.width / (raiz.offsetWidth || a.width);
  const fin = getComputedStyle(raiz).direction === "rtl" ? a.right - b.left : b.right - a.left;
  raiz.style.setProperty("--dsdd-cb-fin", `${fin / escala}px`);
  raiz.style.setProperty("--dsdd-cb-arriba", `${(b.top - a.top) / escala}px`);
}
var DsCounterBadge = forwardRef17(function DsCounterBadge2(props, ref) {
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
  const receta = useSlotRecipe13({ key: "dsddCounterBadge" });
  const estilos = receta({ variant: resolvedVariant, placement });
  const raiz = useRef6(null);
  const unirRef = useCallback3((nodo) => {
    raiz.current = nodo;
    if (typeof ref === "function") ref(nodo);
    else if (ref) ref.current = nodo;
  }, [ref]);
  const anclado = placement !== "inline" && count > 0;
  useEfectoDeMaquetacion2(() => {
    if (anclado && raiz.current) medirAncla(raiz.current);
  });
  useEfectoDeMaquetacion2(() => {
    const nodo = raiz.current;
    if (!anclado || !nodo || typeof ResizeObserver === "undefined") return void 0;
    const observador = new ResizeObserver(() => medirAncla(nodo));
    observador.observe(nodo);
    const icono = iconoDe(nodo);
    if (icono) observador.observe(icono);
    return () => observador.disconnect();
  }, [anclado]);
  const cifra = count > max ? `${max}+` : String(count);
  if (!count || count <= 0) return /* @__PURE__ */ jsx19(Fragment6, { children });
  if (placement === "inline") {
    return /* @__PURE__ */ jsxs17(chakra16.span, { ref, "data-dsdd-counter-badge": "", css: estilos.anchor, ...resto, children: [
      children,
      /* @__PURE__ */ jsx19(chakra16.span, { css: estilos.indicator, "data-placement": "inline", "aria-label": accessibilityLabel || void 0, children: cifra })
    ] });
  }
  let ancla = children;
  if (accessibilityLabel) {
    if (isValidElement5(children) && children.props["aria-label"]) {
      ancla = cloneElement2(children, { "aria-label": `${children.props["aria-label"]}, ${accessibilityLabel}` });
    } else {
      ancla = /* @__PURE__ */ jsxs17(Fragment6, { children: [
        children,
        /* @__PURE__ */ jsx19(VisuallyHidden6, { children: accessibilityLabel })
      ] });
    }
  }
  return /* @__PURE__ */ jsxs17(chakra16.span, { ref: unirRef, "data-dsdd-counter-badge": "", css: estilos.anchor, ...resto, children: [
    ancla,
    /* @__PURE__ */ jsx19(chakra16.span, { css: estilos.indicator, "data-dsdd-counter-indicator": "", "data-variant": resolvedVariant, "data-placement": "anchored", "aria-hidden": "true", children: resolvedVariant === "number" && cifra })
  ] });
});

// web/DsDatePicker.jsx
import React20, { forwardRef as forwardRef18, useId as useId6, useRef as useRef7, useState as useState9 } from "react";
import { DatePicker, Field, Portal, chakra as chakra17, parseDate, useSlotRecipe as useSlotRecipe14 } from "@chakra-ui/react";
import { Fragment as Fragment7, jsx as jsx20, jsxs as jsxs18 } from "react/jsx-runtime";
var isoValido = (iso) => {
  if (!iso || typeof iso !== "string") return "";
  try {
    parseDate(iso);
    return /^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso : "";
  } catch {
    return "";
  }
};
function isoAMascara(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}
function aplicarMascara(raw) {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}
function mascaraAIso(mascara) {
  const m = mascara.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!m) return null;
  const [, dd, mm, aaaa] = m;
  const d = Number(dd), mo = Number(mm), y = Number(aaaa);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  const fecha = new Date(y, mo - 1, d);
  if (fecha.getFullYear() !== y || fecha.getMonth() !== mo - 1 || fecha.getDate() !== d) return null;
  return `${aaaa}-${mm.padStart(2, "0")}-${dd.padStart(2, "0")}`;
}
var FMT_LARGO = new Intl.DateTimeFormat("es-MX", { year: "numeric", month: "long", day: "numeric" });
function formatoLargo(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return FMT_LARGO.format(new Date(y, m - 1, d));
}
function formatoCorto(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const fecha = new Date(y, m - 1, d);
  const pp = new Intl.DateTimeFormat("es-MX", { weekday: "short", month: "short", day: "numeric" }).formatToParts(fecha);
  const diaSemana = (pp.find((p) => p.type === "weekday")?.value || "").replace(/\./g, "");
  const dia = pp.find((p) => p.type === "day")?.value || "";
  const mes = (pp.find((p) => p.type === "month")?.value || "").replace(/\./g, "");
  return `${diaSemana}, ${dia} de ${mes}`;
}
function formatoDisplay(iso, displayFormat) {
  if (!iso) return "";
  return displayFormat === "short" ? formatoCorto(iso) : formatoLargo(iso);
}
function validarFecha(iso, { required, min, max, unavailableDates }) {
  if (!iso) return !required;
  if (min && iso < min) return false;
  if (max && iso > max) return false;
  if (unavailableDates && unavailableDates.includes(iso)) return false;
  return true;
}
var DsDatePicker = forwardRef18(function DsDatePicker2(props, ref) {
  const {
    label,
    helperText,
    errorText,
    size = "md",
    displayFormat = "long",
    unavailableDates = [],
    required = false,
    min,
    max,
    value: valueProp,
    defaultValue = "",
    open: openProp,
    defaultOpen = false,
    onValueChange,
    onOpenChange,
    invalid: invalidProp,
    readOnly = false,
    disabled = false,
    hint,
    calendarButtonLabel = "Elegir fecha",
    previousMonthLabel = "Mes anterior",
    nextMonthLabel = "Mes siguiente",
    name,
    id: idProp,
    "data-testid": testId,
    "aria-describedby": describedBy,
    onFocus,
    onBlur,
    ...resto
  } = props;
  const idPropio = useId6();
  const id = idProp ?? `dsdd-dp-${idPropio.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const estilos = useSlotRecipe14({ key: "dsddDatePicker" })({ size });
  const controlado = valueProp !== void 0;
  const [valorInterno, setValorInterno] = useState9(defaultValue);
  const valorISO = isoValido(controlado ? valueProp ?? "" : valorInterno);
  const controladoOpen = openProp !== void 0;
  const [abiertoInterno, setAbiertoInterno] = useState9(defaultOpen);
  const abierto = controladoOpen ? openProp ?? false : abiertoInterno;
  const [inputMascara, setInputMascara] = useState9(() => isoAMascara(valorISO));
  const [enFoco, setEnFoco] = useState9(false);
  const [tocado, setTocado] = useState9(false);
  const contenedorPortal = useRef7(null);
  const [describe, pista] = usePista(hint, describedBy);
  const valida = validarFecha(valorISO, { required, min, max, unavailableDates });
  const conError = !disabled && !readOnly && (invalidProp ?? (tocado && !valida));
  const alEnfocar = (e) => {
    setEnFoco(true);
    if (valorISO && !inputMascara) setInputMascara(isoAMascara(valorISO));
    onFocus?.(e);
  };
  const alCambiar = (e) => {
    const valorPrevio = inputMascara.replace(/\D/g, "");
    const rawNuevo = e.target.value.replace(/\D/g, "");
    const aplicar = rawNuevo.length < valorPrevio.length ? rawNuevo.length <= 2 ? rawNuevo : rawNuevo.length <= 4 ? `${rawNuevo.slice(0, 2)}/${rawNuevo.slice(2)}` : `${rawNuevo.slice(0, 2)}/${rawNuevo.slice(2, 4)}/${rawNuevo.slice(4)}` : aplicarMascara(e.target.value);
    setInputMascara(aplicar);
  };
  const alSalir = (e) => {
    setEnFoco(false);
    setTocado(true);
    const isoNuevo = mascaraAIso(inputMascara);
    if (inputMascara === "") {
      if (!controlado) setValorInterno("");
      setInputMascara("");
      onValueChange?.("");
    } else if (isoNuevo && validarFecha(isoNuevo, { required: false, min, max, unavailableDates })) {
      if (!controlado) setValorInterno(isoNuevo);
      onValueChange?.(isoNuevo);
    }
    onBlur?.(e);
  };
  const alElegirDelCalendario = ({ value }) => {
    const iso = value.length > 0 ? value[0].toString() : "";
    if (!controlado) setValorInterno(iso);
    setInputMascara(isoAMascara(iso));
    setTocado(true);
    onValueChange?.(iso);
  };
  const alCambiarApertura = ({ open: nuevoOpen }) => {
    if (!controladoOpen) setAbiertoInterno(nuevoOpen);
    onOpenChange?.(nuevoOpen);
  };
  const valorDP = valorISO ? [parseDate(valorISO)] : [];
  const minDP = isoValido(min) ? parseDate(min) : void 0;
  const maxDP = isoValido(max) ? parseDate(max) : void 0;
  const valorMostrado = enFoco ? inputMascara : valorISO ? formatoDisplay(valorISO, displayFormat) : "";
  return /* @__PURE__ */ jsxs18(
    Field.Root,
    {
      css: estilos.root,
      "data-dsdd-dp": "",
      "data-readonly": readOnly ? "" : void 0,
      invalid: conError,
      disabled,
      readOnly,
      required,
      ...resto,
      children: [
        /* @__PURE__ */ jsxs18(Field.Label, { css: estilos.label, children: [
          label,
          required ? /* @__PURE__ */ jsx20(Field.RequiredIndicator, { css: estilos.indicador }) : null
        ] }),
        /* @__PURE__ */ jsxs18(
          DatePicker.Root,
          {
            value: valorDP,
            open: abierto,
            onValueChange: alElegirDelCalendario,
            onOpenChange: alCambiarApertura,
            locale: "es-MX",
            startOfWeek: 1,
            selectionMode: "single",
            closeOnSelect: true,
            outsideDaySelectable: false,
            disabled,
            readOnly,
            min: minDP,
            max: maxDP,
            isDateUnavailable: (date) => unavailableDates.includes(date.toString()),
            positioning: { gutter: 0 },
            children: [
              /* @__PURE__ */ jsxs18(DatePicker.Control, { css: estilos.caja, children: [
                /* @__PURE__ */ jsx20(
                  chakra17.input,
                  {
                    ref,
                    css: estilos.input,
                    type: "text",
                    inputMode: "numeric",
                    placeholder: "DD/MM/AAAA",
                    value: valorMostrado,
                    name,
                    id,
                    disabled,
                    readOnly,
                    "aria-required": required || void 0,
                    "aria-invalid": conError || void 0,
                    "aria-describedby": describe || void 0,
                    "data-testid": testId,
                    onChange: alCambiar,
                    onFocus: alEnfocar,
                    onBlur: alSalir
                  }
                ),
                name && valorISO ? /* @__PURE__ */ jsx20("input", { type: "hidden", name: `${name}-iso`, value: valorISO }) : null,
                !readOnly ? /* @__PURE__ */ jsx20(
                  DatePicker.Trigger,
                  {
                    css: estilos.accion,
                    "aria-label": calendarButtonLabel,
                    tabIndex: disabled ? -1 : void 0,
                    children: /* @__PURE__ */ jsx20(Icono, { nombre: "calendario" })
                  }
                ) : null
              ] }),
              /* @__PURE__ */ jsx20(Portal, { container: contenedorPortal, children: /* @__PURE__ */ jsx20(DatePicker.Positioner, { children: /* @__PURE__ */ jsx20(DatePicker.Content, { css: estilos.calendario, children: /* @__PURE__ */ jsx20(DatePicker.View, { view: "day", children: /* @__PURE__ */ jsx20(DatePicker.Context, { children: (api) => /* @__PURE__ */ jsxs18(Fragment7, { children: [
                /* @__PURE__ */ jsxs18(DatePicker.ViewControl, { css: estilos.cabecera, children: [
                  /* @__PURE__ */ jsx20(DatePicker.PrevTrigger, { css: estilos.nav, "aria-label": previousMonthLabel, children: /* @__PURE__ */ jsx20(Icono, { nombre: "anterior" }) }),
                  /* @__PURE__ */ jsx20(DatePicker.RangeText, { css: estilos.mes }),
                  /* @__PURE__ */ jsx20(DatePicker.NextTrigger, { css: estilos.nav, "aria-label": nextMonthLabel, children: /* @__PURE__ */ jsx20(Icono, { nombre: "siguiente" }) })
                ] }),
                /* @__PURE__ */ jsxs18(DatePicker.Table, { children: [
                  /* @__PURE__ */ jsx20(DatePicker.TableHead, { children: /* @__PURE__ */ jsx20(DatePicker.TableRow, { children: api.weekDays.map((dia, i) => /* @__PURE__ */ jsx20(DatePicker.TableHeader, { css: estilos.semana, children: dia.short }, i)) }) }),
                  /* @__PURE__ */ jsx20(DatePicker.TableBody, { children: api.weeks.map((semana, i) => /* @__PURE__ */ jsx20(DatePicker.TableRow, { children: semana.map((dia, j) => {
                    const { outsideRange } = api.getDayTableCellState({ value: dia });
                    return /* @__PURE__ */ jsx20(DatePicker.TableCell, { value: dia, css: estilos.celda, children: !outsideRange ? /* @__PURE__ */ jsx20(DatePicker.TableCellTrigger, { css: estilos.dia, children: dia.day }) : null }, j);
                  }) }, i)) })
                ] })
              ] }) }) }) }) }) })
            ]
          }
        ),
        conError && errorText ? /* @__PURE__ */ jsxs18(Field.ErrorText, { css: estilos.error, children: [
          /* @__PURE__ */ jsx20(Icono, { nombre: "error" }),
          errorText
        ] }) : helperText ? /* @__PURE__ */ jsx20(Field.HelperText, { css: estilos.ayuda, children: helperText }) : null,
        pista,
        /* @__PURE__ */ jsx20("div", { ref: contenedorPortal, style: { display: "contents" } })
      ]
    }
  );
});

// web/DsDescriptionList.jsx
import React23, { createContext as createContext3, forwardRef as forwardRef21, useContext as useContext3, useId as useId7, Children as Children3, isValidElement as isValidElement6 } from "react";
import { DataList, VisuallyHidden as VisuallyHidden8, chakra as chakra19, useSlotRecipe as useSlotRecipe16 } from "@chakra-ui/react";

// web/DsDivider.jsx
import React21, { forwardRef as forwardRef19 } from "react";
import { Separator, useRecipe as useRecipe3 } from "@chakra-ui/react";
import { jsx as jsx21 } from "react/jsx-runtime";
var DsDivider = forwardRef19(function DsDivider2({ variant = "subtle", orientation = "horizontal", inset = "none", className, ...resto }, ref) {
  const receta = useRecipe3({ key: "dsddDivider" }), estilos = receta({ variant, orientation, inset });
  return /* @__PURE__ */ jsx21(
    Separator,
    {
      ref,
      unstyled: true,
      orientation,
      css: estilos,
      "data-dsdd-divider": "",
      ...resto,
      className: [receta.className, className].filter(Boolean).join(" ")
    }
  );
});

// web/DsPrice.jsx
import React22, { forwardRef as forwardRef20 } from "react";
import { chakra as chakra18, useSlotRecipe as useSlotRecipe15, VisuallyHidden as VisuallyHidden7 } from "@chakra-ui/react";
import { Fragment as Fragment8, jsx as jsx22, jsxs as jsxs19 } from "react/jsx-runtime";
var MXN = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0, maximumFractionDigits: 0 });
var CIFRA = new Intl.NumberFormat("es-MX", { maximumFractionDigits: 0 });
var entero2 = (n) => {
  if (n != null && !Number.isInteger(n)) {
    if (typeof process !== "undefined" && process.env.NODE_ENV !== "production") {
      console.error(`[DSDD] DsPrice: valor no entero (${n}); se trunca con Math.trunc`);
    }
  }
  return n == null ? n : Math.trunc(n);
};
var pesos = (n) => `${CIFRA.format(n)} pesos`;
var DsPrice = forwardRef20(function DsPrice2(props, ref) {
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
  const receta = useSlotRecipe15({ key: "dsddPrice" });
  const estilos = receta({ variant, size });
  const [value, maxValue, previousValue] = [vRaw, mRaw, pRaw].map(entero2);
  const dicho = variant === "pending" ? "Precio por confirmar" : variant === "sale" ? `Antes ${pesos(previousValue)}, ahora ${pesos(value)}${discountPercent ? `, ${discountPercent}% de descuento` : ""}` : variant === "range" ? `Desde ${CIFRA.format(value)} hasta ${pesos(maxValue)}` : (negative ? "menos " : "") + pesos(value);
  const precioVisual = variant === "regular" && negative ? `−${MXN.format(value)}` : value != null ? MXN.format(value) : null;
  return /* @__PURE__ */ jsxs19(chakra18.span, { ref, css: estilos.container, "data-dsdd-price": "", ...resto, children: [
    /* @__PURE__ */ jsxs19(chakra18.span, { css: estilos.visual, "aria-hidden": "true", children: [
      variant === "pending" && /* @__PURE__ */ jsx22(chakra18.span, { css: estilos.price, "data-parte": "price", children: "Precio por confirmar" }),
      variant !== "pending" && precioVisual != null && /* @__PURE__ */ jsx22(chakra18.span, { css: estilos.price, "data-parte": "price", children: precioVisual }),
      variant === "range" && maxValue != null && /* @__PURE__ */ jsxs19(Fragment8, { children: [
        /* @__PURE__ */ jsx22(chakra18.span, { children: "–" }),
        /* @__PURE__ */ jsx22(chakra18.span, { css: estilos.maxPrice, "data-parte": "maxPrice", children: MXN.format(maxValue) })
      ] }),
      variant === "sale" && previousValue != null && /* @__PURE__ */ jsx22(chakra18.span, { css: estilos.previousPrice, "data-parte": "previousPrice", children: MXN.format(previousValue) }),
      variant === "sale" && discountPercent != null && /* @__PURE__ */ jsxs19(chakra18.span, { css: estilos.discount, "data-parte": "discount", children: [
        "-",
        discountPercent,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ jsx22(VisuallyHidden7, { "data-parte": "dicho", children: dicho })
  ] });
});

// web/DsDescriptionList.jsx
import { Fragment as Fragment9, jsx as jsx23, jsxs as jsxs20 } from "react/jsx-runtime";
var avisar10 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsDescriptionList: ${msg}`);
};
var palabras3 = (t) => typeof t === "string" ? t.trim().split(/\s+/).filter(Boolean).length : 0;
var vacio = (t) => t === void 0 || t === null || typeof t === "string" && t.trim() === "";
var enFrase = (t) => typeof t === "string" && /^\p{Lu}\p{Ll}/u.test(t) ? t[0].toLocaleLowerCase("es") + t.slice(1) : t;
var Lista = createContext3(null);
var Posicion = createContext3({ ultima: true });
var DsDescriptionList = forwardRef21(function DsDescriptionList2(props, ref) {
  const { title, titleAs = "h3", size = "md", orientation = "horizontal", valueAlign = "start", divider = true, children, ...resto } = props;
  if (orientation === "vertical" && props.valueAlign !== void 0) avisar10("en vertical el valor va debajo del término, al principio: valueAlign no hace nada.");
  if (palabras3(title) > 5) avisar10("el título pasa de cinco palabras (data.title, maxWords).");
  const alinear = orientation === "vertical" ? "start" : valueAlign;
  const receta = useSlotRecipe16({ key: "dsddDescriptionList" }), estilos = receta({ size, orientation, valueAlign: alinear });
  const uid = useId7(), idTitulo = `dsdd-dl-${uid.replace(/[^a-zA-Z0-9_-]/g, "")}-titulo`;
  const filas = Children3.toArray(children).filter(isValidElement6);
  const conTitulo = !vacio(title);
  return /* @__PURE__ */ jsxs20(chakra19.div, { css: estilos.root, className: receta.classNameMap && receta.classNameMap.root, "data-dsdd-description-list": "", children: [
    conTitulo ? /* @__PURE__ */ jsx23(chakra19.h3, { as: titleAs, id: idTitulo, css: estilos.title, children: title }) : null,
    /* @__PURE__ */ jsx23(DataList.Root, { ref, unstyled: true, css: estilos.list, orientation, "aria-labelledby": conTitulo ? idTitulo : void 0, ...resto, children: /* @__PURE__ */ jsx23(Lista.Provider, { value: { size, orientation, valueAlign: alinear, divider }, children: filas.map((f, i) => /* @__PURE__ */ jsx23(Posicion.Provider, { value: { ultima: i === filas.length - 1 }, children: f }, f.key ?? i)) }) })
  ] });
});
var DsDescriptionListItem = forwardRef21(function DsDescriptionListItem2(props, ref) {
  const {
    term,
    value,
    amount,
    valueType = "text",
    action = "none",
    linkLabel,
    linkHref,
    actionIcon,
    actionLabel,
    emphasized = false,
    negative = false,
    onActionPress,
    ...resto
  } = props;
  const lista3 = useContext3(Lista), { ultima } = useContext3(Posicion);
  const receta = useSlotRecipe16({ key: "dsddDescriptionList" });
  if (!lista3) {
    avisar10("DsDescriptionList.Item va dentro de una DsDescriptionList: suelta no se pinta.");
    return null;
  }
  const estilos = receta({ size: lista3.size, orientation: lista3.orientation, valueAlign: lista3.valueAlign, emphasized });
  const precio = valueType === "price";
  if (vacio(term)) avisar10("falta el término (data.term).");
  if (palabras3(term) > 6) avisar10("el término pasa de seis palabras (data.term, maxWords).");
  if (!precio && vacio(value)) avisar10("una fila de texto necesita su valor (data.value).");
  if (precio && typeof amount !== "number") avisar10("una fila de importe necesita su cifra (data.amount): la escribe el DsPrice.");
  if (!precio && negative) avisar10("negative solo vale con valueType price: es el signo del DsPrice.");
  if (action === "link" && vacio(linkLabel)) avisar10("un enlace necesita su texto (data.linkLabel).");
  if (palabras3(linkLabel) > 2) avisar10("el texto del enlace pasa de dos palabras (data.linkLabel, maxWords).");
  if (action === "icon-button" && !actionIcon) avisar10("un IconButton necesita su icono (data.actionIcon).");
  if (action === "icon-button" && vacio(actionLabel)) avisar10("un IconButton solo lleva icono: necesita su nombre accesible (accessibility.actionLabel).");
  const enlace = action === "link" && !vacio(linkLabel);
  const boton = action === "icon-button" && !!actionIcon && !vacio(actionLabel);
  const linea = lista3.divider && !ultima ? /* @__PURE__ */ jsx23(chakra19.span, { css: estilos.separator, "aria-hidden": "true", "data-dsdd-dl-linea": "", children: /* @__PURE__ */ jsx23(DsDivider, { variant: "subtle", orientation: "horizontal", inset: "none" }) }) : null;
  const contenido = precio ? /* @__PURE__ */ jsxs20(Fragment9, { children: [
    typeof amount === "number" ? /* @__PURE__ */ jsx23(DsPrice, { value: amount, negative, size: emphasized ? "md" : "sm" }) : null,
    vacio(value) ? null : /* @__PURE__ */ jsxs20(Fragment9, { children: [
      " ",
      value
    ] })
  ] }) : value;
  const alEnlace = (destino, e) => {
    if (!linkHref) e.preventDefault();
    onActionPress?.();
  };
  return /* @__PURE__ */ jsxs20(
    DataList.Item,
    {
      ref,
      unstyled: true,
      css: estilos.item,
      className: receta.classNameMap && receta.classNameMap.item,
      "data-con-accion": enlace || boton ? "" : void 0,
      "data-dsdd-description-list-item": "",
      ...resto,
      children: [
        /* @__PURE__ */ jsx23(DataList.ItemLabel, { unstyled: true, css: estilos.term, children: term }),
        /* @__PURE__ */ jsxs20(DataList.ItemValue, { unstyled: true, css: estilos.value, children: [
          contenido,
          enlace || boton ? null : linea
        ] }),
        enlace || boton ? /* @__PURE__ */ jsxs20(DataList.ItemValue, { unstyled: true, css: estilos.action, children: [
          enlace ? /* @__PURE__ */ jsxs20(DsLink, { size: "md", href: linkHref || "#", onPress: alEnlace, children: [
            linkLabel,
            /* @__PURE__ */ jsxs20(VisuallyHidden8, { children: [
              " ",
              enFrase(term)
            ] })
          ] }) : /* @__PURE__ */ jsx23(DsIconButton, { variant: "tertiary-neutral", size: "sm", "aria-label": actionLabel, onClick: () => onActionPress?.(), children: actionIcon }),
          linea
        ] }) : null
      ]
    }
  );
});
DsDescriptionList.Item = DsDescriptionListItem;

// web/DsDisplay.jsx
import React24, { forwardRef as forwardRef22 } from "react";
import { chakra as chakra20, useRecipe as useRecipe4 } from "@chakra-ui/react";
import { jsx as jsx24 } from "react/jsx-runtime";
var DsDisplay = forwardRef22(function DsDisplay2({ color, align, as: tagStr = "h1", children, ...resto }, ref) {
  const estilos = useRecipe4({ key: "dsddDisplay" })({ color, align });
  const EtiquetaChakra = chakra20[tagStr];
  return /* @__PURE__ */ jsx24(EtiquetaChakra, { ref, css: estilos, "data-dsdd-display": "", ...resto, children });
});

// web/DsDrawer.jsx
import React25, { forwardRef as forwardRef23, useMemo as useMemo2, useRef as useRef8, useState as useState10 } from "react";
import { Drawer, Portal as Portal2, chakra as chakra21, useSlotRecipe as useSlotRecipe17 } from "@chakra-ui/react";
import { Fragment as Fragment10, jsx as jsx25, jsxs as jsxs21 } from "react/jsx-runtime";
var avisar11 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsDrawer: ${msg}`);
};
var TABULABLE2 = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
var primeroDe = (el) => el ? [...el.querySelectorAll(TABULABLE2)].find((x) => x.getClientRects().length > 0) || null : null;
var RAPIDO = 0.5;
var DsDrawer = forwardRef23(function DsDrawer2(props, ref) {
  const {
    title,
    dismissible = true,
    closeLabel = "Cerrar",
    open: openProp,
    defaultOpen = false,
    onClose,
    actions,
    children,
    initialFocusEl,
    finalFocusEl,
    preventScroll = true,
    "aria-label": label,
    "data-testid": testId,
    ...resto
  } = props;
  const estilos = useSlotRecipe17({ key: "dsddDrawer" })({ conAsa: !!dismissible });
  const [propio, setPropio] = useState10(defaultOpen);
  const controlado = openProp !== void 0;
  const abierto = controlado ? !!openProp : propio;
  const avisos2 = useRef8({ onClose, controlado });
  avisos2.current = { onClose, controlado };
  const [capa, setCapa] = useState10(null);
  const contenedor = useMemo2(() => ({ current: capa }), [capa]);
  const conTitulo = title !== void 0 && title !== null && title !== "";
  if (abierto && !conTitulo && !label) avisar11("abierto sin title ni aria-label: el panel no tiene nombre accesible.");
  const cerrar = () => {
    if (!avisos2.current.controlado) setPropio(false);
    avisos2.current.onClose?.();
  };
  const alCambiar = ({ open: o }) => {
    if (!o) cerrar();
  };
  const titulo = useRef8(null), cuerpo = useRef8(null), pie = useRef8(null), panel = useRef8(null), asa = useRef8(null);
  const alAbrir = initialFocusEl || (() => titulo.current || primeroDe(cuerpo.current) || primeroDe(pie.current));
  const refPanel = (n) => {
    panel.current = n;
    if (typeof ref === "function") ref(n);
    else if (ref) ref.current = n;
  };
  const arrastre = useRef8(null);
  const empezar = (e) => {
    const p = panel.current, a = asa.current;
    if (!dismissible || !p || !a || e.button !== void 0 && e.button !== 0) return;
    if (getComputedStyle(a).display === "none" || e.target.closest("button, a, input, select, textarea")) return;
    arrastre.current = { y: e.clientY, dy: 0, t: e.timeStamp, ultimo: { y: e.clientY, t: e.timeStamp }, previo: { y: e.clientY, t: e.timeStamp } };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
    }
    p.setAttribute("data-arrastrando", "");
  };
  const mover = (e) => {
    const x = arrastre.current, p = panel.current;
    if (!x || !p) return;
    x.dy = Math.max(0, e.clientY - x.y);
    x.previo = x.ultimo;
    x.ultimo = { y: e.clientY, t: e.timeStamp };
    p.style.transform = `translateY(${x.dy}px)`;
  };
  const soltar = (e) => {
    const x = arrastre.current, p = panel.current;
    if (!x || !p) return;
    arrastre.current = null;
    const alto = p.offsetHeight;
    const tramo = Math.max(1, x.ultimo.t - x.previo.t), velocidad = (x.ultimo.y - x.previo.y) / tramo;
    p.removeAttribute("data-arrastrando");
    p.style.transform = "";
    if (e.type !== "pointercancel" && x.dy > 0 && (x.dy > alto / 2 || velocidad > RAPIDO)) cerrar();
  };
  return /* @__PURE__ */ jsxs21(Fragment10, { children: [
    /* @__PURE__ */ jsx25(chakra21.div, { ref: setCapa, css: estilos.capa, "data-dsdd-drawer-capa": "" }),
    capa ? /* @__PURE__ */ jsx25(
      Drawer.Root,
      {
        open: abierto,
        onOpenChange: alCambiar,
        "aria-label": conTitulo ? void 0 : label,
        closeOnEscape: dismissible,
        closeOnInteractOutside: dismissible,
        initialFocusEl: alAbrir,
        finalFocusEl,
        preventScroll,
        lazyMount: true,
        unmountOnExit: false,
        children: /* @__PURE__ */ jsxs21(Portal2, { container: contenedor, children: [
          /* @__PURE__ */ jsx25(Drawer.Backdrop, { css: estilos.velo, "data-dsdd-drawer-velo": "" }),
          /* @__PURE__ */ jsx25(Drawer.Positioner, { css: estilos.posicion, children: /* @__PURE__ */ jsxs21(Drawer.Content, { ref: refPanel, css: estilos.panel, "data-testid": testId, "data-dsdd-drawer": "", ...resto, children: [
            /* @__PURE__ */ jsxs21(chakra21.div, { css: estilos.zona, "data-dsdd-drawer-zona": "", onPointerDown: empezar, onPointerMove: mover, onPointerUp: soltar, onPointerCancel: soltar, children: [
              dismissible ? /* @__PURE__ */ jsx25(chakra21.span, { ref: asa, css: estilos.asa, "aria-hidden": "true", "data-dsdd-drawer-asa": "" }) : null,
              /* @__PURE__ */ jsxs21(chakra21.div, { css: estilos.cabecera, children: [
                conTitulo ? /* @__PURE__ */ jsx25(Drawer.Title, { ref: titulo, css: estilos.titulo, tabIndex: -1, children: title }) : /* @__PURE__ */ jsx25(chakra21.span, { css: estilos.titulo }),
                dismissible ? /* @__PURE__ */ jsx25(Drawer.CloseTrigger, { asChild: true, children: /* @__PURE__ */ jsx25(DsIconButton, { variant: "tertiary-neutral", size: "md", "aria-label": closeLabel, tooltip: false, "data-dsdd-drawer-cerrar": "", children: /* @__PURE__ */ jsx25(Icono, { nombre: "borrar" }) }) }) : null
              ] })
            ] }),
            children ? /* @__PURE__ */ jsx25(chakra21.div, { ref: cuerpo, css: estilos.cuerpo, "data-dsdd-drawer-cuerpo": "", children }) : null,
            actions ? /* @__PURE__ */ jsx25(chakra21.div, { ref: pie, css: estilos.acciones, "data-dsdd-drawer-acciones": "", children: actions }) : null
          ] }) })
        ] })
      }
    ) : null
  ] });
});

// web/DsEmptyState.jsx
import React26, { forwardRef as forwardRef24, useEffect as useEffect8 } from "react";
import { EmptyState, chakra as chakra22, useSlotRecipe as useSlotRecipe18 } from "@chakra-ui/react";
import { jsx as jsx26, jsxs as jsxs22 } from "react/jsx-runtime";
var avisar12 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsEmptyState: ${msg}`);
};
var TALLA_BOTON = { lg: "md", sm: "sm" };
var NIVELES = [2, 3, 4, 5, 6];
var conTexto = (x) => x != null && String(x).trim() !== "";
var DsEmptyState = forwardRef24(function DsEmptyState2(props, ref) {
  const {
    size = "lg",
    illustration,
    title,
    description,
    primaryActionLabel,
    secondaryActionLabel,
    onPrimaryActionPress,
    onSecondaryActionPress,
    headingLevel = 2,
    ...resto
  } = props;
  const estilos = useSlotRecipe18({ key: "dsddEmptyState" })({ size });
  const pedido = Number(headingLevel), nivel = NIVELES.includes(pedido) ? pedido : 2;
  const hayTitulo = conTexto(title), hayPrincipal = conTexto(primaryActionLabel), haySecundaria = conTexto(secondaryActionLabel);
  useEffect8(() => {
    if (!hayTitulo) avisar12("falta title (data.title): sin él no hay encabezado y el bloque no dice qué falta.");
  }, [hayTitulo]);
  useEffect8(() => {
    if (pedido !== nivel) avisar12(`headingLevel ${headingLevel} no está entre 2 y 6: se pinta un h2.`);
  }, [pedido, nivel, headingLevel]);
  useEffect8(() => {
    if (haySecundaria && !hayPrincipal) avisar12("secondaryActionLabel sin primaryActionLabel: la acción secundaria solo sale con la principal.");
  }, [haySecundaria, hayPrincipal]);
  useEffect8(() => {
    if (size === "lg" && !illustration) avisar12("size lg sin illustration: un EmptyState de pantalla completa lleva su spot.");
  }, [size, illustration]);
  const talla = TALLA_BOTON[size] || TALLA_BOTON.lg;
  return /* @__PURE__ */ jsx26(EmptyState.Root, { ref, css: estilos.root, "data-dsdd-empty-state": "", ...resto, role: "status", children: /* @__PURE__ */ jsxs22(EmptyState.Content, { css: estilos.content, children: [
    illustration ? /* @__PURE__ */ jsx26(EmptyState.Indicator, { "aria-hidden": "true", css: estilos.indicator, "data-dsdd-empty-state-illustration": "", children: illustration }) : null,
    hayTitulo ? /* @__PURE__ */ jsx26(EmptyState.Title, { as: `h${nivel}`, tabIndex: -1, css: estilos.title, "data-dsdd-empty-state-title": "", children: title }) : null,
    conTexto(description) ? /* @__PURE__ */ jsx26(EmptyState.Description, { css: estilos.description, "data-dsdd-empty-state-description": "", children: description }) : null,
    hayPrincipal ? /* @__PURE__ */ jsxs22(chakra22.div, { css: estilos.actions, "data-dsdd-empty-state-actions": "", children: [
      /* @__PURE__ */ jsx26(DsButton, { type: "button", variant: "primary", size: talla, onClick: () => onPrimaryActionPress?.(), "data-dsdd-empty-state-primary": "", children: primaryActionLabel }),
      haySecundaria ? /* @__PURE__ */ jsx26(DsButton, { type: "button", variant: "secondary", size: talla, onClick: () => onSecondaryActionPress?.(), "data-dsdd-empty-state-secondary": "", children: secondaryActionLabel }) : null
    ] }) : null
  ] }) });
});

// web/DsHeading.jsx
import React27, { forwardRef as forwardRef25 } from "react";
import { chakra as chakra23, useRecipe as useRecipe5 } from "@chakra-ui/react";
import { jsx as jsx27 } from "react/jsx-runtime";
var DsHeading = forwardRef25(function DsHeading2({ level, color, align, as, children, ...resto }, ref) {
  const estilos = useRecipe5({ key: "dsddHeading" })({ level, color, align });
  const tagStr = as ?? NIVEL_TAG_HEADING[level ?? "header-2"] ?? "h2";
  const EtiquetaChakra = chakra23[tagStr];
  return /* @__PURE__ */ jsx27(EtiquetaChakra, { ref, css: estilos, "data-dsdd-heading": "", ...resto, children });
});

// web/DsImage.jsx
import React28, { forwardRef as forwardRef26, useState as useState11 } from "react";
import { AspectRatio, Image, chakra as chakra24, useSlotRecipe as useSlotRecipe19 } from "@chakra-ui/react";
import { jsx as jsx28 } from "react/jsx-runtime";
var avisar13 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsImage: ${msg}`);
};
var ratio = (v) => {
  const [a, b] = String(v).split("-").map(Number);
  return a > 0 && b > 0 ? a / b : 1;
};
var vacio2 = (t) => typeof t !== "string" || t.trim() === "";
var DsImage = forwardRef26(function DsImage2(props, ref) {
  const {
    src,
    alt,
    aspectRatio = "1-1",
    fit = "cover",
    decorative = false,
    loading,
    fetchPriority,
    srcSet,
    sizes,
    onLoad,
    onError,
    className,
    ...resto
  } = props;
  const receta = useSlotRecipe19({ key: "dsddImage" }), estilos = receta();
  const [estado, setEstado] = useState11({ src, fase: vacio2(src) ? "sin-imagen" : "cargando" });
  const fase = estado.src === src ? estado.fase : vacio2(src) ? "sin-imagen" : "cargando";
  if (estado.src !== src) setEstado({ src, fase });
  if (!decorative && vacio2(alt)) avisar13('falta el texto alternativo (data.alt): sin él la imagen se oculta al lector de pantalla, con alt="". Si solo adorna, decorative.');
  if (decorative && !vacio2(alt)) avisar13("una imagen decorativa no lleva texto alternativo (data.alt): se ignora y se oculta al lector de pantalla.");
  const nombre = decorative || vacio2(alt) ? "" : alt;
  const clase = [receta.classNameMap && receta.classNameMap.root, className].filter(Boolean).join(" ");
  const sinImagen = fase === "sin-imagen";
  return /* @__PURE__ */ jsx28(
    AspectRatio,
    {
      ref,
      ratio: ratio(aspectRatio),
      css: { ...estilos.root, "& > img, & > video": { objectFit: fit } },
      className: clase,
      "data-dsdd-image": "",
      "data-estado": fase,
      role: sinImagen && nombre ? "img" : void 0,
      "aria-label": sinImagen && nombre ? nombre : void 0,
      "aria-hidden": sinImagen && !nombre ? true : void 0,
      ...resto,
      children: sinImagen ? /* @__PURE__ */ jsx28(chakra24.span, { css: estilos.respaldo, "data-dsdd-image-respaldo": "", children: /* @__PURE__ */ jsx28(Icono, { nombre: "imagen" }) }) : /* @__PURE__ */ jsx28(
        Image,
        {
          src,
          alt: nombre,
          fit,
          srcSet,
          sizes,
          loading,
          fetchPriority,
          css: estilos.img,
          "data-estado": fase,
          onLoad: (e) => {
            setEstado({ src, fase: "cargada" });
            onLoad?.(e);
          },
          onError: (e) => {
            setEstado({ src, fase: "sin-imagen" });
            onError?.(e);
          }
        }
      )
    }
  );
});

// web/DsListItem.jsx
import React29, { cloneElement as cloneElement3, forwardRef as forwardRef28, isValidElement as isValidElement7, useId as useId9, useState as useState12 } from "react";
import { chakra as chakra26, useSlotRecipe as useSlotRecipe21 } from "@chakra-ui/react";

// web/DsSwitch.jsx
import { forwardRef as forwardRef27, useId as useId8 } from "react";
import { Switch, chakra as chakra25, VisuallyHidden as VisuallyHidden9, useSlotRecipe as useSlotRecipe20 } from "@chakra-ui/react";
import { Fragment as Fragment11, jsx as jsx29, jsxs as jsxs23 } from "react/jsx-runtime";
var DsSwitch = forwardRef27(function DsSwitch2({
  label,
  helperText,
  checked,
  defaultChecked,
  onCheckedChange,
  size = "md",
  labelHidden = false,
  disabled = false,
  "aria-label": ariaLabel,
  hint,
  name,
  value,
  "data-testid": testId,
  ...resto
}, ref) {
  const uid = useId8();
  const helperId = helperText ? uid + "-helper" : null;
  const hintId = hint ? uid + "-hint" : null;
  const describedBy = [helperId, hintId].filter(Boolean).join(" ") || void 0;
  const receta = useSlotRecipe20({ key: "dsddSwitch" });
  const estilos = receta({ size, labelHidden });
  return /* @__PURE__ */ jsxs23(
    Switch.Root,
    {
      ref,
      checked,
      defaultChecked,
      onCheckedChange: onCheckedChange ? (d) => onCheckedChange(d.checked) : void 0,
      disabled,
      name,
      value,
      "data-dsdd-switch": "",
      "data-testid": testId,
      css: estilos.root,
      ...resto,
      children: [
        /* @__PURE__ */ jsx29(Switch.HiddenInput, { role: "switch", "aria-describedby": describedBy }),
        /* @__PURE__ */ jsxs23(chakra25.div, { css: estilos.textos, children: [
          /* @__PURE__ */ jsx29(Switch.Label, { css: estilos.label, children: ariaLabel ? /* @__PURE__ */ jsxs23(Fragment11, { children: [
            /* @__PURE__ */ jsx29(chakra25.span, { "aria-hidden": "true", children: label }),
            /* @__PURE__ */ jsx29(VisuallyHidden9, { children: ariaLabel })
          ] }) : label }),
          helperText && /* @__PURE__ */ jsx29(chakra25.span, { id: helperId, css: estilos.helper, children: helperText })
        ] }),
        /* @__PURE__ */ jsx29(Switch.Control, { css: estilos.carril, children: /* @__PURE__ */ jsx29(Switch.Thumb, { css: estilos.pulgar }) }),
        hint && /* @__PURE__ */ jsx29(chakra25.span, { id: hintId, hidden: true, children: hint })
      ]
    }
  );
});

// web/DsListItem.jsx
import { Fragment as Fragment12, jsx as jsx30, jsxs as jsxs24 } from "react/jsx-runtime";
var avisar14 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsListItem: ${msg}`);
};
var palabras4 = (t) => typeof t === "string" ? t.trim().split(/\s+/).filter(Boolean).length : 0;
var vacio3 = (t) => t === void 0 || t === null || typeof t === "string" && t.trim() === "";
var DsListItem = forwardRef28(function DsListItem2(props, ref) {
  const {
    size = "md",
    leading = "none",
    leadingIcon,
    leadingContent,
    overline,
    label,
    description,
    trailingText,
    trailing = "none",
    checked,
    defaultChecked = false,
    onCheckedChange,
    onPress,
    href,
    divider = false,
    disabled = false,
    "aria-label": ariaLabel,
    className,
    ...resto
  } = props;
  const receta = useSlotRecipe21({ key: "dsddListItem" }), estilos = receta({ size });
  const uid = useId9(), base = `dsdd-li-${uid.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [interno, setInterno] = useState12(defaultChecked);
  const controlado = checked !== void 0;
  const valor = controlado ? checked : interno;
  const conControl = trailing === "checkbox" || trailing === "switch";
  const navega = trailing === "chevron";
  if (vacio3(label)) avisar14("falta el título (data.label): es el nombre de la fila.");
  if (palabras4(label) > 5) avisar14("el título pasa de cinco palabras (data.label, maxWords): el detalle va en la descripción.");
  if (palabras4(overline) > 4) avisar14("la línea de contexto pasa de cuatro palabras (data.overline, maxWords).");
  if (palabras4(trailingText) > 3) avisar14("el dato final pasa de tres palabras (data.trailingText, maxWords).");
  if (leading === "icon" && !leadingIcon) avisar14("con leading icon, la fila necesita su icono (data.leadingIcon).");
  if (conControl && !vacio3(trailingText)) avisar14(`un dato al final ${trailing === "checkbox" ? "al lado de la casilla parece su etiqueta" : "al lado del interruptor parece su estado"}: va en data.description, y no se pinta.`);
  const esperado = leading === "avatar" ? DsAvatar : leading === "image" ? DsImage : null;
  if (esperado && (!isValidElement7(leadingContent) || leadingContent.type !== esperado)) avisar14(`con leading ${leading}, leadingContent es un ${esperado === DsAvatar ? "DsAvatar" : "DsImage"} del paquete.`);
  const cambiar = (v) => {
    if (disabled) return;
    if (!controlado) setInterno(v);
    onCheckedChange?.(v);
  };
  const alPulsarFila = (e) => {
    if (!conControl || disabled || e.target.closest("[data-scope=checkbox], [data-scope=switch]")) return;
    cambiar(!valor);
  };
  let inicio = null;
  if (leading === "icon" && leadingIcon) inicio = /* @__PURE__ */ jsx30(chakra26.span, { css: estilos.inicio, "aria-hidden": "true", "data-dsdd-list-item-inicio": "", children: leadingIcon });
  else if (leading === "avatar" && isValidElement7(leadingContent)) inicio = /* @__PURE__ */ jsx30(chakra26.span, { css: estilos.inicio, "data-dsdd-list-item-inicio": "", children: cloneElement3(leadingContent, { size, decorative: leadingContent.props.decorative ?? true }) });
  else if (leading === "image" && isValidElement7(leadingContent)) inicio = /* @__PURE__ */ jsx30(chakra26.span, { css: [estilos.inicio, estilos.medio], "data-dsdd-list-item-inicio": "", children: cloneElement3(leadingContent, { aspectRatio: "1-1", decorative: true, alt: void 0 }) });
  const ids = { titulo: `${base}-titulo`, texto: `${base}-texto`, descripcion: `${base}-descripcion`, final: `${base}-final` };
  const describe = [overline ? ids.texto : null, description ? ids.descripcion : null, !conControl && trailingText ? ids.final : null].filter(Boolean).join(" ") || void 0;
  const control = trailing === "checkbox" ? /* @__PURE__ */ jsx30(DsCheckbox, { size, labelHidden: true, label, checked: valor, onCheckedChange: cambiar, disabled, "aria-label": ariaLabel, hint: description || void 0 }) : trailing === "switch" ? /* @__PURE__ */ jsx30(DsSwitch, { size, labelHidden: true, label, checked: valor, onCheckedChange: cambiar, disabled, "aria-label": ariaLabel, hint: description || void 0 }) : null;
  const contenido = /* @__PURE__ */ jsxs24(Fragment12, { children: [
    inicio,
    /* @__PURE__ */ jsxs24(chakra26.span, { css: estilos.textos, children: [
      vacio3(overline) ? null : /* @__PURE__ */ jsx30(chakra26.span, { id: ids.texto, css: estilos.overline, children: overline }),
      /* @__PURE__ */ jsx30(chakra26.span, { id: ids.titulo, css: estilos.titulo, children: label }),
      vacio3(description) ? null : /* @__PURE__ */ jsx30(chakra26.span, { id: ids.descripcion, css: estilos.descripcion, children: description })
    ] }),
    !conControl && !vacio3(trailingText) ? /* @__PURE__ */ jsx30(chakra26.span, { id: ids.final, css: estilos.final, children: trailingText }) : null,
    navega ? /* @__PURE__ */ jsx30(chakra26.span, { css: estilos.icono, "aria-hidden": "true", "data-dsdd-list-item-flecha": "", children: /* @__PURE__ */ jsx30(Icono, { nombre: "siguiente" }) }) : null,
    control
  ] });
  const marcas = { "data-pulsable": navega || conControl ? "" : void 0, "data-disabled": disabled ? "" : void 0, "data-dsdd-list-item-fila": "" };
  const nombre = ariaLabel ? { "aria-label": ariaLabel } : { "aria-labelledby": ids.titulo };
  let fila;
  if (navega && href) {
    fila = /* @__PURE__ */ jsx30(
      chakra26.a,
      {
        css: estilos.fila,
        href: disabled ? void 0 : href,
        role: disabled ? "link" : void 0,
        "aria-disabled": disabled || void 0,
        onClick: disabled ? (e) => e.preventDefault() : onPress,
        ...nombre,
        "aria-describedby": describe,
        ...marcas,
        children: contenido
      }
    );
  } else if (navega) {
    fila = /* @__PURE__ */ jsx30(chakra26.button, { type: "button", css: estilos.fila, disabled, onClick: disabled ? void 0 : onPress, ...nombre, "aria-describedby": describe, ...marcas, children: contenido });
  } else {
    fila = /* @__PURE__ */ jsx30(chakra26.div, { css: estilos.fila, onClick: alPulsarFila, "data-con-control": conControl ? "" : void 0, ...marcas, children: contenido });
  }
  return /* @__PURE__ */ jsxs24(
    chakra26.li,
    {
      ref,
      css: estilos.root,
      className: [receta.classNameMap && receta.classNameMap.root, className].filter(Boolean).join(" "),
      "aria-label": !navega && !conControl ? ariaLabel : void 0,
      "data-dsdd-list-item": "",
      ...resto,
      children: [
        fila,
        divider ? /* @__PURE__ */ jsx30(DsDivider, { variant: "subtle", orientation: "horizontal", inset: "none" }) : null
      ]
    }
  );
});

// web/DsModal.jsx
import React30, { forwardRef as forwardRef29, useMemo as useMemo3, useRef as useRef9, useState as useState13 } from "react";
import { Dialog, Portal as Portal3, chakra as chakra27, useSlotRecipe as useSlotRecipe22 } from "@chakra-ui/react";
import { Fragment as Fragment13, jsx as jsx31, jsxs as jsxs25 } from "react/jsx-runtime";
var avisar15 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsModal: ${msg}`);
};
var ICONOS = { info: "info", success: "checkmark", warning: "aviso", error: "error" };
var TABULABLE3 = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
var primeroDe2 = (el) => el ? [...el.querySelectorAll(TABULABLE3)].find((x) => x.getClientRects().length > 0) || null : null;
var DsModal = forwardRef29(function DsModal2(props, ref) {
  const {
    title,
    description,
    variant = "default",
    size = "md",
    dismissible = true,
    urgent = false,
    closeLabel = "Cerrar",
    open: openProp,
    defaultOpen = false,
    onClose,
    actions,
    children,
    initialFocusEl,
    finalFocusEl,
    preventScroll = true,
    "aria-label": label,
    "data-testid": testId,
    ...resto
  } = props;
  const estilos = useSlotRecipe22({ key: "dsddModal" })({ variant, size });
  const [propio, setPropio] = useState13(defaultOpen);
  const controlado = openProp !== void 0;
  const abierto = controlado ? !!openProp : propio;
  const avisos2 = useRef9({ onClose, controlado });
  avisos2.current = { onClose, controlado };
  const [capa, setCapa] = useState13(null);
  const contenedor = useMemo3(() => ({ current: capa }), [capa]);
  const conTitulo = title !== void 0 && title !== null && title !== "";
  if (abierto && !conTitulo && !label) avisar15("abierto sin title ni aria-label: el diálogo no tiene nombre accesible.");
  const alCambiar = ({ open: o }) => {
    if (o) return;
    if (!avisos2.current.controlado) setPropio(false);
    avisos2.current.onClose?.();
  };
  const cuerpo = useRef9(null), pie = useRef9(null);
  const alAbrir = initialFocusEl || (() => primeroDe2(cuerpo.current) || primeroDe2(pie.current));
  const tipo = ICONOS[variant];
  return /* @__PURE__ */ jsxs25(Fragment13, { children: [
    /* @__PURE__ */ jsx31(chakra27.div, { ref: setCapa, css: estilos.capa, "data-dsdd-modal-capa": "" }),
    capa ? /* @__PURE__ */ jsx31(
      Dialog.Root,
      {
        open: abierto,
        onOpenChange: alCambiar,
        role: urgent ? "alertdialog" : "dialog",
        "aria-label": conTitulo ? void 0 : label,
        closeOnEscape: dismissible,
        closeOnInteractOutside: dismissible,
        initialFocusEl: alAbrir,
        finalFocusEl,
        preventScroll,
        lazyMount: true,
        unmountOnExit: false,
        children: /* @__PURE__ */ jsxs25(Portal3, { container: contenedor, children: [
          /* @__PURE__ */ jsx31(Dialog.Backdrop, { css: estilos.velo, "data-dsdd-modal-velo": "" }),
          /* @__PURE__ */ jsx31(Dialog.Positioner, { css: estilos.posicion, children: /* @__PURE__ */ jsxs25(Dialog.Content, { ref, css: estilos.caja, "data-testid": testId, "data-dsdd-modal": "", "data-variant": variant, "data-size": size, ...resto, children: [
            /* @__PURE__ */ jsxs25(chakra27.div, { css: estilos.cabecera, children: [
              tipo ? /* @__PURE__ */ jsx31(chakra27.span, { css: estilos.icono, "aria-hidden": "true", "data-dsdd-modal-icono": "", children: /* @__PURE__ */ jsx31(Icono, { nombre: tipo }) }) : null,
              conTitulo ? /* @__PURE__ */ jsx31(Dialog.Title, { css: estilos.titulo, children: title }) : /* @__PURE__ */ jsx31(chakra27.span, { css: estilos.titulo }),
              dismissible ? /* @__PURE__ */ jsx31(Dialog.CloseTrigger, { asChild: true, children: /* @__PURE__ */ jsx31(DsIconButton, { variant: "tertiary-neutral", size: "md", "aria-label": closeLabel, tooltip: false, "data-dsdd-modal-cerrar": "", children: /* @__PURE__ */ jsx31(Icono, { nombre: "borrar" }) }) }) : null
            ] }),
            description || children ? /* @__PURE__ */ jsxs25(chakra27.div, { ref: cuerpo, css: estilos.cuerpo, "data-dsdd-modal-cuerpo": "", children: [
              description ? /* @__PURE__ */ jsx31(Dialog.Description, { css: estilos.descripcion, children: description }) : null,
              children
            ] }) : null,
            actions ? /* @__PURE__ */ jsx31(chakra27.div, { ref: pie, css: estilos.acciones, "data-dsdd-modal-acciones": "", children: actions }) : null
          ] }) })
        ] })
      }
    ) : null
  ] });
});

// web/DsNumberField.jsx
import React31, { forwardRef as forwardRef30, useId as useId10, useRef as useRef10, useState as useState14 } from "react";
import { Field as Field2, NumberInput, chakra as chakra28, useSlotRecipe as useSlotRecipe23 } from "@chakra-ui/react";
import { jsx as jsx32, jsxs as jsxs26 } from "react/jsx-runtime";
var toNum = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : NaN;
};
var DsNumberField = forwardRef30(function DsNumberField2(props, ref) {
  const {
    label,
    size,
    buttons = "sides",
    removable = false,
    min = 1,
    max = 50,
    step = 1,
    value,
    defaultValue,
    onValueChange,
    onRemove,
    onBlur,
    onFocus,
    helperText,
    warningText,
    errorText,
    warning = false,
    invalid,
    readOnly = false,
    disabled = false,
    hint,
    decrementLabel = "Disminuir",
    incrementLabel = "Aumentar",
    removeLabel = "Eliminar",
    name,
    "data-testid": testId,
    id: idDado,
    required = false,
    ...resto
  } = props;
  const idPropio = useId10(), id = idDado || `dsdd-nf-${idPropio.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const estilos = useSlotRecipe23({ key: "dsddNumberField" })({ size });
  const inputRef = useRef10(null);
  const minRaw = toNum(min), maxRaw = toNum(max), stepRaw = toNum(step);
  const minEf = !Number.isNaN(minRaw) ? Math.min(minRaw, !Number.isNaN(maxRaw) ? maxRaw : 50) : 1;
  const maxEf = !Number.isNaN(maxRaw) ? Math.max(!Number.isNaN(minRaw) ? minRaw : 1, maxRaw) : 50;
  const pasoEf = !Number.isNaN(stepRaw) && stepRaw > 0 ? stepRaw : 1;
  const valueNorm = toNum(value);
  const controlado = value !== void 0 && !Number.isNaN(valueNorm);
  const [propio, setPropio] = useState14(() => {
    const d = toNum(defaultValue);
    return !Number.isNaN(d) ? d : minEf;
  });
  const valorNum = controlado ? valueNorm : propio;
  const valorStr = !Number.isNaN(valorNum) ? String(valorNum) : void 0;
  const esEliminar = removable && buttons === "sides" && !disabled && !readOnly && !Number.isNaN(valorNum) && valorNum <= minEf;
  const [tocado, setTocado] = useState14(false);
  const fueraRango = !Number.isNaN(valorNum) && (valorNum < minEf || valorNum > maxEf);
  const conError = !disabled && !readOnly && (invalid ?? (tocado && fueraRango));
  const conAviso = !disabled && !readOnly && !conError && warning;
  const ids = { error: `${id}-error`, ayuda: `${id}-ayuda`, aviso: `${id}-aviso`, pista: `${id}-pista` };
  const describe = [
    conError && errorText ? ids.error : null,
    conAviso && warningText ? ids.aviso : null,
    !conError && !conAviso && helperText ? ids.ayuda : null,
    hint ? ids.pista : null
  ].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ jsxs26(
    Field2.Root,
    {
      id,
      ids: { errorText: ids.error, helperText: ids.ayuda },
      required,
      invalid: conError,
      readOnly,
      disabled,
      css: estilos.root,
      "data-dsdd-nf": "",
      ...resto,
      children: [
        /* @__PURE__ */ jsx32(Field2.Label, { css: estilos.label, children: label }),
        /* @__PURE__ */ jsxs26(
          NumberInput.Root,
          {
            css: estilos.box,
            value: valorStr,
            min: minEf,
            max: maxEf,
            step: pasoEf,
            clampValueOnBlur: false,
            invalid: conError,
            readOnly,
            disabled,
            "data-warning": conAviso ? "" : void 0,
            onValueChange: (detalles) => {
              const { valueAsNumber } = detalles;
              if (!Number.isFinite(valueAsNumber)) return;
              if (!controlado) setPropio(valueAsNumber);
              onValueChange?.(valueAsNumber);
            },
            children: [
              /* @__PURE__ */ jsx32(
                NumberInput.Input,
                {
                  id,
                  ref: (n) => {
                    inputRef.current = n;
                    if (typeof ref === "function") ref(n);
                    else if (ref) ref.current = n;
                  },
                  css: estilos.input,
                  inputMode: "numeric",
                  "aria-describedby": describe,
                  required,
                  name,
                  "data-testid": testId,
                  style: buttons === "sides" ? { order: 2 } : void 0,
                  onBlur: (e) => {
                    setTocado(true);
                    onBlur?.(e);
                  },
                  onFocus: (e) => onFocus?.(e)
                }
              ),
              !readOnly && buttons === "sides" && !esEliminar ? /* @__PURE__ */ jsx32(NumberInput.DecrementTrigger, { css: estilos.boton, style: { order: 1 }, tabIndex: -1, "aria-label": decrementLabel, children: /* @__PURE__ */ jsx32(Icono, { nombre: "menos" }) }) : null,
              !readOnly && buttons === "sides" && esEliminar ? /* @__PURE__ */ jsx32(
                chakra28.button,
                {
                  css: estilos.boton,
                  style: { order: 1 },
                  type: "button",
                  tabIndex: -1,
                  "aria-label": removeLabel,
                  onClick: () => onRemove?.(),
                  children: /* @__PURE__ */ jsx32(Icono, { nombre: "eliminar" })
                }
              ) : null,
              !readOnly && buttons === "sides" ? /* @__PURE__ */ jsx32(NumberInput.IncrementTrigger, { css: estilos.boton, style: { order: 3 }, tabIndex: -1, "aria-label": incrementLabel, children: /* @__PURE__ */ jsx32(Icono, { nombre: "mas" }) }) : null,
              !readOnly && buttons === "end" ? /* @__PURE__ */ jsxs26(NumberInput.Control, { css: estilos.flechas, children: [
                /* @__PURE__ */ jsx32(NumberInput.IncrementTrigger, { css: estilos.flecha, tabIndex: -1, "aria-label": incrementLabel, children: /* @__PURE__ */ jsx32(Icono, { nombre: "subirFlecha" }) }),
                /* @__PURE__ */ jsx32(NumberInput.DecrementTrigger, { css: estilos.flecha, tabIndex: -1, "aria-label": decrementLabel, children: /* @__PURE__ */ jsx32(Icono, { nombre: "bajarFlecha" }) })
              ] }) : null
            ]
          }
        ),
        conAviso && warningText ? /* @__PURE__ */ jsxs26(chakra28.span, { id: ids.aviso, css: estilos.aviso, role: "status", "aria-live": "polite", children: [
          /* @__PURE__ */ jsx32(Icono, { nombre: "aviso" }),
          warningText
        ] }) : conError && errorText ? /* @__PURE__ */ jsxs26(Field2.ErrorText, { id: ids.error, css: estilos.error, children: [
          /* @__PURE__ */ jsx32(Icono, { nombre: "error" }),
          errorText
        ] }) : helperText ? /* @__PURE__ */ jsx32(Field2.HelperText, { id: ids.ayuda, css: estilos.ayuda, children: helperText }) : null,
        hint ? /* @__PURE__ */ jsx32(chakra28.span, { id: ids.pista, hidden: true, children: hint }) : null
      ]
    }
  );
});

// web/DsPagination.jsx
import React32, { createContext as createContext4, forwardRef as forwardRef31, useContext as useContext4, useEffect as useEffect9, useState as useState15 } from "react";
import { chakra as chakra29, Pagination, usePaginationContext, useSlotRecipe as useSlotRecipe24 } from "@chakra-ui/react";
import { jsx as jsx33, jsxs as jsxs27 } from "react/jsx-runtime";
var avisar16 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsPagination: ${msg}`);
};
var PagCtx = createContext4(null);
var entero3 = (x, si) => {
  const n = Number(x);
  return x === null || x === "" || !Number.isFinite(n) ? si : Math.trunc(n);
};
var DsPaginationItem = forwardRef31(function DsPaginationItem2({ page, disabled = false, "aria-label": ariaLabel, ...resto }, ref) {
  const ctx = useContext4(PagCtx);
  if (!ctx) {
    avisar16("DsPagination.Item solo vive dentro de un DsPagination.");
    return null;
  }
  const enlace = ctx.enlace;
  return /* @__PURE__ */ jsx33(
    Pagination.Item,
    {
      ref,
      type: "page",
      value: page,
      css: ctx.estilos.item,
      "aria-label": ariaLabel || `Página ${page}`,
      ...disabled ? enlace ? { href: null, "aria-disabled": true, "data-disabled": "" } : { disabled: true } : {},
      "data-dsdd-pagination-item": "",
      ...resto,
      children: String(page)
    }
  );
});
function Contenido({ variant, size, getItemProps, getHref, alPedir }) {
  const api = usePaginationContext();
  const { estilos } = useContext4(PagCtx);
  const { page, totalPages } = api;
  const flecha = (cual) => {
    const anterior = cual === "anterior", destino = anterior ? page - 1 : page + 1;
    const apagada = anterior ? page <= 1 : page >= totalPages;
    const comun = {
      variant: "tertiary-neutral",
      size,
      "aria-label": anterior ? "Página anterior" : "Página siguiente",
      [anterior ? "data-dsdd-pagination-prev-button" : "data-dsdd-pagination-next-button"]: "",
      onClick: () => alPedir(destino)
    };
    const enlace = getHref ? apagada ? { as: "a", "aria-disabled": true, "data-disabled": "" } : { as: "a", href: getHref(destino) } : { disabled: apagada };
    return /* @__PURE__ */ jsx33(chakra29.li, { css: estilos.cell, ...{ [anterior ? "data-dsdd-pagination-prev" : "data-dsdd-pagination-next"]: "" }, children: /* @__PURE__ */ jsx33(DsIconButton, { ...comun, ...enlace, children: /* @__PURE__ */ jsx33(Icono, { nombre: anterior ? "anterior" : "siguiente" }) }) });
  };
  return /* @__PURE__ */ jsxs27(chakra29.ul, { css: estilos.list, "data-dsdd-pagination-list": "", children: [
    flecha("anterior"),
    variant === "compact" ? /* @__PURE__ */ jsx33(chakra29.li, { css: estilos.cell, children: /* @__PURE__ */ jsx33(chakra29.span, { css: estilos.pageText, "data-dsdd-pagination-page-text": "", children: `Página ${page} de ${totalPages}` }) }) : api.pages.map((p, i) => p.type === "ellipsis" ? /* @__PURE__ */ jsx33(chakra29.li, { css: estilos.cell, "aria-hidden": "true", children: /* @__PURE__ */ jsx33(chakra29.span, { css: estilos.ellipsis, "data-dsdd-pagination-ellipsis": "", children: "…" }) }, `e${i}`) : /* @__PURE__ */ jsx33(chakra29.li, { css: estilos.cell, children: /* @__PURE__ */ jsx33(DsPaginationItem, { page: p.value, ...getItemProps?.(p.value) || {} }) }, p.value)),
    flecha("siguiente")
  ] });
}
var DsPagination = forwardRef31(function DsPagination2(props, ref) {
  const {
    totalPages,
    page: pageProp,
    defaultPage,
    onPageChange,
    variant = "numbered",
    size = "md",
    siblingCount = 1,
    fullWidth = false,
    "aria-label": ariaLabel,
    getHref,
    getItemProps,
    "data-testid": testId,
    ...resto
  } = props;
  const total = entero3(totalPages, 0);
  const vecinas = Math.max(0, entero3(siblingCount, 1));
  const [interno, setInterno] = useState15(() => entero3(defaultPage, 1));
  const controlado = pageProp !== void 0 && pageProp !== null;
  const actual = Math.min(Math.max(entero3(controlado ? pageProp : interno, 1), 1), Math.max(total, 1));
  const estilos = useSlotRecipe24({ key: "dsddPagination" })({ variant, size, fullWidth: !!fullWidth });
  useEffect9(() => {
    if (variant === "compact" && props.siblingCount !== void 0) avisar16("compact no enseña números: siblingCount no hace nada en ella.");
  }, [variant, props.siblingCount]);
  if (total < 2) return null;
  const alPedir = (p) => {
    if (!Number.isInteger(p) || p < 1 || p > total || p === actual) return;
    if (!controlado) setInterno(p);
    onPageChange?.(p);
  };
  const alPulsarNumero = (p) => {
    if (!getItemProps?.(p)?.disabled) alPedir(p);
  };
  return /* @__PURE__ */ jsx33(PagCtx.Provider, { value: { estilos, enlace: !!getHref }, children: /* @__PURE__ */ jsx33(
    Pagination.Root,
    {
      ref,
      count: total,
      pageSize: 1,
      page: actual,
      siblingCount: vecinas,
      type: getHref ? "link" : "button",
      getPageUrl: getHref ? ({ page: p }) => getHref(p) : void 0,
      onPageChange: ({ page: p }) => alPulsarNumero(p),
      translations: { rootLabel: ariaLabel || "Paginación", itemLabel: ({ page: p }) => `Página ${p}`, prevTriggerLabel: "Página anterior", nextTriggerLabel: "Página siguiente" },
      "aria-label": ariaLabel || "Paginación",
      css: estilos.root,
      "data-testid": testId,
      "data-dsdd-pagination": "",
      ...resto,
      children: /* @__PURE__ */ jsx33(Contenido, { variant, size, getItemProps, getHref, alPedir })
    }
  ) });
});
DsPagination.Item = DsPaginationItem;

// web/DsPinField.jsx
import React33, { forwardRef as forwardRef32, useId as useId11, useRef as useRef11, useState as useState16, useEffect as useEffect10, useCallback as useCallback4 } from "react";
import { Field as Field3, Input, chakra as chakra30, useSlotRecipe as useSlotRecipe25 } from "@chakra-ui/react";
import { jsx as jsx34, jsxs as jsxs28 } from "react/jsx-runtime";
var sanear = (texto, type) => {
  if (type === "numeric") return texto.replace(/[^0-9]/g, "");
  return texto.replace(/[^A-Z0-9]/gi, "").toUpperCase();
};
var parsearLength = (v) => {
  const n = Number(v);
  if (!Number.isFinite(n) || n < 4) return 4;
  if (n > 8) return 8;
  return Math.round(n);
};
var DsPinField = forwardRef32(function DsPinField2(props, ref) {
  const {
    label,
    helperText,
    errorText,
    type = "numeric",
    size = "md",
    length = 6,
    mask = false,
    autocomplete,
    autoComplete = autocomplete ?? "one-time-code",
    value: valueProp,
    defaultValue = "",
    onValueChange,
    onComplete,
    invalid,
    readOnly = false,
    disabled = false,
    hint,
    positionLabel = "Posición {posición} de {total}",
    name,
    "data-testid": testId,
    id: idDado,
    ...resto
  } = props;
  const totalCeldas = parsearLength(length);
  const idPropio = useId11();
  const id = idDado || `dsdd-pin-${idPropio.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const estilos = useSlotRecipe25({ key: "dsddPinField" })({ size });
  const inputRef = useRef11(null);
  const [propio, setPropio] = useState16(() => sanear(String(defaultValue || ""), type).slice(0, totalCeldas));
  const controlado = valueProp !== void 0;
  const valor = controlado ? sanear(String(valueProp || ""), type).slice(0, totalCeldas) : propio;
  const [cursor, setCursor] = useState16(0);
  const ultimoCompleto = useRef11("");
  const conError = !disabled && !readOnly && (invalid ?? false);
  const ids = { ayuda: `${id}-ayuda`, error: `${id}-error`, pista: `${id}-pista`, pos: `${id}-pos` };
  const describe = [
    conError && errorText ? ids.error : helperText ? ids.ayuda : null,
    hint ? ids.pista : null,
    ids.pos
  ].filter(Boolean).join(" ") || void 0;
  const posIdx = Math.min(cursor, totalCeldas - 1);
  const posTexto = positionLabel.replace("{posición}", String(posIdx + 1)).replace("{total}", String(totalCeldas));
  const actualizarCursor = useCallback4(() => {
    const inp = inputRef.current;
    if (!inp) return;
    const pos = inp.selectionStart ?? 0;
    setCursor(Math.min(pos, totalCeldas - 1));
  }, [totalCeldas]);
  useEffect10(() => {
    actualizarCursor();
  }, [valor, actualizarCursor]);
  const cambiar = useCallback4((nuevo) => {
    const limpio = sanear(nuevo, type).slice(0, totalCeldas);
    if (!controlado) setPropio(limpio);
    onValueChange?.(limpio);
    if (limpio.length === totalCeldas && limpio !== ultimoCompleto.current) {
      ultimoCompleto.current = limpio;
      onComplete?.(limpio);
    } else if (limpio.length < totalCeldas) {
      ultimoCompleto.current = "";
    }
  }, [type, totalCeldas, controlado, onValueChange, onComplete]);
  const manejarChange = useCallback4((e) => {
    if (disabled || readOnly) return;
    cambiar(e.target.value);
    setTimeout(actualizarCursor, 0);
  }, [disabled, readOnly, cambiar, actualizarCursor]);
  const manejarPaste = useCallback4((e) => {
    if (disabled || readOnly) return;
    e.preventDefault();
    const pegado = (e.clipboardData || window.clipboardData).getData("text") || "";
    const limpio = sanear(pegado.replace(/[\s-]/g, ""), type).slice(0, totalCeldas);
    cambiar(limpio);
    setTimeout(actualizarCursor, 0);
  }, [disabled, readOnly, type, totalCeldas, cambiar, actualizarCursor]);
  const manejarKeyUp = useCallback4(() => {
    setTimeout(actualizarCursor, 0);
  }, [actualizarCursor]);
  const manejarClick = useCallback4(() => {
    setTimeout(actualizarCursor, 0);
  }, [actualizarCursor]);
  const manejarClickCeldas = useCallback4((e) => {
    if (disabled) return;
    const inp = inputRef.current;
    if (inp && e.target !== inp) {
      inp.focus();
    }
  }, [disabled]);
  return /* @__PURE__ */ jsxs28(
    Field3.Root,
    {
      id,
      invalid: conError,
      readOnly,
      disabled,
      css: estilos.root,
      "data-dsdd-pin": "",
      "data-readonly": readOnly ? "" : void 0,
      ...resto,
      children: [
        /* @__PURE__ */ jsx34(Field3.Label, { css: estilos.label, children: label }),
        /* @__PURE__ */ jsxs28(
          chakra30.div,
          {
            css: estilos.celdas,
            "data-dsdd-pin-cells": "",
            onClick: manejarClickCeldas,
            children: [
              /* @__PURE__ */ jsx34(chakra30.div, { css: estilos.fila, "aria-hidden": "true", children: Array.from({ length: totalCeldas }).map((_, i) => {
                const char = valor[i] ?? "";
                const esCelda = !disabled && !readOnly && i === Math.min(cursor, valor.length);
                return /* @__PURE__ */ jsx34(
                  chakra30.div,
                  {
                    css: estilos.celda,
                    "data-active": esCelda ? "" : void 0,
                    children: /* @__PURE__ */ jsx34(chakra30.span, { css: estilos.valor, children: char ? mask ? "•" : char : "" })
                  },
                  i
                );
              }) }),
              /* @__PURE__ */ jsx34(
                Input,
                {
                  ref: (n) => {
                    inputRef.current = n;
                    if (typeof ref === "function") ref(n);
                    else if (ref) ref.current = n;
                  },
                  css: estilos.input,
                  type: mask ? "password" : "text",
                  inputMode: type === "numeric" ? "numeric" : "text",
                  pattern: type === "numeric" ? "[0-9]*" : void 0,
                  autoCapitalize: type === "alphanumeric" ? "characters" : "none",
                  autoComplete,
                  value: valor,
                  maxLength: totalCeldas,
                  name,
                  readOnly,
                  disabled,
                  "aria-describedby": describe,
                  "data-testid": testId,
                  onChange: manejarChange,
                  onPaste: manejarPaste,
                  onKeyUp: manejarKeyUp,
                  onClick: manejarClick,
                  onSelect: actualizarCursor
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsx34(chakra30.span, { id: ids.pos, hidden: true, children: posTexto }),
        conError && errorText ? /* @__PURE__ */ jsxs28(Field3.ErrorText, { id: ids.error, css: estilos.error, children: [
          /* @__PURE__ */ jsx34(Icono, { nombre: "error" }),
          errorText
        ] }) : helperText ? /* @__PURE__ */ jsx34(Field3.HelperText, { id: ids.ayuda, css: estilos.ayuda, children: helperText }) : null,
        hint ? /* @__PURE__ */ jsx34(chakra30.span, { id: ids.pista, hidden: true, children: hint }) : null
      ]
    }
  );
});

// web/DsProgressBar.jsx
import React34, { forwardRef as forwardRef33, useId as useId12 } from "react";
import { chakra as chakra31, useSlotRecipe as useSlotRecipe26 } from "@chakra-ui/react";
import { jsx as jsx35, jsxs as jsxs29 } from "react/jsx-runtime";
var DsProgressBar = forwardRef33(function DsProgressBar2({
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
  const uid = useId12();
  const tope = Number(max) > 0 ? Number(max) : 0, n = Number(value);
  const val = tope && Number.isFinite(n) ? Math.min(Math.max(n, 0), tope) : 0;
  const pct = indeterminate || !tope ? 0 : Math.round(val / tope * 100);
  const estilos = useSlotRecipe26({ key: "dsddProgressBar" })({ size, indeterminate: indeterminate ? "true" : "false" });
  const mostraCab = label || !indeterminate && showValue;
  return /* @__PURE__ */ jsxs29(
    chakra31.div,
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
        mostraCab && /* @__PURE__ */ jsxs29(chakra31.div, { css: estilos.cab, children: [
          label && /* @__PURE__ */ jsx35(chakra31.span, { id: uid, css: estilos.label, children: label }),
          !indeterminate && showValue && /* @__PURE__ */ jsx35(chakra31.span, { css: estilos.value, children: valueText || `${pct}%` })
        ] }),
        /* @__PURE__ */ jsxs29(chakra31.div, { css: estilos.bar, style: { "--ds-pb-pct": `${pct}%` }, "data-parte": "track", "aria-hidden": "true", children: [
          (indeterminate || pct > 0) && /* @__PURE__ */ jsx35(chakra31.span, { css: estilos.fill, "data-parte": "fill" }),
          !indeterminate && pct < 100 && /* @__PURE__ */ jsx35(
            chakra31.span,
            {
              css: estilos.track,
              style: { left: `calc(${pct}% + var(--ds-pb-gap))` },
              "data-parte": "track-bg"
            }
          ),
          !indeterminate && pct < 100 && /* @__PURE__ */ jsx35(chakra31.span, { css: estilos.stop, "data-parte": "stop-indicator" })
        ] })
      ]
    }
  );
});

// web/DsRadioGroup.jsx
import React35, { createContext as createContext5, useContext as useContext5, forwardRef as forwardRef34, useState as useState17, useId as useId13 } from "react";
import { chakra as chakra32, useSlotRecipe as useSlotRecipe27, VisuallyHidden as VisuallyHidden10, RadioGroup } from "@chakra-ui/react";
import { jsx as jsx36, jsxs as jsxs30 } from "react/jsx-runtime";
var RadioGroupCtx = createContext5(null);
var DsRadioGroup = forwardRef34(function DsRadioGroup2(props, ref) {
  const {
    // data
    label: dataLabel,
    helperText,
    errorText,
    // config
    size = "md",
    orientation = "vertical",
    labelHidden = false,
    required = false,
    // state
    invalid,
    disabled = false,
    // bindings
    value: valueProp,
    defaultValue,
    onValueChange,
    // accessibility
    "aria-label": ariaLabel,
    hint,
    // form
    name,
    children,
    "data-testid": testId,
    ...resto
  } = props;
  const [interno, setInterno] = useState17(defaultValue ?? "");
  const controlado = valueProp !== void 0;
  const valor = controlado ? valueProp : interno;
  const [intentado, setIntentado] = useState17(false);
  const conError = !disabled && (invalid ?? (intentado && required && !valor));
  const uid = useId13();
  const helperId = `rg-helper-${uid}`;
  const errorId = `rg-error-${uid}`;
  const hintId = `rg-hint-${uid}`;
  const describeParts = [
    !conError && helperText ? helperId : null,
    conError && errorText ? errorId : null,
    hint ? hintId : null
  ].filter(Boolean);
  const describeIds = describeParts.length ? describeParts.join(" ") : void 0;
  const handleValueChange = ({ value }) => {
    if (!controlado) setInterno(value);
    onValueChange?.(value);
  };
  const onItemInvalid = () => setIntentado(true);
  const estilos = useSlotRecipe27({ key: "dsddRadioGroup" })({ size, orientation });
  const ctx = { size, orientation, onItemInvalid };
  return /* @__PURE__ */ jsx36(RadioGroupCtx.Provider, { value: ctx, children: /* @__PURE__ */ jsxs30(
    RadioGroup.Root,
    {
      ref,
      value: valor,
      onValueChange: handleValueChange,
      invalid: conError,
      disabled,
      required,
      orientation,
      name,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabel ? null : void 0,
      "aria-required": required ? true : void 0,
      "aria-describedby": describeIds,
      css: estilos.root,
      "data-testid": testId,
      "data-dsdd-radio-group": "",
      ...resto,
      children: [
        dataLabel && !labelHidden && /* @__PURE__ */ jsx36(RadioGroup.Label, { css: estilos.legend, children: dataLabel }),
        dataLabel && labelHidden && /* @__PURE__ */ jsx36(VisuallyHidden10, { children: /* @__PURE__ */ jsx36(RadioGroup.Label, { children: dataLabel }) }),
        /* @__PURE__ */ jsx36(chakra32.div, { css: estilos.options, "data-dsdd-radio-options": "", children }),
        !conError && helperText && /* @__PURE__ */ jsx36(chakra32.span, { id: helperId, css: estilos.helper, children: helperText }),
        conError && errorText && /* @__PURE__ */ jsx36(chakra32.span, { id: errorId, css: estilos.error, "data-dsdd-radio-error": "", children: errorText }),
        hint && /* @__PURE__ */ jsx36(chakra32.span, { id: hintId, hidden: true, children: hint })
      ]
    }
  ) });
});
var DsRadioGroupRadio = forwardRef34(function DsRadioGroupRadio2(props, ref) {
  const {
    value,
    label,
    helperText,
    hint,
    invalid: itemInvalid = false,
    disabled: itemDisabled = false,
    "aria-label": itemAriaLabel,
    "data-testid": testId,
    ...resto
  } = props;
  const ctx = useContext5(RadioGroupCtx);
  if (!ctx) return null;
  const { size, orientation, onItemInvalid } = ctx;
  const uid = useId13();
  const helperId = helperText ? `radio-helper-${uid}` : void 0;
  const hintId = hint ? `radio-hint-${uid}` : void 0;
  const describe = [helperId, hintId].filter(Boolean).join(" ") || void 0;
  const estilos = useSlotRecipe27({ key: "dsddRadioGroup" })({ size, orientation });
  return /* @__PURE__ */ jsxs30(
    RadioGroup.Item,
    {
      ref,
      value,
      disabled: itemDisabled,
      invalid: itemInvalid,
      css: estilos.item,
      "data-testid": testId,
      "data-dsdd-radio-item": "",
      ...resto,
      children: [
        /* @__PURE__ */ jsx36(
          RadioGroup.ItemHiddenInput,
          {
            onInvalid: onItemInvalid,
            "aria-label": itemAriaLabel,
            "aria-labelledby": itemAriaLabel ? null : void 0,
            "aria-describedby": describe
          }
        ),
        /* @__PURE__ */ jsx36(RadioGroup.ItemContext, { children: (itemState) => /* @__PURE__ */ jsx36(
          chakra32.span,
          {
            "aria-hidden": "true",
            "data-state": itemState.checked ? "checked" : "unchecked",
            "data-disabled": itemState.disabled ? "" : void 0,
            "data-invalid": itemState.invalid ? "" : void 0,
            "data-hover": itemState.hovered ? "" : void 0,
            "data-active": itemState.active ? "" : void 0,
            "data-focus-visible": itemState.focusVisible ? "" : void 0,
            css: estilos.control,
            "data-dsdd-radio-control": "",
            children: /* @__PURE__ */ jsx36(chakra32.span, { css: estilos.dot, "data-dsdd-radio-dot": "" })
          }
        ) }),
        /* @__PURE__ */ jsxs30(chakra32.div, { css: estilos.text, children: [
          /* @__PURE__ */ jsx36(RadioGroup.ItemText, { css: estilos.label, children: label }),
          helperText && /* @__PURE__ */ jsx36(
            chakra32.span,
            {
              id: helperId,
              "aria-hidden": "true",
              css: estilos.itemHelper,
              children: helperText
            }
          ),
          hint && /* @__PURE__ */ jsx36(chakra32.span, { id: hintId, hidden: true, children: hint })
        ] })
      ]
    }
  );
});
DsRadioGroup.Radio = DsRadioGroupRadio;

// web/DsSearchField.jsx
import React36, { forwardRef as forwardRef35, useId as useId14, useRef as useRef12, useState as useState18 } from "react";
import { chakra as chakra33, useSlotRecipe as useSlotRecipe28 } from "@chakra-ui/react";
import { jsx as jsx37, jsxs as jsxs31 } from "react/jsx-runtime";
var DsSearchField = forwardRef35(function DsSearchField2(props, ref) {
  const {
    label,
    size,
    value,
    defaultValue = "",
    onValueChange,
    onChange,
    onSubmit,
    placeholder,
    submitText = "Buscar",
    labelHidden = true,
    showSubmitButton = false,
    disabled = false,
    hint,
    clearLabel = "Borrar búsqueda",
    "data-testid": testId,
    id: idDado,
    name = "q",
    action,
    ...resto
  } = props;
  const idPropio = useId14();
  const id = idDado || `dsdd-busqueda-${idPropio.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const estilos = useSlotRecipe28({ key: "dsddSearchField" })({ size });
  const entrada = useRef12(null);
  const [propio, setPropio] = useState18(defaultValue);
  const controlado = value !== void 0;
  const texto = controlado ? value : propio;
  const cambiar = (nuevo) => {
    if (disabled) return;
    if (!controlado) setPropio(nuevo);
    onValueChange?.(nuevo);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const recortado = texto.trim();
    if (!recortado) return;
    onSubmit?.(recortado);
  };
  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      if (texto !== "") {
        cambiar("");
        entrada.current?.focus();
      }
    }
  };
  const ids = { pista: `${id}-pista` };
  const describe = hint ? ids.pista : void 0;
  return /* @__PURE__ */ jsxs31(
    chakra33.form,
    {
      role: "search",
      "aria-label": label,
      onSubmit: handleSubmit,
      css: estilos.root,
      "data-dsdd-busqueda": "",
      "data-disabled": disabled ? "" : void 0,
      action,
      ...resto,
      children: [
        /* @__PURE__ */ jsx37(chakra33.label, { htmlFor: id, css: estilos.label, "data-oculto": labelHidden ? "" : void 0, children: label }),
        /* @__PURE__ */ jsxs31(
          chakra33.div,
          {
            css: estilos.box,
            "data-con-envio": showSubmitButton ? "" : void 0,
            onMouseDown: (e) => {
              if (e.target === e.currentTarget) {
                e.preventDefault();
                entrada.current?.focus();
              }
            },
            children: [
              /* @__PURE__ */ jsx37(chakra33.span, { css: estilos.icono, "aria-hidden": "true", children: /* @__PURE__ */ jsx37(Icono, { nombre: "lupa" }) }),
              /* @__PURE__ */ jsx37(
                chakra33.input,
                {
                  ref: (n) => {
                    entrada.current = n;
                    if (typeof ref === "function") ref(n);
                    else if (ref) ref.current = n;
                  },
                  id,
                  type: "search",
                  enterKeyHint: "search",
                  value: texto,
                  placeholder,
                  name,
                  disabled,
                  "aria-label": labelHidden ? label : void 0,
                  "aria-describedby": describe,
                  "data-testid": testId,
                  css: estilos.input,
                  onChange: (e) => {
                    onChange?.(e);
                    cambiar(e.target.value);
                  },
                  onKeyDown: handleKeyDown
                }
              ),
              !disabled && texto ? /* @__PURE__ */ jsx37(
                chakra33.button,
                {
                  type: "button",
                  css: estilos.accion,
                  "aria-label": clearLabel,
                  onClick: () => {
                    cambiar("");
                    entrada.current?.focus();
                  },
                  children: /* @__PURE__ */ jsx37(Icono, { nombre: "borrar" })
                }
              ) : null
            ]
          }
        ),
        showSubmitButton ? /* @__PURE__ */ jsx37(DsButton, { type: "submit", variant: "primary", size, disabled, css: estilos.botonBuscar, children: submitText }) : null,
        hint ? /* @__PURE__ */ jsx37(chakra33.span, { id: ids.pista, hidden: true, children: hint }) : null
      ]
    }
  );
});

// web/DsSegmentedButton.jsx
import React37, { forwardRef as forwardRef36, createContext as createContext6, useContext as useContext6, useId as useId15, useRef as useRef13, useCallback as useCallback5, useEffect as useEffect11, useLayoutEffect as useLayoutEffect5 } from "react";
import { chakra as chakra34, useSlotRecipe as useSlotRecipe29, SegmentGroup, VisuallyHidden as VisuallyHidden11 } from "@chakra-ui/react";
import { Fragment as Fragment14, jsx as jsx38, jsxs as jsxs32 } from "react/jsx-runtime";
var useEfectoDeMaquetacion3 = typeof window !== "undefined" ? useLayoutEffect5 : useEffect11;
var SBCtx = createContext6({ type: "text", emphasized: false });
var DsSegmentedButtonItem = forwardRef36(function DsSegmentedButtonItem2(props, ref) {
  const {
    value,
    icon,
    image,
    imageOnDark,
    label,
    detail,
    disabled = false,
    hint,
    "data-testid": testId,
    ...resto
  } = props;
  const { type, estilos } = useContext6(SBCtx);
  const hintId = useId15();
  const soloImagen = type === "image" && Boolean(image);
  const delante = type !== "icon" && type !== "image" && icon ? /* @__PURE__ */ jsx38(chakra34.span, { "aria-hidden": "true", css: estilos.leading, "data-dsdd-sb-leading": "", children: icon }) : null;
  return /* @__PURE__ */ jsxs32(
    SegmentGroup.Item,
    {
      ref,
      value,
      disabled,
      "aria-describedby": hint ? hintId : void 0,
      css: estilos.item,
      "data-testid": testId,
      "data-dsdd-segmented-button-item": "",
      ...resto,
      onFocus: (e) => {
        resto.onFocus?.(e);
        e.currentTarget.scrollIntoView?.({ block: "nearest", inline: "nearest" });
      },
      children: [
        /* @__PURE__ */ jsx38(SegmentGroup.ItemText, { css: estilos.itemText, children: soloImagen ? /* @__PURE__ */ jsxs32(Fragment14, { children: [
          /* @__PURE__ */ jsx38(chakra34.span, { "aria-hidden": "true", css: estilos.image, "data-dsdd-sb-image": imageOnDark ? "light" : "unica", children: image }),
          imageOnDark && /* @__PURE__ */ jsx38(chakra34.span, { "aria-hidden": "true", css: estilos.image, "data-dsdd-sb-image": "dark", children: imageOnDark }),
          /* @__PURE__ */ jsx38(VisuallyHidden11, { children: label })
        ] }) : type === "icon" && icon ? /* @__PURE__ */ jsxs32(Fragment14, { children: [
          /* @__PURE__ */ jsx38(chakra34.span, { "aria-hidden": "true", css: { display: "inline-flex", flexShrink: 0, "& svg": { width: "1em", height: "1em" } }, children: icon }),
          /* @__PURE__ */ jsx38(VisuallyHidden11, { children: label })
        ] }) : /* @__PURE__ */ jsxs32(Fragment14, { children: [
          delante ? /* @__PURE__ */ jsxs32(chakra34.span, { css: estilos.row, "data-dsdd-sb-row": "", children: [
            delante,
            /* @__PURE__ */ jsx38(chakra34.span, { children: label })
          ] }) : /* @__PURE__ */ jsx38(chakra34.span, { children: label }),
          type === "detail" && detail && /* @__PURE__ */ jsx38(chakra34.span, { css: estilos.detail, "data-dsdd-sb-detail": "", children: detail })
        ] }) }),
        /* @__PURE__ */ jsx38(SegmentGroup.ItemHiddenInput, { "aria-label": soloImagen ? label : void 0 }),
        hint && /* @__PURE__ */ jsx38(chakra34.span, { id: hintId, hidden: true, children: hint })
      ]
    }
  );
});
var DsSegmentedButton = forwardRef36(function DsSegmentedButton2(props, ref) {
  const {
    value: valueProp,
    defaultValue,
    onValueChange,
    type = "text",
    fullWidth = false,
    emphasized = false,
    "aria-label": ariaLabel,
    "data-testid": testId,
    children,
    ...resto
  } = props;
  const enfasis = emphasized && type !== "image";
  useEffect11(() => {
    if (emphasized && type === "image" && typeof console !== "undefined") {
      console.warn("[DSDD] DsSegmentedButton: type image no admite emphasized (constraint del contrato); se pinta sin énfasis.");
    }
  }, [emphasized, type]);
  const estilos = useSlotRecipe29({ key: "dsddSegmentedButton" })({ type, fullWidth, emphasized: enfasis });
  const handleValueChange = ({ value }) => {
    onValueChange?.(value);
  };
  const raizRef = useRef13(null);
  const refRaiz = useCallback5((nodo) => {
    raizRef.current = nodo;
    if (typeof ref === "function") ref(nodo);
    else if (ref) ref.current = nodo;
  }, [ref]);
  useEfectoDeMaquetacion3(() => {
    const raiz = raizRef.current;
    if (!raiz || type === "image") return void 0;
    let suelo = -1;
    const igualar = () => {
      const items = raiz.querySelectorAll("[data-dsdd-segmented-button-item]");
      const previo = raiz.style.gridAutoColumns;
      raiz.style.gridAutoColumns = "min-content";
      let mayor = 0;
      items.forEach((item) => {
        mayor = Math.max(mayor, item.getBoundingClientRect().width);
      });
      raiz.style.gridAutoColumns = previo;
      const nuevo = Math.round(mayor * 64) / 64;
      if (Math.abs(nuevo - suelo) < 0.5 / 64) return;
      suelo = nuevo;
      raiz.style.setProperty("--dsdd-sb-col-min", `${nuevo}px`);
    };
    igualar();
    if (typeof ResizeObserver === "undefined") return () => raiz.style.removeProperty("--dsdd-sb-col-min");
    let fotograma = 0;
    const observador = new ResizeObserver(() => {
      cancelAnimationFrame(fotograma);
      fotograma = requestAnimationFrame(igualar);
    });
    observador.observe(raiz);
    raiz.querySelectorAll("[data-dsdd-segmented-button-item] > *").forEach((hijo) => observador.observe(hijo));
    document.fonts?.ready?.then(igualar);
    return () => {
      cancelAnimationFrame(fotograma);
      observador.disconnect();
      raiz.style.removeProperty("--dsdd-sb-col-min");
    };
  }, [type, children]);
  return /* @__PURE__ */ jsx38(SBCtx.Provider, { value: { type, emphasized: enfasis, estilos }, children: /* @__PURE__ */ jsx38(chakra34.div, { css: estilos.scroller, "data-dsdd-sb-desplaza": "", children: /* @__PURE__ */ jsxs32(
    SegmentGroup.Root,
    {
      ref: refRaiz,
      value: valueProp !== void 0 ? String(valueProp) : void 0,
      defaultValue: defaultValue !== void 0 ? String(defaultValue) : void 0,
      onValueChange: handleValueChange,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabel ? null : void 0,
      css: estilos.root,
      "data-testid": testId,
      "data-dsdd-segmented-button": "",
      ...resto,
      children: [
        /* @__PURE__ */ jsx38(SegmentGroup.Indicator, { css: estilos.indicator, "data-dsdd-sb-indicator": "" }),
        children
      ]
    }
  ) }) });
});
DsSegmentedButton.Item = DsSegmentedButtonItem;

// web/DsSelect.jsx
import React38, { createContext as createContext7, useContext as useContext7, forwardRef as forwardRef37, useId as useId16, useState as useState19, useRef as useRef14, useCallback as useCallback6, Children as Children4, isValidElement as isValidElement8 } from "react";
import { Field as Field4, Select, Portal as Portal4, chakra as chakra35, useSlotRecipe as useSlotRecipe30 } from "@chakra-ui/react";
import { createListCollection } from "@chakra-ui/react";
import { jsx as jsx39, jsxs as jsxs33 } from "react/jsx-runtime";
var SelectCtx = createContext7(null);
var DsSelect = forwardRef37(function DsSelect2(props, ref) {
  const {
    label,
    placeholder,
    helperText,
    errorText,
    size = "md",
    required = false,
    value: valueProp,
    defaultValue = "",
    onValueChange,
    open: openProp,
    defaultOpen,
    onOpenChange,
    invalid,
    readOnly = false,
    disabled = false,
    hint,
    name,
    children,
    "data-testid": testId,
    id: idDado,
    ...resto
  } = props;
  const idPropio = useId16();
  const id = idDado || `dsdd-select-${idPropio.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const estilos = useSlotRecipe30({ key: "dsddSelect" })({ size });
  const [propio, setPropio] = useState19(defaultValue);
  const controlado = valueProp !== void 0;
  const valor = controlado ? valueProp : propio;
  const [abiertoPropio, setAbiertoPropio] = useState19(defaultOpen ?? false);
  const controladoOpen = openProp !== void 0;
  const abierto = controladoOpen ? openProp : abiertoPropio;
  const opciones = [];
  Children4.forEach(children, (child) => {
    if (isValidElement8(child) && child.props.value !== void 0) {
      opciones.push({ value: String(child.props.value), label: String(child.props.label ?? child.props.value), disabled: !!child.props.disabled });
    }
  });
  const coleccion = createListCollection({ items: opciones });
  const [tocado, setTocado] = useState19(false);
  const raizRef = useRef14(null);
  const contenedorPortal = useRef14(null);
  const conError = !disabled && !readOnly && (invalid ?? (tocado && required && !valor));
  const ids = { ayuda: `${id}-ayuda`, error: `${id}-error`, pista: `${id}-pista` };
  const describe = [conError && errorText ? ids.error : helperText ? ids.ayuda : null, hint ? ids.pista : null].filter(Boolean).join(" ") || void 0;
  const cambiarValor = useCallback6(({ value }) => {
    if (disabled || readOnly) return;
    const nuevo = value[0] ?? "";
    if (!controlado) setPropio(nuevo);
    if (nuevo !== valor) onValueChange?.(nuevo);
  }, [disabled, readOnly, controlado, valor, onValueChange]);
  const cambiarAbierto = useCallback6(({ open: o }) => {
    if (disabled || readOnly) return;
    if (!controladoOpen) setAbiertoPropio(o);
    onOpenChange?.(o);
  }, [disabled, readOnly, controladoOpen, onOpenChange]);
  const manejarFocusOut = useCallback6((e) => {
    const raiz = raizRef.current;
    if (raiz && !raiz.contains(e.relatedTarget)) {
      setTocado(true);
    }
  }, []);
  const ctx = { size, estilos };
  return /* @__PURE__ */ jsx39(SelectCtx.Provider, { value: ctx, children: /* @__PURE__ */ jsxs33(
    Field4.Root,
    {
      ref: raizRef,
      id,
      required,
      invalid: conError,
      readOnly,
      disabled,
      css: estilos.root,
      "data-dsdd-select": "",
      "data-readonly": readOnly ? "" : void 0,
      onBlurCapture: manejarFocusOut,
      ...resto,
      children: [
        /* @__PURE__ */ jsxs33(Field4.Label, { css: estilos.label, children: [
          label,
          required ? /* @__PURE__ */ jsx39(Field4.RequiredIndicator, { css: estilos.indicador }) : null
        ] }),
        /* @__PURE__ */ jsxs33(
          Select.Root,
          {
            collection: coleccion,
            value: valor ? [valor] : [],
            open: readOnly ? false : abierto,
            onValueChange: cambiarValor,
            onOpenChange: cambiarAbierto,
            disabled,
            readOnly,
            name,
            invalid: conError,
            size,
            positioning: { sameWidth: true },
            onInteractOutside: () => {
              if (!controladoOpen) setAbiertoPropio(false);
              onOpenChange?.(false);
            },
            children: [
              /* @__PURE__ */ jsxs33(
                Select.Trigger,
                {
                  ref: (n) => {
                    if (typeof ref === "function") ref(n);
                    else if (ref) ref.current = n;
                  },
                  css: estilos.box,
                  "aria-describedby": describe,
                  "data-testid": testId,
                  onClickCapture: readOnly ? (e) => {
                    e.preventDefault();
                    e.nativeEvent.stopImmediatePropagation();
                  } : void 0,
                  children: [
                    /* @__PURE__ */ jsx39(Select.ValueText, { css: estilos.valor, placeholder }),
                    /* @__PURE__ */ jsx39(chakra35.span, { css: estilos.icono, "aria-hidden": "true", children: /* @__PURE__ */ jsx39(Icono, { nombre: "desplegar" }) })
                  ]
                }
              ),
              /* @__PURE__ */ jsx39(Portal4, { container: contenedorPortal, children: /* @__PURE__ */ jsx39(Select.Positioner, { children: /* @__PURE__ */ jsx39(Select.Content, { css: estilos.lista, "data-dsdd-select-lista": "", children }) }) })
            ]
          }
        ),
        conError && errorText ? /* @__PURE__ */ jsxs33(Field4.ErrorText, { id: ids.error, css: estilos.error, children: [
          /* @__PURE__ */ jsx39(Icono, { nombre: "error" }),
          errorText
        ] }) : helperText ? /* @__PURE__ */ jsx39(Field4.HelperText, { id: ids.ayuda, css: estilos.ayuda, children: helperText }) : null,
        hint ? /* @__PURE__ */ jsx39(chakra35.span, { id: ids.pista, hidden: true, children: hint }) : null,
        /* @__PURE__ */ jsx39("div", { ref: contenedorPortal, style: { display: "contents" } })
      ]
    }
  ) });
});
var DsSelectOption = forwardRef37(function DsSelectOption2(props, ref) {
  const {
    value,
    label,
    disabled: itemDisabled = false,
    hint,
    "data-testid": testId,
    ...resto
  } = props;
  const ctx = useContext7(SelectCtx);
  if (!ctx) return null;
  const { estilos } = ctx;
  const uid = useId16();
  const hintId = hint ? `select-option-hint-${uid}` : void 0;
  return /* @__PURE__ */ jsxs33(
    Select.Item,
    {
      ref,
      item: { value: String(value), label: String(label ?? value), disabled: itemDisabled },
      css: estilos.opcion,
      "data-testid": testId,
      "data-dsdd-select-option": "",
      "aria-describedby": hintId,
      ...resto,
      children: [
        /* @__PURE__ */ jsx39(Select.ItemText, { css: estilos.opcionTexto, children: label ?? value }),
        /* @__PURE__ */ jsx39(chakra35.span, { css: estilos.opcionCheck, "aria-hidden": "true", children: /* @__PURE__ */ jsx39(Icono, { nombre: "marca" }) }),
        hint ? /* @__PURE__ */ jsx39(chakra35.span, { id: hintId, hidden: true, children: hint }) : null
      ]
    }
  );
});
DsSelect.Option = DsSelectOption;

// web/DsSelectionCard.jsx
import React39, { createContext as createContext8, useContext as useContext8, forwardRef as forwardRef38, useState as useState20, useId as useId17 } from "react";
import { chakra as chakra36, useSlotRecipe as useSlotRecipe31, VisuallyHidden as VisuallyHidden12, RadioCard } from "@chakra-ui/react";
import { jsx as jsx40, jsxs as jsxs34 } from "react/jsx-runtime";
var SelectionCardCtx = createContext8(null);
var DsSelectionCard = forwardRef38(function DsSelectionCard2(props, ref) {
  const {
    // data
    label: dataLabel,
    helperText,
    errorText,
    // config
    size = "md",
    orientation = "vertical",
    layout = "inline",
    labelHidden = false,
    required = false,
    // state
    invalid,
    disabled = false,
    // bindings
    value: valueProp,
    defaultValue,
    onValueChange,
    // accessibility
    "aria-label": ariaLabel,
    hint,
    // form
    name,
    children,
    "data-testid": testId,
    ...resto
  } = props;
  const [interno, setInterno] = useState20(defaultValue ?? "");
  const controlado = valueProp !== void 0;
  const valor = controlado ? valueProp : interno;
  const [intentado, setIntentado] = useState20(false);
  const conError = !disabled && (invalid ?? (intentado && required && !valor));
  const uid = useId17();
  const helperId = `sc-helper-${uid}`;
  const errorId = `sc-error-${uid}`;
  const hintId = `sc-hint-${uid}`;
  const describeParts = [
    !conError && helperText ? helperId : null,
    conError && errorText ? errorId : null,
    hint ? hintId : null
  ].filter(Boolean);
  const describeIds = describeParts.length ? describeParts.join(" ") : void 0;
  const handleValueChange = ({ value }) => {
    if (!controlado) setInterno(value);
    onValueChange?.(value);
  };
  const onItemInvalid = () => setIntentado(true);
  const estilos = useSlotRecipe31({ key: "dsddSelectionCard" })({ size, orientation, layout });
  const ctx = { size, orientation, layout, onItemInvalid, estilos };
  return /* @__PURE__ */ jsx40(SelectionCardCtx.Provider, { value: ctx, children: /* @__PURE__ */ jsxs34(
    RadioCard.Root,
    {
      ref,
      value: valor,
      onValueChange: handleValueChange,
      invalid: conError,
      disabled,
      required,
      orientation,
      name,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabel ? null : void 0,
      "aria-required": required ? true : void 0,
      "aria-describedby": describeIds,
      css: estilos.root,
      "data-testid": testId,
      "data-dsdd-selection-card": "",
      ...resto,
      children: [
        dataLabel && !labelHidden && /* @__PURE__ */ jsx40(RadioCard.Label, { css: estilos.legend, children: dataLabel }),
        dataLabel && labelHidden && /* @__PURE__ */ jsx40(VisuallyHidden12, { children: /* @__PURE__ */ jsx40(RadioCard.Label, { children: dataLabel }) }),
        /* @__PURE__ */ jsx40(chakra36.div, { css: estilos.options, "data-dsdd-sc-options": "", children }),
        !conError && helperText && /* @__PURE__ */ jsx40(chakra36.span, { id: helperId, css: estilos.helper, children: helperText }),
        conError && errorText && /* @__PURE__ */ jsx40(chakra36.span, { id: errorId, css: estilos.error, "data-dsdd-sc-error": "", children: errorText }),
        hint && /* @__PURE__ */ jsx40(chakra36.span, { id: hintId, hidden: true, children: hint })
      ]
    }
  ) });
});
var DsSelectionCardOption = forwardRef38(function DsSelectionCardOption2(props, ref) {
  const {
    value,
    label,
    icon,
    description,
    disabled: itemDisabled = false,
    "aria-label": itemAriaLabel,
    hint,
    "data-testid": testId,
    ...resto
  } = props;
  const ctx = useContext8(SelectionCardCtx);
  if (!ctx) return null;
  const { estilos, onItemInvalid } = ctx;
  const uid = useId17();
  const hintId = hint ? `sco-hint-${uid}` : void 0;
  const descId = description ? `sco-desc-${uid}` : void 0;
  const describe = [descId, hintId].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ jsxs34(
    RadioCard.Item,
    {
      ref,
      value,
      disabled: itemDisabled,
      css: estilos.item,
      "data-testid": testId,
      "data-dsdd-sc-item": "",
      ...resto,
      children: [
        /* @__PURE__ */ jsx40(
          RadioCard.ItemHiddenInput,
          {
            onInvalid: onItemInvalid,
            "aria-label": itemAriaLabel,
            "aria-labelledby": itemAriaLabel ? null : void 0,
            "aria-describedby": describe
          }
        ),
        /* @__PURE__ */ jsxs34(RadioCard.ItemControl, { css: estilos.content, "data-dsdd-sc-content": "", children: [
          /* @__PURE__ */ jsxs34(RadioCard.ItemContent, { css: { display: "contents" }, children: [
            icon && /* @__PURE__ */ jsx40(chakra36.span, { css: estilos.icon, "aria-hidden": "true", "data-dsdd-sc-icon": "", children: icon }),
            /* @__PURE__ */ jsxs34(chakra36.div, { css: estilos.texts, "data-dsdd-sc-texts": "", children: [
              /* @__PURE__ */ jsx40(RadioCard.ItemText, { css: estilos.title, "data-dsdd-sc-title": "", children: label }),
              description && /* @__PURE__ */ jsx40(
                RadioCard.ItemDescription,
                {
                  id: descId,
                  css: estilos.description,
                  "data-dsdd-sc-description": "",
                  children: description
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsx40(chakra36.span, { css: estilos.indicator, "aria-hidden": "true", "data-dsdd-sc-indicator": "", children: /* @__PURE__ */ jsx40(chakra36.span, { css: estilos.dot, "data-dsdd-sc-dot": "" }) })
        ] }),
        hint && /* @__PURE__ */ jsx40(chakra36.span, { id: hintId, hidden: true, children: hint })
      ]
    }
  );
});
DsSelectionCard.Option = DsSelectionCardOption;

// web/DsSkeleton.jsx
import React40, { forwardRef as forwardRef39 } from "react";
import { chakra as chakra37, useRecipe as useRecipe6 } from "@chakra-ui/react";
import { jsx as jsx41 } from "react/jsx-runtime";
var ULTIMA_LINEA = "60%";
var DsSkeleton = forwardRef39(function DsSkeleton2({ variant = "text", lines = 3, ...resto }, ref) {
  const estilos = useRecipe6({ key: "dsddSkeleton" })({ variant });
  if (variant === "circle" || variant === "rectangle") {
    return /* @__PURE__ */ jsx41(
      chakra37.span,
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
  return /* @__PURE__ */ jsx41("div", { ref, "data-dsdd-skeleton": "", "data-testid": testId, ...wrapperResto, children: Array.from({ length: Math.max(1, lines) }, (_, i) => /* @__PURE__ */ jsx41(
    chakra37.span,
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

// web/DsSlider.jsx
import React41, { forwardRef as forwardRef40, useState as useState21, useCallback as useCallback7, useMemo as useMemo4 } from "react";
import { chakra as chakra38, useSlotRecipe as useSlotRecipe32, Slider } from "@chakra-ui/react";
import { jsx as jsx42, jsxs as jsxs35 } from "react/jsx-runtime";
var FMT_NUM = new Intl.NumberFormat("es-MX", { maximumFractionDigits: 2 });
var FMT_CUR = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", minimumFractionDigits: 0, maximumFractionDigits: 0 });
var FMT_PCT = new Intl.NumberFormat("es-MX", { style: "percent", minimumFractionDigits: 0, maximumFractionDigits: 0 });
var toNum2 = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : NaN;
};
function formatear(n, format, unit) {
  if (!Number.isFinite(n)) return "";
  if (format === "currency") return FMT_CUR.format(n);
  if (format === "percent") return FMT_PCT.format(n / 100);
  return unit ? `${FMT_NUM.format(n)} ${unit}` : FMT_NUM.format(n);
}
function formatearDeValores(idx, valoresList, format, unit) {
  const v = valoresList[Math.round(idx)];
  return v === void 0 ? "" : formatear(toNum2(v), format, unit);
}
var DsSlider = forwardRef40(function DsSlider2(props, ref) {
  const {
    // data
    label,
    unit,
    // config
    variant = "single",
    size = "md",
    format = "number",
    values: valoresList = [],
    showValue = true,
    showMarks = false,
    showLimits = true,
    min = 0,
    max = 100,
    step = 1,
    // state
    disabled = false,
    // bindings
    value: valueProp,
    defaultValue,
    onValueChange,
    endValue: endValueProp,
    defaultEndValue,
    onEndValueChange,
    onChangeEnd,
    // accessibility
    "aria-label": ariaLabel,
    startLabel = "Mínimo",
    endLabel = "Máximo",
    // form
    name,
    "data-testid": testId,
    ...resto
  } = props;
  const minRaw = toNum2(min), maxRaw = toNum2(max), stepRaw = toNum2(step);
  const usaLista = Array.isArray(valoresList) && valoresList.length >= 2;
  const minEf = usaLista ? 0 : !Number.isNaN(minRaw) && !Number.isNaN(maxRaw) ? Math.min(minRaw, maxRaw) : !Number.isNaN(minRaw) ? minRaw : 0;
  const maxEf = usaLista ? valoresList.length - 1 : !Number.isNaN(maxRaw) && !Number.isNaN(minRaw) ? Math.max(minRaw, maxRaw) : !Number.isNaN(maxRaw) ? maxRaw : 100;
  const pasoEf = usaLista ? 1 : !Number.isNaN(stepRaw) && stepRaw > 0 ? stepRaw : 1;
  const valorAIndice = useCallback7((v) => {
    if (!usaLista) return v;
    let idx = 0, dist = Infinity;
    valoresList.forEach((x, i) => {
      const d = Math.abs(x - v);
      if (d < dist) {
        dist = d;
        idx = i;
      }
    });
    return idx;
  }, [usaLista, valoresList]);
  const indiceAValor = useCallback7((idx) => {
    if (!usaLista) return idx;
    return valoresList[Math.round(idx)] ?? valoresList[0];
  }, [usaLista, valoresList]);
  const valueNumRaw = toNum2(valueProp);
  const controlado = valueProp !== void 0 && !Number.isNaN(valueNumRaw);
  const defaultValNum = toNum2(defaultValue);
  const [propio, setPropio] = useState21(() => {
    if (controlado) return valorAIndice(valueNumRaw);
    if (!Number.isNaN(defaultValNum)) return valorAIndice(defaultValNum);
    return usaLista ? 0 : minEf;
  });
  const idx0 = controlado ? valorAIndice(Math.max(minEf, Math.min(maxEf, valueNumRaw))) : propio;
  const endValueNumRaw = toNum2(endValueProp);
  const controladoEnd = variant === "range" && endValueProp !== void 0 && !Number.isNaN(endValueNumRaw);
  const defaultEndNum = toNum2(defaultEndValue);
  const [propioEnd, setPropioEnd] = useState21(() => {
    if (controladoEnd) return valorAIndice(endValueNumRaw);
    if (!Number.isNaN(defaultEndNum)) return valorAIndice(defaultEndNum);
    return usaLista ? valoresList.length - 1 : maxEf;
  });
  const idx1 = controladoEnd ? valorAIndice(Math.max(minEf, Math.min(maxEf, endValueNumRaw))) : propioEnd;
  const valueArr = variant === "range" ? [idx0, idx1] : [idx0];
  const estilos = useSlotRecipe32({ key: "dsddSlider" })({ size });
  const getAriaValueText = useCallback7(({ value }) => {
    if (usaLista) return formatearDeValores(value, valoresList, format, unit);
    return formatear(value, format, unit);
  }, [usaLista, valoresList, format, unit]);
  const handleValueChange = useCallback7(({ value }) => {
    if (!Array.isArray(value)) return;
    const v0 = value[0], v1 = value[1];
    const valorReal0 = indiceAValor(v0);
    if (!controlado) setPropio(v0);
    if (Number.isFinite(valorReal0)) onValueChange?.(valorReal0);
    if (variant === "range" && v1 !== void 0) {
      const valorReal1 = indiceAValor(v1);
      if (!controladoEnd) setPropioEnd(v1);
      if (Number.isFinite(valorReal1)) onEndValueChange?.(valorReal1);
    }
  }, [controlado, controladoEnd, variant, indiceAValor, onValueChange, onEndValueChange]);
  const handleValueChangeEnd = useCallback7(() => {
    onChangeEnd?.();
  }, [onChangeEnd]);
  const textoValor = useMemo4(() => {
    const raw0 = usaLista ? valoresList[Math.round(idx0)] ?? "" : idx0;
    const v0 = usaLista ? toNum2(raw0) : raw0;
    if (variant === "range") {
      const raw1 = usaLista ? valoresList[Math.round(idx1)] ?? "" : idx1;
      const v1 = usaLista ? toNum2(raw1) : raw1;
      return `${formatear(v0, format, unit)}–${formatear(v1, format, unit)}`;
    }
    return formatear(v0, format, unit);
  }, [idx0, idx1, usaLista, valoresList, variant, format, unit]);
  const marcas = useMemo4(() => {
    if (!showMarks) return [];
    if (usaLista) return valoresList.map((_, i) => i);
    if (pasoEf <= 0) return [];
    const pasos = [];
    for (let v = minEf; v <= maxEf + pasoEf * 1e-3; v += pasoEf) {
      pasos.push(Math.min(v, maxEf));
    }
    return pasos;
  }, [showMarks, usaLista, valoresList, minEf, maxEf, pasoEf]);
  return /* @__PURE__ */ jsxs35(
    Slider.Root,
    {
      ref,
      value: valueArr,
      min: minEf,
      max: maxEf,
      step: pasoEf,
      minStepsBetweenThumbs: 0,
      disabled,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabel ? null : void 0,
      getAriaValueText,
      onValueChange: handleValueChange,
      onValueChangeEnd: handleValueChangeEnd,
      css: estilos.root,
      "data-testid": testId,
      "data-dsdd-slider": "",
      ...resto,
      children: [
        (label || showValue) && /* @__PURE__ */ jsxs35(chakra38.div, { css: estilos.header, children: [
          label && /* @__PURE__ */ jsx42(Slider.Label, { css: estilos.label, children: label }),
          showValue && /* @__PURE__ */ jsx42(chakra38.span, { css: estilos.valueText, "aria-hidden": "true", "data-dsdd-slider-value": "", children: textoValor })
        ] }),
        /* @__PURE__ */ jsxs35(Slider.Control, { css: estilos.control, children: [
          /* @__PURE__ */ jsxs35(Slider.Track, { css: estilos.track, "data-dsdd-slider-track": "", children: [
            /* @__PURE__ */ jsx42(Slider.Range, { css: estilos.range, "data-dsdd-slider-range": "" }),
            /* @__PURE__ */ jsx42(chakra38.span, { css: estilos.stopStart, "aria-hidden": "true", "data-dsdd-slider-stop-start": "" }),
            /* @__PURE__ */ jsx42(chakra38.span, { css: estilos.stopEnd, "aria-hidden": "true", "data-dsdd-slider-stop-end": "" })
          ] }),
          showMarks && marcas.length > 0 && /* @__PURE__ */ jsx42(Slider.MarkerGroup, { css: estilos.markerGroup, children: marcas.map((v) => /* @__PURE__ */ jsx42(Slider.Marker, { value: v, css: estilos.marker, "data-dsdd-slider-mark": "" }, v)) }),
          /* @__PURE__ */ jsx42(
            Slider.Thumb,
            {
              index: 0,
              css: estilos.thumb,
              "aria-label": variant === "range" ? label ? `${label}, ${startLabel}` : startLabel : ariaLabel || void 0,
              "aria-labelledby": variant === "range" || ariaLabel ? null : void 0,
              "data-dsdd-slider-thumb": "",
              children: /* @__PURE__ */ jsx42(Slider.HiddenInput, { name })
            }
          ),
          variant === "range" && /* @__PURE__ */ jsx42(Slider.Thumb, { index: 1, css: estilos.thumb, "aria-label": label ? `${label}, ${endLabel}` : endLabel, "aria-labelledby": null, "data-dsdd-slider-thumb-end": "", children: /* @__PURE__ */ jsx42(Slider.HiddenInput, { name: name ? name + "-end" : void 0 }) })
        ] }),
        showLimits && /* @__PURE__ */ jsxs35(chakra38.div, { css: estilos.limits, "aria-hidden": "true", "data-dsdd-slider-limits": "", children: [
          /* @__PURE__ */ jsx42(chakra38.span, { "data-dsdd-slider-min": "", children: usaLista ? formatear(toNum2(valoresList[0]), format, unit) : formatear(minEf, format, unit) }),
          /* @__PURE__ */ jsx42(chakra38.span, { "data-dsdd-slider-max": "", children: usaLista ? formatear(toNum2(valoresList[valoresList.length - 1]), format, unit) : formatear(maxEf, format, unit) })
        ] })
      ]
    }
  );
});

// web/DsSpinner.jsx
import React42, { forwardRef as forwardRef41 } from "react";
import { chakra as chakra39, useSlotRecipe as useSlotRecipe33 } from "@chakra-ui/react";
import { jsx as jsx43, jsxs as jsxs36 } from "react/jsx-runtime";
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
var DsSpinner = forwardRef41(function DsSpinner2({
  label,
  size = "md",
  appearance = "default",
  labelHidden = false,
  "data-testid": testId,
  ...resto
}, ref) {
  const lh = appearance === "brand" ? "false" : labelHidden ? "true" : "false";
  const estilos = useSlotRecipe33({ key: "dsddSpinner" })({ size, appearance, labelHidden: lh });
  return /* @__PURE__ */ jsxs36(
    chakra39.div,
    {
      ref,
      role: "status",
      "aria-label": label,
      css: estilos.container,
      "data-dsdd-spinner": "",
      "data-testid": testId,
      ...resto,
      children: [
        /* @__PURE__ */ jsx43(chakra39.span, { css: estilos.indicador, "aria-hidden": "true", children: appearance === "brand" || appearance === "brand-navy" ? PUNTOS.map((p, i) => /* @__PURE__ */ jsx43(chakra39.span, { "data-punto": "", style: stiloPunto(p) }, i)) : /* @__PURE__ */ jsx43(Icono, { nombre: "cargando" }) }),
        /* @__PURE__ */ jsx43(chakra39.span, { css: estilos.label, "data-parte": "label", children: label })
      ]
    }
  );
});

// web/DsStepper.jsx
import React43, { createContext as createContext9, useContext as useContext9, forwardRef as forwardRef42 } from "react";
import { chakra as chakra40, useSlotRecipe as useSlotRecipe34, VisuallyHidden as VisuallyHidden13 } from "@chakra-ui/react";
import { jsx as jsx44, jsxs as jsxs37 } from "react/jsx-runtime";
var StepperCtx = createContext9(null);
var DsStepper = forwardRef42(function DsStepper2(props, ref) {
  const {
    size = "md",
    orientation = "horizontal",
    currentStep = 1,
    stepProgress,
    "aria-label": ariaLabel,
    children,
    ...resto
  } = props;
  const pasos = React43.Children.toArray(children).filter(React43.isValidElement);
  const total = pasos.length;
  const estilos = useSlotRecipe34({ key: "dsddStepper" })({ orientation, size, status: "pending" });
  const ctx = { orientation, size, currentStep, stepProgress, total };
  return /* @__PURE__ */ jsx44(StepperCtx.Provider, { value: ctx, children: /* @__PURE__ */ jsx44(
    chakra40.ol,
    {
      ref,
      css: estilos.container,
      role: "list",
      "aria-label": ariaLabel,
      "data-dsdd-stepper": "",
      ...resto,
      children: pasos.map(
        (child, i) => React43.cloneElement(child, { _dsdd_index: i + 1, _dsdd_total: total })
      )
    }
  ) });
});
var DsStepperStep = forwardRef42(function DsStepperStep2(props, ref) {
  const {
    label,
    icon,
    description,
    _dsdd_index,
    _dsdd_total,
    "data-testid": testId,
    ...resto
  } = props;
  const ctx = useContext9(StepperCtx);
  if (!ctx) {
    return null;
  }
  const { orientation, size, currentStep, stepProgress } = ctx;
  const index = _dsdd_index ?? 1;
  const total = _dsdd_total ?? 1;
  const ultimo = index === total;
  const status = index < currentStep ? "complete" : index === currentStep ? "current" : "pending";
  const esCurrent = status === "current";
  const estilos = useSlotRecipe34({ key: "dsddStepper" })({ orientation, size, status });
  const textCss = ultimo && orientation === "vertical" ? { ...estilos.text, paddingBottom: 0 } : estilos.text;
  const estadoLector = status === "complete" ? "Completado" : status === "current" ? "Paso actual" : "Pendiente";
  const progresoLector = esCurrent && stepProgress != null ? ` — ${stepProgress}% completado` : "";
  const progresoConector = esCurrent && stepProgress != null ? stepProgress : 0;
  return /* @__PURE__ */ jsxs37(
    chakra40.li,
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
        /* @__PURE__ */ jsxs37(chakra40.div, { css: estilos.head, "aria-hidden": "true", children: [
          /* @__PURE__ */ jsx44(chakra40.div, { css: estilos.indicator, "data-dsdd-step-indicator": "", children: status === "complete" ? /* @__PURE__ */ jsx44(Icono, { nombre: "checkmark" }) : icon ? (
            // El icono lo elige quien usa el componente y llega como elemento, como en el Button: la biblioteca entera en código es CDS-T16
            icon
          ) : /* @__PURE__ */ jsx44(chakra40.span, { css: estilos.number, "data-dsdd-step-number": "", children: index }) }),
          !ultimo && /* @__PURE__ */ jsx44(chakra40.div, { css: estilos.connector, "data-dsdd-step-connector": "", children: esCurrent && progresoConector > 0 && /* @__PURE__ */ jsx44(
            chakra40.div,
            {
              css: estilos.progress,
              "data-dsdd-step-progress": "",
              style: orientation === "horizontal" ? { width: `${progresoConector}%`, height: "100%" } : { width: "100%", height: `${progresoConector}%` },
              children: /* @__PURE__ */ jsx44(chakra40.span, { css: estilos.progressDot, "data-dsdd-step-dot": "" })
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxs37(chakra40.div, { css: textCss, "data-dsdd-step-text": "", children: [
          /* @__PURE__ */ jsxs37(chakra40.span, { css: estilos.label, "data-dsdd-step-label": "", children: [
            label,
            /* @__PURE__ */ jsx44(VisuallyHidden13, { children: `, ${estadoLector}${progresoLector}` })
          ] }),
          description && /* @__PURE__ */ jsx44(chakra40.span, { css: estilos.description, "data-dsdd-step-description": "", children: description })
        ] })
      ]
    }
  );
});
DsStepper.Step = DsStepperStep;

// web/DsTable.jsx
import React44, { Children as Children5, createContext as createContext10, forwardRef as forwardRef43, isValidElement as isValidElement9, useContext as useContext10, useEffect as useEffect12, useLayoutEffect as useLayoutEffect6, useRef as useRef15, useState as useState22 } from "react";
import { chakra as chakra41, Table, useSlotRecipe as useSlotRecipe35 } from "@chakra-ui/react";
import { Fragment as Fragment15, jsx as jsx45, jsxs as jsxs38 } from "react/jsx-runtime";
var avisar17 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsTable: ${msg}`);
};
var Ctx2 = createContext10(null);
var useEfectoDeMaquetacion4 = typeof window !== "undefined" ? useLayoutEffect6 : useEffect12;
var FILAS_CARGANDO = 3;
var SENTIDOS = ["ascending", "descending"];
var entero4 = (x, si) => {
  const n = Number(x);
  return x === null || x === "" || x === void 0 || !Number.isFinite(n) ? si : Math.trunc(n);
};
var lista2 = (x) => Array.isArray(x) ? x.map(String) : x === void 0 || x === null || x === "" ? [] : [String(x)];
var DsTableHeaderCell = forwardRef43(function DsTableHeaderCell2(props, ref) {
  const { column, label, align = "start", sortable = false, compact = false, disabled = false, "aria-label": ariaLabel, "data-testid": testId, ...resto } = props;
  const ctx = useContext10(Ctx2);
  if (!ctx) {
    avisar17("DsTable.HeaderCell solo vive dentro de una DsTable.");
    return null;
  }
  const { estilos, orden, ordenar, cargando } = ctx;
  const col = String(column ?? "");
  const sort = sortable && col && orden.columna === col ? orden.sentido : "none";
  return /* @__PURE__ */ jsx45(
    Table.ColumnHeader,
    {
      ref,
      scope: "col",
      css: estilos.headerCell,
      "aria-sort": sort === "none" ? void 0 : sort,
      "aria-label": sortable ? void 0 : ariaLabel,
      "data-align": align,
      "data-compact": compact ? "" : void 0,
      "data-sortable": sortable ? "" : void 0,
      "data-testid": testId,
      "data-dsdd-table-header-cell": "",
      ...resto,
      children: sortable ? /* @__PURE__ */ jsxs38(chakra41.button, { type: "button", css: estilos.sortButton, disabled: !!disabled || cargando, "aria-label": ariaLabel, onClick: () => ordenar(col), "data-dsdd-table-sort": "", children: [
        /* @__PURE__ */ jsx45(chakra41.span, { "data-dsdd-table-header-label": "", children: label }),
        sort !== "none" && /* @__PURE__ */ jsx45(chakra41.span, { css: estilos.sortIcon, "aria-hidden": "true", "data-dsdd-table-sort-icon": "", "data-sort": sort, children: /* @__PURE__ */ jsx45(Icono, { nombre: sort === "ascending" ? "subirFlecha" : "desplegar" }) })
      ] }) : /* @__PURE__ */ jsx45(chakra41.span, { "data-dsdd-table-header-label": "", children: label })
    }
  );
});
var DsTableCell = forwardRef43(function DsTableCell2(props, ref) {
  const { children, description, included, includedLabel = "Incluido", excludedLabel = "No incluido", href, onLinkPress, actions, columna, cabecera, ...resto } = props;
  const ctx = useContext10(Ctx2);
  if (!ctx) return null;
  const { estilos, size, cargando } = ctx;
  const Celda = cabecera ? Table.ColumnHeader : Table.Cell;
  const dato = href !== void 0 ? /* @__PURE__ */ jsx45(DsLink, { size: "md", href, onPress: onLinkPress ? (destino) => onLinkPress(destino) : void 0, children }) : children;
  const acciones = Array.isArray(actions) ? actions.slice(0, 3) : [];
  if (Array.isArray(actions) && actions.length > 3 && typeof window !== "undefined") avisar17("una fila lleva hasta tres acciones: se pintan las tres primeras.");
  return /* @__PURE__ */ jsxs38(
    Celda,
    {
      ref,
      scope: cabecera ? "row" : void 0,
      css: estilos.cell,
      "data-align": columna?.align,
      "data-compact": columna?.compact ? "" : void 0,
      "data-label": columna?.label || void 0,
      "data-dsdd-table-cell": "",
      "data-con-acciones": acciones.length > 0 ? "" : void 0,
      ...resto,
      children: [
        typeof included === "boolean" ? /* @__PURE__ */ jsxs38(Fragment15, { children: [
          /* @__PURE__ */ jsx45(chakra41.span, { css: estilos.check, "aria-hidden": "true", "data-dsdd-table-check": "", ...{ [included ? "data-incluido" : "data-excluido"]: "" }, children: /* @__PURE__ */ jsx45(Icono, { nombre: included ? "marca" : "borrar" }) }),
          /* @__PURE__ */ jsx45(chakra41.span, { css: estilos.oculto, children: included ? includedLabel : excludedLabel })
        ] }) : description !== void 0 && description !== null && description !== "" ? /* @__PURE__ */ jsxs38(Fragment15, { children: [
          /* @__PURE__ */ jsx45(chakra41.span, { css: estilos.main, "data-dsdd-table-main": "", children: dato }),
          /* @__PURE__ */ jsx45(chakra41.span, { css: estilos.secondary, "data-dsdd-table-description": "", children: description })
        ] }) : dato,
        acciones.length > 0 && /* @__PURE__ */ jsx45(chakra41.span, { css: estilos.actions, "data-dsdd-table-actions": "", children: acciones.map((a, i) => /* @__PURE__ */ jsx45(DsIconButton, { variant: "tertiary-neutral", size, "aria-label": a.label, disabled: cargando, onClick: () => a.onPress?.(), children: a.icon }, i)) })
      ]
    }
  );
});
var DsTableRow = forwardRef43(function DsTableRow2(props, ref) {
  const { value, selectionLabel, children, "data-testid": testId, ...resto } = props;
  const ctx = useContext10(Ctx2);
  if (!ctx) {
    avisar17("DsTable.Row solo vive dentro de una DsTable.");
    return null;
  }
  const { estilos, columnas, seleccion, size, cabeceraDeFila, cargando } = ctx;
  const v = String(value ?? "");
  const marcada = !!seleccion && seleccion.marcadas.includes(v);
  const hijas = Children5.toArray(children).filter(isValidElement9);
  const celdas = hijas.filter((h) => h.type === DsTableCell);
  if (celdas.length !== hijas.length) avisar17(`la fila «${v}» lleva hijos que no son DsTable.Cell: no se pintan.`);
  return /* @__PURE__ */ jsxs38(Table.Row, { ref, css: estilos.row, "data-selected": marcada ? "" : void 0, "data-testid": testId, "data-dsdd-table-row": "", "data-value": v, ...resto, children: [
    seleccion && /* @__PURE__ */ jsx45(Table.Cell, { css: [estilos.cell, estilos.selectCell], "data-dsdd-table-select-row": "", children: /* @__PURE__ */ jsx45(DsCheckbox, { size, labelHidden: true, label: selectionLabel || `Seleccionar ${v}`, checked: marcada, disabled: cargando, onCheckedChange: () => seleccion.alternar(v) }) }),
    celdas.map((celda, i) => React44.cloneElement(celda, { key: celda.key ?? i, columna: columnas[i], cabecera: cabeceraDeFila && i === 0 }))
  ] });
});
var DsTable = forwardRef43(function DsTable2(props, ref) {
  const {
    title,
    description,
    emptyMessage = "No hay resultados",
    totalRows,
    size = "md",
    selectionMode = "none",
    mobileLayout = "stacked",
    pageSize = 20,
    stickyHeader = false,
    rowHeader = false,
    striped = false,
    showPagination = false,
    loading = false,
    sortColumn,
    defaultSortColumn,
    sortDirection,
    defaultSortDirection,
    onSortColumnChange,
    onSortDirectionChange,
    selectedRows,
    defaultSelectedRows,
    onSelectionChange,
    page: pageProp,
    defaultPage,
    onPageChange,
    selectAllLabel = "Seleccionar todo",
    "data-testid": testId,
    children,
    ...resto
  } = props;
  const hijos = Children5.toArray(children).filter(isValidElement9);
  const cabeceras = hijos.filter((h) => h.type === DsTableHeaderCell);
  const filas = hijos.filter((h) => h.type === DsTableRow);
  const columnas = cabeceras.map((h) => ({ column: String(h.props.column ?? ""), label: h.props.label, align: h.props.align || "start", compact: !!h.props.compact }));
  const multiple = selectionMode === "multiple";
  const [colInterna, setColInterna] = useState22(() => defaultSortColumn ? String(defaultSortColumn) : "");
  const [sentInterno, setSentInterno] = useState22(() => SENTIDOS.includes(defaultSortDirection) ? defaultSortDirection : "ascending");
  const colControlada = sortColumn !== void 0 && sortColumn !== null;
  const sentControlado = SENTIDOS.includes(sortDirection);
  const orden = { columna: colControlada ? String(sortColumn) : colInterna, sentido: sentControlado ? sortDirection : sentInterno };
  const [marcadasInt, setMarcadasInt] = useState22(() => lista2(defaultSelectedRows));
  const selControlada = selectedRows !== void 0 && selectedRows !== null;
  const marcadas = lista2(selControlada ? selectedRows : marcadasInt);
  const total = entero4(totalRows, null);
  const porPagina = Math.max(1, entero4(pageSize, 20));
  const paginas = total === null ? 0 : Math.max(1, Math.ceil(Math.max(0, total) / porPagina));
  const [paginaInt, setPaginaInt] = useState22(() => entero4(defaultPage, 1));
  const pagControlada = pageProp !== void 0 && pageProp !== null;
  const pagina = Math.min(Math.max(entero4(pagControlada ? pageProp : paginaInt, 1), 1), Math.max(paginas, 1));
  const conPie = !!showPagination && total !== null;
  const estilos = useSlotRecipe35({ key: "dsddTable" })({ size, striped: !!striped, mobileLayout });
  useEffect12(() => {
    if (showPagination && total === null) avisar17("con showPagination hace falta totalRows para el rango y el total de páginas: se pinta sin pie.");
  }, [showPagination, total]);
  useEffect12(() => {
    if (!multiple && selControlada) avisar17("sin selectionMode multiple las filas no se seleccionan: selectedRows no hace nada.");
  }, [multiple, selControlada]);
  useEffect12(() => {
    if (!String(title ?? "").trim()) avisar17("sin título (data.title): la tabla no tiene nombre accesible.");
  }, [title]);
  const [aviso, setAviso] = useState22("");
  const cargabaRef = useRef15(!!loading);
  useEffect12(() => {
    if (cargabaRef.current && !loading) setAviso(filas.length ? `${filas.length} ${filas.length === 1 ? "fila" : "filas"}` : emptyMessage);
    if (loading) setAviso("");
    cargabaRef.current = !!loading;
  }, [loading]);
  const scrollRef = useRef15(null);
  const [desborda, setDesborda] = useState22(false);
  useEfectoDeMaquetacion4(() => {
    const el = scrollRef.current;
    if (!el || mobileLayout !== "scroll") {
      setDesborda(false);
      return void 0;
    }
    const medir = () => setDesborda(el.scrollWidth > el.clientWidth + 1);
    medir();
    if (typeof ResizeObserver === "undefined") return void 0;
    const obs = new ResizeObserver(medir);
    obs.observe(el);
    if (el.firstElementChild) obs.observe(el.firstElementChild);
    return () => obs.disconnect();
  }, [mobileLayout]);
  const ordenar = (col) => {
    if (loading || !col) return;
    if (col === orden.columna) {
      const nuevo = orden.sentido === "ascending" ? "descending" : "ascending";
      if (!sentControlado) setSentInterno(nuevo);
      onSortDirectionChange?.(nuevo);
      return;
    }
    if (!colControlada) setColInterna(col);
    onSortColumnChange?.(col);
    if (orden.sentido !== "ascending") {
      if (!sentControlado) setSentInterno("ascending");
      onSortDirectionChange?.("ascending");
    }
  };
  const cambiarSeleccion = (nuevas) => {
    if (loading) return;
    if (!selControlada) setMarcadasInt(nuevas);
    onSelectionChange?.(nuevas);
  };
  const valores = filas.map((f) => String(f.props.value ?? ""));
  const seleccion = multiple ? {
    marcadas,
    alternar: (v) => cambiarSeleccion(marcadas.includes(v) ? marcadas.filter((x) => x !== v) : [...marcadas, v])
  } : null;
  const todas = valores.length > 0 && valores.every((v) => marcadas.includes(v));
  const algunas = !todas && valores.some((v) => marcadas.includes(v));
  const marcarTodas = () => cambiarSeleccion(todas ? marcadas.filter((v) => !valores.includes(v)) : [...marcadas, ...valores.filter((v) => !marcadas.includes(v))]);
  const alPedirPagina = (p) => {
    if (loading) return;
    if (!pagControlada) setPaginaInt(p);
    onPageChange?.(p);
  };
  const numColumnas = columnas.length + (multiple ? 1 : 0);
  const cuerpo = loading ? Array.from({ length: FILAS_CARGANDO }, (_, i) => /* @__PURE__ */ jsx45(Table.Row, { css: estilos.row, "data-dsdd-table-loading-row": "", children: Array.from({ length: Math.max(1, numColumnas) }, (_2, j) => /* @__PURE__ */ jsx45(Table.Cell, { css: estilos.cell, children: /* @__PURE__ */ jsx45(DsSkeleton, { variant: "text", lines: 1 }) }, j)) }, `cargando-${i}`)) : filas.length ? filas : /* @__PURE__ */ jsx45(Table.Row, { css: estilos.row, "data-dsdd-table-empty-row": "", children: /* @__PURE__ */ jsx45(Table.Cell, { colSpan: Math.max(1, numColumnas), css: [estilos.cell, estilos.empty], "data-dsdd-table-empty": "", children: emptyMessage }) });
  const inicio = total ? (pagina - 1) * porPagina + 1 : 0;
  const fin = total ? Math.min(pagina * porPagina, total) : 0;
  const tabla = /* @__PURE__ */ jsxs38(
    Table.Root,
    {
      css: estilos.table,
      "aria-busy": loading ? true : void 0,
      "data-testid": testId,
      "data-dsdd-table-table": "",
      children: [
        /* @__PURE__ */ jsxs38(Table.Caption, { captionSide: "top", css: estilos.caption, children: [
          /* @__PURE__ */ jsx45(chakra41.span, { css: estilos.title, "data-dsdd-table-title": "", children: title }),
          description ? /* @__PURE__ */ jsx45(chakra41.span, { css: estilos.description, "data-dsdd-table-description-text": "", children: description }) : null
        ] }),
        /* @__PURE__ */ jsx45(Table.Header, { children: /* @__PURE__ */ jsxs38(Table.Row, { children: [
          multiple && /* @__PURE__ */ jsx45(Table.ColumnHeader, { scope: "col", css: [estilos.headerCell, estilos.selectCell], "data-dsdd-table-select-all": "", children: /* @__PURE__ */ jsx45(DsCheckbox, { size, labelHidden: true, label: selectAllLabel, checked: todas, indeterminate: algunas, disabled: loading || !valores.length, onCheckedChange: marcarTodas }) }),
          cabeceras
        ] }) }),
        /* @__PURE__ */ jsx45(Table.Body, { children: cuerpo })
      ]
    }
  );
  return /* @__PURE__ */ jsx45(Ctx2.Provider, { value: { estilos, size, columnas, orden, ordenar, seleccion, cabeceraDeFila: !!rowHeader, cargando: !!loading }, children: /* @__PURE__ */ jsxs38(
    chakra41.div,
    {
      ref,
      css: estilos.root,
      "data-sticky": stickyHeader ? "" : void 0,
      "data-striped": striped ? "" : void 0,
      "data-dsdd-table": "",
      ...resto,
      children: [
        mobileLayout === "scroll" ? /* @__PURE__ */ jsx45(
          Table.ScrollArea,
          {
            ref: scrollRef,
            css: estilos.scroll,
            "data-dsdd-table-scroll": "",
            ...desborda ? { tabIndex: 0, role: "region", "aria-label": String(title ?? "") || void 0 } : {},
            children: tabla
          }
        ) : tabla,
        conPie && /* @__PURE__ */ jsxs38(chakra41.div, { css: estilos.footer, "data-dsdd-table-footer": "", children: [
          /* @__PURE__ */ jsx45(chakra41.span, { css: estilos.range, "aria-live": "polite", "data-dsdd-table-range": "", children: total ? `${inicio}–${fin} de ${total}` : `0 de ${Math.max(0, total)}` }),
          /* @__PURE__ */ jsx45(DsPagination, { variant: "numbered", size, totalPages: paginas, page: pagina, onPageChange: alPedirPagina, "aria-label": `Paginación de ${String(title ?? "").trim() || "la tabla"}` })
        ] }),
        /* @__PURE__ */ jsx45(chakra41.span, { css: estilos.oculto, "aria-live": "polite", "data-dsdd-table-aviso": "", children: aviso })
      ]
    }
  ) });
});
DsTable.HeaderCell = DsTableHeaderCell;
DsTable.Row = DsTableRow;
DsTable.Cell = DsTableCell;

// web/DsTabs.jsx
import React45, { Children as Children6, createContext as createContext11, forwardRef as forwardRef44, isValidElement as isValidElement10, useContext as useContext11, useEffect as useEffect13, useLayoutEffect as useLayoutEffect7, useRef as useRef16, useState as useState23 } from "react";
import { chakra as chakra42, Tabs, useSlotRecipe as useSlotRecipe36 } from "@chakra-ui/react";
import { jsx as jsx46, jsxs as jsxs39 } from "react/jsx-runtime";
var avisar18 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsTabs: ${msg}`);
};
function curva2(x1, y1, x2, y2) {
  const b = (a1, a2, s) => 3 * a1 * s * (1 - s) ** 2 + 3 * a2 * s * s * (1 - s) + s ** 3;
  return (t) => {
    let lo = 0, hi = 1, s = t;
    for (let i = 0; i < 30; i++) {
      const x = b(x1, x2, s);
      if (Math.abs(x - t) < 1e-5) break;
      if (x < t) lo = s;
      else hi = s;
      s = (lo + hi) / 2;
    }
    return b(y1, y2, s);
  };
}
function desplazar2(lista3, desde, hasta) {
  const quieto = typeof window === "undefined" || !window.requestAnimationFrame || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const s = getComputedStyle(lista3), dur = parseFloat(s.getPropertyValue("--dsdd-tabs-scroll-duration")) * (/ms\s*$/.test(s.getPropertyValue("--dsdd-tabs-scroll-duration")) ? 1 : 1e3);
  const c = ((s.getPropertyValue("--dsdd-tabs-scroll-easing").match(/\(([^)]*)\)/) || [])[1] || "").split(",").map(Number);
  if (quieto || !(dur > 0) || c.length !== 4 || c.some((x) => !Number.isFinite(x))) {
    lista3.scrollLeft = hasta;
    return void 0;
  }
  const f = curva2(...c), t0 = performance.now();
  let marco = requestAnimationFrame(function paso(ahora2) {
    const t = Math.min(1, (ahora2 - t0) / dur);
    lista3.scrollLeft = desde + (hasta - desde) * f(t);
    if (t < 1) marco = requestAnimationFrame(paso);
  });
  return () => cancelAnimationFrame(marco);
}
var TabsCtx = createContext11(null);
var useEfectoDeMaquetacion5 = typeof window !== "undefined" ? useLayoutEffect7 : useEffect13;
var DsTabsTab = forwardRef44(function DsTabsTab2(props, ref) {
  const { value, label, count, countLabel, "aria-label": ariaLabel, "data-testid": testId, ...resto } = props;
  const ctx = useContext11(TabsCtx);
  if (!ctx) {
    avisar18("DsTabs.Tab solo vive dentro de un DsTabs.");
    return null;
  }
  const n = Number(count);
  const conContador = Number.isFinite(n) && n > 0;
  const nombre = ariaLabel ? conContador && countLabel ? `${ariaLabel}, ${countLabel}` : ariaLabel : void 0;
  const v = String(value);
  return /* @__PURE__ */ jsxs39(
    Tabs.Trigger,
    {
      ref,
      value: v,
      css: ctx.estilos.trigger,
      "aria-label": nombre,
      "aria-controls": ctx.paneles.has(v) ? void 0 : null,
      "data-testid": testId,
      "data-dsdd-tab": "",
      ...resto,
      children: [
        /* @__PURE__ */ jsx46(chakra42.span, { css: ctx.estilos.label, "data-dsdd-tab-label": "", children: label }),
        conContador && /* @__PURE__ */ jsx46(DsCounterBadge, { placement: "inline", count: n, max: 999, accessibilityLabel: countLabel })
      ]
    }
  );
});
var DsTabsPanel = forwardRef44(function DsTabsPanel2({ value, children, ...resto }, ref) {
  const ctx = useContext11(TabsCtx);
  if (!ctx) return null;
  return /* @__PURE__ */ jsx46(Tabs.Content, { ref, value: String(value), css: ctx.estilos.panel, "data-dsdd-tabs-panel": "", ...resto, children });
});
var DsTabs = forwardRef44(function DsTabs2(props, ref) {
  const {
    value: valueProp,
    defaultValue,
    onValueChange,
    fullWidth = false,
    activationMode = "automatic",
    "aria-label": ariaLabel,
    "aria-labelledby": labelledBy,
    "data-testid": testId,
    children,
    ...resto
  } = props;
  const hijos = Children6.toArray(children).filter(isValidElement10);
  const pestanas = hijos.filter((h) => h.type === DsTabsTab);
  const paneles = hijos.filter((h) => h.type === DsTabsPanel);
  const valores = pestanas.map((h) => String(h.props.value));
  const [interno, setInterno] = useState23(defaultValue !== void 0 ? String(defaultValue) : void 0);
  const controlado = valueProp !== void 0;
  const pedido = controlado ? valueProp === null ? void 0 : String(valueProp) : interno;
  const elegido = valores.includes(pedido) ? pedido : valores[0];
  const estilos = useSlotRecipe36({ key: "dsddTabs" })({ fullWidth: !!fullWidth });
  const listaRef = useRef16(null);
  useEfectoDeMaquetacion5(() => {
    const lista3 = listaRef.current;
    if (!lista3 || !fullWidth) return void 0;
    const decidir = () => {
      lista3.setAttribute("data-dsdd-midiendo", "");
      const anchos = [...lista3.querySelectorAll("[role=tab]")].map((t) => t.getBoundingClientRect().width);
      lista3.removeAttribute("data-dsdd-midiendo");
      const cabe = anchos.length > 0 && Math.max(...anchos) * anchos.length <= lista3.clientWidth + 0.5;
      if (cabe) lista3.removeAttribute("data-dsdd-sin-reparto");
      else lista3.setAttribute("data-dsdd-sin-reparto", "");
    };
    decidir();
    if (typeof ResizeObserver === "undefined") return () => lista3.removeAttribute("data-dsdd-sin-reparto");
    let fotograma = 0;
    const observador = new ResizeObserver(() => {
      cancelAnimationFrame(fotograma);
      fotograma = requestAnimationFrame(decidir);
    });
    observador.observe(lista3);
    lista3.querySelectorAll("[data-dsdd-tab-label]").forEach((x) => observador.observe(x));
    document.fonts?.ready?.then(decidir);
    return () => {
      cancelAnimationFrame(fotograma);
      observador.disconnect();
      lista3.removeAttribute("data-dsdd-sin-reparto");
    };
  }, [fullWidth, valores.join("|")]);
  useEffect13(() => {
    if (pedido !== void 0 && valores.length && !valores.includes(pedido)) avisar18(`el value «${pedido}» no es de ninguna pestaña: se elige la primera.`);
    if (pestanas.length && pestanas.every((h) => !String(h.props.label ?? "").trim() && !h.props["aria-label"])) avisar18("ninguna pestaña tiene etiqueta: el lector de pantalla no sabe qué vista abre cada una.");
  }, [pedido, valores.join("|")]);
  useEffect13(() => {
    if (!pestanas.length) avisar18("sin pestañas no se pinta nada (el contrato pide de dos a cinco).");
  }, [pestanas.length]);
  useEffect13(() => {
    const lista3 = listaRef.current;
    if (!lista3 || elegido === void 0) return void 0;
    const tab = [...lista3.querySelectorAll("[role=tab]")].find((x) => x.getAttribute("data-value") === elegido);
    if (!tab) return void 0;
    const izq = tab.offsetLeft, der = izq + tab.offsetWidth, desde = lista3.scrollLeft, fin = desde + lista3.clientWidth;
    const destino = izq < desde ? izq : der > fin ? der - lista3.clientWidth : null;
    if (destino === null) return void 0;
    return desplazar2(lista3, desde, destino);
  }, [elegido]);
  if (!pestanas.length) return null;
  const alCambiar = ({ value }) => {
    if (value == null || value === elegido) return;
    if (!controlado) setInterno(value);
    onValueChange?.(value);
  };
  return /* @__PURE__ */ jsx46(TabsCtx.Provider, { value: { estilos, paneles: new Set(paneles.map((h) => String(h.props.value))) }, children: /* @__PURE__ */ jsxs39(
    Tabs.Root,
    {
      ref,
      value: elegido,
      onValueChange: alCambiar,
      activationMode,
      orientation: "horizontal",
      css: estilos.root,
      "data-testid": testId,
      "data-dsdd-tabs": "",
      ...resto,
      children: [
        /* @__PURE__ */ jsxs39(Tabs.List, { ref: listaRef, "aria-label": ariaLabel, "aria-labelledby": labelledBy, css: estilos.list, "data-dsdd-tabs-list": "", children: [
          pestanas,
          /* @__PURE__ */ jsx46(Tabs.Indicator, { css: estilos.indicator, "data-dsdd-tabs-indicator": "" })
        ] }),
        paneles
      ]
    }
  ) });
});
DsTabs.Tab = DsTabsTab;
DsTabs.Panel = DsTabsPanel;

// web/DsTag.jsx
import { forwardRef as forwardRef45, useState as useState24 } from "react";
import { Tag, chakra as chakra43, useSlotRecipe as useSlotRecipe37 } from "@chakra-ui/react";
import { jsx as jsx47, jsxs as jsxs40 } from "react/jsx-runtime";
var DsTag = forwardRef45(function DsTag2({
  label,
  icon,
  swatch,
  swatchImage,
  count,
  selected: selectedProp,
  defaultSelected = false,
  onSelectedChange,
  onRemove,
  size = "md",
  removable = false,
  disabled = false,
  "aria-label": ariaLabel,
  removeLabel = "Quitar",
  "data-testid": testId,
  ...resto
}, ref) {
  const [internalSelected, setInternalSelected] = useState24(defaultSelected);
  const isControlled = selectedProp !== void 0;
  const isSelected = isControlled ? selectedProp : internalSelected;
  const dataSel = !removable && isSelected ? "" : void 0;
  const nombre = removable ? `${removeLabel} ${label}` : ariaLabel || void 0;
  const handleClick = () => {
    if (disabled) return;
    if (removable) {
      onRemove?.();
    } else {
      const next = !isSelected;
      if (!isControlled) setInternalSelected(next);
      onSelectedChange?.(next);
    }
  };
  const handleKeyDown = (e) => {
    if (disabled) return;
    if (removable && (e.key === "Delete" || e.key === "Backspace")) {
      e.preventDefault();
      onRemove?.();
    }
  };
  const receta = useSlotRecipe37({ key: "dsddTag" });
  const estilos = receta({ size });
  const showCheckmark = isSelected && !removable;
  const showIcon = !isSelected && !swatch && !swatchImage && icon;
  const showSwatch = !!swatch;
  const showSwatchImage = !swatch && !!swatchImage;
  return /* @__PURE__ */ jsx47(
    Tag.Root,
    {
      ref,
      asChild: true,
      "data-dsdd-tag": "",
      "data-selected": dataSel,
      "data-testid": testId,
      css: estilos.root,
      ...resto,
      children: /* @__PURE__ */ jsxs40(
        "button",
        {
          type: "button",
          disabled,
          "aria-pressed": removable ? void 0 : isSelected,
          "aria-label": nombre,
          onClick: handleClick,
          onKeyDown: handleKeyDown,
          children: [
            showCheckmark && /* @__PURE__ */ jsx47(Tag.StartElement, { "data-part": "startElement", css: estilos.start, "aria-hidden": true, children: /* @__PURE__ */ jsx47(Icono, { nombre: "checkmark" }) }),
            showIcon && /* @__PURE__ */ jsx47(Tag.StartElement, { "data-part": "startElement", css: estilos.start, "aria-hidden": true, children: icon }),
            showSwatch && /* @__PURE__ */ jsx47(Tag.StartElement, { "data-part": "startElement", css: estilos.start, "aria-hidden": true, children: /* @__PURE__ */ jsx47(chakra43.span, { css: estilos.swatch, style: { background: swatch } }) }),
            showSwatchImage && /* @__PURE__ */ jsx47(Tag.StartElement, { "data-part": "startElement", css: estilos.start, "aria-hidden": true, children: /* @__PURE__ */ jsx47(
              chakra43.span,
              {
                css: estilos.swatch,
                style: { backgroundImage: `url(${JSON.stringify(swatchImage)})` }
              }
            ) }),
            /* @__PURE__ */ jsxs40(Tag.Label, { "data-part": "label", css: estilos.label, children: [
              label,
              count !== void 0 ? ` (${count})` : null
            ] }),
            removable && /* @__PURE__ */ jsx47(Tag.EndElement, { "data-part": "endElement", css: estilos.end, "aria-hidden": true, children: /* @__PURE__ */ jsx47(Icono, { nombre: "borrar" }) })
          ]
        }
      )
    }
  );
});

// web/DsText.jsx
import React46, { forwardRef as forwardRef46, useCallback as useCallback8 } from "react";
import { chakra as chakra44, useRecipe as useRecipe7 } from "@chakra-ui/react";
import { jsx as jsx48 } from "react/jsx-runtime";
var DsText = forwardRef46(function DsText2({ textStyle, color, align, maxLines, onLinkPress, children, ...resto }, ref) {
  const estilos = useRecipe7({ key: "dsddText" })({ textStyle, color, align });
  const onClick = useCallback8((e) => {
    if (!onLinkPress) return;
    const a = e.target.closest("a[href]");
    if (!a) return;
    e.preventDefault();
    onLinkPress(a.getAttribute("href"));
  }, [onLinkPress]);
  return /* @__PURE__ */ jsx48(
    chakra44.p,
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

// web/DsTextArea.jsx
import React47, { forwardRef as forwardRef47, useId as useId18, useRef as useRef17, useState as useState25 } from "react";
import { Field as Field5, Textarea, chakra as chakra45, useSlotRecipe as useSlotRecipe38 } from "@chakra-ui/react";
import { jsx as jsx49, jsxs as jsxs41 } from "react/jsx-runtime";
function validar(valor, { required, minLength }) {
  if (required && valor.trim() === "") return false;
  if (valor !== "" && minLength && valor.length < minLength) return false;
  return true;
}
var DsTextArea = forwardRef47(function DsTextArea2(props, ref) {
  const {
    label,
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
    showCounter = false,
    required = false,
    minLength,
    maxLength,
    rows = 3,
    maxRows = 6,
    invalid,
    readOnly = false,
    disabled = false,
    hint,
    "data-testid": testId,
    id: idDado,
    name,
    ...resto
  } = props;
  const idPropio = useId18();
  const id = idDado || `dsdd-area-${idPropio.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const estilos = useSlotRecipe38({ key: "dsddTextArea" })({ size });
  const entrada = useRef17(null);
  const [propio, setPropio] = useState25(defaultValue);
  const controlado = value !== void 0;
  const texto = controlado ? value : propio;
  const [tocado, setTocado] = useState25(false);
  const valida = validar(texto, { required, minLength });
  const conError = !disabled && !readOnly && (invalid ?? (tocado && !valida));
  const cambiar = (nuevo) => {
    if (disabled || readOnly) return;
    if (!controlado) setPropio(nuevo);
    onValueChange?.(nuevo);
  };
  const filas = typeof rows === "number" && rows > 0 ? rows : 3;
  const filasMax = typeof maxRows === "number" && maxRows >= filas ? maxRows : Math.max(filas, 6);
  const ids = { ayuda: `${id}-ayuda`, error: `${id}-error`, contador: `${id}-contador`, pista: `${id}-pista` };
  const contador = showCounter && maxLength;
  const describe = [
    conError && errorText ? ids.error : helperText ? ids.ayuda : null,
    contador ? ids.contador : null,
    hint ? ids.pista : null
  ].filter(Boolean).join(" ") || void 0;
  return /* @__PURE__ */ jsxs41(
    Field5.Root,
    {
      id,
      required,
      invalid: conError,
      readOnly,
      disabled,
      css: estilos.root,
      "data-dsdd-area": "",
      "data-readonly": readOnly ? "" : void 0,
      ...resto,
      children: [
        /* @__PURE__ */ jsxs41(Field5.Label, { css: estilos.label, children: [
          label,
          required ? /* @__PURE__ */ jsx49(Field5.RequiredIndicator, { css: estilos.indicador }) : null
        ] }),
        /* @__PURE__ */ jsx49(
          chakra45.div,
          {
            css: estilos.box,
            onMouseDown: (e) => {
              if (e.target === e.currentTarget) {
                e.preventDefault();
                entrada.current?.focus();
              }
            },
            style: { "--ta-rows": filas, "--ta-max-rows": filasMax },
            children: /* @__PURE__ */ jsx49(
              Textarea,
              {
                ref: (n) => {
                  entrada.current = n;
                  if (typeof ref === "function") ref(n);
                  else if (ref) ref.current = n;
                },
                css: estilos.textarea,
                autoresize: true,
                rows: filas,
                value: texto,
                placeholder,
                name,
                maxLength,
                minLength,
                "aria-describedby": describe,
                "data-testid": testId,
                onChange: (e) => {
                  onChange?.(e);
                  cambiar(e.target.value);
                },
                onFocus: (e) => {
                  onFocus?.(e);
                },
                onBlur: (e) => {
                  setTocado(true);
                  onBlur?.(e);
                }
              }
            )
          }
        ),
        conError && errorText ? /* @__PURE__ */ jsxs41(Field5.ErrorText, { id: ids.error, css: estilos.error, children: [
          /* @__PURE__ */ jsx49(Icono, { nombre: "error" }),
          errorText
        ] }) : helperText ? /* @__PURE__ */ jsx49(Field5.HelperText, { id: ids.ayuda, css: estilos.ayuda, children: helperText }) : null,
        contador ? /* @__PURE__ */ jsx49(chakra45.span, { id: ids.contador, css: estilos.contador, children: `${texto.length}/${maxLength}` }) : null,
        hint ? /* @__PURE__ */ jsx49(chakra45.span, { id: ids.pista, hidden: true, children: hint }) : null
      ]
    }
  );
});

// web/DsTextField.jsx
import React48, { forwardRef as forwardRef48, useId as useId19, useRef as useRef18, useState as useState26 } from "react";
import { Field as Field6, Input as Input2, chakra as chakra46, useSlotRecipe as useSlotRecipe39 } from "@chakra-ui/react";
import { jsx as jsx50, jsxs as jsxs42 } from "react/jsx-runtime";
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
var DsTextField = forwardRef48(function DsTextField2(props, ref) {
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
  const idPropio = useId19(), id = idDado || `dsdd-campo-${idPropio.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const estilos = useSlotRecipe39({ key: "dsddTextField" })({ size });
  const entrada = useRef18(null);
  const [propio, setPropio] = useState26(defaultValue);
  const controlado = value !== void 0, texto = controlado ? value : propio;
  const [tocado, setTocado] = useState26(false), [enFoco, setEnFoco] = useState26(false), [visible, setVisible] = useState26(false);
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
  return /* @__PURE__ */ jsxs42(
    Field6.Root,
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
        /* @__PURE__ */ jsxs42(Field6.Label, { css: estilos.label, children: [
          label,
          required ? /* @__PURE__ */ jsx50(Field6.RequiredIndicator, { css: estilos.indicador }) : null
        ] }),
        /* @__PURE__ */ jsxs42(chakra46.div, { css: estilos.box, onMouseDown: (e) => {
          if (e.target === e.currentTarget) {
            e.preventDefault();
            entrada.current?.focus();
          }
        }, children: [
          leadingIcon ? /* @__PURE__ */ jsx50(chakra46.span, { css: estilos.icono, "aria-hidden": "true", children: leadingIcon }) : null,
          antes ? /* @__PURE__ */ jsx50(chakra46.span, { css: estilos.afijo, "aria-hidden": "true", children: antes }) : null,
          /* @__PURE__ */ jsx50(
            Input2,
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
          suffix ? /* @__PURE__ */ jsx50(chakra46.span, { css: estilos.afijo, "aria-hidden": "true", children: suffix }) : null,
          conBorrar ? /* @__PURE__ */ jsx50(
            chakra46.button,
            {
              type: "button",
              css: estilos.accion,
              "aria-label": clearLabel,
              onClick: () => {
                cambiar("");
                entrada.current?.focus();
              },
              children: /* @__PURE__ */ jsx50(Icono, { nombre: "borrar" })
            }
          ) : null,
          conOjo ? /* @__PURE__ */ jsx50(
            chakra46.button,
            {
              type: "button",
              css: estilos.accion,
              "aria-pressed": visible,
              "aria-label": visible ? "Ocultar contraseña" : showPasswordLabel,
              onClick: () => setVisible((x) => !x),
              children: /* @__PURE__ */ jsx50(Icono, { nombre: "contrasena" })
            }
          ) : null,
          trailingIcon ? /* @__PURE__ */ jsx50(chakra46.span, { css: estilos.icono, "aria-hidden": "true", children: trailingIcon }) : null
        ] }),
        conError && errorText ? /* @__PURE__ */ jsxs42(Field6.ErrorText, { id: ids.error, css: estilos.error, children: [
          /* @__PURE__ */ jsx50(Icono, { nombre: "error" }),
          errorText
        ] }) : helperText ? /* @__PURE__ */ jsx50(Field6.HelperText, { id: ids.ayuda, css: estilos.ayuda, children: helperText }) : null,
        contador ? /* @__PURE__ */ jsx50(chakra46.span, { id: ids.contador, css: estilos.contador, children: `${texto.length}/${maxLength}` }) : null,
        hint ? /* @__PURE__ */ jsx50(chakra46.span, { id: ids.pista, hidden: true, children: hint }) : null
      ]
    }
  );
});

// web/DsToast.jsx
import React49, { forwardRef as forwardRef49, useEffect as useEffect14, useId as useId20, useRef as useRef19, useState as useState27 } from "react";
import { Toast, Toaster, chakra as chakra47, createToaster, useSlotRecipe as useSlotRecipe40 } from "@chakra-ui/react";
import { jsx as jsx51, jsxs as jsxs43 } from "react/jsx-runtime";
var avisar19 = (msg) => {
  if (typeof console !== "undefined") console.warn(`[DSDD] DsToast: ${msg}`);
};
var avisos = createToaster({ placement: "top-end", max: 1, pauseOnPageIdle: true, offsets: "var(--ds-toast-borde)" });
var regiones = 0;
var ICONOS2 = { info: "info", success: "checkmark", error: "error", warning: "aviso" };
var DsToast = forwardRef49(function DsToast2(props, ref) {
  const {
    message,
    title,
    actionLabel,
    variant = "info",
    persistent = false,
    showIcon = true,
    dismissible = true,
    open: openProp,
    defaultOpen = true,
    onClose,
    onActionPress,
    closeLabel = "Cerrar",
    duration,
    "data-testid": testId,
    ...resto
  } = props;
  const [propio, setPropio] = useState27(defaultOpen);
  const controlado = openProp !== void 0;
  const abierto = controlado ? !!openProp : propio;
  const conAccion = typeof actionLabel === "string" && actionLabel !== "";
  const fijo = persistent || conAccion;
  const cerrable = dismissible || fijo && !conAccion;
  const base = useId20().replace(/[^a-zA-Z0-9_-]/g, "");
  const veces = useRef19(0), idRef = useRef19(null), cerrandoYo = useRef19(null);
  const ultimos = useRef19({});
  ultimos.current = { onClose, onActionPress, controlado };
  const alCambiarEstado = (id) => ({ status }) => {
    if (status !== "dismissing") return;
    if (cerrandoYo.current === id) {
      cerrandoYo.current = null;
      return;
    }
    if (idRef.current !== id) return;
    idRef.current = null;
    if (!ultimos.current.controlado) setPropio(false);
    ultimos.current.onClose?.();
  };
  useEffect14(() => {
    if (!abierto) {
      if (idRef.current) {
        cerrandoYo.current = idRef.current;
        avisos.dismiss(idRef.current);
        idRef.current = null;
      }
      return;
    }
    if (conAccion && !persistent) avisar19("con actionLabel tiene que ser persistent (WCAG 2.2.1): se queda hasta que se cierra o se pulsa la acción.");
    if (persistent && !dismissible && !conAccion) avisar19("persistent sin dismissible ni actionLabel no se podría cerrar: se pinta el botón de cerrar.");
    if (!idRef.current) idRef.current = `dsdd-toast-${base}-${++veces.current}`;
    const id = idRef.current;
    const datos = {
      id,
      title,
      description: message,
      duration: fijo ? Infinity : duration,
      onStatusChange: alCambiarEstado(id),
      meta: {
        variant,
        showIcon,
        cerrable,
        actionLabel: conAccion ? actionLabel : null,
        closeLabel,
        testId,
        resto,
        ref,
        alAccion: () => {
          ultimos.current.onActionPress?.();
          avisos.dismiss(id);
        },
        alCerrar: () => avisos.dismiss(id)
      }
    };
    const t = setTimeout(() => {
      avisos.create(datos);
      if (!regiones) avisar19("no hay ninguna DsToastRegion en la página: el aviso no se ve.");
    }, 0);
    return () => clearTimeout(t);
  }, [abierto, message, title, actionLabel, variant, persistent, showIcon, dismissible, closeLabel, duration, testId]);
  useEffect14(() => () => {
    if (idRef.current) {
      cerrandoYo.current = idRef.current;
      avisos.dismiss(idRef.current);
      idRef.current = null;
    }
  }, []);
  return null;
});
function Aviso({ aviso }) {
  const m = aviso.meta;
  const estilos = useSlotRecipe40({ key: "dsddToast" })({ variant: m.variant });
  const error = m.variant === "error";
  return /* @__PURE__ */ jsxs43(
    Toast.Root,
    {
      ref: m.ref,
      css: estilos.raiz,
      "data-testid": m.testId,
      "data-dsdd-toast": "",
      "data-variant": m.variant,
      role: error ? "alert" : "status",
      "aria-live": error ? "assertive" : "polite",
      style: { position: "relative", top: "auto", bottom: "auto" },
      ...m.resto,
      children: [
        m.showIcon ? /* @__PURE__ */ jsx51(chakra47.span, { css: estilos.icono, "aria-hidden": "true", "data-dsdd-toast-icono": "", children: /* @__PURE__ */ jsx51(Icono, { nombre: ICONOS2[m.variant] || ICONOS2.info }) }) : null,
        /* @__PURE__ */ jsxs43(chakra47.div, { css: estilos.textos, children: [
          aviso.title ? /* @__PURE__ */ jsx51(Toast.Title, { css: estilos.titulo, children: aviso.title }) : null,
          /* @__PURE__ */ jsx51(Toast.Description, { css: estilos.mensaje, children: aviso.description })
        ] }),
        m.actionLabel ? /* @__PURE__ */ jsx51(DsButton, { variant: "secondary-inverse", size: "sm", onClick: m.alAccion, "data-dsdd-toast-accion": "", children: m.actionLabel }) : null,
        m.cerrable ? /* @__PURE__ */ jsx51(DsIconButton, { variant: "tertiary-inverse", size: "sm", "aria-label": m.closeLabel, onClick: m.alCerrar, "data-dsdd-toast-cerrar": "", children: /* @__PURE__ */ jsx51(Icono, { nombre: "borrar" }) }) : null
      ]
    }
  );
}
function DsToastRegion({ label = "Avisos" }) {
  const estilos = useSlotRecipe40({ key: "dsddToast" })();
  useEffect14(() => {
    regiones++;
    return () => {
      regiones--;
    };
  }, []);
  return (
    // zag fija la capa en línea con el máximo posible: se sustituye por toast.layer
    /* @__PURE__ */ jsx51(Toaster, { toaster: avisos, css: estilos.region, "aria-label": label, style: { zIndex: "var(--ds-toast-capa)" }, "data-dsdd-toast-region": "", children: (aviso) => /* @__PURE__ */ jsx51(Aviso, { aviso }) })
  );
}

// web/DsVariantSelector.jsx
import React50, { createContext as createContext12, useContext as useContext12, forwardRef as forwardRef50, useState as useState28, useId as useId21 } from "react";
import { chakra as chakra48, useSlotRecipe as useSlotRecipe41, VisuallyHidden as VisuallyHidden14, RadioGroup as RadioGroup2 } from "@chakra-ui/react";
import { Fragment as Fragment16, jsx as jsx52, jsxs as jsxs44 } from "react/jsx-runtime";
var VariantSelectorCtx = createContext12(null);
var DsVariantSelector = forwardRef50(function DsVariantSelector2(props, ref) {
  const {
    // data
    label: dataLabel,
    helperText,
    errorText,
    // config
    type = "text",
    required = false,
    // state
    invalid,
    disabled = false,
    // bindings
    value: valueProp,
    defaultValue,
    onValueChange,
    // accessibility
    "aria-label": ariaLabel,
    hint,
    // form
    name,
    children,
    "data-testid": testId,
    ...resto
  } = props;
  const [interno, setInterno] = useState28(defaultValue ?? "");
  const controlado = valueProp !== void 0;
  const valor = controlado ? valueProp : interno;
  const [intentado, setIntentado] = useState28(false);
  const conError = !disabled && (invalid ?? (intentado && required && !valor));
  const uid = useId21();
  const helperId = `vs-helper-${uid}`;
  const errorId = `vs-error-${uid}`;
  const hintId = `vs-hint-${uid}`;
  const describeParts = [
    !conError && helperText ? helperId : null,
    conError && errorText ? errorId : null,
    hint ? hintId : null
  ].filter(Boolean);
  const describeIds = describeParts.length ? describeParts.join(" ") : void 0;
  const handleValueChange = ({ value }) => {
    if (!controlado) setInterno(value);
    onValueChange?.(value);
  };
  const onItemInvalid = () => setIntentado(true);
  const estilos = useSlotRecipe41({ key: "dsddVariantSelector" })({ type });
  const etiquetaElegida = React50.useMemo(() => {
    let etiqueta = null;
    React50.Children.forEach(children, (child) => {
      if (React50.isValidElement(child) && child.props.value === valor && child.props.label) {
        etiqueta = child.props.label;
      }
    });
    return etiqueta;
  }, [children, valor]);
  const ctx = { type, estilos, onItemInvalid, conError, grupoDeshabilitado: disabled };
  return /* @__PURE__ */ jsx52(VariantSelectorCtx.Provider, { value: ctx, children: /* @__PURE__ */ jsxs44(
    RadioGroup2.Root,
    {
      ref,
      value: controlado ? valueProp ?? null : void 0,
      defaultValue: !controlado ? defaultValue ?? void 0 : void 0,
      onValueChange: handleValueChange,
      invalid: conError,
      disabled,
      required,
      orientation: "horizontal",
      name,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabel ? null : void 0,
      "aria-required": required ? true : void 0,
      "aria-describedby": describeIds,
      css: estilos.root,
      "data-testid": testId,
      "data-dsdd-variant-selector": "",
      ...resto,
      children: [
        /* @__PURE__ */ jsxs44(chakra48.div, { css: estilos.legendRow, children: [
          dataLabel && /* @__PURE__ */ jsx52(RadioGroup2.Label, { css: estilos.legend, "data-dsdd-vs-legend": "", children: dataLabel }),
          dataLabel && etiquetaElegida && /* @__PURE__ */ jsxs44(Fragment16, { children: [
            /* @__PURE__ */ jsx52(chakra48.span, { css: estilos.legend, "aria-hidden": "true", children: ":" }),
            /* @__PURE__ */ jsx52(chakra48.span, { css: estilos.value, "aria-hidden": "true", "data-dsdd-vs-value": "", children: etiquetaElegida })
          ] })
        ] }),
        /* @__PURE__ */ jsx52(chakra48.div, { css: estilos.options, "data-dsdd-vs-options": "", children }),
        !conError && helperText && /* @__PURE__ */ jsx52(chakra48.span, { id: helperId, css: estilos.helper, children: helperText }),
        conError && errorText && /* @__PURE__ */ jsx52(chakra48.span, { id: errorId, css: estilos.error, "data-dsdd-vs-error": "", children: errorText }),
        hint && /* @__PURE__ */ jsx52(chakra48.span, { id: hintId, hidden: true, children: hint })
      ]
    }
  ) });
});
function Tachado({ css }) {
  return /* @__PURE__ */ jsx52(chakra48.svg, { css, viewBox: "0 0 1 1", preserveAspectRatio: "none", "aria-hidden": "true", "data-dsdd-vs-sold-out-line": "", children: [0, 1].map((i) => /* @__PURE__ */ jsx52("line", { x1: "0", y1: "1", x2: "1", y2: "0", vectorEffect: "non-scaling-stroke" }, i)) });
}
var DsVariantSelectorOption = forwardRef50(function DsVariantSelectorOption2(props, ref) {
  const {
    value,
    label,
    swatch,
    swatchImage,
    price,
    previousPrice,
    soldOut = false,
    disabled: itemDisabled = false,
    "aria-label": itemAriaLabel,
    hint,
    "data-testid": testId,
    ...resto
  } = props;
  const ctx = useContext12(VariantSelectorCtx);
  if (!ctx) return null;
  const { type, estilos, onItemInvalid, grupoDeshabilitado } = ctx;
  const uid = useId21();
  const hintId = hint ? `vso-hint-${uid}` : void 0;
  const isDisabled = itemDisabled || soldOut;
  const tienePrecio = type === "text" && price != null;
  const esSwatch = type === "swatch";
  return /* @__PURE__ */ jsxs44(
    RadioGroup2.Item,
    {
      ref,
      value,
      disabled: isDisabled,
      css: estilos.item,
      "data-testid": testId,
      "data-dsdd-vs-item": "",
      "data-sold-out": soldOut ? grupoDeshabilitado || itemDisabled ? "disabled" : "" : void 0,
      ...resto,
      children: [
        /* @__PURE__ */ jsx52(
          RadioGroup2.ItemHiddenInput,
          {
            onInvalid: onItemInvalid,
            "aria-label": itemAriaLabel,
            "aria-labelledby": itemAriaLabel ? null : void 0,
            "aria-describedby": hintId
          }
        ),
        esSwatch ? (
          /* Muestra de color o de imagen */
          /* @__PURE__ */ jsxs44(chakra48.div, { css: estilos.swatch, "data-dsdd-vs-swatch": "", children: [
            /* @__PURE__ */ jsxs44(chakra48.div, { "aria-hidden": "true", css: estilos.swatchCircle, "data-dsdd-vs-swatch-circle": "", children: [
              /* @__PURE__ */ jsx52(
                chakra48.div,
                {
                  css: estilos.swatchFill,
                  style: {
                    // swatch gana a swatchImage; type=swatch exige uno de los dos
                    backgroundColor: swatch || void 0,
                    backgroundImage: !swatch && swatchImage ? `url(${swatchImage})` : void 0
                  },
                  "data-dsdd-vs-swatch-fill": ""
                }
              ),
              soldOut && /* @__PURE__ */ jsx52(Tachado, { css: estilos.soldOutLine })
            ] }),
            /* @__PURE__ */ jsxs44(VisuallyHidden14, { children: [
              /* @__PURE__ */ jsx52(RadioGroup2.ItemText, { children: label }),
              soldOut && ", agotada"
            ] })
          ] })
        ) : (
          /* Caja de texto */
          /* @__PURE__ */ jsx52(RadioGroup2.ItemContext, { children: (itemState) => /* @__PURE__ */ jsxs44(
            chakra48.div,
            {
              "aria-hidden": "true",
              "data-state": itemState.checked ? "checked" : "unchecked",
              "data-disabled": itemState.disabled ? "" : void 0,
              "data-invalid": itemState.invalid ? "" : void 0,
              "data-hover": itemState.hovered ? "" : void 0,
              "data-active": itemState.active ? "" : void 0,
              "data-focus-visible": itemState.focusVisible ? "" : void 0,
              css: estilos.textBox,
              "data-dsdd-vs-text-box": "",
              children: [
                /* @__PURE__ */ jsxs44(RadioGroup2.ItemText, { css: estilos.itemLabel, "data-dsdd-vs-item-label": "", children: [
                  label,
                  soldOut && /* @__PURE__ */ jsx52(VisuallyHidden14, { children: ", agotada" })
                ] }),
                tienePrecio && !soldOut && /* @__PURE__ */ jsx52(chakra48.div, { css: estilos.priceWrapper, "data-dsdd-vs-price": "", children: /* @__PURE__ */ jsx52(
                  DsPrice,
                  {
                    size: "sm",
                    variant: previousPrice != null ? "sale" : "regular",
                    value: price,
                    previousValue: previousPrice
                  }
                ) }),
                tienePrecio && soldOut && /* @__PURE__ */ jsx52(chakra48.span, { css: estilos.soldOutText, "aria-hidden": "true", "data-dsdd-vs-sold-out-text": "", children: "Agotada" }),
                soldOut && /* @__PURE__ */ jsx52(Tachado, { css: estilos.soldOutLine })
              ]
            }
          ) })
        ),
        hint && /* @__PURE__ */ jsx52(chakra48.span, { id: hintId, hidden: true, children: hint })
      ]
    }
  );
});
DsVariantSelector.Option = DsVariantSelectorOption;

// web/sistema.jsx
import React51 from "react";
import { ChakraProvider, createSystem, defaultBaseConfig, defineConfig } from "@chakra-ui/react";
import { dsddConfig } from "@coppel/dsdd/tokens/chakra";
import { jsx as jsx53 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx53(ChakraProvider, { value: dsddSystem, children });
}
export {
  DsAccordion,
  DsAlert,
  DsAnnouncementBar,
  DsAvatar,
  DsBadge,
  DsBreadcrumb,
  DsButton,
  DsCard2 as DsCard,
  DsCarousel,
  DsCheckbox,
  DsCheckboxGroup,
  DsCoachmark,
  DsCountdown,
  DsCounterBadge,
  DsDatePicker,
  DsDescriptionList,
  DsDisplay,
  DsDivider,
  DsDrawer,
  DsEmptyState,
  DsHeading,
  DsIconButton,
  DsImage,
  DsLink,
  DsListItem,
  DsModal,
  DsNumberField,
  DsPagination,
  DsPinField,
  DsPrice,
  DsProgressBar,
  DsProvider,
  DsRadioGroup,
  DsSearchField,
  DsSegmentedButton,
  DsSelect,
  DsSelectionCard,
  DsSkeleton,
  DsSlider,
  DsSpinner,
  DsStepper,
  DsSwitch,
  DsTable,
  DsTabs,
  DsTag,
  DsText,
  DsTextArea,
  DsTextField,
  DsToast,
  DsToastRegion,
  DsTooltip,
  DsVariantSelector,
  dsddSystem
};
