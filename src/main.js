import * as THREE from 'three';
import { startGestures } from './gestures.js';
import './login.js';
import { startNetwork } from './network.js';
import { startChat } from './chat.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 1.6, 5);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 2));
scene.add(new THREE.GridHelper(20, 20));

const box = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshStandardMaterial({ color: 0x3377ff })
);
box.position.y = 0.5;
scene.add(box);

const keys = {};
function addSlab(w, h, d, x, y, z, color) {
  const slab = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    new THREE.MeshStandardMaterial({ color })
  );
  slab.position.set(x, y, z);
  scene.add(slab);
}

addSlab(20, 0.1, 20, 0, -0.06, 0, 0x555555);  // floor
addSlab(20, 4, 0.2, 0, 2, -10, 0xddccbb);     // back wall
addSlab(20, 4, 0.2, 0, 2, 10, 0xddccbb);      // front wall
addSlab(0.2, 4, 20, -10, 2, 0, 0xbbaa99);     // left wall
addSlab(0.2, 4, 20, 10, 2, 0, 0xbbaa99);      // right wall
addEventListener('keydown', (e) => (keys[e.key] = true));
addEventListener('keyup', (e) => (keys[e.key] = false));

renderer.setAnimationLoop(() => {
  if (keys.ArrowUp) camera.translateZ(-0.05);
  if (keys.ArrowDown) camera.translateZ(0.05);
  if (keys.ArrowLeft) camera.rotation.y += 0.02;
  if (keys.ArrowRight) camera.rotation.y -= 0.02;
    camera.position.x = Math.max(-9.5, Math.min(9.5, camera.position.x));
  camera.position.z = Math.max(-9.5, Math.min(9.5, camera.position.z));
  renderer.render(scene, camera);
});

let gesture = 'None';
startGestures((g) => (gesture = g));

setInterval(() => {
  keys.ArrowUp = gesture === 'Pointing_Up';
  keys.ArrowLeft = gesture === 'Victory';
  keys.ArrowRight = gesture === 'Closed_Fist';
}, 50);
addEventListener('logged-in', () => startChat(startNetwork(scene, camera)));