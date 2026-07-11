# Módulo 06 — Lección 01: Arquitectura de Timelines en v4

> **Nivel**: 3 (Avanzado)  
> **Referencia Oficial**: [Timeline](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Entender el "porqué" de las **Líneas de Tiempo (`createTimeline`)**: cuándo dejar de usar `delay` manual y pasar a un orquestador centralizado.
2. Añadir animaciones (`add`), pausas/temporizadores (`addTimer`) y llamadas a funciones (`call`) en una secuencia cinematográfica.

---

## 🎬 2. El "Porqué" de una Timeline

Cuando tienes una introducción visual con 5 o 10 elementos que entran uno detrás del otro, calcular retardos manuales (`delay: 400`, `delay: 1200`, `delay: 2000`) se vuelve un infierno de mantenimiento si decides cambiar la duración del primer elemento.

**Una Timeline resuelve esto automáticamente**: cada animación que agregas con `.add()` comienza por defecto exactamente donde terminó la anterior.

---

## 💻 3. Creación y Uso Estándar en v4

```javascript
import { createTimeline } from 'animejs';

// 1. Creamos la línea de tiempo maestra
const tl = createTimeline({
  defaults: {
    duration: 800,
    easing: 'easeOutExpo'
  }
});

// 2. Encadenamos las transiciones
tl.add('.logo', { translateY: [-50, 0], opacity: [0, 1] })
  .add('.titular', { translateX: [-30, 0], opacity: [0, 1] })
  .add('.boton-cta', { scale: [0.8, 1], opacity: [0, 1] });
```
