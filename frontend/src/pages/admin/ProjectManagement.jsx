import React, { useState } from 'react';
import { Search, Filter, CheckSquare, Square, CheckCircle, XCircle, Trash2 } from 'lucide-react';

const ProjectManagement = () => {
  const [projects, setProjects] = useState([
    { id: 1, title: 'React Admin Template', publisher: 'TechCorp', status: 'pending_review', price: '$49', submitted: '2 hours ago', selected: false },
    { id: 2, title: 'Django SaaS Starter', publisher: 'JohnDoe', status: 'pending_review', price: '$129', submitted: '5 hours ago', selected: false },
    { id: 3, title: 'Figma UI Kit', publisher: 'DesignPro', status: 'published', price: '$29', submitted: '2 days ago', selected: false },
  ]);

  const toggleSelect = (id) => {
    setProjects(projects.map(p => p.id === id ? { ...p, selected: !p.selected } : p));
  };

  const toggleAll = () => {
    const allSelected = projects.every(p => p.selected);
    setProjects(projects.map(p => ({ ...p, selected: !allSelected })));
  };

  const selectedCount = projects.filter(p => p.selected).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: '0 0 0.5rem 0' }}>Project Management</h1>
          <p style={{ margin: 0, color: 'var(--muted)' }}>Review submitted code, approve listings, and execute bulk moderation.</p>
        </div>
      </div>

      {selectedCount > 0 && (
        <div style={{ padding: '1rem 1.5rem', backgroundColor: 'var(--surface)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', border: '1px solid var(--accent)' }}>
          <div style={{ fontWeight: 600 }}>{selectedCount} projects selected</div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Bulk Approve</button>
            <button className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', borderColor: 'var(--danger)', color: 'var(--danger)' }}>Bulk Reject</button>
          </div>
        </div>
      )}

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
              <th style={{ ...thStyle, width: '40px' }}>
                <button className="icon-btn" onClick={toggleAll} style={{ padding: 0 }}>
                  {projects.every(p => p.selected) ? <CheckSquare size={18} /> : <Square size={18} color="var(--muted)" />}
                </button>
              </th>
              <th style={thStyle}>Project</th>
              <th style={thStyle}>Publisher</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map(project => (
              <tr key={project.id} style={{ borderBottom: '1px solid var(--border)', backgroundColor: project.selected ? 'rgba(16, 185, 129, 0.05)' : 'transparent' }}>
                <td style={tdStyle}>
                  <button className="icon-btn" onClick={() => toggleSelect(project.id)} style={{ padding: 0 }}>
                    {project.selected ? <CheckSquare size={18} color="var(--accent)" /> : <Square size={18} color="var(--muted)" />}
                  </button>
                </td>
                <td style={tdStyle}>
                  <div style={{ fontWeight: 600 }}>{project.title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{project.price} • Submitted {project.submitted}</div>
                </td>
                <td style={tdStyle}>{project.publisher}</td>
                <td style={tdStyle}>
                  <span className={`badge ${project.status === 'pending_review' ? 'badge-primary' : 'badge-outline'}`}>
                    {project.status.replace('_', ' ')}
                  </span>
                </td>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {project.status === 'pending_review' ? (
                      <>
                        <button className="btn-text" style={{ color: '#10b981', padding: 0 }}><CheckCircle size={16} /> Approve</button>
                        <button className="btn-text" style={{ color: 'var(--danger)', padding: 0 }}><XCircle size={16} /> Reject</button>
                      </>
                    ) : (
                      <button className="icon-btn"><Trash2 size={16} color="var(--danger)" /></button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const thStyle = { padding: '1rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: '600' };
const tdStyle = { padding: '1rem 1.5rem', verticalAlign: 'middle', fontSize: '0.875rem' };

export default ProjectManagement;
