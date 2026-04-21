import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 80);

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('canvas'), antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
scene.add(ambientLight);

// 示例关键词数据
const words = [
    { text: '人工智能', weight: 100 },
    { text: '大数据', weight: 85 },
    { text: '云计算', weight: 80 },
    { text: '区块链', weight: 70 },
    { text: '物联网', weight: 75 },
    { text: '机器学习', weight: 90 },
    { text: '深度学习', weight: 88 },
    { text: '前端开发', weight: 65 },
    { text: '后端开发', weight: 68 },
    { text: '数据科学', weight: 72 },
    { text: '网络安全', weight: 60 },
    { text: '移动开发', weight: 55 },
    { text: 'DevOps', weight: 50 },
    { text: '微服务', weight: 58 },
    { text: '容器化', weight: 52 },
    { text: 'React', weight: 48 },
    { text: 'Vue', weight: 45 },
    { text: 'Node.js', weight: 47 },
    { text: 'Python', weight: 65 },
    { text: 'JavaScript', weight: 62 }
];

const wordMeshes = [];
const colors = [0xff6b6b, 0x4ecdc4, 0x45b7d1, 0x96ceb4, 0xfeca57, 0xff9ff3, 0x54a0ff];

function createWordCloud(layout = 'sphere') {
    // 清除旧文字
    wordMeshes.forEach(mesh => scene.remove(mesh));
    wordMeshes.length = 0;
    
    words.forEach((word, index) => {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        const fontSize = Math.max(16, word.weight / 3);
        canvas.width = 512;
        canvas.height = 128;
        
        context.fillStyle = '#' + colors[index % colors.length].toString(16).padStart(6, '0');
        context.font = `bold ${fontSize}px Arial`;
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(word.text, 256, 64);
        
        const texture = new THREE.CanvasTexture(canvas);
        const material = new THREE.SpriteMaterial({ map: texture });
        const sprite = new THREE.Sprite(material);
        
        let x, y, z;
        
        switch(layout) {
            case 'sphere':
                const phi = Math.acos(-1 + (2 * index) / words.length);
                const theta = Math.sqrt(words.length * Math.PI) * phi;
                const radius = 40;
                x = radius * Math.cos(theta) * Math.sin(phi);
                y = radius * Math.sin(theta) * Math.sin(phi);
                z = radius * Math.cos(phi);
                break;
            case 'helix':
                const angle = index * 0.5;
                const hRadius = 30;
                x = hRadius * Math.cos(angle);
                y = (index - words.length / 2) * 3;
                z = hRadius * Math.sin(angle);
                break;
            case 'grid':
                const gridSize = Math.ceil(Math.sqrt(words.length));
                x = (index % gridSize - gridSize / 2) * 15;
                y = (Math.floor(index / gridSize) - gridSize / 2) * 8;
                z = 0;
                break;
            default:
                x = (Math.random() - 0.5) * 80;
                y = (Math.random() - 0.5) * 60;
                z = (Math.random() - 0.5) * 40;
        }
        
        sprite.position.set(x, y, z);
        sprite.scale.set(word.weight / 3, word.weight / 12, 1);
        sprite.userData = word;
        
        scene.add(sprite);
        wordMeshes.push(sprite);
    });
}

createWordCloud('sphere');

// 动画
let autoRotate = true;
function animate() {
    requestAnimationFrame(animate);
    
    if (autoRotate) {
        scene.rotation.y += 0.002;
    }
    
    controls.update();
    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// 搜索功能
document.getElementById('searchBtn').addEventListener('click', () => {
    const query = document.getElementById('searchInput').value.toLowerCase();
    wordMeshes.forEach(mesh => {
        if (mesh.userData.text.toLowerCase().includes(query)) {
            mesh.material.opacity = 1;
            mesh.scale.multiplyScalar(1.2);
        } else {
            mesh.material.opacity = 0.2;
        }
    });
});

document.getElementById('animateBtn').addEventListener('click', () => {
    autoRotate = !autoRotate;
});

document.getElementById('layoutSelect').addEventListener('change', (e) => {
    createWordCloud(e.target.value);
});
