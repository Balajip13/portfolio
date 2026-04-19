
'use strict';
/* UTILITY */
function showPage(pageId) {
  document.querySelectorAll('.page-section').forEach(function(section) {
    section.classList.remove('active');
  });
  document.querySelectorAll('.nav-link').forEach(function(link) {
    link.classList.remove('active');
    link.removeAttribute('aria-current');
  });
  var targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.add('active');
  }
  var targetNav = document.querySelector('[data-page="' + pageId + '"]');
  if (targetNav) {
    targetNav.classList.add('active');
    targetNav.setAttribute('aria-current', 'page');
  }
  if (pageId === 'resume') {
    setTimeout(animateSkillBars, 300);
  }
}
/* NAV */
document.querySelectorAll('.nav-link').forEach(function(link) {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    showPage(link.getAttribute('data-page'));
  });
});
/* NAV */
document.querySelectorAll('.buttons [data-target]').forEach(function(btn) {
  btn.addEventListener('click', function() {
    showPage(btn.getAttribute('data-target'));
  });
});

/* PORTFOLIO */
document.querySelectorAll('.filter-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.filter-btn').forEach(function(b) {
      b.classList.remove('active');
    });
    btn.classList.add('active');
    var filter = btn.getAttribute('data-filter');
    document.querySelectorAll('.portfolio-item').forEach(function(item) {
      var match = filter === 'all' || item.getAttribute('data-category') === filter;
      item.style.display = match ? '' : 'none';
    });
  });
});
/* CONTACT FORM */
var contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    sendMessage();
  });
}
function sendMessage() {
  var nameEl    = document.getElementById('name');
  var emailEl   = document.getElementById('email');
  var messageEl = document.getElementById('message');
  var errorEl   = document.getElementById('form-error');
  var name    = nameEl    ? nameEl.value.trim()    : '';
  var email   = emailEl   ? emailEl.value.trim()   : '';
  var message = messageEl ? messageEl.value.trim() : '';
  if (errorEl) errorEl.textContent = '';
  if (!name || !email || !message) {
    if (errorEl) errorEl.textContent = 'Please fill in all required fields (Name, Email, Message).';
    return;
  }
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    if (errorEl) errorEl.textContent = 'Please enter a valid email address.';
    emailEl.focus();
    return;
  }
  window.location.href = 'thank.html';
}
/* SKILL BARS */
function animateSkillBars() {
  var skillFills       = document.querySelectorAll('.skill-fill');
  var skillPercentages = document.querySelectorAll('.skill-percentage');
  skillFills.forEach(function(fill) {
    fill.style.width = '0%';
    fill.classList.remove('animate');
  });
  skillPercentages.forEach(function(pct) {
    pct.classList.remove('show');
    pct.style.right = '0px';
  });
  skillFills.forEach(function(fill, index) {
    var targetWidth = fill.getAttribute('data-width');
    var pct         = skillPercentages[index];
    setTimeout(function() {
      fill.style.width = targetWidth;
      fill.classList.add('animate');
      setTimeout(function() {
        if (!pct) return;
        pct.classList.add('show');
        var pctValue      = parseInt(targetWidth, 10);
        var barContainer  = fill.parentElement;
        var barWidth      = barContainer.offsetWidth;
        var rightPosition = Math.max(0, barWidth - (barWidth * pctValue / 100) - 8);
        pct.style.right   = rightPosition + 'px';
      }, 1500);
    }, index * 300);
  });
}
/* CUSTOM SCROLLBAR */
function setupCustomScrollbar(containerId, barId, thumbId) {
  var container = document.getElementById(containerId);
  var bar       = document.getElementById(barId);
  var thumb     = document.getElementById(thumbId);
  if (!container || !bar || !thumb) {
    return;
  }
  function updateThumb() {
    var containerWidth = container.scrollWidth;
    var visibleWidth   = container.clientWidth;
    var scrollLeft     = container.scrollLeft;
    if (containerWidth <= visibleWidth) {
      bar.style.display = 'none';
      return;
    }
    bar.style.display = 'block';
    var maxScroll   = containerWidth - visibleWidth;
    var scrollRatio = maxScroll > 0 ? scrollLeft / maxScroll : 0;
    var barWidth    = bar.clientWidth;
    var thumbWidth  = thumb.clientWidth;
    var maxMove     = barWidth - thumbWidth;
    if (maxMove > 0) {
      thumb.style.left = (scrollRatio * maxMove) + 'px';
    }
  }
  container.addEventListener('scroll', updateThumb);
  bar.addEventListener('click', function(e) {
    if (e.target === thumb) return;
    var rect        = bar.getBoundingClientRect();
    var clickX      = e.clientX - rect.left;
    var barWidth    = bar.clientWidth;
    var thumbWidth  = thumb.clientWidth;
    var maxMove     = barWidth - thumbWidth;
    var clickRatio  = Math.max(0, Math.min(1, (clickX - thumbWidth / 2) / maxMove));
    var maxScroll   = container.scrollWidth - container.clientWidth;
    if (maxScroll > 0) {
      container.scrollLeft = clickRatio * maxScroll;
    }
  });
  var isDragging = false;
  var startX, startLeft;
  thumb.addEventListener('mousedown', function(e) {
    isDragging            = true;
    startX                = e.clientX;
    startLeft             = parseInt(window.getComputedStyle(thumb).left, 10) || 0;
    document.body.style.userSelect = 'none';
    e.preventDefault();
  });
  window.addEventListener('mousemove', function(e) {
    if (!isDragging) return;
    var dx          = e.clientX - startX;
    var barWidth    = bar.clientWidth;
    var thumbWidth  = thumb.clientWidth;
    var maxMove     = barWidth - thumbWidth;
    var newLeft     = Math.max(0, Math.min(startLeft + dx, maxMove));
    thumb.style.left = newLeft + 'px';
    if (maxMove > 0) {
      var scrollRatio      = newLeft / maxMove;
      var maxScroll        = container.scrollWidth - container.clientWidth;
      container.scrollLeft = scrollRatio * maxScroll;
    }
  });
  window.addEventListener('mouseup', function() {
    if (isDragging) {
      isDragging                     = false;
      document.body.style.userSelect = 'auto';
    }
  });
  window.addEventListener('resize', updateThumb);
  setTimeout(updateThumb, 100);
}
/* INIT */
document.addEventListener('DOMContentLoaded', function() {
  setupCustomScrollbar('servicesGrid',         'servicesScrollIndicator',     'servicesScrollThumb');
  setupCustomScrollbar('testimonialsContainer','testimonialsScrollIndicator', 'testimonialsScrollThumb');
  var resumeSection = document.getElementById('resume');
  if (resumeSection && resumeSection.classList.contains('active')) {
    setTimeout(animateSkillBars, 500);
  }
  if ('IntersectionObserver' in window && resumeSection) {
    var skillsObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting && entry.target.id === 'resume') {
          var skillsSection = entry.target.querySelector('.skills-section');
          if (skillsSection && !skillsSection.dataset.animated) {
            setTimeout(animateSkillBars, 300);
            skillsSection.dataset.animated = 'true';
          }
        }
      });
    }, { threshold: 0.2 });
    skillsObserver.observe(resumeSection);
  }
});
