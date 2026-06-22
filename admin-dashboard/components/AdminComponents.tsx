/**
 * HOXBOX - Admin Dashboard Components
 * Reusable UI Components for Admin Dashboard
 */

import React from 'react';

// Stats Card Component
export const StatsCard: React.FC<{
  icon: string;
  label: string;
  value: string | number;
  change?: string;
  color?: string;
}> = ({ icon, label, value, change, color = '#3b82f6' }) => (
  <div style={{ ...styles.statsCard, borderLeftColor: color }}>
    <div style={styles.statsIcon}>{icon}</div>
    <div style={styles.statsContent}>
      <div style={styles.statsValue}>{value}</div>
      <div style={styles.statsLabel}>{label}</div>
      {change && <div style={styles.statsChange}>{change}</div>}
    </div>
  </div>
);

// Data Table Component
export const DataTable: React.FC<{
  columns: { key: string; label: string; render?: (value: any, item: any) => React.ReactNode }[];
  data: any[];
  onEdit?: (item: any) => void;
  onDelete?: (item: any) => void;
}> = ({ columns, data, onEdit, onDelete }) => (
  <div style={styles.tableWrapper}>
    <table style={styles.table}>
      <thead>
        <tr>
          {columns.map(col => (
            <th key={col.key} style={styles.th}>{col.label}</th>
          ))}
          {(onEdit || onDelete) && <th style={styles.th}>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {data.map((item, idx) => (
          <tr key={idx} style={styles.tr}>
            {columns.map(col => (
              <td key={col.key} style={styles.td}>
                {col.render ? col.render(item[col.key], item) : String(item[col.key] ?? '-')}
              </td>
            ))}
            {(onEdit || onDelete) && (
              <td style={styles.td}>
                <div style={styles.actionBtns}>
                  {onEdit && <button style={styles.editBtn} onClick={() => onEdit(item)}>✏️ Edit</button>}
                  {onDelete && <button style={styles.deleteBtn} onClick={() => onDelete(item)}>🗑️ Delete</button>}
                </div>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// Modal Component
export const Modal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div style={styles.modal} onClick={e => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <h3 style={styles.modalTitle}>{title}</h3>
          <button style={styles.modalClose} onClick={onClose}>×</button>
        </div>
        <div style={styles.modalBody}>{children}</div>
      </div>
    </div>
  );
};

// Form Components
export const FormInput: React.FC<{
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}> = ({ label, type = 'text', value, onChange, placeholder, required }) => (
  <div style={styles.formGroup}>
    <label style={styles.label}>{label} {required && <span style={styles.required}>*</span>}</label>
    <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={styles.input} required={required} />
  </div>
);

export const FormSelect: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  required?: boolean;
}> = ({ label, value, onChange, options, required }) => (
  <div style={styles.formGroup}>
    <label style={styles.label}>{label} {required && <span style={styles.required}>*</span>}</label>
    <select value={value} onChange={e => onChange(e.target.value)} style={styles.select}>
      {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
    </select>
  </div>
);

export const FormTextarea: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
}> = ({ label, value, onChange, rows = 4 }) => (
  <div style={styles.formGroup}>
    <label style={styles.label}>{label}</label>
    <textarea value={value} onChange={e => onChange(e.target.value)} rows={rows} style={styles.textarea} />
  </div>
);

// Button Component
export const Button: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  disabled?: boolean;
  type?: 'button' | 'submit';
}> = ({ children, onClick, variant = 'primary', disabled, type = 'button' }) => {
  const variantStyles: any = {
    primary: { backgroundColor: '#3b82f6' },
    secondary: { backgroundColor: '#64748b' },
    danger: { backgroundColor: '#dc2626' },
    success: { backgroundColor: '#22c55e' },
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled} style={{ ...styles.button, ...variantStyles[variant], ...(disabled ? styles.buttonDisabled : {}) }}>
      {children}
    </button>
  );
};

// Tabs Component
export const Tabs: React.FC<{
  tabs: { id: string; label: string }[];
  activeTab: string;
  onChange: (id: string) => void;
}> = ({ tabs, activeTab, onChange }) => (
  <div style={styles.tabs}>
    {tabs.map(tab => (
      <button key={tab.id} onClick={() => onChange(tab.id)} style={{ ...styles.tab, ...(activeTab === tab.id ? styles.tabActive : {}) }}>
        {tab.label}
      </button>
    ))}
  </div>
);

// Badge Component
export const Badge: React.FC<{
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'info';
}> = ({ children, variant = 'info' }) => {
  const variantStyles: any = {
    success: { backgroundColor: '#22c55e20', color: '#22c55e' },
    warning: { backgroundColor: '#f59e0b20', color: '#f59e0b' },
    danger: { backgroundColor: '#ef444420', color: '#ef4444' },
    info: { backgroundColor: '#3b82f620', color: '#3b82f6' },
  };
  return <span style={{ ...styles.badge, ...variantStyles[variant] }}>{children}</span>;
};

// Chart Placeholder
export const Chart: React.FC<{ title: string; data: any[] }> = ({ title, data }) => (
  <div style={styles.chart}>
    <h4 style={styles.chartTitle}>{title}</h4>
    <div style={styles.chartBars}>
      {data.map((item, idx) => (
        <div key={idx} style={styles.chartBarContainer}>
          <div style={{ ...styles.chartBar, height: `${item.value}%`, backgroundColor: item.color || '#3b82f6' }} />
          <span style={styles.chartLabel}>{item.label}</span>
        </div>
      ))}
    </div>
  </div>
);

// Search Input
export const SearchInput: React.FC<{
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}> = ({ value, onChange, placeholder = 'Search...' }) => (
  <div style={styles.searchContainer}>
    <span style={styles.searchIcon}>🔍</span>
    <input type="text" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={styles.searchInput} />
  </div>
);

// Pagination
export const Pagination: React.FC<{
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}> = ({ currentPage, totalPages, onPageChange }) => (
  <div style={styles.pagination}>
    <button style={styles.pageBtn} disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}>← Previous</button>
    <span style={styles.pageInfo}>Page {currentPage} of {totalPages}</span>
    <button style={styles.pageBtn} disabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)}>Next →</button>
  </div>
);

// Empty State
export const EmptyState: React.FC<{ icon: string; title: string; description: string }> = ({ icon, title, description }) => (
  <div style={styles.emptyState}>
    <div style={styles.emptyIcon}>{icon}</div>
    <h3 style={styles.emptyTitle}>{title}</h3>
    <p style={styles.emptyDescription}>{description}</p>
  </div>
);

// Loading Spinner
export const Spinner: React.FC = () => (
  <div style={styles.spinner}>
    <div style={styles.spinnerInner} />
  </div>
);

// Card Component
export const Card: React.FC<{
  title?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}> = ({ title, children, actions }) => (
  <div style={styles.card}>
    {title && (
      <div style={styles.cardHeader}>
        <h3 style={styles.cardTitle}>{title}</h3>
        {actions && <div>{actions}</div>}
      </div>
    )}
    <div style={styles.cardBody}>{children}</div>
  </div>
);

// Toggle Switch
export const Toggle: React.FC<{
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}> = ({ checked, onChange, label }) => (
  <label style={styles.toggleContainer}>
    <div style={{ ...styles.toggle, ...(checked ? styles.toggleChecked : {})} onClick={() => onChange(!checked)}>
      <div style={{ ...styles.toggleKnob, ...(checked ? styles.toggleKnobChecked : {})} />
    </div>
    {label && <span style={styles.toggleLabel}>{label}</span>}
  </label>
);

// Styles
const styles: any = {
  statsCard: { display: 'flex', alignItems: 'center', gap: '16px', padding: '20px', backgroundColor: '#1e293b', borderRadius: '12px', borderLeft: '4px solid #3b82f6' },
  statsIcon: { fontSize: '32px' },
  statsContent: { flex: 1 },
  statsValue: { fontSize: '28px', fontWeight: 'bold', color: '#fff' },
  statsLabel: { fontSize: '14px', color: '#94a3b8', marginTop: '4px' },
  statsChange: { fontSize: '12px', color: '#22c55e', marginTop: '4px' },
  tableWrapper: { overflowX: 'auto', backgroundColor: '#1e293b', borderRadius: '12px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '16px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #334155' },
  tr: { borderBottom: '1px solid #334155' },
  td: { padding: '16px', fontSize: '14px', color: '#e2e8f0' },
  actionBtns: { display: 'flex', gap: '8px' },
  editBtn: { padding: '6px 12px', backgroundColor: '#3b82f6', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', color: '#fff' },
  deleteBtn: { padding: '6px 12px', backgroundColor: '#dc2626', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', color: '#fff' },
  modalOverlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modal: { backgroundColor: '#1e293b', borderRadius: '12px', width: '500px', maxWidth: '90%', maxHeight: '90vh', overflow: 'auto' },
  modalHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', borderBottom: '1px solid #334155' },
  modalTitle: { fontSize: '18px', fontWeight: 'bold', color: '#fff', margin: 0 },
  modalClose: { background: 'none', border: 'none', fontSize: '24px', color: '#94a3b8', cursor: 'pointer' },
  modalBody: { padding: '20px' },
  formGroup: { marginBottom: '16px' },
  label: { display: 'block', fontSize: '14px', fontWeight: '500', color: '#e2e8f0', marginBottom: '6px' },
  required: { color: '#ef4444' },
  input: { width: '100%', padding: '10px 12px', backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '6px', color: '#fff', fontSize: '14px', boxSizing: 'border-box' },
  select: { width: '100%', padding: '10px 12px', backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '6px', color: '#fff', fontSize: '14px' },
  textarea: { width: '100%', padding: '10px 12px', backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '6px', color: '#fff', fontSize: '14px', resize: 'vertical' },
  button: { padding: '10px 20px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: '500' },
  buttonDisabled: { opacity: 0.5, cursor: 'not-allowed' },
  tabs: { display: 'flex', gap: '8px', marginBottom: '20px', borderBottom: '1px solid #334155', paddingBottom: '12px' },
  tab: { padding: '8px 16px', backgroundColor: 'transparent', border: 'none', borderRadius: '6px', color: '#94a3b8', cursor: 'pointer', fontSize: '14px', fontWeight: '500' },
  tabActive: { backgroundColor: '#3b82f6', color: '#fff' },
  badge: { display: 'inline-block', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: '600' },
  chart: { backgroundColor: '#1e293b', borderRadius: '12px', padding: '20px' },
  chartTitle: { fontSize: '16px', fontWeight: '600', color: '#fff', marginBottom: '20px' },
  chartBars: { display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', height: '150px' },
  chartBarContainer: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' },
  chartBar: { width: '40px', borderRadius: '4px 4px 0 0', minHeight: '10px' },
  chartLabel: { fontSize: '11px', color: '#94a3b8' },
  searchContainer: { position: 'relative', display: 'flex', alignItems: 'center' },
  searchIcon: { position: 'absolute', left: '12px', fontSize: '16px' },
  searchInput: { width: '300px', padding: '10px 12px 10px 40px', backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '6px', color: '#fff', fontSize: '14px' },
  pagination: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', marginTop: '20px' },
  pageBtn: { padding: '8px 16px', backgroundColor: '#334155', border: 'none', borderRadius: '6px', color: '#fff', cursor: 'pointer', fontSize: '14px' },
  pageInfo: { fontSize: '14px', color: '#94a3b8' },
  emptyState: { display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', textAlign: 'center' },
  emptyIcon: { fontSize: '64px', marginBottom: '16px' },
  emptyTitle: { fontSize: '20px', fontWeight: 'bold', color: '#fff', marginBottom: '8px' },
  emptyDescription: { fontSize: '14px', color: '#94a3b8' },
  spinner: { display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' },
  spinnerInner: { width: '40px', height: '40px', border: '4px solid #334155', borderTopColor: '#3b82f6', borderRadius: '50%', animation: 'spin 1s linear infinite' },
  card: { backgroundColor: '#1e293b', borderRadius: '12px', overflow: 'hidden' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid #334155' },
  cardTitle: { fontSize: '16px', fontWeight: '600', color: '#fff', margin: 0 },
  cardBody: { padding: '20px' },
  toggleContainer: { display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' },
  toggle: { width: '44px', height: '24px', backgroundColor: '#334155', borderRadius: '12px', position: 'relative', transition: 'background-color 0.2s' },
  toggleChecked: { backgroundColor: '#3b82f6' },
  toggleKnob: { width: '20px', height: '20px', backgroundColor: '#fff', borderRadius: '50%', position: 'absolute', top: '2px', left: '2px', transition: 'transform 0.2s' },
  toggleKnobChecked: { transform: 'translateX(20px)' },
  toggleLabel: { fontSize: '14px', color: '#e2e8f0' },
};

export default {
  StatsCard,
  DataTable,
  Modal,
  FormInput,
  FormSelect,
  FormTextarea,
  Button,
  Tabs,
  Badge,
  Chart,
  SearchInput,
  Pagination,
  EmptyState,
  Spinner,
  Card,
  Toggle,
};