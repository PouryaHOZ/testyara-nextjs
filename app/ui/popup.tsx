'use client'
import { useState, useEffect } from 'react';

export default function Popup({
  children,
  show,
  setShow,
  onAccept,
  onCancel,
}: {
  children: React.ReactNode;
  show: boolean;
  setShow: React.Dispatch<React.SetStateAction<boolean>>;
  onAccept?: () => void;
  onCancel?: () => void;
}) {
  const [popupState, setPopupState] = useState({
    opacity: '0%',
    pointerEvents: 0,
  });

  useEffect(() => {
    setPopupState(show ? { opacity: '100%', pointerEvents: 1 } : { opacity: '0%', pointerEvents: 0 });
  }, [show]); // This will update the popup state whenever `show` changes

  return (
    <div
      style={{
        opacity: popupState.opacity,
        pointerEvents: popupState.pointerEvents ? 'all' : 'none',
      }}
      className="duration-500 w-full h-full fixed top-0 right-0 backdrop-blur z-[1000] transition-all"
    >
      {/* Background Overlay */}
      {onCancel && <div
        className="w-full h-full fixed bg-gray-500 opacity-50 flex justify-center items-center"
        onClick={() => {setShow(false);onCancel()}} // Close the popup when clicking on the background
      />}
      {/* Popup Content */}
      <div className="flex flex-col bg-white fixed top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 rounded-2xl w-96 h-fit p-2 gap-5">
      {onCancel && <div
          className="float-right text-red-500 cursor-pointer"
          onClick={() => {setShow(false);onCancel()}} // Close the popup when clicking on the 'X'
        >
          X
        </div>}
        <div className="mx-auto">{children}</div>
        {onAccept && <button
          className="mx-auto text-lg font-bold"
          onClick={() => {setShow(false); onAccept()}} // Close the popup when clicking the button
        >
          اتمام
        </button>}
      </div>
    </div>
  );
}
