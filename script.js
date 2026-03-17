/**
 * Coach Wolf – Form validation and submission feedback
 * The form submits to Formspree; this script prevents submission if validation fails
 * and shows a "Sending..." message when validation passes.
 */
(function() {
  const form = document.getElementById('inquiryForm');
  const messageDiv = document.getElementById('formMessage');

  if (!form) return; // exit if form not found (safety)

  form.addEventListener('submit', function(e) {
    // Clear any previous messages
    messageDiv.innerHTML = '';

    // Get field values
    const name = document.getElementById('name').value.trim();
    const nationality = document.getElementById('nationality').value.trim();
    const age = document.getElementById('age').value.trim();
    const weight = document.getElementById('weight').value.trim();
    const goalsChecked = document.querySelectorAll('input[name="goal"]:checked');

    // --- Validation ---
    // Required fields
    if (!name || !nationality || !age || !weight) {
      e.preventDefault();
      messageDiv.innerHTML = '<span class="error"><i class="fa-solid fa-circle-exclamation"></i> Please complete all required fields: Name, Nationality, Age, Body Weight.</span>';
      return;
    }

    // Age must be a number between 1 and 120
    const ageNum = parseInt(age, 10);
    if (isNaN(ageNum) || ageNum <= 0 || ageNum > 120) {
      e.preventDefault();
      messageDiv.innerHTML = '<span class="error"><i class="fa-solid fa-circle-exclamation"></i> Enter a valid age between 1 and 120.</span>';
      return;
    }

    // At least one fitness goal must be selected
    if (goalsChecked.length === 0) {
      e.preventDefault();
      messageDiv.innerHTML = '<span class="error"><i class="fa-solid fa-circle-exclamation"></i> Please select at least one fitness goal.</span>';
      return;
    }

    // If validation passes, show a "Sending..." message.
    // The form will continue submitting to Formspree (page redirects).
    messageDiv.innerHTML = '<span class="success"><i class="fa-regular fa-circle-check"></i> Sending your request...</span>';
    // No preventDefault() here – the form submits normally.
  });
})();