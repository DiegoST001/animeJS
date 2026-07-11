# Módulo 13 — Lección 01: Stagger Avanzado y Rejillas 2D (`grid`, `from`)

> **Nivel**: 4 (Avanzado)  
> **Referencia Oficial**: [Utilities -> stagger](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Dominar `stagger(value, options)` en Anime.js v4 para propagar retardos y transformaciones escalonadas.
2. Crear efectos de onda expansiva en cuadrículas 2D (`grid: [columnas, filas]`, `from: 'center'`).

---

## 🌊 2. El "Porqué" del Stagger Espacial

En galerías o tableros de control, animar 30 celdas al mismo tiempo se siente monótono. Con `stagger()`, el retardo crece proporcionalmente según la distancia euclidiana o índice de cada elemento.

### Opciones Clave de `stagger`
- **`grid: [columns, rows]`**: Informa al motor las dimensiones de la cuadrícula para calcular distancias 2D reales.
- **`from`**: Punto de origen de la onda (`0`, `'center'`, `'last'`, o un índice específico como `12`).
- **`axis`**: Restringe la onda al eje horizontal (`'x'`) o vertical (`'y'`).

---

## 💻 3. Ejemplo Práctico: Onda Expansiva desde el Centro

```javascript
import { animate, stagger } from 'animejs';

animate('.celda-grid', {
  scale: [0, 1],
  translateY: [40, 0],
  delay: stagger(60, {
    grid: [6, 4],     // Cuadrícula de 6 columnas por 4 filas
    from: 'center'    // La onda nace en el centro de la matriz
  })
});
```
