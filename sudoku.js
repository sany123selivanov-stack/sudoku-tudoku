const fs = require('fs');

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
console.log(read()[1]);

function solve() {
  /**
   * Принимает игровое поле в том формате, в котором его вернули из функции read.
   * Возвращает игровое поле после попытки его решить.
   */
}

function isSolved() {
  /**
   * Принимает игровое поле в том формате, в котором его вернули из функции solve.
   * Возвращает булевое значение — решено это игровое поле или нет.
   */
}

function prettyBoard() {
  /**
   * Принимает игровое поле в том формате, в котором его вернули из функции solve.
   * Выводит в консоль/терминал судоку.
   * Подумай, как симпатичнее его вывести.
   */
}
