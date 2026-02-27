import React, { useState, useEffect } from 'react';

const DigitalClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date()); 
    }, 1000);


    return () => clearInterval(timer);
  }, []); 

  const formatTime = time.toLocaleTimeString();

  return (
    <div className="flex flex-col items-center justify-center p-10 bg-slate-900 rounded-xl shadow-2xl">
      <div className="text-6xl font-mono font-bold text-white tabular-nums">
        {formatTime}
      </div>
    </div>
  );
};

export default DigitalClock;