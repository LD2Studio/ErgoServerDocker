import { createApp } from '../../templates/webgl-app.js';
import * as THREE from 'three';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';

const app = await createApp({
    vr: true,
    statsGL: true,
});

const exrLoader = new EXRLoader();
const envMap = await exrLoader.loadAsync('../textures/IndoorEnvironmentHDRI020_4K_HDR.exr');
envMap.mapping = THREE.EquirectangularReflectionMapping;
app.scene.background = envMap;
app.scene.environment = envMap;
