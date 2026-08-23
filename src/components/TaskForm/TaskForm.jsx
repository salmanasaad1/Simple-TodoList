import React, { useState } from 'react'
import './TaskForm.css'
export const TaskForm = ({onAdd}) => {
    const [taskName, setTaskName] = useState('')
    const HandelSubmit = (e) => {
        e.preventDefault();
        if (taskName != '') {onAdd(taskName)};
        setTaskName('')
    }
    
    return (

        <>
            <div>
                <form onSubmit={HandelSubmit}>
                    {console.log(taskName)}
                    <button>+</button>
                    <input  type='text' 
                            placeholder='Add New Task' 
                            value={taskName}
                            onChange={e => setTaskName(e.target.value)}
                            />
                </form>
            </div>
        </>
    )
}
