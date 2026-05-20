/* ============================================
   TRIMIVI — booking.js (Booking Form Logic)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const bookingForm = document.getElementById('booking-form');
  if (!bookingForm) return;

  const WA_NUMBER = '628123456789';
  let toursData = [];

  // Load tours for dropdown
  loadTours();

  async function loadTours() {
    const select = bookingForm.querySelector('#tour-select');
    if (!select) return;

    try {
      const resp = await fetch('assets/data/tours.json');
      if (!resp.ok) return;
      const data = await resp.json();
      toursData = data.tours;

      toursData.forEach(tour => {
        const opt = document.createElement('option');
        opt.value = tour.id;
        opt.textContent = `${tour.title} — $${tour.price}/person`;
        select.appendChild(opt);
      });

      select.addEventListener('change', updatePriceSummary);
    } catch (e) {
      console.warn('Failed to load tours:', e);
    }
  }

  function updatePriceSummary() {
    const select = bookingForm.querySelector('#tour-select');
    const guestsInput = bookingForm.querySelector('#guests-count');
    const priceEl = bookingForm.querySelector('.summary-base-price');
    const totalEl = bookingForm.querySelector('.summary-total');

    if (!select || !priceEl || !totalEl) return;

    const tourId = parseInt(select.value);
    const guests = parseInt(guestsInput?.value) || 1;
    const tour = toursData.find(t => t.id === tourId);

    if (tour) {
      priceEl.textContent = `$${tour.price}`;
      totalEl.textContent = `$${tour.price * guests}`;
    } else {
      priceEl.textContent = '$0';
      totalEl.textContent = '$0';
    }
  }

  // Guest count change
  const guestsInput = bookingForm.querySelector('#guests-count');
  if (guestsInput) {
    guestsInput.addEventListener('input', updatePriceSummary);
  }

  // Form submission → WhatsApp redirect
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(bookingForm);
    const tourId = parseInt(formData.get('tour') || bookingForm.querySelector('#tour-select')?.value);
    const tour = toursData.find(t => t.id === tourId);
    const guests = formData.get('guests') || bookingForm.querySelector('#guests-count')?.value || 1;
    const date = formData.get('date') || bookingForm.querySelector('#travel-date')?.value || '';
    const name = formData.get('name') || bookingForm.querySelector('#full-name')?.value || '';
    const email = formData.get('email') || bookingForm.querySelector('#email')?.value || '';
    const phone = formData.get('phone') || bookingForm.querySelector('#phone')?.value || '';
    const requests = formData.get('requests') || bookingForm.querySelector('#special-requests')?.value || '';

    // Sanitize inputs
    const sanitize = str => String(str).replace(/[<>&"']/g, '').trim();

    let message = `Hello Trimivi! I'd like to book:\n\n`;
    if (tour) message += `📍 *Tour:* ${tour.title}\n`;
    message += `📅 *Date:* ${sanitize(date)}\n`;
    message += `👥 *Guests:* ${sanitize(guests)}\n`;
    message += `👤 *Name:* ${sanitize(name)}\n`;
    message += `📧 *Email:* ${sanitize(email)}\n`;
    message += `📞 *Phone:* ${sanitize(phone)}\n`;
    if (requests) message += `💬 *Special Requests:* ${sanitize(requests)}\n`;
    if (tour) message += `\n💰 *Total:* $${tour.price * parseInt(guests)} (${parseInt(guests)} × $${tour.price})`;

    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener');
  });

  // Home page booking form (simpler version)
  const homeBookingForm = document.getElementById('home-booking-form');
  if (homeBookingForm) {
    homeBookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = homeBookingForm.querySelector('[name="name"]')?.value || '';
      const phone = homeBookingForm.querySelector('[name="phone"]')?.value || '';
      const email = homeBookingForm.querySelector('[name="email"]')?.value || '';
      const guests = homeBookingForm.querySelector('[name="guests"]')?.value || '';
      const checkin = homeBookingForm.querySelector('[name="checkin"]')?.value || '';
      const checkout = homeBookingForm.querySelector('[name="checkout"]')?.value || '';

      const sanitize = str => String(str).replace(/[<>&"']/g, '').trim();

      let message = `Hello Trimivi! I'd like to book a trip:\n\n`;
      message += `👤 *Name:* ${sanitize(name)}\n`;
      message += `📞 *Phone:* ${sanitize(phone)}\n`;
      message += `📧 *Email:* ${sanitize(email)}\n`;
      message += `👥 *Guests:* ${sanitize(guests)}\n`;
      message += `📅 *Check-in:* ${sanitize(checkin)}\n`;
      message += `📅 *Check-out:* ${sanitize(checkout)}\n`;

      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    });
  }
});
