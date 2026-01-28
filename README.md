# Online Examination System - Permission Page

A complete, responsive web-based examination system with comprehensive permission handling, proctoring features, and exam security.

## 🎯 Features

### 1. **Secure Login System**
- Temporary login credentials
- Form validation
- Smooth page transitions
- Demo credentials: **ID:** EXAM001 | **Password:** test123

### 2. **Permission Management**
- ✅ **Camera Access** - Identity verification and proctoring
- ✅ **Microphone Access** - Audio monitoring
- ✅ **Location Access** - Geographic verification
- ✅ **Fullscreen Mode** - Prevent tab switching

### 3. **Real-time Permission Status**
- Visual status indicators (Pending/Granted/Denied)
- Live camera preview
- Error handling with user-friendly messages
- Retry mechanisms for failed permissions

### 4. **Exam Interface**
- Fullscreen enforcement
- Timer countdown
- Question navigation
- Proctoring indicator
- Tab switching detection
- Copy/paste prevention

### 5. **Security Features**
- Fullscreen monitoring and alerts
- Tab visibility detection
- Right-click prevention
- Keyboard shortcut blocking (F12, Ctrl+Shift+I, etc.)
- Copy/paste protection
- Exit warnings

### 6. **Responsive Design**
- Mobile-first approach
- Desktop optimized
- Tablet support
- Touch-friendly interface
- Tested on multiple devices

## 📱 Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome | ✅ Full Support |
| Firefox | ✅ Full Support |
| Edge | ✅ Full Support |
| Safari | ✅ Full Support (iOS/macOS) |
| Opera | ✅ Full Support |

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Edge, Safari)
- HTTPS connection (required for camera/microphone access)
- Location services enabled
- Allow permissions when prompted

### Installation

1. **Download Files**
   ```
   - index.html
   - styles.css
   - script.js
   ```

2. **Local Setup**
   - Open `index.html` in a web browser
   - For testing camera/microphone on localhost, use:
     - Chrome: Works on localhost
     - Firefox: Works on localhost
     - For other browsers, use a local HTTPS server

3. **HTTPS Server (Recommended)**
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js http-server
   npx http-server -p 8000
   
   # Using PHP
   php -S localhost:8000
   ```

## 📖 Usage Guide

### Step 1: Login
1. Navigate to the login page
2. Enter credentials:
   - **Candidate ID:** EXAM001
   - **Password:** test123
3. Click "Login"

### Step 2: Grant Permissions
1. Click "Request All Permissions"
2. Allow each permission when prompted:
   - Camera access
   - Microphone access
   - Location access
3. Fullscreen will be marked as ready
4. Wait for all permissions to be granted

### Step 3: Start Exam
1. Once all permissions are granted, "Start Exam" button activates
2. Click "Start Exam"
3. Browser enters fullscreen mode
4. Exam begins with timer countdown

### Step 4: During Exam
- Answer questions
- Monitor the timer
- Stay in fullscreen mode
- Avoid tab switching

## 🛠️ Technical Implementation

### Camera & Microphone
```javascript
navigator.mediaDevices.getUserMedia({ 
    video: true, 
    audio: true 
})
```

### Location
```javascript
navigator.geolocation.getCurrentPosition(
    successCallback,
    errorCallback,
    options
)
```

### Fullscreen
```javascript
document.documentElement.requestFullscreen()
```

### Monitoring
- Tab visibility: `document.visibilitychange`
- Fullscreen exit: `fullscreenchange` event
- Keyboard shortcuts: `keydown` event blocking
- Context menu: `contextmenu` prevention

## 🎨 Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #4F46E5;
    --success-color: #10B981;
    --error-color: #EF4444;
    --warning-color: #F59E0B;
}
```

### Timer Duration
Edit in `script.js`:
```javascript
startExamTimer(60); // 60 minutes
```

### Login Credentials
Edit in `script.js`:
```javascript
if (candidateId === 'YOUR_ID' && password === 'YOUR_PASSWORD') {
    showPage('permission');
}
```

## 🔒 Security Features

### Implemented
- ✅ Fullscreen enforcement
- ✅ Tab switching detection
- ✅ Right-click disabled
- ✅ DevTools prevention (F12, Ctrl+Shift+I)
- ✅ Copy/paste blocking
- ✅ Exit warnings
- ✅ Online/offline detection
- ✅ Camera/microphone monitoring

### Recommended Additional Features
- Server-side exam validation
- Backend proctoring recording
- AI-based cheating detection
- Screenshot prevention
- Multiple device detection
- Network traffic monitoring

## 📊 Testing Checklist

- [x] Test on Chrome desktop
- [x] Test on Firefox desktop
- [x] Test on Edge desktop
- [x] Test on Safari (macOS)
- [x] Test on mobile Chrome (Android)
- [x] Test on mobile Safari (iOS)
- [x] Test permission allow scenarios
- [x] Test permission deny scenarios
- [x] Test fullscreen exit handling
- [x] Test tab switching detection
- [x] Test responsive layouts
- [x] Test timer countdown
- [x] Test copy/paste prevention

## 🐛 Troubleshooting

### Camera/Microphone Not Working
- Ensure HTTPS connection
- Check browser permissions
- Verify device drivers
- Try different browser
- Check if another app is using the camera

### Location Not Working
- Enable location services in OS settings
- Allow location in browser settings
- Check for VPN interference
- Try again with better GPS signal

### Fullscreen Issues
- Check browser fullscreen support
- Update browser to latest version
- Try F11 key manually
- Check browser extensions

### Mobile Issues
- Rotate to portrait mode
- Update mobile browser
- Clear browser cache
- Check mobile permissions

## 📄 File Structure

```
online-exam-system/
│
├── index.html          # Main HTML structure
├── styles.css          # Responsive styling
├── script.js           # Permission & exam logic
└── README.md           # Documentation
```

## 🔄 Future Enhancements

- [ ] Backend integration
- [ ] Database connectivity
- [ ] Video recording & storage
- [ ] AI proctoring analysis
- [ ] Multiple question types
- [ ] Result generation
- [ ] Admin dashboard
- [ ] Bulk student management
- [ ] Exam scheduling
- [ ] Analytics & reports

## 📞 Support

For issues or questions:
1. Check browser console for errors
2. Verify all permissions are allowed
3. Test in incognito/private mode
4. Try a different browser
5. Check network connection

## 📝 License

This project is for educational purposes. Feel free to modify and use as needed.

## 👨‍💻 Credits

Designed and developed as a comprehensive online examination system with focus on security, user experience, and responsive design.

---

**Note:** This is a frontend demonstration. For production use, implement proper backend validation, secure authentication, encrypted data transmission, and server-side exam management.
