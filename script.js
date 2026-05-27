// Database Simulation using localStorage
const STORAGE_KEY = 'portshowcase_users';
let usersDb = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let currentUser = null;

// Views
const loginView = document.getElementById('login-view');
const aboutView = document.getElementById('about-view');
const portfolioView = document.getElementById('portfolio-view');

// Generated Asset Paths (Relative Paths)
const assets = {
    kmutt: {
        bg: 'kmutt_bg_1779875190575.png',
        cover: 'kmutt_cover_1779875266074.png',
        color: 'var(--kmutt-orange)',
        name: 'วิทยาลัยพระจอมเกล้าธนบุรี',
        icons: ['fa-gear', 'fa-bug'],
        floatingText: ['🐜', '🦢', '⚙️', '✨']
    },
    mahidol: {
        bg: 'mahidol_bg_1779875228253.png',
        cover: 'mahidol_cover_1779875305344.png',
        color: 'var(--mahidol-green)',
        name: 'มหาวิทยาลัยมหิดล',
        icons: ['fa-staff-snake', 'fa-leaf'],
        floatingText: ['🪷', '🌳', '⚕️', '✨']
    }
};

// Initialize Backgrounds in Menu
document.querySelector('.kmutt-img').style.backgroundImage = `url('${assets.kmutt.bg}')`;
document.querySelector('.mahidol-img').style.backgroundImage = `url('${assets.mahidol.bg}')`;

// --- Login Logic ---
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const nickname = document.getElementById('nickname').value;
    const uni = document.querySelector('input[name="university"]:checked').value;
    
    currentUser = { name: nickname, uni: uni };
    
    // Add to simulated DB if not exists
    if (!usersDb.find(u => u.name === nickname)) {
        usersDb.push(currentUser);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(usersDb));
    }
    
    switchView(loginView, aboutView);
    startCommentsSystem();
});

function logout() {
    currentUser = null;
    document.getElementById('login-form').reset();
    stopCommentsSystem();
    switchView(aboutView, loginView);
}

function switchView(from, to) {
    from.classList.remove('active');
    setTimeout(() => {
        to.classList.add('active');
    }, 500); // Wait for fade out
}

// --- TikTok Comments System ---
let commentInterval;
const commentsContainer = document.getElementById('comments-container');

function startCommentsSystem() {
    commentsContainer.classList.remove('hidden');
    // Pre-populate with dummy data if empty to ensure wow effect
    let displayUsers = [...usersDb];
    if (displayUsers.length < 3) {
        displayUsers = [
            ...displayUsers,
            { name: 'แม็ก', uni: 'kmutt' },
            { name: 'เสี่ยหนู', uni: 'mahidol' },
            { name: 'พี่จ๋า', uni: 'kmutt' }
        ];
    }

    commentInterval = setInterval(() => {
        if (aboutView.classList.contains('active')) {
            showRandomComment(displayUsers);
        }
    }, 3000); // Every 3 seconds show a comment
}

function stopCommentsSystem() {
    clearInterval(commentInterval);
    commentsContainer.classList.add('hidden');
    commentsContainer.innerHTML = '';
}

function showRandomComment(usersList) {
    const randomUser = usersList[Math.floor(Math.random() * usersList.length)];
    const uniData = assets[randomUser.uni];
    
    const commentBox = document.createElement('div');
    commentBox.className = `comment-box comment-${randomUser.uni}`;
    
    const initial = randomUser.name.charAt(0);
    
    commentBox.innerHTML = `
        <div class="avatar">${initial}</div>
        <div class="comment-content">
            <div class="comment-name">${randomUser.name}</div>
            <div class="comment-uni">${uniData.name} เข้าชมแล้ว!</div>
            <div class="comment-icons">
                <i class="fa-solid ${uniData.icons[0]}"></i>
                <i class="fa-solid ${uniData.icons[1] || 'fa-star'}"></i>
            </div>
        </div>
    `;
    
    commentsContainer.appendChild(commentBox);
    
    // Remove after animation (5s)
    setTimeout(() => {
        if(commentsContainer.contains(commentBox)) {
            commentsContainer.removeChild(commentBox);
        }
    }, 5000);
}


// --- Portfolio Logic ---
let currentSlideIndex = 0;
let currentUniData = null;

const portfolioData = {
    kmutt: [
        {
            title: 'พอร์ตฟอลิโอวิศวกรรมศาสตร์',
            desc: 'แฟ้มสะสมผลงานสำหรับการสอบเข้าคณะวิศวกรรมศาสตร์ มจธ.',
            image: assets.kmutt.cover,
            advice: 'เคล็ดลับ: เตรียมตัวสอบความถนัดทางวิศวกรรมให้พร้อม และฝึกทำโจทย์ฟิสิกส์คณิตให้แม่นยำ'
        },
        {
            title: 'ข้อมูลส่วนตัว & ประวัติผลงาน',
            desc: 'ผมมีความสนใจในด้านการประดิษฐ์หุ่นยนต์และระบบอัตโนมัติ เคยเข้าร่วมการแข่งขันหุ่นยนต์ระดับชาติ.',
            image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            advice: 'คำแนะนำ: แสดงผลงานที่สะท้อนถึงการคิดวิเคราะห์และการแก้ปัญหาอย่างเป็นระบบ (Engineering Thinking)'
        }
    ],
    mahidol: [
        {
            title: 'พอร์ตฟอลิโอแพทยศาสตร์',
            desc: 'แฟ้มสะสมผลงานสำหรับการสอบเข้าคณะแพทยศาสตร์ มหาวิทยาลัยมหิดล.',
            image: assets.mahidol.cover,
            advice: 'เคล็ดลับ: เตรียมตัวสอบ BMAT และวิชาสามัญให้ดี รวมถึงการสอบสัมภาษณ์แบบ MMI'
        },
        {
            title: 'ข้อมูลส่วนตัว & กิจกรรมจิตอาสา',
            desc: 'มีความมุ่งมั่นที่จะเป็นแพทย์เพื่อช่วยเหลือผู้คน เคยทำกิจกรรมค่ายอาสาและฝึกงานที่โรงพยาบาลชุมชน',
            image: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            advice: 'คำแนะนำ: เน้นกิจกรรมที่แสดงถึงความเสียสละ จริยธรรมทางการแพทย์ และความรับผิดชอบต่อสังคม'
        }
    ]
};

function selectUniversity(uni) {
    const bg = document.getElementById('about-bg');
    currentUniData = assets[uni];
    
    // Animate background
    bg.style.backgroundImage = `url('${currentUniData.bg}')`;
    bg.style.filter = 'brightness(0.8)';
    bg.style.transform = 'scale(1.1)';
    
    setTimeout(() => {
        setupPortfolio(uni);
        switchView(aboutView, portfolioView);
        document.getElementById('portfolio-bg').style.backgroundImage = `url('${currentUniData.bg}')`;
        startFloatingAnimation(currentUniData.floatingText);
        
        // Reset background for when we go back
        setTimeout(() => {
            bg.style.filter = 'brightness(0.4)';
            bg.style.transform = 'scale(1)';
        }, 1000);
    }, 1500); // wait for animation
}

function setupPortfolio(uni) {
    currentSlideIndex = 0;
    const slider = document.getElementById('portfolio-slider');
    const dotsContainer = document.getElementById('dots-container');
    const data = portfolioData[uni];
    
    slider.innerHTML = '';
    dotsContainer.innerHTML = '';
    
    data.forEach((slideData, index) => {
        // Create Slide
        const slide = document.createElement('div');
        slide.className = `slide ${index === 0 ? 'active' : ''}`;
        slide.innerHTML = `
            <div class="slide-content">
                <div class="slide-image" style="background-image: url('${slideData.image}')"></div>
                <div class="slide-text">
                    <h2>${slideData.title}</h2>
                    <p>${slideData.desc}</p>
                    <div class="advice-box" style="border-color: ${currentUniData.color}">
                        <strong><i class="fa-solid fa-lightbulb" style="color:${currentUniData.color}"></i> ${slideData.advice}</strong>
                    </div>
                </div>
            </div>
        `;
        slider.appendChild(slide);
        
        // Create Dot
        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.onclick = () => goToSlide(index);
        dotsContainer.appendChild(dot);
    });
}

function updateSlides() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    slides.forEach((s, i) => {
        s.classList.remove('active');
        dots[i].classList.remove('active');
        if (i === currentSlideIndex) {
            s.classList.add('active');
            dots[i].classList.add('active');
        }
    });
}

function nextSlide() {
    const slides = document.querySelectorAll('.slide');
    if (currentSlideIndex < slides.length - 1) {
        currentSlideIndex++;
        updateSlides();
    }
}

function prevSlide() {
    if (currentSlideIndex > 0) {
        currentSlideIndex--;
        updateSlides();
    }
}

function goToSlide(index) {
    currentSlideIndex = index;
    updateSlides();
}

function goBackToMenu() {
    switchView(portfolioView, aboutView);
    stopFloatingAnimation();
}

// --- Floating Animation System ---
let floatingInterval;

function startFloatingAnimation(emojis) {
    const container = document.getElementById('floating-elements');
    
    floatingInterval = setInterval(() => {
        const item = document.createElement('div');
        item.className = 'floating-item';
        
        // Random emoji from theme
        item.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        
        // Random style
        item.style.left = `${Math.random() * 100}vw`;
        item.style.fontSize = `${Math.random() * 20 + 20}px`;
        item.style.animationDuration = `${Math.random() * 5 + 5}s`;
        
        container.appendChild(item);
        
        // Remove after animation
        setTimeout(() => {
            if(container.contains(item)) container.removeChild(item);
        }, 10000);
        
    }, 800); // new item every 800ms
}

function stopFloatingAnimation() {
    clearInterval(floatingInterval);
    document.getElementById('floating-elements').innerHTML = '';
}
