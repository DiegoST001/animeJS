# Módulo 02 — Lección 01: Targets y Selección de Objetivos en v4

> **Nivel**: 1 (Principiante)  
> **Referencia Oficial**: [Animation -> Targets](https://animejs.com/documentation/)

---

## 🎯 1. Objetivos de Aprendizaje

1. Dominar los cuatro tipos de objetivos (`targets`) aceptados por Anime.js v4: Selectores CSS, Nodos DOM, Objetos JavaScript abstractos y Colecciones mixtas.
2. Comprender por qué el parámetro `targets` es obligatorio y cómo procesa el motor internamente las listas de nodos.
3. Optimizar la selección para animaciones masivas (1,000+ elementos).

---

## ⚙️ 2. Tipos Soportados en `targets`

| Tipo de Target | Sintaxis de Ejemplo | ¿Cuándo usarlo? |
| :--- | :--- | :--- |
| **Selector CSS (String)** | `targets: '.tarjeta, #hero-title'` | El método más común en Vanilla JS. Selecciona automáticamente todos los elementos coincidentes del DOM. |
| **Nodo DOM (Element)** | `targets: document.getElementById('box')` | Ideal en React o cuando ya tienes la referencia en memoria. |
| **NodeList / Array** | `targets: document.querySelectorAll('.item')` | Para colecciones iterables o combinaciones de elementos heterogéneos. |
| **Objeto JavaScript** | `targets: miObjetoEstado` | Para animar variables numéricas abstractas (contadores, física en juegos, score). |

---

## 🧠 3. El "Porqué" Interno: Resolución Única de Targets

Cuando llamas a `animate({ targets: '.caja' })`, Anime.js v4 normaliza inmediatamente la entrada en un arreglo plano de instancias individuales. Esto significa que si pasas 10 elementos `.caja`, el motor puede calcular de forma independiente propiedades personalizadas basadas en el índice de cada elemento (`i`).
