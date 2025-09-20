// 객실 페이지 전용 JavaScript

// DOM 로드 완료 후 실행
document.addEventListener('DOMContentLoaded', function() {
    // 탭 기능 초기화
    initRoomTabs();
    
    // 갤러리 기능 초기화
    initRoomGalleries();
    
    // 필터 기능 초기화
    initRoomFilter();
    
    // URL 파라미터 처리
    handleURLParams();
    
    // 예약 버튼 기능
    initBookingButtons();
});

// 탭 기능 초기화
function initRoomTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const roomCards = document.querySelectorAll('.room-detail-card');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // 모든 탭 버튼 비활성화
            tabBtns.forEach(b => b.classList.remove('active'));
            // 클릭된 탭 버튼 활성화
            this.classList.add('active');
            
            // 객실 카드 필터링
            filterRoomsByTab(targetTab);
        });
    });
}

// 탭별 객실 필터링
function filterRoomsByTab(tabType) {
    const roomCards = document.querySelectorAll('.room-detail-card');
    
    roomCards.forEach(card => {
        const roomType = getRoomTypeFromCard(card);
        
        if (tabType === 'all') {
            card.style.display = 'grid';
        } else if (tabType === 'ondol-large' && roomType === 'large-ondol') {
            card.style.display = 'grid';
        } else if (tabType === 'ondol-medium' && roomType === 'medium-ondol') {
            card.style.display = 'grid';
        } else if (tabType === 'ondol-small' && roomType === 'small-ondol') {
            card.style.display = 'grid';
        } else if (tabType === 'bed-4' && roomType === '4-bed') {
            card.style.display = 'grid';
        } else if (tabType === 'bunk-4' && roomType === '4-bunk') {
            card.style.display = 'grid';
        } else if (tabType === 'double' && roomType === 'double') {
            card.style.display = 'grid';
        } else if (tabType === 'dormitory' && roomType === 'dormitory') {
            card.style.display = 'grid';
        } else {
            card.style.display = 'none';
        }
    });
    
    // 애니메이션 효과
    setTimeout(() => {
        const visibleCards = document.querySelectorAll('.room-detail-card[style*="grid"]');
        visibleCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }, 100);
}

// 카드에서 객실 타입 추출
function getRoomTypeFromCard(card) {
    const title = card.querySelector('.room-header h3').textContent;
    
    if (title.includes('대형 온돌')) return 'large-ondol';
    if (title.includes('중형 온돌')) return 'medium-ondol';
    if (title.includes('소형 온돌')) return 'small-ondol';
    if (title.includes('4인 침대')) return '4-bed';
    if (title.includes('4인 벙크')) return '4-bunk';
    if (title.includes('더블룸')) return 'double';
    if (title.includes('도미토리')) return 'dormitory';
    
    return 'unknown';
}

// 갤러리 기능 초기화
function initRoomGalleries() {
    const galleries = document.querySelectorAll('.room-gallery');
    
    galleries.forEach(gallery => {
        const mainImage = gallery.querySelector('.main-image img');
        const thumbnails = gallery.querySelectorAll('.thumbnail-images img');
        const prevBtn = gallery.querySelector('.gallery-prev');
        const nextBtn = gallery.querySelector('.gallery-next');
        
        let currentImageIndex = 0;
        const images = Array.from(thumbnails).map(thumb => thumb.src);
        
        // 썸네일 클릭 이벤트
        thumbnails.forEach((thumb, index) => {
            thumb.addEventListener('click', function() {
                changeMainImage(index);
            });
        });
        
        // 이전/다음 버튼 이벤트
        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
                changeMainImage(currentImageIndex);
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                currentImageIndex = (currentImageIndex + 1) % images.length;
                changeMainImage(currentImageIndex);
            });
        }
        
        function changeMainImage(index) {
            currentImageIndex = index;
            mainImage.src = images[index];
            
            // 썸네일 활성 상태 변경
            thumbnails.forEach((thumb, i) => {
                thumb.classList.toggle('active', i === index);
            });
            
            // 페이드 효과
            mainImage.style.opacity = '0';
            setTimeout(() => {
                mainImage.style.opacity = '1';
            }, 150);
        }
    });
}

// 필터 기능 초기화
function initRoomFilter() {
    const filterBtn = document.getElementById('apply-filter');
    const checkinInput = document.getElementById('filter-checkin');
    const checkoutInput = document.getElementById('filter-checkout');
    const guestsSelect = document.getElementById('filter-guests');
    const typeSelect = document.getElementById('filter-type');
    
    // 필터 적용 버튼
    if (filterBtn) {
        filterBtn.addEventListener('click', applyFilters);
    }
    
    // 체크인 날짜 변경 시 체크아웃 최소값 설정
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

// 필터 적용
function applyFilters() {
    const checkin = document.getElementById('filter-checkin').value;
    const checkout = document.getElementById('filter-checkout').value;
    const guests = document.getElementById('filter-guests').value;
    const type = document.getElementById('filter-type').value;
    
    const roomCards = document.querySelectorAll('.room-detail-card');
    
    roomCards.forEach(card => {
        let shouldShow = true;
        
        // 인원 수 필터
        if (guests && shouldShow) {
            const capacity = parseInt(card.dataset.capacity) || 0;
            const requiredGuests = parseInt(guests);
            
            if (capacity < requiredGuests) {
                shouldShow = false;
            }
        }
        
        // 객실 타입 필터
        if (type && shouldShow) {
            const cardType = card.dataset.type;
            if (cardType !== type) {
                shouldShow = false;
            }
        }
        
        // 날짜 필터 (실제 예약 시스템과 연동 시 구현)
        // 현재는 UI만 제공
        
        // 카드 표시/숨김
        if (shouldShow) {
            card.style.display = 'grid';
            card.style.opacity = '1';
        } else {
            card.style.display = 'none';
        }
    });
    
    // 필터 결과 애니메이션
    const visibleCards = document.querySelectorAll('.room-detail-card[style*="grid"]');
    visibleCards.forEach((card, index) => {
        card.style.transform = 'translateY(20px)';
        card.style.opacity = '0';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.transform = 'translateY(0)';
            card.style.opacity = '1';
        }, index * 100);
    });
    
    // 결과 카운트 표시
    showFilterResults(visibleCards.length);
}

// 필터 결과 표시
function showFilterResults(count) {
    // 기존 결과 메시지 제거
    const existingMessage = document.querySelector('.filter-results');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // 새 결과 메시지 생성
    const message = document.createElement('div');
    message.className = 'filter-results';
    message.style.cssText = `
        text-align: center;
        padding: 20px;
        background: var(--accent-color);
        margin: 20px 0;
        border-radius: 10px;
        color: var(--text-dark);
    `;
    message.innerHTML = `<i class="fas fa-search"></i> 검색 결과: <strong>${count}개</strong>의 객실이 조건에 맞습니다.`;
    
    // 객실 그리드 앞에 삽입
    const roomsGrid = document.querySelector('.rooms-grid');
    roomsGrid.parentNode.insertBefore(message, roomsGrid);
    
    // 자동 제거
    setTimeout(() => {
        message.remove();
    }, 5000);
}

// URL 파라미터 처리
function handleURLParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const checkin = urlParams.get('checkin');
    const checkout = urlParams.get('checkout');
    const guests = urlParams.get('guests');
    
    // 폼에 값 설정
    if (checkin) {
        const checkinInput = document.getElementById('filter-checkin');
        if (checkinInput) checkinInput.value = checkin;
    }
    
    if (checkout) {
        const checkoutInput = document.getElementById('filter-checkout');
        if (checkoutInput) checkoutInput.value = checkout;
    }
    
    if (guests) {
        const guestsSelect = document.getElementById('filter-guests');
        if (guestsSelect) guestsSelect.value = guests;
    }
    
    // 자동 필터 적용
    if (checkin || checkout || guests) {
        setTimeout(applyFilters, 500);
    }
}

// 예약 버튼 기능
function initBookingButtons() {
    const bookBtns = document.querySelectorAll('.btn-book');
    
    bookBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 클릭 효과
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// 객실 예약 함수 (전역으로 노출)
function bookRoom(roomType, price) {
    const checkin = document.getElementById('filter-checkin').value;
    const checkout = document.getElementById('filter-checkout').value;
    const guests = document.getElementById('filter-guests').value;
    
    // 예약 정보 저장 (로컬 스토리지)
    const bookingData = {
        roomType: roomType,
        price: price,
        checkin: checkin,
        checkout: checkout,
        guests: guests,
        timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('pendingBooking', JSON.stringify(bookingData));
    
    // 예약 페이지로 이동
    window.location.href = 'reservation.html';
}

// 스크롤 위치에 따른 필터 고정
function initStickyFilter() {
    const filterSection = document.querySelector('.room-filter');
    const header = document.querySelector('.header');
    
    if (filterSection && header) {
        const headerHeight = header.offsetHeight + document.querySelector('.fixed-reservation-bar').offsetHeight;
        
        window.addEventListener('scroll', function() {
            const scrollY = window.scrollY;
            const filterTop = filterSection.offsetTop - headerHeight;
            
            if (scrollY > filterTop) {
                filterSection.style.position = 'fixed';
                filterSection.style.top = headerHeight + 'px';
                filterSection.style.left = '0';
                filterSection.style.right = '0';
                filterSection.style.zIndex = '998';
                filterSection.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            } else {
                filterSection.style.position = 'static';
                filterSection.style.boxShadow = 'none';
            }
        });
    }
}

// 필터 초기화
function resetFilters() {
    document.getElementById('filter-checkin').value = '';
    document.getElementById('filter-checkout').value = '';
    document.getElementById('filter-guests').value = '';
    document.getElementById('filter-type').value = '';
    
    // 모든 객실 표시
    const roomCards = document.querySelectorAll('.room-detail-card');
    roomCards.forEach(card => {
        card.style.display = 'grid';
    });
    
    // 전체 탭 활성화
    document.querySelector('[data-tab="all"]').click();
}

// 키보드 단축키 지원
document.addEventListener('keydown', function(e) {
    // Ctrl + F로 필터 포커스
    if (e.ctrlKey && e.key === 'f') {
        e.preventDefault();
        document.getElementById('filter-checkin').focus();
    }
    
    // ESC로 필터 초기화
    if (e.key === 'Escape') {
        resetFilters();
    }
});

// 터치 스와이프로 갤러리 이미지 변경 (모바일)
function initMobileGallerySwipe() {
    const galleries = document.querySelectorAll('.room-gallery');
    
    galleries.forEach(gallery => {
        const mainImage = gallery.querySelector('.main-image');
        let startX = 0;
        let endX = 0;
        
        mainImage.addEventListener('touchstart', function(e) {
            startX = e.touches[0].clientX;
        });
        
        mainImage.addEventListener('touchend', function(e) {
            endX = e.changedTouches[0].clientX;
            handleSwipe();
        });
        
        function handleSwipe() {
            const threshold = 50;
            const diff = startX - endX;
            
            if (Math.abs(diff) > threshold) {
                const nextBtn = gallery.querySelector('.gallery-next');
                const prevBtn = gallery.querySelector('.gallery-prev');
                
                if (diff > 0 && nextBtn) {
                    // 왼쪽으로 스와이프 (다음 이미지)
                    nextBtn.click();
                } else if (diff < 0 && prevBtn) {
                    // 오른쪽으로 스와이프 (이전 이미지)
                    prevBtn.click();
                }
            }
        }
    });
}

// 모바일 터치 스와이프 초기화
if (window.innerWidth <= 768) {
    initMobileGallerySwipe();
}

// 성능 최적화를 위한 디바운스 함수 사용
const debouncedApplyFilters = debounce(applyFilters, 300);

// 필터 입력 시 실시간 필터링 (선택사항)
document.addEventListener('DOMContentLoaded', function() {
    const filterInputs = document.querySelectorAll('#filter-guests, #filter-type');
    
    filterInputs.forEach(input => {
        input.addEventListener('change', debouncedApplyFilters);
    });
});

// 스크롤 투 탑 함수 (객실 페이지용)
function scrollToRooms() {
    const roomsSection = document.querySelector('.rooms-tabs');
    if (roomsSection) {
        const headerHeight = document.querySelector('.header').offsetHeight + 
                          document.querySelector('.fixed-reservation-bar').offsetHeight;
        
        const targetPosition = roomsSection.offsetTop - headerHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}
