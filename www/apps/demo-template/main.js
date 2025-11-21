import { createApp } from '../../templates/webgl-app.js';
import * as THREE from 'three';

const app = await createApp({
    grid: true,
    statsGL: true
});

// const cube = new THREE.Mesh(
//     new THREE.BoxGeometry(1,1,1),
//     new THREE.MeshMatcapMaterial({
//         color: 'red',
//     })
// );

// app.scene.add(cube);

