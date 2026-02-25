export const Modals = {
  render: function() {
    return `
      <!-- Login Modal -->
      <div class="modal" id="loginModal">
        <div class="modal-content">
          <span class="close-modal" id="closeLoginModal">&times;</span>
          <h2>Login to Your Account</h2>
          <form id="loginForm">
            <div class="form-group">
              <label>Email</label>
              <input type="email" id="loginEmail" class="form-control" placeholder="Enter your email" required>
            </div>
            <div class="form-group">
              <label>Password</label>
              <input type="password" id="loginPassword" class="form-control" placeholder="Enter your password" required>
            </div>
            <div class="form-group">
              <label>Login as:</label>
              <select id="userType" class="form-control">
                <option value="student">Student</option>
                <option value="admin">Administrator</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary" style="width: 100%;">Login</button>
          </form>
          <p style="text-align: center; margin-top: 1rem;">Don't have an account? <a href="#" id="showRegisterModal">Register here</a></p>
        </div>
      </div>

      <!-- Registration Modal -->
      <div class="modal" id="registerModal">
        <div class="modal-content">
          <span class="close-modal" id="closeRegisterModal">&times;</span>
          <h2>Create an Account</h2>
          <form id="registerForm">
            <div class="form-group">
              <label>Full Name</label>
              <input type="text" id="registerName" class="form-control" placeholder="Enter your full name" required>
            </div>
            <div class="form-group">
              <label>Email</label>
              <input type="email" id="registerEmail" class="form-control" placeholder="Enter your email" required>
            </div>
            <div class="form-group">
              <label>Password</label>
              <input type="password" id="registerPassword" class="form-control" placeholder="Create a password" required>
            </div>
            <div class="form-group">
              <label>Confirm Password</label>
              <input type="password" id="registerConfirmPassword" class="form-control" placeholder="Confirm your password" required>
            </div>
            <button type="submit" class="btn btn-primary" style="width: 100%;">Register</button>
          </form>
          <p style="text-align: center; margin-top: 1rem;">Already have an account? <a href="#" id="showLoginModal">Login here</a></p>
        </div>
      </div>
    `;
  }
};
