interface TooltipProps {
  show: boolean;
  text: string;
  x: number;
  y: number;
}

export default function Tooltip({ show, text, x, y }: TooltipProps) {
  if (!show) return null;

  return (
    <div
      className="fixed z-[60] pointer-events-none"
      style={{
        left: `${x}px`,
        top: `${y}px`,
        transform: 'translate(-50%, -100%)',
      }}
    >
      <div className="bg-gray-900 text-white text-xs rounded-lg py-2 px-3 shadow-lg whitespace-nowrap mb-2">
        {text}
        <div className="absolute left-1/2 top-full -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
      </div>
    </div>
  );
}
