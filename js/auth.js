document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  if (!loginForm) return;

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;

    // Search inside Store.users for matching credentials
    const user = Store.users.find(u => u.email === email && u.password === password && u.role === role);

    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      toast('تم تسجيل الدخول بنجاح! جاري تحويلك...', 'success');

      const submitBtn = loginForm.querySelector('.btn-main');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>جاري التحميل...';
      }

      setTimeout(() => {
        if (role === 'admin') location.href = 'admin/dashboard.html';
        else if (role === 'kitchen') location.href = 'kitchen/dashboard.html';
        else if (role === 'customer') location.href = 'customer/menu.html';
      }, 1200);

    } else {
      toast('بيانات الدخول غير صحيحة، يرجى التحقق من البريد الإلكتروني وكلمة المرور', 'danger');
    }
  });
});
