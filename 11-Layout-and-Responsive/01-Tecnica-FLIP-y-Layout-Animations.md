# Módulo 11 — Lección 01: La Técnica FLIP y Transiciones de Layout

> **Nivel**: 4 (Avanzado)  
> **Referencia Oficial**: [Layout](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Comprender la técnica **FLIP (First, Last, Invert, Play)** ideada por Paul Lewis para animar cambios estructurales del DOM.
2. Entender por qué en Anime.js v4 las animaciones de layout (`createLayout`) interpolan automáticamente transformaciones inversas para lograr un movimiento sedoso a 60 FPS.

---

## 🔀 2. El "Porqué" de FLIP

Cuando cambias la clase CSS de un elemento de `width: 100px` a `width: 400px`, el navegador recalcula el layout abruptamente.
**Cómo funciona FLIP en Anime.js v4:**
1. **First**: Mide el rectángulo inicial del elemento (`getBoundingClientRect`).
2. **Last**: Aplica el nuevo estado en el DOM y mide el rectángulo final.
3. **Invert**: Aplica un `transform: translate/scale` inverso instantáneo para que visualmente siga donde estaba.
4. **Play**: Anima ese `transform` hacia `0`, haciendo que fluya suavemente hacia su nueva posición real en el layout.

---

## 💻 3. Ejemplo Práctico: Expansión de Tarjeta

```javascript
import { createLayout } from 'animejs';

const layout = createLayout('.tarjeta-expandible');

document.querySelector('.btn-expandir').addEventListener('click', () => {
  // Alteramos la estructura CSS en el DOM
  document.querySelector('.tarjeta-expandible').classList.toggle('expandido');
  // Anime.js v4 anima la transición de layout automáticamente
  layout.animate();
});
```
