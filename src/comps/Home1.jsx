import React from 'react'

const Home1 = () => {
  return (
    <div className=' w-full px-6     pt-25  min-h-screen '> 
     <div className='   grid   grid-cols-1 lg:grid-cols-2  gap-13  pt-20'>
        <div  className='    space-y-8'>
            <h1 className=' font-bold text-6xl   '>We Create <span className='text-blue-300'> Innovative Medical </span>   Care for You</h1>
<p className='text-2xl '>We offer complete healthcare solutions to improve outcomes and streamline medical services with innovative approaches.</p>
<div className=' flex justify-between text-xl'>
    <p> <i className="bi bi-check-circle-fill text-blue-300 text-2xl mr-1"></i> 10+ Yrs of Care</p>
    <p> <i className="bi bi-check-circle-fill text-blue-300 text-2xl mr-1"></i> 500+ Success Stories</p>
    <p> <i className="bi bi-check-circle-fill text-blue-300 text-2xl mr-1"></i> Medical Experts</p>
</div>
<div className=' flex  justify-center gap-5'>
      <button className='cursor-pointer text-white    focus:ring-5 focus:ring-blue-200  hover:bg-blue-500  font-bold    text-2xl hover:shadow-lg hover:shadow-blue-400 bg-blue-400 rounded-xl px-8 py-4  max-w-lg '>
  Start Your Care
  </button>
    <button className='cursor-pointer bg-white hover:border-blue-400  hover:text-blue-400  font-bold   border-2 border-blue-300  text-2xl   text-blue-300 rounded-xl px-8 py-4   max-w-lg '>
   <i className="bi bi-caret-right-square mr-2"></i>Play Video
  </button>

</div>
            </div>

        <div className='  rounded-3xl shadow-lg shadow-blue-200 relative  ' >
<img src="https://i.pinimg.com/1200x/fe/ad/37/fead37b34ba6a5f643c1f53126181f64.jpg" alt=""  className='rounded-3xl w-full h-full object-cover    '      />
<div className='   absolute   left-center  left-[45%]  lg:left-[-30px] shadow-lg shadow-blue-200  bottom-[-30px] border-blue-300  border-2 bg-white flex justify-between bottom-0 p-3 rounded-2xl     items-center  gap-3  '> <i className="text-blue-300  bi bi-person-circle inline-block text-5xl"></i>
<p>Satisfied Clients
  <p className=' font-bold text-blue-300 text-3xl '>+500</p>
</p>
 </div>
        </div>
      </div>
     </div>
  )
}

export default React.memo(Home1)