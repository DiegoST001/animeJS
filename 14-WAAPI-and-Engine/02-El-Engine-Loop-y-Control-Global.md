# Módulo 14 — Lección 02: Control Global del Engine Loop (`engine.suspend / resume`)

> **Nivel**: 4 (Avanzado / Arquitecto)  
> **Referencia Oficial**: [Engine](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Dominar el objeto global `engine` de Anime.js v4 para pausar o reanudar todas las animaciones activas en una página web.
2. Comprender por qué suspender el motor cuando el usuario cambia de pestaña ahorra batería e impide saltos temporales extraños al volver.

---

## 🛑 2. El "Porqué" del Control del Motor

Si un usuario abre un modal o minimiza tu aplicación web, dejar corriendo 50 animaciones en segundo plano desperdicia ciclos de CPU.
Con `engine.suspend()` puedes congelar instantáneamente el bucle global `requestAnimationFrame`, y restaurarlo con `engine.resume()`.

---

## 💻 3. Control Global Estándar

```javascript
import { engine } from 'animejs';

// Suspender todo el motor cuando la pestaña pierde el foco
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    engine.suspend();
  } else {
    engine.resume();
  }
});
```
