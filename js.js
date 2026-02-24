  (function() {
    const toggleBtn = document.getElementById('themeToggle');
    const body = document.body;
    const icon = toggleBtn.querySelector('i');
    const textSpan = toggleBtn.querySelector('span');

    // check localStorage
    const savedTheme = localStorage.getItem('fawzyTheme');
    if (savedTheme === 'dark') {
      body.classList.add('dark-mode');
      icon.className = 'fas fa-sun';
      textSpan.innerText = 'Light';
    } else {
      icon.className = 'fas fa-moon';
      textSpan.innerText = 'Dark';
    }

    toggleBtn.addEventListener('click', () => {
      body.classList.toggle('dark-mode');
      const isDark = body.classList.contains('dark-mode');
      
      if (isDark) {
        icon.className = 'fas fa-sun';
        textSpan.innerText = 'Light';
        localStorage.setItem('fawzyTheme', 'dark');
      } else {
        icon.className = 'fas fa-moon';
        textSpan.innerText = 'Dark';
        localStorage.setItem('fawzyTheme', 'light');
      }
    });
  })();