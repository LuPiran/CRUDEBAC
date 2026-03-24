/**
 * Modelo de domínio e acesso à API (POO).
 */

export class Client {
  constructor({ name, email, _id }) {
    this.name = typeof name === 'string' ? name.trim() : '';
    this.email = typeof email === 'string' ? email.trim() : '';
    this._id = _id;
  }

  toJSON() {
    return { name: this.name, email: this.email };
  }
}

export class ClientApiRepository {
  constructor(apiUrl) {
    this.apiUrl = apiUrl;
  }

  async fetchAll() {
    const response = await fetch(this.apiUrl);
    if (!response.ok) throw new Error('Erro ao carregar clientes');
    return response.json();
  }

  async create(client) {
    const response = await fetch(this.apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(client.toJSON()),
    });
    if (!response.ok) throw new Error('Erro ao cadastrar cliente');
  }

  async deleteById(id) {
    const response = await fetch(`${this.apiUrl}/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error('Erro ao excluir cliente');
  }
}
