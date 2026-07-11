# Módulo 03 — Lección 01: Configuración de Reproducción (Timer & Playback Settings)

> **Nivel**: 2 (Intermedio)  
> **Referencia Oficial**: [Timer / Playback settings](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Dominar los 8 parámetros de control temporal en Anime.js v4: `delay`, `duration`, `loop`, `loopDelay`, `alternate`, `reversed`, `autoplay` y `frameRate`.
2. Comprender por qué el control de `frameRate` es una de las mayores innovaciones para optimización en dispositivos móviles o estética retro (stop-motion).

---

## ⏱️ 2. Catálogo Completo de Playback Settings

| Parámetro | Tipo | Valor por Defecto | Descripción y "Porqué" |
| :--- | :--- | :--- | :--- |
| `duration` | Number / Function | `1000` | Duración en milisegundos de un ciclo completo. |
| `delay` | Number / Function | `0` | Retardo en milisegundos antes de iniciar. |
| `loop` | Number / Boolean | `1` / `false` | Cantidad de repeticiones. Si pasas `true`, se repite indefinidamente. |
| `loopDelay` | Number | `0` | Tiempo de espera en milisegundos entre cada iteración del bucle. |
| `alternate` | Boolean | `false` | Si es `true`, en iteraciones impares la animación corre en reversa (ida y vuelta natural). |
| `reversed` | Boolean | `false` | Inicia la animación reproduciéndose en dirección contraria desde el final. |
| `autoplay` | Boolean | `true` | Si es `false`, la animación queda en pausa lista para ser disparada por código o scroll. |
| `frameRate` | Number | `60` / `120` | Limita las actualizaciones de fotogramas por segundo (ej. `12` para efecto stop-motion o ahorro de batería). |

---

## 💻 3. Ejemplo Práctico: Animación con Stop-Motion (`frameRate`)

```javascript
anime({
  targets: '.elemento-retro',
  translateX: 300,
  duration: 2000,
  frameRate: 12,        // Limita a 12 FPS para lograr un efecto artístico de plastilina / stop-motion
  loop: true,
  alternate: true,
  loopDelay: 400
});
```
