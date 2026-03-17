import Rolling from "./components/rollinng";
import { useEffect, useState } from "react";

function App() {

  function currentTime() {
    const now = new Date();
    return{
      hours:now.getHours(),
      minutes:now.getMinutes(),
      seconds:now.getSeconds()
    }
  }

  const [{hours,minutes,seconds} ,setTime] = useState(currentTime)

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(currentTime())
    }, 1000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="h-screen w-screen bg-linear-to-br from-[#dcdadb] to-[#9fa1a0] flex items-end justify-center">
      <div className="absolute h-full w-full flex justify-center items-center z-20">
      </div>
      <div className="flex gap-16 p-7">
        <div className="flex gap-10">
          {Rolling(2, Math.floor(hours / 10))}
          {Rolling(9, hours % 10)}
        </div>
        <div className="flex gap-10">
          {Rolling(5, Math.floor(minutes / 10))}
          {Rolling(9, minutes % 10)}
        </div>
        <div className="flex gap-10">
          {Rolling(5, Math.floor(seconds / 10))}
          {Rolling(9, seconds % 10)}
        </div>
      </div>
    </div>
  )
}

export default App
