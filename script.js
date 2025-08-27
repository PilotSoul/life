import { createEmptyGrid, gridsEqual, isAllDead, nextGeneration } from './logic.js';


const rows = 16;
const cols = 16;
let grid = createEmptyGrid(rows, cols);
// cache DOM
const cells = Array.from({ length: rows }, () => Array(cols));

let isRunning = false;
let timerId = null;
const STEP_DELAY_MS = 1000;

function render(grid) {
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const alive = grid[r][c] === 1;
      const cell = cells[r][c];
      cell.classList.toggle("alive", alive);
    }
  }
}

const startBtn = document.getElementById("start");
startBtn.addEventListener('click', () => {
  if (isRunning) return;
  isRunning = true;
  startBtn.disabled = true;

  const tick = () => {
    const next = nextGeneration(grid);
    render(next);
    grid = next;

    if (isAllDead(grid) || gridsEqual(prev, grid)) {
      isRunning = false;
      startBtn.disabled = false;
      timerId = null;
      return;
    }

    prev = grid;
    timerId = setTimeout(tick, STEP_DELAY_MS);
  };

  let prev = grid;
  tick();
});


function createGrid(rows, cols) {
    const table = document.getElementById("grid");
    table.innerHTML = "";
    for (let i = 0; i < rows; i=i+1) {
        var row = document.createElement("tr");
        cells[i] = [];
        for (let j = 0; j < cols; j=j+1) {
            const cell = document.createElement("td");
            cell.addEventListener("click", function(){
                grid[i][j] = grid[i][j] ? 0 : 1;
                cell.classList.toggle("alive", grid[i][j] === 1);
            })

            cells[i][j] = cell;
            row.appendChild(cell);
        }
        table.appendChild(row)
    }
}

createGrid(rows, cols);