interface ToastProps {
  message: string;
  onClose: () => void;
  show: boolean;
}

export default function Toast({ message, show, onClose }: ToastProps) {
  if (!show) return null;

  return (
    <div
      className="fixed bottom-6 right-6 z-50 transition-all duration-300 ease-out"
      style={{
        transform: show ? 'translateY(0)' : 'translateY(100px)',
        opacity: show ? 1 : 0,
      }}
    >
      <div className="bg-green-50 border border-green-200 rounded-lg shadow-xl p-4 flex items-center gap-3 min-w-[300px]">
        <div className="flex-shrink-0">
          <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-green-800">{message}</p>
        </div>
        <button
          onClick={onClose}
          className="flex-shrink-0 text-green-600 hover:text-green-800 transition-colors p-1 hover:bg-green-100 rounded"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
