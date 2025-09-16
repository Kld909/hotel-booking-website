/* Global Scripts for Grand Vista Hotel */
$(function () {
  // Set current year in footer
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Navbar solid on scroll
  const nav = document.querySelector('.navbar');
  function handleNavScroll() {
    if (!nav) return;
    if (window.scrollY > 10) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // Smooth scroll for internal anchors with navbar offset
  $(document).on('click', 'a[href^="#"]:not([data-bs-toggle])', function (e) {
    const targetId = this.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const navHeight = nav ? nav.getBoundingClientRect().height : 72;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });

  // Reveal on scroll for .reveal elements using IntersectionObserver
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -15% 0px', threshold: 0.05 });
    revealEls.forEach((el) => observer.observe(el));

    // Ensure elements already in viewport become visible on load/resize
    function revealIfInView() {
      const viewportBottom = window.scrollY + window.innerHeight * 0.98;
      revealEls.forEach((el) => {
        if (!el.classList.contains('visible')) {
          const rect = el.getBoundingClientRect();
          const elTop = rect.top + window.scrollY;
          if (elTop < viewportBottom) el.classList.add('visible');
        }
      });
    }
    window.addEventListener('load', revealIfInView);
    window.addEventListener('resize', revealIfInView);
  } else {
    // Fallback
    function handleReveal() {
      const viewportBottom = window.scrollY + window.innerHeight * 0.9;
      revealEls.forEach((el) => {
        if (!el.classList.contains('visible')) {
          const rect = el.getBoundingClientRect();
          const elTop = rect.top + window.scrollY;
          if (elTop < viewportBottom) el.classList.add('visible');
        }
      });
    }
    window.addEventListener('scroll', handleReveal, { passive: true });
    window.addEventListener('load', handleReveal);
    handleReveal();
  }

  // Booking form validation and modal
  const $bookingForm = $('#bookingForm');
  if ($bookingForm.length) {
    $bookingForm.on('submit', function (e) {
      e.preventDefault();
      const fullName = $('#fullName').val()?.toString().trim();
      const email = $('#email').val()?.toString().trim();
      const phone = $('#phone').val()?.toString().trim();
      const checkin = $('#checkin').val()?.toString().trim();
      const checkout = $('#checkout').val()?.toString().trim();
      const guests = $('#guests').val()?.toString().trim();

      if (!fullName || !email || !phone || !checkin || !checkout || !guests) {
        // Basic invalid feedback
        $(this).find(':input[required]').each(function () {
          if (!$(this).val()) {
            this.classList.add('is-invalid');
          } else {
            this.classList.remove('is-invalid');
          }
        });
        return;
      }

      // Clear invalid states
      $(this).find(':input').removeClass('is-invalid');

      // Show success modal
      const modalEl = document.getElementById('bookingSuccessModal');
      if (modalEl) {
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
      } else {
        alert('Booking submitted successfully!');
      }

      // Reset form
      this.reset();
    });

    // Remove invalid state on input
    $bookingForm.on('input change', ':input', function () {
      if ($(this).val()) this.classList.remove('is-invalid');
    });
  }

  // Contact form validation and alert
  const $contactForm = $('#contactForm');
  if ($contactForm.length) {
    $contactForm.on('submit', function (e) {
      e.preventDefault();
      const name = $('#contactName').val()?.toString().trim();
      const email = $('#contactEmail').val()?.toString().trim();
      const message = $('#contactMessage').val()?.toString().trim();

      if (!name || !email || !message) {
        $(this).find(':input[required]').each(function () {
          if (!$(this).val()) {
            this.classList.add('is-invalid');
          } else {
            this.classList.remove('is-invalid');
          }
        });
        return;
      }

      $(this).find(':input').removeClass('is-invalid');

      // Show Bootstrap alert
      const alertHtml = '<div class="alert alert-success alert-dismissible fade show" role="alert">' +
        'Message sent successfully!' +
        '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>' +
        '</div>';
      $('#contactAlert').html(alertHtml);

      // Reset form
      this.reset();
    });

    $contactForm.on('input change', ':input', function () {
      if ($(this).val()) this.classList.remove('is-invalid');
    });
  }

  // Auth: signup and login basic validation
  const $signupForm = $('#signupForm');
  if ($signupForm.length) {
    $signupForm.on('submit', function (e) {
      e.preventDefault();
      const fullName = $('#signupFullName').val()?.toString().trim();
      const email = $('#signupEmail').val()?.toString().trim();
      const password = $('#signupPassword').val()?.toString();
      const confirm = $('#signupConfirm').val()?.toString();

      let valid = true;
      if (!fullName) { $('#signupFullName')[0].classList.add('is-invalid'); valid = false; }
      if (!email) { $('#signupEmail')[0].classList.add('is-invalid'); valid = false; }
      if (!password || password.length < 6) { $('#signupPassword')[0].classList.add('is-invalid'); valid = false; }
      if (!confirm || confirm !== password) { $('#signupConfirm')[0].classList.add('is-invalid'); valid = false; }

      if (!valid) return;

      $(this).find(':input').removeClass('is-invalid');
      // Simulate account creation and set user session
      try {
        localStorage.setItem('bg_user_full_name', fullName || 'Guest');
      } catch (err) {}
      alert('Account created! (frontend only)');
      this.reset();
      window.location.href = 'index.html';
    });
    $signupForm.on('input change', ':input', function () {
      if ($(this).val()) this.classList.remove('is-invalid');
    });
  }

  const $loginForm = $('#loginForm');
  if ($loginForm.length) {
    $loginForm.on('submit', function (e) {
      e.preventDefault();
      const email = $('#loginEmail').val()?.toString().trim();
      const password = $('#loginPassword').val()?.toString();

      let valid = true;
      if (!email) { $('#loginEmail')[0].classList.add('is-invalid'); valid = false; }
      if (!password) { $('#loginPassword')[0].classList.add('is-invalid'); valid = false; }
      if (!valid) return;

      $(this).find(':input').removeClass('is-invalid');
      // Simulate retrieving a display name from email
      let derivedName = email ? email.split('@')[0] : 'Guest';
      derivedName = derivedName.replace(/[._-]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      try {
        localStorage.setItem('bg_user_full_name', derivedName);
      } catch (err) {}
      alert('Logged in! (frontend only)');
      window.location.href = 'index.html';
    });
    $loginForm.on('input change', ':input', function () {
      if ($(this).val()) this.classList.remove('is-invalid');
    });
  }

  // Navbar: render user name or auth buttons, with logout support
  function renderNavbarAuthState() {
    const storedName = (() => {
      try { return localStorage.getItem('bg_user_full_name'); } catch (_) { return null; }
    })();
    const isLoggedIn = !!(storedName && storedName.trim());

    // Desktop button container
    const desktopContainer = document.querySelector('.navbar .d-lg-flex.ms-lg-3');
    // Mobile items (inside collapsed ul)
    const mobileLoginItem = document.querySelector('.navbar .nav-item.d-lg-none a[href="login.html"]')?.closest('.nav-item');
    const mobileSignupItem = document.querySelector('.navbar .nav-item.d-lg-none a[href="signup.html"]')?.closest('.nav-item');

    if (!desktopContainer) return; // if markup differs on a page, bail gracefully

    if (isLoggedIn) {
      const displayName = storedName;
      // Replace desktop buttons with dropdown-like button
      desktopContainer.innerHTML = '' +
        '<div class="dropdown">' +
        '  <button class="btn btn-outline-light rounded-pill dropdown-toggle" type="button" id="userMenu" data-bs-toggle="dropdown" aria-expanded="false">' +
        '    <i class="bi bi-person-circle me-1"></i>' + (displayName || 'User') +
        '  </button>' +
        '  <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="userMenu">' +
        '    <li><h6 class="dropdown-header">Signed in as</h6></li>' +
        '    <li><span class="dropdown-item-text fw-semibold">' + (displayName || '') + '</span></li>' +
        '    <li><hr class="dropdown-divider"></li>' +
        '    <li><a class="dropdown-item" href="#" id="bgLogoutBtn"><i class="bi bi-box-arrow-right me-2"></i>Logout</a></li>' +
        '  </ul>' +
        '</div>';

      // Hide mobile login/signup and insert a stacked name + logout
      if (mobileLoginItem) mobileLoginItem.style.display = 'none';
      if (mobileSignupItem) mobileSignupItem.style.display = 'none';

      // Insert after the last nav item inside the same <ul>
      const navList = desktopContainer.previousElementSibling; // the <ul>
      if (navList && navList.tagName === 'UL') {
        // Ensure there is a mobile-only user block
        let mobileUserBlock = navList.querySelector('.nav-item.bg-mobile-user');
        if (!mobileUserBlock) {
          mobileUserBlock = document.createElement('li');
          mobileUserBlock.className = 'nav-item d-lg-none mt-2 bg-mobile-user';
          mobileUserBlock.innerHTML = '' +
            '<div class="d-grid gap-2">' +
            '  <span class="btn btn-outline-light disabled rounded-pill text-start"><i class="bi bi-person-circle me-2"></i>' + (displayName || 'User') + '</span>' +
            '  <button class="btn btn-outline-light rounded-pill" id="bgLogoutBtnMobile">Logout</button>' +
            '</div>';
          navList.appendChild(mobileUserBlock);
        } else {
          mobileUserBlock.querySelector('span').innerHTML = '<i class="bi bi-person-circle me-2"></i>' + (displayName || 'User');
        }
      }
    } else {
      // Render desktop login/signup buttons
      desktopContainer.innerHTML = '' +
        '<a class="btn btn-outline-light rounded-pill" href="login.html">Login</a>' +
        '<a class="btn btn-accent rounded-pill" href="signup.html">Sign Up</a>';

      // Show mobile login/signup, remove any mobile user block
      if (mobileLoginItem) mobileLoginItem.style.display = '';
      if (mobileSignupItem) mobileSignupItem.style.display = '';
      const navList = desktopContainer.previousElementSibling; // the <ul>
      const mobileUserBlock = navList ? navList.querySelector('.nav-item.bg-mobile-user') : null;
      if (mobileUserBlock) mobileUserBlock.remove();
    }

    // Bind logout actions
    const logoutBtn = document.getElementById('bgLogoutBtn');
    const logoutBtnMobile = document.getElementById('bgLogoutBtnMobile');
    function handleLogout(e) {
      e.preventDefault();
      try { localStorage.removeItem('bg_user_full_name'); } catch (_) {}
      renderNavbarAuthState();
    }
    if (logoutBtn) logoutBtn.addEventListener('click', handleLogout);
    if (logoutBtnMobile) logoutBtnMobile.addEventListener('click', handleLogout);
  }

  // Run once on load
  renderNavbarAuthState();
});
