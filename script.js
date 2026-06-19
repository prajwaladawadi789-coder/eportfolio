// ============================================================
// script.js — CET138 ePortfolio — Prajwala Dawadi
// Complete JavaScript for ALL Pages
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
  
  // ========== BACK TO TOP BUTTON ==========
  const backBtn = document.getElementById('backToTop');
  if (backBtn) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 300) {
        backBtn.classList.add('show');
      } else {
        backBtn.classList.remove('show');
      }
    });
    backBtn.addEventListener('click', function(e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ========== SKILL BARS ANIMATION ==========
  var skillBars = document.querySelectorAll('.skill-fill');
  if (skillBars.length) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var bar = entry.target;
          var width = bar.style.width;
          bar.style.width = '0';
          setTimeout(function() { bar.style.width = width; }, 100);
          observer.unobserve(bar);
        }
      });
    }, { threshold: 0.5 });
    skillBars.forEach(function(bar) { observer.observe(bar); });
  }

  // ========== FLEXBOX DEMO (css.html) ==========
  var flexContainer = document.getElementById('flexContainer');
  if (flexContainer) {
    var flexRowBtn = document.getElementById('flexRowBtn');
    var flexColBtn = document.getElementById('flexColBtn');
    var flexCenterBtn = document.getElementById('flexCenterBtn');
    if (flexRowBtn) {
      flexRowBtn.addEventListener('click', function() {
        flexContainer.style.flexDirection = 'row';
        flexContainer.style.justifyContent = 'flex-start';
      });
    }
    if (flexColBtn) {
      flexColBtn.addEventListener('click', function() {
        flexContainer.style.flexDirection = 'column';
      });
    }
    if (flexCenterBtn) {
      flexCenterBtn.addEventListener('click', function() {
        flexContainer.style.flexDirection = 'row';
        flexContainer.style.justifyContent = 'center';
      });
    }
  }

  // ========== CSS GRID DEMO (css.html) ==========
  var gridContainer = document.getElementById('gridContainer');
  if (gridContainer) {
    var grid3ColBtn = document.getElementById('grid3ColBtn');
    var gridAutoFitBtn = document.getElementById('gridAutoFitBtn');
    if (grid3ColBtn) {
      grid3ColBtn.addEventListener('click', function() {
        gridContainer.style.gridTemplateColumns = 'repeat(3, 1fr)';
      });
    }
    if (gridAutoFitBtn) {
      gridAutoFitBtn.addEventListener('click', function() {
        gridContainer.style.gridTemplateColumns = 'repeat(auto-fit, minmax(150px, 1fr))';
      });
    }
  }

  // ========== ANIMATION TRIGGERS (css.html) ==========
  var bounceBox = document.getElementById('bounceAnim');
  if (bounceBox) {
    bounceBox.addEventListener('click', function() {
      this.style.animation = 'none';
      setTimeout(function(elm) { return function() { elm.style.animation = 'bounceAnim 0.5s ease'; }; }(this), 10);
    });
  }
  var pulseBox = document.getElementById('pulseAnim');
  if (pulseBox) {
    pulseBox.addEventListener('click', function() {
      this.style.animation = 'none';
      setTimeout(function(elm) { return function() { elm.style.animation = 'pulseAnim 0.5s ease'; }; }(this), 10);
    });
  }
  var spinBox = document.getElementById('spinAnim');
  if (spinBox) {
    spinBox.addEventListener('click', function() {
      this.style.animation = 'none';
      setTimeout(function(elm) { return function() { elm.style.animation = 'spinAnim 0.5s ease'; }; }(this), 10);
    });
  }

  // ========== BOOTSTRAP TOAST (bootstrap.html) ==========
  var toastBtn = document.getElementById('bootstrapToastBtn');
  if (toastBtn && typeof bootstrap !== 'undefined') {
    toastBtn.addEventListener('click', function() {
      var toastElement = document.getElementById('liveToast');
      if (toastElement) {
        var toast = new bootstrap.Toast(toastElement, { delay: 3000 });
        toast.show();
      }
    });
  }

  // ========== BOOTSTRAP TOOLTIP INITIALIZATION ==========
  if (typeof bootstrap !== 'undefined' && bootstrap.Tooltip) {
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
      return new bootstrap.Tooltip(tooltipTriggerEl);
    });
  }

  // ========== HTML5 CANVAS (html.html) ==========
  var canvas = document.getElementById('htmlCanvas');
  if (canvas) {
    var ctx = canvas.getContext('2d');
    canvas.width = 400;
    canvas.height = 200;
    function drawCanvas() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#a855f7';
      ctx.fillRect(20, 30, 100, 80);
      ctx.fillStyle = 'white';
      ctx.font = '10px monospace';
      ctx.fillText('fillRect()', 35, 75);
      ctx.beginPath();
      ctx.arc(200, 70, 45, 0, Math.PI * 2);
      ctx.fillStyle = '#d946ef';
      ctx.fill();
      ctx.fillStyle = 'white';
      ctx.fillText('arc()', 185, 75);
      ctx.beginPath();
      ctx.moveTo(310, 30);
      ctx.lineTo(380, 120);
      ctx.lineTo(240, 120);
      ctx.closePath();
      ctx.fillStyle = '#06b6d4';
      ctx.fill();
      ctx.fillStyle = 'white';
      ctx.fillText('polygon', 295, 85);
    }
    drawCanvas();
    var drawBtn = document.getElementById('drawCanvasBtn');
    var clearBtn = document.getElementById('clearCanvasBtn');
    if (drawBtn) {
      drawBtn.addEventListener('click', drawCanvas);
    }
    if (clearBtn) {
      clearBtn.addEventListener('click', function() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      });
    }
  }

  // ========== LOCALSTORAGE DEMO (html.html) ==========
  var noteTextarea = document.getElementById('htmlNote');
  var storageDisplay = document.getElementById('storageDisplay');
  if (noteTextarea && storageDisplay) {
    var savedNote = localStorage.getItem('htmlNote');
    if (savedNote) {
      noteTextarea.value = savedNote;
      storageDisplay.innerHTML = savedNote;
    }
    var saveBtn = document.getElementById('saveStorageBtn');
    var clearStorageBtn = document.getElementById('clearStorageBtn');
    if (saveBtn) {
      saveBtn.addEventListener('click', function() {
        var note = noteTextarea.value;
        localStorage.setItem('htmlNote', note);
        storageDisplay.innerHTML = note || '(empty)';
      });
    }
    if (clearStorageBtn) {
      clearStorageBtn.addEventListener('click', function() {
        localStorage.removeItem('htmlNote');
        noteTextarea.value = '';
        storageDisplay.innerHTML = 'No saved note';
      });
    }
  }

  // ========== HTML5 FORM VALIDATION ==========
  var htmlForm = document.getElementById('htmlForm');
  if (htmlForm) {
    htmlForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var email = document.getElementById('demoEmail');
      var resultDiv = document.getElementById('formResult');
      if (email && email.value) {
        resultDiv.innerHTML = '<div class="alert alert-success mt-3">✅ Form submitted! Email: ' + email.value + '</div>';
      } else if (resultDiv) {
        resultDiv.innerHTML = '<div class="alert alert-danger mt-3">❌ Please enter a valid email</div>';
      }
    });
  }

  // ========== TO-DO LIST (javascript.html) ==========
  var todos = JSON.parse(localStorage.getItem('todos')) || [];
  var todoContainer = document.getElementById('todoListContainer');
  
  function escapeHtml(str) {
    return str.replace(/[&<>]/g, function(m) {
      if (m === '&') return '&amp;';
      if (m === '<') return '&lt;';
      if (m === '>') return '&gt;';
      return m;
    });
  }
  
  function renderTodos() {
    if (!todoContainer) return;
    if (todos.length === 0) {
      todoContainer.innerHTML = '<p class="text-muted text-center py-3">✨ No tasks yet. Add one above!</p>';
      return;
    }
    var html = '';
    for (var i = 0; i < todos.length; i++) {
      html += '<div class="todo-item ' + (todos[i].completed ? 'completed' : '') + '">';
      html += '<input type="checkbox" class="todo-checkbox" data-index="' + i + '" ' + (todos[i].completed ? 'checked' : '') + '>';
      html += '<span class="todo-text">' + escapeHtml(todos[i].text) + '</span>';
      html += '<button class="delete-todo" data-index="' + i + '"><i class="fas fa-trash-alt"></i></button>';
      html += '</div>';
    }
    todoContainer.innerHTML = html;
    
    document.querySelectorAll('.todo-checkbox').forEach(function(cb) {
      cb.addEventListener('change', function() {
        var idx = parseInt(this.dataset.index);
        if (!isNaN(idx)) {
          todos[idx].completed = this.checked;
          localStorage.setItem('todos', JSON.stringify(todos));
          renderTodos();
        }
      });
    });
    
    document.querySelectorAll('.delete-todo').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var idx = parseInt(this.dataset.index);
        if (!isNaN(idx)) {
          todos.splice(idx, 1);
          localStorage.setItem('todos', JSON.stringify(todos));
          renderTodos();
        }
      });
    });
  }
  
  renderTodos();
  
  var addTodoBtn = document.getElementById('addTodoBtn');
  var todoInput = document.getElementById('todoInput');
  var clearTodosBtn = document.getElementById('clearTodosBtn');
  
  if (addTodoBtn && todoInput) {
    addTodoBtn.addEventListener('click', function() {
      if (todoInput.value.trim()) {
        todos.push({ text: todoInput.value.trim(), completed: false });
        localStorage.setItem('todos', JSON.stringify(todos));
        renderTodos();
        todoInput.value = '';
      }
    });
    todoInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') addTodoBtn.click();
    });
  }
  
  if (clearTodosBtn) {
    clearTodosBtn.addEventListener('click', function() {
      if (confirm('Delete all tasks?')) {
        todos = [];
        localStorage.setItem('todos', JSON.stringify(todos));
        renderTodos();
      }
    });
  }

  // ========== CALCULATOR (javascript.html) ==========
  var calculateBtn = document.getElementById('calculateBtn');
  if (calculateBtn) {
    calculateBtn.addEventListener('click', function() {
      var num1 = parseFloat(document.getElementById('calcNum1')?.value);
      var num2 = parseFloat(document.getElementById('calcNum2')?.value);
      var op = document.getElementById('calcOperation')?.value;
      var resultDiv = document.getElementById('calcResult');
      if (isNaN(num1) || isNaN(num2)) {
        if (resultDiv) resultDiv.innerHTML = '<span style="color: var(--rose);">⚠ Please enter valid numbers</span>';
        return;
      }
      var result;
      switch(op) {
        case 'add': result = num1 + num2; break;
        case 'subtract': result = num1 - num2; break;
        case 'multiply': result = num1 * num2; break;
        case 'divide': 
          if (num2 === 0) {
            if (resultDiv) resultDiv.innerHTML = '<span style="color: var(--rose);">⚠ Cannot divide by zero</span>';
            return;
          }
          result = num1 / num2;
          break;
        case 'power': result = Math.pow(num1, num2); break;
        case 'modulus': result = num1 % num2; break;
        default: result = 0;
      }
      if (resultDiv) resultDiv.innerHTML = '<span style="color: var(--emerald-light); font-weight: bold;">Result: ' + result.toFixed(2) + '</span>';
    });
  }

  // ========== FETCH API DEMO (javascript.html) ==========
  var fetchUserBtn = document.getElementById('fetchUserBtn');
  var fetchPostBtn = document.getElementById('fetchPostBtn');
  var apiResult = document.getElementById('apiResult');
  
  if (fetchUserBtn) {
    fetchUserBtn.addEventListener('click', async function() {
      if (apiResult) apiResult.innerHTML = '<div class="text-center"><i class="fas fa-spinner fa-spin"></i> Loading user data...</div>';
      try {
        var id = Math.floor(Math.random() * 10) + 1;
        var response = await fetch('https://jsonplaceholder.typicode.com/users/' + id);
        var user = await response.json();
        if (apiResult) {
          apiResult.innerHTML = '<div class="d-flex align-items-center gap-3 p-2">' +
            '<i class="fas fa-user-circle fa-3x" style="color: var(--purple);"></i>' +
            '<div><strong style="color: var(--purple-light);">' + user.name + '</strong><br>' +
            '<small style="color: var(--text-muted);">📧 ' + user.email + '</small><br>' +
            '<small style="color: var(--text-muted);">📞 ' + user.phone + '</small><br>' +
            '<small style="color: var(--text-muted);">🏢 ' + (user.company?.name || 'N/A') + '</small></div></div>';
        }
      } catch (error) {
        if (apiResult) apiResult.innerHTML = '<span style="color: var(--rose);">❌ Error fetching user data</span>';
      }
    });
  }
  
  if (fetchPostBtn) {
    fetchPostBtn.addEventListener('click', async function() {
      if (apiResult) apiResult.innerHTML = '<div class="text-center"><i class="fas fa-spinner fa-spin"></i> Loading post data...</div>';
      try {
        var id = Math.floor(Math.random() * 100) + 1;
        var response = await fetch('https://jsonplaceholder.typicode.com/posts/' + id);
        var post = await response.json();
        if (apiResult) {
          apiResult.innerHTML = '<div class="p-2">' +
            '<strong style="color: var(--purple-light);">📄 Post #' + post.id + '</strong><br>' +
            '<strong>Title:</strong> ' + post.title + '<br>' +
            '<strong>Body:</strong><br>' + post.body.substring(0, 150) + '...</div>';
        }
      } catch (error) {
        if (apiResult) apiResult.innerHTML = '<span style="color: var(--rose);">❌ Error fetching post data</span>';
      }
    });
  }

  // ========== LIVE CLOCK (javascript.html) ==========
  var clockElement = document.getElementById('liveClock');
  if (clockElement) {
    function updateClock() {
      var now = new Date();
      var hours = String(now.getHours()).padStart(2, '0');
      var minutes = String(now.getMinutes()).padStart(2, '0');
      var seconds = String(now.getSeconds()).padStart(2, '0');
      clockElement.textContent = hours + ':' + minutes + ':' + seconds;
    }
    updateClock();
    setInterval(updateClock, 1000);
  }

  // ========== COUNTDOWN TIMER (javascript.html) ==========
  var timerInterval = null;
  var startTimerBtn = document.getElementById('startTimerBtn');
  if (startTimerBtn) {
    startTimerBtn.addEventListener('click', function() {
      if (timerInterval) clearInterval(timerInterval);
      var minutes = parseInt(document.getElementById('timerMinutes')?.value) || 0;
      var seconds = parseInt(document.getElementById('timerSeconds')?.value) || 0;
      var totalSeconds = (minutes * 60) + seconds;
      var timerDisplay = document.getElementById('timerDisplay');
      if (totalSeconds <= 0) {
        if (timerDisplay) timerDisplay.innerHTML = '<span style="color: var(--rose);">Please enter valid time</span>';
        return;
      }
      timerInterval = setInterval(function() {
        if (totalSeconds <= 0) {
          clearInterval(timerInterval);
          if (timerDisplay) timerDisplay.innerHTML = '<span style="color: var(--emerald-light);">✨ Time is up! ✨</span>';
        } else {
          totalSeconds--;
          var mins = Math.floor(totalSeconds / 60);
          var secs = totalSeconds % 60;
          if (timerDisplay) {
            timerDisplay.innerHTML = '<span style="font-size: 1.2rem; font-family: monospace; color: var(--cyan-light);">' +
              String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0') + ' remaining</span>';
          }
        }
      }, 1000);
    });
  }
  
  var stopTimerBtn = document.getElementById('stopTimerBtn');
  if (stopTimerBtn) {
    stopTimerBtn.addEventListener('click', function() {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        var timerDisplay = document.getElementById('timerDisplay');
        if (timerDisplay) timerDisplay.innerHTML = '<span style="color: var(--amber-light);">Timer stopped</span>';
      }
    });
  }

  // ========== ES6+ ARRAY METHODS DEMO (javascript.html) ==========
  var numbers = [12, 5, 8, 130, 44, 23, 67, 3, 95, 41];
  
  var mapDemoBtn = document.getElementById('mapDemo');
  if (mapDemoBtn) {
    mapDemoBtn.addEventListener('click', function() {
      var result = numbers.map(function(n) { return n * 2; });
      var resultDiv = document.getElementById('mapResult');
      if (resultDiv) resultDiv.innerHTML = '<strong style="color: var(--cyan-light);">map() ×2:</strong><br>[' + result.join(', ') + ']';
    });
  }
  
  var filterDemoBtn = document.getElementById('filterDemo');
  if (filterDemoBtn) {
    filterDemoBtn.addEventListener('click', function() {
      var result = numbers.filter(function(n) { return n > 30; });
      var resultDiv = document.getElementById('filterResult');
      if (resultDiv) resultDiv.innerHTML = '<strong style="color: var(--emerald-light);">filter() (>30):</strong><br>[' + result.join(', ') + ']';
    });
  }
  
  var reduceDemoBtn = document.getElementById('reduceDemo');
  if (reduceDemoBtn) {
    reduceDemoBtn.addEventListener('click', function() {
      var result = numbers.reduce(function(acc, n) { return acc + n; }, 0);
      var resultDiv = document.getElementById('reduceResult');
      if (resultDiv) resultDiv.innerHTML = '<strong style="color: var(--amber-light);">reduce() sum:</strong><br>' + result;
    });
  }

  // ========== FORM VALIDATION WITH REGEX (javascript.html) ==========
  var validationForm = document.getElementById('validationForm');
  if (validationForm) {
    validationForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var name = document.getElementById('fullName');
      var email = document.getElementById('emailValidate');
      var phone = document.getElementById('phoneValidate');
      var nameError = document.getElementById('nameError');
      var emailError = document.getElementById('emailError');
      var phoneError = document.getElementById('phoneError');
      var validationResult = document.getElementById('validationResult');
      var isValid = true;
      
      var nameRegex = /^[A-Za-z\s]{2,}$/;
      if (!nameRegex.test(name.value)) {
        nameError.textContent = '⚠ Letters only, minimum 2 characters';
        name.classList.add('is-invalid');
        isValid = false;
      } else {
        nameError.textContent = '';
        name.classList.remove('is-invalid');
        name.classList.add('is-valid');
      }
      
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value)) {
        emailError.textContent = '⚠ Please enter a valid email address';
        email.classList.add('is-invalid');
        isValid = false;
      } else {
        emailError.textContent = '';
        email.classList.remove('is-invalid');
        email.classList.add('is-valid');
      }
      
      var phoneRegex = /^\d{3}-\d{3}-\d{4}$/;
      if (!phoneRegex.test(phone.value)) {
        phoneError.textContent = '⚠ Use format: XXX-XXX-XXXX';
        phone.classList.add('is-invalid');
        isValid = false;
      } else {
        phoneError.textContent = '';
        phone.classList.remove('is-invalid');
        phone.classList.add('is-valid');
      }
      
      if (isValid) {
        validationResult.innerHTML = '<div class="alert alert-success">✅ All fields valid!<br>Name: ' + name.value + '<br>Email: ' + email.value + '<br>Phone: ' + phone.value + '</div>';
      } else {
        validationResult.innerHTML = '<div class="alert alert-danger">❌ Please fix the errors above.</div>';
      }
    });
  }

  // ========== DARK MODE TOGGLE (javascript.html) ==========
  var darkModeBtn = document.getElementById('darkModeBtn');
  if (darkModeBtn) {
    var isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
      darkModeBtn.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
    }
    darkModeBtn.addEventListener('click', function() {
      document.body.classList.toggle('dark-mode');
      var isNowDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('darkMode', isNowDark);
      if (isNowDark) {
        darkModeBtn.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
      } else {
        darkModeBtn.innerHTML = '<i class="fas fa-moon"></i> Dark Mode';
      }
    });
  }

  // ========== RANGE SLIDER VALUE DISPLAY (html.html) ==========
  var rangeSlider = document.getElementById('demoRange');
  var rangeValue = document.getElementById('rangeValue');
  if (rangeSlider && rangeValue) {
    rangeSlider.addEventListener('input', function() {
      rangeValue.textContent = this.value;
    });
  }

}); // END OF DOMContentLoaded