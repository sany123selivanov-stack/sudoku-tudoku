const fs = require('fs');
const Module = require('module');
const boards = read(); 
const board = boards[0]
// [Math.floor(Math.random() * 15) + 1];

function read() {
  const texts = fs.readFileSync('./puzzles.txt', 'utf-8').trim().split(/\r?\n/);
  return texts.map((text) => {
    const arr = [...text];
    const board = [];
    for (let i = 0; i < 9; i++) {
      board.push(arr.slice(i * 9, i * 9 + 9));
    }
    return board;
  });
}
// console.log(read()[1]);

function isSolved(board, v, g, num) {
  for (let i = 0; i < 9; i++) {
    if (board[g][i] == num || board[i][v] == num) {
      return false;
    }
  }
  const startG = g - (g % 3);
  const startV = v - (v % 3);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (board[startG + i] && board[startV + j] == num) {
        return false;
      }
    }
  }
}

function solve(board) {
  for (let v = 0; v < 9; v++) {
    for (let g = 0; g < 9; g++) {
      if (board[v][g] == 0) {
        for (let num = 1; num <= 9; num++) {
          if (isSolved(board, g, v, num)) {
            board[v][g] = num;

            if (solve(board)) {
              return true;
            }
            board[v][g] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}
// console.log(board[1]);
console.log(solve(board[1]));

solve(board);

function prettyBoard() {
  /**
   * Принимает игровое поле в том формате, в котором его вернули из функции solve.
   * Выводит в консоль/терминал судоку.
   * Подумай, как симпатичнее его вывести.
   */
}

Module.export = { read, solve, isSolved, prettyBoard };
