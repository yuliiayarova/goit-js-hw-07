const formEl = document.querySelector('.login-form');

formEl.addEventListener('submit', onFormSubmit);

function onFormSubmit(event) {
  event.preventDefault();
  const emailEl = event.target.elements.email.value.trim();
  const passwordEl = event.target.elements.password.value.trim();
  if (!emailEl || !passwordEl) {
    return alert('All form fields must be filled in');
  }
  const formValue = {
    email: emailEl,
    password: passwordEl,
  };
  console.log('🚀 ~ onFormSubmit ~ formValue:', formValue);
  event.target.reset();
}
