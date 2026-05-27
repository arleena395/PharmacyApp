let medicines = [];

async function loadMedicines() {

    const response =
        await fetch('/api/medicines');

    medicines = await response.json();

    renderTable(medicines);
}

function renderTable(data) {

    const tbody =
        document.querySelector('#medicineTable tbody');

    tbody.innerHTML = '';

    data.forEach(medicine => {

        const row = document.createElement('tr');

        const expiryDate =
            new Date(medicine.expiryDate);

        const today = new Date();

        const diffDays =
            (expiryDate - today) / (1000 * 60 * 60 * 24);

        if (diffDays < 30) {
            row.classList.add('expiry-warning');
        }

        else if (medicine.quantity < 10) {
            row.classList.add('low-stock');
        }

        row.innerHTML = `
            <td>${medicine.fullName}</td>
            <td>${medicine.expiryDate.split('T')[0]}</td>
            <td>${medicine.quantity}</td>
            <td>${medicine.price.toFixed(2)}</td>
            <td>${medicine.brand}</td>
        `;

        tbody.appendChild(row);
    });
}

async function addMedicine() {

    const medicine = {

        fullName:
            document.getElementById('fullName').value,

        notes:
            document.getElementById('notes').value,

        expiryDate:
            document.getElementById('expiryDate').value,

        quantity:
            parseInt(document.getElementById('quantity').value),

        price:
            parseFloat(document.getElementById('price').value),

        brand:
            document.getElementById('brand').value
    };

    await fetch('/api/medicines', {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(medicine)
    });

    loadMedicines();
}

function searchMedicine() {

    const text =
        document.getElementById('search')
            .value
            .toLowerCase();

    const filtered = medicines.filter(x =>
        x.fullName.toLowerCase().includes(text)
    );

    renderTable(filtered);
}

loadMedicines();