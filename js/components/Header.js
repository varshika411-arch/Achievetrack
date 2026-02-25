export const Header = {
  render: function() {
    return `
      <header>
        <div class="container">
          <div class="header-content">
            <div class="logo">
              <i class="fas fa-trophy"></i>
              <span>AchieveTrack</span>
            </div>
            <nav>
              <ul>
                <li><a href="#" class="active" id="homeLink">Home</a></li>
                <li><a href="#features" id="featuresLink">Features</a></li>
                <li><a href="#about" id="aboutLink">About</a></li>
                <li><a href="#contact" id="contactLink">Contact</a></li>
              </ul>
            </nav>
            <div class="auth-buttons" id="authButtons">
              <button class="btn btn-outline" id="loginBtn">Login</button>
              <button class="btn btn-primary" id="registerBtn">Register</button>
            </div>
          </div>
        </div>
      </header>
    `;
  }
};
