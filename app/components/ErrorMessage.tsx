interface ErrorMessageProps {
  message: string;
  onDismiss?: () => void;
}

export default function ErrorMessage({ message, onDismiss }: ErrorMessageProps) {
  return (
    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
      <p className="font-medium">Error: {message}</p>
      {onDismiss && (
        <button onClick={onDismiss} className="mt-2 text-sm underline">
          Dismiss
        </button>
      )}
    </div>
  );
}
