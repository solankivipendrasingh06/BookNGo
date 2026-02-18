import { ChevronLastIcon, ChevronRightIcon } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'
const DateSelect = ({dateTime,id}) => {

    const navigate = useNavigate();

    const [selected , setSelected] = useState(null)

    const  onBookHandler = () => {
        if(!selected){
            return toast('Please Select A Date')
        }
        navigate('/movies/${id}/${selected}')
        scrollTo(0,0)
    } 

    return ( 
        <div id='dateSelect' className='pt-30'>
            <div classNae='flex flex-col md:flex-row itmes-center justify-between gap-10 relative p-8 bg-priimary/10 border border-primary/20 rounded-lg'>
            <BlurCircle top="-100px" left="-100px"/>
            <BlurCircle top="-100px" right="-0px"/>

            <div className='text-lg font-semibold '>
                <p>Choose Date</p>
                <div classNamw='flex items-center gap-6 text-sm mt-5'>
                <ChevronLastIcon width={38}/>
                <span  className='grid grid-cols-3 md:flex flex-wrap md:max-w-lg gap-4'>
                    {Object.keys(dateTime).map((date) =>(
                            <button onClick={() => setSelected(date)} key={date} className={`flex flex-col itmes-center justify-center h-14 aspect-square rounded cursor-pointer ${selected===date? "bg-primary text-white " : "border border-primary/70"}`}>
                            <span>{new Date(date).getDate()}</span>
                            <span>{new Date(date).toLocaleDateString("en-US",{month:"short"})}</span>
                        </button>
                    ))}
                </span>
                <ChevronRightIcon width={38}/>
                </div>
            </div>
            <Button onClick = {onBookHandler}  className='bg-primary text-while px-8 py-2 mt-6 rounded hover:bg-primary/90 transition-all cursor-pointer'>Book Now</Button>
            </div>
        </div>
    )
}

export default DateSelect