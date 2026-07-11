# Módulo 10 — Lección 02: Inercia Física y Callbacks de Arrastre

> **Nivel**: 3 (Avanzado)  
> **Referencia Oficial**: [Draggable -> Callbacks & Physics](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Capturar los eventos del ciclo de arrastre: `onGrab` (presión inicial), `onDrag` (movimiento continuo) y `onRelease` (soltar).
2. Comprender cómo la inercia calcula la velocidad en píxeles por milisegundo al soltar para proyectar el punto final de reposo.

---

## 🏎️ 2. Callbacks e Interfaz Táctil

| Callback | Argumentos | ¿Cuándo ocurre? y Uso típico |
| :--- | :--- | :--- |
| `onGrab` | `(dragInst)` | Al presionar el mouse o tocar la pantalla. Ideal para elevar visualmente el elemento (`scale: 1.05`, sombra arrojada). |
| `onDrag` | `(dragInst)` | Se dispara continuamente mientras el usuario mueve el puntero. Úsil para actualizar coordenadas en pantalla. |
| `onRelease`| `(dragInst)` | Al levantar el dedo o soltar el clic. Ideal para devolver la escala original o encajar en una ranura (Snap). |

---

## 💻 3. Ejemplo Práctico de Tarjeta Táctil Elevada

```javascript
createDraggable('.card-tactic', {
  onGrab: (drag) => {
    animate(drag.targets, { scale: 1.08, duration: 200, easing: 'outQuad' });
  },
  onRelease: (drag) => {
    animate(drag.targets, { scale: 1, duration: 400, easing: 'spring(1, 80, 10, 0)' });
  }
});
```
