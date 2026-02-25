export const Helpers = {
  showToast: function(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    toastMessage.textContent = message;
    toast.className = `toast ${type} show`;
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  },
  
  showModal: function(modalId) {
    document.getElementById(modalId).style.display = 'flex';
  },
  
  hideModal: function(modalId) {
    document.getElementById(modalId).style.display = 'none';
  },
  
  setupTabSwitching: function() {
    document.querySelectorAll('.sidebar-menu a').forEach(tab => {
      tab.addEventListener('click', function(e) {
        e.preventDefault();
        const sidebar = this.closest('.sidebar-menu');
        sidebar.querySelectorAll('a').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        
        const mainContent = this.closest('.dashboard-content').querySelector('.main-content');
        mainContent.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        
        const tabId = this.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
      });
    });
  }
};
