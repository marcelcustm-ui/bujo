import React from "react";

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

interface SidebarProps {
  items: NavItem[];
  activeId: string;
  onNavigate: (id: string) => void;
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

export function Sidebar({ items, activeId, onNavigate, header, footer }: SidebarProps) {
  return (
    <aside className="w-64 h-screen bg-white border-r border-slate-100 flex flex-col shadow-sm">
      {/* Header / Brand */}
      {header || (
        <div className="px-6 py-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-navy-900 to-navy-700 flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <div>
              <h1 className="font-bold text-navy-900 text-lg leading-tight">Warung Bujo</h1>
              <p className="text-xs text-slate-400">Back Office</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-body font-medium min-h-touch transition-all duration-200 ${
                isActive
                  ? "bg-navy-900 text-white shadow-navy"
                  : "text-slate-600 hover:bg-navy-50 hover:text-navy-900"
              }`}
            >
              <span className="flex-shrink-0 w-5 h-5">{item.icon}</span>
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                    isActive ? "bg-amber-500 text-navy-900" : "bg-red-100 text-red-600"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      {footer && (
        <div className="px-4 py-4 border-t border-slate-100">{footer}</div>
      )}
    </aside>
  );
}
