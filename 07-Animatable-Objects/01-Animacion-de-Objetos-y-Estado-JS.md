# Módulo 07 — Lección 01: Animación de Objetos JS y Estado (`Animatable`)

> **Nivel**: 3 (Avanzado)  
> **Referencia Oficial**: [Animatable](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Aprender a animar propiedades numéricas en objetos de JavaScript ordinarios (`{ valor: 0 }`).
2. Entender el "porqué" de este patrón: separar el cálculo matemático de la capa visual para contadores financieros, puntajes en juegos o datos en Canvas/WebGL.

---

## 🧠 2. El "Porqué": Animación Más Allá del DOM

No toda animación es mover un `<div>`. A veces necesitas animar:
- El saldo bancario o precio de una acción de `$0` a `$124,500`.
- Las coordenadas `(x, y, radius)` en un Canvas 2D HTML5.
- Las propiedades de una cámara en un entorno 3D.

En lugar de modificar el DOM directamente, le pasas a Anime.js tu objeto JS en `targets`, y en el callback `update` renderizas el valor en pantalla.

---

## 💻 3. Ejemplo Práctico: Contador Financiero Animado

```javascript
// 1. Objeto de estado en memoria
const estadoFinanciero = { saldo: 0, usuarios: 10 };

// 2. Animamos el objeto
anime({
  targets: estadoFinanciero,
  saldo: 125400,
  usuarios: 850,
  duration: 2400,
  easing: 'easeOutExpo',
  round: 1, // Redondea a enteros
  update: () => {
    // Sincronizamos la interfaz en cada fotograma
    document.getElementById('lbl-saldo').textContent = `$${estadoFinanciero.saldo.toLocaleString()}`;
    document.getElementById('lbl-usuarios').textContent = `${estadoFinanciero.usuarios}`;
  }
});
```
