# Módulo 02 — Lección 04: Tween Parameters y Keyframes

> **Nivel**: 1 (Principiante)  
> **Referencia Oficial**: [Animation -> Keyframes](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Entender la diferencia entre **Array Keyframes** y **Property Keyframes**.
2. Aprender a especificar `duration`, `delay` y `easing` independientes para cada paso clave dentro de una misma animación.

---

## 🔑 2. Keyframes en Anime.js v4

### 1. Property Keyframes (Secuencia dentro de una misma propiedad)
```javascript
anime({
  targets: '.caja-keyframes',
  translateX: [
    { value: 100, duration: 500, easing: 'easeOutQuad' },
    { value: 0, duration: 800, delay: 200, easing: 'spring(1, 80, 10, 0)' }
  ]
});
```

### 2. Animation Keyframes (Arreglo global de etapas de tiempo)
```javascript
anime({
  targets: '.caja-global',
  keyframes: [
    { translateY: -40, scale: 1.1 },
    { translateY: 0, scale: 1, rotate: '180deg' }
  ],
  duration: 1500,
  loop: true
});
```
