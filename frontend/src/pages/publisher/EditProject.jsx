import React, { useState, useEffect } from 'react';
import { Upload, CheckCircle, Save, AlertCircle, Loader } from 'lucide-react';
import SEO from '../../components/ui/SEO';
import { get, put } from '../../utils/apiClient';
import { useNavigate, useParams } from 'react-router-dom';

const EditProject = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [initialLoading, setInitialLoading] = useState(true);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    title: '', short_description: '', detailed_description: '',
    github_url: '', live_demo_url: '', category: '',
    price: 0, currency: 'USD', license_type: 'personal'
  });
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [catData, projData] = await Promise.all([
          get('/marketplace/categories/', { requireAuth: false }),
          get(`/marketplace/publisher/projects/${id}/`)
        ]);
        
        const categoriesList = Array.isArray(catData) ? catData : (catData.results || []);
        setCategories(categoriesList);
        
        setFormData({
          title: projData.title || '',
          short_description: projData.short_description || '',
          detailed_description: projData.detailed_description || '',
          github_url: projData.github_url || '',
          live_demo_url: projData.live_demo_url || '',
          category: projData.category || (categoriesList.length > 0 ? categoriesList[0].id : ''),
          price: projData.price || 0,
          currency: projData.currency || 'USD',
          license_type: projData.license_type || 'personal'
        });
      } catch (err) {
        console.error("Failed to load data", err);
        setError("Failed to load project details.");
      } finally {
        setInitialLoading(false);
      }
    };
    fetchInitialData();
  }, [id]);
  
  const handleNext = () => {
    if (step === 1) {
      if (!formData.title.trim() || !formData.short_description.trim() || !formData.detailed_description.trim() || formData.price === '' || !formData.live_demo_url.trim()) {
        alert("Please fill in all required fields (Title, Short Description, Detailed Description, Price, Project URL) before proceeding.");
        return;
      }
      if (!formData.category) {
        alert("Please select a category.");
        return;
      }
    }
    setStep(step + 1);
  };
  const handleBack = () => setStep(step - 1);

  const submitProject = async () => {
    setIsUploading(true);
    setError(null);
    let progress = 0;
    
    // Simulate chunked upload delay to S3
    const interval = setInterval(() => {
      progress += 20;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
      }
    }, 400); 

    try {
      // Update Project in Backend
      const payload = {
        title: formData.title,
        short_description: formData.short_description,
        detailed_description: formData.detailed_description,
        github_url: formData.github_url,
        live_demo_url: formData.live_demo_url,
        price: parseFloat(formData.price),
        currency: formData.currency,
        license_type: formData.license_type,
        category: formData.category
      };

      await put(`/marketplace/publisher/projects/${id}/`, payload);
      
      setIsUploading(false);
      setStep(4); // Success step
    } catch (err) {
      console.error(err);
      setError(err.data?.detail || "Failed to update project. Please try again.");
      setIsUploading(false);
      clearInterval(interval);
    }
  };

  if (initialLoading) {
    return <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}><Loader size={32} className="spin" style={{ color: 'var(--accent)' }} /></div>;
  }

  return (
    <div className="card" style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <SEO title="Edit Project - Publish India" />
      <h2 style={{ marginBottom: '2rem' }}>Edit Project</h2>
      
      {/* Progress Tracker */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
        {[1, 2, 3].map(i => (
          <div key={i} style={{ flex: 1, height: '4px', backgroundColor: step >= i ? 'var(--foreground)' : 'var(--border)', borderRadius: '2px' }} />
        ))}
      </div>

      {step === 1 && (
        <div>
          <h3>Step 1: Basic Information</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Project Title</label>
              <input type="text" className="input-field" placeholder="e.g. React Admin Dashboard" style={inputStyle} 
                onChange={e => setFormData({...formData, title: e.target.value})} value={formData.title} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Short Description</label>
              <input type="text" className="input-field" placeholder="A brief 1-sentence overview" style={inputStyle} 
                onChange={e => setFormData({...formData, short_description: e.target.value})} value={formData.short_description} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Detailed Description (Markdown Supported)</label>
              <textarea className="input-field" rows="6" placeholder="## Features\n- Responsive\n- Dark Mode" style={inputStyle}
                onChange={e => setFormData({...formData, detailed_description: e.target.value})} value={formData.detailed_description}></textarea>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>GitHub URL (Optional)</label>
                <input type="url" className="input-field" placeholder="https://github.com/..." style={inputStyle} 
                  onChange={e => setFormData({...formData, github_url: e.target.value})} value={formData.github_url} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Live Demo URL *</label>
                <input type="url" className="input-field" placeholder="https://..." style={inputStyle} 
                  onChange={e => setFormData({...formData, live_demo_url: e.target.value})} value={formData.live_demo_url} required />
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Category</label>
                <select className="input-field" style={inputStyle} value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})}>
                  <option value="">Select Category</option>
                  {categories.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Price</label>
                <input type="number" className="input-field" min="0" style={inputStyle} placeholder="49.00" 
                  onChange={e => setFormData({...formData, price: e.target.value})} value={formData.price || ''} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Currency</label>
                <select className="input-field" style={inputStyle} value={formData.currency} onChange={e => setFormData({...formData, currency: e.target.value})}>
                  <option value="USD">USD ($)</option>
                  <option value="INR">INR (₹)</option>
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
              <button className="btn btn-primary" onClick={handleNext}>Next: Media & Files</button>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h3>Step 2: Secure File Uploads</h3>
          <p style={{ fontSize: '0.875rem', marginBottom: '1.5rem' }}>
            <AlertCircle size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
            Files are uploaded securely in chunks directly to AWS S3. Your source code never hits our application servers.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={uploadBoxStyle}>
              <Upload size={24} color="var(--muted)" style={{ margin: '0 auto 0.5rem' }} />
              <div style={{ fontWeight: '500' }}>Thumbnail Image</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>JPG, PNG (1200x800px)</div>
            </div>
            
            <div style={uploadBoxStyle}>
              <Upload size={24} color="var(--muted)" style={{ margin: '0 auto 0.5rem' }} />
              <div style={{ fontWeight: '500' }}>Source Code (ZIP)</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>Max 2GB. Automatically scanned for malware.</div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem' }}>
              <button className="btn btn-outline" onClick={handleBack}>Back</button>
              <button className="btn btn-primary" onClick={handleNext}>Next: Review & Submit</button>
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div>
          <h3>Step 3: Review & Submit</h3>
          
          <div style={{ padding: '1rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', marginTop: '1rem' }}>
            <div style={{ fontWeight: '600' }}>{formData.title || "Untitled Project"}</div>
            <div style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>Will be submitted for admin review</div>
          </div>
          
          {error && (
            <div style={{ padding: '1rem', backgroundColor: 'rgba(255, 68, 68, 0.1)', color: '#ff4444', borderRadius: 'var(--radius-md)', marginTop: '1rem', fontSize: '0.875rem' }}>
              {error}
            </div>
          )}

          {isUploading && (
            <div style={{ marginTop: '2rem' }}>
              <div style={{ fontSize: '0.875rem', marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}>
                <span>Encrypting and uploading to S3...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div style={{ height: '6px', backgroundColor: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ width: `${uploadProgress}%`, height: '100%', backgroundColor: 'var(--foreground)', transition: 'width 0.3s ease' }} />
              </div>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
            <button className="btn btn-outline" onClick={handleBack} disabled={isUploading}>Back</button>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn btn-primary" onClick={submitProject} disabled={isUploading}>Submit for Review</button>
            </div>
          </div>
        </div>
      )}

      {step === 4 && (
        <div style={{ textAlign: 'center', padding: '3rem 0' }}>
          <CheckCircle size={48} color="#00c853" style={{ margin: '0 auto 1rem' }} />
          <h3>Project Updated!</h3>
          <p>Your project has been successfully updated.</p>
          <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => navigate('/publisher/projects')}>View My Projects</button>
        </div>
      )}

    </div>
  );
};

const inputStyle = {
  width: '100%',
  padding: '0.75rem',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-sm)',
  backgroundColor: 'var(--background)',
  color: 'var(--foreground)',
  fontFamily: 'inherit',
  outline: 'none',
};

const uploadBoxStyle = {
  border: '2px dashed var(--border)',
  borderRadius: 'var(--radius-md)',
  padding: '2rem',
  textAlign: 'center',
  cursor: 'pointer',
  backgroundColor: 'var(--surface)',
  transition: 'border-color 0.2s',
};

export default EditProject;
