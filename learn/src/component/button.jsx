import React, {useState} from 'react'

function Button() {
     const [num, setNum] = useState(0)
  const kurang = ()=> {
    if(num > 0){
        setNum(num-1)
    }
  }

  const tambah = ()=>{
    if (num < 10){
        setNum(num+1)
    }
  }
  
  return (
  <div className='flex justify-center gap-[90px] h-screen items-center bg-gray-400'>    
        <button className='text-5xl font-bold' onClick={kurang}>Kurang</button>
        <span className='text-5xl border-2 p-5 rounded-[20px]'>{num}</span>
        <button className='text-5xl font-bold' onClick={tambah}>Tambah</button>
  </div>
  )
}

export default Button