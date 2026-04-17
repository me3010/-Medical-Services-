import React from 'react'

const Home3 = () => {
    const all= [ {
        p1:"+500",
        p2:"Serving Patients Globally"
    },
    {
        p1:"+1500",
        p2:"Successful Treatments"
    },{
        p1:"+1000",
        p2:"Medical Experts"
    },{
        p1:"+20",
        p2:"Professional Experience"
    },
 ]
  return (
    <div className='w-full px-15  place-content-center grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 justify-center  text-center items-center gap-20 lg:grid-cols-4  bg-gradient-to-r from-blue-300 to-[oklch(0.55_0.08_263.28)]   mt-23  min-h-[280px] '>
       {
        all.map(e=>( 
        <div className='  text-white    '>

            <h1 className=' font-bold text-7xl mb-3'>{e.p1}</h1>
            <p className='text-2xl'>{e.p2}</p>
         </div>
         ))
       }  
         
        </div>
  )
}

export default React.memo(Home3)