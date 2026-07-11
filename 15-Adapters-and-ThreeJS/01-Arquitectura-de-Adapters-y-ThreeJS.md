# Módulo 15 — Lección 01: Arquitectura de Adaptadores 3D (`Three.js`)

> **Nivel**: 5 (Experto / Arquitecto)  
> **Referencia Oficial**: [Adapters -> Three.js](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Comprender la nueva API de **Adapters** en Anime.js v4 y por qué permite conectar el motor directamente al grafo de escena de **Three.js**.
2. Evitar la interpolación manual en el bucle de renderizado de WebGL.

---

## 🌐 2. El "Porqué" del Adaptador Three.js

En Three.js, un objeto 3D almacena su rotación o posición en clases vectoriales (`mesh.position.set(x, y, z)`). 
Tradicionalmente, animar esto requería interpolar manualmente variables numéricas en un `requestAnimationFrame` separado.

**En Anime.js v4:**
El motor reconoce nativamente objetos `Vector3`, `Euler` o uniformes de Shaders de Three.js y aplica las curvas elásticas o Bézier sin que tengas que gestionar el bucle de WebGL.

---

## 💻 3. Implementación Estándar en v4

```javascript
import * as THREE from 'three';
import { animate } from 'animejs';

// 1. Cubo 3D de Three.js
const mesh = new THREE.Mesh(geometria, material);

// 2. Animamos sus coordenadas 3D de forma directa y limpia
animate(mesh.position, {
  y: [0, 5, 0],
  duration: 2000,
  easing: 'spring(1, 80, 10, 0)'
});

animate(mesh.rotation, {
  y: Math.PI * 2,
  duration: 3000,
  loop: true,
  easing: 'linear'
});
```
