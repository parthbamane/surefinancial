import { useEffect, useState } from "react";

export default function Loading({ onDone }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onDone) onDone(); 
    }, 4000); 

    return () => clearTimeout(timer);
  }, [onDone]);

  if (!visible) return null;

  return (
    <div className="text-center py-10">
      <div className="animate-spin h-10 w-10 mx-auto border-4 border-blue-500 border-t-transparent rounded-full"></div>
      <p className="mt-4 text-gray-600">
        Analyzing Statement…
      </p>
    </div>
  );
}
