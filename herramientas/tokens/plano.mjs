// Plugin de Terrazzo: por cada tema del resolver, un JSON plano con el valor ya resuelto de cada token.
// Es la entrada de Style Dictionary, que no lee resolvers (decisión del plan de CDS-T115 y CDS-T116, F3).
export default function plano({ temas, carpeta = 'json' }) {
  const salida = {}
  return {
    name: 'dsdd-plano',
    async transform({ resolver }) {
      for (const tema of temas) {
        const toks = resolver.apply({ tema })
        // Terrazzo 2.11 deja sin resolver («{z-index.0}») el alias cuyo destino vale 0 (layer.base, 09/12/2026): se sigue a mano.
        const valor = (id, n = 0) => {
          const v = toks[id].$value, x = typeof v === 'string' && /^\{([^{}]+)\}$/.exec(v)
          if (!x) return v
          if (!toks[x[1]] || n > 20) throw new Error(`dsdd-plano: alias sin resolver en ${id}: ${v}`)
          return valor(x[1], n + 1)
        }
        salida[tema] = Object.fromEntries(Object.keys(toks).sort().map((id) => {
          const t = toks[id]
          // El tamaño de letra en móvil (por debajo del punto de quiebre md) viaja en las extensiones del DSDD: el JSON lo lleva
          // como `movil`, y de ahí lo toman el tema de Chakra y el CSS (CDS-T116 F5, 12/12/2026)
          const movil = t.$type === 'typography' ? t.$extensions?.['mx.coppel.dsdd']?.mobileFontSize : undefined
          return [id, { tipo: t.$type, valor: valor(id), alias: t.aliasOf ?? null, descripcion: t.$description ?? '', ...(movil ? { movil } : {}) }]
        }))
      }
    },
    async build({ outputFile }) {
      for (const tema of temas) outputFile(`${carpeta}/${tema}.json`, JSON.stringify(salida[tema], null, 2) + '\n')
    },
  }
}
