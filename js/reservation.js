// 예약 페이지 전용 JavaScript

// DOM 로드 완료 후 실행
document.addEventListener('DOMContentLoaded', function() {
    // 예약 폼 초기화
    initReservationForm();
    
    // FAQ 기능 초기화
    initFAQ();
    
    // 예약 방법 카드 애니메이션
    initMethodCards();
    
    // 로컬 스토리지에서 예약 정보 복원
    restorePendingBooking();
    
    // 폼 자동 저장 기능
    initAutoSave();
    
    // 실시간 유효성 검사
    initRealTimeValidation();
});

// 예약 폼 초기화
function initReservationForm() {
    const form = document.getElementById('reservationForm');
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    // 오늘 날짜를 최소값으로 설정
    const today = new Date().toISOString().split('T')[0];
    if (checkinInput) {
        checkinInput.min = today;
    }
    
    // 체크인 날짜 변경 시 체크아웃 최소값 설정
    if (checkinInput && checkoutInput) {
        checkinInput.addEventListener('change', function() {
            const checkinDate = new Date(this.value);
            checkinDate.setDate(checkinDate.getDate() + 1);
            checkoutInput.min = checkinDate.toISOString().split('T')[0];
            
            // 체크아웃 날짜가 체크인보다 이전이면 초기화
            if (checkoutInput.value && checkoutInput.value <= this.value) {
                checkoutInput.value = '';
            }
            
            // 숙박 일수 계산 및 표시
            if (checkoutInput.value) {
                calculateStayDuration();
            }
        });
        
        checkoutInput.addEventListener('change', calculateStayDuration);
    }
    
    // 폼 제출 처리
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
    
    // 전화번호 자동 포맷팅
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', formatPhoneNumber);
    }
}

// 숙박 일수 계산
function calculateStayDuration() {
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput.value && checkoutInput.value) {
        const checkin = new Date(checkinInput.value);
        const checkout = new Date(checkoutInput.value);
        const duration = Math.ceil((checkout - checkin) / (1000 * 60 * 60 * 24));
        
        showStayDuration(duration);
    }
}

// 숙박 일수 표시
function showStayDuration(duration) {
    const existingDuration = document.querySelector('.stay-duration');
    if (existingDuration) {
        existingDuration.remove();
    }
    
    if (duration > 0) {
        const durationElement = document.createElement('div');
        durationElement.className = 'stay-duration';
        durationElement.style.cssText = `
            background: var(--accent-color);
            padding: 10px 15px;
            border-radius: 10px;
            margin-top: 10px;
            text-align: center;
            color: var(--primary-color);
            font-weight: 500;
            border: 1px solid var(--primary-color);
        `;
        durationElement.innerHTML = `
            <i class="fas fa-calendar-day"></i> 
            총 <strong>${duration}박 ${duration + 1}일</strong> 숙박
        `;
        
        const checkoutGroup = document.getElementById('checkout').closest('.form-group');
        checkoutGroup.appendChild(durationElement);
    }
}

// 전화번호 포맷팅
function formatPhoneNumber(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length >= 11) {
        value = value.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
    } else if (value.length >= 7) {
        value = value.replace(/(\d{3})(\d{4})(\d*)/, '$1-$2-$3');
    } else if (value.length >= 3) {
        value = value.replace(/(\d{3})(\d*)/, '$1-$2');
    }
    
    e.target.value = value;
}

// 폼 제출 처리
function handleFormSubmit(e) {
    e.preventDefault();
    
    // 로딩 상태 표시
    showLoadingState(true);
    
    // 폼 유효성 검사
    if (!validateForm()) {
        showLoadingState(false);
        return;
    }
    
    // 폼 데이터 수집
    const formData = collectFormData();
    
    // 서버로 전송 시뮬레이션
    sendReservation(formData);
}

// 폼 유효성 검사
function validateForm() {
    const requiredFields = document.querySelectorAll('[required]');
    let isValid = true;
    let firstErrorField = null;
    
    requiredFields.forEach(field => {
        const value = field.value.trim();
        const fieldGroup = field.closest('.form-group');
        
        // 기존 에러 메시지 제거
        const existingError = fieldGroup.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        field.classList.remove('error');
        
        if (!value) {
            isValid = false;
            showFieldError(field, '이 항목은 필수입니다.');
            if (!firstErrorField) {
                firstErrorField = field;
            }
        } else {
            // 개별 필드 유효성 검사
            const fieldError = validateField(field);
            if (fieldError) {
                isValid = false;
                showFieldError(field, fieldError);
                if (!firstErrorField) {
                    firstErrorField = field;
                }
            }
        }
    });
    
    // 개인정보 동의 체크
    const privacyCheck = document.querySelector('input[name="privacy"]');
    if (privacyCheck && !privacyCheck.checked) {
        isValid = false;
        showFieldError(privacyCheck, '개인정보 처리 방침에 동의해주세요.');
        if (!firstErrorField) {
            firstErrorField = privacyCheck;
        }
    }
    
    // 첫 번째 에러 필드로 스크롤
    if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstErrorField.focus();
    }
    
    return isValid;
}

// 개별 필드 유효성 검사
function validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    const name = field.name;
    
    switch (type) {
        case 'email':
            if (value && !isValidEmail(value)) {
                return '올바른 이메일 주소를 입력해주세요.';
            }
            break;
        case 'tel':
            if (value && !isValidPhone(value)) {
                return '올바른 전화번호를 입력해주세요.';
            }
            break;
        case 'date':
            if (name === 'checkin' || name === 'checkout') {
                const selectedDate = new Date(value);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                if (selectedDate < today) {
                    return '오늘 이후 날짜를 선택해주세요.';
                }
                
                if (name === 'checkout') {
                    const checkinDate = new Date(document.getElementById('checkin').value);
                    if (selectedDate <= checkinDate) {
                        return '체크아웃은 체크인 다음 날부터 가능합니다.';
                    }
                }
            }
            break;
    }
    
    return null;
}

// 이메일 유효성 검사
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// 전화번호 유효성 검사
function isValidPhone(phone) {
    const phoneRegex = /^01[0-9]-\d{4}-\d{4}$/;
    return phoneRegex.test(phone);
}

// 필드 에러 표시
function showFieldError(field, message) {
    field.classList.add('error');
    
    const fieldGroup = field.closest('.form-group') || field.closest('.checkbox-label');
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.style.cssText = `
        color: #E74C3C;
        font-size: 0.8rem;
        margin-top: 5px;
        display: flex;
        align-items: center;
        gap: 5px;
    `;
    errorElement.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
    
    fieldGroup.appendChild(errorElement);
}

// 폼 데이터 수집
function collectFormData() {
    const form = document.getElementById('reservationForm');
    const formData = new FormData(form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        if (data[key]) {
            // 체크박스 등 다중 값 처리
            if (Array.isArray(data[key])) {
                data[key].push(value);
            } else {
                data[key] = [data[key], value];
            }
        } else {
            data[key] = value;
        }
    }
    
    // 추가 계산된 정보
    data.stayDuration = calculateStayDays(data.checkin, data.checkout);
    data.submissionTime = new Date().toISOString();
    
    return data;
}

// 숙박 일수 계산
function calculateStayDays(checkin, checkout) {
    if (checkin && checkout) {
        const checkinDate = new Date(checkin);
        const checkoutDate = new Date(checkout);
        return Math.ceil((checkoutDate - checkinDate) / (1000 * 60 * 60 * 24));
    }
    return 0;
}

// 예약 전송
function sendReservation(data) {
    // 실제 환경에서는 서버 API 호출
    setTimeout(() => {
        showLoadingState(false);
        
        // 성공 시뮬레이션 (실제로는 서버 응답에 따라 처리)
        if (Math.random() > 0.1) { // 90% 성공률
            showSuccessModal();
            clearForm();
            clearAutoSave();
            
            // 예약 데이터 로컬 저장 (선택사항)
            saveReservationRecord(data);
        } else {
            showErrorMessage('전송 중 오류가 발생했습니다. 다시 시도해주세요.');
        }
    }, 2000);
}

// 로딩 상태 표시
function showLoadingState(isLoading) {
    const submitBtn = document.querySelector('.btn-submit');
    
    if (isLoading) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 전송 중...';
        submitBtn.style.opacity = '0.7';
    } else {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> 예약 문의 보내기';
        submitBtn.style.opacity = '1';
    }
}

// 성공 모달 표시
function showSuccessModal() {
    const modal = document.getElementById('successModal');
    modal.style.display = 'block';
    
    // 모달 애니메이션
    setTimeout(() => {
        modal.querySelector('.modal-content').style.transform = 'scale(1)';
        modal.querySelector('.modal-content').style.opacity = '1';
    }, 100);
}

// 모달 닫기
function closeModal() {
    const modal = document.getElementById('successModal');
    modal.style.display = 'none';
}

// 에러 메시지 표시
function showErrorMessage(message) {
    const errorToast = document.createElement('div');
    errorToast.className = 'error-toast';
    errorToast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #E74C3C;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        max-width: 300px;
    `;
    errorToast.innerHTML = `
        <i class="fas fa-exclamation-triangle"></i> ${message}
        <button onclick="this.parentElement.remove()" style="background: none; border: none; color: white; float: right; cursor: pointer; margin-left: 10px;">&times;</button>
    `;
    
    document.body.appendChild(errorToast);
    
    setTimeout(() => {
        if (errorToast.parentNode) {
            errorToast.remove();
        }
    }, 5000);
}

// 폼 초기화
function clearForm() {
    const form = document.getElementById('reservationForm');
    form.reset();
    
    // 에러 상태 제거
    document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    document.querySelectorAll('.error-message').forEach(el => el.remove());
    document.querySelectorAll('.stay-duration').forEach(el => el.remove());
}

// FAQ 기능
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // 다른 FAQ 닫기
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            // 클릭된 FAQ 토글
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// FAQ 토글 함수 (HTML에서 호출)
function toggleFaq(element) {
    const faqItem = element.closest('.faq-item');
    const isActive = faqItem.classList.contains('active');
    
    // 다른 FAQ 닫기
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // 클릭된 FAQ 토글
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// 예약 방법 카드 애니메이션
function initMethodCards() {
    const methodCards = document.querySelectorAll('.method-card');
    
    methodCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// 로컬 스토리지에서 예약 정보 복원
function restorePendingBooking() {
    const pendingBooking = localStorage.getItem('pendingBooking');
    
    if (pendingBooking) {
        try {
            const bookingData = JSON.parse(pendingBooking);
            
            // 폼에 데이터 복원
            if (bookingData.checkin) document.getElementById('checkin').value = bookingData.checkin;
            if (bookingData.checkout) document.getElementById('checkout').value = bookingData.checkout;
            if (bookingData.guests) document.getElementById('guests').value = bookingData.guests;
            if (bookingData.roomType) document.getElementById('roomType').value = bookingData.roomType;
            
            // 알림 표시
            showRestoredBookingNotice(bookingData);
            
            // 사용된 데이터 제거
            localStorage.removeItem('pendingBooking');
        } catch (e) {
            console.error('예약 정보 복원 실패:', e);
        }
    }
}

// 복원된 예약 정보 알림
function showRestoredBookingNotice(bookingData) {
    const notice = document.createElement('div');
    notice.className = 'booking-restored-notice';
    notice.style.cssText = `
        background: var(--accent-color);
        border: 2px solid var(--primary-color);
        border-radius: 10px;
        padding: 15px;
        margin-bottom: 20px;
        animation: fadeIn 0.5s ease;
    `;
    notice.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 10px;">
            <i class="fas fa-info-circle" style="color: var(--primary-color);"></i>
            <strong style="color: var(--text-dark);">선택하신 객실 정보가 복원되었습니다!</strong>
        </div>
        <p style="margin: 0; color: var(--text-light); font-size: 0.9rem;">
            ${bookingData.roomType ? `객실: ${bookingData.roomType}` : ''}
            ${bookingData.checkin ? ` | 체크인: ${bookingData.checkin}` : ''}
            ${bookingData.checkout ? ` | 체크아웃: ${bookingData.checkout}` : ''}
        </p>
    `;
    
    const form = document.querySelector('.reservation-form');
    form.insertBefore(notice, form.firstChild);
    
    // 5초 후 자동 제거
    setTimeout(() => {
        if (notice.parentNode) {
            notice.remove();
        }
    }, 8000);
}

// 자동 저장 기능
function initAutoSave() {
    const form = document.getElementById('reservationForm');
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('input', debounce(autoSaveForm, 1000));
        input.addEventListener('change', autoSaveForm);
    });
}

// 폼 자동 저장
function autoSaveForm() {
    const formData = collectFormData();
    localStorage.setItem('reservationDraft', JSON.stringify(formData));
    
    showAutoSaveIndicator();
}

// 자동 저장 표시
function showAutoSaveIndicator() {
    const indicator = document.querySelector('.autosave-indicator') || createAutoSaveIndicator();
    
    indicator.textContent = '자동 저장됨';
    indicator.style.opacity = '1';
    
    setTimeout(() => {
        indicator.style.opacity = '0.5';
    }, 2000);
}

// 자동 저장 표시기 생성
function createAutoSaveIndicator() {
    const indicator = document.createElement('div');
    indicator.className = 'autosave-indicator';
    indicator.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 8px 15px;
        border-radius: 20px;
        font-size: 0.8rem;
        opacity: 0;
        transition: opacity 0.3s ease;
        z-index: 1000;
    `;
    indicator.innerHTML = '<i class="fas fa-save"></i> 자동 저장됨';
    
    document.body.appendChild(indicator);
    return indicator;
}

// 자동 저장 데이터 제거
function clearAutoSave() {
    localStorage.removeItem('reservationDraft');
}

// 실시간 유효성 검사
function initRealTimeValidation() {
    const inputs = document.querySelectorAll('input[required], select[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateSingleField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateSingleField(this);
            }
        });
    });
}

// 단일 필드 유효성 검사
function validateSingleField(field) {
    const fieldGroup = field.closest('.form-group');
    const existingError = fieldGroup.querySelector('.error-message');
    
    if (existingError) {
        existingError.remove();
    }
    
    field.classList.remove('error');
    
    const value = field.value.trim();
    
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, '이 항목은 필수입니다.');
        return false;
    }
    
    const fieldError = validateField(field);
    if (fieldError) {
        showFieldError(field, fieldError);
        return false;
    }
    
    // 성공 시 체크 표시
    showFieldSuccess(field);
    return true;
}

// 필드 성공 표시
function showFieldSuccess(field) {
    const fieldGroup = field.closest('.form-group');
    const existingSuccess = fieldGroup.querySelector('.success-icon');
    
    if (existingSuccess) {
        existingSuccess.remove();
    }
    
    const successIcon = document.createElement('i');
    successIcon.className = 'fas fa-check-circle success-icon';
    successIcon.style.cssText = `
        position: absolute;
        right: 15px;
        top: 50%;
        transform: translateY(-50%);
        color: #27AE60;
        opacity: 0;
        animation: fadeIn 0.3s ease forwards;
    `;
    
    field.style.position = 'relative';
    fieldGroup.style.position = 'relative';
    fieldGroup.appendChild(successIcon);
    
    setTimeout(() => {
        if (successIcon.parentNode) {
            successIcon.remove();
        }
    }, 3000);
}

// 예약 방법별 함수들
function openKakaoReservation() {
    const message = '안녕하세요! 비치웨이 게스트하우스 예약 문의드립니다.';
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://open.kakao.com/beachway?message=${encodedMessage}`, '_blank');
}

function makePhoneCall() {
    window.location.href = 'tel:010-5763-3421';
}

function scrollToOnlineForm() {
    const form = document.getElementById('reservation');
    if (form) {
        form.scrollIntoView({ behavior: 'smooth' });
    }
}

// 예약 기록 저장
function saveReservationRecord(data) {
    const records = JSON.parse(localStorage.getItem('reservationHistory') || '[]');
    records.push({
        ...data,
        id: Date.now(),
        status: 'submitted'
    });
    
    // 최대 10개 기록만 유지
    if (records.length > 10) {
        records.splice(0, records.length - 10);
    }
    
    localStorage.setItem('reservationHistory', JSON.stringify(records));
}

// 디바운스 함수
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

// 키보드 단축키
document.addEventListener('keydown', function(e) {
    // Ctrl + Enter로 폼 제출
    if (e.ctrlKey && e.key === 'Enter') {
        e.preventDefault();
        const form = document.getElementById('reservationForm');
        if (form) {
            form.dispatchEvent(new Event('submit'));
        }
    }
    
    // Escape으로 모달 닫기
    if (e.key === 'Escape') {
        const modal = document.getElementById('successModal');
        if (modal && modal.style.display === 'block') {
            closeModal();
        }
    }
});

// 페이지 벗어날 때 경고 (작성 중인 내용이 있는 경우)
window.addEventListener('beforeunload', function(e) {
    const form = document.getElementById('reservationForm');
    const formData = new FormData(form);
    let hasData = false;
    
    for (let [key, value] of formData.entries()) {
        if (value.trim()) {
            hasData = true;
            break;
        }
    }
    
    if (hasData) {
        e.preventDefault();
        e.returnValue = '';
    }
});

// 모달 외부 클릭 시 닫기
document.addEventListener('click', function(e) {
    const modal = document.getElementById('successModal');
    if (e.target === modal) {
        closeModal();
    }
});
