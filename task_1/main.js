const form = document.forms.pairForm;
const pairList = document.getElementById('pairList');
const sortNameBtn = document.getElementById('sortName');
const sortValueBtn = document.getElementById('sortValue');
const deleteBtn = document.getElementById('deleteSelected');

let pairs = [];

// Handle form submission
form.onsubmit = function (ev) {
    ev.preventDefault(); // prevent page reload

    const pair = {pair: this.pair.value}
    const match = /^([a-zA-Z0-9]+)\s*=\s*([a-zA-Z0-9]+)$/.exec(pair.pair);

    if (!match) {
        alert('Invalid format. Use: name=value (letters/numbers only)');
        return;
    }

    pairs.push({ name: match[1], value: match[2] });
    renderList();
    this.reset();
};

// Sort by name button
sortNameBtn.onclick = () => {
    pairs.sort((a, b) => a.name.localeCompare(b.name));
    renderList();
};
// Sort by value button
sortValueBtn.onclick = () => {
    pairs.sort((a, b) => a.value.localeCompare(b.value));
    renderList();
};

// Delete button
deleteBtn.onclick = () => {
    const selected = Array.from(pairList.selectedOptions).map(o => o.text);
    pairs = pairs.filter(p => !selected.includes(`${p.name} = ${p.value}`));
    renderList();
};

// List output
function renderList() {
    pairList.innerHTML = '';
    pairs.map(pair => {
        const option = document.createElement('option');
        option.innerText = `${pair.name} = ${pair.value}`;
        pairList.appendChild(option);
    });
}
