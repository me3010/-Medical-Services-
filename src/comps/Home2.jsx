import React from 'react'

const Home2 = () => {
    const data=[{
        icon:"bi bi-chat-dots",
        p1:"Online Medical Consultation",
        p2:"Providing professional medical advice to help patients understand their health conditions and choose the right treatment.",
        p3:"Specialist Doctor Consultation",
        p4:"Personalized Health Advice",
        p5:"Preventive Health Guidance",
    },
    {
        icon:"bi bi-heart-pulse",
        p1:"Health Diagnosis Support",
        p2:"Helping patients identify potential health issues through professional guidance and modern medical tools.",
        p3:"Accurate Health Assessment",
        p4:"Early Disease Detection",
        p5:"Medical Test Guidance",
    },
    {
        icon:"bi bi-bandaid",
        p1:"Treatment & Care Solutions",
        p2:"Personalized Treatment Plans Offering tailored medical solutions and care plans designed to improve patient health and recovery.",
        p3:"Personalized Treatment Plans",
        p4:"Ongoing Medical Care",
        p5:"Recovery Support Programs",
    },
]

  return (
    <div className=' w-full px-6      pt-35  min-h-screen'> 
    <h1 className=' text-center text-5xl font-bold text-blue-300'>Our Medical Services</h1>
    <p className=' text-center text-2xl mt-5 mb-4 ' >We provide a wide range of medical services and products to support better healthcare.</p>
    <p className='  w-26 h-1.5 bg-blue-300 rounded-2xl  mb-16 mx-auto'></p>

    <div  className=' grid   gap-8 grid-cols-1  md:grid-cols-2 lg:grid-cols-3  '>
   { data.map(e=>(<div className='p-8   group border-2 border-blue-300 rounded-2xl  hover:shadow-2xl hover:shadow-blue-300 hover:border-blue-400  '>
<p className="   mb-9 group-hover:bg-blue-400   bg-blue-300 rounded-lg w-fit p-4"><i className={`${e.icon} text-white text-4xl group-hover:text-black `}></i></p>
<p className='text-2xl font-bold mb-4'> {e.p1}</p>
<p className='text-blue-300 mb-4'>{e.p2}</p>
<p><i className="bi bi-check-lg text-blue-300 text-2xl mr-1"></i> {e.p3}</p>
<p><i className="bi bi-check-lg text-blue-300 text-2xl mr-1"></i> {e.p4}</p>
<p className='mb-3'><i className="bi bi-check-lg text-blue-300 text-2xl mr-1"></i> {e.p5}</p>
</div>))}     
 
    </div>

     </div>
  )
}

export default React.memo(Home2)