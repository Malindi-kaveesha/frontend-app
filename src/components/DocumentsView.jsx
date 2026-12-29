import { useState } from 'react';
import { Upload, Download, Trash2, FileText } from 'lucide-react';
import { documentApi } from '../api.js';

export default function DocumentsView({ rows, onUpload, onDelete, demoMode }) {
  const [title, setTitle] = useState('');
  const [documentType, setDocumentType] = useState('BILL_OF_LADING');
  const [shipmentRef, setShipmentRef] = useState('');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file && !demoMode) return;
    setUploading(true);
    try {
      await onUpload({ title, documentType, shipmentRef, file });
      setTitle('');
      setShipmentRef('');
      setFile(null);
      e.target.reset();
    } finally {
      setUploading(false);
    }
  };

  const formatSize = (bytes) => {
    if (!bytes) return '-';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <>
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Upload Trade Document (MongoDB Metadata + Azure Blob Storage)</h3>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label>Document Title</label>
                <input
                  required
                  placeholder="Master Bill of Lading"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div className="field">
                <label>Document Type</label>
                <select value={documentType} onChange={(e) => setDocumentType(e.target.value)}>
                  <option value="BILL_OF_LADING">Bill of Lading (BL)</option>
                  <option value="COMMERCIAL_INVOICE">Commercial Invoice</option>
                  <option value="PACKING_LIST">Packing List</option>
                  <option value="CERTIFICATE_OF_ORIGIN">Certificate of Origin</option>
                  <option value="CUSTOMS_DECLARATION">Customs Declaration</option>
                  <option value="OTHER">Other PDF</option>
                </select>
              </div>
              <div className="field">
                <label>Shipment Reference</label>
                <input
                  placeholder="SHP-2026-0041"
                  value={shipmentRef}
                  onChange={(e) => setShipmentRef(e.target.value)}
                />
              </div>
              <div className="field">
                <label>File (PDF / Image)</label>
                <input
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.doc,.docx"
                  required={!demoMode}
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" disabled={uploading}>
              <Upload size={16} /> {uploading ? 'Uploading...' : 'Upload Document'}
            </button>
          </form>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Stored Documents ({rows.length})</h3>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Type</th>
                <th>Shipment Ref</th>
                <th>File</th>
                <th>Size</th>
                <th>Storage</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">No documents uploaded yet.</div>
                  </td>
                </tr>
              ) : (
                rows.map((doc) => (
                  <tr key={doc.id}>
                    <td style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <FileText size={16} color="#0b6bcb" /> {doc.title}
                    </td>
                    <td>
                      <span className="status-badge status-blue">
                        {String(doc.documentType || 'OTHER').replaceAll('_', ' ')}
                      </span>
                    </td>
                    <td>{doc.shipmentRef || '-'}</td>
                    <td>{doc.fileName}</td>
                    <td>{formatSize(doc.fileSizeBytes)}</td>
                    <td>
                      <span className="status-badge status-green">{doc.storageBackend || 'S3'}</span>
                    </td>
                    <td>
                      <div className="actions-cell">
                        {!demoMode && (
                          <a
                            className="btn btn-icon"
                            href={documentApi.downloadUrl(doc.id)}
                            title="Download"
                          >
                            <Download size={14} />
                          </a>
                        )}
                        <button className="btn btn-danger-soft" onClick={() => onDelete(doc.id)} title="Delete">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
