# Módulo 01 — Lección 02: Importación de Módulos y Tree-Shaking (Module Imports)

> **Nivel**: 1 (Principiante)  
> **Referencia Oficial**: [https://animejs.com/documentation/getting-started/module-imports](https://animejs.com/documentation/getting-started/module-imports)

---

## 🎯 1. Objetivos de Aprendizaje

1. Dominar la sintaxis de importaciones nominales (*named imports*) en Anime.js v4.
2. Entender por qué en v4 se prefiere importar funciones individuales (`animate`, `createTimeline`, `stagger`, `spring`) en lugar del objeto global `anime`.
3. Evitar anti-patrones de importación que anulan la optimización del compilador.

---

## 🏗️ 2. Sintaxis de Importación en v4

### Buena Práctica (Named Imports Selectivos — Tree-Shakeable)
```javascript
// Importamos únicamente las primitivas y utilidades que usará este componente
import { animate, createTimeline, stagger, spring } from 'animejs';

// Usamos animate() directamente
animate('.caja', {
  translateX: 100,
  delay: stagger(100),
  easing: spring(1, 80, 10, 0)
});
```

### Anti-Patrón (Importar Todo como Namespace si no es absolutamente necesario)
```javascript
// EVITAR en entornos de producción donde el tamaño del bundle es crítico:
import * as anime from 'animejs';

// ¿Por qué evitarlo? Al importar todo con '*', fuerzas al bundler a incluir
// adaptadores 3D, utilitarios de texto y todo el código aunque no lo uses.
```

---

## 📊 3. Tabla Comparativa de Importaciones Principales en v4

| Función / Primitiva | Módulo de Origen | ¿Para qué sirve? |
| :--- | :--- | :--- |
| `animate(targets, params)` | Core | Crea y ejecuta una animación simple o múltiple. |
| `createTimeline(params)` | Timeline | Crea un orquestador para sincronizar múltiples transiciones. |
| `createTimer(params)` | Timer | Crea un temporizador independiente con callbacks de bucle. |
| `stagger(val, options)` | Utilities | Genera retardos o valores escalonados entre elementos de una colección. |
| `spring(mass, stiff, damp, vel)`| Easings | Genera una curva física elástica de resorte en tiempo real. |
