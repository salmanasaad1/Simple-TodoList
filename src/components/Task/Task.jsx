import React, { Children, useState } from 'react'
import './Task.css'
import { CheckBox } from '../CheckBox/CheckBox'
import { MdDelete } from "react-icons/md";

export const Task = ({name, done, ontoggle, onRemove, onRename}) => {
    const [edited, setEditMode] = useState(false)
    return (
        <div className={(done? 'task done' : 'task')}>
            <CheckBox checked = {done} onClick={()=> ontoggle(!done)}/>
            {!edited && (<div className='taskname' onDoubleClick={()=> setEditMode(prev => !prev)}>
                <span>{name}</span>
            </div>)}
            {edited && (<div className='taskname'>
                <form onSubmit={e =>{ e.preventDefault(); setEditMode(false)}}> 
                    <input id='edit' type='text' value={name} onChange={e => onRename(e.target.value)}/>
                </form>
            </div>)}
                <button className='trash-btn' onClick={onRemove}>
                    <MdDelete className='trash-icon'/>
                </button>
        </div>
    )
}
