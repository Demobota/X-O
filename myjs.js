function Gamecont(){
    palyer1name = "p1"
    player2name = "p2"
    players =[{
        name: palyer1name,
        toxen: 'X'
    },
    {
        name: player2name,
        token: 'O'
    }]
    let activep = players[0];
    const switchPlayerTurn = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };
  const getActivePlayer = () => activePlayer;
  const printNewRound = () => {
    board.printBoard();
    console.log(`${getActivePlayer().name}'s turn.`);
  };
        
}
game = Gamecont();
Gamecont.position([1,2])
console.log(game.activeP)
console.log(game.printboard)

