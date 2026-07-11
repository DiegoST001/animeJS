# Módulo 01 — Lección 01: Instalación y Formatos de Empaquetado (Installation)

> **Nivel**: 1 (Principiante)  
> **Referencia Oficial**: [https://animejs.com/documentation/getting-started/installation](https://animejs.com/documentation/getting-started/installation)

---

## 🎯 1. Objetivos de Aprendizaje

1. Dominar todos los métodos oficiales de instalación de Anime.js v4 (NPM, Yarn, pnpm, CDN y descarga local).
2. Comprender por qué es clave elegir entre **ES Modules (`import`)**, **UMD / IIFE** o importación selectiva.
3. Evaluar el impacto en el tamaño final del *bundle* de producción y cómo funciona el *tree-shaking*.

---

## 📦 2. Métodos de Instalación Oficiales

### 1. Vía Gestores de Paquetes (Recomendado para Proyectos Modernos)
Para aplicaciones con bundlers como Vite, Next.js, Webpack o Astro:
```bash
# Instalación con NPM
npm install animejs --save

# Instalación con pnpm
pnpm add animejs

# Instalación con Yarn
yarn add animejs
```
> **¿Por qué usar un gestor de paquetes?** Permite gestionar versiones semánticas y habilita el *tree-shaking* automático, evitando incluir en tu código funciones de la librería que nunca llamas.

---

### 2. Vía CDN (Para Proyectos Rápidos, HTML puro o Prototipos)
Si estás creando un archivo HTML independiente sin proceso de compilación de Node.js:
```html
<!-- Carga en <head> o antes de cerrar </body> -->
<script src="https://cdn.jsdelivr.net/npm/animejs@3.2.2/lib/anime.min.js"></script>
```

---

## 🧠 3. El "Porqué" del Tamaño del Bundle en v4

Una de las críticas a las librerías de animación tradicionales es el "bloatware" (peso extra en el navegador por incluir cientos de funciones que el proyecto no usa). 
Julian Garnier diseñó **Anime.js v4** para ser **100% modular**:
- Si tu proyecto solo anima traslaciones con `animate()`, tu bundler empaquetará únicamente las clases del motor central.
- Si no utilizas el módulo `Draggable` ni `SVG morphTo`, esos sub-módulos no sumarán ni un solo byte a tu archivo JS final de producción.
