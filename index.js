let count = 0;
let countEl = document.getElementById("count");
let saveEl = document.getElementById("saveEl");

function increment() {
    count += 100;
    console.log(count)
    countEl.innerHTML = count;
}

function save() {
    let previousEn = `${count} - `;
    saveEl.textContent += previousEn;
    countEl.innerHTML = 0;
    count = 0
    console.log(count);
}


