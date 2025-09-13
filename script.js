// Global scope: tracks number of reservations
let reservationCount = 0;

/**
 * Increments the global reservation count
 * @returns {number} The new reservation count
 */
function addReservation() {
  reservationCount += 1;
  updateReservationDisplay();
  console.log(`Reservation added! Total: ${reservationCount}`);
  return reservationCount;
}

/**
 * Decrements the global reservation count (if > 0)
 * @returns {number} The new reservation count
 */
function cancelReservation() {
  if (reservationCount > 0) {
    reservationCount -= 1;
    updateReservationDisplay();
    console.log(`Reservation canceled! Remaining: ${reservationCount}`);
  } else {
    console.log("No reservations to cancel.");
  }
  return reservationCount;
}

/**
 * Resets the reservation counter to zero
 * @returns {number} Always returns 0
 */
function resetReservations() {
  reservationCount = 0;
  updateReservationDisplay();
  console.log("All reservations reset.");
  return reservationCount;
}

/**
 * Updates the DOM element displaying reservation count
 * Uses local scope — no side effects beyond updating UI
 */
function updateReservationDisplay() {
  const display = document.getElementById('reservationCount');
  display.textContent = reservationCount;
}

/**
 * Calculates total price based on selected item
 * @param {string} item - ID of menu item (latte, coldbrew, croissant)
 * @returns {number} Price in dollars
 */
function calculatePrice(item) {
  const prices = {
    latte: 5.50,
    coldbrew: 6.25,
    croissant: 4.75
  };
  return prices[item] || 0;
}

/**
 * Validates pickup time format (simple check)
 * @param {string} timeStr - User-entered time string
 * @returns {boolean} True if valid format, false otherwise
 */
function isValidTimeFormat(timeStr) {
  // Simple regex: matches "HH:MM AM/PM" or "H:MM AM/PM"
  const timeRegex = /^([1-9]|1[0-2]):[0-5][0-9]\s?(AM|PM)$/i;
  return timeRegex.test(timeStr.trim());
}

// =============================
// PART 3: COMBINING CSS ANIMATIONS WITH JAVASCRIPT
// =============================

/**
 * Toggles the visibility of a menu card's detail panel
 * @param {HTMLElement} card - The parent .menu-card element
 */
function toggleCardDetail(card) {
  const detail = card.querySelector('.card-detail');
  detail.classList.toggle('show');

  // Optional: Add subtle pulse effect when opened
  if (detail.classList.contains('show')) {
    detail.style.animation = 'pulse 0.6s ease-out';
    setTimeout(() => {
      detail.style.animation = '';
    }, 600);
  }
}

/**
 * Opens the order modal with slide-in animation
 */
function openOrderModal() {
  const modal = document.getElementById('orderModal');
  modal.classList.add('show');
  console.log("Order modal opened.");
}

/**
 * Closes the order modal
 */
function closeOrderModal() {
  const modal = document.getElementById('orderModal');
  modal.classList.remove('show');
  document.querySelector('.order-status').textContent = '';
  document.getElementById('drinkSelect').value = '';
  document.getElementById('pickupTime').value = '';
  console.log("Order modal closed.");
}

/**
 * Confirms an order and displays success message
 * Uses parameters and return values to validate and compute
 */
function confirmOrder() {
  const drinkSelect = document.getElementById('drinkSelect');
  const pickupInput = document.getElementById('pickupTime');
  const statusEl = document.querySelector('.order-status');

  const selectedDrink = drinkSelect.value;
  const pickupTime = pickupInput.value.trim();

  if (!selectedDrink) {
    statusEl.textContent = "❌ Please select a drink.";
    return;
  }

  if (!isValidTimeFormat(pickupTime)) {
    statusEl.textContent = "⏰ Please enter time like '3:30 PM'.";
    return;
  }

  const price = calculatePrice(selectedDrink);
  statusEl.textContent = `✅ Order confirmed! ${selectedDrink} ($${price}) ready at ${pickupTime}.`;
  statusEl.style.color = '#2e7d32';

  // Clear form after successful submission
  setTimeout(() => {
    drinkSelect.value = '';
    pickupInput.value = '';
  }, 3000);
}

/**
 * Triggers fade-in animation on page load for hero image and tagline
 */
function animateOnLoad() {
  const heroImage = document.getElementById('heroImage');
  const tagline = document.querySelector('.tagline');

  // Force reflow to restart animations if needed
  void heroImage.offsetWidth;
  void tagline.offsetWidth;
}

// =============================
// EVENT LISTENERS — BINDING IT ALL TOGETHER
// =============================

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
  animateOnLoad(); // Trigger initial animations
  updateReservationDisplay(); // Set initial count display
});

// Menu card click handlers
document.querySelectorAll('.menu-card').forEach(card => {
  card.addEventListener('click', function () {
    toggleCardDetail(this);
  });
});

// Reservation buttons
document.getElementById('addReservation').addEventListener('click', addReservation);
document.getElementById('cancelReservation').addEventListener('click', cancelReservation);
document.getElementById('resetReservations').addEventListener('click', resetReservations);

// Order modal buttons
document.getElementById('openOrderModal').addEventListener('click', openOrderModal);
document.querySelector('.close-modal').addEventListener('click', closeOrderModal);
document.getElementById('confirmOrder').addEventListener('click', confirmOrder);

// Close modal when clicking outside
window.addEventListener('click', function (e) {
  const modal = document.getElementById('orderModal');
  if (e.target === modal) {
    closeOrderModal();
  }
});