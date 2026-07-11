# Módulo 13 — Lección 02: Utilidades Matemáticas (`lerp`, `clamp`, `random`, `snap`)

> **Nivel**: 4 (Avanzado)  
> **Referencia Oficial**: [Utilities](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Dominar las funciones matemáticas utilitarias importables de Anime.js v4.
2. Comprender por qué tener estas funciones nativas en la librería evita importar dependencias como Lodash o escribir helpers redundantes.

---

## 🧮 2. Catálogo de Helpers Matemáticos

| Función | Firma | ¿Qué hace? y Ejemplo |
| :--- | :--- | :--- |
| `random` | `random(min, max)` | Devuelve un número aleatorio uniformemente distribuido. |
| `clamp` | `clamp(val, min, max)` | Limita un número para que nunca baje de `min` ni exceda `max`. |
| `lerp` | `lerp(a, b, t)` | Interpolación lineal entre dos puntos (`t` entre 0 y 1). |
| `snap` | `snap(step)` | Devuelve una función que redondea un valor al múltiplo más cercano de `step`. |

---

## 💻 3. Ejemplo Práctico

```javascript
import { random, clamp } from 'animejs';

const posAleatoria = random(10, 400); // Ej: 247
const seguro = clamp(posAleatoria, 50, 300); // Asegurado entre 50 y 300
```
