import { getMethodBadgeClass } from '@/lib/utils';

interface MethodBadgeProps {
  method: string;
}

export default function MethodBadge({ method }: MethodBadgeProps) {
  return (
    <span className={`px-2 py-1 text-xs font-semibold rounded ${getMethodBadgeClass(method)}`}>
      {method}
    </span>
  );
}
