import {useState} from 'react'

function Mybutton(){
  return(
    <div>
      {/* 绑定点击事件 */}
       <button className='border py-3 px-8 cursor-pointer' onClick={handleButtonClick}>i am a button</button>
    </div>
  );
}

const lover={
  trueHeart:true,
 
};

const Mylove1 = () =>{
    
  const lover={
    name:'judy'
  };

  return(
    <div>
      
       <button className='border py-2 px-4 bg-slate-100 text-center'>{lover.name}, you are my only love</button>
    </div>
  )
}
const Mylove2 = () =>{
    
  const lover={
    name:'joe'
  };

  return(
    <div>
      
       <button className='border py-2 px-4 bg-slate-100 text-center'>{lover.name}, you are my only love</button>
    </div>
  )
}

    // 渲染列表
const products = [
  { title: '卷心菜', isFruit: false, id: 1 },
  { title: '大蒜', isFruit: false, id: 2 },
  { title: '苹果', isFruit: true, id: 3 },
];
  
//响应事件

function handleButtonClick(){
  console.log('you clicked me!!!!!!')
}

// state变量-分别计数按钮
function Mybutton2(){
  const [count,setCount] = useState(0);

  function handleClick(){
    setCount(count +1);
  }

  return(
    <button onClick={handleClick} className='border py-2 px-8 bg-blue-2 hover:bg-blue-400 cursor-pointer'>
      Clicked times {count}
    </button>
  )
}

// state变量-统一计数按钮
function Mybutton3({exeCount=4,handleClickExe}){
  return(
    <button className='border-2 py-2 px-8 cursor-pointer bg-amber-200 hover:bg-orange-200 rounded-md hover:shadow-md' onClick={handleClickExe}>
      {exeCount} check out
    </button>
  )
}
export default function tictactoe() {
  // 统一计数器
    const [exeCount,setExeCount] = useState(0)

    function handleClickExe(){
      setExeCount(exeCount+1)
    }

   const listItems = products.map(product =>
    <li
      key={product.id}
      style={{
        color: product.isFruit ? 'magenta' : 'darkgreen'
      }}
    >
      {product.title}
    </li>
  );

  return (
    <div>
      
       <h1>welcome to my tic-tac-toe</h1>
       <div>
        <ul>{listItems}</ul>
       </div>
       <Mybutton />
       {!lover.trueHeart?<Mylove1/>:<Mylove2/>}
        {/*分别计数器 */}
        <Mybutton2/>
       <Mybutton2/>
       {/* 同意计数器 */}
       <Mybutton3 exeCount={exeCount} handleClickExe={handleClickExe} />
       <Mybutton3 exeCount={exeCount} handleClickExe={handleClickExe} />
       <Mybutton3  handleClickExe={handleClickExe} />
    </div>
  )
}
