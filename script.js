const scene = document.getElementById('scene');
const music = document.getElementById('bgMusic');

function startJourney() {
    music.play();
    // Move to Page 2: Zoom In
    scene.style.transform = "translateZ(3000px)";
}

function goToInvitation() {
    // Move to Page 3: Slide Right (berarti wrapper geser kiri)
    scene.style.transform = "translateX(-3000px) translateZ(3000px)";
}

function accepted() {
    alert("Yeee! Gak sabar ketemu kamu di Tepian ❤️");
    // Move to Page 4: Slide Down (berarti wrapper geser ke atas)
    scene.style.transform = "translateX(-3000px) translateY(-3000px) translateZ(3000px)";
}

function goToClosing() {
    // Move to Page 5: Slide Down more
    scene.style.transform = "translateX(-3000px) translateY(-6000px) translateZ(3000px)";
}

// Fungsi tombol 'Gak Mau' yang lari-lari
function dodge(btn) {
    const x = Math.random() * (window.innerWidth - btn.clientWidth);
    const y = Math.random() * (window.innerHeight - btn.clientHeight);
    btn.style.position = 'absolute';
    btn.style.left = x + 'px';
    btn.style.top = y + 'px';
}