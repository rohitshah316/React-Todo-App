import React from 'react'
import Todo from './Components/Todo'

const App = () => {
  return (
    <div className='flex justify-center items-center h-screen bg-emerald-800 overflow-auto'>
      <Todo/>
    </div>
  )
}

export default App