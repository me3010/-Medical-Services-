import React from 'react'
 
 const Header = () => {
  return (
    <nav className='bg-blue-300  flex  flex-wrap  md:flex-nowrap      justify-between  p-5 absolute z-50 w-full shadow-lg  ' >
        <div className='   flex   flex-wrap ' >
            <h2 className=' font-bold   text-white   text-4xl'>MediZone</h2>
            <small className='  bg-white rounded-4xl  text-blue-500  ms-2  text-nowrap mb-1   h-7 py-1 px-2'>HealthMark Agency</small>
        </div>
        <div className='    lg:flex  md:flex justify-between  text-white  text-xl   hidden items-center lg:gap-8  gap-5'>
            <a href="#"  className='inline-block    hover:text-indigo-100 text-center  '>Home</a>
                        <a href="#" className='inline-block   hover:text-indigo-100    '>Support</a>
            <a href="#" className='inline-block  hover:text-indigo-100 text-center  '>Our Care</a>
            <a href="#" className='inline-block  hover:text-indigo-100  '>Experts</a>
            <a href="#" className='inline-block  hover:text-indigo-100  text-center  '>Reach Us</a>
 
          </div>
        <div className='flex justify-between items-center mx-1  '>
  <button className='cursor-pointer bg-white hover:bg-blue-100  font-bold    text-lg hover:shadow-lg hover:shadow-white text-blue-400 rounded-xl px-3 py-2    '>
    Get  Advice
  </button>
</div>
        
    </nav>
  )
}

export default  React.memo(Header)