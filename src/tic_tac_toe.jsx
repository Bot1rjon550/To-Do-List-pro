import { useState } from "react";

export default function App() {
	const [cells, setCells] = useState(Array(9).fill(null));
	const [isX, setIsX] = useState(true);

	const checkWinner = (arr) => {
		const wins = [
			[1, 2, 3],
			[4, 5, 6],
			[7, 8, 9],
			[1, 4, 7],
			[2, 5, 8],
			[3, 6, 9],
			[1, 5, 9],
			[3, 5, 7],
		];
		for (let [a, b, c] of wins) {
			if (arr[a] && arr[a] === arr[b] && arr[a] === arr[c]) {
				return arr[a];
			}
		}
		return null;
	};
	const winner = checkWinner(cells);

	function handleClick(i) {
		if (cells[i] || winner) return;
		const next = [...cells];
		next[i] = isX ? "X" : "O";
		setCells(next);
		setIsX(!isX);
	}

	function reset() {
		setCells(Array(9).fill(null));
		setIsX(true);
	}
	return (
		<>
			<div className=" text-center mt-[50px]">
				<h1>TIC TAC TOE</h1>
				<div className="w-[300px] border-[5px] border-white grid grid-cols-3 mt-[50px] justify-center">
					{cells.map((val, idx) => (
						<button key={idx} onClick={() => handleClick(idx)} className="w-full h-[80px] text-[30px] cursor-pointer border-[1px] border-white">
							{val}
						</button>
					))}
				</div>

				<h2 className="mt-[20px] text-[50px]">{winner ? `Winner : ${winner}` : `Next Player: ${isX ? "X" : "O"}`}</h2>
				<button onClick={reset} className="mt-[50px]">
					Reset
				</button>
			</div>
		</>
	);
}
