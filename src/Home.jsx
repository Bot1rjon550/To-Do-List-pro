import { useState } from "react";

export default function Home() {
	const [gameStarted, setGameStarted] = useState(false);
	const [player1Name, setPlayer1Name] = useState("");
	const [player2Name, setPlayer2Name] = useState("");
	const [player1Symbol, setPlayer1Symbol] = useState("");
	const [player2Symbol, setPlayer2Symbol] = useState("");
	const [board, setBoard] = useState(Array(9).fill(null));
	const [isPlayer1Turn, setIsPlayer1Turn] = useState(true);
	const [winner, setWinner] = useState(null);
	const [winningLine, setWinningLine] = useState([]);
	const [moveHistory, setMoveHistory] = useState([]);

	const winningCombinations = [
		[0, 1, 2],
		[3, 4, 5],
		[6, 7, 8],
		[0, 3, 6],
		[1, 4, 7],
		[2, 5, 8],
		[0, 4, 8],
		[2, 4, 6],
	];

	const startGame = () => {
		if (player1Name.trim() && player2Name.trim() && player1Symbol && player2Symbol) {
			setGameStarted(true);
		}
	};

	const checkWinner = (currentBoard) => {
		for (let combo of winningCombinations) {
			const [a, b, c] = combo;
			if (currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]) {
				return { winner: currentBoard[a], line: combo };
			}
		}
		return null;
	};

	const handleClick = (index) => {
		if (board[index] || winner) return;

		const newBoard = [...board];
		const currentSymbol = isPlayer1Turn ? player1Symbol : player2Symbol; // Kimning navbati? 1-o'yinchi -> X, 2-o'yinchi -> O
		const currentPlayer = isPlayer1Turn ? player1Name : player2Name; // O'yinchining ismi

		newBoard[index] = currentSymbol;
		setBoard(newBoard);
		setMoveHistory([...moveHistory, { player: currentPlayer, index }]);

		const result = checkWinner(newBoard);
		if (result) {
			setWinner(isPlayer1Turn ? player1Name : player2Name);
			setWinningLine(result.line);
		} else if (newBoard.every((cell) => cell !== null)) {
			setWinner("draw");
		} else {
			setIsPlayer1Turn(!isPlayer1Turn);
		}
	};

	const restart = () => {
		setBoard(Array(9).fill(null));
		setIsPlayer1Turn(true);
		setWinner(null);
		setWinningLine([]);
		setMoveHistory([]);
	};

	const resetGame = () => {
		setGameStarted(false);
		setPlayer1Name("");
		setPlayer2Name("");
		setPlayer1Symbol("");
		setPlayer2Symbol("");
		setBoard(Array(9).fill(null));
		setIsPlayer1Turn(true);
		setWinner(null);
		setWinningLine([]);
		setMoveHistory([]);
	};

	if (!gameStarted) {
		return (
			<div className="setup-container">
				<h1>Tic Tac Toe</h1>
				<div className="setup-form">
					<div className="input-group">
						<label>1-o'yinchi</label>
						<input type="text" value={player1Name} onChange={(e) => setPlayer1Name(e.target.value)} placeholder="Ismingizni kiriting" />
					</div>
					<div className="input-group">
						<label>1-o'yinchi belgisi:</label>
						<div className="symbol-buttons">
							<button
								className={player1Symbol === "X" ? "selected" : ""}
								onClick={() => {
									setPlayer1Symbol("X");
									if (player2Symbol === "X") setPlayer2Symbol("");
								}}
							>
								X
							</button>
							<button
								className={player1Symbol === "O" ? "selected" : ""}
								onClick={() => {
									setPlayer1Symbol("O");
									if (player2Symbol === "O") setPlayer2Symbol("");
								}}
							>
								O
							</button>
						</div>
					</div>
					<div className="input-group">
						<label>2-o'yinchi ismi:</label>
						<input type="text" value={player2Name} onChange={(e) => setPlayer2Name(e.target.value)} placeholder="Ismingizni kiriting" />
					</div>
					<div className="input-group">
						<label>2-o'yinchi belgisi:</label>
						<div className="symbol-buttons">
							<button
								className={player2Symbol === "X" ? "selected" : ""}
								onClick={() => {
									setPlayer2Symbol("X");
									if (player1Symbol === "X") setPlayer1Symbol("");
								}}
							>
								X
							</button>
							<button
								className={player2Symbol === "O" ? "selected" : ""}
								onClick={() => {
									setPlayer2Symbol("O");
									if (player1Symbol === "O") setPlayer1Symbol("");
								}}
							>
								O
							</button>
						</div>
					</div>
					<button className="start-button" onClick={startGame}>
						O'yinni Boshlash
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="game-container">
			<h1>Tic-Tac-Toe</h1>

			<div className="players-info">
				<div className={`player-card ${isPlayer1Turn && !winner ? "active" : ""}`}>
					<span className="player-name">{player1Name}</span>
					<span className="player-symbol">{player1Symbol}</span>
				</div>
				<div className={`player-card ${!isPlayer1Turn && !winner ? "active" : ""}`}>
					<span className="player-name">{player2Name}</span>
					<span className="player-symbol">{player2Symbol}</span>
				</div>
			</div>

			{winner && <div className="winner-message">{winner === "draw" ? "Durrang" : `${winner} g'alaba qozondi 🎉`}</div>}

			{!winner && <div className="current-turn">Navbat: {isPlayer1Turn ? player1Name : player2Name}</div>}

			<div className="board">
				{board.map((cell, index) => (
					<button key={index} className={`cell ${winningLine.includes(index) ? "winning" : ""}`} onClick={() => handleClick(index)} disabled={!!cell || !!winner}>
						{cell}
					</button>
				))}
			</div>

			<div className="button-group">
				<button className="restart-button" onClick={restart}>
					Qaytadan O'ynash
				</button>
				<button className="reset-button" onClick={resetGame}>
					Yangi O'yin
				</button>
			</div>
		</div>
	);
}
