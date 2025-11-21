import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { VRButton } from 'three/addons/webxr/VRButton.js';
import { Pane } from '../node_modules/tweakpane/dist/tweakpane.min.js';

/**
 *
 * @param {boolean} statsGL Show FPS, CPU, GPU monitoring
 * @returns 
 */
const createApp = async ({
        statsGL = false,
        axes = false,
        grid = false,
        gridSize = 10,
        gridDivisions = 10,
        verticalGrid = false,
        verticalGridSize = 10,
        verticalGridDivisions = 10,
        vr = false,

    } = {}) => {

    // Stats gl module
    let stats;
    if (statsGL) {
        const Stats = await import('../node_modules/stats-gl/dist/main.js');
        stats = new Stats.default({
            trackGPU: true,
        });
        document.body.appendChild(stats.dom);
    }

    // Renderer
    const renderer = new THREE.WebGLRenderer();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    document.body.appendChild( renderer.domElement )
    const canvas = renderer.domElement

    if ( canvas.parentNode.localName === 'body') {
        canvas.parentNode.style.margin = 0;
        canvas.parentNode.style.height = '100vh';
    }
    if (stats) {
        stats.init( renderer );
    }
    // VR
    if (vr) {
        document.body.appendChild(VRButton.createButton(renderer));
        renderer.xr.enabled = true;
    }

    // Scene
    const scene = new THREE.Scene();

    // Debug Pane
    const propertiesPane = new Pane({
        title: 'Properties', expanded: false
    });

    const helpersFolder = propertiesPane.addFolder({
        title: '🌐 World Helpers',
        expanded: false,
    })

    // Axes helper
    const axesHelper = new THREE.AxesHelper(5);
    scene.add( axesHelper );
    axesHelper.visible = axes;
    axesHelper.renderOrder = 999;
    axesHelper.material.depthTest = false;
    helpersFolder.addBinding(axesHelper, 'visible', { label: 'Axes' });

    // Grid helper
    const gridHelper = new THREE.GridHelper( gridSize, gridDivisions);
    scene.add( gridHelper );
    gridHelper.visible = grid;
    // console.log(gridHelper);
    gridHelper.material.depthTest = false;
    gridHelper.renderOrder = 998;
    helpersFolder.addBinding(gridHelper, 'visible', { label: 'Grid' });

    // Vertical grid helper
    const verticalGridHelper = new THREE.GridHelper( verticalGridSize, verticalGridDivisions);
    verticalGridHelper.rotation.x = Math.PI / 2;
    scene.add( verticalGridHelper );
    verticalGridHelper.visible = verticalGrid;
    helpersFolder.addBinding(verticalGridHelper, 'visible', { label: 'Vertical Grid' });

    // Camera
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight);
    camera.position.set(0, 0, 3);

    const cameraFolder = propertiesPane.addFolder({
        title: '📸 Camera', expanded: false,
    });
    const camPositionFolder = cameraFolder.addFolder({
        title: 'Position', expanded: true,
    });
        camPositionFolder.addBinding(camera.position, 'x', {
            readonly: true,
            label: 'X',
        });
        camPositionFolder.addBinding(camera.position, 'y', {
            readonly: true,
            label: 'Y',
        });
        camPositionFolder.addBinding(camera.position, 'z', {
            readonly: true,
            label: 'Z',
        });
    cameraFolder.addBinding(camera, 'zoom', { readonly: true});

     // Camera orbital controls
    const orbitControls = new OrbitControls(camera, renderer.domElement);
    orbitControls.enableDamping = true;

    const camControlFolder = cameraFolder.addFolder({
        title: 'Controls', expanded: false,
    });
    camControlFolder.addBinding(orbitControls, 'enableDamping', { label: 'Damping' });
    const targetCamFolder = camControlFolder.addFolder({
        title: 'Target', expanded: false,
    });
    targetCamFolder.addBinding(orbitControls.target, 'x', { label: 'x', readonly: true });
    targetCamFolder.addBinding(orbitControls.target, 'y', { label: 'y', readonly: true });
    targetCamFolder.addBinding(orbitControls.target, 'z', { label: 'z', readonly: true });

    // Stats inspector
    const statsFolder = propertiesPane.addFolder({ title: '📈 Stats', expanded: false });
    const memoryFolder = statsFolder.addFolder({ title: 'Memory' });
    memoryFolder.addBinding( renderer.info.memory, 'geometries', { readonly: true} );
    memoryFolder.addBinding( renderer.info.memory, 'textures', { readonly: true} );
    const renderFolder = statsFolder.addFolder({ title: 'Render' });
    renderFolder.addBinding( renderer.info.render, 'calls', { readonly: true} );
    renderFolder.addBinding( renderer.info.render, 'triangles', { readonly: true} );
    renderFolder.addBinding( renderer.info.render, 'points', { readonly: true} );
    renderFolder.addBinding( renderer.info.render, 'lines', { readonly: true} );
    const programsFolder = statsFolder.addFolder({ title: 'Programs' });
    programsFolder.addBinding( renderer.info.programs, 'length', { readonly: true, label: 'Count'} );

    // Scene Objects
    const objectsFolder = propertiesPane.addFolder({ title: '📦 Scene Objects', expanded: false });
    // objectsFolder.addBinding( scene, 'children', { readonly: true} );

    // Render loop
    const clock = new THREE.Clock();

    const renderProcess = {
        onRender: function(time) {
            // console.log(time);
        },
        onBeginRender: function() {
            // console.log('begin');
        },
        onEndRender: function() {
            // console.log('end');
        },

        loop: function() {
            this.onBeginRender();
            const time = clock.getElapsedTime();
            this.onRender(time);

            orbitControls.update();

            // if (stats) stats.begin();
            renderer.render(scene, camera);
            // if (stats) stats.end();
            if (stats) stats.update();
            this.onEndRender();
        }
    }

    renderer.setAnimationLoop( () => renderProcess.loop() );

    window.addEventListener('resize', () => {
        // Update camera
        camera.aspect = renderer.domElement.clientWidth / renderer.domElement.clientHeight;
        camera.updateProjectionMatrix();
        // Update renderer
        renderer.setSize( renderer.domElement.clientWidth, renderer.domElement.clientHeight, false);
    });

    return {
        canvas,
        scene,
        camera,
        orbitControls,
        renderer,
        renderProcess,
        debugPane: propertiesPane,
        propertiesPane,
        objectsFolder,
    };
};

export { createApp };