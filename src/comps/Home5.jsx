import React from 'react'

const Home5 = () => {
  return (
    <div className='w-full    mt-23 bg-gradient-to-r from-blue-300 to-[oklch(0.55_0.08_263.28)]   pt-17  min-h-screen'>
        <div className='px-6  grid grid-cols-1 lg:grid-cols-2  mb-18 gap-15'>
<div> 
 <form className=' p-8   bg-white   space-y-7 rounded-4xl grid grid-cols-1 '>
<h1 className='text-3xl font-bold text-blue-300 '>Get in Touch</h1>
<input type="text" placeholder='Full Name' className=' focus:ring-5 focus:ring-[oklch(0.58_0.13_262.13)] bg-blue-300 rounded-2xl  text-blue-950 p-5 outline-0 ' />
<input type="email" placeholder='Email Address' className=' focus:ring-5 focus:ring-[oklch(0.58_0.13_262.13)] bg-blue-300 rounded-2xl  text-blue-950 p-5 outline-0 ' />
<textarea placeholder='Your message...'  rows={"6"}  className=' focus:ring-5 focus:ring-[oklch(0.58_0.13_262.13)] bg-blue-300 rounded-2xl  text-blue-950 p-5 outline-0 '   />
 <button className='cursor-pointer text-white hover:bg-blue-400  font-bold    text-xl hover:shadow-lg focus:ring-5 focus:ring-[oklch(0.58_0.13_262.13)] bg-blue-300 rounded-xl px-3 py-4    '>
  Send Your Inquiry
  </button>
 </form></div>

 <div className='  text-white     rounded-4xl   space-y-9 '>
<h1  className='text-3xl font-bold   '>Medical Contact Details</h1>
<div className='  space-y-4 '> 
<div className=' flex   gap-4 flex-wrap '>
<p className='  bg-white size-14  flex justify-center  items-center  rounded-2xl'><i className="bi bi-geo-alt-fill block text-blue-300 text-2xl  "></i>  </p>
<p>
    Address 
    <p className=' text-[oklch(0.87_0.02_264.84)]'>Nasr City, Cairo, Egypt</p>
 </p>
</div>
<div className=' flex   gap-4  flex-wrap '>
<p className='  bg-white size-14  flex justify-center  items-center  rounded-2xl'><i className="bi bi-telephone-fill block text-blue-300 text-2xl  "></i>  </p>
<p>
   Phone 
    <p className=' text-[oklch(0.87_0.02_264.84)]'>+20 123 456 7890</p> 
 </p>
</div>
 
 <div className=' flex   gap-4 flex-wrap  '>
<p className='  bg-white size-14  flex justify-center  items-center  rounded-2xl'><i className="bi bi-envelope-at-fill block text-blue-300 text-2xl  "></i>  </p>
<p>
  Email
    <p className=' text-[oklch(0.87_0.02_264.84)]'>contact@healthcare.com</p> 
 </p>
</div>
 </div>
<div  className='  rounded-4xl  bg-white  text-blue-300 h-47   flex justify-center  items-center'>
 <div className='flex  gap-2    items-center '>
<i class="bi bi-map-fill text-4xl"></i>
<p>Quick Links</p>
 </div>
</div>
 </div>
  
        </div>
        <hr className=' text-white' />
        <div className='px-6 py-7  gap-3 text-white grid grid-cols-1 lg:grid-cols-2'>
            <p>© 2026 MediZone. All rights reserved.</p>
            <div className=' flex  justify-end   gap-5 '>
      <a  className=' block       ' href="#"><i className={ `bi bi-facebook text-3xl   hover:text-blue-100    `}></i></a>
            <a  className=' block       ' href="#"><i className={ `bi bi-twitter text-3xl  hover:text-blue-100   `}></i></a>
      <a  className=' block          ' href="#"><i className={ `bi bi-whatsapp text-3xl  hover:text-blue-100  `}></i> </a>
        <a  className=' block          ' href="#"><i className={ `bi bi-github text-3xl hover:text-blue-100   `}></i> </a>


    </div>
        </div>
         </div>
  )
}

export default React.memo(Home5)