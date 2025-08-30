// ===== Configuración Three.js =====
const canvas = document.getElementById("bg");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
camera.position.z = 5;

// ===== Estrellas =====
function createStars(count) {
  const geometry = new THREE.BufferGeometry();
  const positions = [];
  for (let i = 0; i < count; i++) {
    positions.push((Math.random() - 0.5) * 2000);
    positions.push((Math.random() - 0.5) * 2000);
    positions.push((Math.random() - 0.5) * 2000);
  }
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 2.5, // más grandes
    transparent: true,
    opacity: 0.9
  });

  const stars = new THREE.Points(geometry, material);
  scene.add(stars);
  return stars;
}
const stars = createStars(7000);

// ===== Estrellas fugaces =====
let shootingStars = [];
function createShootingStar() {
  const geometry = new THREE.SphereGeometry(1.5, 8, 8); // más grandes
  const material = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const star = new THREE.Mesh(geometry, material);
  star.position.set(Math.random() * 400 - 200, Math.random() * 200 - 100, -500);
  star.userData.velocity = new THREE.Vector3(-2 - Math.random()*3, -1 - Math.random()*2, 12);
  scene.add(star);
  shootingStars.push(star);
}

// Crear más seguido
setInterval(() => {
  if (Math.random() > 0.3) createShootingStar();
}, 1200);

// ===== Variables animación =====
let starPulse = 0;
let mouseX = 0, mouseY = 0;

// Mouse parallax
document.addEventListener("mousemove", (e) => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
});

// ===== Animación =====
function animate() {
  requestAnimationFrame(animate);

  // Estrellas parpadeando más rápido
  starPulse += 0.08;
  stars.material.size = 2.5 + Math.sin(starPulse) * 1.2;
  stars.material.opacity = 0.7 + Math.sin(starPulse * 1.3) * 0.3;

  // Rotación lenta del fondo
  stars.rotation.y += 0.0008;
  stars.rotation.x += 0.0003;

  // Parallax con el mouse
  camera.position.x += (mouseX * 10 - camera.position.x) * 0.05;
  camera.position.y += (-mouseY * 10 - camera.position.y) * 0.05;

  // Estrellas fugaces movimiento
  shootingStars.forEach((star, i) => {
    star.position.add(star.userData.velocity);
    if (star.position.z > 50) {
      scene.remove(star);
      shootingStars.splice(i, 1);
    }
  });

  renderer.render(scene, camera);
}
animate();

// ===== Resize responsivo =====
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ===== Interacción Flecha =====
document.querySelector(".scroll-down").addEventListener("click", () => {
  document.getElementById("logo-screen").classList.remove("active");
  setTimeout(() => {
    document.getElementById("logo-screen").classList.add("hidden");
    document.getElementById("main-content").classList.remove("hidden");
  }, 1000);
});
