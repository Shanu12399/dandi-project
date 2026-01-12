import { Api } from '@/types';
import ApiTable from './ApiTable';
import { TooltipState } from '@/types';

interface ApiKeysSectionProps {
  apis: Api[];
  loading: boolean;
  viewingKeyId: string | null;
  tooltip: TooltipState;
  onAddClick: () => void;
  onViewKey: (api: Api) => void;
  onCopyKey: (api: Api) => void;
  onEdit: (api: Api) => void;
  onDelete: (id: string) => void;
  onTooltipShow: (e: React.MouseEvent<HTMLButtonElement>, text: string) => void;
  onTooltipHide: () => void;
}

export default function ApiKeysSection({
  apis,
  loading,
  viewingKeyId,
  tooltip,
  onAddClick,
  onViewKey,
  onCopyKey,
  onEdit,
  onDelete,
  onTooltipShow,
  onTooltipHide,
}: ApiKeysSectionProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">API Keys</h2>
          <button
            onClick={onAddClick}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
          >
            + Add API
          </button>
        </div>
        <p className="mt-2 text-sm text-gray-600">
          The key is used to authenticate your requests to the{' '}
          <a href="#" className="text-purple-600 hover:underline">
            Research API
          </a>
          . To learn more, see the{' '}
          <a href="#" className="text-purple-600 hover:underline">
            documentation page
          </a>
          .
        </p>
      </div>

      {loading ? (
        <div className="p-12 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
          <p className="mt-4 text-gray-500">Loading APIs...</p>
        </div>
      ) : apis.length === 0 ? (
        <div className="p-12 text-center">
          <p className="text-gray-500">No APIs created yet. Click "Add API" to get started.</p>
        </div>
      ) : (
        <ApiTable
          apis={apis}
          viewingKeyId={viewingKeyId}
          onViewKey={onViewKey}
          onCopyKey={onCopyKey}
          onEdit={onEdit}
          onDelete={onDelete}
          onTooltipShow={onTooltipShow}
          onTooltipHide={onTooltipHide}
        />
      )}
    </div>
  );
}
