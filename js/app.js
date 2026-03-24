import { Client, ClientApiRepository } from './classes.js';
import { validateClientForm, findClientById, countClients } from './utils.js';

const API_URL = 'https://crudcrud.com/api/2e45f5ac2fed469faaba6fdb2a7199e1/clients';

const repository = new ClientApiRepository(API_URL);

const dom = {
  form: document.getElementById('clientForm'),
  nameInput: document.getElementById('name'),
  emailInput: document.getElementById('email'),
  clientList: document.getElementById('clientList'),
  formError: document.getElementById('formError'),
  clientStats: document.getElementById('clientStats'),
  loading: document.getElementById('loading'),
};

function setLoading(isLoading) {
  if (dom.loading) {
    dom.loading.hidden = !isLoading;
  }
  if (dom.form) {
    dom.form.querySelectorAll('input, button').forEach((el) => {
      el.disabled = isLoading;
    });
  }
}

function showFormError(message) {
  if (!dom.formError) return;
  dom.formError.textContent = message || '';
  dom.formError.hidden = !message;
}

function clearFieldHighlight() {
  dom.nameInput?.classList.remove('input-error');
  dom.emailInput?.classList.remove('input-error');
}

function highlightInvalidFields(errors) {
  clearFieldHighlight();
  const fields = new Set(errors.map((e) => e.field));
  if (fields.has('name')) dom.nameInput?.classList.add('input-error');
  if (fields.has('email')) dom.emailInput?.classList.add('input-error');
}

function showValidationErrors(errors) {
  highlightInvalidFields(errors);
  const text = errors.map((e) => e.message).join(' ');
  showFormError(text);
}

function updateStats(clients) {
  if (!dom.clientStats) return;
  const total = countClients(clients);
  dom.clientStats.textContent = `Total de clientes: ${total}.`;
}

function createListItem(client) {
  const li = document.createElement('li');
  li.dataset.id = client._id;

  const info = document.createElement('span');
  info.className = 'client-info';
  info.textContent = `${client.name} — ${client.email}`;

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'btn-delete';
  deleteBtn.textContent = 'Excluir';
  deleteBtn.setAttribute('aria-label', `Excluir ${client.name}`);
  deleteBtn.addEventListener('click', () => {
    void handleDelete(client._id);
  });

  li.append(info, deleteBtn);
  return li;
}

function renderClients(clients) {
  dom.clientList.innerHTML = '';
  const items = clients.map((c) => createListItem(c));
  items.forEach((li) => dom.clientList.appendChild(li));
  updateStats(clients);
}

async function refreshList() {
  try {
    const clients = await repository.fetchAll();
    renderClients(clients);
  } catch (err) {
    console.error(err);
    showFormError('');
    alert('Erro ao carregar clientes. Verifique a URL da API e sua conexão.');
  }
}

async function handleDelete(id) {
  try {
    const clients = await repository.fetchAll();
    const existing = findClientById(clients, id);
    if (!existing) {
      await refreshList();
      return;
    }
    await repository.deleteById(id);
    await refreshList();
  } catch (err) {
    console.error(err);
    alert('Erro ao excluir cliente.');
  }
}

function handleSubmit(event) {
  event.preventDefault();
  showFormError('');
  clearFieldHighlight();

  const name = dom.nameInput.value;
  const email = dom.emailInput.value;

  const errors = validateClientForm({ name, email });
  if (errors.length > 0) {
    showValidationErrors(errors);
    return;
  }

  const client = new Client({ name, email });

  setLoading(true);
  repository
    .create(client)
    .then(() => {
      dom.form.reset();
      showFormError('');
      clearFieldHighlight();
      return refreshList();
    })
    .catch((err) => {
      console.error(err);
      alert('Erro ao cadastrar cliente.');
    })
    .finally(() => setLoading(false));
}

function init() {
  dom.form.addEventListener('submit', handleSubmit);

  setLoading(true);
  refreshList().finally(() => setLoading(false));
}

init();
