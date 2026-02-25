export const AdminDashboard = {
  render: function(adminName) {
    return `
      <section class="dashboard" id="adminDashboard">
        <div class="container">
          <div class="dashboard-header">
            <h2>Admin Panel: ${adminName}</h2>
            <button class="btn btn-danger" id="logoutBtnAdmin">Logout</button>
          </div>
          <div class="dashboard-content">
            <div class="sidebar">
              <ul class="sidebar-menu">
                <li><a href="#" class="active" data-tab="adminOverview"><i class="fas fa-chart-line"></i> Overview</a></li>
                <li><a href="#" data-tab="verifyAchievements"><i class="fas fa-check-circle"></i> Verify Submissions</a></li>
                <li><a href="#" data-tab="manageStudents"><i class="fas fa-users"></i> Students</a></li>
                <li><a href="#" data-tab="systemReports"><i class="fas fa-file-alt"></i> Reports</a></li>
                <li><a href="#" data-tab="adminNotifications"><i class="fas fa-bell"></i> Notifications</a></li>
              </ul>
            </div>
            <div class="main-content">
              <!-- Overview -->
              <div class="tab-content active" id="adminOverview">
                <h3>System Overview</h3>
                <div class="stats-grid">
                  <div class="stat-card">
                    <div class="stat-number">156</div>
                    <div class="stat-label">Total Students</div>
                  </div>
                  <div class="stat-card">
                    <div class="stat-number">42</div>
                    <div class="stat-label">Pending Verifications</div>
                  </div>
                  <div class="stat-card">
                    <div class="stat-number">89%</div>
                    <div class="stat-label">Approval Rate</div>
                  </div>
                </div>
                <h4>Recent Submissions</h4>
                <div class="achievement-card">
                  <div>
                    <strong>John Doe - National Math Olympiad</strong>
                    <p style="font-size: 0.9rem; color: var(--gray);">Submitted 15 mins ago</p>
                  </div>
                  <button class="btn btn-primary btn-sm">Review</button>
                </div>
              </div>

              <!-- Verify Achievements -->
              <div class="tab-content" id="verifyAchievements">
                <h3>Pending Verifications</h3>
                <div class="achievement-card">
                  <div style="flex: 1;">
                    <strong>Jane Smith - Community Service Award</strong>
                    <p style="font-size: 0.9rem; color: var(--gray);">Student: Jane Smith | Category: Community | Date: June 12, 2023</p>
                    <p style="margin-top: 10px;">Volunteer work at the local animal shelter for 50+ hours.</p>
                  </div>
                  <div style="display: flex; gap: 10px;">
                    <button class="btn btn-primary">Approve</button>
                    <button class="btn btn-danger">Reject</button>
                  </div>
                </div>
              </div>

              <!-- Manage Students -->
              <div class="tab-content" id="manageStudents">
                <h3>Student Directory</h3>
                <table class="form-control" style="border-collapse: collapse; margin-top: 1rem;">
                  <thead>
                    <tr style="background: var(--light-gray); text-align: left;">
                      <th style="padding: 10px;">Name</th>
                      <th style="padding: 10px;">Email</th>
                      <th style="padding: 10px;">Achievements</th>
                      <th style="padding: 10px;">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style="padding: 10px; border-bottom: 1px solid var(--light-gray);">John Doe</td>
                      <td style="padding: 10px; border-bottom: 1px solid var(--light-gray);">john@example.com</td>
                      <td style="padding: 10px; border-bottom: 1px solid var(--light-gray);">15</td>
                      <td style="padding: 10px; border-bottom: 1px solid var(--light-gray);"><button class="btn btn-warning btn-sm">View Profile</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <!-- Reports -->
              <div class="tab-content" id="systemReports">
                <h3>System Reports</h3>
                <div class="stats-grid">
                  <div class="stat-card" style="text-align: left;">
                    <h4>Participation by Category</h4>
                    <ul style="list-style: none; margin-top: 10px;">
                      <li>Academic: 45%</li>
                      <li>Sports: 25%</li>
                      <li>Arts: 15%</li>
                      <li>Community: 10%</li>
                      <li>Leadership: 5%</li>
                    </ul>
                  </div>
                </div>
                <button class="btn btn-primary">Download Full PDF Report</button>
              </div>

              <!-- Notifications -->
              <div class="tab-content" id="adminNotifications">
                <h3>Admin Notifications</h3>
                <div class="notification-item unread">
                  <strong>New Submission!</strong>
                  <p>A new achievement "National Math Olympiad" has been submitted by John Doe.</p>
                  <small>15 mins ago</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }
};
