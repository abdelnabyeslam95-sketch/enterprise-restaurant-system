// Web Audio API Synthesizer for high-quality audio notifications
function playChime(type = 'success') {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    if (type === 'success') {
      // Elegant high-pitched chime
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16); // G5
      osc.frequency.setValueAtTime(1046.50, ctx.currentTime + 0.24); // C6
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.6);
    } else if (type === 'alert') {
      // Catchy tri-tone notification alert
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, ctx.currentTime); // A4
      osc.frequency.setValueAtTime(554.37, ctx.currentTime + 0.1); // C#5
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.2); // E5
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.6);
    } else if (type === 'info') {
      // Soft single chime
      osc.type = 'sine';
      osc.frequency.setValueAtTime(659.25, ctx.currentTime); // E5
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.3);
    }
  } catch (e) {
    console.warn('Audio Context block or unsupported:', e);
  }
}

// Display elegant feedback notifications
function toast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  
  const div = document.createElement('div');
  let bgClass = 'text-bg-success';
  let icon = 'fa-check-circle';
  
  if (type === 'danger' || type === 'error') {
    bgClass = 'text-bg-danger';
    icon = 'fa-exclamation-triangle';
    playChime('info');
  } else if (type === 'warning') {
    bgClass = 'text-bg-warning text-dark';
    icon = 'fa-exclamation-circle';
    playChime('info');
  } else if (type === 'alert') {
    bgClass = 'text-bg-primary';
    icon = 'fa-bell';
    playChime('alert');
  } else {
    playChime('success');
  }
  
  div.className = `toast align-items-center ${bgClass} border-0 show mb-2 shadow-lg animate-toast`;
  div.style.borderRadius = '12px';
  div.innerHTML = `
    <div class="d-flex p-2 align-items-center">
      <div class="toast-body d-flex align-items-center gap-2 font-cairo">
        <i class="fa-solid ${icon} fs-5"></i>
        <span>${message}</span>
      </div>
      <button class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;
  
  container.appendChild(div);
  setTimeout(() => {
    div.classList.add('hide');
    setTimeout(() => div.remove(), 500);
  }, 4000);
}

// Router guards: Protect routes from unauthorized roles
function protect(role) {
  const user = JSON.parse(localStorage.getItem('currentUser'));
  if (!user || user.role !== role) {
    window.location.href = '../index.html';
  }
}

// User logout handler
function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = '../index.html';
}

// Listen to storage events for real-time data sync across browser tabs/windows
window.addEventListener('storage', (e) => {
  if (e.key === 'restaurant-store') {
    const updatedStore = JSON.parse(e.newValue);
    if (updatedStore) {
      // Sync properties of global Store
      Object.assign(Store, updatedStore);
      
      // Dispatch custom event to notify current page controllers to re-render
      window.dispatchEvent(new CustomEvent('store-updated'));
    }
  }
});
