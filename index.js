// File: index.js

// Lấy phần tử
const navBar = document.getElementById('navBar');
const toggleBtn = document.getElementById('toggleBtn'); // ID mới trong HTML

if (toggleBtn && navBar) {
    toggleBtn.addEventListener('click', () => {
        // 1. Toggle class 'active' cho MENU (để hiện/ẩn menu)
        navBar.classList.toggle('active');

        // 2. Toggle class 'active' cho NÚT BẤM (để đổi icon)
        toggleBtn.classList.toggle('active');
    });
}

// (Tùy chọn) Click ra ngoài thì đóng
document.addEventListener('click', (event) => {
    if (navBar.classList.contains('active') && 
        !navBar.contains(event.target) && 
        !toggleBtn.contains(event.target)) {
        
        // Xóa class active ở cả 2 nơi
        navBar.classList.remove('active');
        toggleBtn.classList.remove('active');
    }
});

// Phần User Dropdown
const userBtn = document.getElementById('userBtn');
const userDropdown = document.getElementById('userDropdown');
if (userBtn && userDropdown) {
    userBtn.addEventListener('click', () => {
        userDropdown.classList.toggle('active');
    });
    // 2. Bấm ra ngoài khoảng trống thì đóng menu
        document.addEventListener('click', (e) => {
            // Nếu click KHÔNG nằm trong menu VÀ KHÔNG nằm trong nút bấm
            if (!userDropdown.contains(e.target) && !userBtn.contains(e.target)) {
                userDropdown.classList.remove('active');
            }
        });
}

// -----------------------phần silde show
const images = [
    "./images/workshops.png",
    "./images/banner_3.jpg"
   
];

let currentIndex = 0;
const slideShow = document.getElementById('slideShow');

function changeImage() {
    currentIndex ++;
    if (currentIndex >= images.length) {
       currentIndex = 0;
    }
    slideShow.src = images[currentIndex];

}

setInterval(changeImage, 5000);