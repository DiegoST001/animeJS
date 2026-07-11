# Módulo 03 — Lección 02: Métodos y Propiedades del Timer (Control en Vivo)

> **Nivel**: 2 (Intermedio)  
> **Referencia Oficial**: [Timer -> Methods & Properties](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Manipular instancias de animación en tiempo real con `play()`, `pause()`, `restart()` y `seek(time)`.
2. Inspeccionar propiedades de estado en vivo: `currentTime`, `progress`, `duration` y `paused`.
3. Construir una barra de control multimedia personalizada conectada a una animación.

---

## 🎮 2. Métodos de Instancia

| Método | Argumentos | ¿Qué hace? |
| :--- | :--- | :--- |
| `play()` | Ninguno | Reanuda la reproducción desde el tiempo actual. |
| `pause()` | Ninguno | Detiene inmediatamente la animación y conserva su `currentTime`. |
| `restart()` | Ninguno | Reinicia el temporizador desde `currentTime = 0`. |
| `seek(time)` | `time` (ms o % si usas progreso) | Salta instantáneamente a una posición temporal específica de la animación. |

---

## 📋 3. Propiedades Inspeccionables

```javascript
const anim = anime({
  targets: '.slider-box',
  translateX: 400,
  duration: 3000,
  autoplay: false
});

// Inspección en tiempo real
console.log(anim.duration);    // 3000
console.log(anim.currentTime); // 0
console.log(anim.progress);    // 0 (o entre 0 y 100 según progreso)

// Salto en el tiempo al 50% de la duración (1500ms)
anim.seek(anim.duration * 0.5);
```
