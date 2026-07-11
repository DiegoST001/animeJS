# Módulo 09 — Lección 02: Efectos Hacker y Descifrado (`scrambleText`)

> **Nivel**: 3 (Avanzado)  
> **Referencia Oficial**: [Text -> scrambleText](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Dominar el efecto de descifrado de texto o "terminal hacker" con `scrambleText`.
2. Personalizar el juego de caracteres de mezcla (`characters`), velocidad y retardo por símbolo.

---

## 💻 2. Implementación de `scrambleText`

Este efecto reemplaza temporalmente los caracteres originales con símbolos aleatorios antes de revelar la palabra real:

```javascript
import { animate } from 'animejs';

animate('.titulo-hacker', {
  // En v4 podemos pasar la configuración de scramble directamente
  scrambleText: {
    text: 'SISTEMA SEGURO INICIALIZADO',
    chars: '01#@%&!*?<>_',
    speed: 0.4
  },
  duration: 2000,
  easing: 'linear'
});
```
