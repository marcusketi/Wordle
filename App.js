import { useEffect, useRef, useState } from "react";
import "./App.css";
import solutions from "./wordles.json";

export default function Game() {

    const [word, setWord] = useState(() => Word());
    return (
        <Board word={word} setWord={setWord}/>
    )
}

function Board({word, setWord}) {

    const [board, setBoard] = useState(Array(5).fill(null).map(() => 
        Array(5).fill("")));
    const inputRefs = useRef([]);
    const [gameOver, setGameOver] = useState(false);
    const [resetTrigger, setResetTrigger] = useState(0);
    useEffect(() => { 
        inputRefs.current[0]?.focus(); 
    }, [resetTrigger]);

    const resetGame = () => { 
        setBoard(Array(5).fill(null).map(() => Array(5).fill("")));
        setWord(Word());
        setGameOver(false);
        setResetTrigger(prev => prev + 1);
    };

    return (
        <div className="board">
            <div className="target-word">
            {word}
            </div>
            <Squares row = {0} inputRefs={inputRefs} word={word} board={board} setBoard={setBoard} gameOver={gameOver} setGameOver={setGameOver}/>
            <Squares row = {1} inputRefs={inputRefs} word={word} board={board} setBoard={setBoard} gameOver={gameOver} setGameOver={setGameOver}/>
            <Squares row = {2} inputRefs={inputRefs} word={word} board={board} setBoard={setBoard} gameOver={gameOver} setGameOver={setGameOver}/>
            <Squares row = {3} inputRefs={inputRefs} word={word} board={board} setBoard={setBoard} gameOver={gameOver} setGameOver={setGameOver}/>
            <Squares row = {4} inputRefs={inputRefs} word={word} board={board} setBoard={setBoard} gameOver={gameOver} setGameOver={setGameOver}/>

            <div onClick={resetGame} className="newgame"> New Game </div>
        </div>
    )
}


function Squares({row, inputRefs, word, board, setBoard, gameOver, setGameOver}) {

    const rowWord = board[row].join("");
    let status;
    if (rowWord === word.toUpperCase()) {
        status = "Correct Guess!";
    } else {
        status = "Try Again!";
    }

    return (
            <div className="squares">
            <Square row={row} inputRefs={inputRefs} column = {0} word={word} board={board} setBoard={setBoard} rowWord={rowWord} gameOver={gameOver} setGameOver={setGameOver} />
            <Square row={row} inputRefs={inputRefs} column = {1} word={word} board={board} setBoard={setBoard} rowWord={rowWord} gameOver={gameOver} setGameOver={setGameOver}/>
            <Square row={row} inputRefs={inputRefs} column = {2} word={word} board={board} setBoard={setBoard} rowWord={rowWord} gameOver={gameOver} setGameOver={setGameOver}/>
            <Square row={row} inputRefs={inputRefs} column = {3} word={word} board={board} setBoard={setBoard} rowWord={rowWord} gameOver={gameOver} setGameOver={setGameOver}/>
            <Square row={row} inputRefs={inputRefs} column = {4} word={word} board={board} setBoard={setBoard} rowWord={rowWord} gameOver={gameOver} setGameOver={setGameOver}/>

            { rowWord && rowWord.length === 5 ? 
            <div className="feedback">{status}</div> : null
            }
        </div>
    )
}

function Square({row, column, inputRefs, word, board, setBoard, rowWord, gameOver, setGameOver}) {
    const [value, setValue] = useState("");
    const index = row * 5 + column;

    const handleChange = (e, row, column) => {
        const char = e.target.value;
        const newBoard = [...board];
        newBoard[row][column] = char.toUpperCase();
        setBoard(newBoard);
        setValue(char.toUpperCase());
        if (char) {
            const nextIndex = index + 1;
            if (nextIndex < 25) {
                inputRefs.current[nextIndex]?.focus();
            }
        }
    }

    const handleKeyDown = (e, value, index) => {
    if ((e.key === "Backspace" && !value && index % 5 !== 0) || (index === 0)) {
        const prevIndex = index - 1;
        if (prevIndex >= 0) {
        inputRefs.current[prevIndex]?.focus();
        }
    }
    };



    let statusClass, active; 
    if (value) { 
        if (word[column].toUpperCase() === value) { 
            statusClass = "correct";
        } else if (word.toUpperCase().includes(value)) { 
            statusClass = "present";
        } else { 
            statusClass = "absent";
        } 
    }

    if (rowWord.length === 5) {
        active = "active";
    }

    if (rowWord === word.toUpperCase()) {
        setGameOver(true);
    }
    
    return (
        <input 
        type="text" 
        maxLength={1} 
        value={board[row][column]}
        className={`square ${statusClass} ${active}`}
        onChange={(e) => handleChange(e, row, column,)} 
        onKeyDown={(e) => handleKeyDown(e, board[row][column], index)}
        ref={(el) => (inputRefs.current[index] = el)}
        onMouseDown={(e) => e.preventDefault()}
        disabled= {gameOver}
        />
    )
}

function Word() {
    const fiveLetterWords = solutions.filter(word => word.length === 5);
    let randomword = fiveLetterWords[Math.floor(Math.random() * fiveLetterWords.length)];
    return randomword;
}

