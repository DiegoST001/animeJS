# Módulo 09 — Lección 01: Segmentación de Texto (`splitText`) y Accesibilidad

> **Nivel**: 3 (Avanzado)  
> **Referencia Oficial**: [Text -> splitText](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Dominar la nueva API nativa de Anime.js v4 para dividir texto en caracteres (`chars`), palabras (`words`) y líneas (`lines`).
2. Comprender por qué **nunca** debes dividir texto manualmente con `innerHTML` si quieres mantener tu sitio accesible para lectores de pantalla.
3. Animar letras escalonadas cinemáticas en títulos de alto impacto.

---

## 🔤 2. El "Porqué" de `splitText` en v4

Antes de v4, animar letra por letra obligaba a usar librerías de pago o scripts pesados. Además, si rompías una palabra en `<span>H</span><span>o</span><span>l</span><span>a</span>`, los lectores de pantalla leían "Hache, o, ele, a" arruinando el SEO y la accesibilidad.

**La solución de Anime.js v4:**
`splitText` envuelve cada carácter en elementos estilizados pero preserva automáticamente el texto original en atributos `aria-label` invisibles para lectores de pantalla.

---

## 💻 3. Ejemplo Práctico: Título Cinematográfico Escalonado

```javascript
import { animate, splitText, stagger } from 'animejs';

// 1. Segmentamos el titular en caracteres y palabras
const textoSegmentado = splitText('.hero-title', {
  words: true,
  chars: true
});

// 2. Animamos cada carácter escalonadamente
animate(textoSegmentado.chars, {
  translateY: [40, 0],
  opacity: [0, 1],
  duration: 800,
  delay: stagger(35), // 35ms entre cada letra
  easing: 'outExpo'
});
```
