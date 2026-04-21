const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('canvas-container').appendChild(renderer.domElement);

const particlesGeometry = new THREE.BufferGeometry();
const counts = 1000;
const positions = new Float32Array(counts * 3);

for (let i = 0; i < counts * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 10;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.02,
    color: 0x166534,
    transparent: true,
    opacity: 0.4
});

const particles = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particles);

const meshGeom = new THREE.IcosahedronGeometry(2, 1);
const meshMat = new THREE.MeshPhongMaterial({
    color: 0xdcfce7,
    wireframe: true,
    transparent: true,
    opacity: 0.1
});

const wireframe = new THREE.Mesh(meshGeom, meshMat);
scene.add(wireframe);

const light = new THREE.PointLight(0xffffff, 1);
light.position.set(5, 5, 5);
scene.add(light);

camera.position.z = 4;

let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) - 0.5;
    mouseY = (e.clientY / window.innerHeight) - 0.5;
});

function animate() {
    requestAnimationFrame(animate);
    particles.rotation.y += 0.0008;
    wireframe.rotation.y -= 0.0015;
    particles.position.x += (mouseX * 0.5 - particles.position.x) * 0.05;
    particles.position.y += (-mouseY * 0.5 - particles.position.y) * 0.05;
    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

const cursor = document.getElementById('magic-cursor');
document.addEventListener('mousemove', e => {
    cursor.style.top = e.clientY + 'px';
    cursor.style.left = e.clientX + 'px';

    const p = document.createElement('div');
    p.className = 'trail-particle';
    p.style.top = e.clientY + 'px';
    p.style.left = e.clientX + 'px';
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 800);
});

function navTo(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function popCert(src) {
    document.getElementById('overlay-img').src = src;
    document.getElementById('overlay').style.display = 'flex';
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
}, { threshold: 0.2 });

document.querySelectorAll('section').forEach(sec => observer.observe(sec));

VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
    max: 15,
    speed: 400,
    glare: true,
    "max-glare": 0.3
});