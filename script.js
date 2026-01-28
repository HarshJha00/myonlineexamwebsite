// State Management
const state = {
    permissions: {
        camera: false,
        microphone: false,
        location: false,
        fullscreen: false
    },
    mediaStream: null,
    currentPage: 'login',
    examStartTime: null,
    timerInterval: null
};

// DOM Elements
const pages = {
    login: document.getElementById('loginPage'),
    permission: document.getElementById('permissionPage'),
    exam: document.getElementById('examPage')
};

const elements = {
    loginForm: document.getElementById('loginForm'),
    requestPermissionsBtn: document.getElementById('requestPermissionsBtn'),
    startExamBtn: document.getElementById('startExamBtn'),
    errorMessage: document.getElementById('errorMessage'),
    videoPreview: document.getElementById('videoPreview'),
    previewVideo: document.getElementById('previewVideo'),
    timer: document.getElementById('timer')
};

// Page Navigation
function showPage(pageName) {
    Object.values(pages).forEach(page => page.classList.remove('active'));
    pages[pageName].classList.add('active');
    state.currentPage = pageName;
}

// Login Functionality
elements.loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const candidateId = document.getElementById('candidateId').value;
    const password = document.getElementById('password').value;
    
    // Simple validation (demo purposes)
    if (candidateId === 'EXAM001' && password === 'test123') {
        showPage('permission');
    } else {
        alert('Invalid credentials. Please use:\nID: EXAM001\nPassword: test123');
    }
});

// Permission Status Update
function updatePermissionStatus(permission, status) {
    state.permissions[permission] = status;
    
    const permissionItem = document.querySelector(`[data-permission="${permission}"]`);
    const statusBadge = permissionItem.querySelector('.status-badge');
    
    // Remove existing status classes
    permissionItem.classList.remove('granted', 'denied');
    statusBadge.classList.remove('pending', 'granted', 'denied');
    
    // Add new status
    if (status) {
        permissionItem.classList.add('granted');
        statusBadge.classList.add('granted');
        statusBadge.textContent = 'Granted';
    } else if (status === false && permission !== 'fullscreen') {
        permissionItem.classList.add('denied');
        statusBadge.classList.add('denied');
        statusBadge.textContent = 'Denied';
    }
    
    // Check if all permissions are granted
    checkAllPermissions();
}

// Check All Permissions
function checkAllPermissions() {
    const allGranted = Object.values(state.permissions).every(status => status === true);
    
    if (allGranted) {
        elements.startExamBtn.disabled = false;
        elements.errorMessage.classList.add('hidden');
    } else {
        elements.startExamBtn.disabled = true;
    }
}

// Request Camera Permission
async function requestCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: { 
                width: { ideal: 1280 },
                height: { ideal: 720 }
            }, 
            audio: false 
        });
        
        state.mediaStream = stream;
        updatePermissionStatus('camera', true);
        
        // Show video preview
        elements.previewVideo.srcObject = stream;
        elements.videoPreview.classList.remove('hidden');
        
        return true;
    } catch (error) {
        console.error('Camera permission denied:', error);
        updatePermissionStatus('camera', false);
        showError('Camera access denied. Please allow camera access in your browser settings and try again.');
        return false;
    }
}

// Request Microphone Permission
async function requestMicrophone() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
            video: false, 
            audio: true 
        });
        
        // Stop the stream immediately (we just need permission)
        stream.getTracks().forEach(track => track.stop());
        
        updatePermissionStatus('microphone', true);
        return true;
    } catch (error) {
        console.error('Microphone permission denied:', error);
        updatePermissionStatus('microphone', false);
        showError('Microphone access denied. Please allow microphone access in your browser settings and try again.');
        return false;
    }
}

// Request Location Permission
async function requestLocation() {
    return new Promise((resolve) => {
        if (!navigator.geolocation) {
            updatePermissionStatus('location', false);
            showError('Geolocation is not supported by your browser.');
            resolve(false);
            return;
        }
        
        navigator.geolocation.getCurrentPosition(
            (position) => {
                console.log('Location obtained:', position.coords.latitude, position.coords.longitude);
                updatePermissionStatus('location', true);
                resolve(true);
            },
            (error) => {
                console.error('Location permission denied:', error);
                updatePermissionStatus('location', false);
                showError('Location access denied. Please enable location services in your browser settings and try again.');
                resolve(false);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    });
}

// Prepare Fullscreen (will be activated when exam starts)
function prepareFullscreen() {
    // Mark fullscreen as ready (will activate on exam start)
    updatePermissionStatus('fullscreen', true);
    return true;
}

// Request All Permissions
async function requestAllPermissions() {
    elements.requestPermissionsBtn.disabled = true;
    elements.requestPermissionsBtn.textContent = 'Requesting Permissions...';
    elements.errorMessage.classList.add('hidden');
    
    try {
        // Request permissions sequentially
        await requestCamera();
        await new Promise(resolve => setTimeout(resolve, 500)); // Small delay for better UX
        
        await requestMicrophone();
        await new Promise(resolve => setTimeout(resolve, 500));
        
        await requestLocation();
        await new Promise(resolve => setTimeout(resolve, 500));
        
        prepareFullscreen();
        
        elements.requestPermissionsBtn.textContent = 'Request All Permissions';
        elements.requestPermissionsBtn.disabled = false;
        
    } catch (error) {
        console.error('Error requesting permissions:', error);
        elements.requestPermissionsBtn.textContent = 'Request All Permissions';
        elements.requestPermissionsBtn.disabled = false;
    }
}

// Show Error Message
function showError(message) {
    elements.errorMessage.textContent = message;
    elements.errorMessage.classList.remove('hidden');
}

// Enter Fullscreen
function enterFullscreen() {
    const elem = document.documentElement;
    
    if (elem.requestFullscreen) {
        elem.requestFullscreen();
    } else if (elem.webkitRequestFullscreen) { // Safari
        elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) { // IE11
        elem.msRequestFullscreen();
    }
}

// Exit Fullscreen Detection
function setupFullscreenMonitoring() {
    const fullscreenChangeHandler = () => {
        if (!document.fullscreenElement && 
            !document.webkitFullscreenElement && 
            !document.msFullscreenElement) {
            
            if (state.currentPage === 'exam') {
                alert('⚠️ WARNING: You exited fullscreen mode!\n\nThis action has been logged. Please return to fullscreen mode immediately.');
                enterFullscreen();
            }
        }
    };
    
    document.addEventListener('fullscreenchange', fullscreenChangeHandler);
    document.addEventListener('webkitfullscreenchange', fullscreenChangeHandler);
    document.addEventListener('msfullscreenchange', fullscreenChangeHandler);
}

// Start Exam
function startExam() {
    // Enter fullscreen mode
    enterFullscreen();
    
    // Small delay to allow fullscreen to activate
    setTimeout(() => {
        // Show exam page
        showPage('exam');
        
        // Show alert
        alert('✅ Exam has been started\n\nYou are now in fullscreen mode and being monitored.\nDo not exit fullscreen or switch tabs.');
        
        // Start timer
        startExamTimer(60); // 60 minutes
    }, 500);
}

// Exam Timer
function startExamTimer(minutes) {
    let totalSeconds = minutes * 60;
    state.examStartTime = Date.now();
    
    function updateTimer() {
        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        
        elements.timer.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        
        if (totalSeconds <= 0) {
            clearInterval(state.timerInterval);
            alert('⏰ Time is up! Your exam will now be submitted.');
            // Auto-submit logic here
        } else {
            totalSeconds--;
        }
    }
    
    updateTimer();
    state.timerInterval = setInterval(updateTimer, 1000);
}

// Tab Visibility Detection
function setupTabVisibilityMonitoring() {
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && state.currentPage === 'exam') {
            alert('⚠️ WARNING: Tab switching detected!\n\nThis action has been logged and may result in exam termination.');
        }
    });
}

// Prevent Right Click and Common Shortcuts
function setupExamSecurity() {
    document.addEventListener('contextmenu', (e) => {
        if (state.currentPage === 'exam') {
            e.preventDefault();
            return false;
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (state.currentPage === 'exam') {
            // Prevent F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
            if (e.key === 'F12' || 
                (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J')) ||
                (e.ctrlKey && e.key === 'U')) {
                e.preventDefault();
                return false;
            }
            
            // Prevent Alt+Tab (limited browser support)
            if (e.altKey && e.key === 'Tab') {
                e.preventDefault();
                return false;
            }
        }
    });
}

// Prevent Copy/Paste in Exam
function setupCopyPasteProtection() {
    document.addEventListener('copy', (e) => {
        if (state.currentPage === 'exam') {
            e.preventDefault();
            alert('⚠️ Copying is not allowed during the exam.');
            return false;
        }
    });
    
    document.addEventListener('paste', (e) => {
        if (state.currentPage === 'exam') {
            e.preventDefault();
            alert('⚠️ Pasting is not allowed during the exam.');
            return false;
        }
    });
}

// Browser Compatibility Check
function checkBrowserCompatibility() {
    const warnings = [];
    
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        warnings.push('Your browser does not support camera/microphone access.');
    }
    
    if (!navigator.geolocation) {
        warnings.push('Your browser does not support location services.');
    }
    
    if (!document.fullscreenEnabled && !document.webkitFullscreenEnabled) {
        warnings.push('Your browser does not support fullscreen mode.');
    }
    
    if (warnings.length > 0) {
        console.warn('Browser compatibility issues:', warnings);
    }
    
    return warnings;
}

// Event Listeners
elements.requestPermissionsBtn.addEventListener('click', requestAllPermissions);
elements.startExamBtn.addEventListener('click', startExam);

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Check browser compatibility
    const warnings = checkBrowserCompatibility();
    
    if (warnings.length > 0) {
        console.warn('Please use a modern browser (Chrome, Firefox, Edge, Safari) for the best experience.');
    }
    
    // Setup monitoring and security
    setupFullscreenMonitoring();
    setupTabVisibilityMonitoring();
    setupExamSecurity();
    setupCopyPasteProtection();
    
    // Show login page
    showPage('login');
});

// Cleanup on page unload
window.addEventListener('beforeunload', (e) => {
    if (state.currentPage === 'exam') {
        e.preventDefault();
        e.returnValue = 'Are you sure you want to leave? Your exam progress may be lost.';
        return e.returnValue;
    }
    
    // Stop media stream
    if (state.mediaStream) {
        state.mediaStream.getTracks().forEach(track => track.stop());
    }
    
    // Clear timer
    if (state.timerInterval) {
        clearInterval(state.timerInterval);
    }
});

// Handle online/offline status
window.addEventListener('offline', () => {
    if (state.currentPage === 'exam') {
        alert('⚠️ WARNING: Internet connection lost!\n\nPlease check your connection. The exam will continue but your answers may not be saved.');
    }
});

window.addEventListener('online', () => {
    if (state.currentPage === 'exam') {
        alert('✅ Internet connection restored.');
    }
});
