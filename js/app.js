import { Styles } from './styles/Styles.js';
import { Helpers } from './utils/helpers.js';
import { Header } from './components/Header.js';
import { Hero } from './components/Hero.js';
import { Features } from './components/Features.js';
import { Modals } from './components/Modals.js';
import { StudentDashboard } from './components/StudentDashboard.js';
import { AdminDashboard } from './components/AdminDashboard.js';
import { Footer } from './components/Footer.js';

// Initialize Styles
Styles.inject();

// State Management
const State = {
  isLoggedIn: false,
  userType: null, // 'student' or 'admin'
  userName: '',
};

// Main App Controller
const App = {
  init: function() {
    this.renderLanding();
    this.setupEventListeners();
  },

  renderLanding: function() {
    const appContainer = document.getElementById('app');
    appContainer.innerHTML = `
      ${Header.render()}
      <main id="mainContent">
        ${Hero.render()}
        ${Features.render()}
      </main>
      ${Footer.render()}
      ${Modals.render()}
      <div class="toast" id="toast">
        <i class="fas fa-check-circle"></i>
        <span id="toastMessage"></span>
      </div>
    `;
    this.setupLandingListeners();
  },

  renderDashboard: function() {
    const mainContent = document.getElementById('mainContent');
    if (State.userType === 'student') {
      mainContent.innerHTML = StudentDashboard.render(State.userName);
      this.setupStudentDashboardListeners();
    } else {
      mainContent.innerHTML = AdminDashboard.render(State.userName);
      this.setupAdminDashboardListeners();
    }
    Helpers.setupTabSwitching();
  },

  setupEventListeners: function() {
    // Global listeners
    document.addEventListener('click', (e) => {
      if (e.target.id === 'loginBtn') Helpers.showModal('loginModal');
      if (e.target.id === 'registerBtn') Helpers.showModal('registerModal');
      if (e.target.id === 'closeLoginModal') Helpers.hideModal('loginModal');
      if (e.target.id === 'closeRegisterModal') Helpers.hideModal('registerModal');
      if (e.target.id === 'showRegisterModal') {
        Helpers.hideModal('loginModal');
        Helpers.showModal('registerModal');
      }
      if (e.target.id === 'showLoginModal') {
        Helpers.hideModal('registerModal');
        Helpers.showModal('loginModal');
      }
    });
  },

  setupLandingListeners: function() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const type = document.getElementById('userType').value;
        
        State.isLoggedIn = true;
        State.userType = type;
        State.userName = email.split('@')[0];
        
        Helpers.hideModal('loginModal');
        Helpers.showToast(`Welcome back, ${State.userName}!`);
        
        // Update UI
        document.getElementById('heroSection').style.display = 'none';
        document.getElementById('features').style.display = 'none';
        document.getElementById('authButtons').innerHTML = `
          <span style="margin-right: 15px;">Hello, ${State.userName}</span>
        `;
        
        this.renderDashboard();
      });
    }

    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
      registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        Helpers.hideModal('registerModal');
        Helpers.showToast('Registration successful! Please login.');
        Helpers.showModal('loginModal');
      });
    }
  },

  setupStudentDashboardListeners: function() {
    const logoutBtn = document.getElementById('logoutBtnStudent');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        location.reload(); // Simple way to reset state for this demo
      });
    }

    const achievementForm = document.getElementById('achievementForm');
    if (achievementForm) {
      achievementForm.addEventListener('submit', (e) => {
        e.preventDefault();
        Helpers.showToast('Achievement submitted for verification!');
        achievementForm.reset();
      });
    }
  },

  setupAdminDashboardListeners: function() {
    const logoutBtn = document.getElementById('logoutBtnAdmin');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        location.reload();
      });
    }
  }
};

// Start the app
App.init();
