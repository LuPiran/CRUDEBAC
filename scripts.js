// Substitua 'YOUR_API_KEY' pela sua chave da API do CrudCrud
const API_URL = 'https://crudcrud.com/api/YOUR_API_KEY/clients';

// Função para carregar e listar clientes
async function loadClients() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Erro ao carregar clientes');
        const clients = await response.json();
        const list = document.getElementById('clientList');
        list.innerHTML = '';
        clients.forEach(client => {
            const li = document.createElement('li');
            li.textContent = `${client.name} - ${client.email}`;
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Excluir';
            deleteBtn.onclick = () => deleteClient(client._id);
            li.appendChild(deleteBtn);
            list.appendChild(li);
        });
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao carregar clientes');
    }
}

// Função para adicionar um cliente
async function addClient(name, email) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email })
        });
        if (!response.ok) throw new Error('Erro ao cadastrar cliente');
        loadClients(); // Recarrega a lista após adicionar
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao cadastrar cliente');
    }
}

// Função para excluir um cliente
async function deleteClient(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (!response.ok) throw new Error('Erro ao excluir cliente');
        loadClients(); // Recarrega a lista após excluir
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao excluir cliente');
    }
}

// Event listener para o formulário
document.getElementById('clientForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    if (name && email) {
        addClient(name, email);
        e.target.reset();
    } else {
        alert('Preencha todos os campos');
    }
});

// Carrega os clientes ao iniciar
loadClients();