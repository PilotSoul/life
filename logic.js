export function createEmptyGrid(rows, cols) {
    var arr = [];
    for (var i = 0; i < rows; i=i+1) {
        var row = [];
        for (var j = 0; j < cols; j=j+1) {
            row.push(0);
        }
        arr.push(row);
    }
    return arr;
}

export function countNeighbors(grid, r, c) {
    const directions = [
        [-1,-1], [-1,0], [-1,+1],
        [0,-1],          [0,+1],
        [+1,-1], [+1,0], [+1,+1]
    ];
    var res = 0;
    for (var i = 0; i < directions.length; i++) {
        var new_r = r + directions[i][0];
        var new_c = c + directions[i][1];
        if (new_r >= 0 && new_r < grid.length && new_c >= 0 && new_c < grid[0].length) {
            res += grid[new_r][new_c];
        }
    }
    return res;
}

// console.log(countNeighbors([[0,1,0],[1,1,0],[0,0,0]], 0, 0))

export function nextGeneration(grid) {
    var new_grid = createEmptyGrid(grid.length, grid[0].length);
    for (var i = 0; i < grid.length; i ++) {
        for (var j = 0; j < grid[0].length; j++) {
            var nbrs = countNeighbors(grid, i, j);
            if (grid[i][j] === 1) {
                if (nbrs === 2 || nbrs === 3) {
                    new_grid[i][j] = 1;
                }
            }
            else {
                if (nbrs === 3) {
                    new_grid[i][j] = 1;
                }
            }
        }
    }
    return new_grid;
}

export function isAllDead(grid) {
    return !grid.some(element => element !== 0);
}

export function gridsEqual(prev_grid, new_grid) {
    // REDO?
    return JSON.stringify(prev_grid) === JSON.stringify(new_grid);
}