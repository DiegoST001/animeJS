# Módulo 00 — Lección 02: Evolución y Novedades Exclusivas en Anime.js v4

> **Nivel**: 1 (Principiante)  
> **Referencia Oficial**: [Anime.js v4 Documentation](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Identificar las diferencias críticas entre Anime.js v3 y la nueva **Versión 4**.
2. Comprender por qué se crearon las nuevas APIs de **Adapters** (`Three.js`), **Text** (`splitText`, `scrambleText`) y **Scope**.
3. Dominar los fundamentos de rendimiento de v4 en micro-frontends y Single Page Applications (React, Vue, Next.js).

---

## 🚀 2. Las Grandes Novedades de la Versión 4 y su "Porqué"

| Novedad en v4 | Módulo Oficial | ¿Por qué se introdujo en v4? |
| :--- | :--- | :--- |
| **Arquitectura Tree-Shakeable** | `Getting Started -> Module Imports` | En v3, importar la librería añadía todo el monolito. En v4, puedes importar únicamente `animate`, `createTimeline` o utilidades específicas, reduciendo el bundle de producción. |
| **Módulo Text (Novedad)** | `Text -> splitText / scrambleText` | Antes, animar letras requería librerías externas de división de texto. Ahora v4 incluye utilidades nativas súper rápidas para segmentar caracteres y palabras respetando la accesibilidad. |
| **Adaptadores 3D (NEW)** | `Adapters -> Three.js` | Conecta de manera directa la interpolación de Anime.js con objetos 3D de Three.js (uniforms de Shaders, mallas instanciadas y propiedades vectoriales). |
| **Sistema de Scope (Aislamiento)** | `Scope` | Previene fugas de memoria y colisiones de selectores en frameworks modernos que montan y desmontan componentes dinámicamente. |
| **Sincronización WAAPI** | `WAAPI` | Transmite animaciones nativas del motor a la Web Animations API para delegar la composición visual directamente al hilo de GPU del navegador. |

---

## 🔬 3. Comparativa de Código: v3 vs v4

### En Anime.js v3 (Enfoque Monolítico Antiguo)
```javascript
// Todo se ejecutaba sobre el objeto global anime()
anime({
  targets: '.caja',
  translateX: 100,
  duration: 1000
});
```

### En Anime.js v4 (Enfoque Moderno ES Module / Tree-Shakeable)
```javascript
// Importamos solo lo que necesitamos para mantener máxima velocidad y menor peso
import { animate, createTimeline, spring } from 'animejs';

animate('.caja', {
  translateX: 100,
  duration: 1000,
  easing: spring(1, 80, 10, 0)
});
```
