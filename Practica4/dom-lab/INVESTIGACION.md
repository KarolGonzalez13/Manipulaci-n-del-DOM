# Documento de Investigación - Práctica 4: Manipulación del DOM

**Autor:** Estudiante  
**Fecha:** 6 de marzo de 2026  
**Asignatura:** Desarrollo Web  
**Tema:** Calendario de Actividades de Playa

---

## 0) Preparación del laboratorio

### ¿Qué es DOM y por qué se manipula con JavaScript?

El **DOM (Modelo de Objetos del Documento)** es una interfaz de programación que representa la estructura jerárquica de un documento HTML como un árbol de objetos. Cada elemento HTML se convierte en un nodo que puede ser accedido y modificado mediante JavaScript. Se manipula con JavaScript porque permite crear experiencias interactivas dinámicas: cambiar contenido, estilos y estructura en tiempo real sin recargar la página, mejorando la experiencia del usuario y la funcionalidad de las aplicaciones web modernas.

**Fuentes:**
- MDN Web Docs - DOM: https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model
- WHATWG DOM Standard: https://dom.spec.whatwg.org/

---

## 1) Parte A — Leer y actualizar contenido/atributos

### 1. Diferencia entre `textContent` e `innerHTML`

| Propiedad | Descripción | Caso de uso |
|-----------|-----------|-----------|
| **textContent** | Lee/escribe solo el texto plano de un elemento, ignora las etiquetas HTML | Insertar texto seguro sin riesgo de inyección |
| **innerHTML** | Lee/escribe HTML completo, incluyendo etiquetas y estructura | Cuando necesitas insertar HTML estructurado |

**Ejemplo práctico:**
```javascript
const div = document.querySelector("div");
div.innerHTML = "<strong>Hola</strong>"; // Crea una etiqueta
div.textContent = "<strong>Hola</strong>"; // Muestra: <strong>Hola</strong>
```

**Implicaciones de seguridad:** `innerHTML` puede permitir ataques XSS si no se validan los datos. `textContent` es más seguro.

**Fuentes:**
- MDN textContent: https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent
- MDN innerHTML: https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML

---

### 2. ¿Qué hace `classList.toggle()`?

`classList.toggle()` es un método que **alterna** (añade/quita) una clase CSS de un elemento. Si la clase existe, la elimina; si no existe, la añade.

**Sintaxis:**
```javascript
elemento.classList.toggle("nombre-clase");
```

**Métodos relacionados:**
- `.add()`: Añade una clase
- `.remove()`: Elimina una clase
- `.contains()`: Verifica si tiene una clase
- `.toggle()`: Alterna entre añadir y quitar

**Ventaja:** Es muy útil para efectos interactivos como mostrar/ocultar, destacar/desmarcar, sin manipular estilos inline.

**Fuentes:**
- MDN classList: https://developer.mozilla.org/en-US/docs/Web/API/Element/classList

---

### 3. ¿Qué es `dataset` y para qué sirve?

`dataset` es una propiedad que permite acceder a atributos de datos HTML (`data-*`) de manera fácil mediante JavaScript. Convierte `data-` atributos en propiedades accesibles.

**Ejemplo:**
```html
<article data-id="A-1001" data-autor="Juan">...</article>
```

```javascript
const article = document.querySelector("article");
console.log(article.dataset.id);     // "A-1001"
console.log(article.dataset.autor);  // "Juan"
```

**Ventajas:**
- Permite almacenar metadatos en el HTML
- No contamina atributos HTML estándar
- Acceso limpio desde JavaScript
- Útil para identificar elementos únicamente

**Fuentes:**
- MDN dataset: https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset

---

## 2) Parte B — Agregar y eliminar elementos del DOM

### 1. Diferencia entre `append`, `prepend`, `appendChild`

| Método | Descripción | Retorno |
|--------|-----------|---------|
| **append()** | Añade elemento al final de los hijos | `undefined` |
| **prepend()** | Añade elemento al inicio de los hijos | `undefined` |
| **appendChild()** | Añade elemento al final (método antiguo) | El nodo añadido |

**Ejemplo comparativo:**
```javascript
const lista = document.querySelector("ul");
const item = document.createElement("li");
item.textContent = "Elemento";

lista.prepend(item);    // Al inicio
lista.append(item);     // Al final
lista.appendChild(item); // Al final (alternativa antigua)
```

**Diferencia de compatibilidad:** `append()` y `prepend()` son más modernas (ES2015+), `appendChild()` funciona en navegadores muy antiguos pero es menos flexible.

**Fuentes:**
- MDN append: https://developer.mozilla.org/en-US/docs/Web/API/Element/append
- MDN appendChild: https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild

---

### 2. ¿Qué es "delegación de eventos" y por qué mejora rendimiento?

La **delegación de eventos** es una técnica donde colocas un único evento listener en un elemento padre, que captura eventos de todos sus elementos hijos actuales y futuros.

**Sin delegación (ineficiente):**
```javascript
document.querySelectorAll(".item button").forEach(btn => {
  btn.addEventListener("click", handler); // Un listener por botón
});
```

**Con delegación (eficiente):**
```javascript
lista.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (btn) handler(btn);
});
```

**Beneficios:**
- **Mejor rendimiento:** 1 listener en lugar de 100+
- **Elementos dinámicos:** Los botones añadidos después funcionan automáticamente
- **Menos memoria:** Reduce el consumo de memoria
- **Código limpio:** Lógica centralizada

**Cuándo usar:**
- Listas dinámicas
- Tablas con filas que se agregan/eliminan
- Cualquier colección de elementos similares

**Fuentes:**
- MDN Event bubbling/delegation: https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events

---

## 3) Parte C — Investigación aplicada

### Opción implementada: Búsqueda local + Persistencia con localStorage

Se han implementado **dos mejoras** a la aplicación:

#### A) Búsqueda local con filtrado en tiempo real

Se agregó un input de búsqueda que filtra la lista de noticias según el título o etiqueta ingresada.

**Implementación:**
```javascript
inpBuscar.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase().trim();
  document.querySelectorAll(".item").forEach((item) => {
    const titulo = item.querySelector(".item__title").textContent.toLowerCase();
    const tag = item.querySelector(".pill").textContent.toLowerCase();
    
    if (titulo.includes(searchTerm) || tag.includes(searchTerm)) {
      item.classList.remove("oculto");
    } else {
      item.classList.add("oculto");
    }
  });
});
```

**Ventajas:**
- Búsqueda instantánea sin recargar
- Funciona tanto con títulos como con etiquetas
- Experiencia de usuario fluida

---

#### B) Persistencia con localStorage

Las noticias se guardan en `localStorage` del navegador, permitiendo que persistan tras recargar la página.

**Implementación:**
```javascript
function guardarNoticiasEnStorage() {
  localStorage.setItem("noticias", JSON.stringify(noticias));
}

function cargarNoticiasDelStorage() {
  const stored = localStorage.getItem("noticias");
  if (stored) {
    noticias = JSON.parse(stored);
    // Renderizar noticias guardadas
  }
}
```

**Ventajas:**
- Datos persistentes sin servidor
- Almacenamiento local y privado (por dominio)
- Límite de ~5-10MB por dominio
- Sincronización con eventos storage

**Limitaciones:**
- No funciona entre diferentes navegadores
- Limitado a datos de texto/JSON
- Vulnerable si no se validan los datos al cargar

**Fuentes:**
- MDN localStorage: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
- MDN input event: https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/input_event

---

## Mejoras implementadas (más allá de lo requerido)

1. **Seguridad:** Uso extensivo de `textContent` en lugar de `innerHTML` para prevenir inyecciones XSS
2. **UX:** Animaciones suaves con CSS
3. **Validación:** Campos requeridos y validación de entrada
4. **Accesibilidad:** Focus management adecuado
5. **Funcionalidad:** Búsqueda combinada con persistencia

---

## Checklist completado

- ✅ Usa `querySelector`/`getElementById` correctamente
- ✅ Actualiza contenido con `textContent`
- ✅ Modifica atributos con `setAttribute` y propiedades direc predefinidas
- ✅ Manipula clases con `classList`
- ✅ Agrega elementos con `createElement` + `append/prepend`
- ✅ Elimina elementos con `remove()`
- ✅ Implementa delegación de eventos en la lista
- ✅ Incluye investigación con fuentes confiables (MDN/WHATWG)
- ✅ Implementa localStorage para persistencia
- ✅ Implementa búsqueda local con filtrado

---

## Fuentes consultadas

1. **MDN Web Docs:** https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model
2. **WHATWG DOM Standard:** https://dom.spec.whatwg.org/
3. **Chrome DevTools:** https://developer.chrome.com/docs/devtools/
4. **OWASP XSS Prevention:** https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html

---

## Conclusión

Esta práctica demuestra la manipulación completa del DOM con JavaScript, desde lectura de atributos hasta creación dinámica de elementos con persistencia. Las técnicas implementadas (delegación de eventos, localStorage, búsqueda en tiempo real) son fundamentales en el desarrollo web moderno y optimizan tanto el rendimiento como la experiencia del usuario.
