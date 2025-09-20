// 전역 변수
let currentSlide = 0;
let slideInterval;
const slides = document.querySelectorAll('.slide');
const indicators = document.querySelectorAll('.indicator');

// DOM 로드 완료 후 실행
document.addEventListener('DOMContentLoaded', function() {
    // 메뉴 토글 초기화
    initMobileMenu();
    
    // 슬라이더 초기화
    initSlider();
    
    // 스크롤 애니메이션 초기화
    initScrollAnimations();
    
    // 예약 폼 초기화
    initReservationForm();
    
    // 부드러운 스크롤 초기화
    initSmoothScroll();
    
    // 헤더 스크롤 효과
    initHeaderScroll();
});

// 모바일 메뉴 토글
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // 스크롤 방지/허용
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
        
        // 메뉴 링크 클릭 시 메뉴 닫기
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // 창 크기 변경 시 메뉴 상태 초기화
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
}

// 슬라이더 초기화
function initSlider() {
    if (slides.length === 0) return;
    
    // 슬라이더 자동 재생
    startSlideShow();
    
    // 이전/다음 버튼 이벤트
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            stopSlideShow();
            previousSlide();
            startSlideShow();
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            stopSlideShow();
            nextSlide();
            startSlideShow();
        });
    }
    
    // 인디케이터 클릭 이벤트
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            stopSlideShow();
            goToSlide(index);
            startSlideShow();
        });
    });
    
    // 마우스 오버 시 자동 재생 일시정지
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', stopSlideShow);
        heroSection.addEventListener('mouseleave', startSlideShow);
    }
    
    // 터치 스와이프 지원
    initTouchSwipe();
}

// 슬라이드 쇼 시작
function startSlideShow() {
    slideInterval = setInterval(nextSlide, 5000);
}

// 슬라이드 쇼 정지
function stopSlideShow() {
    clearInterval(slideInterval);
}

// 다음 슬라이드
function nextSlide() {
    const nextIndex = (currentSlide + 1) % slides.length;
    goToSlide(nextIndex);
}

// 이전 슬라이드
function previousSlide() {
    const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
    goToSlide(prevIndex);
}

// 특정 슬라이드로 이동
function goToSlide(index) {
    // 현재 슬라이드 비활성화
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    // 새 슬라이드 활성화
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
}

// 터치 스와이프 지원
function initTouchSwipe() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;
    
    let startX = 0;
    let endX = 0;
    
    heroSection.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
    });
    
    heroSection.addEventListener('touchend', function(e) {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const threshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > threshold) {
            stopSlideShow();
            
            if (diff > 0) {
                // 왼쪽으로 스와이프 (다음 슬라이드)
                nextSlide();
            } else {
                // 오른쪽으로 스와이프 (이전 슬라이드)
                previousSlide();
            }
            
            startSlideShow();
        }
    }
}

// 스크롤 애니메이션
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // 애니메이션 대상 요소들
    const animateElements = document.querySelectorAll('.usp-item, .room-card, .intro-text, .intro-image, .contact-item');
    
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// 예약 폼 처리
function initReservationForm() {
    const reservationForm = document.querySelector('.quick-booking-form');
    
    if (reservationForm) {
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const checkin = formData.get('checkin');
            const checkout = formData.get('checkout');
            const guests = formData.get('guests');
            
            // 유효성 검사
            if (!checkin || !checkout || !guests) {
                alert('모든 항목을 입력해주세요.');
                return;
            }
            
            // 날짜 유효성 검사
            const checkinDate = new Date(checkin);
            const checkoutDate = new Date(checkout);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (checkinDate < today) {
                alert('체크인 날짜는 오늘 이후로 선택해주세요.');
                return;
            }
            
            if (checkoutDate <= checkinDate) {
                alert('체크아웃 날짜는 체크인 날짜 이후로 선택해주세요.');
                return;
            }
            
            // 객실 페이지로 이동 (쿼리 파라미터와 함께)
            const params = new URLSearchParams({
                checkin: checkin,
                checkout: checkout,
                guests: guests
            });
            
            window.location.href = `rooms.html?${params.toString()}`;
        });
        
        // 체크인 날짜 변경 시 체크아웃 최소값 설정
        const checkinInput = reservationForm.querySelector('input[name="checkin"]');
        const checkoutInput = reservationForm.querySelector('input[name="checkout"]');
        
        if (checkinInput && checkoutInput) {
            checkinInput.addEventListener('change', function() {
                const checkinDate = new Date(this.value);
                checkinDate.setDate(checkinDate.getDate() + 1);
                checkoutInput.min = checkinDate.toISOString().split('T')[0];
            });
        }
        
        // 오늘 날짜를 최소값으로 설정
        const today = new Date().toISOString().split('T')[0];
        if (checkinInput) {
            checkinInput.min = today;
        }
    }
}

// 부드러운 스크롤
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight + 
                                  document.querySelector('.fixed-reservation-bar').offsetHeight;
                
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// 헤더 스크롤 효과
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = 'var(--white)';
            header.style.backdropFilter = 'none';
        }
        
        lastScrollY = currentScrollY;
    });
}

// 예약 섹션으로 스크롤
function scrollToReservation() {
    const reservationSection = document.querySelector('#reservation');
    if (reservationSection) {
        const headerHeight = document.querySelector('.header').offsetHeight + 
                          document.querySelector('.fixed-reservation-bar').offsetHeight;
        
        const targetPosition = reservationSection.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// 카카오톡 문의하기
function openKakaoTalk() {
    // 실제 카카오톡 채널 URL로 변경 필요
    window.open('https://open.kakao.com/beachway', '_blank');
}

// 전화 걸기
function makeCall() {
    window.location.href = 'tel:010-5763-3421';
}

// 이메일 보내기
function sendEmail() {
    window.location.href = 'mailto:info@beachway.kr?subject=비치웨이 게스트하우스 문의';
}

// 로딩 애니메이션 (페이지 로드 시)
window.addEventListener('load', function() {
    const loadingElements = document.querySelectorAll('.fade-in');
    
    loadingElements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('visible');
        }, index * 100);
    });
});

// 스크롤 투 탑 버튼 (선택사항)
function createScrollToTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--primary-color);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });
    
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 스크롤 투 탑 버튼 생성 (선택사항)
// createScrollToTopButton();

// 성능 최적화: 디바운스 함수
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

// 스크롤 이벤트 최적화
const optimizedScrollHandler = debounce(function() {
    // 스크롤 관련 처리
}, 16); // 60fps

// 윈도우 리사이즈 이벤트 최적화
const optimizedResizeHandler = debounce(function() {
    // 리사이즈 관련 처리
}, 250);

window.addEventListener('scroll', optimizedScrollHandler);
window.addEventListener('resize', optimizedResizeHandler);
