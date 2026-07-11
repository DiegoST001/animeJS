# Módulo 12 — Lección 01: Aislamiento de Componentes (`createScope`)

> **Nivel**: 4 (Avanzado)  
> **Referencia Oficial**: [Scope](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Dominar el módulo `createScope(rootElement)` en Anime.js v4 para encapsular selectores CSS dentro de un sub-árbol específico del DOM.
2. Comprender por qué **Scope** previene colisiones en arquitecturas modulares donde múltiples widgets comparten nombres de clase (`.btn`, `.card`, `.title`).

---

## 🛡️ 2. El "Porqué" del Scope

En proyectos grandes con múltiples equipos o widgets de tablero, si ejecutas `animate('.card', { scale: 1.1 })`, afectarás accidentalmente a las tarjetas del sidebar, del footer y del modal.

**Cómo resuelve esto `createScope`:**
Te permite fijar un contenedor raíz (`rootElement`). Todas las llamadas que hagas dentro de ese scope buscarán selectores **únicamente dentro de ese nodo DOM raíz**.

---

## 💻 3. Implementación Estándar en v4

```javascript
import { createScope, animate } from 'animejs';

// 1. Creamos un Scope aislado en el Widget A
const scopeWidgetA = createScope({
  root: '#widget-ventas'
});

// 2. Esta animación SOLO afectará a la clase .tarjeta dentro de #widget-ventas
scopeWidgetA.add(() => {
  animate('.tarjeta', { translateY: [-20, 0], opacity: [0, 1] });
});
```
