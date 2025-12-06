import React, { useState,useEffect } from 'react'
import { MdDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { FaSave } from "react-icons/fa";


const Todo = () => {

    const [todo,setTodo]=useState([]);
    const [newTodo,setNewTodo]=useState("");
    const [editIndex,setEditIndex]=useState(null);
    const [editValue,setEditValue]=useState("");



    useEffect(()=>{
        const savedTodos= localStorage.getItem("todos");
        if(savedTodos){
            setTodo(JSON.parse(savedTodos))
        }
    },[])

    useEffect(()=>{
        localStorage.setItem("todos",JSON.stringify(todo))
    },[todo])

    const handleInputChange=(e)=>{
        setNewTodo(e.target.value);
    }





    const addTask=()=>{

        if(newTodo.trim()){

            setTodo([...todo,{text: newTodo, completed: false}])
            setNewTodo("")
        }
    }
    
    const handleKeyDown=(e)=>{
        if(e.key==="Enter"){
            addTask();
        }
    }

    const deleteTask=(index)=>{
        setTodo(todo.filter((_,i)=>i!==index))
    }

    const handleComplete=(index)=>{
        const updated=[...todo];
        updated[index].completed=!updated[index].completed;
        setTodo(updated)
    }


    const startEditing=(index,text)=>{
        setEditIndex(index);
        setEditValue(text)
    }


    const saveEdit=()=>{
        
        if(!editValue.trim()) return;
        const updated=[...todo];
        updated[editIndex].text=editValue;
        setTodo(updated);
        setEditIndex(null);
        setEditValue("")
        }
    return (
        <>
            <div className='bg-emerald-500  text-white p-10 flex flex-col gap-5 rounded-2xl w-100'>
                <h1 className='font-bold text-center text-3xl text-black'>Todo App</h1>

                <div>
                    <input 
                    type="text"
                    placeholder='Add New Task'
                    value={newTodo}
                    onChange={handleInputChange} 
                    onKeyDown={handleKeyDown}

                    className='p-3 rounded-4xl flex-5 bg-green-400 outline-0 w-full placeholder:text-green-800  text-black'
                     />
                    <button 
                    onClick={addTask}
                    className='p-3 flex-1 bg-emerald-600 rounded-4xl font-bold -m-20 text-white w-20 cursor-pointer hover:scale-105 active:scale-100'
                    >Add</button>
                </div>

            <ol>
                {todo.map((task,index)=>
                    <li key={index}
                    className=' bg-blue-500 mb-3 p-3 rounded-4xl flex justify-between text-white pl-5 cursor-pointer hover:scale-101'
                    
                   
                    >

                    {editIndex===index?(
                        <>
                        <input type="text" className='bg-white text-black p-1 rounded outline-0' 
                        value={editValue}
                        onChange={(e)=>setEditValue(e.target.value)}
                        />
                        <button onClick={saveEdit} className='text-sm bg-emerald-600 rounded-4xl p-2 font-bold cursor-pointer hover:text-green-200 hover:scale-105'><FaSave />
</button>
                        </>
                    ):(

                        <>
                        <span
                        onClick={()=>handleComplete(index)}

                        className={` hover:text-gray-200 ${task.completed?"line-through":""}`}
                        
                        >{task.text}</span>

                        <span className='text-xl'>
                        <button 
                        onClick={()=>startEditing(index,task.text)}
                        className=' hover:text-gray-200 active:text-black active:scale-100 hover:scale-105 cursor-pointer'><FaEdit/></button>
                        <button onClick={()=>deleteTask(index)} className=' hover:text-gray-200 active:text-black active:scale-100 hover:scale-105 cursor-pointer'><MdDelete/></button>
                    </span>
                        </>
                    )

                    }
                    </li>
                )}
            </ol>
               
            </div>
        </>
    )
}

export default Todo