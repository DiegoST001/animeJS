# Módulo 01 — Lección 03: Integración con Vanilla JavaScript

> **Nivel**: 1 (Principiante)  
> **Referencia Oficial**: [Using with Vanilla JS](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Aprender a conectar Anime.js v4 al DOM utilizando selectores CSS de cadena, NodeLists (`document.querySelectorAll`) y referencias directas a elementos.
2. Entender cómo gestionar el ciclo de vida del DOM (esperar a `DOMContentLoaded`) para evitar errores de selección nula.
3. Crear un micro-controlador de eventos (clics, hovers) coordinados por el motor.

---

## 🧠 2. ¿Por qué Vanilla JS es el mejor entorno para aprender el Core?

En Vanilla JS no hay capas intermedias de reconciliación virtual del DOM (como en React o Vue). Esto te permite observar de forma pura cómo Anime.js v4 inspecciona y modifica directamente las propiedades de estilo computado, atributos y transformaciones de los elementos del navegador a 60/120 fotogramas por segundo.

---

## 💻 3. Patrones Correctos en Vanilla JS

### Selección por String (Selector CSS directo)
```javascript
document.addEventListener('DOMContentLoaded', () => {
  // Anime.js acepta cualquier selector válido de querySelectorAll
  anime({
    targets: '.tarjeta-item',
    translateY: [30, 0],
    opacity: [0, 1],
    delay: anime.stagger(100) // Retardo escalonado de 100ms por cada tarjeta
  });
});
```

### Selección por Arreglo Mixto (Nodos DOM directos)
```javascript
const botonPrincipal = document.getElementById('btn-cta');
const iconoCabecera = document.querySelector('.icon-logo');

anime({
  targets: [botonPrincipal, iconoCabecera],
  scale: [1, 1.08, 1],
  duration: 600
});
```
