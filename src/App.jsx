import { useEffect, useState, useCallback } from 'react';
import {
  Anchor,
  BarChart3,
  Ship,
  CalendarCheck,
  Container,
  Tag,
  Users,
  FileText,
  ShieldCheck,
  LogOut,
  RefreshCw,
} from 'lucide-react';
import {
  API_BASE_URL,
  GATEWAY_ROUTES,
  bookingApi,
  containerApi,
  customerApi,
  documentApi,
  gatewayApi,
  rateApi,
  reportApi,
  shipmentApi,
  userApi,
} from './api.js';
import { buildDemoReport, sampleData } from './sampleData.js';
import AuthPage from './components/AuthPage.jsx';
import ReportsView from './components/ReportsView.jsx';
import CrudView from './components/CrudView.jsx';
import DocumentsView from './components/DocumentsView.jsx';

const NAV_ITEMS = [
  { id: 'reports', label: 'Reports & Dashboard', icon: BarChart3, section: 'Overview' },
  { id: 'shipments', label: 'Shipments', icon: Ship, section: 'Operations' },
  { id: 'bookings', label: 'Bookings', icon: CalendarCheck, section: 'Operations' },
  { id: 'containers', label: 'Containers', icon: Container, section: 'Operations' },
  { id: 'rates', label: 'Freight Rates', icon: Tag, section: 'Operations' },
  { id: 'documents', label: 'Documents (Blob)', icon: FileText, section: 'Operations' },
  { id: 'customers', label: 'Customers', icon: Users, section: 'Administration' },
  { id: 'users', label: 'User Management', icon: ShieldCheck, section: 'Administration' },
];

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('freight_user'));
    } catch {
      return null;
    }
  });
  const [demoMode, setDemoMode] = useState(() => localStorage.getItem('freight_demo') === 'true');
  const [active, setActive] = useState('reports');
  const [toast, setToast] = useState('');
  const [gwStatus, setGwStatus] = useState('UNKNOWN');

  const [shipments, setShipments] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [containers, setContainers] = useState([]);
  const [rates, setRates] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [users, setUsers] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [report, setReport] = useState(null);

  const loadAll = useCallback(async (useDemo) => {
    if (useDemo) {
      setShipments(sampleData.shipments);
      setBookings(sampleData.bookings);
      setContainers(sampleData.containers);
      setRates(sampleData.rates);
      setCustomers(sampleData.customers);
      setUsers(sampleData.users);
      setDocuments(sampleData.documents);
      setReport(buildDemoReport(sampleData.shipments, sampleData.containers, sampleData.rates));
      setGwStatus('DEMO');
      return;
    }

    const results = await Promise.allSettled([
      shipmentApi.list(),
      bookingApi.list(),
      containerApi.list(),
      rateApi.list(),
      customerApi.list(),
      userApi.list(),
      documentApi.list(),
      reportApi.summary(),
      gatewayApi.health(),
    ]);
    const val = (idx, fallback = []) => (results[idx].status === 'fulfilled' ? results[idx].value : fallback);
    const s = val(0);
    const c = val(2);
    const r = val(3);
    setShipments(s);
    setBookings(val(1));
    setContainers(c);
    setRates(r);
    setCustomers(val(4));
    setUsers(val(5));
    setDocuments(val(6));
    setReport(val(7, buildDemoReport(s, c, r)));
    setGwStatus(results[8].status === 'fulfilled' && results[8].value?.status === 'UP' ? 'UP' : 'DOWN');

    const failed = results.slice(0, 8).filter((x) => x.status === 'rejected').length;
    setToast(failed > 0 ? `Gateway partially unreachable (${failed}/8 calls failed). Check ${API_BASE_URL}.` : '');
  }, []);

  useEffect(() => {
    if (user) {
      loadAll(demoMode);
    }
  }, [user, demoMode, loadAll]);

  const handleAuth = (authUser, isDemo) => {
    localStorage.setItem('freight_demo', String(isDemo));
    setDemoMode(isDemo);
    setUser(authUser);
    setToast('');
  };

  const handleLogout = () => {
    localStorage.removeItem('freight_token');
    localStorage.removeItem('freight_user');
    localStorage.removeItem('freight_demo');
    setUser(null);
    setDemoMode(false);
  };

  const upsertDemo = (list, setList, payload, id) => {
    if (id) {
      setList(list.map((x) => (x.id === id ? { ...x, ...payload, id } : x)));
    } else {
      const nextId = Math.max(0, ...list.map((x) => Number(x.id) || 0)) + 1;
      setList([{ ...payload, id: nextId }, ...list]);
    }
  };

  if (!user) {
    return <AuthPage onAuth={handleAuth} />;
  }

  const sections = ['Overview', 'Operations', 'Administration'];
  const currentMeta = NAV_ITEMS.find((n) => n.id === active);

  const liveReport = demoMode ? buildDemoReport(shipments, containers, rates) : report;

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-mark sidebar-brand">
          <span className="brand-icon"><Anchor size={18} /></span>
          FreightFlow
        </div>

        {sections.map((section) => (
          <div key={section}>
            <div className="nav-section-label">{section}</div>
            <div className="nav-list">
              {NAV_ITEMS.filter((i) => i.section === section).map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    className={`nav-item ${active === item.id ? 'active' : ''}`}
                    onClick={() => setActive(item.id)}
                  >
                    <Icon size={17} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div className="sidebar-footer">
          <div className="user-chip">
            <div className="user-avatar">{(user.fullName || 'U').charAt(0).toUpperCase()}</div>
            <div className="user-meta">
              <div className="user-name">{user.fullName}</div>
              <div className="user-role">{user.role}</div>
            </div>
          </div>
          <button className="btn btn-ghost" style={{ width: '100%', justifyContent: 'flex-start' }} onClick={handleLogout}>
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div>
            <h1>{currentMeta?.label}</h1>
            <div className="topbar-sub">
              API Gateway: <code>{API_BASE_URL}</code> · Route: <code>{GATEWAY_ROUTES[active]}</code>
            </div>
          </div>
          <div className="topbar-actions">
            <span className={`conn-badge ${demoMode ? 'demo' : gwStatus === 'UP' ? 'live' : 'demo'}`}>
              {demoMode ? 'Demo Mode' : gwStatus === 'UP' ? 'Gateway UP' : 'Gateway Check'}
            </span>
            <button className="btn btn-secondary" onClick={() => loadAll(demoMode)}>
              <RefreshCw size={15} /> Refresh
            </button>
          </div>
        </header>

        <main className="content">
          {demoMode && (
            <div className="banner warn">
              <span>
                Running in <strong>Demo Mode</strong> with sample freight data. Changes stay in memory.
                Start your Spring Cloud services and sign in normally to connect to MySQL, MongoDB, and S3.
              </span>
            </div>
          )}
          {toast && <div className="banner error">{toast}</div>}

          {active === 'reports' && (
            <ReportsView report={liveReport} bookingsCount={bookings.length} docsCount={documents.length} />
          )}

          {active === 'shipments' && (
            <CrudView
              title="Shipment Management"
              entityName="Shipment"
              rows={shipments}
              columns={[
                { key: 'referenceNo', label: 'Ref No' },
                { key: 'customerName', label: 'Customer' },
                { key: 'originPort', label: 'Origin' },
                { key: 'destinationPort', label: 'Destination' },
                { key: 'mode', label: 'Mode', badge: true },
                { key: 'status', label: 'Status', badge: true },
                { key: 'freightCharge', label: 'Charge', render: (r) => `$${Number(r.freightCharge || 0).toLocaleString()}` },
                { key: 'eta', label: 'ETA' },
              ]}
              fields={[
                { name: 'referenceNo', label: 'Reference No', required: true, placeholder: 'SHP-2026-0050' },
                { name: 'bookingRef', label: 'Booking Ref', placeholder: 'BKG-2026-0101' },
                { name: 'customerName', label: 'Customer Name', required: true },
                { name: 'carrierName', label: 'Carrier', placeholder: 'Maersk' },
                { name: 'originPort', label: 'Origin Port', required: true, placeholder: 'CMB (Colombo)' },
                { name: 'destinationPort', label: 'Destination Port', required: true, placeholder: 'RTM (Rotterdam)' },
                { name: 'mode', label: 'Mode', type: 'select', options: ['SEA', 'AIR', 'ROAD'], defaultValue: 'SEA' },
                { name: 'status', label: 'Status', type: 'select', options: ['PENDING', 'BOOKED', 'IN_TRANSIT', 'AT_CUSTOMS', 'DELIVERED', 'CANCELLED'], defaultValue: 'PENDING' },
                { name: 'freightCharge', label: 'Freight Charge (USD)', type: 'number', required: true, defaultValue: 0 },
                { name: 'weightKg', label: 'Weight (kg)', type: 'number' },
                { name: 'etd', label: 'ETD', type: 'date' },
                { name: 'eta', label: 'ETA', type: 'date' },
                { name: 'notes', label: 'Notes', type: 'textarea', full: true },
              ]}
              onSave={async (payload, id) => {
                if (demoMode) return upsertDemo(shipments, setShipments, payload, id);
                id ? await shipmentApi.update(id, payload) : await shipmentApi.create(payload);
                loadAll(false);
              }}
              onDelete={async (id) => {
                if (demoMode) return setShipments(shipments.filter((x) => x.id !== id));
                await shipmentApi.remove(id);
                loadAll(false);
              }}
            />
          )}

          {active === 'bookings' && (
            <CrudView
              title="Shipping Line Bookings"
              entityName="Booking"
              rows={bookings}
              columns={[
                { key: 'bookingNumber', label: 'Booking No' },
                { key: 'customerName', label: 'Customer' },
                { key: 'shippingLine', label: 'Shipping Line' },
                { key: 'originPort', label: 'Origin' },
                { key: 'destinationPort', label: 'Destination' },
                { key: 'containerType', label: 'Container', render: (r) => `${r.containerCount || 1} × ${r.containerType}` },
                { key: 'sailingDate', label: 'Sailing' },
                { key: 'status', label: 'Status', badge: true },
              ]}
              fields={[
                { name: 'bookingNumber', label: 'Booking Number', required: true, placeholder: 'BKG-2026-0110' },
                { name: 'customerName', label: 'Customer Name', required: true },
                { name: 'shippingLine', label: 'Shipping Line', required: true, placeholder: 'Maersk' },
                { name: 'vesselName', label: 'Vessel Name', placeholder: 'Maersk Colombo' },
                { name: 'originPort', label: 'Origin Port', required: true },
                { name: 'destinationPort', label: 'Destination Port', required: true },
                { name: 'containerType', label: 'Container Type', type: 'select', options: ['20GP', '40GP', '40HC', 'REEFER'], defaultValue: '40HC' },
                { name: 'containerCount', label: 'Container Count', type: 'number', defaultValue: 1 },
                { name: 'sailingDate', label: 'Sailing Date', type: 'date' },
                { name: 'cutoffDate', label: 'Cut-Off Date', type: 'date' },
                { name: 'status', label: 'Status', type: 'select', options: ['REQUESTED', 'CONFIRMED', 'SPACE_RELEASED', 'SHIPPED', 'CANCELLED'], defaultValue: 'REQUESTED' },
                { name: 'remarks', label: 'Remarks', type: 'textarea', full: true },
              ]}
              onSave={async (payload, id) => {
                if (demoMode) return upsertDemo(bookings, setBookings, payload, id);
                id ? await bookingApi.update(id, payload) : await bookingApi.create(payload);
                loadAll(false);
              }}
              onDelete={async (id) => {
                if (demoMode) return setBookings(bookings.filter((x) => x.id !== id));
                await bookingApi.remove(id);
                loadAll(false);
              }}
            />
          )}

          {active === 'containers' && (
            <CrudView
              title="Container Tracking"
              entityName="Container"
              rows={containers}
              columns={[
                { key: 'containerNumber', label: 'Container No' },
                { key: 'containerType', label: 'Type' },
                { key: 'sealNumber', label: 'Seal No' },
                { key: 'shipmentRef', label: 'Shipment Ref' },
                { key: 'currentLocation', label: 'Location' },
                { key: 'grossWeightKg', label: 'Gross Wt (kg)' },
                { key: 'status', label: 'Status', badge: true },
              ]}
              fields={[
                { name: 'containerNumber', label: 'Container Number', required: true, placeholder: 'MSKU4829104' },
                { name: 'containerType', label: 'Container Type', type: 'select', options: ['20GP', '40GP', '40HC', 'REEFER'], defaultValue: '40HC' },
                { name: 'sealNumber', label: 'Seal Number' },
                { name: 'shipmentRef', label: 'Shipment Ref', placeholder: 'SHP-2026-0041' },
                { name: 'currentLocation', label: 'Current Location' },
                { name: 'grossWeightKg', label: 'Gross Weight (kg)', type: 'number' },
                { name: 'status', label: 'Status', type: 'select', options: ['EMPTY', 'LOADED', 'IN_TRANSIT', 'AT_PORT', 'CUSTOMS_HOLD', 'RELEASED'], defaultValue: 'LOADED' },
                { name: 'remarks', label: 'Remarks', type: 'textarea', full: true },
              ]}
              onSave={async (payload, id) => {
                if (demoMode) return upsertDemo(containers, setContainers, payload, id);
                id ? await containerApi.update(id, payload) : await containerApi.create(payload);
                loadAll(false);
              }}
              onDelete={async (id) => {
                if (demoMode) return setContainers(containers.filter((x) => x.id !== id));
                await containerApi.remove(id);
                loadAll(false);
              }}
            />
          )}

          {active === 'rates' && (
            <CrudView
              title="Freight Rates & Charges"
              entityName="Rate"
              rows={rates}
              columns={[
                { key: 'originPort', label: 'Origin' },
                { key: 'destinationPort', label: 'Destination' },
                { key: 'carrierName', label: 'Carrier' },
                { key: 'mode', label: 'Mode', badge: true },
                { key: 'containerType', label: 'Unit' },
                { key: 'baseRate', label: 'Base', render: (r) => `$${r.baseRate}` },
                {
                  key: 'total',
                  label: 'Total Rate',
                  render: (r) => `$${(Number(r.baseRate || 0) + Number(r.fuelSurcharge || 0) + Number(r.handlingFee || 0)).toFixed(2)}`,
                },
                { key: 'transitDays', label: 'Transit (d)' },
                { key: 'validUntil', label: 'Valid Until' },
              ]}
              fields={[
                { name: 'originPort', label: 'Origin Port', required: true, placeholder: 'CMB' },
                { name: 'destinationPort', label: 'Destination Port', required: true, placeholder: 'RTM' },
                { name: 'carrierName', label: 'Carrier Name', required: true },
                { name: 'mode', label: 'Mode', type: 'select', options: ['SEA', 'AIR', 'ROAD'], defaultValue: 'SEA' },
                { name: 'containerType', label: 'Container / Unit', defaultValue: '40HC' },
                { name: 'currency', label: 'Currency', defaultValue: 'USD' },
                { name: 'baseRate', label: 'Base Rate', type: 'number', required: true },
                { name: 'fuelSurcharge', label: 'Fuel Surcharge', type: 'number', defaultValue: 0 },
                { name: 'handlingFee', label: 'Handling Fee', type: 'number', defaultValue: 0 },
                { name: 'transitDays', label: 'Transit Days', type: 'number' },
                { name: 'validUntil', label: 'Valid Until', type: 'date' },
                { name: 'active', label: 'Status', type: 'checkbox', defaultValue: true },
              ]}
              onSave={async (payload, id) => {
                if (demoMode) return upsertDemo(rates, setRates, payload, id);
                id ? await rateApi.update(id, payload) : await rateApi.create(payload);
                loadAll(false);
              }}
              onDelete={async (id) => {
                if (demoMode) return setRates(rates.filter((x) => x.id !== id));
                await rateApi.remove(id);
                loadAll(false);
              }}
            />
          )}

          {active === 'documents' && (
            <DocumentsView
              rows={documents}
              demoMode={demoMode}
              onUpload={async ({ title, documentType, shipmentRef, file }) => {
                if (demoMode) {
                  setDocuments([
                    {
                      id: `doc-${Date.now()}`,
                      title,
                      documentType,
                      shipmentRef,
                      fileName: file?.name || 'sample_document.pdf',
                      fileSizeBytes: file?.size || 128000,
                      storageBackend: 'S3',
                      uploadedBy: user.fullName,
                      uploadedAt: new Date().toISOString(),
                    },
                    ...documents,
                  ]);
                  return;
                }
                const fd = new FormData();
                fd.append('file', file);
                fd.append('title', title);
                fd.append('documentType', documentType);
                fd.append('shipmentRef', shipmentRef || '');
                fd.append('uploadedBy', user.fullName || 'user');
                await documentApi.upload(fd);
                loadAll(false);
              }}
              onDelete={async (id) => {
                if (demoMode) return setDocuments(documents.filter((d) => d.id !== id));
                await documentApi.remove(id);
                loadAll(false);
              }}
            />
          )}

          {active === 'customers' && (
            <CrudView
              title="Customer Management"
              entityName="Customer"
              rows={customers}
              columns={[
                { key: 'companyName', label: 'Company' },
                { key: 'contactPerson', label: 'Contact' },
                { key: 'email', label: 'Email' },
                { key: 'phone', label: 'Phone' },
                { key: 'country', label: 'Country' },
              ]}
              fields={[
                { name: 'companyName', label: 'Company Name', required: true },
                { name: 'contactPerson', label: 'Contact Person', required: true },
                { name: 'email', label: 'Email', type: 'email', required: true },
                { name: 'phone', label: 'Phone' },
                { name: 'country', label: 'Country' },
                { name: 'taxId', label: 'Tax / VAT ID' },
                { name: 'address', label: 'Address', full: true },
              ]}
              onSave={async (payload, id) => {
                if (demoMode) return upsertDemo(customers, setCustomers, payload, id);
                id ? await customerApi.update(id, payload) : await customerApi.create(payload);
                loadAll(false);
              }}
              onDelete={async (id) => {
                if (demoMode) return setCustomers(customers.filter((x) => x.id !== id));
                await customerApi.remove(id);
                loadAll(false);
              }}
            />
          )}

          {active === 'users' && (
            <CrudView
              title="User Management & Roles"
              entityName="User"
              rows={users}
              allowCreate={false}
              columns={[
                { key: 'fullName', label: 'Full Name' },
                { key: 'email', label: 'Email' },
                { key: 'role', label: 'Role', badge: true },
                { key: 'active', label: 'Active', render: (r) => (r.active ? 'Yes' : 'No') },
              ]}
              fields={[
                { name: 'role', label: 'Role', type: 'select', options: ['ADMIN', 'OPERATOR', 'CUSTOMER'], required: true, full: true },
              ]}
              onSave={async (payload, id) => {
                if (demoMode) return upsertDemo(users, setUsers, { role: payload.role }, id);
                await userApi.updateRole(id, payload.role);
                loadAll(false);
              }}
              onDelete={async (id) => {
                if (demoMode) return setUsers(users.filter((x) => x.id !== id));
                await userApi.remove(id);
                loadAll(false);
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
}
