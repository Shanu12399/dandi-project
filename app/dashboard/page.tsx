'use client';

import { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import ApiModal from '../components/ApiModal';
import ErrorMessage from '../components/ErrorMessage';
import Toast from '../components/Toast';
import Tooltip from '../components/Tooltip';
import PlanCard from '../components/PlanCard';
import ApiKeysSection from '../components/ApiKeysSection';
import { useApis } from '@/hooks/useApis';
import { useApiOperations } from '@/hooks/useApiOperations';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { ApiFormData, TooltipState } from '@/types';
import { TOAST_DURATION, SIDEBAR_WIDTH } from '@/lib/constants';

const initialFormData: ApiFormData = {
  name: '',
  method: 'GET',
  endpoint: '',
  description: '',
};

export default function Dashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarHidden, setSidebarHidden] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [viewingKeyId, setViewingKeyId] = useState<string | null>(null);
  const [formData, setFormData] = useState<ApiFormData>(initialFormData);
  const [tooltip, setTooltip] = useState<TooltipState>({ show: false, text: '', x: 0, y: 0 });

  const { apis, loading, error: fetchError, refetch } = useApis();
  const { createApi, updateApi, deleteApi, error: operationError } = useApiOperations(refetch);
  const { copy, showToast, hideToast } = useCopyToClipboard(TOAST_DURATION);

  const error = fetchError || operationError;
  const isEditing = editingId !== null;
  const totalUsage = apis.reduce((sum, api) => sum + (api.usage || 0), 0);
  const sidebarMargin = sidebarHidden ? 0 : sidebarCollapsed ? SIDEBAR_WIDTH.COLLAPSED : SIDEBAR_WIDTH.EXPANDED;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEditing && editingId) {
        await updateApi(editingId, formData);
      } else {
        await createApi(formData);
      }
      setFormData(initialFormData);
      setShowModal(false);
      setEditingId(null);
    } catch (err) {
      // Error is handled by the hook
      console.error('Error in form submission:', err);
    }
  };

  const handleEdit = (api: typeof apis[0]) => {
    setFormData({
      name: api.name,
      method: api.method,
      endpoint: api.endpoint,
      description: api.description,
    });
    setEditingId(api.id);
    setShowModal(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this API?')) {
      return;
    }
    try {
      await deleteApi(id);
    } catch (err) {
      // Error is handled by the hook
      console.error('Error deleting API:', err);
    }
  };

  const handleCopy = async (api: typeof apis[0]) => {
    try {
      await copy(api.key || '');
    } catch (err) {
      alert('Failed to copy API key. Please try again.');
    }
  };

  const handleView = (api: typeof apis[0]) => {
    setViewingKeyId(viewingKeyId === api.id ? null : api.id);
  };

  const handleTooltipShow = (e: React.MouseEvent<HTMLButtonElement>, text: string) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      show: true,
      text,
      x: rect.left + rect.width / 2,
      y: rect.top - 10,
    });
  };

  const handleTooltipHide = () => {
    setTooltip({ show: false, text: '', x: 0, y: 0 });
  };

  const handleModalClose = () => {
    setShowModal(false);
    setEditingId(null);
    setFormData(initialFormData);
  };

  const handleAddClick = () => {
    setEditingId(null);
    setFormData(initialFormData);
    setShowModal(true);
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar
        isCollapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        isHidden={sidebarHidden}
        onHide={() => setSidebarHidden(!sidebarHidden)}
      />

      <div
        className="flex-1 flex flex-col transition-all duration-300"
        style={{ marginLeft: `${sidebarMargin}px` }}
      >
        <Header />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {error && <ErrorMessage message={error} onDismiss={() => {}} />}

            <PlanCard totalUsage={totalUsage} />

            <ApiKeysSection
              apis={apis}
              loading={loading}
              viewingKeyId={viewingKeyId}
              tooltip={tooltip}
              onAddClick={handleAddClick}
              onViewKey={handleView}
              onCopyKey={handleCopy}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onTooltipShow={handleTooltipShow}
              onTooltipHide={handleTooltipHide}
            />

            <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 text-center">
              <p className="text-gray-600 mb-4">
                Have any questions, feedback or need support? We'd love to hear from you!
              </p>
              <button className="px-6 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors">
                Contact us
              </button>
            </div>
          </div>
        </main>
      </div>

      <ApiModal
        isOpen={showModal}
        onClose={handleModalClose}
        onSubmit={handleSubmit}
        formData={formData}
        setFormData={setFormData}
        isEditing={isEditing}
      />

      <Tooltip show={tooltip.show} text={tooltip.text} x={tooltip.x} y={tooltip.y} />

      <Toast message="API key copied to clipboard!" show={showToast} onClose={hideToast} />
    </div>
  );
}
