const addBtn = document.getElementById('addBtn');
const list = document.getElementById('groceryList');

async function fetchItems() {
    const response = await fetch('/items');
    const items = await response.json();
    
    list.innerHTML = ''; // Clear current list
    items.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.name}</td>
            <td>${item.quantity}</td>
            <td><button class="delete-btn" data-id="${item.id}">Delete</button></td>
        `;
        list.appendChild(row);
    });

    // Add event listeners to delete buttons
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.onclick = () => deleteItem(btn.getAttribute('data-id'));
    });
}

async function addItem() {
    const name = document.getElementById('itemName').value;
    const quantity = document.getElementById('itemQty').value;

    await fetch('/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, quantity })
    });

    // Clear inputs
    document.getElementById('itemName').value = '';
    document.getElementById('itemQty').value = '';
    fetchItems();
}

async function deleteItem(id) {
    await fetch(`/items/${id}`, { method: 'DELETE' });
    fetchItems();
}

addBtn.onclick = addItem;
fetchItems(); // Load items on startup