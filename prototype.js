document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('form[data-prototype-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const status = form.querySelector('.prototype-status');
      if (status) status.textContent = form.dataset.success || 'Veprimi demo përfundoi; asnjë kërkesë nuk iu dërgua furrës.';
    });
  });
  document.querySelectorAll('[data-product]').forEach((link) => {
    link.addEventListener('click', () => {
      const field = document.querySelector('#prototype-details');
      if (field) field.value = `${link.dataset.label}: ${link.dataset.product}\n`;
    });
  });

});
