import React from 'react'
const BlurCirle = ({top="auto",left="auto",bottom="auto",right="auto"}) => {
    return (
        <div className='absolute -v-50 h-59 aspectt-square rounded-full bg-primary/30 blur-3xl' 
        style={{top: top,left: left,right: right,bottom: bottom}}>
             
        </div>
    )
}
export default BlurCirle