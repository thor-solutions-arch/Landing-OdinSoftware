# Drive Front

Frontend de catalogo ecommerce construido con React, TypeScript y Vite. La app muestra un catalogo de colchones para la marca DormirCo, con hero, header, buscador visual, drawer de filtros, ordenamiento y tarjetas de producto.

> La carpeta `example/` se omite en esta documentacion porque contiene material de ejemplo y no forma parte del proyecto principal.

## Stack

- React 18
- TypeScript
- Vite
- CSS plano por componente
- ESLint
- Prettier
- Vitest y Testing Library

## Requisitos

- Node.js compatible con Vite y React 18
- npm

## Instalacion

```bash
npm install
```

## Scripts

```bash
npm run dev
```

Inicia el servidor de desarrollo de Vite.

```bash
npm run build
```

Genera la version de produccion.

```bash
npm run preview
```

Sirve localmente el build de produccion.

```bash
npm run lint
```

Ejecuta ESLint sobre `src`.

```bash
npm run format
```

Formatea el proyecto con Prettier.

```bash
npm run test
```

Ejecuta la suite de tests con Vitest.

## Estructura principal

```text
src/
  components/
    FilterSidebar.tsx
    PageHero.tsx
    ProductCard.tsx
    ProductCatalog.tsx
    SiteHeader.tsx
  context/
    AppContext.tsx
  data/
    products.ts
  styles/
    global.css
  App.tsx
  main.tsx
  types.ts
```

## Arquitectura de la app

`src/main.tsx` monta la aplicacion dentro de `React.StrictMode`.

`src/App.tsx` compone la pantalla principal y envuelve todo con `AppProvider`, que centraliza el estado compartido.

`src/context/AppContext.tsx` administra:

- filtros activos
- ordenamiento seleccionado
- apertura/cierre del drawer de filtros
- estado inicial del carrito

`src/data/products.ts` contiene los datos mock de productos y las opciones usadas por la UI: categorias, firmeza, tamanos, rangos de precio y criterios de ordenamiento.

## Componentes

- `SiteHeader`: cabecera de la tienda con logo, campo de busqueda visual, favoritos y carrito.
- `PageHero`: bloque principal de presentacion del catalogo.
- `FilterSidebar`: drawer lateral para aplicar filtros por categoria, firmeza, tamano y rango de precio.
- `ProductCatalog`: aplica filtros y ordenamiento sobre los productos, muestra conteo de resultados, chips de filtros activos y grilla de tarjetas.
- `ProductCard`: tarjeta de producto con badge, descripcion, atributos destacados, precio, descuento y boton de agregar.

## Modelo de datos

Los productos implementan la interfaz `Product` definida en `src/types.ts`.

Campos principales:

- `id`, `name`, `slug`
- `category`
- `price`, `originalPrice`
- `rating`, `reviewCount`
- `badge`
- `tags`, `firmness`, `sizes`, `features`
- `thumbnail`
- `description`

El estado global usa `FilterState` y `AppState`, tambien definidos en `src/types.ts`.

## Filtros y ordenamiento

El catalogo permite filtrar por:

- categoria
- firmeza
- tamano
- rango de precio
- texto de busqueda, previsto en el estado global

El ordenamiento disponible es:

- relevancia
- precio menor a mayor
- precio mayor a menor
- mejor valorado
- mas nuevo

## Estado actual

La aplicacion esta enfocada en la experiencia de catalogo. Algunas piezas de UI estan preparadas pero todavia no conectadas por completo:

- el buscador del header no actualiza el estado de filtros
- los chips de filtros activos muestran el estado, pero sus botones de quitar no aplican cambios
- el boton `Agregar` registra el producto en consola y deja pendiente la implementacion real del carrito
- las imagenes de producto usan placeholder cuando `thumbnail` es `null`

## Convenciones

- Los componentes viven en `src/components`.
- Cada componente visual tiene su archivo `.css` junto al `.tsx`.
- Los tipos compartidos viven en `src/types.ts`.
- Los datos mock y opciones de filtros viven en `src/data/products.ts`.
- Los exports publicos de componentes se agrupan en `src/components/index.ts`.
