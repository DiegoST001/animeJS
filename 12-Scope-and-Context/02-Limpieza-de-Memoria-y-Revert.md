# Módulo 12 — Lección 02: Limpieza de Memoria y Reversión (`revert`)

> **Nivel**: 4 (Avanzado)  
> **Referencia Oficial**: [Scope -> Methods](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Dominar el método `scope.revert()` para restaurar el DOM a su estado original exacto (eliminando estilos en línea inyectados).
2. Comprender cómo integrar `revert()` en el *cleanup* de frameworks modernos (`useEffect` en React, `onUnmounted` en Vue).

---

## 🧹 2. El "Porqué": Zero Memory Leaks

Cuando animas un elemento, los motores insertan estilos en línea (`style="transform: ...; opacity: ..."`). Si desmontas y vuelves a montar el componente sin limpiar, acumulas oyentes y estilos huérfanos.
Llamar a `scope.revert()` elimina de un solo golpe todas las animaciones activas, temporizadores y estilos computados creados dentro de ese contexto.

---

## 💻 3. Ejemplo en React / Micro-Frontends

```javascript
// Al montar:
const scope = createScope({ root: containerRef.current });
scope.add(() => {
  animate('.item', { opacity: [0, 1] });
});

// Al desmontar (función de retorno en useEffect):
scope.revert();
```
