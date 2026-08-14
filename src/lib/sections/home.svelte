<script>

    import { onMount } from 'svelte';
    import * as THREE from 'three';
    import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
    import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';

    onMount(()=>{
         // Basic Scene Setup
const canvasWidth = window.innerWidth;
const canvasHeight = window.innerHeight;
const canvas = document.getElementById('myCanvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  antialias: true,
  alpha: true
});
scene.background = null;//new THREE.Color(0xffffff); // Sets a light blue background
renderer.setSize(canvasWidth, canvasHeight);
renderer.setClearColor(0x000000, 0);

const textureLoader = new THREE.TextureLoader();
const texture = textureLoader.load(''); // Example texture URL

const rgbeloader = new RGBELoader();
rgbeloader.load('/rural_asphalt_road_1k.hdr', (texture) => {
  texture.mapping = THREE.EquirectangularReflectionMapping;
  scene.environment = texture; // Use the HDR texture as the environment map
  scene.background = ''; // Optionally set the scene's background to the HDR
});

var loadedModel = null;
var logoCurveMesh;
// GLTFLoader to load a 3D model
const loader = new GLTFLoader();
loader.load(
  // URL to the GLTF/GLB model
   '/portfolio-2026-4.glb', // Example GLTF model URL, // Example GLTF model URL
  function (gltf) {
    loadedModel = gltf.scene;
    loadedModel.position.set(0, 0, 0); // Adjust position
    scene.add(loadedModel);
    //console.table(gltf.scene.children);
    logoCurveMesh = gltf.scene.getObjectByName('Curve');
    logoCurveMesh.material.metalness = 1.2; // Set metalness to 0.9 (adjust as needed)
    logoCurveMesh.material.roughness = 0.5;  // Adjust roughness for desired reflection
    logoCurveMesh.material.needsUpdate = false; // Important to update the material
  },
  undefined, // onProgress callback is not used
  function (error) {
    //console.error('An error occurred while loading the GLTF model:', error);
  }
);



// Positioning Camera
camera.position.y = -0.1;
camera.position.z = 1.5;
// Studio Lighting Setup
// Soft Ambient Light
const ambientLight = new THREE.AmbientLight(0xffffff, 0); // Soft global illumination
//scene.add(ambientLight);

// Spotlights to simulate studio lighting
const spotLight1 = new THREE.PointLight(0xffffff, 10); // Brightness increased
spotLight1.position.set(0, 0, 5);
spotLight1.angle = Math.PI / 360;
spotLight1.penumbra = 0.2; // Soft edges
spotLight1.castShadow = false;
scene.add(spotLight1);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1); // White light, full intensity
directionalLight.position.set(-5, 0, 0); // Position of the light source
directionalLight.target.position.set(0, 0, 0); // Pointing towards the origin
scene.add(directionalLight);
scene.add(directionalLight.target);

const directionalLight1 = new THREE.DirectionalLight(0xffffff, 1); // White light, full intensity
directionalLight1.position.set(5, 0, 0); // Position of the light source
directionalLight1.target.position.set(0, 0, 0); // Pointing towards the origin
scene.add(directionalLight1);
scene.add(directionalLight1.target);

const directionalLight2 = new THREE.DirectionalLight(0xffffff, 1); // White light, full intensity
directionalLight2.position.set(0, -5, 0); // Position of the light source
directionalLight2.target.position.set(0, 0, 0); // Pointing towards the origin
scene.add(directionalLight2);
scene.add(directionalLight2.target);

const directionalLight3 = new THREE.DirectionalLight(0xffffff, 1); // White light, full intensity
directionalLight3.position.set(0, 5, 0); // Position of the light source
directionalLight3.target.position.set(0, 0, 0); // Pointing towards the origin
scene.add(directionalLight3);
scene.add(directionalLight3.target);


// Render Loop
function animate() {
  requestAnimationFrame(animate);

  // Rotate the cylinder        
  if (loadedModel) {
    
    // loadedModel.rotation.y += 0.001; // Rotate around the Y axis
  }


  renderer.render(scene, camera);
}
animate();

// Handle window resize
window.addEventListener('resize', () => {
  const width = window.innerWidth;
const height = window.innerHeight;
  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
});
document.querySelector('#home').addEventListener('mousemove',(e)=>{
logoCurveMesh.rotation.z = (e.clientX - (window.innerWidth/2)) * 0.0006;  
logoCurveMesh.rotation.x = (3.14/2)+(e.clientY - (window.innerHeight/2)) * -0.0006;
})
    })

</script>

<section class="grid-center position-relative">
<canvas id="myCanvas" class="threejslogo"></canvas> 
    <div>
        <h1>
            <span>&nbsp;</span>
        <span>ABHISHEK</span>
        <span>&nbsp;</span>
        <span>&nbsp;</span>
        <span>BHARDWAJ</span>
        </h1>
        <h2 class="text-center">WEB <span class="main-color-text">DESIGNER</span> & DEVELOPER</h2>
    </div>
</section>
<style>
    .threejslogo {
        
    position: absolute;
    top:50%;
    left:50%;
    transform: translate(-50%, -50%);
  pointer-events: none;
  display: block;
  z-index: 100;
  /* filter: drop-shadow(0 0 100px var(--main-color)); */
  mask-image: 
   radial-gradient(circle at center, black 0%, transparent 70%),
   linear-gradient(#000 0 0);
        }
</style>