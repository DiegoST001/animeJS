# Módulo 10 — Lección 01: La API `Draggable` y Restricción de Ejes

> **Nivel**: 3 (Avanzado)  
> **Referencia Oficial**: [Draggable](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Dominar el módulo interactivo `Draggable` en Anime.js v4 para permitir manipulación física directa con el mouse o gestos táctiles.
2. Restringir el movimiento a un solo eje (`x` o `y`) o imponer límites geométricos de arrastre (bounding box).
3. Entender por qué el arrastre en v4 utiliza transiciones GPU por debajo en lugar de recalcular posiciones CSS `top/left`.

---

## 🖱️ 2. El "Porqué" de `Draggable` en el Motor

En interfaces móviles y SaaS modernas, los usuarios esperan poder arrastrar tarjetas en un tablero Kanban o deslizar carruseles táctiles. Implementar drag-and-drop nativo de HTML5 es torpe y no ofrece física ni inercia.

**`Draggable` en Anime.js v4:**
Conecta los eventos táctiles/mouse al motor de física Spring, garantizando que si el usuario suelta el elemento con velocidad, este continúe deslizándose con inercia natural.

---

## 💻 3. Implementación Estándar en v4

```javascript
import { createDraggable } from 'animejs';

// 1. Elemento arrastrable libre en 2D con inercia
createDraggable('.tarjeta-draggable', {
  trigger: '.tarjeta-draggable',
  releaseBounce: true
});

// 2. Deslizador restringido exclusivamente al eje horizontal (X)
createDraggable('.slider-thumb', {
  axis: 'x',
  bounds: { left: 0, right: 300 }
});
```
