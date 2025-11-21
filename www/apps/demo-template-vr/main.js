import { createApp } from '../../templates/webgl-app.js';
import * as THREE from 'three';
import { BoxLineGeometry } from 'three/addons/geometries/BoxLineGeometry.js';

const app = await createApp({
    // grid: true,
    vr: true,
});

app.camera.position.set(0, 2, 5);
app.camera.lookAt(0, 0, 0);

const cube = new THREE.Mesh(
    new THREE.BoxGeometry(1,1,1),
    new THREE.MeshMatcapMaterial({
        color: 'red',
    })
);

cube.position.set(0, 1, -2.5);
app.scene.add(cube);

const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.3, 32, 32),
    new THREE.MeshMatcapMaterial({
        color: 'green',
    })
);

sphere.position.set(0, 1.5, -2);
app.scene.add(sphere);


const virtualRoom = new THREE.LineSegments(
    new BoxLineGeometry(6, 6, 6, 10, 10, 10),
    new THREE.LineBasicMaterial({color: 0x808080})
);
virtualRoom.geometry.translate(0, 3, 0);
app.scene.add(virtualRoom);