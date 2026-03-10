import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeBackground = () => {
    const mountRef = useRef(null);

    useEffect(() => {
        const el = mountRef.current;
        if (!el) return;

        // Scene
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, el.clientWidth / el.clientHeight, 0.1, 1000);
        camera.position.z = 5;

        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(el.clientWidth, el.clientHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        el.appendChild(renderer.domElement);

        // Stars geometry
        const starCount = 2000;
        const positions = new Float32Array(starCount * 3);
        const colors = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 40;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 40;
            const isBlue = Math.random() > 0.5;
            colors[i * 3] = isBlue ? 0 : 0.75;
            colors[i * 3 + 1] = isBlue ? 0.83 : 0;
            colors[i * 3 + 2] = isBlue ? 1 : 1;
        }

        const starGeo = new THREE.BufferGeometry();
        starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const starMat = new THREE.PointsMaterial({
            size: 0.04,
            vertexColors: true,
            transparent: true,
            opacity: 0.7,
        });

        const stars = new THREE.Points(starGeo, starMat);
        scene.add(stars);

        // Floating grid plane
        const gridHelper = new THREE.GridHelper(30, 30, 0x003a6b, 0x001428);
        gridHelper.position.y = -3;
        gridHelper.material.opacity = 0.15;
        gridHelper.material.transparent = true;
        scene.add(gridHelper);

        let frame = 0;
        const animate = () => {
            frame++;
            stars.rotation.y += 0.0003;
            stars.rotation.x += 0.0001;
            gridHelper.position.y = -3 + Math.sin(frame * 0.005) * 0.3;
            renderer.render(scene, camera);
        };

        const animId = setInterval(animate, 1000 / 60);

        // Resize handler
        const handleResize = () => {
            if (!el) return;
            camera.aspect = el.clientWidth / el.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(el.clientWidth, el.clientHeight);
        };
        window.addEventListener('resize', handleResize);

        return () => {
            clearInterval(animId);
            window.removeEventListener('resize', handleResize);
            el.removeChild(renderer.domElement);
            renderer.dispose();
        };
    }, []);

    return (
        <div
            ref={mountRef}
            aria-hidden="true"
            style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}
        />
    );
};

export default ThreeBackground;
