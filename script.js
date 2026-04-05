document.addEventListener('DOMContentLoaded', () => {
    // --- 0. Khởi tạo nút bấm Chuyển Chế Độ ---
    // Tạo nút bấm bằng JS để không cần sửa từng file HTML
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'mode-toggle-btn';
    toggleBtn.innerText = 'Chế độ: Rùng rợn 👻';
    document.body.appendChild(toggleBtn);

    // Mặc định ban đầu bật chế độ rùng rợn
    document.body.classList.add('spooky-mode');

    toggleBtn.addEventListener('click', () => {
        const isSpooky = document.body.classList.toggle('spooky-mode');
        
    if (isSpooky) {
        toggleBtn.innerText = 'Chế độ: Rùng rợn 👻';
        toggleBtn.style.borderColor = '#ff3333';
        toggleBtn.style.color = '#ff3333';
        // Bật lại sương mù
        const canvas = document.getElementById('ghostly-atmosphere');
        if (canvas) canvas.style.display = 'block';
    } else {
        toggleBtn.innerText = 'Chế độ: Bình thường 📖';
        toggleBtn.style.borderColor = '#333';
        toggleBtn.style.color = '#333';
        // Tắt sương mù
        const canvas = document.getElementById('ghostly-atmosphere');
        if (canvas) canvas.style.display = 'none';
    }
    });
    
    // --- 1. Khởi tạo Canvas cho Hiệu ứng Sương Mù & Tro Tàn ---
    initGhostlyAtmosphere();

    // --- 2. Hiệu ứng Hiện hình (Fade-in) từ bóng tối cho Container ---
    const container = document.querySelector('.container');
    if (container) {
        container.style.opacity = '0';
        container.style.transform = 'translateY(20px)';
        container.style.transition = 'opacity 1.2s ease, transform 1s ease';

        setTimeout(() => {
            container.style.opacity = '1';
            container.style.transform = 'translateY(0)';
        }, 200);
    }

    // --- 3. Xử lý Menu Active ---
    const currentLocation = window.location.pathname;
    const navLinks = document.querySelectorAll('nav ul li a');
    
    let currentPageFound = false;
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (currentLocation.endsWith(href) && href !== 'index.html' && href !== '') {
            link.classList.add('active');
            currentPageFound = true;
        } 
    });

    if (!currentPageFound && (currentLocation.endsWith('/') || currentLocation.endsWith('index.html'))) {
        const homeLink = document.querySelector('nav ul li a[href="index.html"]');
        if(homeLink) homeLink.classList.add('active');
    }

    // --- 4. Hiệu ứng gửi form ---
    const contactForm = document.querySelector('#contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            contactForm.style.animation = 'shake 0.5s';
            setTimeout(() => {
                alert('Lời nhắn của bạn đã được gửi vào cõi sương mù... Tác giả sẽ sớm nhận được.');
                contactForm.reset();
                contactForm.style.animation = '';
            }, 500);
        });
    }
});

// =========================================================
// PHẦN XỬ LÝ CHÍNH CHO HIỆU ỨNG SƯƠNG MÙ & TRO TÀN
// =========================================================
function initGhostlyAtmosphere() {
    // Tạo phần tử Canvas và thêm vào body
    const canvas = document.createElement('canvas');
    canvas.id = 'ghostly-atmosphere';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    // Cấu hình kích thước Canvas
    let width, height;
    function setCanvasSize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize); // Tự động đổi kích thước khi resize cửa sổ

    // Cấu hình hạt bụi tro (Ash Particles)
    const particles = [];
    const particleCount = 60; // Số lượng hạt bụi

    // Cấu hình khối sương mờ (Mist Clouds)
    const mists = [];
    const mistCount = 15; // Số lượng khối sương

    // --- Khởi tạo các Hạt Bụi Tro ---
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.5 + 0.5, // Kích thước hạt nhỏ
            speedX: Math.random() * 0.4 - 0.2,   // Di chuyển ngang nhẹ
            speedY: Math.random() * 0.8 + 0.2,   // Rơi xuống chậm
            opacity: Math.random() * 0.5 + 0.1  // Độ mờ khác nhau
        });
    }

    // --- Khởi tạo các Khối Sương Mờ ---
    for (let i = 0; i < mistCount; i++) {
        mists.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 150 + 100, // Khối sương lớn
            speedX: Math.random() * 0.2 - 0.1,   // Di chuyển ngang cực chậm
            speedY: Math.random() * 0.1 - 0.05,  // Di chuyển dọc cực chậm
            opacity: Math.random() * 0.03 + 0.01 // Cực kỳ mờ
        });
    }

    // --- Hàm Vẽ và Cập nhật hiệu ứng ---
    function animate() {
        // Xóa canvas trước khi vẽ khung hình mới
        ctx.clearRect(0, 0, width, height);

        // 1. Vẽ Sương Mờ (Mist Clouds) trước (để nằm dưới bụi)
        for (let i = 0; i < mistCount; i++) {
            const m = mists[i];
            
            // Vẽ khối sương bằng Radial Gradient (tâm đậm, rìa mờ)
            ctx.beginPath();
            const gradient = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.radius);
            gradient.addColorStop(0, `rgba(100, 100, 100, ${m.opacity})`); // Màu xám tro mờ
            gradient.addColorStop(1, 'rgba(0, 0, 0, 0)'); // Trong suốt ở rìa

            ctx.fillStyle = gradient;
            ctx.arc(m.x, m.y, m.radius, 0, Math.random() * Math.PI * 2); // Vẽ vòng tròn sương
            ctx.fill();

            // Cập nhật vị trí sương
            m.x += m.speedX;
            m.y += m.speedY;

            // Xử lý khi sương ra khỏi màn hình (vòng lặp vô hạn)
            if (m.x > width + m.radius) m.x = -m.radius;
            else if (m.x < -m.radius) m.x = width + m.radius;
            if (m.y > height + m.radius) m.y = -m.radius;
            else if (m.y < -m.radius) m.y = height + m.radius;
        }

        // 2. Vẽ Hạt Bụi Tro (Ash Particles)
        for (let i = 0; i < particleCount; i++) {
            const p = particles[i];
            
            // Vẽ hạt bụi là vòng tròn nhỏ, hơi xám đỏ
            ctx.beginPath();
            ctx.fillStyle = `rgba(150, 150, 150, ${p.opacity})`; // Màu xám tro nhạt
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();

            // Cập nhật vị trí bụi (rơi xuống)
            p.x += p.speedX;
            p.y += p.speedY;

            // Xử lý khi bụi rơi xuống hết màn hình (xuất hiện lại ở trên)
            if (p.y > height) {
                p.x = Math.random() * width;
                p.y = -5; // Xuất hiện lại ngay trên đỉnh
                p.speedY = Math.random() * 0.8 + 0.2; // Reset tốc độ rơi
            }
        }

        // Gọi lại hàm animate cho khung hình tiếp theo
        requestAnimationFrame(animate);
    }

    // Bắt đầu vòng lặp animation
    animate();
}

// --- Keyframe Shake (Giữ nguyên) ---
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = `
@keyframes shake {
    0% { transform: translate(1px, 1px); }
    50% { transform: translate(-1px, -1px); }
    100% { transform: translate(1px, -1px); }
}
`;
document.head.appendChild(styleSheet);