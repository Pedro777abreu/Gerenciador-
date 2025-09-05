document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('debtor-form');
    const debtorsUl = document.getElementById('debtors-ul');
    const paidUl = document.getElementById('paid-ul');
    const debtorCountSpan = document.getElementById('debtor-count');
    const paidCountSpan = document.getElementById('paid-count');

    let debtors = JSON.parse(localStorage.getItem('debtors')) || [];
    let paid = JSON.parse(localStorage.getItem('paid')) || [];

    function renderLists() {
        debtorsUl.innerHTML = '';
        paidUl.innerHTML = '';

        debtors.forEach(debtor => {
            const li = document.createElement('li');
            li.className = 'debtor';
            li.innerHTML = `
                <div class="debtor-info">
                    <h3>${debtor.name}</h3>
                    <p>Produto: ${debtor.product}</p>
                    <p>Valor Devido: R$ ${debtor.amount.toFixed(2)}</p>
                    <p>Data Limite: ${debtor.date}</p>
                </div>
                <button class="move-btn to-paid" data-id="${debtor.id}">✓</button>
            `;
            debtorsUl.appendChild(li);
        });

        paid.forEach(p => {
            const li = document.createElement('li');
            li.className = 'paid';
            li.innerHTML = `
                <div class="debtor-info">
                    <h3>${p.name}</h3>
                    <p>Produto: ${p.product}</p>
                    <p>Valor Pago: R$ ${p.amount.toFixed(2)}</p>
                    <p>Data Limite: ${p.date}</p>
                </div>
                <div class="action-buttons">
                    <button class="move-btn to-debtors" data-id="${p.id}">↺</button>
                    <button class="move-btn remove-btn" data-id="${p.id}">✖</button>
                </div>
            `;
            paidUl.appendChild(li);
        });

        updateCounts();
        saveToLocalStorage();
    }

    function updateCounts() {
        debtorCountSpan.textContent = `(${debtors.length})`;
        paidCountSpan.textContent = `(${paid.length})`;
    }

    function saveToLocalStorage() {
        localStorage.setItem('debtors', JSON.stringify(debtors));
        localStorage.setItem('paid', JSON.stringify(paid));
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const product = document.getElementById('product').value;
        const amount = parseFloat(document.getElementById('amount').value);
        const date = document.getElementById('date').value;

        const existingDebtor = debtors.find(d => d.name === name);
        if (existingDebtor) {
            existingDebtor.amount += amount;
        } else {
            const newDebtor = {
                id: Date.now(),
                name,
                product,
                amount,
                date
            };
            debtors.push(newDebtor);
        }

        form.reset();
        renderLists();
    });

    document.body.addEventListener('click', (e) => {
        const id = parseInt(e.target.dataset.id);
        
        if (e.target.classList.contains('to-paid')) {
            const debtorIndex = debtors.findIndex(d => d.id === id);
            if (debtorIndex !== -1) {
                const [debtor] = debtors.splice(debtorIndex, 1);
                paid.push(debtor);
                renderLists();
            }
        } else if (e.target.classList.contains('to-debtors')) {
            const paidIndex = paid.findIndex(p => p.id === id);
            if (paidIndex !== -1) {
                const [p] = paid.splice(paidIndex, 1);
                debtors.push(p);
                renderLists();
            }
        } else if (e.target.classList.contains('remove-btn')) {
            const paidIndex = paid.findIndex(p => p.id === id);
            if (paidIndex !== -1) {
                paid.splice(paidIndex, 1);
                renderLists();
            }
        }
    });

    renderLists();
});