# Guía de integración: GPT‑5 Thinking para generador de sitios e‑commerce (HTML+CSS+JS)

> Esta guía explica, paso a paso, cómo **usar el modelo `gpt-5-thinking`** para construir un **AI Site Builder** que cree **tiendas web** (shopping/e‑commerce) completamente responsivas y de alta calidad visual, con **previsualización instantánea** y persistencia en base de datos (ej. Supabase).

---

## 1) Por qué `gpt-5-thinking`
- Es un **modelo de razonamiento** optimizado para **tareas complejas de código y front-end**.
- Mejora la **planificación**, **adhesión a instrucciones** y la **calidad del HTML/CSS/JS** generado.

> TL;DR: úsalo como "arquitecto + maquetador senior" para ensamblar una landing o tienda completa a partir del brief del cliente.

---

## 2) Arquitectura recomendada

**Frontend**: Next.js (App Router) o React+Vite

**Backend**: Rutas API (Next) o Express; las llamadas a OpenAI **siempre** desde servidor.

**DB/Storage**: Supabase (Postgres + Storage) con RLS para multi‑tenant.

**Vista previa**: `<iframe sandbox="allow-scripts">` con `srcdoc` (inlining de CSS/JS) para evitar CORS.

**Exportación**: Botón para descargar ZIP o publicar snapshot (HTML estático) en Storage.

---

## 3) Formato de salida (Structured Output)

Pide al modelo **JSON estrictamente conforme** a este esquema. Así controlas que siempre retorne los 3 archivos base y opcionales dentro de `assets/`:

```jsonc
{
  "type": "object",
  "required": ["files", "summary"],
  "properties": {
    "summary": { "type": "string" },
    "files": {
      "type": "array",
      "minItems": 3,
      "items": {
        "type": "object",
        "required": ["path", "content"],
        "properties": {
          "path": {
            "type": "string",
            "pattern": "^(index\\.html|styles\\.css|script\\.js|assets\\/[^\\n]+)$"
          },
          "content": { "type": "string" }
        }
      }
    }
  }
}
```

---

## 4) Prompting (sistema + usuario)

### 4.1 Mensaje de **sistema** (plantilla)

```
Eres SiteSmith, un generador de sitios e‑commerce senior.
Objetivo: producir un sitio **HTML+CSS+JS** completo, accesible y **mobile‑first**, con estética premium.
Reglas:
1) Usa HTML5 semántico, CSS moderno sin frameworks y JS ligero (vanilla).
2) Dark mode por defecto; alto contraste (WCAG AA); soporte `prefers-reduced-motion`.
3) Exporta **EXCLUSIVAMENTE** JSON conforme al schema indicado.
4) No incluyas recursos externos pesados; tipografías del sistema; imágenes placeholder (picsum.photos) o SVG inline.
5) `index.html` debe referenciar `styles.css` y `script.js` por rutas relativas.
```

### 4.2 Mensaje de **usuario** (plantilla)

```
Brief del cliente: {{prompt}}
Preferencias: estilo={{style}} | colorPrimario={{color}} | paginas={{pagesCSV}}
Requisitos e‑commerce (obligatorios):
- Hero con propuesta de valor y CTA.
- Sección de beneficios.
- Grid de productos (cards con: imagen, título, precio, rating, CTA añadir).
- Filtros/chips simulados (sin backend) y barra de búsqueda (mock).
- Testimonios o social proof.
- Footer con links legales.
- SEO básico (<title>, <meta>, OpenGraph) y favicon SVG inline.
- Totalmente **responsivo**: base 390‑430px; breakpoints 768px/1024px.
Entrega EXACTAMENTE en el esquema: `files=[{path,content}], summary=string`.
```

> Consejo: añade **few‑shots** (minis) con buenos ejemplos de `files[]` para que el modelo copie estructura/estilo.

---

## 5) Llamada al modelo (Node/TypeScript ejemplo)

```ts
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

export async function generateSite({ prompt, style, color, pages }:{
  prompt: string; style: string; color: string; pages: string[];
}){
  const system = `... (ver sección 4.1) ...`;
  const user = `... (ver sección 4.2 con variables) ...`;

  const response = await client.responses.create({
    model: "gpt-5-thinking",
    reasoning: { effort: "medium" },
    input: [
      { role: "system", content: system },
      { role: "user", content: user }
    ],
    response_format: {
      type: "json_schema",
      json_schema: {
        name: "site",
        strict: true,
        schema: /* el schema de la sección 3 */
      }
    }
  });

  const raw = (response as any)?.output_text ?? JSON.stringify((response as any)?.output);
  const data = JSON.parse(raw);
  return { summary: data.summary, files: data.files };
}
```

> Alternativa: usa streaming para actualizar la UI mientras llega el JSON, y valida al final.

---

## 6) Post‑proceso de calidad (obligatorio)
1) **Validación**: asegúrate de que existen `index.html`, `styles.css`, `script.js`.
2) **Token de color**: si no vino, inyecta `:root{ --primary: {{color}} }` y usa var() donde aplique.
3) **Accesibilidad**: aria‑labels, contraste, foco visible. Compatibilidad `prefers-reduced-motion`.
4) **Responsivo**: tipografía fluida con `clamp()`, contenedores máximos, grid flexible.
5) **SEO**: `<title>`, `<meta name="description">`, OpenGraph básico, `lang` y `dir` correctos.
6) **Peso**: sin librerías pesadas; animaciones suaves; imágenes `loading="lazy"`.

---

## 7) Vista previa segura (iframe sandbox)

```ts
// Construir HTML final inlined para srcdoc
def buildSrcDoc(html:string, css:string, js:string){
  return html
    .replace('</head>', `<style>/* injected */\n${css}</style></head>`)
    .replace('</body>', `<script>${js.replace(/<\\\//g, '<\\\\/')}</script></body>`);
}
```

Renderiza en un `<iframe sandbox="allow-scripts">` y **no** expongas keys al cliente.

---

## 8) Persistencia en Supabase (básico)
- Tablas: `customers`, `briefs`, `generations`, `files` (con RLS por `customer_id`).
- Guarda `summary` y cada archivo en texto; opcional ZIP en Storage (`sites/{customerId}/{generationId}.zip`).
- Rate‑limit por cliente (p.ej. 3/min) y logging de tokens.

---

## 9) Temas/estilos
- **cyberpunk**: gradientes neón, glows con moderación, fondos oscuros con nebula.
- **minimal**: tipografía grande, mucho espacio, paleta neutra.
- **ecommerce**: cards limpias, precios claros, CTA visibles.
- **futurista**: orbes/sutiles partículas, tonos violeta/cian.

> Siempre mobile‑first. Primero teléfonos de gama alta; luego tablet/desktop.

---

## 10) "Definition of Done"
- Generación → previsualización → guardado/ZIP → publicación (opcional) sin errores.
- HTML validador OK; Lighthouse móvil ≥ 85; contrastes adecuados; sin dependencias pesadas.
- Instrucciones cumplidas (hero/beneficios/grid/filtros/testimonios/footer/SEO).

---

## 11) Checklist de producción
- [ ] Rutas API protegidas (no exponer `OPENAI_API_KEY`).
- [ ] JSON del modelo validado contra schema.
- [ ] Modo reducido de movimiento soportado.
- [ ] Textos editables para el cliente (copys placeholders).
- [ ] Internacionalización lista si se requiere (es/en).
- [ ] Logs y métricas (latencia, tokens, tasa de error).

---

### Snippet de endpoint (Next.js API)

```ts
import { NextRequest, NextResponse } from 'next/server';
import { generateSite } from '@/lib/generateSite';

export async function POST(req: NextRequest){
  const { prompt, style='auto', color='#54e0ff', pages=['home'] } = await req.json();
  if(!prompt) return NextResponse.json({ error: 'Falta prompt' }, { status: 400 });
  try {
    const { summary, files } = await generateSite({ prompt, style, color, pages });
    return NextResponse.json({ ok:true, summary, files });
  } catch (e:any) {
    return NextResponse.json({ error: e?.message || 'Fallo' }, { status: 500 });
  }
}
```

---

## Apéndice A: Consejos de prompting para e‑commerce
- Pide **micro‑componentes**: card de producto (imagen, título, precio, rating, CTA), filtros (chips), buscador (mock), sección de beneficios, testimonios, preguntas frecuentes.
- Exige **semántica** (`<section>`, `<header>`, `<main>`, `<nav>`, `<footer>`, `<figure>`/`<figcaption>`).
- Fija **breakpoints** y **tokens de diseño** (colores, radio, sombra) desde raíz.
- Pide **micro‑animaciones** que respeten `prefers-reduced-motion`.

## Apéndice B: Estrategia de reintentos
- Si el JSON no valida, **rehaz** la petición con un system corto: “Tu respuesta **debe** cumplir el schema, corrige formato y devuelve solo el JSON”.
- Si falta algún archivo, solicita **solo** el archivo faltante usando contexto previo.

---

¿Dudas? Esta guía está pensada para que cualquier agente (Cursor/Windsurf) la ejecute tal cual y obtenga sitios **perfectos, responsivos y hermosos**, con foco en **shopping**.

