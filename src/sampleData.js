export const sampleData = {
  users: [
    { id: 1, fullName: 'Nimal Perera', email: 'admin@freightflow.lk', role: 'ADMIN', active: true },
    { id: 2, fullName: 'Kasuni Silva', email: 'ops@freightflow.lk', role: 'OPERATOR', active: true },
    { id: 3, fullName: 'Amal Fernando', email: 'client@serendibexports.lk', role: 'CUSTOMER', active: true },
  ],
  customers: [
    { id: 1, companyName: 'Serendib Exports Pvt Ltd', contactPerson: 'Amal Fernando', email: 'amal@serendibexports.lk', phone: '+94 11 234 5678', country: 'Sri Lanka', address: 'Colombo 03' },
    { id: 2, companyName: 'Lanka Apparel Group', contactPerson: 'Dilini Jayasinghe', email: 'logistics@lankaapparel.lk', phone: '+94 11 555 8900', country: 'Sri Lanka', address: 'Katunayake FTZ' },
    { id: 3, companyName: 'EuroTrade Imports GmbH', contactPerson: 'Hannah Weber', email: 'h.weber@eurotrade.de', phone: '+49 40 3199 200', country: 'Germany', address: 'Hamburg' },
  ],
  bookings: [
    { id: 1, bookingNumber: 'BKG-2026-0101', customerName: 'Serendib Exports Pvt Ltd', shippingLine: 'Maersk', vesselName: 'Maersk Colombo', originPort: 'CMB (Colombo)', destinationPort: 'RTM (Rotterdam)', containerType: '40HC', containerCount: 2, sailingDate: '2026-12-22', cutoffDate: '2026-12-19', status: 'CONFIRMED' },
    { id: 2, bookingNumber: 'BKG-2026-0102', customerName: 'Lanka Apparel Group', shippingLine: 'MSC', vesselName: 'MSC Aurora', originPort: 'CMB (Colombo)', destinationPort: 'HAM (Hamburg)', containerType: '40GP', containerCount: 1, sailingDate: '2026-12-28', cutoffDate: '2026-12-25', status: 'SPACE_RELEASED' },
    { id: 3, bookingNumber: 'BKG-2026-0103', customerName: 'EuroTrade Imports GmbH', shippingLine: 'CMA CGM', vesselName: 'CMA CGM Marco Polo', originPort: 'SIN (Singapore)', destinationPort: 'FXT (Felixstowe)', containerType: '20GP', containerCount: 3, sailingDate: '2027-01-04', cutoffDate: '2027-01-01', status: 'REQUESTED' },
  ],
  shipments: [
    { id: 1, referenceNo: 'SHP-2026-0041', bookingRef: 'BKG-2026-0101', customerName: 'Serendib Exports Pvt Ltd', originPort: 'CMB (Colombo)', destinationPort: 'RTM (Rotterdam)', mode: 'SEA', status: 'IN_TRANSIT', etd: '2026-12-22', eta: '2027-01-16', freightCharge: 6400, carrierName: 'Maersk', weightKg: 24500 },
    { id: 2, referenceNo: 'SHP-2026-0042', bookingRef: 'BKG-2026-0102', customerName: 'Lanka Apparel Group', originPort: 'CMB (Colombo)', destinationPort: 'HAM (Hamburg)', mode: 'SEA', status: 'BOOKED', etd: '2026-12-28', eta: '2027-01-22', freightCharge: 3850, carrierName: 'MSC', weightKg: 14200 },
    { id: 3, referenceNo: 'SHP-2026-0043', bookingRef: 'BKG-2026-0098', customerName: 'EuroTrade Imports GmbH', originPort: 'CMB (Colombo)', destinationPort: 'FRA (Frankfurt)', mode: 'AIR', status: 'DELIVERED', etd: '2026-12-10', eta: '2026-12-12', freightCharge: 5120, carrierName: 'Emirates SkyCargo', weightKg: 860 },
    { id: 4, referenceNo: 'SHP-2026-0044', bookingRef: 'BKG-2026-0099', customerName: 'Serendib Exports Pvt Ltd', originPort: 'CMB (Colombo)', destinationPort: 'DXB (Dubai)', mode: 'SEA', status: 'AT_CUSTOMS', etd: '2026-12-14', eta: '2026-12-21', freightCharge: 2150, carrierName: 'Hapag-Lloyd', weightKg: 9800 },
  ],
  containers: [
    { id: 1, containerNumber: 'MSKU4829104', containerType: '40HC', sealNumber: 'SL99210', shipmentRef: 'SHP-2026-0041', currentLocation: 'Suez Canal', status: 'IN_TRANSIT', grossWeightKg: 24500 },
    { id: 2, containerNumber: 'MSCU7731209', containerType: '40GP', sealNumber: 'SL99244', shipmentRef: 'SHP-2026-0042', currentLocation: 'Colombo Port Yard', status: 'LOADED', grossWeightKg: 14200 },
    { id: 3, containerNumber: 'HLCU2018451', containerType: '20GP', sealNumber: 'SL98812', shipmentRef: 'SHP-2026-0044', currentLocation: 'Jebel Ali Customs', status: 'AT_PORT', grossWeightKg: 9800 },
  ],
  rates: [
    { id: 1, originPort: 'CMB', destinationPort: 'RTM', carrierName: 'Maersk', mode: 'SEA', containerType: '40HC', baseRate: 2800, fuelSurcharge: 250, handlingFee: 150, currency: 'USD', transitDays: 25, validUntil: '2027-03-31', active: true },
    { id: 2, originPort: 'CMB', destinationPort: 'HAM', carrierName: 'MSC', mode: 'SEA', containerType: '40GP', baseRate: 2400, fuelSurcharge: 220, handlingFee: 140, currency: 'USD', transitDays: 27, validUntil: '2027-02-28', active: true },
    { id: 3, originPort: 'CMB', destinationPort: 'FRA', carrierName: 'Emirates SkyCargo', mode: 'AIR', containerType: 'AIR_KG', baseRate: 4.8, fuelSurcharge: 0.7, handlingFee: 0.4, currency: 'USD', transitDays: 2, validUntil: '2027-01-31', active: true },
  ],
  documents: [
    { id: 'doc-1', title: 'Master Bill of Lading', documentType: 'BILL_OF_LADING', shipmentRef: 'SHP-2026-0041', fileName: 'MBL_SHP-2026-0041.pdf', fileSizeBytes: 245120, storageBackend: 'S3', uploadedBy: 'Kasuni Silva', uploadedAt: '2026-12-20T09:15:00Z' },
    { id: 'doc-2', title: 'Commercial Invoice #442', documentType: 'COMMERCIAL_INVOICE', shipmentRef: 'SHP-2026-0041', fileName: 'INV_442_Serendib.pdf', fileSizeBytes: 184320, storageBackend: 'S3', uploadedBy: 'Amal Fernando', uploadedAt: '2026-12-20T10:02:00Z' },
    { id: 'doc-3', title: 'Packing List - Apparel Batch', documentType: 'PACKING_LIST', shipmentRef: 'SHP-2026-0042', fileName: 'PL_LankaApparel.pdf', fileSizeBytes: 98400, storageBackend: 'S3', uploadedBy: 'Kasuni Silva', uploadedAt: '2026-12-21T14:30:00Z' },
  ],
};

export function buildDemoReport(shipments, containers, rates) {
  const activeShipments = shipments.filter((s) => s.status !== 'CANCELLED');
  const totalRevenue = activeShipments.reduce((sum, s) => sum + Number(s.freightCharge || 0), 0);
  const groupCount = (list, key) =>
    list.reduce((acc, item) => {
      const k = item[key] || 'UNKNOWN';
      acc[k] = (acc[k] || 0) + 1;
      return acc;
    }, {});
  const revenueByMode = activeShipments.reduce((acc, s) => {
    const k = s.mode || 'SEA';
    acc[k] = (acc[k] || 0) + Number(s.freightCharge || 0);
    return acc;
  }, {});

  return {
    totalShipments: shipments.length,
    totalContainers: containers.length,
    activeRates: rates.filter((r) => r.active !== false).length,
    totalRevenue,
    shipmentsByStatus: groupCount(shipments, 'status'),
    shipmentsByMode: groupCount(shipments, 'mode'),
    revenueByMode,
    containersByStatus: groupCount(containers, 'status'),
  };
}
