import { Ship, Container, DollarSign, FileText, Tag } from 'lucide-react';

function BarChart({ title, data, formatter = (v) => v }) {
  const entries = Object.entries(data || {});
  const max = Math.max(...entries.map(([, v]) => Number(v) || 0), 1);
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
      </div>
      <div className="card-body">
        {entries.length === 0 ? (
          <div className="empty-state">No data yet</div>
        ) : (
          <div className="bar-list">
            {entries.map(([label, value]) => (
              <div className="bar-row" key={label}>
                <div className="bar-meta">
                  <span>{label.replaceAll('_', ' ')}</span>
                  <strong>{formatter(value)}</strong>
                </div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${Math.max((Number(value) / max) * 100, 4)}%` }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ReportsView({ report, bookingsCount, docsCount }) {
  const revenue = Number(report?.totalRevenue || 0);
  const currency = (v) => `$${Number(v).toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

  return (
    <>
      <div className="kpi-grid">
        <div className="kpi-card">
          <div>
            <div className="kpi-label">Total Shipments</div>
            <div className="kpi-value">{report?.totalShipments ?? 0}</div>
          </div>
          <span className="kpi-icon"><Ship size={20} /></span>
        </div>
        <div className="kpi-card">
          <div>
            <div className="kpi-label">Total Revenue</div>
            <div className="kpi-value">{currency(revenue)}</div>
          </div>
          <span className="kpi-icon"><DollarSign size={20} /></span>
        </div>
        <div className="kpi-card">
          <div>
            <div className="kpi-label">Tracked Containers</div>
            <div className="kpi-value">{report?.totalContainers ?? 0}</div>
          </div>
          <span className="kpi-icon"><Container size={20} /></span>
        </div>
        <div className="kpi-card">
          <div>
            <div className="kpi-label">Active Freight Rates</div>
            <div className="kpi-value">{report?.activeRates ?? 0}</div>
          </div>
          <span className="kpi-icon"><Tag size={20} /></span>
        </div>
        <div className="kpi-card">
          <div>
            <div className="kpi-label">Bookings / Documents</div>
            <div className="kpi-value">{bookingsCount} / {docsCount}</div>
          </div>
          <span className="kpi-icon"><FileText size={20} /></span>
        </div>
      </div>

      <div className="charts-grid">
        <BarChart title="Shipments by Status" data={report?.shipmentsByStatus} />
        <BarChart title="Revenue by Transport Mode" data={report?.revenueByMode} formatter={currency} />
        <BarChart title="Shipments by Mode" data={report?.shipmentsByMode} />
        <BarChart title="Containers by Status" data={report?.containersByStatus} />
      </div>
    </>
  );
}
