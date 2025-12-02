const checkboxes = document.querySelectorAll('input[type="checkbox"]');
const countSpan = document.getElementById('count');

function updateCount() {
    const checkedCount = document.querySelectorAll('input[type="checkbox"]:checked').length;
    
    if (countSpan) {
        countSpan.innerText = checkedCount;
    }
}

function saveState(e) {
    localStorage.setItem(e.target.id, e.target.checked);
    updateCount();
}

function loadState() {
    checkboxes.forEach(box => {
        const saved = localStorage.getItem(box.id);
        
        if (saved === 'true') {
            box.checked = true;
        }
        
        box.addEventListener('change', saveState);
    });
    
    updateCount();
}

loadState();