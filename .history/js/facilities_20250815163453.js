// 시설 페이지 전용 JavaScript

// DOM 로드 완료 후 실행
document.addEventListener('DOMContentLoaded', function() {
    // 시설 이미지 갤러리 초기화
    initFacilityGalleries();
    
    // 스크롤 애니메이션 초기화
    initFacilityScrollAnimations();
    
    // 시설 네비게이션 초기화
    initFacilityNavigation();
    
    // 이미지 지연 로딩
    initLazyLoading();
});

// 시설 이미지 갤러리
function initFacilityGalleries() {
    const galleries = document.querySelectorAll('.image-gallery');
    
    galleries.forEach(gallery => {
        const mainImage = gallery.querySelector('.main-facility-image img');
        const thumbnails = gallery.querySelectorAll('.image-grid img');
        
        // 썸네일 클릭 이벤트
        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', function() {
                const newSrc = this.src;
                const newAlt = this.alt;
                
                // 메인 이미지 변경 애니메이션
                changeMainImage(mainImage, newSrc, newAlt);
                
                // 활성 썸네일 표시
                updateActiveThumbnail(thumbnails, this);
            });
        });
        
        // 키보드 접근성
        thumbnails.forEach((thumbnail, index) => {
            thumbnail.setAttribute('tabindex', '0');
            thumbnail.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.click();
                }
            });
        });
    });
}

// 메인 이미지 변경 함수
function changeMainImage(mainImageElement, newSrc, newAlt) {
    // 페이드 아웃
    mainImageElement.style.opacity = '0';
    
    setTimeout(() => {
        mainImageElement.src = newSrc;
        mainImageElement.alt = newAlt;
        
        // 페이드 인
        mainImageElement.style.opacity = '1';
        
        // 줌 효과
        mainImageElement.style.transform = 'scale(1.02)';
        setTimeout(() => {
            mainImageElement.style.transform = 'scale(1)';
        }, 200);
    }, 150);
}

// 활성 썸네일 업데이트
function updateActiveThumbnail(thumbnails, activeThumbnail) {
    thumbnails.forEach(thumb => {
        thumb.style.opacity = '0.6';
        thumb.style.transform = 'scale(1)';
    });
    
    activeThumbnail.style.opacity = '1';
    activeThumbnail.style.transform = 'scale(1.05)';
}

// 스크롤 애니메이션
function initFacilityScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // 지연 시간을 두고 애니메이션 실행
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
            }
        });
    }, observerOptions);
    
    // 애니메이션 대상 요소들
    const animateElements = document.querySelectorAll(
        '.facility-text, .facility-image, .guide-card, .section-tag'
    );
    
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// 시설 네비게이션 (앵커 링크)
function initFacilityNavigation() {
    // 해시 링크가 있는 경우 해당 섹션으로 스크롤
    if (window.location.hash) {
        setTimeout(() => {
            const target = document.querySelector(window.location.hash);
            if (target) {
                scrollToFacility(target);
            }
        }, 500);
    }
    
    // 네비게이션 메뉴 추가 (선택사항)
    createFacilityNavMenu();
}

// 시설 섹션으로 스크롤
function scrollToFacility(target) {
    const headerHeight = document.querySelector('.header').offsetHeight + 
                        document.querySelector('.fixed-reservation-bar').offsetHeight;
    
    const targetPosition = target.offsetTop - headerHeight - 20;
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
}

// 플로팅 네비게이션 메뉴 생성
function createFacilityNavMenu() {
    const facilities = [
        { id: 'lobby', name: '로비', icon: 'fas fa-couch' },
        { id: 'kitchen', name: '주방', icon: 'fas fa-utensils' },
        { id: 'rooftop', name: '루프탑', icon: 'fas fa-mountain' },
        { id: 'laundry', name: '세탁실', icon: 'fas fa-tshirt' }
    ];
    
    const navMenu = document.createElement('div');
    navMenu.className = 'facility-nav-menu';
    navMenu.style.cssText = `
        position: fixed;
        right: 30px;
        top: 50%;
        transform: translateY(-50%);
        z-index: 1000;
        background: white;
        border-radius: 25px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        padding: 15px;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
    `;
    
    facilities.forEach(facility => {
        const navItem = document.createElement('a');
        navItem.href = `#${facility.id}`;
        navItem.className = 'nav-item';
        navItem.title = facility.name;
        navItem.innerHTML = `<i class="${facility.icon}"></i>`;
        navItem.style.cssText = `
            display: block;
            width: 40px;
            height: 40px;
            margin: 8px 0;
            background: var(--light-gray);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--text-light);
            text-decoration: none;
            transition: all 0.3s ease;
        `;
        
        navItem.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                scrollToFacility(target);
            }
        });
        
        navItem.addEventListener('mouseenter', function() {
            this.style.background = 'var(--primary-color)';
            this.style.color = 'white';
            this.style.transform = 'scale(1.1)';
        });
        
        navItem.addEventListener('mouseleave', function() {
            this.style.background = 'var(--light-gray)';
            this.style.color = 'var(--text-light)';
            this.style.transform = 'scale(1)';
        });
        
        navMenu.appendChild(navItem);
    });
    
    document.body.appendChild(navMenu);
    
    // 스크롤 시 메뉴 표시/숨김
    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 300) {
            navMenu.style.opacity = '1';
            navMenu.style.visibility = 'visible';
        } else {
            navMenu.style.opacity = '0';
            navMenu.style.visibility = 'hidden';
        }
        
        lastScrollY = currentScrollY;
    });
    
    // 모바일에서는 메뉴 숨김
    if (window.innerWidth <= 768) {
        navMenu.style.display = 'none';
    }
}

// 이미지 지연 로딩
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    } else {
        // 지원하지 않는 브라우저를 위한 폴백
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    }
}

// 시설 정보 툴팁
function initFacilityTooltips() {
    const featureItems = document.querySelectorAll('.feature-item');
    
    featureItems.forEach(item => {
        const tooltip = createTooltip(item);
        
        item.addEventListener('mouseenter', function() {
            showTooltip(tooltip);
        });
        
        item.addEventListener('mouseleave', function() {
            hideTooltip(tooltip);
        });
    });
}

// 툴팁 생성
function createTooltip(element) {
    const tooltip = document.createElement('div');
    tooltip.className = 'facility-tooltip';
    tooltip.style.cssText = `
        position: absolute;
        background: var(--text-dark);
        color: white;
        padding: 8px 12px;
        border-radius: 8px;
        font-size: 0.8rem;
        white-space: nowrap;
        z-index: 1000;
        opacity: 0;
        transform: translateY(-10px);
        transition: all 0.3s ease;
        pointer-events: none;
    `;
    
    // 추가 정보 설정 (실제로는 데이터베이스에서 가져올 수 있음)
    const tooltipTexts = {
        '무료 고속 Wi-Fi': '100Mbps 고속 인터넷',
        '무료 커피/차': '24시간 무제한 제공',
        '인덕션 쿡탑': '2구 인덕션, 안전장치 완비',
        '대형 냉장고': '500L 냉장냉동고',
        '송정 바다뷰': '해변까지 도보 1분',
        '바비큐 시설': '숯불구이 가능, 도구 제공'
    };
    
    const itemText = element.querySelector('span').textContent;
    tooltip.textContent = tooltipTexts[itemText] || '자세한 정보는 문의하세요';
    
    document.body.appendChild(tooltip);
    return tooltip;
}

// 툴팁 표시
function showTooltip(tooltip) {
    tooltip.style.opacity = '1';
    tooltip.style.transform = 'translateY(0)';
}

// 툴팁 숨김
function hideTooltip(tooltip) {
    tooltip.style.opacity = '0';
    tooltip.style.transform = 'translateY(-10px)';
}

// 시설 이용 시간 체크
function checkFacilityHours() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const currentTime = hours * 60 + minutes;
    
    const facilityHours = {
        'lobby': { start: 0, end: 1440, name: '로비' }, // 24시간
        'kitchen': { start: 360, end: 1440, name: '주방' }, // 06:00-24:00
        'rooftop': { start: 360, end: 1320, name: '루프탑' }, // 06:00-22:00
        'laundry': { start: 420, end: 1380, name: '세탁실' } // 07:00-23:00
    };
    
    Object.entries(facilityHours).forEach(([id, info]) => {
        const facilityElement = document.getElementById(id);
        if (facilityElement) {
            const isOpen = currentTime >= info.start && currentTime <= info.end;
            updateFacilityStatus(facilityElement, isOpen, info.name);
        }
    });
}

// 시설 이용 가능 상태 업데이트
function updateFacilityStatus(element, isOpen, name) {
    const existingStatus = element.querySelector('.facility-status');
    if (existingStatus) {
        existingStatus.remove();
    }
    
    const statusBadge = document.createElement('div');
    statusBadge.className = 'facility-status';
    statusBadge.style.cssText = `
        position: absolute;
        top: 20px;
        right: 20px;
        padding: 5px 12px;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: 500;
        color: white;
        background: ${isOpen ? '#27AE60' : '#E74C3C'};
        z-index: 10;
    `;
    statusBadge.textContent = isOpen ? '이용 가능' : '이용 시간 외';
    
    const facilityImage = element.querySelector('.main-facility-image');
    if (facilityImage) {
        facilityImage.style.position = 'relative';
        facilityImage.appendChild(statusBadge);
    }
}

// 페이지 로드 시 시설 이용 시간 체크
checkFacilityHours();

// 1분마다 시설 이용 시간 업데이트
setInterval(checkFacilityHours, 60000);

// 시설 문의하기 기능
function inquireFacility(facilityName) {
    const message = `안녕하세요! ${facilityName} 시설에 대해 문의드립니다.`;
    const encodedMessage = encodeURIComponent(message);
    
    // 카카오톡 또는 전화 선택 모달
    if (confirm(`${facilityName} 시설 문의\n\n확인: 카카오톡 문의\n취소: 전화 문의`)) {
        window.open(`https://open.kakao.com/beachway?message=${encodedMessage}`, '_blank');
    } else {
        window.location.href = 'tel:010-5763-3421';
    }
}

// 문의 버튼을 각 시설 섹션에 추가
function addInquiryButtons() {
    const facilitySections = document.querySelectorAll('.facility-section');
    
    facilitySections.forEach(section => {
        const facilityName = section.querySelector('h2').textContent;
        const facilityText = section.querySelector('.facility-text');
        
        const inquiryBtn = document.createElement('button');
        inquiryBtn.className = 'facility-inquiry-btn';
        inquiryBtn.innerHTML = `<i class="fas fa-question-circle"></i> ${facilityName} 문의`;
        inquiryBtn.style.cssText = `
            background: transparent;
            border: 2px solid var(--primary-color);
            color: var(--primary-color);
            padding: 10px 20px;
            border-radius: 20px;
            cursor: pointer;
            font-weight: 500;
            margin-top: 20px;
            transition: all 0.3s ease;
            font-family: var(--font-korean);
        `;
        
        inquiryBtn.addEventListener('click', function() {
            inquireFacility(facilityName);
        });
        
        inquiryBtn.addEventListener('mouseenter', function() {
            this.style.background = 'var(--primary-color)';
            this.style.color = 'white';
        });
        
        inquiryBtn.addEventListener('mouseleave', function() {
            this.style.background = 'transparent';
            this.style.color = 'var(--primary-color)';
        });
        
        facilityText.appendChild(inquiryBtn);
    });
}

// 문의 버튼 추가 (선택사항)
// addInquiryButtons();

// 키보드 단축키
document.addEventListener('keydown', function(e) {
    // Alt + 1~4로 시설 섹션 이동
    if (e.altKey) {
        const facilityKeys = {
            '1': 'lobby',
            '2': 'kitchen', 
            '3': 'rooftop',
            '4': 'laundry'
        };
        
        const targetId = facilityKeys[e.key];
        if (targetId) {
            e.preventDefault();
            const target = document.getElementById(targetId);
            if (target) {
                scrollToFacility(target);
            }
        }
    }
});

// 윈도우 리사이즈 시 네비게이션 메뉴 반응형 처리
window.addEventListener('resize', function() {
    const navMenu = document.querySelector('.facility-nav-menu');
    if (navMenu) {
        if (window.innerWidth <= 768) {
            navMenu.style.display = 'none';
        } else {
            navMenu.style.display = 'block';
        }
    }
});

// 성능 최적화를 위한 디바운스
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 최적화된 스크롤 이벤트 핸들러
const optimizedScrollHandler = debounce(function() {
    // 필요한 스크롤 관련 처리
}, 16); // 60fps

// 터치 디바이스에서 이미지 스와이프 지원
function initMobileImageSwipe() {
    if (window.innerWidth <= 768) {
        const galleries = document.querySelectorAll('.image-gallery');
        
        galleries.forEach(gallery => {
            const mainImage = gallery.querySelector('.main-facility-image');
            const thumbnails = gallery.querySelectorAll('.image-grid img');
            let currentIndex = 0;
            let startX = 0;
            
            mainImage.addEventListener('touchstart', function(e) {
                startX = e.touches[0].clientX;
            });
            
            mainImage.addEventListener('touchend', function(e) {
                const endX = e.changedTouches[0].clientX;
                const diff = startX - endX;
                const threshold = 50;
                
                if (Math.abs(diff) > threshold) {
                    if (diff > 0 && currentIndex < thumbnails.length - 1) {
                        // 왼쪽 스와이프 (다음 이미지)
                        currentIndex++;
                    } else if (diff < 0 && currentIndex > 0) {
                        // 오른쪽 스와이프 (이전 이미지)
                        currentIndex--;
                    }
                    
                    if (thumbnails[currentIndex]) {
                        thumbnails[currentIndex].click();
                    }
                }
            });
        });
    }
}

// 모바일 스와이프 초기화
initMobileImageSwipe();
