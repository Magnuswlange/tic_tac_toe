import { useState } from "react";

export function Board() {
    const [buttons, setButtons] = useState(Array(9).fill(null));
    const [i, setI] = useState(0);
    const turn = i % 2 === 0 ? "X" : "O";

    const winConditions = [
        // horizontal
        [0,1,2],
        [3,4,5],
        [6,7,8],
        // vertical
        [0,3,6],
        [1,4,7],
        [2,5,8],
        // diagonal
        [0,4,8],
        [2,4,6],
    ];

    const handleClick = (buttons, index) => {
        if (buttons[index] || calculateWin(buttons)) return;
        const next = [...buttons];
        next[index] = turn;
        setButtons(next);
        if (i < 9){
            setI(i + 1);
        }
        else{
            resetGame();
        }
    }

    const resetGame = () =>  {
        setButtons(Array(9).fill(null));
        setI(0);
    }

    const calculateWin = (buttons) => {
        for (let i = 0; i < winConditions.length; i++){
            const [a,b,c] = winConditions[i];
            if (
                buttons[a] &&
                buttons[a] === buttons[b] &&
                buttons[b] === buttons[c]
            ){
                return buttons[a];
            }
        }
        return null;
    }

    const winner = calculateWin(buttons);
    const draw = !winner && buttons.every(btn => btn != null);
    const gameOver = winner || draw;
    const statusMsg = draw ? "It's a Draw!" : winner ? `Winner: ${winner}` : `Next Player: ${turn}`;

    return (
        <div className="container">
        <h1>Tic-Tac-Toe</h1>
        <p id="status">{statusMsg}</p>
        <div className="board">
        { buttons.map((btn, index) => (
            <button className="square" key={index} disabled={gameOver || btn} onClick={() => handleClick(buttons, index)}
            >{buttons[index]}</button>
        ))}
        </div>
        <button id="reset" onClick={resetGame}>Reset Game</button>
        </div>
    );
}
