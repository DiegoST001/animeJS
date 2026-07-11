# Módulo 00 — Lección 01: Introducción y Metodología del Curso Anime.js v4

> **Nivel**: 1 (Principiante)  
> **Tiempo estimado**: 20 minutos  
> **Referencia Oficial**: [Anime.js v4 Documentation](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

Al completar esta lección, serás capaz de:
1. Comprender la arquitectura de **Anime.js v4** y por qué es el motor de animación preferido para interfaces web modernas.
2. Entender el ciclo de vida pedagógico del curso y cómo estudiar cada lección teórica junto con su laboratorio `index.html`.
3. Identificar cuándo utilizar una animación procedimental programada en JavaScript frente a animaciones declarativas en CSS puro.

---

## 🧠 2. ¿Por qué Anime.js v4? El "Porqué" Arquitectónico

En el desarrollo web moderno, las animaciones se dividen en dos paradigmas:
- **Declarativas (CSS Transitions / Keyframes)**: Excelentes para efectos estáticos simples, hovers y estados predefinidos, pero carecen de orquestación temporal dinámica, física matemática (como resortes *Spring*) o control en tiempo real del ciclo de vida (`pause`, `seek`, `reverse`).
- **Programáticas (Motores JS)**: Permiten controlar con precisión de fotograma cada propiedad del DOM, SVG, Canvas o variables JavaScript abstractas.

**Anime.js v4** fue reescrito desde cero por Julian Garnier con tres pilares arquitectónicos clave:
1. **Ligereza y Tree-Shaking**: A diferencia de motores pesados, v4 está estructurado modularmente para que solo incluyas en tu bundle final las funciones exactas que necesitas.
2. **Sincronización Híbrida WAAPI + RAF**: Aprovecha la aceleración nativa por hardware de la *Web Animations API (WAAPI)* en el navegador cuando es posible, y recurre de manera transparente a su propio *Engine Loop (requestAnimationFrame)* para cálculos matemáticos avanzados.
3. **Ecosistema Ampliado (Adapters & Text)**: Soporte nativo de animación 3D (`Three.js`), segmentación tipográfica (`splitText`), y físicas realistas.

---

## ⚙️ 3. Anatomía Estructural del Motor v4

Cada animación en Anime.js v4 se basa en un objeto de configuración que responde a cuatro interrogantes fundamentales:

| Pregunta Fundamental | Propiedad de Configuración | Ejemplo | ¿Por qué es necesario? |
| :--- | :--- | :--- | :--- |
| **¿A quién animo?** | `targets` | `targets: '.tarjeta'` | Define los nodos DOM, objetos JS, SVG o selectores CSS objetivo. |
| **¿Qué cambia?** | *Propiedades Animables* | `translateX: 250, opacity: [0, 1]` | Especifica el valor inicial, final y la transformación geométrica o visual. |
| **¿Cómo fluye en el tiempo?** | *Tween Parameters* | `duration: 1000, easing: 'spring(1, 80, 10, 0)'` | Controla la física, aceleración y duración temporal de la transición. |
| **¿Cuándo responde?** | *Playback & Callbacks* | `delay: 200, onComplete: () => {}` | Coordina la ejecución dentro de la interfaz del usuario. |

---

## 💻 4. Ejemplo Comparativo: Antes y Después

### Ejemplo 1: Sintaxis Básica de Anime.js v4
```javascript
// Importación modular ES de Anime.js v4
import { animate } from 'animejs';

// Animación fluida de entrada para una tarjeta de producto
animate('.producto-card', {
  translateY: [40, 0],       // Desde 40px hacia abajo hasta su posición original 0px
  opacity: [0, 1],           // De invisible a totalmente visible
  duration: 800,             // 800 milisegundos de duración
  easing: 'outExpo',         // Curva exponencial decreciente súper natural en UI
  delay: 150                 // Retardo inicial de 150ms
});
```

---

## ❓ 5. Preguntas de Repaso

1. **¿Qué ventaja arquitectónica ofrece Anime.js v4 al combinar WAAPI y requestAnimationFrame?**
   *Respuesta*: Permite delegar transiciones estándar a la GPU del navegador para lograr 60/120 FPS sin bloquear el hilo principal, manteniendo a su vez la capacidad de calcular físicas complejas en JavaScript.
2. **¿Por qué es preferible usar arreglos `[inicio, fin]` para propiedades visuales?**
   *Respuesta*: Porque elimina la dependencia del estado computado actual del DOM, garantizando que la animación comience desde un valor exacto y predecible independientemente del estado anterior.
