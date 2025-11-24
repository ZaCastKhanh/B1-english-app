class AvatarManager {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.robot = null;
        this.isTalking = false;
        this.clock = new THREE.Clock();

        this.init();
    }

    init() {
        // Scene Setup
        this.scene = new THREE.Scene();
        // Transparent background
        this.scene.background = null;

        // Camera
        this.camera = new THREE.PerspectiveCamera(50, 200 / 300, 0.1, 1000);
        this.camera.position.z = 5;
        this.camera.position.y = 0.5;

        // Renderer
        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        this.renderer.setSize(200, 300);
        this.container.appendChild(this.renderer.domElement);

        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
        this.scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
        dirLight.position.set(5, 5, 5);
        this.scene.add(dirLight);

        // Create Robot
        this.createRobot();

        // Animation Loop
        this.animate();
    }

    createRobot() {
        this.robot = new THREE.Group();

        // Materials
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0x4f46e5, roughness: 0.3, metalness: 0.5 });
        const headMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 });
        const eyeMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
        const glowMat = new THREE.MeshBasicMaterial({ color: 0xec4899 });

        // Body (Cylinder)
        const bodyGeo = new THREE.CylinderGeometry(0.6, 0.4, 1.2, 32);
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.position.y = -0.6;
        this.robot.add(body);

        // Head (Sphere)
        const headGeo = new THREE.SphereGeometry(0.5, 32, 32);
        this.head = new THREE.Mesh(headGeo, headMat);
        this.head.position.y = 0.4;
        this.robot.add(this.head);

        // Eyes
        const eyeGeo = new THREE.SphereGeometry(0.08, 16, 16);

        const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
        leftEye.position.set(-0.2, 0.5, 0.4);
        this.robot.add(leftEye);

        const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
        rightEye.position.set(0.2, 0.5, 0.4);
        this.robot.add(rightEye);

        // Antenna
        const antStemGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.3);
        const antStem = new THREE.Mesh(antStemGeo, bodyMat);
        antStem.position.set(0, 0.9, 0);
        this.robot.add(antStem);

        const antBulbGeo = new THREE.SphereGeometry(0.1);
        const antBulb = new THREE.Mesh(antBulbGeo, glowMat);
        antBulb.position.set(0, 1.1, 0);
        this.robot.add(antBulb);

        // Arms
        const armGeo = new THREE.CapsuleGeometry(0.15, 0.6, 4, 8);

        this.leftArm = new THREE.Mesh(armGeo, bodyMat);
        this.leftArm.position.set(-0.8, -0.4, 0);
        this.leftArm.rotation.z = 0.2;
        this.robot.add(this.leftArm);

        this.rightArm = new THREE.Mesh(armGeo, bodyMat);
        this.rightArm.position.set(0.8, -0.4, 0);
        this.rightArm.rotation.z = -0.2;
        this.robot.add(this.rightArm);

        this.scene.add(this.robot);
    }

    setTalking(talking) {
        this.isTalking = talking;
        const bubble = document.getElementById('avatar-bubble');
        // Simple visual cue if needed
    }

    showBubble(text) {
        const bubble = document.querySelector('.avatar-bubble');
        const bubbleText = document.getElementById('avatar-text');
        bubbleText.textContent = text;
        bubble.classList.add('visible');

        // Hide after 3 seconds
        setTimeout(() => {
            bubble.classList.remove('visible');
        }, 3000);
    }

    animate() {
        requestAnimationFrame(this.animate.bind(this));

        const time = this.clock.getElapsedTime();

        if (this.robot) {
            // Idle floating
            this.robot.position.y = Math.sin(time * 2) * 0.05;

            // Talking animation (Head bobbing)
            if (this.isTalking) {
                this.head.rotation.x = Math.sin(time * 15) * 0.1;
                this.head.scale.y = 1 + Math.sin(time * 20) * 0.05;
            } else {
                this.head.rotation.x = 0;
                this.head.scale.y = 1;
            }

            // Arm sway
            this.leftArm.rotation.z = 0.2 + Math.sin(time * 3) * 0.1;
            this.rightArm.rotation.z = -0.2 - Math.sin(time * 3) * 0.1;
        }

        this.renderer.render(this.scene, this.camera);
    }
}
