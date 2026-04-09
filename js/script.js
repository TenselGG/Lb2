document.addEventListener('DOMContentLoaded', () => {

    const tbody = document.querySelector('#mathTable tbody');
    const addRowBtn = document.getElementById('addRowBtn');

    const mathRegEx = /^[-+]?\d+(\s*[-+*/]\s*[-+]?\d+)*$/;

    function createRow() {
        const tr = document.createElement('tr');
        
        tr.innerHTML = `
            <td><input type="text" class="math-input" placeholder="Введіть вираз..."></td>
            <td><input type="text" class="math-input" placeholder="Введіть вираз..."></td>
            <td><button class="del-btn">Видалити</button></td>
        `;

        tr.querySelector('.del-btn').addEventListener('click', function() {
            tr.remove();
        });

        const inputs = tr.querySelectorAll('.math-input');
        inputs.forEach(input => {
            input.addEventListener('keyup', function(event) {
                if (event.key === 'Enter') {
                    calculateCell(input);
                }
            });
        });

        tbody.appendChild(tr);
    }

    function calculateCell(input) {
        const val = input.value.trim();
        if (val === '') return;

        if (mathRegEx.test(val)) {
            try {
                const result = new Function('return ' + val)();
                input.value = result;
                input.classList.remove('error');
            } catch (e) {
                showError(input);
            }
        } else {
            showError(input);
        }
    }

    function showError(input) {
        input.value = "Error!";
        input.classList.add('error');
        
        input.addEventListener('focus', function clearError() {
            if (input.value === "Error!") input.value = "";
            input.classList.remove('error');
            input.removeEventListener('focus', clearError);
        });
    }

    createRow();
    addRowBtn.addEventListener('click', createRow);

    const searchInput = document.getElementById('searchInput');
    const dropdownList = document.getElementById('dropdownList');
    const listItems = document.querySelectorAll('.dropdown-item');
    const noMatch = document.getElementById('noMatch');

    searchInput.addEventListener('focus', () => {
        dropdownList.style.display = 'block';
        filterList();
    });

    searchInput.addEventListener('input', filterList);

    function filterList() {
        const filterText = searchInput.value.toLowerCase();
        let hasVisibleItems = false;

        listItems.forEach(item => {
            const text = item.textContent.toLowerCase();
            if (text.includes(filterText)) {
                item.style.display = 'block';
                hasVisibleItems = true;
            } else {
                item.style.display = 'none';
            }
        });

        if (hasVisibleItems) {
            noMatch.style.display = 'none';
            dropdownList.style.display = 'block';
        } else {
            dropdownList.style.display = 'none';
            noMatch.style.display = 'block';
        }
    }

    listItems.forEach(item => {
        item.addEventListener('click', () => {
            searchInput.value = item.textContent;
            dropdownList.style.display = 'none';
            noMatch.style.display = 'none';
        });
    });

    document.addEventListener('click', (event) => {
        if (!event.target.closest('.dropdown-container')) {
            dropdownList.style.display = 'none';
            noMatch.style.display = 'none';
        }
    });
});