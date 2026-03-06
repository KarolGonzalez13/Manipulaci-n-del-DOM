# PlayaActividades - Práctica 4: Manipulación del DOM con JavaScript

Aplicación web interactiva para gestionar y calendario de actividades de playa usando JavaScript vanilla. Incluye lectura/actualización de contenido, adición/eliminación de actividdes dinámicas, búsqueda local y persistencia con localStorage.

## 📁 Estructura del proyecto

```
dom-lab/
├── index.html          # Estructura HTML
├── styles.css          # Estilos CSS
├── app.js             # Lógica JavaScript
├── INVESTIGACION.md   # Documento de investigación
└── README.md          # Este archivo
```

## 🚀 Cómo ejecutar

### Opción 1: Abrir directamente en el navegador
1. Abre la carpeta `dom-lab` en VS Code
2. Haz clic derecho en `index.html`
3. Selecciona "Open with Live Server" (si tienes la extensión instalada)

### Opción 2: Sin extension
1. Navega a la carpeta en la terminal
2. Ejecuta:
   ```bash
   python -m http.server 8000
   # o si tienes Python 2:
   python -m SimpleHTTPServer 8000
   ```
3. Abre `http://localhost:8000` en tu navegador

## ✨ Funcionalidades

### Parte A: Lectura y actualización de contenido
- **Cambiar título**: Actualiza el título dinámicamente
- **Alternar destacado**: Marca/desmarca una actividad favorita
- **Cambiar imagen**: Modifica la imagen de la actividad

### Parte B: Agregar y eliminar elementos
- **Formulario dinámico**: Agrega nuevas actividades con nombre y tipo
- **Destacar actividades**: Marca actividades como favoritas
- **Eliminar actividades**: Elimina actividades de la lista
- **Delegación de eventos**: Los botones funcionan incluso si se agregan elementos nuevos

### Parte C: Búsqueda y Persistencia
- **Búsqueda en tiempo real**: Filtra actividades por nombre o tipo
- **localStorage**: Las actividades se guardan automáticamente y persisten tras recargar la página

## 🔍 Conceptos clave cubiertos

### Selección de elementos
```javascript
document.querySelector()
document.getElementById()
document.querySelectorAll()
```

### Lectura y modificación
```javascript
elemento.textContent
elemento.innerHTML
elemento.setAttribute()
elemento.dataset
elemento.classList.toggle()
```

### Creación de elementos
```javascript
document.createElement()
elemento.append()
elemento.prepend()
elemento.remove()
```

### Eventos
```javascript
addEventListener()
Event delegation
Event bubbling
closest()
```

### Almacenamiento
```javascript
localStorage.setItem()
localStorage.getItem()
JSON.stringify() / JSON.parse()
```

## 📊 Investigación

Consulta el archivo `INVESTIGACION.md` para:
- ¿Qué es el DOM?
- Diferencias entre textContent e innerHTML
- classList y sus métodos
- dataset para almacenar atributos
- Diferencias entre append, prepend, appendChild
- Delegación de eventos y su importancia para el rendimiento
- localStorage y persistencia de datos

## 🎯 Checklist de evaluación

- ✅ Usa `querySelector`/`getElementById` correctamente
- ✅ Actualiza contenido con `textContent`
- ✅ Modifica atributos con `setAttribute`
- ✅ Manipula clases con `classList`
- ✅ Agrega elementos con `createElement` + `append/prepend`
- ✅ Elimina elementos con `remove()`
- ✅ Implementa delegación de eventos
- ✅ Incluye investigación con fuentes confiables
- ✅ Implementa localStorage para persistencia
- ✅ Implementa búsqueda local

## 🔒 Seguridad

Se han implementado mejores prácticas de seguridad:
- Uso de `textContent` en lugar de `innerHTML` en datos dinámicos
- Validación de entrada en formularios
- Uso de `data-*` para almacenar IDs de manera segura

## 📚 Recursos consultados

- **MDN Web Docs**: https://developer.mozilla.org/
- **WHATWG DOM Standard**: https://dom.spec.whatwg.org/
- **Chrome DevTools**: https://developer.chrome.com/docs/devtools/
- **OWASP**: https://cheatsheetseries.owasp.org/

## 💡 Mejoras futuras

- Agregar edición de noticias existentes
- Validación de email para el autor
- Exportación/importación de datos
- Sincronización con backend
- Búsqueda avanzada con filtros

## 📝 Autor

Estudiante - Práctica 4  
Fecha: 6 de marzo de 2026

---

**Nota:** Esta práctica es solo con JavaScript vanilla (sin librerías externas). Los datos se guardan en el navegador usando localStorage. El calendario te ayuda a organizar actividades de playa por tipos: acuáticas, deportes y sociales.
