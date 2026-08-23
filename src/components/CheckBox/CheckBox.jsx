import React, { useState } from 'react'
import './CheckBox.css'
import { MdOutlineCheckBoxOutlineBlank  } from "react-icons/md";
import { IoMdCheckbox } from "react-icons/io";
export const CheckBox = ({checked=false, onClick}) => {
    return (
        <>
            <div onClick={onClick}>
            {checked && (
                <div className='checkbox checked'><IoMdCheckbox /> </div>
            )}
            {!checked && (
                <div className='checkbox unchecked'><MdOutlineCheckBoxOutlineBlank/> </div>
            )}
            </div>
        </>
    )
}
