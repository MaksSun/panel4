/* ========= src/modules/widgets/DateTimeWidget.jsx ========= */
import React, { useState, useEffect } from 'react';
import { useLocalization } from '../../localization';

export const DateTimeWidget = () => {
  const [now, setNow] = useState(new Date());
  const { t } = useLocalization();
  
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  
  const opt = { 
    weekday: "long", 
    year: "numeric", 
    month: "long", 
    day: "numeric" 
  };
  
  return (
    <>
      <div className="text-xl font-semibold text-center leading-none">
        {now.toLocaleTimeString()}
      </div>
      <div className="text-sm mt-1 text-center">
        {now.toLocaleDateString("ru-RU", opt)}
      </div>
    </>
  );
};

