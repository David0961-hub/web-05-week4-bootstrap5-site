// Кнопки кейсов передают заголовок и текст в модальное окно.
const caseModal = document.getElementById('caseModal');

caseModal.addEventListener('show.bs.modal', function (event) {
  const button = event.relatedTarget;
  document.getElementById('caseModalTitle').textContent = button.getAttribute('data-bs-title');
  document.getElementById('caseModalBody').textContent = button.getAttribute('data-bs-body');
});

// Значение ползунка бюджета рядом с подписью.
const budgetInput = document.getElementById('fBudget');
const budgetValue = document.getElementById('budgetValue');

budgetInput.addEventListener('input', function () {
  budgetValue.textContent = '$' + Number(budgetInput.value).toLocaleString('en-US');
});

// Клиентская валидация формы: .needs-validation + .was-validated.
const form = document.getElementById('quoteForm');
const successAlert = document.getElementById('formSuccess');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  event.stopPropagation();

  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    return;
  }

  form.classList.remove('was-validated');
  form.reset();
  budgetValue.textContent = '$' + Number(budgetInput.value).toLocaleString('en-US');

  const alert = new bootstrap.Alert(successAlert);
  alert.show();
});
