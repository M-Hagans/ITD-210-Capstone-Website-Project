// =================================================================
// MOBILE NAVIGATION HAMBURGER (runs on every page)
// =================================================================

// what it is: an immediate function. 
// what it does: wraps the menu code so it doesn't mess with other scripts. 
// what it means: keeps the code clean and organized.
(function () {
  // what it is: variable for the menu button. 
  // what it does: finds the button in the html. 
  // what it means: tells the script which button to watch for clicks.
  var btn = document.querySelector('.menu-toggle');
  
  // what it is: variable for the nav list. 
  // what it does: finds the navigation links. 
  // what it means: tells the script which menu to show or hide.
  var nav = document.getElementById('primary-nav');
  
  if (!btn || !nav) return;

  // what it is: a helper function to open/close the menu.
  // what it does: changes the body class and the aria attribute.
  // what it means: ensures both the visual menu and screen readers stay in sync.
  function setOpen(open) {
    btn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  }

  // what it is: click event listener.
  // what it does: toggles the menu open or closed when the button is clicked.
  // what it means: makes the menu interactive for the user.
  btn.addEventListener('click', function () {
    setOpen(btn.getAttribute('aria-expanded') !== 'true');
  });

  // what it is: link click listener.
  // what it does: closes the menu automatically when a link is clicked.
  // what it means: saves the user from having to manually close the menu after navigating.
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { setOpen(false); });
  });

  // what it is: keyboard event listener.
  // what it does: closes the menu when the Escape key is pressed.
  // what it means: provides a standard way for keyboard users to exit the menu.
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
})();

// =================================================================
// BACK TO TOP BUTTON (runs on every page)
// =================================================================

// what it is: an immediate function for the scroll button.
// what it does: creates and manages the 'back to top' button.
// what it means: improves navigation on long pages.
(function () {
  // what it is: creating the button element.
  // what it does: makes the button and adds it to the page.
  // what it means: provides a clickable target for the user.
  var topBtn = document.createElement('button');
  topBtn.className = 'back-to-top';
  topBtn.innerHTML = '↑';
  topBtn.setAttribute('aria-label', 'Back to top');
  document.body.appendChild(topBtn);

  // what it is: a scroll listener.
  // what it does: checks how far the user has scrolled.
  // what it means: only shows the button when the user actually needs it.
  window.addEventListener('scroll', function () {
    if (window.pageYOffset > 300) {
      topBtn.classList.add('show');
    } else {
      topBtn.classList.remove('show');
    }
  });

  // what it is: the click action.
  // what it does: smoothly scrolls the browser back to the top.
  // what it means: provides a polished, professional transition.
  topBtn.addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
})();