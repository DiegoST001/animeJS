# Módulo 01 — Lección 04: Integración Profesional con React (Hooks & Scope)

> **Nivel**: 1 (Principiante / Intermedio)  
> **Referencia Oficial**: [Using with React](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Conectar Anime.js v4 a componentes de React utilizando referencias del DOM (`useRef`).
2. Entender por qué **NUNCA** debes seleccionar nodos de React con `document.querySelector` globalmente.
3. Prevenir fugas de memoria (*Memory Leaks*) limpiando animaciones al desmontar componentes (`useEffect` cleanup o `Scope`).

---

## ⚠️ 2. El "Porqué" del Peligro en React: El DOM Virtual vs. DOM Real

React gestiona el DOM mediante su proceso de reconciliación. Si usas selectores de cadena globales (`targets: '.tarjeta'`) dentro de un componente que se renderiza varias veces o en listas, Anime.js animará elementos incorrectos o provocará comportamientos erráticos al colisionar con el Strict Mode de React 18+.

**Regla de Oro en React**: Siempre anima referencias locales (`useRef`) o encapsula tu componente con un **Scope de Anime.js v4**.

---

## 💻 3. Implementación Estándar con `useRef` y Limpieza

```jsx
import React, { useEffect, useRef } from 'react';
import anime from 'animejs';

export function TarjetaAnimada() {
  const tarjetaRef = useRef(null);
  const animacionRef = useRef(null);

  useEffect(() => {
    // Guardamos la instancia de la animación en una referencia
    animacionRef.current = anime({
      targets: tarjetaRef.current,
      translateY: [20, 0],
      opacity: [0, 1],
      duration: 800,
      easing: 'outExpo'
    });

    // LIMPIEZA CRÍTICA: Al desmontar el componente, pausamos la animación
    // para liberar referencias en memoria y cancelar el requestAnimationFrame.
    return () => {
      if (animacionRef.current) {
        animacionRef.current.pause();
      }
    };
  }, []);

  return (
    <div ref={tarjetaRef} className="tarjeta-react">
      <h3>Componente Seguro en React</h3>
      <p>Animado sin fugas de memoria en v4.</p>
    </div>
  );
}
```
