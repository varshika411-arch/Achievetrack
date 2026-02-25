export const StudentDashboard = {
  render: function(userName) {
    return `
      <section class="dashboard" id="studentDashboard">
        <div class="container">
          <div class="dashboard-header">
            <h2>Welcome, ${userName}</h2>
            <button class="btn btn-danger" id="logoutBtnStudent">Logout</button>
          </div>
          <div class="dashboard-content">
            <div class="sidebar">
              <ul class="sidebar-menu">
                <li><a href="#" class="active" data-tab="studentOverview"><i class="fas fa-home"></i> Overview</a></li>
                <li><a href="#" data-tab="submitAchievement"><i class="fas fa-plus-circle"></i> Submit Achievement</a></li>
                <li><a href="#" data-tab="myAchievements"><i class="fas fa-award"></i> My Achievements</a></li>
                <li><a href="#" data-tab="myPortfolio"><i class="fas fa-id-card"></i> My Portfolio</a></li>
                <li><a href="#" data-tab="studentNotifications"><i class="fas fa-bell"></i> Notifications</a></li>
              </ul>
            </div>
            <div class="main-content">
              <!-- Overview -->
              <div class="tab-content active" id="studentOverview">
                <h3>Dashboard Overview</h3>
                <div class="stats-grid">
                  <div class="stat-card">
                    <div class="stat-number">12</div>
                    <div class="stat-label">Total Achievements</div>
                  </div>
                  <div class="stat-card">
                    <div class="stat-number">8</div>
                    <div class="stat-label">Verified</div>
                  </div>
                  <div class="stat-card">
                    <div class="stat-number">4</div>
                    <div class="stat-label">Pending</div>
                  </div>
                </div>
                <h4>Recent Activity</h4>
                <div class="achievement-card">
                  <div>
                    <strong>Regional Science Fair - 1st Place</strong>
                    <p style="font-size: 0.9rem; color: var(--gray);">Submitted on May 15, 2023</p>
                  </div>
                  <span class="status status-approved">Approved</span>
                </div>
              </div>

              <!-- Submit Achievement -->
              <div class="tab-content" id="submitAchievement">
                <h3>Submit New Achievement</h3>
                <form id="achievementForm">
                  <div class="form-group">
                    <label>Achievement Title</label>
                    <input type="text" id="achTitle" class="form-control" placeholder="e.g., Regional Debate Competition" required>
                  </div>
                  <div class="form-group">
                    <label>Category</label>
                    <select id="achCategory" class="form-control">
                      <option value="academic">Academic</option>
                      <option value="sports">Sports</option>
                      <option value="arts">Arts</option>
                      <option value="community">Community Service</option>
                      <option value="leadership">Leadership</option>
                    </select>
                  </div>
                  <div class="form-group">
                    <label>Description</label>
                    <textarea id="achDescription" class="form-control" rows="4" placeholder="Describe your achievement..."></textarea>
                  </div>
                  <div class="form-group">
                    <label>Evidence (Upload Image/PDF)</label>
                    <input type="file" id="achEvidence" class="form-control">
                  </div>
                  <button type="submit" class="btn btn-primary">Submit for Verification</button>
                </form>
              </div>

              <!-- My Achievements -->
              <div class="tab-content" id="myAchievements">
                <h3>My Achievements</h3>
                <div id="achievementsList">
                  <div class="achievement-card">
                    <div>
                      <strong>Regional Science Fair - 1st Place</strong>
                      <p style="font-size: 0.9rem; color: var(--gray);">Category: Academic | Date: May 15, 2023</p>
                    </div>
                    <span class="status status-approved">Approved</span>
                  </div>
                  <div class="achievement-card">
                    <div>
                      <strong>Varsity Basketball Captain</strong>
                      <p style="font-size: 0.9rem; color: var(--gray);">Category: Sports | Date: June 10, 2023</p>
                    </div>
                    <span class="status status-pending">Pending</span>
                  </div>
                </div>
              </div>

              <!-- Portfolio -->
              <div class="tab-content" id="myPortfolio">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                  <h3>My Digital Portfolio</h3>
                  <button class="btn btn-primary"><i class="fas fa-share-alt"></i> Share Portfolio</button>
                </div>
                <div class="portfolio-grid">
                  <div class="portfolio-item">
                    <img src="https://picsum.photos/seed/science/400/300" alt="Achievement" referrerPolicy="no-referrer">
                    <div class="portfolio-overlay">
                      <h4>Science Fair 1st Place</h4>
                      <p>Academic Excellence</p>
                    </div>
                  </div>
                  <div class="portfolio-item">
                    <img src="https://picsum.photos/seed/sports/400/300" alt="Achievement" referrerPolicy="no-referrer">
                    <div class="portfolio-overlay">
                      <h4>Basketball Captain</h4>
                      <p>Leadership & Sports</p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Notifications -->
              <div class="tab-content" id="studentNotifications">
                <h3>Notifications</h3>
                <div class="notification-item unread">
                  <strong>Achievement Approved!</strong>
                  <p>Your submission "Regional Science Fair" has been verified by the administrator.</p>
                  <small>2 hours ago</small>
                </div>
                <div class="notification-item">
                  <strong>New Feedback Received</strong>
                  <p>Admin left a comment on your "Varsity Basketball" submission.</p>
                  <small>1 day ago</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }
};
