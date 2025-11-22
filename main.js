// Advanced Multi-User Platform - Main JavaScript File
// Comprehensive functionality for smart home platform with multi-user support

// Global variables
let currentStep = 1;
let currentRegStep = 1;
let selectedDeviceType = null;
let devices = [];
let deviceHealthData = [];
let charts = {};
let userRole = 'user'; // Default role: 'visitor', 'user', 'moderator', 'admin'
let currentUser = null;
let onlineUsers = new Map();
let activeRooms = new Map();
let activeBots = new Map();
let chatMessages = [];
let botCommands = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Initialize based on current page
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
        case 'index.html':
        case '':
            initializeHomePage();
            break;
        case 'dashboard.html':
            initializeDashboard();
            break;
        case 'analytics.html':
            initializeAnalytics();
            break;
        case 'setup.html':
            initializeSetup();
            break;
        case 'login.html':
            initializeLoginPage();
            break;
        case 'register.html':
            initializeRegisterPage();
            break;
        case 'admin.html':
            initializeAdminPage();
            break;
    }
    
    // Initialize common functionality
    initializeMobileMenu();
    initializeScrollEffects();
    initializeUserRole();
    initializeRealTimeUpdates();
}

// ===== USER AUTHENTICATION & ROLE MANAGEMENT =====

function initializeUserRole() {
    // Simulate user authentication and role detection
    const roles = ['visitor', 'user', 'moderator', 'admin'];
    userRole = roles[Math.floor(Math.random() * roles.length)];
    
    // Update UI based on user role
    updateUIBasedOnRole();
}

function updateUIBasedOnRole() {
    // Hide/show elements based on user role
    const adminElements = document.querySelectorAll('.admin-only');
    const moderatorElements = document.querySelectorAll('.moderator-only');
    const userElements = document.querySelectorAll('.user-only');
    const visitorElements = document.querySelectorAll('.visitor-only');
    
    // Show/hide elements based on permissions
    adminElements.forEach(el => {
        el.style.display = userRole === 'admin' ? 'block' : 'none';
    });
    
    moderatorElements.forEach(el => {
        el.style.display = ['admin', 'moderator'].includes(userRole) ? 'block' : 'none';
    });
    
    userElements.forEach(el => {
        el.style.display = ['admin', 'moderator', 'user'].includes(userRole) ? 'block' : 'none';
    });
    
    visitorElements.forEach(el => {
        el.style.display = 'block'; // Visitors can see everything but can't interact
    });
}

function initializeLoginPage() {
    // Initialize login page specific functionality
    initializeLoginAnimations();
    initializeLoginValidation();
}

function initializeLoginAnimations() {
    // Animate statistics counters
    setTimeout(() => {
        animateCounter('active-users', 1247, 2000);
        animateCounter('online-devices', 8932, 2500);
        animateCounter('active-bots', 156, 1800);
        animateCounter('total-rooms', 2891, 2200);
    }, 500);

    // Animate form elements
    anime({
        targets: '.form-input',
        translateY: [20, 0],
        opacity: [0, 1],
        delay: anime.stagger(100),
        duration: 600,
        easing: 'easeOutQuad'
    });
}

function initializeLoginValidation() {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Simulate login process
    const submitBtn = e.target.querySelector('button[type="submit"]');
    submitBtn.innerHTML = 'Signing in...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // Simulate successful login and role assignment
        const roles = ['user', 'moderator', 'admin'];
        userRole = roles[Math.floor(Math.random() * roles.length)];
        currentUser = {
            username: username,
            email: username + '@example.com',
            role: userRole,
            loginTime: new Date()
        };
        
        showNotification(`Login successful! Welcome ${username} (${userRole})`, 'success');
        
        // Redirect based on role
        setTimeout(() => {
            if (userRole === 'admin') {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'dashboard.html';
            }
        }, 1500);
    }, 2000);
}

// ===== REAL-TIME COMMUNICATION SYSTEM =====

function initializeRealTimeUpdates() {
    // Simulate WebSocket connection
    simulateRealTimeUpdates();
    
    // Initialize chat system if on chat page
    if (window.location.pathname.includes('chat.html')) {
        initializeChatSystem();
    }
}

function simulateRealTimeUpdates() {
    // Simulate real-time user activity
    setInterval(() => {
        updateUserActivity();
        updateDeviceStatus();
        updateBotActivity();
    }, 5000);
    
    // Simulate chat messages
    setInterval(() => {
        if (Math.random() > 0.7) {
            simulateChatMessage();
        }
    }, 10000);
}

function updateUserActivity() {
    // Simulate user activity updates
    const activeUserCount = Math.floor(Math.random() * 100) + 1200;
    const activeSessionCount = Math.floor(Math.random() * 50) + 3200;
    
    const activeUsersElement = document.getElementById('active-users');
    const activeSessionsElement = document.getElementById('active-sessions');
    
    if (activeUsersElement) {
        activeUsersElement.textContent = activeUserCount.toLocaleString();
    }
    
    if (activeSessionsElement) {
        activeSessionsElement.textContent = activeSessionCount.toLocaleString();
    }
}

function updateDeviceStatus() {
    // Simulate device status changes
    if (devices.length > 0) {
        const randomDevice = devices[Math.floor(Math.random() * devices.length)];
        const oldStatus = randomDevice.status;
        const statuses = ['online', 'offline', 'idle'];
        randomDevice.status = statuses[Math.floor(Math.random() * statuses.length)];
        
        if (randomDevice.status !== oldStatus) {
            // Update device display if on dashboard
            if (window.location.pathname.includes('dashboard.html')) {
                updateDeviceDisplay(randomDevice);
            }
        }
    }
}

function updateDeviceDisplay(device) {
    // Update device card in dashboard
    const deviceCards = document.querySelectorAll('.device-card');
    deviceCards.forEach(card => {
        const deviceName = card.querySelector('h4').textContent;
        if (deviceName === device.name) {
            const statusDot = card.querySelector('.w-3.h-3.rounded-full');
            statusDot.className = `w-3 h-3 rounded-full ${getStatusColor(device.status)}`;
            
            const statusText = card.querySelector('.text-xs.text-gray-500');
            statusText.textContent = device.status;
        }
    });
}

function updateBotActivity() {
    // Simulate bot activity updates
    const botActivityCount = Math.floor(Math.random() * 20) + 150;
    const botActivityElement = document.getElementById('active-bots');
    
    if (botActivityElement) {
        botActivityElement.textContent = botActivityCount;
    }
}

// ===== HOME PAGE FUNCTIONALITY =====

function initializeHomePage() {
    // Initialize typewriter effect
    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: ['Smart Home Platform', 'Connect Everything', 'Automate Your Life', 'Multi-User Collaboration'],
            typeSpeed: 80,
            backSpeed: 50,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
    
    // Initialize particle background
    initializeParticleBackground();
    
    // Generate device simulator
    generateDeviceSimulator();
    
    // Initialize feature card animations
    animateFeatureCards();
    
    // Initialize real-time statistics
    updateHomePageStats();
}

function updateHomePageStats() {
    // Update platform statistics
    setInterval(() => {
        const activeUsers = Math.floor(Math.random() * 500) + 1200;
        const onlineDevices = Math.floor(Math.random() * 1000) + 8500;
        const activeBots = Math.floor(Math.random() * 20) + 150;
        const totalRooms = Math.floor(Math.random() * 100) + 2850;
        
        const activeUsersElement = document.getElementById('active-users');
        const onlineDevicesElement = document.getElementById('online-devices');
        const activeBotsElement = document.getElementById('active-bots');
        const totalRoomsElement = document.getElementById('total-rooms');
        
        if (activeUsersElement) activeUsersElement.textContent = activeUsers.toLocaleString();
        if (onlineDevicesElement) onlineDevicesElement.textContent = onlineDevices.toLocaleString();
        if (activeBotsElement) activeBotsElement.textContent = activeBots.toLocaleString();
        if (totalRoomsElement) totalRoomsElement.textContent = totalRooms.toLocaleString();
    }, 10000);
}

function initializeParticleBackground() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    
    // Create p5.js sketch for particle background with user and bot representations
    new p5(function(p) {
        let particles = [];
        let connections = [];
        let users = [];
        let bots = [];
        
        p.setup = function() {
            p.createCanvas(p.windowWidth, p.windowHeight);
            
            // Create particles
            for (let i = 0; i < 30; i++) {
                particles.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-0.3, 0.3),
                    vy: p.random(-0.3, 0.3),
                    size: p.random(2, 4),
                    type: 'device'
                });
            }
            
            // Create user representations
            for (let i = 0; i < 8; i++) {
                users.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-0.2, 0.2),
                    vy: p.random(-0.2, 0.2),
                    size: 6,
                    type: 'user',
                    color: p.color(59, 130, 246, 150)
                });
            }
            
            // Create bot representations
            for (let i = 0; i < 5; i++) {
                bots.push({
                    x: p.random(p.width),
                    y: p.random(p.height),
                    vx: p.random(-0.1, 0.1),
                    vy: p.random(-0.1, 0.1),
                    size: 8,
                    type: 'bot',
                    color: p.color(139, 92, 246, 180)
                });
            }
        };
        
        p.draw = function() {
            p.clear();
            
            // Update and draw particles
            [...particles, ...users, ...bots].forEach(particle => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = p.width;
                if (particle.x > p.width) particle.x = 0;
                if (particle.y < 0) particle.y = p.height;
                if (particle.y > p.height) particle.y = 0;
                
                // Draw particle based on type
                if (particle.type === 'device') {
                    p.fill(59, 130, 246, 100);
                    p.noStroke();
                    p.circle(particle.x, particle.y, particle.size);
                } else if (particle.type === 'user') {
                    p.fill(particle.color);
                    p.noStroke();
                    p.circle(particle.x, particle.y, particle.size);
                } else if (particle.type === 'bot') {
                    p.fill(particle.color);
                    p.noStroke();
                    p.circle(particle.x, particle.y, particle.size);
                }
            });
            
            // Draw connections
            p.stroke(59, 130, 246, 30);
            p.strokeWeight(1);
            
            // Connect devices to users
            for (let device of particles) {
                for (let user of users) {
                    let dist = p.dist(device.x, device.y, user.x, user.y);
                    if (dist < 120) {
                        p.line(device.x, device.y, user.x, user.y);
                    }
                }
            }
            
            // Connect users to bots
            for (let user of users) {
                for (let bot of bots) {
                    let dist = p.dist(user.x, user.y, bot.x, bot.y);
                    if (dist < 150) {
                        p.stroke(139, 92, 246, 40);
                        p.line(user.x, user.y, bot.x, bot.y);
                    }
                }
            }
        };
        
        p.windowResized = function() {
            p.resizeCanvas(p.windowWidth, p.windowHeight);
        };
    }, canvas);
}

function generateDeviceSimulator() {
    const deviceGrid = document.getElementById('device-grid');
    if (!deviceGrid) return;
    
    const mockDevices = [
        { name: 'Living Room Light', type: 'light', status: 'online', icon: '💡', users: 3 },
        { name: 'Kitchen Thermostat', type: 'climate', status: 'online', icon: '🌡️', users: 2 },
        { name: 'Front Door Camera', type: 'security', status: 'online', icon: '📹', users: 1 },
        { name: 'Bedroom Switch', type: 'light', status: 'offline', icon: '💡', users: 0 },
        { name: 'Motion Sensor', type: 'security', status: 'online', icon: '👁️', users: 4 },
        { name: 'Smart Lock', type: 'security', status: 'online', icon: '🔒', users: 2 },
        { name: 'Office Light', type: 'light', status: 'online', icon: '💡', users: 1 },
        { name: 'Humidity Sensor', type: 'climate', status: 'idle', icon: '💧', users: 1 }
    ];
    
    deviceGrid.innerHTML = mockDevices.map(device => `
        <div class="device-card glass-card rounded-lg p-4 cursor-pointer" onclick="toggleDevice('${device.name}')">
            <div class="flex items-center justify-between mb-2">
                <span class="text-2xl">${device.icon}</span>
                <div class="flex items-center space-x-2">
                    <div class="text-xs text-gray-300">${device.users} users</div>
                    <div class="w-3 h-3 rounded-full ${getStatusColor(device.status)} pulse-dot"></div>
                </div>
            </div>
            <h4 class="text-white font-semibold text-sm mb-1">${device.name}</h4>
            <p class="text-gray-300 text-xs">${device.type} • ${device.status}</p>
        </div>
    `).join('');
}

function animateFeatureCards() {
    const cards = document.querySelectorAll('.feature-card');
    
    anime({
        targets: cards,
        translateY: [50, 0],
        opacity: [0, 1],
        delay: anime.stagger(200),
        duration: 800,
        easing: 'easeOutExpo'
    });
}

// ===== DASHBOARD FUNCTIONALITY =====

function initializeDashboard() {
    generateDashboardDevices();
    updateDashboardStats();
    initializeDashboardAnimations();
    initializeUserDashboard();
}

function initializeUserDashboard() {
    // Initialize user-specific dashboard features
    initializeUserWidgets();
    initializeFriendList();
    initializeRecentActivity();
}

function initializeUserWidgets() {
    // Add customizable widgets based on user role
    const widgetContainer = document.getElementById('user-widgets');
    if (!widgetContainer) return;
    
    const widgets = {
        user: ['favorites', 'recent-activity', 'quick-actions'],
        moderator: ['favorites', 'recent-activity', 'quick-actions', 'moderation-tools'],
        admin: ['favorites', 'recent-activity', 'quick-actions', 'moderation-tools', 'admin-tools']
    };
    
    const userWidgets = widgets[userRole] || widgets['user'];
    
    widgetContainer.innerHTML = userWidgets.map(widget => `
        <div class="bg-white rounded-lg p-4 shadow-sm border">
            <h3 class="font-semibold text-gray-900 mb-3">${widget.replace('-', ' ').toUpperCase()}</h3>
            <div class="text-sm text-gray-600">Widget content for ${widget}</div>
        </div>
    `).join('');
}

function initializeFriendList() {
    // Generate friend list for social features
    const friends = [
        { name: 'Alice Johnson', status: 'online', avatar: 'A' },
        { name: 'Bob Smith', status: 'away', avatar: 'B' },
        { name: 'Carol Williams', status: 'online', avatar: 'C' }
    ];
    
    const friendList = document.getElementById('friend-list');
    if (friendList) {
        friendList.innerHTML = friends.map(friend => `
            <div class="flex items-center p-2 hover:bg-gray-100 rounded-lg cursor-pointer">
                <div class="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold mr-3">
                    ${friend.avatar}
                </div>
                <div class="flex-1">
                    <div class="text-sm font-medium text-gray-900">${friend.name}</div>
                </div>
                <div class="w-3 h-3 rounded-full ${
                    friend.status === 'online' ? 'bg-green-400' :
                    friend.status === 'away' ? 'bg-yellow-400' :
                    'bg-gray-400'
                }"></div>
            </div>
        `).join('');
    }
}

function initializeRecentActivity() {
    // Generate recent activity feed
    const activities = [
        { user: 'Alice', action: 'turned on living room light', time: '2 minutes ago' },
        { user: 'Bob', action: 'adjusted thermostat to 72°F', time: '5 minutes ago' },
        { user: 'System', action: 'security check completed', time: '10 minutes ago' },
        { user: 'Carol', action: 'created new automation rule', time: '15 minutes ago' }
    ];
    
    const activityFeed = document.getElementById('recent-activity');
    if (activityFeed) {
        activityFeed.innerHTML = activities.map(activity => `
            <div class="flex items-start p-3 hover:bg-gray-50 rounded-lg">
                <div class="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3"></div>
                <div class="flex-1">
                    <div class="text-sm text-gray-900">
                        <span class="font-medium">${activity.user}</span> ${activity.action}
                    </div>
                    <div class="text-xs text-gray-500">${activity.time}</div>
                </div>
            </div>
        `).join('');
    }
}

function generateDashboardDevices() {
    const deviceGrid = document.getElementById('dashboard-device-grid');
    if (!deviceGrid) return;
    
    const mockDevices = [
        { name: 'Living Room Light', type: 'light', room: 'Living Room', status: 'online', brightness: 80, icon: '💡', users: 2 },
        { name: 'Kitchen Thermostat', type: 'climate', room: 'Kitchen', status: 'online', temperature: 72, icon: '🌡️', users: 1 },
        { name: 'Front Door Camera', type: 'security', room: 'Entrance', status: 'online', battery: 95, icon: '📹', users: 3 },
        { name: 'Bedroom Switch', type: 'light', room: 'Bedroom', status: 'offline', icon: '💡', users: 0 },
        { name: 'Motion Sensor', type: 'security', room: 'Hallway', status: 'online', battery: 78, icon: '👁️', users: 1 },
        { name: 'Smart Lock', type: 'security', room: 'Front Door', status: 'online', battery: 87, icon: '🔒', users: 2 },
        { name: 'Office Light', type: 'light', room: 'Office', status: 'online', brightness: 60, icon: '💡', users: 1 },
        { name: 'Humidity Sensor', type: 'climate', room: 'Bathroom', status: 'idle', battery: 92, icon: '💧', users: 1 },
        { name: 'Kitchen Light', type: 'light', room: 'Kitchen', status: 'online', brightness: 100, icon: '💡', users: 3 },
        { name: 'Back Door Camera', type: 'security', room: 'Backyard', status: 'online', battery: 88, icon: '📹', users: 2 },
        { name: 'Garage Door', type: 'security', room: 'Garage', status: 'online', icon: '🚪', users: 1 },
        { name: 'Smart Outlet', type: 'switch', room: 'Living Room', status: 'online', power: 45, icon: '🔌', users: 2 }
    ];
    
    devices = mockDevices;
    
    deviceGrid.innerHTML = mockDevices.map((device, index) => `
        <div class="device-card bg-white rounded-lg p-4 border shadow-sm" data-type="${device.type}" data-status="${device.status}">
            <div class="flex items-center justify-between mb-3">
                <span class="text-2xl">${device.icon}</span>
                <div class="flex items-center space-x-2">
                    <div class="text-xs text-gray-500">${device.users} users</div>
                    <div class="w-3 h-3 rounded-full ${getStatusColor(device.status)}"></div>
                    <span class="text-xs text-gray-500">${device.status}</span>
                </div>
            </div>
            <h4 class="font-semibold text-gray-900 text-sm mb-1">${device.name}</h4>
            <p class="text-xs text-gray-600 mb-3">${device.room}</p>
            ${generateDeviceControls(device)}
        </div>
    `).join('');
}

function generateDeviceControls(device) {
    if (device.status === 'offline') {
        return '<p class="text-xs text-red-600">Device offline</p>';
    }
    
    switch(device.type) {
        case 'light':
            return `
                <div class="space-y-2">
                    <div class="flex items-center justify-between">
                        <span class="text-xs text-gray-600">Brightness</span>
                        <span class="text-xs text-gray-900 font-medium">${device.brightness}%</span>
                    </div>
                    <input type="range" min="0" max="100" value="${device.brightness}" 
                           class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                           onchange="updateDeviceValue('${device.name}', 'brightness', this.value)">
                </div>
            `;
        case 'climate':
            return `
                <div class="space-y-2">
                    <div class="flex items-center justify-between">
                        <span class="text-xs text-gray-600">Temperature</span>
                        <span class="text-xs text-gray-900 font-medium">${device.temperature}°F</span>
                    </div>
                    <input type="range" min="60" max="85" value="${device.temperature}" 
                           class="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                           onchange="updateDeviceValue('${device.name}', 'temperature', this.value)">
                </div>
            `;
        case 'security':
            return `
                <div class="space-y-2">
                    <div class="flex items-center justify-between">
                        <span class="text-xs text-gray-600">Battery</span>
                        <span class="text-xs text-gray-900 font-medium">${device.battery || 100}%</span>
                    </div>
                    <div class="w-full bg-gray-200 rounded-full h-2">
                        <div class="bg-green-500 h-2 rounded-full" style="width: ${device.battery || 100}%"></div>
                    </div>
                </div>
            `;
        default:
            return `<p class="text-xs text-gray-600">Status: ${device.status}</p>`;
    }
}

function updateDeviceValue(deviceName, property, value) {
    // Check user permissions
    if (userRole === 'visitor') {
        showNotification('Visitors cannot control devices. Please log in.', 'warning');
        return;
    }
    
    // Update device data
    const device = devices.find(d => d.name === deviceName);
    if (device) {
        device[property] = parseInt(value);
    }
    
    // Show notification
    showNotification(`${deviceName} ${property} updated to ${value} by ${currentUser?.username || 'User'}`, 'success');
    
    // Broadcast to other users (simulation)
    broadcastDeviceUpdate(deviceName, property, value);
}

function broadcastDeviceUpdate(deviceName, property, value) {
    // Simulate broadcasting device updates to other users
    console.log(`Broadcasting: ${deviceName} ${property} changed to ${value}`);
}

function updateDashboardStats() {
    const totalDevices = devices.length;
    const onlineDevices = devices.filter(d => d.status === 'online').length;
    const activeDevices = onlineDevices;
    const offlineDevices = devices.filter(d => d.status === 'offline').length;
    
    // Animate counter updates
    animateCounter('total-devices', totalDevices);
    animateCounter('online-devices', onlineDevices);
    animateCounter('active-devices', activeDevices);
    animateCounter('offline-devices', offlineDevices);
}

function filterDevices(type) {
    // Check user permissions
    if (userRole === 'visitor') {
        showNotification('Visitors cannot filter devices. Please log in.', 'warning');
        return;
    }
    
    const cards = document.querySelectorAll('#dashboard-device-grid .device-card');
    const buttons = document.querySelectorAll('.filter-btn');
    
    // Update button states
    buttons.forEach(btn => {
        btn.classList.remove('bg-blue-600', 'text-white');
        btn.classList.add('bg-gray-200', 'text-gray-700');
    });
    
    event.target.classList.remove('bg-gray-200', 'text-gray-700');
    event.target.classList.add('bg-blue-600', 'text-white');
    
    // Filter device cards
    cards.forEach(card => {
        const cardType = card.getAttribute('data-type');
        const shouldShow = type === 'all' || cardType === type;
        
        if (shouldShow) {
            card.style.display = 'block';
            anime({
                targets: card,
                opacity: [0, 1],
                scale: [0.8, 1],
                duration: 300,
                easing: 'easeOutQuad'
            });
        } else {
            anime({
                targets: card,
                opacity: [1, 0],
                scale: [1, 0.8],
                duration: 200,
                easing: 'easeInQuad',
                complete: () => {
                    card.style.display = 'none';
                }
            });
        }
    });
}

function executeScene(sceneName) {
    // Check user permissions
    if (userRole === 'visitor') {
        showNotification('Visitors cannot execute scenes. Please log in.', 'warning');
        return;
    }
    
    const sceneMessages = {
        'goodnight': 'Goodnight scene activated. All lights turned off, doors locked.',
        'away': 'Away mode activated. Energy saving enabled, security enhanced.',
        'movie': 'Movie night scene activated. Lights dimmed, blinds closed.'
    };
    
    showNotification(sceneMessages[sceneName], 'success');
    
    // Log scene execution
    logUserActivity(`Executed scene: ${sceneName}`);
}

function logUserActivity(activity) {
    const logEntry = {
        user: currentUser?.username || 'Unknown',
        activity: activity,
        timestamp: new Date(),
        role: userRole
    };
    
    console.log('User Activity:', logEntry);
}

// ===== ANALYTICS FUNCTIONALITY =====

function initializeAnalytics() {
    generateDeviceHealthData();
    initializeCharts();
    animateMetrics();
    initializeRoleBasedAnalytics();
}

function initializeRoleBasedAnalytics() {
    // Show different analytics based on user role
    const analyticsContainer = document.getElementById('role-based-analytics');
    if (!analyticsContainer) return;
    
    const roleAnalytics = {
        visitor: ['basic-stats'],
        user: ['personal-stats', 'usage-analytics'],
        moderator: ['community-stats', 'user-activity'],
        admin: ['platform-stats', 'system-performance', 'user-analytics', 'bot-analytics']
    };
    
    const availableAnalytics = roleAnalytics[userRole] || roleAnalytics['visitor'];
    
    // Show/hide analytics sections based on role
    availableAnalytics.forEach(analytic => {
        const element = document.getElementById(analytic);
        if (element) {
            element.style.display = 'block';
        }
    });
}

function generateDeviceHealthData() {
    const deviceTypes = ['Light', 'Thermostat', 'Camera', 'Lock', 'Sensor', 'Switch'];
    const rooms = ['Living Room', 'Kitchen', 'Bedroom', 'Bathroom', 'Office', 'Garage'];
    const statuses = ['Online', 'Online', 'Online', 'Offline', 'Maintenance'];
    
    deviceHealthData = Array.from({ length: 12 }, (_, i) => ({
        name: `${rooms[i % rooms.length]} ${deviceTypes[i % deviceTypes.length]}`,
        type: deviceTypes[i % deviceTypes.length],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        lastActivity: `${Math.floor(Math.random() * 24)} hours ago`,
        signalStrength: Math.floor(Math.random() * 40) + 60, // 60-100%
        battery: Math.floor(Math.random() * 40) + 60 // 60-100%
    }));
    
    populateDeviceHealthTable();
}

function populateDeviceHealthTable() {
    const tableBody = document.getElementById('device-health-table');
    if (!tableBody) return;
    
    tableBody.innerHTML = deviceHealthData.map(device => `
        <tr class="${device.status === 'Offline' ? 'bg-red-50' : ''}">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${device.name}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${device.type}</td>
            <td class="px-6 py-4 whitespace-nowrap">
                <span class="inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    device.status === 'Online' ? 'bg-green-100 text-green-800' :
                    device.status === 'Offline' ? 'bg-red-100 text-red-800' :
                    'bg-yellow-100 text-yellow-800'
                }">${device.status}</span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${device.lastActivity}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${device.signalStrength}%</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${device.battery}%</td>
        </tr>
    `).join('');
}

function initializeCharts() {
    initializeEnergyChart();
    initializeActivityChart();
    initializeDeviceDistributionChart();
    initializeRoomUsageChart();
    initializePerformanceChart();
}

function initializeEnergyChart() {
    const chartDom = document.getElementById('energy-chart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    
    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'cross' }
        },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: {
            type: 'category',
            data: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00']
        },
        yAxis: { type: 'value', name: 'kWh' },
        series: [{
            name: 'Energy Usage',
            type: 'line',
            smooth: true,
            data: [2.1, 1.8, 3.2, 4.5, 3.8, 5.2, 2.8],
            itemStyle: { color: '#3b82f6' },
            areaStyle: { opacity: 0.3 }
        }]
    };
    
    myChart.setOption(option);
    charts.energy = myChart;
}

function initializeActivityChart() {
    const chartDom = document.getElementById('activity-chart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    
    const option = {
        tooltip: { trigger: 'axis' },
        legend: { data: ['Lights', 'Climate', 'Security'] },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: {
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        },
        yAxis: { type: 'value', name: 'Active Hours' },
        series: [
            {
                name: 'Lights',
                type: 'bar',
                data: [8.2, 7.8, 9.1, 8.5, 7.9, 6.2, 5.8],
                itemStyle: { color: '#f59e0b' }
            },
            {
                name: 'Climate',
                type: 'bar',
                data: [12.5, 12.8, 13.2, 12.9, 12.1, 11.8, 11.5],
                itemStyle: { color: '#10b981' }
            },
            {
                name: 'Security',
                type: 'bar',
                data: [24, 24, 24, 24, 24, 24, 24],
                itemStyle: { color: '#3b82f6' }
            }
        ]
    };
    
    myChart.setOption(option);
    charts.activity = myChart;
}

function initializeDeviceDistributionChart() {
    const chartDom = document.getElementById('device-distribution-chart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    
    const option = {
        tooltip: { trigger: 'item' },
        series: [{
            name: 'Device Types',
            type: 'pie',
            radius: '70%',
            data: [
                { value: 8, name: 'Lights', itemStyle: { color: '#f59e0b' } },
                { value: 4, name: 'Sensors', itemStyle: { color: '#10b981' } },
                { value: 3, name: 'Cameras', itemStyle: { color: '#3b82f6' } },
                { value: 2, name: 'Thermostats', itemStyle: { color: '#ef4444' } },
                { value: 2, name: 'Locks', itemStyle: { color: '#8b5cf6' } },
                { value: 1, name: 'Switches', itemStyle: { color: '#06b6d4' } }
            ],
            emphasis: {
                itemStyle: {
                    shadowBlur: 10,
                    shadowOffsetX: 0,
                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                }
            }
        }]
    };
    
    myChart.setOption(option);
    charts.distribution = myChart;
}

function initializeRoomUsageChart() {
    const chartDom = document.getElementById('room-usage-chart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    
    const option = {
        tooltip: { trigger: 'axis' },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: { type: 'value', name: 'Usage Hours' },
        yAxis: {
            type: 'category',
            data: ['Garage', 'Office', 'Bathroom', 'Bedroom', 'Kitchen', 'Living Room']
        },
        series: [{
            name: 'Usage Hours',
            type: 'bar',
            data: [2.1, 8.5, 3.2, 9.8, 12.4, 15.6],
            itemStyle: { color: '#06b6d4' }
        }]
    };
    
    myChart.setOption(option);
    charts.roomUsage = myChart;
}

function initializePerformanceChart() {
    const chartDom = document.getElementById('performance-chart');
    if (!chartDom) return;
    
    const myChart = echarts.init(chartDom);
    
    const option = {
        tooltip: { trigger: 'axis' },
        legend: { data: ['Response Time', 'Uptime', 'Error Rate'] },
        grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
        xAxis: {
            type: 'category',
            data: ['Week 1', 'Week 2', 'Week 3', 'Week 4']
        },
        yAxis: { type: 'value' },
        series: [
            {
                name: 'Response Time',
                type: 'line',
                data: [45, 42, 38, 41],
                itemStyle: { color: '#3b82f6' },
                smooth: true
            },
            {
                name: 'Uptime',
                type: 'line',
                data: [99.5, 99.8, 99.9, 99.7],
                itemStyle: { color: '#10b981' },
                smooth: true
            },
            {
                name: 'Error Rate',
                type: 'line',
                data: [0.2, 0.1, 0.05, 0.1],
                itemStyle: { color: '#ef4444' },
                smooth: true
            }
        ]
    };
    
    myChart.setOption(option);
    charts.performance = myChart;
}

function updateTimeRange(range) {
    const buttons = document.querySelectorAll('.time-btn');
    buttons.forEach(btn => {
        btn.classList.remove('bg-blue-600', 'text-white');
        btn.classList.add('bg-gray-200', 'text-gray-700');
    });
    
    event.target.classList.remove('bg-gray-200', 'text-gray-700');
    event.target.classList.add('bg-blue-600', 'text-white');
    
    // Update charts with new data (simulated)
    showNotification(`Analytics updated for ${range} period`, 'info');
}

function animateMetrics() {
    const metricCards = document.querySelectorAll('.metric-card');
    
    anime({
        targets: metricCards,
        translateY: [30, 0],
        opacity: [0, 1],
        delay: anime.stagger(100),
        duration: 600,
        easing: 'easeOutQuad'
    });
}

// ===== SETUP WIZARD FUNCTIONALITY =====

function initializeSetup() {
    // Setup wizard is initialized automatically
}

function selectDeviceType(type) {
    selectedDeviceType = type;
    
    // Update UI
    document.querySelectorAll('.device-type-card').forEach(card => {
        card.classList.remove('device-type-selected');
    });
    
    event.currentTarget.classList.add('device-type-selected');
    
    // Enable continue button
    document.getElementById('continue-btn-1').disabled = false;
}

function nextStep() {
    if (currentStep < 4) {
        // Hide current step
        document.getElementById(`setup-step-${currentStep}`).classList.add('hidden');
        
        // Update progress
        document.getElementById(`step-${currentStep}`).classList.remove('step-active');
        document.getElementById(`step-${currentStep}`).classList.add('step-completed');
        
        currentStep++;
        
        // Show next step
        document.getElementById(`setup-step-${currentStep}`).classList.remove('hidden');
        document.getElementById(`step-${currentStep}`).classList.add('step-active');
        
        // Update progress bar
        const progress = (currentStep / 4) * 100;
        document.getElementById('progress-bar').style.width = `${progress}%`;
        
        // Handle step-specific logic
        handleStepLogic(currentStep);
    }
}

function handleStepLogic(step) {
    switch(step) {
        case 2:
            simulateDeviceDiscovery();
            break;
        case 3:
            generateDeviceConfigForm();
            break;
        case 4:
            generateDeviceSummary();
            break;
    }
}

function simulateDeviceDiscovery() {
    setTimeout(() => {
        const mockDevices = [
            { name: 'Smart LED Bulb E27', type: 'Light', signal: 'Strong' },
            { name: 'Wireless Motion Sensor', type: 'Sensor', signal: 'Good' },
            { name: 'Smart Thermostat Pro', type: 'Climate', signal: 'Strong' }
        ];
        
        const deviceList = document.getElementById('device-list');
        const foundDevices = document.getElementById('found-devices');
        
        deviceList.innerHTML = mockDevices.map((device, index) => `
            <div class="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer" onclick="selectFoundDevice(${index})">
                <div>
                    <h4 class="font-semibold text-gray-900">${device.name}</h4>
                    <p class="text-sm text-gray-600">${device.type} • Signal: ${device.signal}</p>
                </div>
                <input type="radio" name="device" value="${index}" class="text-blue-600">
            </div>
        `).join('');
        
        foundDevices.classList.remove('hidden');
        document.getElementById('continue-btn-2').disabled = false;
        
        // Hide connection animation
        document.getElementById('connection-animation').style.display = 'none';
    }, 3000);
}

function selectFoundDevice(index) {
    // Update radio button selection
    document.querySelectorAll('input[name="device"]').forEach((radio, i) => {
        radio.checked = i === index;
    });
}

function generateDeviceConfigForm() {
    const configContainer = document.getElementById('device-specific-config');
    
    const configs = {
        light: `
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Default Brightness</label>
                    <input type="range" min="0" max="100" value="75" class="w-full">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Color Temperature</label>
                    <select class="w-full px-4 py-3 border border-gray-300 rounded-lg">
                        <option>Warm White (2700K)</option>
                        <option>Soft White (3000K)</option>
                        <option>Bright White (4000K)</option>
                        <option>Daylight (5000K)</option>
                    </select>
                </div>
            </div>
        `,
        thermostat: `
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Default Temperature</label>
                    <input type="number" min="60" max="85" value="72" class="w-full px-4 py-3 border border-gray-300 rounded-lg">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Schedule Mode</label>
                    <select class="w-full px-4 py-3 border border-gray-300 rounded-lg">
                        <option>Energy Saver</option>
                        <option>Comfort</option>
                        <option>Custom</option>
                    </select>
                </div>
            </div>
        `,
        camera: `
            <div class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Recording Quality</label>
                    <select class="w-full px-4 py-3 border border-gray-300 rounded-lg">
                        <option>1080p HD</option>
                        <option>720p HD</option>
                        <option>480p SD</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Motion Detection</label>
                    <select class="w-full px-4 py-3 border border-gray-300 rounded-lg">
                        <option>High Sensitivity</option>
                        <option>Medium Sensitivity</option>
                        <option>Low Sensitivity</option>
                        <option>Disabled</option>
                    </select>
                </div>
            </div>
        `
    };
    
    configContainer.innerHTML = configs[selectedDeviceType] || '';
}

function generateDeviceSummary() {
    const form = document.getElementById('device-config-form');
    const formData = new FormData(form);
    const deviceName = document.getElementById('device-name').value;
    const deviceRoom = document.getElementById('device-room').value;
    
    const summary = document.getElementById('device-summary');
    summary.innerHTML = `
        <div class="flex justify-between">
            <span class="text-gray-600">Device Type:</span>
            <span class="font-medium">${selectedDeviceType}</span>
        </div>
        <div class="flex justify-between">
            <span class="text-gray-600">Name:</span>
            <span class="font-medium">${deviceName}</span>
        </div>
        <div class="flex justify-between">
            <span class="text-gray-600">Location:</span>
            <span class="font-medium">${deviceRoom}</span>
        </div>
        <div class="flex justify-between">
            <span class="text-gray-600">Status:</span>
            <span class="font-medium text-green-600">Connected</span>
        </div>
    `;
}

function resetSetup() {
    currentStep = 1;
    selectedDeviceType = null;
    
    // Hide all steps except first
    document.querySelectorAll('.setup-step').forEach((step, index) => {
        if (index === 0) {
            step.classList.remove('hidden');
        } else {
            step.classList.add('hidden');
        }
    });
    
    // Reset progress indicators
    document.querySelectorAll('.step-indicator').forEach((indicator, index) => {
        indicator.className = 'step-indicator step-inactive w-10 h-10 rounded-full flex items-center justify-center font-semibold';
        if (index === 0) {
            indicator.classList.add('step-active');
        }
    });
    
    // Reset progress bar
    document.getElementById('progress-bar').style.width = '25%';
    
    // Reset form
    document.getElementById('device-config-form').reset();
    document.querySelectorAll('.device-type-card').forEach(card => {
        card.classList.remove('device-type-selected');
    });
    document.getElementById('continue-btn-1').disabled = true;
}

// ===== ADMIN FUNCTIONALITY =====

function initializeAdminPage() {
    generateAdminUserTable();
    initializeAdminCharts();
    initializeAdminAnimations();
}

function initializeAdminAnimations() {
    // Animate metric cards
    anime({
        targets: '.metric-card',
        translateY: [30, 0],
        opacity: [0, 1],
        delay: anime.stagger(100),
        duration: 600,
        easing: 'easeOutQuad'
    });
}

function showAddUserModal() {
    document.getElementById('add-user-modal').classList.remove('hidden');
}

function hideAddUserModal() {
    document.getElementById('add-user-modal').classList.add('hidden');
}

function createUser() {
    showNotification('User created successfully!', 'success');
    hideAddUserModal();
}

function exportUsers() {
    showNotification('User data exported successfully!', 'success');
}

function editUser(email) {
    showNotification(`Editing user: ${email}`, 'info');
}

function deleteUser(email) {
    if (confirm(`Are you sure you want to delete user: ${email}?`)) {
        showNotification(`User ${email} deleted successfully`, 'success');
    }
}

function saveSettings() {
    showNotification('Settings saved successfully!', 'success');
}

function resetSettings() {
    showNotification('Settings reset to default values', 'info');
}

function toggleMaintenance(checkbox) {
    const status = checkbox.checked ? 'enabled' : 'disabled';
    showNotification(`Maintenance mode ${status}`, 'info');
}

function toggleRegistration(checkbox) {
    const status = checkbox.checked ? 'enabled' : 'disabled';
    showNotification(`User registration ${status}`, 'info');
}

function toggleGuestAccess(checkbox) {
    const status = checkbox.checked ? 'enabled' : 'disabled';
    showNotification(`Guest access ${status}`, 'info');
}

// ===== COMMON FUNCTIONALITY =====

function initializeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

function initializeScrollEffects() {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform translate-x-full transition-transform duration-300`;
    
    // Set color based on type
    const colors = {
        success: 'bg-green-500 text-white',
        error: 'bg-red-500 text-white',
        warning: 'bg-yellow-500 text-white',
        info: 'bg-blue-500 text-white'
    };
    
    notification.className += ` ${colors[type] || colors.info}`;
    notification.textContent = message;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animate out and remove
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function refreshDevices() {
    // Animate refresh button
    const btn = event.target;
    anime({
        targets: btn,
        rotate: '360deg',
        duration: 500,
        easing: 'easeInOutQuad'
    });
    
    // Simulate refresh
    setTimeout(() => {
        if (window.location.pathname.includes('dashboard.html')) {
            generateDashboardDevices();
            updateDashboardStats();
        } else {
            generateDeviceSimulator();
        }
        showNotification('Devices refreshed successfully', 'success');
    }, 500);
}

function startTour() {
    showNotification('Platform tour starting...', 'info');
    
    // Simulate tour by scrolling to different sections
    const sections = ['#home', '.feature-card', '.device-card'];
    let currentIndex = 0;
    
    function nextTourStep() {
        if (currentIndex < sections.length) {
            const element = document.querySelector(sections[currentIndex]);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Highlight element
                anime({
                    targets: element,
                    scale: [1, 1.05, 1],
                    duration: 1000,
                    easing: 'easeInOutQuad'
                });
            }
            currentIndex++;
            setTimeout(nextTourStep, 2000);
        } else {
            showNotification('Tour completed!', 'success');
        }
    }
    
    nextTourStep();
}

// ===== UTILITY FUNCTIONS =====

function animateCounter(elementId, targetValue, duration = 1000) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    anime({
        targets: { value: 0 },
        value: targetValue,
        duration: duration,
        easing: 'easeOutExpo',
        update: function(anim) {
            element.textContent = Math.round(anim.animations[0].currentValue).toLocaleString();
        }
    });
}

function getStatusColor(status) {
    switch(status) {
        case 'online': return 'bg-green-400';
        case 'offline': return 'bg-red-400';
        case 'idle': return 'bg-yellow-400';
        default: return 'bg-gray-400';
    }
}

function formatTime(date) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Handle window resize for charts
window.addEventListener('resize', () => {
    Object.values(charts).forEach(chart => {
        if (chart && chart.resize) {
            chart.resize();
        }
    });
});

// Export functions for global access
window.toggleDevice = toggleDevice;
window.updateDeviceValue = updateDeviceValue;
window.filterDevices = filterDevices;
window.executeScene = executeScene;
window.refreshDevices = refreshDevices;
window.startTour = startTour;
window.selectDeviceType = selectDeviceType;
window.nextStep = nextStep;
window.selectFoundDevice = selectFoundDevice;
window.updateTimeRange = updateTimeRange;
window.resetSetup = resetSetup;
window.nextRegStep = nextRegStep;
window.prevRegStep = prevRegStep;
window.showAddUserModal = showAddUserModal;
window.hideAddUserModal = hideAddUserModal;
window.createUser = createUser;
window.exportUsers = exportUsers;
window.editUser = editUser;
window.deleteUser = deleteUser;
window.saveSettings = saveSettings;
window.resetSettings = resetSettings;
window.toggleMaintenance = toggleMaintenance;
window.toggleRegistration = toggleRegistration;
window.toggleGuestAccess = toggleGuestAccess;
window.deployBot = deployBot;
window.botConfig = botConfig;