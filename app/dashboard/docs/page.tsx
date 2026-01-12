'use client';

import Sidebar from '../../components/Sidebar';
import Header from '../../components/Header';
import { useState } from 'react';
import { SIDEBAR_WIDTH } from '@/lib/constants';

export default function DocsPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarHidden, setSidebarHidden] = useState(false);
  const sidebarMargin = sidebarHidden ? 0 : sidebarCollapsed ? SIDEBAR_WIDTH.COLLAPSED : SIDEBAR_WIDTH.EXPANDED;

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
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Documentation</h1>
              <p className="text-gray-600 mb-6">
                Comprehensive guides and API reference documentation.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-6 border border-gray-200 rounded-lg hover:border-purple-500 transition-colors">
                  <h3 className="font-semibold text-gray-900 mb-2">Getting Started</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Learn the basics and set up your first API integration.
                  </p>
                  <a href="#" className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                    Read more →
                  </a>
                </div>
                
                <div className="p-6 border border-gray-200 rounded-lg hover:border-purple-500 transition-colors">
                  <h3 className="font-semibold text-gray-900 mb-2">API Reference</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Complete API endpoint documentation and examples.
                  </p>
                  <a href="#" className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                    Read more →
                  </a>
                </div>
                
                <div className="p-6 border border-gray-200 rounded-lg hover:border-purple-500 transition-colors">
                  <h3 className="font-semibold text-gray-900 mb-2">Guides & Tutorials</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Step-by-step tutorials and best practices.
                  </p>
                  <a href="#" className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                    Read more →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
