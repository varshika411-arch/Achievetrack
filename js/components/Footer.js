export const Footer = {
  render: function() {
    return `
      <footer>
        <div class="container">
          <div class="footer-content">
            <div>
              <div class="logo" style="margin-bottom: 1rem;">
                <i class="fas fa-trophy"></i>
                <span>AchieveTrack</span>
              </div>
              <p style="color: #adb5bd;">Empowering students to track, verify, and showcase their extracurricular achievements for a brighter future.</p>
            </div>
            <div>
              <h4>Quick Links</h4>
              <ul style="list-style: none; margin-top: 1rem; color: #adb5bd;">
                <li style="margin-bottom: 0.5rem;"><a href="#" style="color: inherit; text-decoration: none;">Home</a></li>
                <li style="margin-bottom: 0.5rem;"><a href="#" style="color: inherit; text-decoration: none;">Features</a></li>
                <li style="margin-bottom: 0.5rem;"><a href="#" style="color: inherit; text-decoration: none;">About Us</a></li>
                <li style="margin-bottom: 0.5rem;"><a href="#" style="color: inherit; text-decoration: none;">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact Us</h4>
              <ul style="list-style: none; margin-top: 1rem; color: #adb5bd;">
                <li style="margin-bottom: 0.5rem;"><i class="fas fa-envelope"></i> info@achievetrack.com</li>
                <li style="margin-bottom: 0.5rem;"><i class="fas fa-phone"></i> +1 (555) 123-4567</li>
                <li style="margin-bottom: 0.5rem;"><i class="fas fa-map-marker-alt"></i> 123 Education Way, Academic City</li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <p>&copy; 2023 AchieveTrack. All rights reserved.</p>
          </div>
        </div>
      </footer>
    `;
  }
};
