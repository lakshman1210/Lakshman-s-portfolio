// --- Scroll/Fade-in Animations ---
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.hidden').forEach((el) => observer.observe(el));

// --- 3D Interactive Background Simulation ---
const canvas = document.querySelector('#bg-canvas');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // optimize performance
renderer.setSize(window.innerWidth, window.innerHeight);

camera.position.setZ(30);

// Background particles object
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 2000;
const posArray = new Float32Array(particlesCount * 3);

for(let i = 0; i < particlesCount * 3; i++) {
    // Spread them dynamically across the space
    posArray[i] = (Math.random() - 0.5) * 120;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

const particleColor = 0x66fcf1; // Accent matching
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.15,
    color: particleColor,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Center geometry piece
const torusGeometry = new THREE.TorusKnotGeometry(12, 3, 120, 20);
const torusMaterial = new THREE.PointsMaterial({ 
    size: 0.08, 
    color: 0x45a29e, // darker accent
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending
});
const torusKnot = new THREE.Points(torusGeometry, torusMaterial);
scene.add(torusKnot);

// Tracking mouse activity
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (event) => {
    // Normalize coordinates from -1 to 1
    mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
});

// Render/animation Loop
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    // Constant rotation logic
    particlesMesh.rotation.y = elapsedTime * -0.02;
    particlesMesh.rotation.x = elapsedTime * 0.01;
    
    torusKnot.rotation.y = elapsedTime * 0.08;
    torusKnot.rotation.x = elapsedTime * 0.04;
    torusKnot.rotation.z = elapsedTime * 0.02;

    // Soft camera tracking towards mouse pos for depth effect
    camera.position.x += (mouseX * 4 - camera.position.x) * 0.03;
    camera.position.y += (-mouseY * 4 - camera.position.y) * 0.03;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
}

animate();

// Resizing logic properly updating camera bounds
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
