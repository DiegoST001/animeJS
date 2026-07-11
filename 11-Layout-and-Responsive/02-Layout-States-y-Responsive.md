# Módulo 11 — Lección 02: Layout States (Grid vs. Lista)

> **Nivel**: 4 (Avanzado)  
> **Referencia Oficial**: [Layout -> States](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Animar transiciones de listas y grillas de e-commerce (cambio entre vista Grid 3x3 y vista List 1x1).
2. Comprender cómo gestionar las colisiones en cambios de tamaño de ventana (`resize`).

---

## 📐 2. El "Porqué": UI Adaptativa

En interfaces modernas, el usuario cambia entre vista en cuadrícula (tarjetas compactas) y vista en lista (filas detalladas). Sin FLIP, las tarjetas saltan de golpe. Con FLIP, cada tarjeta viaja suavemente hacia su nueva celda.

---

## 💻 3. Implementación Estándar

```javascript
const contenedor = document.querySelector('.galeria-contenedor');

document.getElementById('btn-toggle-layout').addEventListener('click', () => {
  // 1. Guardamos posiciones iniciales
  const items = Array.from(contenedor.children);
  const recksIniciales = items.map(el => el.getBoundingClientRect());

  // 2. Cambiamos clase CSS (Grid <-> List)
  contenedor.classList.toggle('modo-lista');

  // 3. Animamos cada ítem desde su posición anterior hasta la nueva
  items.forEach((item, i) => {
    const rInicial = recksIniciales[i];
    const rFinal = item.getBoundingClientRect();
    const deltaX = rInicial.left - rFinal.left;
    const deltaY = rInicial.top - rFinal.top;

    anime({
      targets: item,
      translateX: [deltaX, 0],
      translateY: [deltaY, 0],
      duration: 600,
      easing: 'spring(1, 80, 10, 0)'
    });
  });
});
```
