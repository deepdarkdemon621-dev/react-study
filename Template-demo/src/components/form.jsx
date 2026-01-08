function Defalutform({
    onAdd
}){
     function handleclickbtn(fun){
          console.log("we clicked btn")
      }
      function handlesubmit(e){
        e.preventDefault();
        console.log("for submit",e)
    
      }
      function handlechange(e){
        console.log(e.target.value)
      }
    return(
       <div className="p-8 bg-red-200">
            <button onClick={handleclickbtn(()=>{console.log("we dont need click btn")})} className='py-2 px-4 text-xl shadow-md border-2 bg-orange-200 border-orange-600 text-slate-600 rounded-md hover:bg-amber-600 hover:text-white cursor-pointer transition-all'>do sh</button>
            <input onChange={handlechange} type="text" className='border-2 rounded-md border-slate-600' />
            <button onClick={()=>{console.log("we dont need click btn")}} className='py-2 px-4 text-xl shadow-md border-2 bg-orange-200 border-orange-600 text-slate-600 rounded-md hover:bg-amber-600 hover:text-white cursor-pointer transition-all'>do nothing</button>
            <button onClick={handlesubmit} className='py-2 px-4 text-xl shadow-md border-2 bg-orange-200 border-orange-600 text-slate-600 rounded-md hover:bg-amber-600 hover:text-white cursor-pointer transition-all'>submit</button>
            <input onChange={(e)=>{console.log("this is anymous funtion ",e.target.value)}} type="text" className='border-2 rounded-md border-slate-600' />
            <button onClick={onAdd} className='py-2 px-4 text-xl shadow-md border-2 bg-orange-200 border-orange-600 text-slate-600 rounded-md hover:bg-amber-600 hover:text-white cursor-pointer transition-all'>++</button>

          </div>
    )

}

export default Defalutform;