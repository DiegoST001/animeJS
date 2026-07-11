/**
 * ============================================================================
 * MÓDULO 15 — LABORATORIO DE ADAPTERS & THREE.JS (NEW EN V4)
 * Archivo pedagógico con comentarios línea a línea explicando el porqué
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('✔ Laboratorio Módulo 15 inicializado.');
  initThreeJsEscena();
});

/**
 * Escena WebGL 3D con Three.js animada por el motor de Anime.js
 * ¿Por qué? Te demuestra en vivo cómo interpolar las propiedades mesh.rotation y mesh.position en 3D.
 */
function initThreeJsEscena() {
  const contenedor = document.getElementById('threejs-canvas-zone');
  const btnRotar = document.getElementById('btn-anim-three');
  const btnLevitar = document.getElementById('btn-levitar-three');

  if (!contenedor || typeof THREE === 'undefined') return;

  // 1. Configuración del motor WebGL Three.js
  const w = contenedor.clientWidth || 400;
  const h = 200;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000);
  camera.position.z = 4.5;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(w, h);
  contenedor.innerHTML = '';
  contenedor.appendChild(renderer.domElement);

  // 2. Creación de Malla 3D (Cubo Estilizado) e Iluminación
  const geom = new THREE.BoxGeometry(1.2, 1.2, 1.2);
  const mat = new THREE.MeshStandardMaterial({ color: 0xff4757, roughness: 0.3, metalness: 0.2 });
  const cubo = new THREE.Mesh(geom, mat);
  cubo.rotation.x = 0.4;
  cubo.rotation.y = 0.6;
  scene.add(cubo);

  const light = new THREE.DirectionalLight(0xffffff, 2.5);
  light.position.set(3, 4, 5);
  scene.add(light);
  scene.add(new THREE.AmbientLight(0xffffff, 0.5));

  // 3. Render Loop continuo para refrescar WebGL
  function bucleRender() {
    renderer.render(scene, camera);
    requestAnimationFrame(bucleRender);
  }
  bucleRender();

  // 4. Conexión de Anime.js a las propiedades vectoriales de Three.js
  btnRotar?.addEventListener('click', () => {
    if (window.anime) {
      window.anime({
        targets: cubo.rotation,
        y: cubo.rotation.y + Math.PI * 2,
        duration: 2000,
        easing: 'easeInOutCubic',
        begin: () => logMod15('Three.js -> Interpolando rotación vectorial Y 360 grados')
      });
    }
  });

  btnLevitar?.addEventListener('click', () => {
    if (window.anime) {
      window.anime({
        targets: cubo.position,
        y: [0, 0.8, 0],
        duration: 1600,
        easing: 'spring(1, 80, 10, 0)',
        begin: () => logMod15('Three.js -> Levitando cubo 3D con física Spring')
      });
    }
  });
}

function logMod15(msg) {
  const consola = document.getElementById('consola-mod15');
  if (!consola) return;
  const li = document.createElement('li');
  li.textContent = `[MOD 15] ${msg}`;
  consola.prepend(li);
}
