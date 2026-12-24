import * as THREE from 'three';
import { io } from 'socket.io-client';

export function startNetwork(scene, camera) {
  const socket = io();
  const others = {};
  socket.on('move', (p) => {
    if (!others[p.id]) {
      others[p.id] = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.3, 1),
        new THREE.MeshStandardMaterial({ color: 0xff5533 }));
      scene.add(others[p.id]);
    }
    others[p.id].position.set(p.x, 0.8, p.z);
    others[p.id].rotation.y = p.r;
  });
  socket.on('left', (id) => {
    if (others[id]) scene.remove(others[id]);
    delete others[id];
  });
    setInterval(() => socket.emit('move',
    { x: camera.position.x, z: camera.position.z, r: camera.rotation.y }), 100);
  return socket;
}