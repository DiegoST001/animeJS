# Módulo 06 — Lección 02: Posiciones Temporales y Offsets (`+=`, `-=`)

> **Nivel**: 3 (Avanzado)  
> **Referencia Oficial**: [Timeline -> Time position](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Dominar el segundo argumento de `.add(params, timePosition)` para posicionar animaciones en la línea de tiempo.
2. Utilizar solapamientos (`-=400`) para lograr transiciones coreografiadas fluidas donde el siguiente elemento empieza antes de que el anterior termine.

---

## ⏱️ 2. Los 4 Tipos de Posición Temporal (Offsets)

| Sintaxis en `.add()` | Ejemplo | ¿Qué significa en la Timeline? |
| :--- | :--- | :--- |
| **Por defecto (vacio)** | `tl.add('.caja', {...})` | Comienza **exactamente al finalizar** la última animación agregada. |
| **Tiempo Absoluto** | `tl.add('.caja', {...}, 500)` | Comienza en el **milisegundo 500** absoluto desde el origen `0` de la timeline. |
| **Offset Relativo Positivo** | `tl.add('.caja', {...}, '+=300')` | Comienza **300ms después** de que finalice el elemento anterior (pausa de silencio). |
| **Offset Relativo Negativo** | `tl.add('.caja', {...}, '-=400')` | Comienza **400ms antes** de que termine el elemento anterior (solapamiento o crossfade). |

---

## 💻 3. Ejemplo Práctico de Solapamiento Cinematográfico

```javascript
tl.add('.card-1', { translateY: [40, 0], opacity: [0, 1], duration: 1000 })
  // Empieza 600ms antes de que card-1 termine (en el milisegundo 400)
  .add('.card-2', { translateY: [40, 0], opacity: [0, 1], duration: 1000 }, '-=600')
  // Empieza 600ms antes de que card-2 termine
  .add('.card-3', { translateY: [40, 0], opacity: [0, 1], duration: 1000 }, '-=600');
```
