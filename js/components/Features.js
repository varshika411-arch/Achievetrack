export const Features = {
  render: function() {
    return `
      <section class="features" id="features">
        <div class="container">
          <div class="section-title">
            <h2>Platform Features</h2>
            <p>Discover how AchieveTrack helps students organize their achievements and build impressive profiles</p>
          </div>
          <div class="features-grid">
            <div class="feature-card">
              <div class="feature-icon"><i class="fas fa-user-graduate"></i></div>
              <h3>Student Module</h3>
              <p>Register, manage your profile, and submit achievements with ease. Track your progress and build your portfolio.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">
                <i class="fas fa-user-shield"></i>
              </div>
              <h3>Admin Module</h3>
              <p>Verify achievements, provide feedback, and generate detailed reports on student participation and accomplishments.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">
                <i class="fas fa-briefcase"></i>
              </div>
              <h3>Digital Portfolio</h3>
              <p>Create a stunning portfolio showcasing your achievements with multimedia support. Share with colleges and employers.</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">
                <i class="fas fa-bell"></i>
              </div>
              <h3>Notifications</h3>
              <p>Stay updated with alerts for new achievements, approvals, feedback, and custom reminders for deadlines.</p>
            </div>
          </div>
        </div>
      </section>
    `;
  }
};
