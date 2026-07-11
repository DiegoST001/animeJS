# Módulo 15 — Lección 02: Animación de Mallas y Shaders

> **Nivel**: 5 (Experto / Arquitecto)  
> **Referencia Oficial**: [Adapters -> Three.js](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Animar materiales e intensidad de luces en una escena 3D WebGL en tiempo real.
2. Sincronizar transiciones de interfaz DOM con giros de cámara 3D.

---

## 💡 2. Animación de Luces y Shaders

Además de animar transformaciones espaciales, puedes animar el color o intensidad de una luz de Three.js:

```javascript
animate(pointLight, {
  intensity: [0, 5, 1],
  duration: 1800,
  easing: 'easeOutQuad'
});
```
