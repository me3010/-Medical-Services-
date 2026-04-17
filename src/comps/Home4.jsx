import React from 'react'

const Home4 = () => {
   const data=[ {
    name: "Dr. Ahmed Salah",
    title: "Cardiologist",
    desc: "Specializes in heart health and cardiovascular treatments.",
    c1: "from-blue-300",
    c2:"to-[oklch(0.55_0.08_263.28)]",
    c3:"text-white ",c4:"text-[oklch(0.53_0.09_254.79)]"
  },
  {
    name: "Dr. Sara Hany",
    title: "Pediatrician",
    desc: "Dedicated to children's health and wellness.",
c1: "from-[oklch(0.8_0.09_251.86)]",
    c2:"to-[oklch(0.79_0.07_324.46)]" ,  c3:"text-[oklch(0.68_0.15_343.31)] ",
    c4:"text-[oklch(0.68_0.15_343.31)]" },
    
  {
    name: "Dr. Youssef Ali",
    title: "Orthopedic Surgeon",
    desc: "Expert in bone and joint surgeries and recovery.",
    img: "https://i.pravatar.cc/150?img=3",
    c1: "from-blue-300",
    c2:"to-[oklch(0.55_0.08_263.28)]",  c3:"text-white " 
    ,c4:"text-[oklch(0.53_0.09_254.79)]"
  },
  {
    name: "Dr. Mona Farid",
    title: "Dermatologist",
    desc: "Provides skin care solutions and treatment plans.",
c1: "from-[oklch(0.8_0.09_251.86)]",
    c2:"to-[oklch(0.79_0.07_324.46)]",  c3:"text-[oklch(0.68_0.15_343.31)]"  
  ,c4:"text-[oklch(0.68_0.15_343.31)]" }
]

  return (
    <div className=' w-full px-6   text-center   pt-22  min-h-screen'> 
    <h1 className='   text-5xl font-bold text-blue-300'>Our Expert Doctors</h1>
    <p className='   text-2xl mt-5 mb-16' >Our expert medical team committed to improving patient health.</p>
 
    <div  className=' grid   gap-8 grid-cols-1  sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4  '>
   { data.map(e=>(<div className='     group   border-2 border-blue-300 rounded-4xl shadow-lg shadow-blue-300  hover:shadow-2xl     '>
<p className= { `     mb-5   relative     rounded-t-4xl  flex justify-center    items-center  w-full h-70   bg-gradient-to-r ${e.c1}  ${e.c2}    `}>
  <i className={ `bi bi-person-circle  text-8xl  inline-block    ${e.c3}       `}></i> 
  <div className={ `group-hover:flex    absolute bg-[oklch(0.68_0.08_287.08/0.65)]    w-full h-full rounded-t-4xl  hidden justify-center    items-center `}>
    <div className=' flex justify-between gap-3'>
      <a  className=' block bg-white rounded-full  py-2  size-12  hover:bg-blue-100' href="#"><i className={ `bi bi-facebook text-2xl block  ${e.c4}  `}></i></a>
            <a  className=' block bg-white  rounded-full  py-2  size-12 hover:bg-blue-100' href="#"><i className={ `bi bi-twitter text-2xl  ${e.c4}  `}></i></a>
      <a  className=' block bg-white rounded-full  py-2  size-12 hover:bg-blue-100' href="#"><i className={ `bi bi-whatsapp text-2xl  ${e.c4}  `}></i> </a>
  

    </div>
    </div> 
   </p>
  <div  className=' px-5 pb-7'> 
<p className='text-2xl font-bold mb-1  '> {e.name}</p>
<p className={ ` mb-4   ${e.c4}   `}>{e.title}</p>
<p className='text-blue-300 '>  {e.desc}</p>

 </div>
</div>))}     
 
    </div>

     </div>
  )
}

export default React.memo(Home4)