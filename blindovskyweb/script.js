let drawing = false;

const grid = document.querySelector('#grid');
grid.addEventListener("contextmenu", e => e.preventDefault());
grid.addEventListener('mousedown', () => { drawing = true; });
grid.addEventListener('mouseup', () => { drawing = false; });
grid.addEventListener('mouseleave', () => { drawing = false; });

const newRndBtn = document.querySelector('#new-rnd-btn');
newRndBtn.addEventListener('click', NewRndMap);
const newEmptyBtn = document.querySelector('#new-empty-btn');
newEmptyBtn.addEventListener('click', NewEmptyMap);
const saveMapBtn = document.querySelector('#save-btn');
saveMapBtn.addEventListener('click', SaveMap);
const loadMapBtn = document.querySelector('#load-btn');
loadMapBtn.addEventListener('click', LoadMap);

const mapName = document.querySelector('#save-textbox');
mapName.addEventListener('change', NameChecks);
const loadMapInput = document.querySelector('#load-select');

let pageData = new Array(400);
let data = new Array(400);

window.onload = () => { 
    NewEmptyMap();
    LoadDropdown();
}

function NewRndMap(){
    grid.innerHTML = '';
    for (let i = 0; i < 400; i++) {
        let cell = document.createElement('div');
        cell.classList.add('cell');

        const rnd = Math.random() * 3;
        if (rnd < 1) {
            cell.classList.add('water');
        } else if (rnd < 2) {
            cell.classList.add('grass');
        } else {
            cell.classList.add('asphalt');
        }

        cell.addEventListener('mouseenter', DrawCell);
        cell.addEventListener('click', ClickCell);
        pageData[i] = cell;
        grid.appendChild(cell);
    }
    RenderAsphalt();
}

function NewEmptyMap(){
    grid.innerHTML = '';
    for (let i = 0; i < 400; i++) {
        let cell = document.createElement('div');
        cell.classList.add('cell', 'grass');
        cell.addEventListener('mouseenter', DrawCell);
        cell.addEventListener('click', ClickCell);
        pageData[i] = cell;
        grid.appendChild(cell);
    }
}

function ClickCell(e){
    e.target.style.backgroundImage = '';
    if (e.target.classList.contains('water')) {
        e.target.classList.replace('water', 'grass');
    } 
    else if (e.target.classList.contains('grass')) {
        e.target.classList.replace('grass', 'asphalt');
    } 
    else {
        e.target.classList.replace('asphalt', 'water');
    }
    RenderAsphalt();
}

function DrawCell(e) {
    if (drawing) ClickCell(e);
}

function LoadDropdown() {
    loadMapInput.innerHTML = "";
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key !== null) {
            let option = document.createElement('option');
            option.text = key;
            option.value = key;
            loadMapInput.appendChild(option);
        }
    }
}

function SaveMap() {
    for (let i = 0; i < 400; i++) {
        if (pageData[i].classList.contains('water')) {
            data[i] = 'water';
        } else if (pageData[i].classList.contains('grass')) {
            data[i] = 'grass';
        } else {
            data[i] = 'asphalt';
        }
    }

    if (localStorage.getItem(mapName.value) != null) localStorage.removeItem(mapName.value);
    localStorage.setItem(mapName.value, JSON.stringify(data));
    NameChecks();
    LoadDropdown();
}

function LoadMap() {
    let input = loadMapInput.value;
    if (input === '') {
        alert('Please choose a map first.');
        return;
    }

    let map = localStorage.getItem(input);
    grid.innerHTML = '';
    data = JSON.parse(map);

    for (let i = 0; i < 400; i++) {
        let cell = document.createElement('div');
        cell.classList.add(data[i]);
        cell.addEventListener('mouseenter', DrawCell);
        cell.addEventListener('click', ClickCell);
        pageData[i] = cell;
        grid.appendChild(cell);
    }
    RenderAsphalt();
}

function NameChecks() {
    if (mapName.value === '') {
        saveMapBtn.classList.add('disabled');
        return;
    }
    if (localStorage.getItem(mapName.value) !== null) saveMapBtn.textContent = 'REWRITE!';
    else saveMapBtn.innerHTML = 'Save';

    saveMapBtn.classList.remove('disabled');
}

function RenderAsphalt(){
    for (let i = 0; i < 400; i++){
        if (!pageData[i].classList.contains('asphalt')) continue;

        let left = i - 1 >= 0 && pageData[i-1].classList.contains('asphalt');
        let top = i - 20 >= 0 && pageData[i-20].classList.contains('asphalt');
        let right = i + 1 < 400 && pageData[i+1].classList.contains('asphalt');
        let down = i + 20 < 400 && pageData[i+20].classList.contains('asphalt');

        if (left && right && top && down) pageData[i].style.backgroundImage = "url('assets/road (11).png')";
        else if (left && right && top && !down) pageData[i].style.backgroundImage = "url('assets/road (9).png')";
        else if (left && right && !top && down) pageData[i].style.backgroundImage = "url('assets/road (7).png')";
        else if (left && !right && top && down) pageData[i].style.backgroundImage = "url('assets/road (10).png')";
        else if (!left && right && top && down) pageData[i].style.backgroundImage = "url('assets/road (8).png')";
        else if (left && right && !top && !down) pageData[i].style.backgroundImage = "url('assets/road (0).png')";
        else if (!left && !right && top && down) pageData[i].style.backgroundImage = "url('assets/road (1).png')";
        else if (!left && right && !top && down) pageData[i].style.backgroundImage = "url('assets/road (3).png')";
        else if (!left && right && top && !down) pageData[i].style.backgroundImage = "url('assets/road (4).png')";
        else if (left && !right && top && !down) pageData[i].style.backgroundImage = "url('assets/road (5).png')";
        else if (left && !right && !top && down) pageData[i].style.backgroundImage = "url('assets/road (6).png')";
        else if (left && !right && !top && !down) pageData[i].style.backgroundImage = "url('assets/road (12).png')";
        else if (!left && !right && !top && down) pageData[i].style.backgroundImage = "url('assets/road (13).png')";
        else if (!left && right && !top && !down) pageData[i].style.backgroundImage = "url('assets/road (14).png')";
        else if (!left && !right && top && !down) pageData[i].style.backgroundImage = "url('assets/road (15).png')";
        else pageData[i].style.backgroundImage = "url('assets/road (16).png')";
    }
}