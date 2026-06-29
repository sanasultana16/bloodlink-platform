export const mockUsers = [
  {
    id: '1',
    name: 'Dr. Admin Kumar',
    email: 'admin@bloodlink.com',
    password: 'admin123',
    role: 'admin',
    phone: '+91-9876543210',
    avatar: null,
    organizationName: 'BloodLink HQ',
    employeeId: 'BL-ADMIN-001',
    joinDate: '2024-01-15',
    status: 'active',
  },
  {
    id: '2',
    name: 'Apollo Hospital',
    email: 'hospital@bloodlink.com',
    password: 'hospital123',
    role: 'hospital',
    phone: '+91-9876543211',
    avatar: null,
    hospitalName: 'Apollo Multi-Specialty Hospital',
    licenseNumber: 'HOSP-MH-2024-001',
    address: '15, Juhu Road, Andheri West',
    city: 'Mumbai',
    joinDate: '2024-02-10',
    status: 'active',
  },
  {
    id: '3',
    name: 'LifeBlood Bank',
    email: 'bloodbank@bloodlink.com',
    password: 'bank123',
    role: 'bloodbank',
    phone: '+91-9876543212',
    avatar: null,
    bloodBankName: 'LifeBlood Regional Blood Bank',
    licenseNumber: 'BB-MH-2024-001',
    address: '42, Medical Colony, Bandra',
    city: 'Mumbai',
    joinDate: '2024-02-20',
    status: 'active',
  },
  {
    id: '4',
    name: 'Rahul Sharma',
    email: 'donor@bloodlink.com',
    password: 'donor123',
    role: 'donor',
    phone: '+91-9876543213',
    avatar: null,
    bloodGroup: 'O+',
    gender: 'Male',
    dob: '1990-05-14',
    address: '78, Green Park Colony',
    city: 'Mumbai',
    lastDonation: '2024-03-20',
    nextEligible: '2024-06-20',
    medicalStatus: 'eligible',
    totalDonations: 8,
    joinDate: '2023-11-01',
    status: 'active',
  },
  {
    id: '5',
    name: 'SpeedBio Logistics',
    email: 'delivery@bloodlink.com',
    password: 'delivery123',
    role: 'delivery',
    phone: '+91-9876543214',
    avatar: null,
    companyName: 'SpeedBio Medical Logistics',
    driverName: 'Arjun Patel',
    vehicleType: 'Refrigerated Van',
    driverId: 'DRV-MH-0087',
    joinDate: '2024-03-05',
    status: 'active',
  },
];

export const mockHospitals = [
  { id: 'H1', name: 'Apollo Multi-Specialty Hospital', city: 'Mumbai', address: '15, Juhu Road', license: 'HOSP-MH-001', status: 'active', contact: '+91-22-4400-1111', activeRequests: 3, totalRequests: 47 },
  { id: 'H2', name: 'Fortis Healthcare Center', city: 'Delhi', address: '22, Sector 44', license: 'HOSP-DL-002', status: 'active', contact: '+91-11-4700-2222', activeRequests: 1, totalRequests: 32 },
  { id: 'H3', name: 'AIIMS New Delhi', city: 'Delhi', address: 'Ansari Nagar', license: 'HOSP-DL-003', status: 'active', contact: '+91-11-2658-8500', activeRequests: 5, totalRequests: 120 },
  { id: 'H4', name: 'Manipal Hospital', city: 'Bangalore', address: '98, HAL Airport Rd', license: 'HOSP-KA-004', status: 'active', contact: '+91-80-2502-4444', activeRequests: 2, totalRequests: 58 },
  { id: 'H5', name: 'Narayana Health', city: 'Bangalore', address: '258/A, Bommasandra', license: 'HOSP-KA-005', status: 'inactive', contact: '+91-80-7122-2200', activeRequests: 0, totalRequests: 24 },
  { id: 'H6', name: 'Kokilaben Hospital', city: 'Mumbai', address: 'Rao Saheb Achutrao Patwardhan Marg', license: 'HOSP-MH-006', status: 'active', contact: '+91-22-3066-6666', activeRequests: 2, totalRequests: 89 },
];

export const mockBloodBanks = [
  { id: 'BB1', name: 'LifeBlood Regional Blood Bank', city: 'Mumbai', address: '42, Medical Colony', license: 'BB-MH-001', status: 'active', contact: '+91-22-2566-7890', units: 342, pendingRequests: 4 },
  { id: 'BB2', name: 'Red Cross Blood Centre', city: 'Delhi', address: 'Connaught Place', license: 'BB-DL-002', status: 'active', contact: '+91-11-2374-6300', units: 567, pendingRequests: 7 },
  { id: 'BB3', name: 'Rotary Blood Bank', city: 'Delhi', address: 'Tughlakabad', license: 'BB-DL-003', status: 'active', contact: '+91-11-2995-7777', units: 289, pendingRequests: 2 },
  { id: 'BB4', name: 'Sankalp India Foundation', city: 'Bangalore', address: '3rd Cross, Sadashivanagar', license: 'BB-KA-004', status: 'active', contact: '+91-80-4151-4151', units: 413, pendingRequests: 5 },
  { id: 'BB5', name: 'Prathama Blood Centre', city: 'Ahmedabad', address: 'Memnagar, Ahmedabad', license: 'BB-GJ-005', status: 'active', contact: '+91-79-2685-1234', units: 198, pendingRequests: 1 },
];

export const mockDonors = [
  { id: 'D1', name: 'Rahul Sharma', bloodGroup: 'O+', gender: 'Male', dob: '1990-05-14', city: 'Mumbai', phone: '+91-9876543213', email: 'rahul@email.com', lastDonation: '2024-03-20', nextEligible: '2024-06-20', totalDonations: 8, status: 'eligible', medicalStatus: 'Good' },
  { id: 'D2', name: 'Priya Mehta', bloodGroup: 'A+', gender: 'Female', dob: '1995-08-22', city: 'Delhi', phone: '+91-9876500001', email: 'priya@email.com', lastDonation: '2024-04-10', nextEligible: '2024-07-10', totalDonations: 5, status: 'ineligible', medicalStatus: 'Good' },
  { id: 'D3', name: 'Aakash Gupta', bloodGroup: 'B+', gender: 'Male', dob: '1988-11-30', city: 'Bangalore', phone: '+91-9876500002', email: 'aakash@email.com', lastDonation: '2024-01-15', nextEligible: '2024-04-15', totalDonations: 12, status: 'eligible', medicalStatus: 'Excellent' },
  { id: 'D4', name: 'Sneha Patel', bloodGroup: 'AB+', gender: 'Female', dob: '1992-03-08', city: 'Ahmedabad', phone: '+91-9876500003', email: 'sneha@email.com', lastDonation: '2024-02-28', nextEligible: '2024-05-28', totalDonations: 3, status: 'eligible', medicalStatus: 'Good' },
  { id: 'D5', name: 'Vikram Singh', bloodGroup: 'O-', gender: 'Male', dob: '1985-07-19', city: 'Mumbai', phone: '+91-9876500004', email: 'vikram@email.com', lastDonation: '2023-12-05', nextEligible: '2024-03-05', totalDonations: 20, status: 'eligible', medicalStatus: 'Excellent' },
  { id: 'D6', name: 'Anita Joshi', bloodGroup: 'A-', gender: 'Female', dob: '1997-01-25', city: 'Pune', phone: '+91-9876500005', email: 'anita@email.com', lastDonation: '2024-03-01', nextEligible: '2024-06-01', totalDonations: 2, status: 'eligible', medicalStatus: 'Good' },
  { id: 'D7', name: 'Deepak Kumar', bloodGroup: 'B-', gender: 'Male', dob: '1983-09-12', city: 'Chennai', phone: '+91-9876500006', email: 'deepak@email.com', lastDonation: '2024-04-20', nextEligible: '2024-07-20', totalDonations: 15, status: 'ineligible', medicalStatus: 'Good' },
  { id: 'D8', name: 'Kavya Reddy', bloodGroup: 'AB-', gender: 'Female', dob: '1993-06-18', city: 'Hyderabad', phone: '+91-9876500007', email: 'kavya@email.com', lastDonation: '2024-01-10', nextEligible: '2024-04-10', totalDonations: 7, status: 'eligible', medicalStatus: 'Good' },
];

export const mockBloodInventory = [
  { bloodGroup: 'A+', units: 145, expiringSoon: 12, lastUpdated: '2024-06-28' },
  { bloodGroup: 'A-', units: 38, expiringSoon: 3, lastUpdated: '2024-06-28' },
  { bloodGroup: 'B+', units: 112, expiringSoon: 8, lastUpdated: '2024-06-28' },
  { bloodGroup: 'B-', units: 24, expiringSoon: 2, lastUpdated: '2024-06-28' },
  { bloodGroup: 'AB+', units: 56, expiringSoon: 4, lastUpdated: '2024-06-28' },
  { bloodGroup: 'AB-', units: 18, expiringSoon: 1, lastUpdated: '2024-06-28' },
  { bloodGroup: 'O+', units: 189, expiringSoon: 15, lastUpdated: '2024-06-28' },
  { bloodGroup: 'O-', units: 42, expiringSoon: 5, lastUpdated: '2024-06-28' },
];

export const mockBloodRequests = [
  { id: 'REQ001', hospitalId: 'H1', hospitalName: 'Apollo Hospital', bloodGroup: 'O+', units: 4, priority: 'emergency', status: 'dispatched', requestDate: '2024-06-28 08:30', requiredBy: '2024-06-28 10:00', assignedBank: 'LifeBlood Bank', deliveryId: 'DEL001' },
  { id: 'REQ002', hospitalId: 'H3', hospitalName: 'AIIMS New Delhi', bloodGroup: 'A+', units: 2, priority: 'urgent', status: 'processing', requestDate: '2024-06-28 09:00', requiredBy: '2024-06-28 12:00', assignedBank: 'Red Cross', deliveryId: null },
  { id: 'REQ003', hospitalId: 'H2', hospitalName: 'Fortis Healthcare', bloodGroup: 'B+', units: 3, priority: 'normal', status: 'pending', requestDate: '2024-06-27 15:00', requiredBy: '2024-06-29 10:00', assignedBank: null, deliveryId: null },
  { id: 'REQ004', hospitalId: 'H4', hospitalName: 'Manipal Hospital', bloodGroup: 'AB-', units: 1, priority: 'emergency', status: 'delivered', requestDate: '2024-06-27 11:00', requiredBy: '2024-06-27 14:00', assignedBank: 'Sankalp India', deliveryId: 'DEL002' },
  { id: 'REQ005', hospitalId: 'H6', hospitalName: 'Kokilaben Hospital', bloodGroup: 'O-', units: 5, priority: 'urgent', status: 'approved', requestDate: '2024-06-28 07:45', requiredBy: '2024-06-28 11:00', assignedBank: 'LifeBlood Bank', deliveryId: null },
  { id: 'REQ006', hospitalId: 'H1', hospitalName: 'Apollo Hospital', bloodGroup: 'A-', units: 2, priority: 'normal', status: 'delivered', requestDate: '2024-06-26 14:00', requiredBy: '2024-06-27 10:00', assignedBank: 'Red Cross', deliveryId: 'DEL003' },
];

export const mockDeliveries = [
  { id: 'DEL001', requestId: 'REQ001', driverName: 'Arjun Patel', driverId: '5', vehicle: 'Refrigerated Van - MH-01-AB-1234', bloodGroup: 'O+', units: 4, from: 'LifeBlood Blood Bank, Mumbai', to: 'Apollo Hospital, Mumbai', status: 'in_transit', startTime: '2024-06-28 09:15', estimatedArrival: '2024-06-28 09:45', temperature: '4°C', distance: '8.2 km' },
  { id: 'DEL002', requestId: 'REQ004', driverName: 'Arjun Patel', driverId: '5', vehicle: 'Refrigerated Van - MH-01-AB-1234', bloodGroup: 'AB-', units: 1, from: 'Sankalp India, Bangalore', to: 'Manipal Hospital, Bangalore', status: 'delivered', startTime: '2024-06-27 11:30', estimatedArrival: '2024-06-27 12:00', deliveredAt: '2024-06-27 11:58', temperature: '4°C', distance: '5.4 km' },
  { id: 'DEL003', requestId: 'REQ006', driverName: 'Suresh Kumar', driverId: '5', vehicle: 'Refrigerated Van - DL-07-CD-5678', bloodGroup: 'A-', units: 2, from: 'Red Cross Centre, Delhi', to: 'Apollo Hospital, Delhi', status: 'delivered', startTime: '2024-06-26 15:00', estimatedArrival: '2024-06-26 15:30', deliveredAt: '2024-06-26 15:28', temperature: '4°C', distance: '12.1 km' },
  { id: 'DEL004', requestId: 'REQ007', driverName: 'Arjun Patel', driverId: '5', vehicle: 'Refrigerated Van - MH-01-AB-1234', bloodGroup: 'B+', units: 3, from: 'LifeBlood Blood Bank, Mumbai', to: 'Kokilaben Hospital, Mumbai', status: 'pending', startTime: null, estimatedArrival: null, temperature: '4°C', distance: '6.8 km' },
];

export const mockNotifications = [
  { id: 'N1', type: 'emergency', title: 'Emergency Blood Request', message: 'Apollo Hospital needs 4 units of O+ urgently', time: '5 min ago', read: false, userId: '1' },
  { id: 'N2', type: 'delivery', title: 'Delivery In Transit', message: 'DEL001 is on the way to Apollo Hospital', time: '12 min ago', read: false, userId: '1' },
  { id: 'N3', type: 'expiry', title: 'Blood Expiry Alert', message: '15 units of O+ expiring in 3 days', time: '1 hr ago', read: true, userId: '1' },
  { id: 'N4', type: 'donation', title: 'New Donor Registered', message: 'Kavya Reddy (AB-) has registered as a donor', time: '2 hr ago', read: true, userId: '1' },
  { id: 'N5', type: 'request', title: 'Blood Request Approved', message: 'Your request REQ005 has been approved', time: '3 hr ago', read: false, userId: '2' },
  { id: 'N6', type: 'delivery', title: 'Delivery Assigned', message: 'Your delivery DEL004 has been assigned to Arjun Patel', time: '4 hr ago', read: false, userId: '2' },
  { id: 'N7', type: 'donation', title: 'Donation Eligible', message: 'You are now eligible to donate blood again', time: '1 day ago', read: false, userId: '4' },
  { id: 'N8', type: 'emergency', title: 'Emergency Donation Request', message: 'O- donors needed within 5 km of your location', time: '2 days ago', read: true, userId: '4' },
  { id: 'N9', type: 'delivery', title: 'New Pickup Assigned', message: 'New blood delivery assigned: LifeBlood to Apollo', time: '15 min ago', read: false, userId: '5' },
];

export const mockDonationHistory = [
  { id: 'DON001', donorId: '4', date: '2024-03-20', bloodGroup: 'O+', units: 1, bloodBank: 'LifeBlood Bank', status: 'completed', certificate: true },
  { id: 'DON002', donorId: '4', date: '2023-12-10', bloodGroup: 'O+', units: 1, bloodBank: 'Red Cross Centre', status: 'completed', certificate: true },
  { id: 'DON003', donorId: '4', date: '2023-09-05', bloodGroup: 'O+', units: 1, bloodBank: 'LifeBlood Bank', status: 'completed', certificate: false },
  { id: 'DON004', donorId: '4', date: '2023-06-20', bloodGroup: 'O+', units: 1, bloodBank: 'Rotary Blood Bank', status: 'completed', certificate: true },
];

export const mockAnalytics = {
  monthlyRequests: [
    { month: 'Jan', requests: 42, fulfilled: 38 },
    { month: 'Feb', requests: 56, fulfilled: 51 },
    { month: 'Mar', requests: 48, fulfilled: 44 },
    { month: 'Apr', requests: 70, fulfilled: 63 },
    { month: 'May', requests: 65, fulfilled: 60 },
    { month: 'Jun', requests: 78, fulfilled: 72 },
  ],
  monthlyDonations: [
    { month: 'Jan', donations: 95 },
    { month: 'Feb', donations: 120 },
    { month: 'Mar', donations: 108 },
    { month: 'Apr', donations: 142 },
    { month: 'May', donations: 135 },
    { month: 'Jun', donations: 158 },
  ],
  bloodGroupDistribution: [
    { group: 'O+', value: 189, percentage: 30 },
    { group: 'A+', value: 145, percentage: 23 },
    { group: 'B+', value: 112, percentage: 18 },
    { group: 'AB+', value: 56, percentage: 9 },
    { group: 'O-', value: 42, percentage: 7 },
    { group: 'A-', value: 38, percentage: 6 },
    { group: 'B-', value: 24, percentage: 4 },
    { group: 'AB-', value: 18, percentage: 3 },
  ],
  weeklyDeliveries: [
    { day: 'Mon', deliveries: 8 },
    { day: 'Tue', deliveries: 12 },
    { day: 'Wed', deliveries: 9 },
    { day: 'Thu', deliveries: 15 },
    { day: 'Fri', deliveries: 11 },
    { day: 'Sat', deliveries: 6 },
    { day: 'Sun', deliveries: 4 },
  ],
  stats: {
    totalHospitals: 48,
    totalBloodBanks: 23,
    registeredDonors: 1247,
    activeDeliveries: 7,
    emergencyRequests: 3,
    totalBloodUnits: 624,
  },
};

export const mockTestimonials = [
  {
    id: 1,
    name: 'Dr. Priya Reddy',
    role: 'Chief Medical Officer',
    org: 'Apollo Hospitals Hyderabad',
    text: 'BloodLink significantly reduced the time required to arrange emergency blood units. The platform is fast, reliable, and easy to use.',
    rating: 5,
    avatar: null,
  },
  {
    id: 2,
    name: 'Dr. Rakesh Sharma',
    role: 'Head of Blood Transfusion Services',
    org: 'AIIMS Delhi',
    text: 'The real-time blood inventory helped our emergency department save valuable time during critical situations.',
    rating: 5,
    avatar: null,
  },
  {
    id: 3,
    name: 'Dr. Sneha Rao',
    role: 'Emergency Medicine Specialist',
    org: 'Yashoda Hospitals Hyderabad',
    text: 'Managing emergency blood requests has become much more efficient with BloodLink. It provides accurate availability and quick coordination.',
    rating: 5,
    avatar: null,
  },
  {
    id: 4,
    name: 'Arjun Patel',
    role: 'Emergency Logistics Coordinator',
    org: 'KIMS Hospitals Telangana',
    text: 'The delivery tracking system ensures blood reaches hospitals safely and on time during emergencies.',
    rating: 4,
    avatar: null,
  },
];

export const mockFAQs = [
  { id: 1, q: 'Who can register as a donor on BloodLink?', a: 'Anyone between 18–65 years, weighing over 45kg, in good health can register as a blood donor. Our eligibility checker guides you through the process.' },
  { id: 2, q: 'How often can I donate blood?', a: 'Whole blood can be donated every 3 months (90 days). Our platform automatically tracks your next eligible donation date.' },
  { id: 3, q: 'How does emergency blood request work?', a: 'Hospitals raise emergency requests with priority level. BloodLink instantly notifies nearby blood banks and eligible donors, ensuring fastest possible response.' },
  { id: 4, q: 'Is my personal data secure on BloodLink?', a: 'Yes. We use end-to-end encryption and comply with HIPAA and DISHA standards. Donor personal details are never shared with hospitals.' },
  { id: 5, q: 'How is blood transported safely?', a: 'All deliveries use temperature-controlled vehicles (2–6°C). Our platform monitors temperature in real-time throughout the delivery.' },
  { id: 6, q: 'Can hospitals see donor information?', a: 'No. Hospitals only see blood availability and inventory levels. Donor identities are kept strictly confidential by the blood bank.' },
];
