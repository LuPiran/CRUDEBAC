/**
 * Funções puras e validação (estilo funcional).
 */

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function isValidEmail(email) {
  if (!isNonEmptyString(email)) return false;
  return EMAIL_REGEX.test(email.trim());
}

const clientValidators = [
  (data) => ({
    ok: isNonEmptyString(data.name),
    message: 'Nome é obrigatório.',
    field: 'name',
  }),
  (data) => ({
    ok: isNonEmptyString(data.email),
    message: 'E-mail é obrigatório.',
    field: 'email',
  }),
  (data) => ({
    ok: !isNonEmptyString(data.email) || isValidEmail(data.email),
    message: 'Informe um e-mail válido.',
    field: 'email',
  }),
];

/**
 * @param {{ name: string, email: string }} data
 * @returns {Array<{ message: string, field: string }>}
 */
export function validateClientForm(data) {
  return clientValidators.reduce((errors, validate) => {
    const result = validate(data);
    return result.ok ? errors : [...errors, { message: result.message, field: result.field }];
  }, []);
}

/**
 * @param {Array<{ _id: string }>} clients
 * @param {string} id
 */
export function findClientById(clients, id) {
  return clients.find((c) => c._id === id);
}

/**
 * @param {Array<{ name: string }>} clients
 * @returns {number}
 */
export function countClients(clients) {
  return clients.reduce((total) => total + 1, 0);
}
