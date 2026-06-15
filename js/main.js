(function () {

  'use strict';



  const landing = document.getElementById('landing');

  const invitation = document.getElementById('invitation');

  const form = document.getElementById('name-form');

  const nameInput = document.getElementById('guest-name');

  const guestDisplay = document.getElementById('guest-name-display');

  const whatsappBtn = document.getElementById('whatsapp-rsvp');

  const backLink = document.getElementById('back-link');



  const STORAGE_KEY = 'wedding_guest_name';

  const WHATSAPP_NUMBER = '+94766650952';



  function formatGuestName(raw) {

    return raw.trim().replace(/\s+/g, ' ');

  }



  function setGuestName(name) {

    const formatted = formatGuestName(name);

    guestDisplay.textContent = formatted;



    const message = encodeURIComponent(

      `Hello Shehan & Janani,\n\nThis is ${formatted}. I would like to RSVP for your wedding on 17th July 2026.\n\nThank you!`

    );

    whatsappBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  }



  function showInvitation(name) {

    setGuestName(name);

    sessionStorage.setItem(STORAGE_KEY, name);



    landing.classList.remove('active');

    landing.setAttribute('hidden', '');



    invitation.removeAttribute('hidden');

    invitation.classList.add('active');



    window.history.replaceState({ guest: name }, '', `?guest=${encodeURIComponent(name)}`);



    requestAnimationFrame(() => {

      window.scrollTo({ top: 0, behavior: 'smooth' });

    });

  }



  function showLanding() {

    invitation.classList.remove('active');

    invitation.setAttribute('hidden', '');



    landing.removeAttribute('hidden');

    landing.classList.add('active');



    window.history.replaceState({}, '', window.location.pathname);

    window.scrollTo({ top: 0, behavior: 'smooth' });

  }



  form.addEventListener('submit', function (e) {

    e.preventDefault();

    const name = formatGuestName(nameInput.value);

    if (!name) {

      nameInput.focus();

      return;

    }



    const overlay = document.createElement('div');

    overlay.className = 'transition-overlay';

    document.body.appendChild(overlay);



    requestAnimationFrame(() => overlay.classList.add('active'));



    setTimeout(() => {

      showInvitation(name);

      overlay.classList.remove('active');

      setTimeout(() => overlay.remove(), 500);

    }, 400);

  });



  backLink.addEventListener('click', function (e) {

    e.preventDefault();

    showLanding();

  });



  function initFromUrl() {

    const params = new URLSearchParams(window.location.search);

    const urlGuest = params.get('guest');

    const storedGuest = sessionStorage.getItem(STORAGE_KEY);

    const guest = urlGuest || storedGuest;



    if (guest) {

      nameInput.value = guest;

      landing.classList.remove('active');

      landing.setAttribute('hidden', '');

      invitation.removeAttribute('hidden');

      invitation.classList.add('active');

      setGuestName(guest);

    }

  }



  initFromUrl();



  window.addEventListener('popstate', function () {

    const params = new URLSearchParams(window.location.search);

    if (params.get('guest')) {

      setGuestName(params.get('guest'));

      showInvitation(params.get('guest'));

    } else {

      showLanding();

    }

  });

})();


