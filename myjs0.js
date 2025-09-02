function Gamecontroller() {
    const gameb = gameboard();
    const players = [
        { name: "p1", token: "X" },
        { name: "p2", token: "O" }
    ];
    let Activeplayer = players[0];

    function playround(posy, posx) {
        const result = gameb.gameround(Activeplayer, posx, posy); // Call gameround once
        console.log(`Move result: ${result}`);
        if (result !== "already") {
            Activeplayer = Activeplayer === players[0] ? players[1] : players[0]; // Switch player
        }
        console.log(`Current board:`);
        console.log(gameb.printboard());
        console.log(`Next player: ${Activeplayer.name} (${Activeplayer.token})`);
    }
    const Active = () => Activeplayer

    return { playround, Active };
}

function gameboard() {
    const rows = 3, columns = 3;
    const board = [];
    for (let i = 0; i < rows; i++) {
        const row = [];
        for (let j = 0; j < columns; j++) {
            row.push(Cell());
        }
        board.push(row);
    }

    function gameround(player, posx, posy) {
        if (!board[posy][posx].addToken(player)) {
            return "already"; // Cell occupied
        }
        // Check for win: Diagonal (0,0 to 2,2)
        if (board[0][0].getval() !== 0 &&
            board[0][0].getval() === board[1][1].getval() &&
            board[1][1].getval() === board[2][2].getval()) {
            alert(`Winner is ${player.name} (diagonal 0,0 to 2,2)`);
            return player;
        }
        // Check for win: Diagonal (2,0 to 0,2)
        if (board[2][0].getval() !== 0 &&
            board[2][0].getval() === board[1][1].getval() &&
            board[1][1].getval() === board[0][2].getval()) {
            alert(`Winner is ${player.name} (diagonal 2,0 to 0,2)`);
            return player;
        }
        // Check for win: Rows and Columns
        for (let i = 0; i < 3; i++) {
            // Check rows
            if (board[i][0].getval() !== 0 &&
                board[i].every(el => el.getval() === board[i][0].getval())) {
                alert(`Winner is ${player.name} (row ${i})`);
                return player;
            }
            // Check columns
            if (board[0][i].getval() !== 0 &&
                board[0][i].getval() === board[1][i].getval() &&
                board[1][i].getval() === board[2][i].getval()) {
                console.log(`Winner is ${player.name} (column ${i})`);
                alert(`Winner is ${player.name} (column ${i})`);
                return player;
            }
        }
        // Check for draw
        const isFilled = board.every(row =>
            row.every(el => el.getval() !== 0)
        );
        if (isFilled) {
            console.log('Game is a DRAW');
            alert('draw');
            return 'DRAW';
        }
        return false; // Move successful, no win/draw
    }

    const printboard = () =>
        board.map(row => row.map(cell => (cell.getval() === 0 ? "-" : cell.getval().token)));

    return { printboard, gameround };
}

function Cell() {
    let value = 0;

    const addToken = (player) => {
        if (value !== 0) {
            console.log("❌ Cell already occupied!");
            return false;
        }
        value = player;
        return true;
    };

    const getval = () => value;

    return { addToken, getval };
}

// Test the game
const gamec = Gamecontroller();

const boxes = document.querySelectorAll('.box');
const boxData = {
  box1: [0, 0],
  box2: [0, 1],
  box3: [0, 2],
  box4: [1, 0],
  box5: [1, 1],
  box6: [1, 2],
  box7: [2, 0],
  box8: [2, 1],
  box9: [2, 2],
};
boxes.forEach((box) => {
  function handleClick() {
    const coords = boxData[box.id];
    console.log(`${box.id} = row ${coords[0]}, col ${coords[1]}`);
    gamec.playround(coords[0], coords[1]);
    box.textContent = gamec.Active().token
    // remove the event listener
    box.removeEventListener('click', handleClick);
  }

  box.addEventListener('click', handleClick);
});



// Player 1 places 'X' at (0,2)