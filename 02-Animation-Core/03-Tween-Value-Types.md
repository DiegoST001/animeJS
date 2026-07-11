# Módulo 02 — Lección 03: Tipos de Valores en Tweens y Funciones Dinámicas

> **Nivel**: 1 (Principiante / Intermedio)  
> **Referencia Oficial**: [Animation -> Tween value types](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Dominar los 4 formatos de valores en Anime.js v4: Absolutos, Relativos (`+=`), Arreglos `[from, to]` y Funciones Dinámicas.
2. Entender por qué las **Funciones Dinámicas** convierten a Anime.js en una herramienta generativa infinitamente superior al CSS estático.

---

## 🔢 2. Los 4 Tipos de Valores

### 1. Valor Absoluto numérico o con unidad
```javascript
translateX: 150         // Equivale a 150px
rotate: '180deg'        // Grados explícitos
```

### 2. Valor Relativo (`+=` o `-=`)
```javascript
translateX: '+=100'     // Suma 100px a la posición computada actual
scale: '*=1.5'          // Multiplica el valor actual en v4
```

### 3. Arreglo de Inicio y Fin (`[from, to]`)
```javascript
opacity: [0, 1]         // Fuerza que inicie exactamente en 0 y termine en 1
```

### 4. Función Dinámica por Elemento (El súper poder de Anime.js)
```javascript
// La función recibe (el, i, total)
translateX: (el, i) => {
  return i * 50;        // Elemento 0 -> 0px, Elemento 1 -> 50px, Elemento 2 -> 100px...
}
```
