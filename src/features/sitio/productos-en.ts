import type { Idioma } from "@/config/idioma";
import { PRODUCTOS, type Categoria, type Fila, type Organoleptica, type Producto } from "./productos";

/**
 * El catálogo en inglés. Los datos viven una sola vez, en productos.ts: aquí
 * solo se traducen las palabras y se cambia la coma decimal por punto, para que
 * una ficha nunca diga un número distinto según el idioma. Un texto del catálogo
 * que no esté en la lista detiene el build: no sale español en la página inglesa.
 */
const TEXTOS: Record<string, string> = {
  // Nombres
  "Azúcar Crudo": "Raw Sugar",
  "Azúcar Blanco": "White Sugar",
  "Azúcar Blanco E-150": "White Sugar E-150",
  "Azúcar Refinado Nacional": "Refined Sugar, Domestic",
  "Azúcar Refinado Exportación": "Refined Sugar, Export",
  "Azúcar Refino 35 UI": "Refined Sugar 35 IU",
  "Alcohol Etílico Neutro": "Neutral Ethyl Alcohol",
  "Alcohol Etílico Anhidro": "Anhydrous Ethyl Alcohol",
  Miel: "Molasses",
  "Azúcar blanco plantación · Azúcar blanco directo": "Plantation white sugar · Direct white sugar",
  "Azúcar blanco especial": "Special white sugar",
  "Azúcar refino de consumo nacional": "Refined sugar for domestic consumption",
  "Alcohol · Etanol · Etil alcohol · REN": "Alcohol · Ethanol · Ethyl alcohol · REN",
  "Miel de purga · Miel final · Miel C · Melaza": "Blackstrap molasses · Final molasses · C molasses",

  // Descripciones
  "Cristales que conservan la película de miel de la caña, con aroma y sabor a melaza. Se despacha a granel.":
    "Crystals that keep their film of cane molasses, with its aroma and flavor. Shipped in bulk.",
  "Azúcar blanco de plantación, producido directamente en el ingenio a partir del jugo de caña sulfitado y clarificado.":
    "Plantation white sugar, produced directly at the mill from sulfited and clarified cane juice.",
  "Azúcar blanco especial de bajo color, con control de turbidez, floc alcohólico, puntos negros y partículas magnetizables.":
    "Special low-color white sugar, controlled for turbidity, alcohol floc, black specks and magnetic particles.",
  "Azúcar refino para el consumo nacional, de 99,7 °Z de polarización y color máximo de 70 UI.":
    "Refined sugar for the domestic market, with 99.7 °Z polarization and a maximum color of 70 IU.",
  "Azúcar refino con calidad de exportación: 99,7 °Z de polarización y color máximo de 45 UI.":
    "Export-grade refined sugar: 99.7 °Z polarization and a maximum color of 45 IU.",
  "Nuestro azúcar refino de menor color: máximo 35 UI, con 99,7 °Z de polarización.":
    "Our lowest-color refined sugar: 35 IU maximum, with 99.7 °Z polarization.",
  "Alcohol de nuestra destilería con fortaleza mínima de 96,1 °GL, apto para bebidas. Se despacha a granel en cisternas.":
    "Alcohol from our own distillery with a minimum strength of 96.1 °GL, suitable for beverages. Shipped in bulk by tanker truck.",
  "Alcohol deshidratado en nuestra destilería con etilenglicol: contenido alcohólico mínimo de 99,84 % v/v y humedad máxima de 0,18 %.":
    "Alcohol dehydrated at our distillery with ethylene glycol: minimum alcohol content of 99.84% v/v and maximum moisture of 0.18%.",
  "La miel final que queda al agotar las mieles en la fabricación del azúcar. Se usa en la alimentación de ganado y como materia prima para producir alcohol.":
    "The final molasses left once no more sugar can be extracted. It is used as cattle feed and as a raw material for producing alcohol.",

  // Etiquetas y destacados
  "Polarización 97,5 °Z": "Polarization 97.5 °Z",
  "Polarización 99,5 °Z": "Polarization 99.5 °Z",
  "Color máx. 300 UI": "Max. color 300 IU",
  "Color máx. 150 UI": "Max. color 150 IU",
  "Color máx. 70 UI": "Max. color 70 IU",
  "Color máx. 45 UI": "Max. color 45 IU",
  "Color máx. 35 UI": "Max. color 35 IU",
  "Baja turbidez": "Low turbidity",
  "Consumo nacional": "Domestic market",
  Exportación: "Export",
  "Menor color": "Lowest color",
  "99,84 % v/v": "99.84% v/v",
  "Mín. 79,5 °Brix": "Min. 79.5 °Brix",
  "A granel": "In bulk",
  "Polarización mínima": "Minimum polarization",
  "Color máximo": "Maximum color",
  "Humedad máxima": "Maximum moisture",
  "Despacho desde el silo de azúcar": "Shipped from the sugar silo",
  "Sacos de polipropileno": "Polypropylene bags",
  "Sacos o big bags de 1.000 kg": "Bags, or 1,000 kg big bags",
  "Fortaleza alcohólica mínima": "Minimum alcoholic strength",
  Incoloro: "Colorless",
  "A levemente coloreado": "To slightly colored",
  "Despacho en cisternas": "Shipped by tanker truck",
  "Capacidad de almacenamiento": "Storage capacity",
  "Contenido alcohólico mínimo": "Minimum alcohol content",
  "Sólidos solubles mínimos": "Minimum soluble solids",
  "Azúcares reductores totales mínimos": "Minimum total reducing sugars",
  Café: "Brown",
  "Oscuro, muy viscoso": "Dark, very viscous",

  // Propiedades organolépticas
  "Sólida granular": "Granular solid",
  "Aroma característico del azúcar": "Characteristic aroma of sugar",
  "Dulce característico": "Characteristic sweetness",
  "Sólido cristalino color blanco": "White crystalline solid",
  "Sólido cristalino": "Crystalline solid",
  "Aroma característico de azúcar y melaza": "Characteristic aroma of sugar and molasses",
  "Dulce característico con sabor a melaza": "Characteristic sweetness with a molasses flavor",
  "Incoloro a levemente coloreado": "Colorless to slightly colored",
  "Característico del alcohol etílico": "Characteristic of ethyl alcohol",
  "Alcohólico astringente": "Alcoholic, astringent",
  "Café oscuro": "Dark brown",
  "A tapa de dulce": "Like unrefined cane sugar (tapa de dulce)",
  "Dulce amargo": "Bittersweet",
  "Líquido muy viscoso": "Very viscous liquid",

  // Tablas
  "Especificaciones técnicas": "Technical specifications",
  "Especificaciones microbiológicas": "Microbiological specifications",
  "Metales pesados": "Heavy metals",
  "Mínimo una vez por año": "At least once a year",
  "Mínimo una vez por día de producción": "At least once per production day",
  Polarización: "Polarization",
  Humedad: "Moisture",
  Color: "Color",
  Cenizas: "Ash",
  "Cenizas (conductividad)": "Ash (conductivity)",
  "Materia insoluble": "Insoluble matter",
  "Materia insoluble (gooch)": "Insoluble matter (Gooch)",
  Sulfitos: "Sulfites",
  Granulometría: "Grain size",
  "Factor de seguridad": "Safety factor",
  Dextranas: "Dextran",
  "Bacteria mesofílica": "Mesophilic bacteria",
  Moho: "Mold",
  Levaduras: "Yeast",
  Plomo: "Lead",
  Arsénico: "Arsenic",
  Cobre: "Copper",
  "Puntos negros": "Black specks",
  "Partículas magnetizables": "Magnetic particles",
  Turbidez: "Turbidity",
  "Potencial de floc (floc alcohólico)": "Floc potential (alcohol floc)",
  "Fortaleza alcohólica": "Alcoholic strength",
  "Acidez como ácido acético": "Acidity as acetic acid",
  "Aldehídos como acetaldehído": "Aldehydes as acetaldehyde",
  Metanol: "Methanol",
  Ésteres: "Esters",
  Fusel: "Fusel oil",
  Furfural: "Furfural",
  "Tiempo de permanganato": "Permanganate time",
  "Residuo seco": "Dry residue",
  "Contenido alcohólico": "Alcohol content",
  "Contenido de etanol (pureza)": "Ethanol content (purity)",
  Densidad: "Density",
  "Contenido de humedad": "Moisture content",
  "Residuo no volátil": "Non-volatile residue",
  Nitrógeno: "Nitrogen",
  Cloro: "Chlorine",
  Azufre: "Sulfur",
  Fósforo: "Phosphorus",
  Hierro: "Iron",
  "Ésteres como acetato de etilo": "Esters as ethyl acetate",
  "Alcoholes de alto peso": "Higher alcohols",
  Acetona: "Acetone",
  "Número de neutralización (KOH)": "Neutralization number (KOH)",
  "Grados Brix": "Degrees Brix",
  "Azúcares reductores totales": "Total reducing sugars",
  Estándar: "Standard",
  Negativo: "Negative",
  "No contiene": "None",

  // Notas, presentación y granel
  Alérgenos: "Allergens",
  "No contiene.": "None.",
  "Declaración del ingenio de que no contiene. No se utilizan organismos genéticamente modificados.":
    "Declared allergen-free by the mill. No genetically modified organisms are used.",
  Plaguicidas: "Pesticides",
  "Una vez al año. Pesticidas totales: menos de 5 µg/kg.":
    "Once a year. Total pesticides: less than 5 µg/kg.",
  Trazabilidad: "Traceability",
  "Número de trazabilidad en cada unidad de empaque.": "Traceability number on every packaging unit.",
  "Certificado de calidad": "Certificate of quality",
  "Con cada entrega.": "With every delivery.",
  "Sacos de polipropileno con liner interno de polietileno, de 50 kg.":
    "50 kg polypropylene bags with a polyethylene inner liner.",
  "Big bags de polipropileno con liner interno de polietileno, de 1.000 kg.":
    "1,000 kg polypropylene big bags with a polyethylene inner liner.",
  "Empaque libre de humedad, suciedad, manchas o plagas.":
    "Packaging free of moisture, dirt, stains and pests.",
  "Se despacha a granel en transportes adecuados para tal fin.":
    "Shipped in bulk in vehicles suited to the purpose.",
  "Se despacha a granel en cisternas, en transportes adecuados para tal fin.":
    "Shipped in bulk by tanker truck, in vehicles suited to the purpose.",
  "Tanques de almacenamiento CATSA": "CATSA storage tanks",
  "Tanque N.º 105 · Punta Morales": "Tank No. 105 · Punta Morales",
  "Tanque N.º 107 · Punta Morales": "Tank No. 107 · Punta Morales",
  "Tanque N.º 109 · Punta Morales": "Tank No. 109 · Punta Morales",
};

/** Unidades y métodos: solo las palabras; lo demás (mg/kg, ASTM…) es igual. */
const UNIDADES: [RegExp, string][] = [
  [/\bUI\b/, "IU"],
  [/UFC/, "CFU"],
  [/retenido malla N\.º/, "retained on mesh No."],
  [/retención malla/, "retained on mesh"],
  [/Absorbancia a/, "Absorbance at"],
  [/Minutos/, "Minutes"],
  [/Tabla/, "Table"],
  [/método/, "method"],
];

/** "5.000" → "5,000" y "0,10" → "0.10". */
const numero = (s: string) =>
  s.replace(/(\d)([.,])(?=\d)/g, (_, d, signo) => d + (signo === "," ? "." : ","));

// "AOAC Tabla 913.02" y "EEC 1238-92" son códigos: en un método no se tocan los números.
const palabras = (s: string) => UNIDADES.reduce((texto, [es, en]) => texto.replace(es, en), s);
const unidad = (s: string) => numero(palabras(s));

const esNumero = (s: string) => !/[a-záéíóúñ]{2,}/i.test(s);

function texto(s: string): string {
  const en = TEXTOS[s];
  if (en) return en;
  if (esNumero(s) || /^[\d.,]+ (kg|°\w+)$/.test(s)) return numero(s);
  throw new Error(`Falta la traducción al inglés en productos-en.ts: "${s}"`);
}

const fila = (f: Fila): Fila => ({
  descripcion: texto(f.descripcion),
  unidad: unidad(f.unidad),
  minimo: f.minimo && numero(f.minimo),
  maximo: f.maximo && numero(f.maximo),
  texto: f.texto && texto(f.texto),
  metodo: f.metodo && palabras(f.metodo),
});

function traducir(p: Producto): Producto {
  const { ficha } = p;
  return {
    ...p,
    nombre: texto(p.nombre),
    otrosNombres: p.otrosNombres && texto(p.otrosNombres),
    descripcion: texto(p.descripcion),
    etiquetas: p.etiquetas.map(texto),
    ficha: ficha && {
      organolepticas: ficha.organolepticas.map((o) => ({ ...o, valor: texto(o.valor) })),
      destacados: ficha.destacados.map((d) => ({
        valor: texto(d.valor),
        unidad: d.unidad && unidad(d.unidad),
        texto: texto(d.texto),
      })),
      tablas: ficha.tablas.map((t) => ({
        titulo: texto(t.titulo),
        frecuencia: t.frecuencia && texto(t.frecuencia),
        filas: t.filas.map(fila),
      })),
      notas: ficha.notas?.map((n) => ({ titulo: texto(n.titulo), texto: texto(n.texto) })),
      presentacion: ficha.presentacion.map(texto),
      granel: ficha.granel && {
        cisterna: numero(ficha.granel.cisterna),
        tanques: ficha.granel.tanques.map((t) => ({
          millones: numero(t.millones),
          nombre: texto(t.nombre),
        })),
        almacenamientoTotal: numero(ficha.granel.almacenamientoTotal),
      },
    },
  };
}

/**
 * Los productos en el idioma de la página. `slug`, `categoria` y el nombre de
 * cada propiedad organoléptica no cambian: son las anclas, la dirección de la
 * ficha y la clave del ícono. Lo que se lee sale de CATEGORIAS y PROPIEDADES.
 */
export const productosEn = (idioma: Idioma): Producto[] =>
  idioma === "en" ? PRODUCTOS.map(traducir) : PRODUCTOS;

export const CATEGORIAS: Record<Categoria, Record<Idioma, string>> = {
  Azúcares: { es: "Azúcares", en: "Sugars" },
  Alcoholes: { es: "Alcoholes", en: "Alcohols" },
  Miel: { es: "Miel", en: "Molasses" },
};

export const PROPIEDADES: Record<Organoleptica["nombre"], Record<Idioma, string>> = {
  Color: { es: "Color", en: "Color" },
  Olor: { es: "Olor", en: "Odor" },
  Sabor: { es: "Sabor", en: "Taste" },
  Textura: { es: "Textura", en: "Texture" },
  Apariencia: { es: "Apariencia", en: "Appearance" },
};
