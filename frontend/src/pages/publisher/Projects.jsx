import React, { useState, useEffect } from 'react';
import { MoreHorizontal, Edit, Copy, Trash2, Archive, ExternalLink, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { get, post, del } from '../../utils/apiClient';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const data = await get('/marketplace/publisher/projects/');
      setProjects(Array.isArray(data) ? data : (data.results || []));
    } catch (err) {
      console.error("Failed to fetch projects", err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'published': return <span className="badge badge-success">Published</span>;
      case 'pending_review': return <span className="badge badge-warning">Pending Review</span>;
      case 'draft': return <span className="badge badge-neutral">Draft</span>;
      case 'rejected': return <span className="badge badge-danger">Rejected</span>;
      case 'archived': return <span className="badge badge-neutral">Archived</span>;
      default: return <span className="badge badge-neutral">{status}</span>;
    }
  };

  const handleDuplicate = async (id) => {
    try {
      await post(`/marketplace/publisher/projects/${id}/duplicate/`, {});
      fetchProjects();
    } catch (err) {
      console.error("Failed to duplicate project", err);
      alert("Failed to duplicate project");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      try {
        await del(`/marketplace/publisher/projects/${id}/`);
        fetchProjects();
      } catch (err) {
        console.error("Failed to delete project", err);
        alert("Failed to delete project");
      }
    }
  };
  
  const handleArchive = async (id) => {
      try {
        await post(`/marketplace/publisher/projects/${id}/archive/`, {});
        fetchProjects();
      } catch (err) {
        console.error("Failed to archive project", err);
        alert("Failed to archive project");
      }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1>My Projects</h1>
          <p>Manage your uploaded items, track statuses, and publish updates.</p>
        </div>
        <Link to="/publisher/projects/upload" className="btn btn-primary">
          <Plus size={16} style={{ marginRight: '0.5rem' }} /> Upload New Project
        </Link>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--surface)', borderBottom: '1px solid var(--border)' }}>
              <th style={thStyle}>Project Name</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Price</th>
              <th style={thStyle}>Version</th>
              <th style={thStyle}>Last Updated</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="6" style={{textAlign: 'center', padding: '2rem'}}>Loading projects...</td></tr>
            ) : projects.length === 0 ? (
              <tr><td colSpan="6" style={{textAlign: 'center', padding: '2rem'}}>No projects found. Upload your first project!</td></tr>
            ) : (
              projects.map(project => (
                <tr key={project.id} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={tdStyle}>
                    <div style={{ fontWeight: '500' }}>{project.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>{project.id}</div>
                  </td>
                  <td style={tdStyle}>{getStatusBadge(project.status)}</td>
                  <td style={tdStyle}>{project.currency === 'USD' ? '$' : '₹'}{project.price}</td>
                  <td style={tdStyle}>{project.version}</td>
                  <td style={tdStyle}>{new Date(project.created_at).toLocaleDateString()}</td>
                  <td style={tdStyle}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 32px)', gap: '0.5rem' }}>
                      <Link to={`/publisher/projects/${project.id}/edit`} className="icon-btn" title="Edit" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'inherit' }}><Edit size={16} /></Link>
                      <button className="icon-btn" title="Duplicate" onClick={() => handleDuplicate(project.id)}><Copy size={16} /></button>
                      {project.status === 'published' ? (
                        <button className="icon-btn" title="Archive" onClick={() => handleArchive(project.id)}><Archive size={16} /></button>
                      ) : (
                        <div></div>
                      )}
                      <button className="icon-btn" style={{color: '#ff4444'}} title="Delete" onClick={() => handleDelete(project.id)}><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const thStyle = { padding: '1rem 1.5rem', fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--muted)', fontWeight: '600' };
const tdStyle = { padding: '1rem 1.5rem', verticalAlign: 'middle', fontSize: '0.875rem' };

export default Projects;
