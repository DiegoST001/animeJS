# Módulo 05 — Lección 02: Eventos Especiales y Sincronización al Scroll (`onScroll`)

> **Nivel**: 2 (Intermedio)  
> **Referencia Oficial**: [Events -> onScroll](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Entender cómo conectar una animación de Anime.js v4 a la posición de desplazamiento de la ventana o de un contenedor (`onScroll`).
2. Comprender por qué sincronizar `seek()` con el scroll crea experiencias narrativas inmersivas (Scrollytelling).

---

## 📜 2. El "Porqué" de la Sincronización al Scroll

En páginas web modernas (SaaS Landings, Portfolios), las animaciones no siempre se reproducen solas por tiempo; el usuario las controla con la rueda del ratón o el dedo en la pantalla táctil.

### Patrón Estándar de Animación Controlada por Scroll
1. Creas la animación con `autoplay: false`.
2. Escuchas el evento de scroll del contenedor.
3. Calculas el porcentaje de desplazamiento visible.
4. Llamas a `anim.seek(porcentaje * anim.duration)`.

---

## 💻 3. Ejemplo Práctico de Scrollytelling

```javascript
// 1. Creamos la animación pausada
const animScroll = anime({
  targets: '.elemento-hero',
  scale: [1, 1.5],
  rotate: '90deg',
  opacity: [1, 0.2],
  duration: 1000,
  autoplay: false
});

// 2. Conectamos al scroll
window.addEventListener('scroll', () => {
  const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
  const progresoScroll = window.scrollY / scrollTotal; // Valor de 0 a 1
  
  // Sincronizamos el fotograma de la animación al porcentaje de scroll
  animScroll.seek(progresoScroll * animScroll.duration);
});
```
