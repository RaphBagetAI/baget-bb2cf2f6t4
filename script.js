const form = document.getElementById('demoForm');
const confirmation = document.getElementById('confirmation');
const submitBtn = document.getElementById('submitBtn');
const newRequestBtn = document.getElementById('newRequestBtn');

const errorName = document.getElementById('errorName');
const errorEmail = document.getElementById('errorEmail');
const errorCompany = document.getElementById('errorCompany');

function validateEmail(email) {
  // Simple regex for email validation
  const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@"]+\.)+[^<>()[\]\\.,;:\s@"]{2,})$/i;
  return re.test(String(email).toLowerCase());
}

function clearErrors() {
  errorName.textContent = '';
  errorEmail.textContent = '';
  errorCompany.textContent = '';
}

function disableForm(disabled) {
  Array.from(form.elements).forEach(el => (el.disabled = disabled));
  submitBtn.disabled = disabled;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearErrors();

  let valid = true;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const company = form.company.value.trim();
  const message = form.message.value.trim();

  if (!name) {
    errorName.textContent = 'Name is required';
    valid = false;
  }
  if (!email) {
    errorEmail.textContent = 'Work email is required';
    valid = false;
  } else if (!validateEmail(email)) {
    errorEmail.textContent = 'Enter a valid email address';
    valid = false;
  }
  if (!company) {
    errorCompany.textContent = 'Company is required';
    valid = false;
  }

  if (!valid) return;

  disableForm(true);

  // Server-side validation and storing submission
  try {
    const response = await fetch('/api/request-demo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, company, message }),
    });

    const data = await response.json();

    if (response.ok) {
      form.classList.add('hidden');
      confirmation.classList.remove('hidden');
    } else {
      // Show server validation errors as appropriate
      if (data.errors) {
        if (data.errors.name) errorName.textContent = data.errors.name;
        if (data.errors.email) errorEmail.textContent = data.errors.email;
        if (data.errors.company) errorCompany.textContent = data.errors.company;
      } else {
        alert('An error occurred. Please try again later.');
      }
      disableForm(false);
    }
  } catch (error) {
    alert('Failed to send request. Check your connection and try again.');
    disableForm(false);
  }
});

newRequestBtn.addEventListener('click', () => {
  confirmation.classList.add('hidden');
  form.classList.remove('hidden');
  form.reset();
  disableForm(false);
  clearErrors();
});
