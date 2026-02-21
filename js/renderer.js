import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// create scene ref in boardBuilder
Scene = new THREE.Scene();

// renderer
var renderer = new THREE.WebGLRenderer({ canvas: board_renderer, alpha: true, antialias: true});
renderer.setClearColor(0xffffff, 0);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio( window.devicePixelRatio );
renderer.toneMapping = THREE.ReinhardToneMapping;
renderer.toneMappingExposure = 2.3;
renderer.shadowMap.enabled = true;
renderer.gammaOutput = true;
renderer.gammaFactor = 2.2;
renderer.outputEncoding = THREE.sRGBEncoding;

// camera
var camera = new THREE.PerspectiveCamera(DB.viewer.fov, window.innerWidth / window.innerHeight, .1, 1000 );
camera.position.x = 1;
camera.position.y = 0.5;
camera.position.z = 1;
Scene.add(camera);

var controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.1;
controls.enableZoom = true;
controls.enablePan = false;

window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
});


$('#share_button').click(function(){
    $('#share_popup_container').css("display","flex");
    var img = new Image();
    renderer.render(Scene, camera);
    img.src = renderer.domElement.toDataURL();
    $('#popup_image_container').append(img);
});

// grid
/*
var grid = new THREE.GridHelper(DB.viewer.grid.size, DB.viewer.grid.divs,
                                new THREE.Color(parseInt(DB.viewer.grid.color)),
                                new THREE.Color(parseInt(DB.viewer.grid.color_axis)));
Scene.add(grid);
*/

// lighting
lights = new LightSetup(Scene);

// update loop
function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(Scene, camera);
}
animate();
