function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.page-btn').forEach(b => b.classList.remove('active'));
  
  const target = document.getElementById('page-' + id);
  if (target) target.classList.add('active');
  
  const map = {
    start:'Start', signin:'Sign In', register:'Register', forgot:'Forgot Password',
    verify:'Email Verify', demo:'Demographics', home:'Home', inventory:'Inventory',
    chatbot:'AI Chatbot', content:'Content Creation', recipe:'Create Recipe',
    reel:'Create Reel', profile:'Profile', account:'Account Management',
    subscription:'Subscription', earnings:'Earnings'
  };
  
  document.querySelectorAll('.page-btn').forEach(b => {
    if (b.textContent.trim() === (map[id] || '')) b.classList.add('active');
  });
}

// Chip selection toggle
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', function() {
    if (!this.closest('.persona-card')) {
      this.classList.toggle('selected');
    }
  });
});

// Persona card single-select
document.querySelectorAll('.persona-card').forEach(card => {
  card.addEventListener('click', function() {
    document.querySelectorAll('.persona-card').forEach(c => c.classList.remove('selected'));
    this.classList.add('selected');
  });
});