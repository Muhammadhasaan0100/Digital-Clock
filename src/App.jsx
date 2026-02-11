import { useEffect, useState } from "react"


function App() {
  const [time, setTime] = useState("")
  const [dateText, setDateText] = useState("")
  
  useEffect( () => {
     function updateClock(){
      const now = new Date();
      
      let hours = now.getHours()
      let minutes= now.getMinutes()
      let seconds= now.getSeconds()
      
      //Am PM
      const ampm = hours > 12 ? "am" : "pm"
      hours = hours % 12
      hours = hours ? hours : "12"

      if(hours < 10) hours = "0" + hours
      if(minutes < 10) minutes = "0" + minutes
      if(seconds < 10) seconds = "0" + seconds
      
      setTime(`${hours}:${minutes}:${seconds} ${ampm}`)

      // Day Month 
      const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
      const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

      let day = days[now.getDay()]
      let month = months[now.getMonth()]
      let date = now.getDate()
      let year = now.getFullYear()

      setDateText(`${day}, ${month} ${date}, ${year}`)

     }
     updateClock()
     
     const interval = setInterval(updateClock,1000)
     return () => clearInterval(interval)
  },[])

  return (
    <div className="
      h-screen 
      flex justify-center items-center
      bg-[linear-gradient(to_right,#74ebd5,#ACB6E5)] 
     ">
      <div className="
         rounded-2xl
         p-[40px_70px] 
         bg-teal-50  
         shadow-[0px_8px_25px_rgba(0, 0, 0, 0.2)] 
         ">
        <h1 className="
         mb-4
         text-[40px] 
         text-center
         font-bold 
         text-[#333] 
         tracking-[2px] 
         ">
          Digital Clock
        </h1>
        <div className=" 
         text-[60px] 
         font-bold 
         text-[#007bff] 
         tracking-[3px] 
         ">
          {time}
        </div>
        <div className="
         mt-2.5 
         text-[20px] 
         text-center
         text-[#666] 
         ">
          {dateText}
        </div>
        <footer className="
         mt-6 
         text-[14px] 
         text-[#777] 
         text-center 
         ">
          made by Hasaan
        </footer>
      </div>
    </div>

  )
}

export default App
