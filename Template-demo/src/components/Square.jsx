import {useState} from 'react'

function Square({value,onHandleClick,isHighlight}){
    // 传值
   
    // 传值进化
    // 点击事件
    
    return <div onClick={()=>onHandleClick()} className={`select-none size-12 flex items-center justify-center 
      text-4xl font-bold border
      ${isHighlight ? 'bg-blue-300' : ''}`}>
        {value}</div>
    
}


export default function  Game(){
    // 初始化棋盘数组存储XO结果
    const [history, setHistory] = useState([Array(9).fill(null)]);
    // 交替落子
    const [xIsNext, setXIsNext] = useState(true);
    // 时间回溯
    const [currentMove, setCurrentMove] = useState(0);
    const currentSquares = history[currentMove];

    function handlePlay(nextSquares) {
        // 时间回溯
        const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
        setHistory(nextHistory);
        setXIsNext(!xIsNext);

        setCurrentMove(nextHistory.length - 1);

        console.log('history',history)
  }
    // 重置棋盘
    function resetBoard(){
        setHistory([Array(9).fill(null)])
        setXIsNext(true)
    } 
    //时间回溯
    function jumpTo(nextMove){
        setCurrentMove(nextMove);
        setXIsNext(nextMove % 2 === 0);
    }

  return (
        <>
            <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} resetBoard={resetBoard}/>
            <div className="mt-4 flex flex-col gap-4">
                {
                    history.map((squares,index) =>{
                        let message;
                        if(index>0){
                            message = 'Go to move #' + index;
                        }else{
                            message = 'Go to game start';
                        }
                        return (<button onClick={()=>jumpTo(index)} className='text-xl shadow-md rounded-md bg-slate-100 text-slate-600 hover:text-slate-800 hover:bg-yellow-200 py-2 px-4 cursor-pointer ' key={index}>{message},{squares}</button>)
                    })
                }
            </div>
        </>
    
  )
}


function Board({xIsNext,squares,onPlay,resetBoard}){
    
    // 修改信息
    let status = 'Game Sater!!';
    // 接收对战信息
    let result = calculateWinner(squares?squares:null)
    const winningLine = result?.line || []
    if(result){
        status = "Winner is " + result.winner
    }else{
        if(squares.every(item => item !== null && item !== undefined)){
            status = 'No Winner and Loser!'
        }else{

            status = 'The next player is: '+ (xIsNext?'X':'O')
        }
    }

    // 点击事件
    function hanldeSquaresClick(i){
        if(squares[i]|| calculateWinner(squares)){
            console.log('result',calculateWinner(squares))
            return
        }
        const nextSquares = squares.slice()
        console.log('next',nextSquares)
        if(xIsNext){
            nextSquares[i] = 'X'

        }else{
            nextSquares[i] = 'O'

        }
        onPlay(nextSquares)
        
    }
  

  return (
    <>
        <div className='flex gap-4'>
            <h1 className='text-4xl p-4 text-slate-600'>{status}</h1>
            <button onClick={resetBoard} className='boredr-2 text-2xl bg-red-600 hover:bg-red-800 text-white cursor-pointer px-4 rounded-md shadow-md'>reset</button>
        </div>
        <div className="bg-slate-100 grid grid-cols-3 divide-x border">
            <Square onHandleClick={()=>hanldeSquaresClick(0)} value={squares[0]} isHighlight={winningLine.includes(0)} />
            <Square onHandleClick={()=>hanldeSquaresClick(1)} value={squares[1]} isHighlight={winningLine.includes(1)} />
            <Square onHandleClick={()=>hanldeSquaresClick(2)} value={squares[2]} isHighlight={winningLine.includes(2)} />
        </div>
        <div className="bg-slate-100 grid grid-cols-3 divide-x border">
            <Square onHandleClick={()=>hanldeSquaresClick(3)} value={squares[3]} isHighlight={winningLine.includes(3)} />
            <Square onHandleClick={()=>hanldeSquaresClick(4)} value={squares[4]} isHighlight={winningLine.includes(4)} />
            <Square onHandleClick={()=>hanldeSquaresClick(5)} value={squares[5]} isHighlight={winningLine.includes(5)} />
        </div>
        <div className="bg-slate-100 grid grid-cols-3 divide-x border">
            <Square onHandleClick={()=>hanldeSquaresClick(6)} value={squares[6]} isHighlight={winningLine.includes(6)} />
            <Square onHandleClick={()=>hanldeSquaresClick(7)} value={squares[7]} isHighlight={winningLine.includes(7)} />
            <Square onHandleClick={()=>hanldeSquaresClick(8)} value={squares[8]} isHighlight={winningLine.includes(8)} />
        </div>

    </>
  )
}

//井字棋胜利函数
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], // 第一行
    [3, 4, 5], // 第二行
    [6, 7, 8], // 第三行
    [0, 3, 6], // 第一列
    [1, 4, 7], // 第二列
    [2, 5, 8], // 第三列
    [0, 4, 8], // 主对角线
    [2, 4, 6]  // 副对角线
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return {
        winner:squares[a],
        line:lines[i]
      };
    }
  }
  return null;
}

// answer!!!!!!!!!
// import { useState } from 'react';

// function Square({ value, onSquareClick }) {
//   return (
//     <button className="size-16 border" onClick={onSquareClick}>
//       {value}
//     </button>
//   );
// }

// function Board({ xIsNext, squares, onPlay }) {
//   function handleClick(i) {
//     if (calculateWinner(squares) || squares[i]) {
//       return;
//     }
//     const nextSquares = squares.slice();
//     if (xIsNext) {
//       nextSquares[i] = 'X';
//     } else {
//       nextSquares[i] = 'O';
//     }
//     onPlay(nextSquares);
//   }

//   const winner = calculateWinner(squares);
//   let status;
//   if (winner) {
//     status = 'Winner: ' + winner;
//   } else {
//     status = 'Next player: ' + (xIsNext ? 'X' : 'O');
//   }

//   return (
//     <>
//       <div className="status">{status}</div>
//       <div className="board-row">
//         <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
//         <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
//         <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
//       </div>
//       <div className="board-row">
//         <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
//         <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
//         <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
//       </div>
//       <div className="board-row">
//         <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
//         <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
//         <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
//       </div>
//     </>
//   );
// }

// export default function Game() {
//   const [history, setHistory] = useState([Array(9).fill(null)]);
//   const [currentMove, setCurrentMove] = useState(0);
//   const xIsNext = currentMove % 2 === 0;
//   const currentSquares = history[currentMove];

//   function handlePlay(nextSquares) {
//     const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
//     setHistory(nextHistory);
//     setCurrentMove(nextHistory.length - 1);
//   }

//   function jumpTo(nextMove) {
//     setCurrentMove(nextMove);
//   }

//   const moves = history.map((squares, move) => {
//     let description;
//     if (move > 0) {
//       description = 'Go to move #' + move;
//     } else {
//       description = 'Go to game start';
//     }
//     return (
//       <li key={move}>
//         <button onClick={() => jumpTo(move)}>{description}</button>
//       </li>
//     );
//   });

//   return (
//     <div className="game">
//       <div className="game-board">
//         <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
//       </div>
//       <div className="game-info">
//         <ol>{moves}</ol>
//       </div>
//     </div>
//   );
// }

// function calculateWinner(squares) {
//   const lines = [
//     [0, 1, 2],
//     [3, 4, 5],
//     [6, 7, 8],
//     [0, 3, 6],
//     [1, 4, 7],
//     [2, 5, 8],
//     [0, 4, 8],
//     [2, 4, 6],
//   ];
//   for (let i = 0; i < lines.length; i++) {
//     const [a, b, c] = lines[i];
//     if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
//       return squares[a];
//     }
//   }
//   return null;
// }