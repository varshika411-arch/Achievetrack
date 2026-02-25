export const Styles = {
  colors: {
    primary: '#4361ee',
    secondary: '#3f37c9',
    success: '#4cc9f0',
    light: '#f8f9fa',
    dark: '#212529',
    danger: '#e63946',
    warning: '#fca311',
    info: '#4895ef',
    gray: '#6c757d',
    lightGray: '#e9ecef',
  },
  inject: function() {
    const styleTag = document.createElement('style');
    styleTag.textContent = `
      :root {
        --primary: ${this.colors.primary};
        --secondary: ${this.colors.secondary};
        --success: ${this.colors.success};
        --light: ${this.colors.light};
        --dark: ${this.colors.dark};
        --danger: ${this.colors.danger};
        --warning: ${this.colors.warning};
        --info: ${this.colors.info};
        --gray: ${this.colors.gray};
        --light-gray: ${this.colors.lightGray};
      }
      
      * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
      body { background-color: #f5f7fb; color: var(--dark); line-height: 1.6; transition: all 0.3s ease; }
      .container { width: 90%; max-width: 1200px; margin: 0 auto; padding: 0 15px; }
      
      header { background: linear-gradient(135deg, var(--primary), var(--secondary)); color: white; padding: 1rem 0; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1); position: sticky; top: 0; z-index: 1000; }
      .header-content { display: flex; justify-content: space-between; align-items: center; }
      .logo { display: flex; align-items: center; gap: 10px; font-size: 1.5rem; font-weight: 700; }
      nav ul { display: flex; list-style: none; gap: 20px; }
      nav a { color: white; text-decoration: none; padding: 5px 10px; border-radius: 4px; transition: background 0.3s; }
      nav a:hover, nav a.active { background: rgba(255, 255, 255, 0.2); }
      .auth-buttons { display: flex; gap: 10px; }
      
      .btn { padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; font-weight: 600; transition: all 0.3s; text-decoration: none; display: inline-block; text-align: center; }
      .btn-primary { background: var(--success); color: white; }
      .btn-outline { background: transparent; border: 1px solid white; color: white; }
      .btn-danger { background: var(--danger); color: white; }
      .btn-warning { background: var(--warning); color: white; }
      
      .modal { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.5); z-index: 2000; justify-content: center; align-items: center; }
      .modal-content { background: white; border-radius: 8px; width: 90%; max-width: 500px; padding: 2rem; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2); position: relative; animation: modalFadeIn 0.3s; }
      @keyframes modalFadeIn { from { opacity: 0; transform: translateY(-50px); } to { opacity: 1; transform: translateY(0); } }
      .close-modal { position: absolute; top: 15px; right: 15px; font-size: 1.5rem; cursor: pointer; color: var(--gray); }
      
      .hero { padding: 4rem 0; text-align: center; background: linear-gradient(rgba(67, 97, 238, 0.9), rgba(63, 55, 201, 0.9)), url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1350&q=80'); background-size: cover; background-position: center; color: white; }
      .hero h1 { font-size: 2.5rem; margin-bottom: 1rem; }
      .hero p { font-size: 1.2rem; max-width: 700px; margin: 0 auto 2rem; }
      .hero-buttons { display: flex; justify-content: center; gap: 15px; margin-top: 2rem; }
      
      .features { padding: 4rem 0; }
      .section-title { text-align: center; margin-bottom: 3rem; }
      .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; }
      .feature-card { background: white; border-radius: 8px; padding: 2rem; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05); transition: transform 0.3s; }
      .feature-card:hover { transform: translateY(-5px); }
      .feature-icon { font-size: 2.5rem; color: var(--primary); margin-bottom: 1rem; }
      
      .dashboard { display: none; padding: 2rem 0; }
      .dashboard-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
      .dashboard-content { display: grid; grid-template-columns: 250px 1fr; gap: 30px; }
      .sidebar { background: white; border-radius: 8px; padding: 1.5rem; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05); height: fit-content; }
      .sidebar-menu { list-style: none; }
      .sidebar-menu a { display: flex; align-items: center; gap: 10px; padding: 10px; color: var(--dark); text-decoration: none; border-radius: 4px; transition: background 0.3s; }
      .sidebar-menu a:hover, .sidebar-menu a.active { background: var(--light-gray); color: var(--primary); }
      .main-content { background: white; border-radius: 8px; padding: 2rem; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05); min-height: 500px; }
      .tab-content { display: none; }
      .tab-content.active { display: block; animation: fadeIn 0.5s; }
      @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      
      .achievement-card { border: 1px solid var(--light-gray); border-radius: 8px; padding: 1.5rem; margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: center; transition: transform 0.3s; }
      .status { padding: 5px 10px; border-radius: 20px; font-size: 0.8rem; font-weight: 600; }
      .status-pending { background: #fff3cd; color: #856404; }
      .status-approved { background: #d1edff; color: #0c5460; }
      
      .form-group { margin-bottom: 1.5rem; }
      .form-control { width: 100%; padding: 10px; border: 1px solid var(--light-gray); border-radius: 4px; font-size: 1rem; }
      
      .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 2rem; }
      .stat-card { background: white; border-radius: 8px; padding: 1.5rem; text-align: center; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05); }
      .stat-number { font-size: 2rem; font-weight: 700; color: var(--primary); }
      
      .portfolio-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px; }
      .portfolio-item { border-radius: 8px; overflow: hidden; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1); position: relative; }
      .portfolio-item img { width: 100%; height: 200px; object-fit: cover; }
      .portfolio-overlay { position: absolute; bottom: 0; left: 0; right: 0; background: rgba(0, 0, 0, 0.7); color: white; padding: 1rem; transform: translateY(100%); transition: transform 0.3s; }
      .portfolio-item:hover .portfolio-overlay { transform: translateY(0); }
      
      .notification-item { border-left: 4px solid var(--info); padding: 1rem; background: white; margin-bottom: 1rem; border-radius: 4px; box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05); }
      .notification-item.unread { border-left-color: var(--primary); background: #f0f8ff; }
      
      footer { background: var(--dark); color: white; padding: 3rem 0 1rem; margin-top: 4rem; }
      .footer-content { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 30px; margin-bottom: 2rem; }
      .footer-bottom { text-align: center; padding-top: 1rem; border-top: 1px solid #495057; color: #adb5bd; font-size: 0.9rem; }
      
      .toast { position: fixed; bottom: 20px; right: 20px; background: var(--dark); color: white; padding: 1rem 1.5rem; border-radius: 4px; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2); z-index: 3000; display: flex; align-items: center; gap: 10px; transform: translateX(150%); transition: transform 0.3s; }
      .toast.show { transform: translateX(0); }
      .toast.success { background: var(--success); }
    `;
    document.head.appendChild(styleTag);
  }
};
