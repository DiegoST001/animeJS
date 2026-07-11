# Módulo 14 — Lección 01: Sincronización WAAPI y Aceleración por Hardware

> **Nivel**: 4 (Avanzado / Arquitecto)  
> **Referencia Oficial**: [WAAPI](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Comprender la arquitectura híbrida de Anime.js v4 que combina la **Web Animations API (WAAPI)** del navegador con su motor matemático interno.
2. Identificar qué propiedades (`transform`, `opacity`) son delegadas automáticamente al compositor del navegador en la GPU.

---

## ⚡ 2. El "Porqué" del Motor Híbrido

Las animaciones CSS y WAAPI son ejecutadas por un hilo secundario del navegador (Compositor Thread). Si el hilo principal de JavaScript se bloquea por un cálculo pesado, una animación WAAPI **nunca se congela**.

Sin embargo, WAAPI carece de física de resortes compleja (`spring`) o interpolación sobre Canvas 2D. 
**Anime.js v4 une lo mejor de dos mundos**: compila a WAAPI nativa cuando la animación es puramente declarativa (`transform`, `opacity`), y conmuta a su propio *Engine Loop* para cálculos avanzados.

---

## 💻 3. Inspección en v4

```javascript
import { animate } from 'animejs';

const anim = animate('.caja-gpu', {
  translateX: 300,
  duration: 1000
});

// En navegadores modernos compatibles, v4 aprovecha WAAPI bajo el capó
```
