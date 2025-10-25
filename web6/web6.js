// ==================== LOADING SPINNER ====================
window.addEventListener('load', function() {
    const spinner = document.getElementById('loadingSpinner');
    setTimeout(() => {
        spinner.classList.add('AnDi');
    }, 500);
});

// ==================== MOBILE MENU TOGGLE ====================
const menuToggle = document.getElementById('menuToggle');
const menuChinh = document.getElementById('menuChinh');

if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        menuChinh.classList.toggle('MoMenu');
    });
}

// Đóng menu khi click vào link
const menuLinks = menuChinh.querySelectorAll('a');
menuLinks.forEach(link => {
    link.addEventListener('click', function() {
        menuToggle.classList.remove('active');
        menuChinh.classList.remove('MoMenu');
    });
});

// ==================== STICKY HEADER ====================
const header = document.querySelector('.HeaderGerman');
let lastScroll = 0;

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.classList.add('sticky');
    } else {
        header.classList.remove('sticky');
    }
    
    // Hide/Show header on scroll
    if (currentScroll > lastScroll && currentScroll > 500) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerHeight = header.offsetHeight;
            const targetPosition = target.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== BACK TO TOP BUTTON ====================
const nutLenDau = document.getElementById('nutLenDau');

window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        nutLenDau.classList.add('HienThi');
    } else {
        nutLenDau.classList.remove('HienThi');
    }
});

nutLenDau.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== TAB FUNCTIONALITY (THÔNG BÁO) ====================
const nutTabs = document.querySelectorAll('.NutTab');
const danhSachThongBao = document.getElementById('danhSachThongBao');

// Sample data for different tabs
const dataThongBao = {
    'chung': [
        {
            ngay: '15',
            thang: 'Tháng 12',
            tieuDe: 'Thông báo tuyển sinh Thạc sĩ Ngôn ngữ Đức năm 2025',
            noiDung: 'Khoa Tiếng Đức thông báo tuyển sinh chương trình Thạc sĩ Ngôn ngữ Đức năm 2025. Hạn nộp hồ sơ đến hết ngày 31/01/2025.'
        },
        {
            ngay: '10',
            thang: 'Tháng 12',
            tieuDe: 'Lịch thi kết thúc học phần học kỳ I năm học 2024-2025',
            noiDung: 'Khoa Tiếng Đức công bố lịch thi kết thúc học phần học kỳ I năm học 2024-2025. Sinh viên vui lòng kiểm tra lịch thi cá nhân.'
        },
        {
            ngay: '05',
            thang: 'Tháng 12',
            tieuDe: 'Thông báo về học bổng DAAD cho sinh viên năm 2025',
            noiDung: 'DAAD thông báo về chương trình học bổng dành cho sinh viên Việt Nam năm 2025. Hạn nộp hồ sơ: 15/02/2025.'
        },
        {
            ngay: '01',
            thang: 'Tháng 12',
            tieuDe: 'Kế hoạch tổ chức Ngày hội văn hóa Đức 2024',
            noiDung: 'Khoa Tiếng Đức sẽ tổ chức Ngày hội văn hóa Đức 2024 vào ngày 20/12/2024.'
        }
    ],
    'chinh-quy': [
        {
            ngay: '12',
            thang: 'Tháng 12',
            tieuDe: 'Thông báo đăng ký học phần học kỳ II năm học 2024-2025',
            noiDung: 'Sinh viên hệ chính quy đăng ký học phần từ ngày 15/12 đến 25/12/2024 trên hệ thống.'
        },
        {
            ngay: '08',
            thang: 'Tháng 12',
            tieuDe: 'Lịch học bù môn Ngữ pháp tiếng Đức 3',
            noiDung: 'Thông báo lịch học bù môn Ngữ pháp tiếng Đức 3 cho lớp K60-GER vào thứ 7 tuần sau.'
        },
        {
            ngay: '03',
            thang: 'Tháng 12',
            tieuDe: 'Danh sách sinh viên đủ điều kiện dự thi học kỳ I',
            noiDung: 'Công bố danh sách sinh viên đủ điều kiện dự thi kết thúc học phần học kỳ I năm học 2024-2025.'
        }
    ],
    'ngoai-ngu-2': [
        {
            ngay: '14',
            thang: 'Tháng 12',
            tieuDe: 'Khai giảng lớp tiếng Đức A1.1 khóa tháng 1/2025',
            noiDung: 'Trung tâm Ngoại ngữ khai giảng lớp tiếng Đức A1.1 vào ngày 08/01/2025. Đăng ký ngay!'
        },
        {
            ngay: '09',
            thang: 'Tháng 12',
            tieuDe: 'Lịch thi ÖSD A2 tháng 12/2024',
            noiDung: 'Thông báo lịch thi chứng chỉ ÖSD A2 diễn ra vào ngày 28/12/2024. Thí sinh cần có mặt trước 30 phút.'
        },
        {
            ngay: '02',
            thang: 'Tháng 12',
            tieuDe: 'Ưu đãi học phí khóa học tiếng Đức mùa đông',
            noiDung: 'Giảm 20% học phí cho các khóa học tiếng Đức đăng ký trong tháng 12/2024.'
        }
    ]
};

nutTabs.forEach(nut => {
    nut.addEventListener('click', function() {
        // Remove active class from all tabs
        nutTabs.forEach(n => n.classList.remove('HoatDong'));
        
        // Add active class to clicked tab
        this.classList.add('HoatDong');
        
        // Get tab type
        const tabType = this.getAttribute('data-tab');
        
        // Update content
        hienThiThongBao(tabType);
    });
});

function hienThiThongBao(loai) {
    const data = dataThongBao[loai];
    let html = '';
    
    data.forEach(item => {
        html += `
            <div class="MucThongBao german-animate-fadeInUp">
                <div class="NgayThang">
                    <div class="Ngay">${item.ngay}</div>
                    <div class="Thang">${item.thang}</div>
                </div>
                <div class="NoiDungThongBao">
                    <h3>${item.tieuDe}</h3>
                    <p>${item.noiDung}</p>
                    <a href="#" class="XemChiTiet">Xem chi tiết</a>
                </div>
            </div>
        `;
    });
    
    danhSachThongBao.innerHTML = html;
}

// ==================== SCROLL ANIMATIONS ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('[class*="german-animate-"]').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ==================== COUNTER ANIMATION ====================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// ==================== SEARCH FUNCTIONALITY ====================
const timKiem = document.querySelector('.TimKiem');

if (timKiem) {
    timKiem.addEventListener('click', function() {
        const searchTerm = prompt('Nhập từ khóa tìm kiếm:');
        if (searchTerm) {
            alert(`Đang tìm kiếm: "${searchTerm}"`);
            // Implement actual search functionality here
        }
    });
}

// ==================== LAZY LOADING IMAGES ====================
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('img').forEach(img => {
    imageObserver.observe(img);
});

// ==================== CONSOLE MESSAGE ====================
console.log('%c🇩🇪 Khoa Tiếng Đức - ĐHHN 🇻🇳', 'color: #d32f2f; font-size: 20px; font-weight: bold;');
console.log('%cWebsite developed with ❤️', 'color: #1a237e; font-size: 14px;');
console.log('%cContact: german@hanu.edu.vn', 'color: #666; font-size: 12px;');
