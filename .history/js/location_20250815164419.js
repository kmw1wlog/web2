// 위치 페이지 전용 JavaScript

// DOM 로드 완료 후 실행
document.addEventListener('DOMContentLoaded', function() {
    // 관광지 카테고리 필터 초기화
    initAttractionFilters();
    
    // 교통 정보 탭 초기화
    initTransportTabs();
    
    // 지도 관련 기능 초기화
    initMapFeatures();
    
    // 스크롤 애니메이션 초기화
    initLocationScrollAnimations();
    
    // 거리 정보 업데이트
    updateDistanceInfo();
});

// 관광지 카테고리 필터
function initAttractionFilters() {
    const categoryBtns = document.querySelectorAll('.category-btn');
    const attractionCards = document.querySelectorAll('.attraction-card');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // 모든 버튼 비활성화
            categoryBtns.forEach(b => b.classList.remove('active'));
            // 클릭된 버튼 활성화
            this.classList.add('active');
            
            // 카드 필터링
            filterAttractions(category, attractionCards);
        });
    });
}

// 관광지 필터링 함수
function filterAttractions(category, cards) {
    cards.forEach((card, index) => {
        const cardCategory = card.dataset.category;
        
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'block';
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            // 지연 애니메이션
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
    
    // 필터 결과 통계 표시
    setTimeout(() => {
        showFilterStats(category, cards);
    }, 600);
}

// 필터 결과 통계 표시
function showFilterStats(category, cards) {
    const visibleCards = Array.from(cards).filter(card => 
        card.style.display !== 'none' && (category === 'all' || card.dataset.category === category)
    );
    
    const existingStats = document.querySelector('.filter-stats');
    if (existingStats) {
        existingStats.remove();
    }
    
    const categoryNames = {
        'all': '전체',
        'beach': '해변',
        'culture': '문화',
        'food': '맛집',
        'shopping': '쇼핑',
        'nature': '자연'
    };
    
    const statsElement = document.createElement('div');
    statsElement.className = 'filter-stats';
    statsElement.style.cssText = `
        text-align: center;
        margin: 20px 0;
        padding: 15px;
        background: var(--accent-color);
        border-radius: 10px;
        color: var(--text-dark);
        animation: fadeIn 0.3s ease;
    `;
    statsElement.innerHTML = `
        <i class="fas fa-filter"></i> 
        <strong>${categoryNames[category]}</strong> 카테고리: 
        <span style="color: var(--primary-color); font-weight: 600;">${visibleCards.length}개</span>의 명소
    `;
    
    const attractionsGrid = document.querySelector('.attractions-grid');
    attractionsGrid.parentNode.insertBefore(statsElement, attractionsGrid);
    
    // 자동 제거
    setTimeout(() => {
        if (statsElement.parentNode) {
            statsElement.remove();
        }
    }, 4000);
}

// 교통 정보 탭
function initTransportTabs() {
    const transportTabs = document.querySelectorAll('.transport-tab');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    transportTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.dataset.tab;
            
            // 모든 탭 비활성화
            transportTabs.forEach(t => t.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            
            // 클릭된 탭 활성화
            this.classList.add('active');
            document.getElementById(targetTab + '-panel').classList.add('active');
            
            // 탭 변경 애니메이션
            animateTabChange(targetTab);
        });
    });
}

// 탭 변경 애니메이션
function animateTabChange(tabName) {
    const activePanel = document.querySelector('.tab-panel.active');
    if (activePanel) {
        activePanel.style.opacity = '0';
        activePanel.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            activePanel.style.transition = 'all 0.5s ease';
            activePanel.style.opacity = '1';
            activePanel.style.transform = 'translateY(0)';
        }, 100);
    }
    
    // 탭별 특별 효과
    triggerTabSpecialEffects(tabName);
}

// 탭별 특별 효과
function triggerTabSpecialEffects(tabName) {
    switch(tabName) {
        case 'subway':
            highlightNearbyStations();
            break;
        case 'bus':
            showBusRoutes();
            break;
        case 'car':
            focusOnParkingInfo();
            break;
        case 'airport':
            highlightAirportConnection();
            break;
    }
}

// 근처 지하철역 하이라이트
function highlightNearbyStations() {
    const distanceItems = document.querySelectorAll('.distance-item');
    distanceItems.forEach(item => {
        if (item.textContent.includes('송정역')) {
            item.style.background = 'var(--primary-color)';
            item.style.color = 'white';
            item.style.borderRadius = '10px';
            item.style.padding = '10px';
            item.style.transform = 'scale(1.05)';
            
            setTimeout(() => {
                item.style.background = '';
                item.style.color = '';
                item.style.borderRadius = '';
                item.style.padding = '10px 0';
                item.style.transform = '';
            }, 2000);
        }
    });
}

// 버스 노선 표시
function showBusRoutes() {
    const busNumbers = document.querySelectorAll('.bus-number');
    busNumbers.forEach((bus, index) => {
        bus.style.transform = 'scale(0.8)';
        bus.style.opacity = '0.7';
        
        setTimeout(() => {
            bus.style.transition = 'all 0.3s ease';
            bus.style.transform = 'scale(1.1)';
            bus.style.opacity = '1';
            
            setTimeout(() => {
                bus.style.transform = 'scale(1)';
            }, 300);
        }, index * 100);
    });
}

// 주차 정보 포커스
function focusOnParkingInfo() {
    const parkingInfo = document.querySelector('.parking-info');
    if (parkingInfo) {
        parkingInfo.style.background = 'var(--accent-color)';
        parkingInfo.style.borderRadius = '10px';
        parkingInfo.style.padding = '15px';
        parkingInfo.style.border = '2px solid var(--primary-color)';
        
        setTimeout(() => {
            parkingInfo.style.background = '';
            parkingInfo.style.borderRadius = '';
            parkingInfo.style.padding = '';
            parkingInfo.style.border = '';
        }, 3000);
    }
}

// 공항 연결 하이라이트
function highlightAirportConnection() {
    const airportRoutes = document.querySelectorAll('.airport-route');
    airportRoutes.forEach((route, index) => {
        route.style.transform = 'translateX(-20px)';
        route.style.opacity = '0';
        
        setTimeout(() => {
            route.style.transition = 'all 0.5s ease';
            route.style.transform = 'translateX(0)';
            route.style.opacity = '1';
        }, index * 200);
    });
}

// 지도 관련 기능
function initMapFeatures() {
    const mapPlaceholder = document.querySelector('.map-placeholder');
    const mapButton = document.querySelector('.btn-map');
    
    if (mapButton) {
        mapButton.addEventListener('click', openMap);
    }
    
    // 지도 placeholder 호버 효과
    if (mapPlaceholder) {
        mapPlaceholder.addEventListener('mouseenter', function() {
            this.style.background = 'var(--accent-color)';
            this.style.transform = 'scale(1.02)';
        });
        
        mapPlaceholder.addEventListener('mouseleave', function() {
            this.style.background = 'var(--light-gray)';
            this.style.transform = 'scale(1)';
        });
    }
}

// 지도 열기 함수
function openMap() {
    const address = '부산시 해운대구 송정중앙로36번길 36-9';
    const encodedAddress = encodeURIComponent(address);
    
    // 사용자 기기에 따라 다른 지도 앱 열기
    const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (isMobile) {
        // 모바일에서는 네이티브 지도 앱 우선
        const mapUrls = [
            `kakaomap://search?q=${encodedAddress}`, // 카카오맵
            `nmap://search?query=${encodedAddress}`, // 네이버맵
            `https://map.naver.com/v5/search/${encodedAddress}`, // 네이버맵 웹
            `https://maps.google.com/maps?q=${encodedAddress}` // 구글맵
        ];
        
        // 첫 번째 URL로 시도
        window.location.href = mapUrls[0];
        
        // 실패 시 웹 버전으로 폴백
        setTimeout(() => {
            window.open(mapUrls[2], '_blank');
        }, 1000);
    } else {
        // 데스크톱에서는 웹 지도 열기
        window.open(`https://map.naver.com/v5/search/${encodedAddress}`, '_blank');
    }
}

// 주소 복사 함수
function copyAddress() {
    const address = '부산시 해운대구 송정중앙로36번길 36-9';
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(address).then(() => {
            showCopyConfirmation('주소가 복사되었습니다!');
        }).catch(() => {
            fallbackCopyTextToClipboard(address);
        });
    } else {
        fallbackCopyTextToClipboard(address);
    }
}

// 클립보드 폴백 함수
function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showCopyConfirmation('주소가 복사되었습니다!');
    } catch (err) {
        showCopyConfirmation('복사에 실패했습니다. 주소를 직접 선택해주세요.');
    }
    
    document.body.removeChild(textArea);
}

// 복사 확인 메시지 표시
function showCopyConfirmation(message) {
    const toast = document.createElement('div');
    toast.className = 'copy-toast';
    toast.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--text-dark);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        z-index: 10000;
        animation: toastFadeIn 0.3s ease;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    `;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'toastFadeOut 0.3s ease forwards';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 2000);
}

// 거리 정보 업데이트 (실시간 교통 상황 시뮬레이션)
function updateDistanceInfo() {
    const distanceItems = document.querySelectorAll('.distance-item .time');
    
    // 교통 상황에 따른 시간 변화 시뮬레이션
    setInterval(() => {
        distanceItems.forEach(item => {
            const originalTime = item.textContent;
            
            // 랜덤하게 교통 상황 시뮬레이션 (5% 확률)
            if (Math.random() < 0.05) {
                const isDelay = Math.random() < 0.7; // 70% 확률로 지연
                
                if (isDelay) {
                    item.style.color = '#E74C3C';
                    item.textContent = originalTime.replace(/(\d+)분/, (match, minutes) => {
                        return (parseInt(minutes) + 1) + '분';
                    });
                } else {
                    item.style.color = '#27AE60';
                }
                
                // 3초 후 원래 상태로 복구
                setTimeout(() => {
                    item.style.color = 'var(--primary-color)';
                    item.textContent = originalTime;
                }, 3000);
            }
        });
    }, 30000); // 30초마다 체크
}

// 스크롤 애니메이션
function initLocationScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // 특별한 애니메이션 적용
                if (entry.target.classList.contains('attraction-card')) {
                    animateAttractionCard(entry.target);
                } else if (entry.target.classList.contains('location-card')) {
                    animateLocationCard(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // 애니메이션 대상 요소들
    const animateElements = document.querySelectorAll(
        '.location-card, .attraction-card, .route-card, .distance-info'
    );
    
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// 관광지 카드 애니메이션
function animateAttractionCard(card) {
    const rating = card.querySelector('.attraction-rating .stars');
    if (rating) {
        const stars = rating.textContent;
        rating.textContent = '';
        
        // 별점 애니메이션
        for (let i = 0; i < stars.length; i++) {
            setTimeout(() => {
                rating.textContent += stars[i];
                if (stars[i] === '★') {
                    rating.style.transform = 'scale(1.1)';
                    setTimeout(() => {
                        rating.style.transform = 'scale(1)';
                    }, 100);
                }
            }, i * 100);
        }
    }
}

// 위치 카드 애니메이션
function animateLocationCard(card) {
    const icon = card.querySelector('.card-icon');
    if (icon) {
        icon.style.transform = 'rotate(360deg) scale(1.2)';
        setTimeout(() => {
            icon.style.transform = 'rotate(0deg) scale(1)';
        }, 600);
    }
}

// 관광지 상세 정보 표시
function showAttractionDetails(attractionName) {
    const attractionData = {
        '송정해수욕장': {
            description: '깨끗한 백사장과 맑은 바다로 유명한 부산의 대표 해변',
            features: ['서핑', '해수욕', '산책', '일출 감상'],
            bestTime: '4월~10월',
            tips: '서핑 강습은 오전 시간이 좋습니다.'
        },
        '해동용궁사': {
            description: '바다 위에 지어진 아름다운 사찰로 일출 명소',
            features: ['기도', '일출 감상', '사진 촬영', '문화체험'],
            bestTime: '일출 시간 (오전 6-7시)',
            tips: '계단이 많으니 편한 신발을 착용하세요.'
        }
        // 더 많은 관광지 정보 추가 가능
    };
    
    const data = attractionData[attractionName];
    if (data) {
        showModal(attractionName, data);
    }
}

// 모달 표시 함수
function showModal(title, data) {
    const modal = document.createElement('div');
    modal.className = 'attraction-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.5);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        border-radius: 20px;
        padding: 30px;
        max-width: 500px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        animation: slideIn 0.3s ease;
    `;
    
    modalContent.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h3 style="color: var(--text-dark); margin: 0;">${title}</h3>
            <button onclick="this.closest('.attraction-modal').remove()" style="background: none; border: none; font-size: 24px; cursor: pointer; color: var(--text-light);">&times;</button>
        </div>
        <p style="color: var(--text-light); line-height: 1.6; margin-bottom: 15px;">${data.description}</p>
        <div style="margin-bottom: 15px;">
            <strong style="color: var(--text-dark);">즐길거리:</strong>
            <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px;">
                ${data.features.map(feature => 
                    `<span style="background: var(--accent-color); padding: 4px 12px; border-radius: 12px; font-size: 0.8rem;">${feature}</span>`
                ).join('')}
            </div>
        </div>
        <p style="margin-bottom: 10px;"><strong style="color: var(--text-dark);">최적 방문 시간:</strong> <span style="color: var(--primary-color);">${data.bestTime}</span></p>
        <p style="margin-bottom: 0;"><strong style="color: var(--text-dark);">팁:</strong> <span style="color: var(--text-light);">${data.tips}</span></p>
    `;
    
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // 모달 외부 클릭 시 닫기
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// 실시간 교통 정보 API 연동 (가상)
function updateTrafficInfo() {
    const transportCards = document.querySelectorAll('.route-card');
    
    // 실제로는 교통 API에서 데이터를 가져와야 함
    const trafficData = {
        subway: { delay: 0, status: '정상' },
        bus: { delay: 2, status: '약간 지연' },
        car: { delay: 5, status: '정체' }
    };
    
    Object.entries(trafficData).forEach(([transport, info]) => {
        const card = document.querySelector(`.route-icon.${transport}`)?.closest('.route-card');
        if (card) {
            updateTrafficStatus(card, info);
        }
    });
}

// 교통 상황 업데이트
function updateTrafficStatus(card, info) {
    const existingStatus = card.querySelector('.traffic-status');
    if (existingStatus) {
        existingStatus.remove();
    }
    
    const statusBadge = document.createElement('div');
    statusBadge.className = 'traffic-status';
    statusBadge.style.cssText = `
        position: absolute;
        top: 15px;
        right: 15px;
        padding: 5px 12px;
        border-radius: 15px;
        font-size: 0.8rem;
        font-weight: 500;
        color: white;
        background: ${info.delay === 0 ? '#27AE60' : info.delay < 5 ? '#F39C12' : '#E74C3C'};
    `;
    statusBadge.textContent = info.status;
    
    card.style.position = 'relative';
    card.appendChild(statusBadge);
}

// 교통 정보 주기적 업데이트
setInterval(updateTrafficInfo, 60000); // 1분마다

// 키보드 단축키
document.addEventListener('keydown', function(e) {
    // Alt + 1~4로 교통 탭 전환
    if (e.altKey) {
        const tabKeys = {
            '1': 'subway',
            '2': 'bus',
            '3': 'car',
            '4': 'airport'
        };
        
        const targetTab = tabKeys[e.key];
        if (targetTab) {
            e.preventDefault();
            const tabBtn = document.querySelector(`[data-tab="${targetTab}"]`);
            if (tabBtn) {
                tabBtn.click();
            }
        }
    }
    
    // Ctrl + M으로 지도 열기
    if (e.ctrlKey && e.key === 'm') {
        e.preventDefault();
        openMap();
    }
});

// 위치 공유 기능
function shareLocation() {
    const shareData = {
        title: '비치웨이 게스트하우스',
        text: '송정해수욕장 바로 앞, 최고의 위치!',
        url: window.location.href
    };
    
    if (navigator.share) {
        navigator.share(shareData);
    } else {
        copyAddress();
    }
}

// 근처 편의시설 정보 추가
function addNearbyFacilities() {
    const facilities = [
        { name: '스타벅스 송정점', distance: '130m', type: 'cafe' },
        { name: 'GS25 송정해변점', distance: '90m', type: 'convenience' },
        { name: '송정수협', distance: '200m', type: 'market' },
        { name: '송정우체국', distance: '250m', type: 'service' }
    ];
    
    const distanceList = document.querySelector('.distance-list');
    
    facilities.forEach(facility => {
        const facilityItem = document.createElement('div');
        facilityItem.className = 'distance-item';
        facilityItem.innerHTML = `
            <span class="place">
                <i class="fas fa-${getFacilityIcon(facility.type)}"></i>
                ${facility.name}
            </span>
            <span class="time">${facility.distance}</span>
        `;
        distanceList.appendChild(facilityItem);
    });
}

// 시설 타입별 아이콘 반환
function getFacilityIcon(type) {
    const icons = {
        cafe: 'coffee',
        convenience: 'store',
        market: 'fish',
        service: 'building'
    };
    return icons[type] || 'map-marker-alt';
}

// 페이지 로드 시 근처 편의시설 정보 추가
// addNearbyFacilities();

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
