# LAB9-Imagen1: Refactorización con Web Components

Este proyecto consiste en la refactorización de un afiche institucional de la Universidad de Costa Rica (UCR) utilizando una arquitectura moderna basada en **Web Components puros**.

## ¿Qué hace el proyecto?
El proyecto muestra un afiche vertical interactivo con animaciones, diseñado para transmitir un mensaje de respeto y acompañamiento. La refactorización permite que cada parte del afiche sea un componente independiente, reutilizable y fácil de personalizar mediante atributos y CSS.

## Conceptos Técnicos Implementados

### 1. Web Components
Son un conjunto de APIs que permiten crear etiquetas HTML personalizadas (**Custom Elements**) con su propia lógica y estilos encapsulados.
- **Ejemplo**: `<ucr-poster>`, `<poster-title>`, etc.

### 2. Shadow DOM
Se utiliza para encapsular los estilos y la estructura del componente, evitando que el CSS global afecte al componente y viceversa.
- **Dónde se usa**: Todos los componentes extienden de `base-component.js` y activan el Shadow DOM en el constructor.

### 3. Slots (Espacios)
Permiten inyectar contenido desde el DOM principal hacia lugares específicos dentro del Shadow DOM de un componente.
- **Dónde se usan**: El componente `<ucr-poster>` organiza el contenido usando `slot="title"`, `slot="message"`, `slot="qr"`, `slot="person"` y `slot="footer"`.

### 4. Variables CSS
Permiten definir tokens de diseño que pueden ser consumidos dentro del Shadow DOM y modificados desde el exterior.
- **Dónde se usan**: En `styles.css` se definen variables en el selector `ucr-poster` para controlar colores y dimensiones de forma centralizada.

### 5. CSS Scoping
Utilizamos el selector `:host` dentro de cada componente para aplicar estilos a la propia etiqueta del Custom Element, asegurando que los estilos internos no se "filtren" al resto de la página.

### 6. CSS Parts
Permiten exponer elementos internos específicos del Shadow DOM para que puedan ser estilizados desde el CSS global sin romper la encapsulación.
- **Dónde se usan**: Se han agregado atributos `part` en elementos clave (poster, title, qr, etc.) para permitir su edición mediante `::part()`.

## Cómo personalizar el afiche rápido

### Cambiar Textos (Atributos Reactivos)
Simplemente modifica los atributos en el `index.html`:
```html
<poster-title titulo-linea-1="NUEVO TEXTO" signo="?"></poster-title>
```

### Cambiar Imágenes
Utiliza los atributos de ruta correspondientes:
```html
<poster-person persona-src="Imagenes/nueva-persona.png"></poster-person>
```

### Cambiar Colores y Tamaño
Modifica las variables CSS en el archivo `styles.css`:
```css
ucr-poster {
  --poster-blue: #00457d;
  --poster-bg-1: #ffffff;
  --poster-width: 400px;
}
```

## Estructura de Archivos
- `index.html`: Estructura HTML limpia y semántica.
- `main.js`: Punto de entrada que importa todos los componentes.
- `styles.css`: Estilos globales y personalización externa.
- `components/`:
  - `base-component.js`: Lógica base para renderizado y Shadow DOM.
  - `ucr-poster.js`: Componente raíz que orquesta los slots.
  - `poster-title.js`: Maneja los títulos de tres líneas.
  - `poster-message.js`: Frases y resaltados centrales.
  - `poster-qr.js`: Sección interactiva del código QR.
  - `poster-person.js`: Imagen principal de la persona.
  - `poster-logo.js`: Logo institucional de la UCR.
  - `poster-layout.js`: Define el contenedor, fondo y bordes.
  - `poster-footer.js`: Envoltura para el pie del afiche.

## Cómo abrir el proyecto
1. Abre una terminal en la carpeta raíz del proyecto.
2. Ejecuta el siguiente comando para levantar un servidor local:
   ```bash
   npx serve .
   ```
3. Abre el navegador en la dirección que indique la terminal (usualmente `http://localhost:3000`).

Esto es necesario para que los módulos de JavaScript (`import/export`) funcionen correctamente debido a las políticas de seguridad (CORS) de los navegadores modernos.
