import React from 'react';
import { Crosshair as CrosshairIcon } from 'lucide-react';

const Crosshair = () => {
  return (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
      <CrosshairIcon className="w-8 h-8 text-white opacity-80" strokeWidth={1.5} />
    </div>
  );
};

export default Crosshair;
