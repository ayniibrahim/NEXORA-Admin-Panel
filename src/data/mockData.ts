import { User, Product, Order, AppNotification, SettingsState } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Echo Pro Wireless',
    sku: 'EP-W-001',
    category: 'Audio',
    price: 249.00,
    stock: 142,
    status: 'In Stock',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&auto=format&fit=crop&q=80',
    description: 'High-fidelity wireless studio headphones with active noise cancellation and 40h battery life.'
  },
  {
    id: 'prod-2',
    name: 'Typecraft Mechanical',
    sku: 'TC-M-045',
    category: 'Peripherals',
    price: 129.50,
    stock: 0,
    status: 'Out of Stock',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&auto=format&fit=crop&q=80',
    description: 'Custom hot-swappable mechanical keyboard with lubricated switches and PBT keycaps.'
  },
  {
    id: 'prod-3',
    name: 'Lumina Studio 4K Display',
    sku: 'LUM-D-270',
    category: 'Displays',
    price: 799.00,
    stock: 28,
    status: 'In Stock',
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&auto=format&fit=crop&q=80',
    description: '27-inch 4K IPS designer monitor with 99% DCI-P3 color accuracy and 90W USB-C PD.'
  },
  {
    id: 'prod-4',
    name: 'Apex Ergonomic Mouse',
    sku: 'APX-M-012',
    category: 'Peripherals',
    price: 89.00,
    stock: 85,
    status: 'In Stock',
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=300&auto=format&fit=crop&q=80',
    description: 'Vertical ergonomic precision mouse designed to reduce wrist strain during long sessions.'
  },
  {
    id: 'prod-5',
    name: 'AeroPods Max ANC',
    sku: 'AP-NC-909',
    category: 'Audio',
    price: 349.00,
    stock: 7,
    status: 'Low Stock',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=300&auto=format&fit=crop&q=80',
    description: 'Premium spatial audio wireless over-ear headphones with titanium composite drivers.'
  },
  {
    id: 'prod-6',
    name: 'OmniDock Thunderbolt 4',
    sku: 'ODK-TB-44',
    category: 'Accessories',
    price: 189.99,
    stock: 52,
    status: 'In Stock',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&auto=format&fit=crop&q=80',
    description: '14-in-1 high-speed docking station supporting dual 4K 60Hz displays and 100W pass-through.'
  },
  {
    id: 'prod-7',
    name: 'Horizon Ultra Curved 34"',
    sku: 'HZ-34-UW',
    category: 'Displays',
    price: 1049.00,
    stock: 0,
    status: 'Out of Stock',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&auto=format&fit=crop&q=80',
    description: 'Ultrawide 3440x1440 OLED curved monitor with 175Hz refresh rate and HDR1000.'
  },
  {
    id: 'prod-8',
    name: 'StreamMic Studio Pro',
    sku: 'SM-DYN-01',
    category: 'Audio',
    price: 159.00,
    stock: 63,
    status: 'In Stock',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&auto=format&fit=crop&q=80',
    description: 'Broadcast-quality dynamic cardioid microphone with onboard DSP and XLR/USB-C connectivity.'
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-1',
    name: 'Sarah Jenkins',
    email: 'sarah.j@example.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    role: 'Admin',
    status: 'Active',
    dateJoined: 'Oct 24, 2023'
  },
  {
    id: 'usr-2',
    name: 'Michael Chen',
    email: 'm.chen@example.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    role: 'Editor',
    status: 'Active',
    dateJoined: 'Nov 02, 2023'
  },
  {
    id: 'usr-3',
    name: 'Elena Rodriguez',
    email: 'elena.r@example.com',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    role: 'Viewer',
    status: 'Inactive',
    dateJoined: 'Dec 15, 2023'
  },
  {
    id: 'usr-4',
    name: 'Marcus Cole',
    email: 'm.cole@techcorp.io',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    role: 'Viewer',
    status: 'Active',
    dateJoined: 'Feb 04, 2024'
  },
  {
    id: 'usr-5',
    name: 'David Kim',
    email: 'dkim99@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
    role: 'Editor',
    status: 'Active',
    dateJoined: 'Jan 10, 2024'
  },
  {
    id: 'usr-6',
    name: 'Amanda Price',
    email: 'aprice@enterprise.com',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    role: 'Admin',
    status: 'Active',
    dateJoined: 'Jan 18, 2024'
  },
  {
    id: 'usr-7',
    name: 'Alex Morgan',
    email: 'alex.morgan@example.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    role: 'Admin',
    status: 'Active',
    dateJoined: 'Sep 12, 2023'
  },
  {
    id: 'usr-8',
    name: 'Chloe Bennett',
    email: 'c.bennett@designstudio.co',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    role: 'Editor',
    status: 'Active',
    dateJoined: 'Feb 19, 2024'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-1',
    orderNumber: '#ORD-1234',
    customerName: 'Acme Corp',
    customerEmail: 'billing@acmecorp.com',
    product: 'Enterprise License - Annual',
    amount: 12000.00,
    date: 'Oct 24, 2023',
    payment: 'Success',
    status: 'Delivered',
    shippingAddress: '100 Industrial Parkway, Austin, TX'
  },
  {
    id: 'ord-2',
    orderNumber: '#ORD-1235',
    customerName: 'Global Tech',
    customerEmail: 'accounts@globaltech.io',
    product: 'Pro Plan - Monthly',
    amount: 499.00,
    date: 'Oct 23, 2023',
    payment: 'Failed',
    status: 'Processing',
    shippingAddress: '450 Innovation Way, San Francisco, CA'
  },
  {
    id: 'ord-3',
    orderNumber: '#ORD-1236',
    customerName: 'Stark Industries',
    customerEmail: 'purchasing@starkindustries.com',
    product: 'Enterprise License - Custom',
    amount: 45000.00,
    date: 'Oct 22, 2023',
    payment: 'Success',
    status: 'Delivered',
    shippingAddress: '10880 Malibu Point, Malibu, CA'
  },
  {
    id: 'ord-4',
    orderNumber: '#ORD-1237',
    customerName: 'Wayne Enterprises',
    customerEmail: 'b.wayne@waynecorp.com',
    product: 'Starter Plan - Annual',
    amount: 1200.00,
    date: 'Oct 21, 2023',
    payment: 'Success',
    status: 'Delivered',
    shippingAddress: '1007 Mountain Drive, Gotham City, NJ'
  },
  {
    id: 'ord-5',
    orderNumber: '#ORD-9021',
    customerName: 'Acme Corp',
    customerEmail: 'orders@acme.com',
    product: 'Echo Pro Wireless x5',
    amount: 1250.00,
    date: 'Oct 20, 2023',
    payment: 'Success',
    status: 'Delivered',
    shippingAddress: '782 Tech Boulevard, Seattle, WA'
  },
  {
    id: 'ord-6',
    orderNumber: '#ORD-9022',
    customerName: 'Globex Inc',
    customerEmail: 'h.simpson@globex.org',
    product: 'Typecraft Mechanical x6',
    amount: 840.50,
    date: 'Oct 19, 2023',
    payment: 'Pending',
    status: 'Processing',
    shippingAddress: '12 Cypress Creek Rd, Eugene, OR'
  },
  {
    id: 'ord-7',
    orderNumber: '#ORD-9023',
    customerName: 'Initech',
    customerEmail: 'peter.g@initech.com',
    product: 'Lumina Studio 4K x4',
    amount: 3200.00,
    date: 'Oct 18, 2023',
    payment: 'Success',
    status: 'Delivered',
    shippingAddress: '4120 Freemont Ave, Dallas, TX'
  },
  {
    id: 'ord-8',
    orderNumber: '#ORD-9024',
    customerName: 'Soylent Corp',
    customerEmail: 'supply@soylent.com',
    product: 'StreamMic Studio Pro x1',
    amount: 150.00,
    date: 'Oct 17, 2023',
    payment: 'Success',
    status: 'Delivered',
    shippingAddress: '90 Green Street, New York, NY'
  },
  {
    id: 'ord-9',
    orderNumber: '#ORD-9025',
    customerName: 'Stark Ind.',
    customerEmail: 'logistics@stark.com',
    product: 'Horizon Ultra Curved x9',
    amount: 9500.00,
    date: 'Oct 16, 2023',
    payment: 'Pending',
    status: 'Processing',
    shippingAddress: '200 Park Avenue, New York, NY'
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'New High-Value Order',
    message: 'Stark Industries placed a new enterprise order for $45,000.00',
    time: '10m ago',
    read: false,
    type: 'order'
  },
  {
    id: 'notif-2',
    title: 'Low Stock Alert',
    message: 'AeroPods Max ANC is running low (7 units remaining).',
    time: '45m ago',
    read: false,
    type: 'system'
  },
  {
    id: 'notif-3',
    title: 'New Team Member',
    message: 'Sarah Jenkins accepted your invitation and joined as Admin.',
    time: '2h ago',
    read: true,
    type: 'user'
  },
  {
    id: 'notif-4',
    title: 'Payment Failed',
    message: 'Recurring charge for Global Tech #ORD-1235 failed.',
    time: '5h ago',
    read: true,
    type: 'payment'
  }
];

export const INITIAL_SETTINGS: SettingsState = {
  firstName: 'Alex',
  lastName: 'Morgan',
  email: 'alex.morgan@example.com',
  bio: 'Senior product manager focused on enterprise solutions and scalable operations.',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
  timezone: '(GMT-08:00) Pacific Time',
  language: 'English (US)',
  emailNotifications: true,
  pushNotifications: false,
  twoFactorEnabled: false
};

export const SALES_REVENUE_DATA = [
  { label: 'Mon', revenue: 2400, orders: 18, heightPercent: 40 },
  { label: 'Tue', revenue: 3800, orders: 27, heightPercent: 55 },
  { label: 'Wed', revenue: 3100, orders: 22, heightPercent: 45 },
  { label: 'Thu', revenue: 5200, orders: 41, heightPercent: 70 },
  { label: 'Fri', revenue: 4900, orders: 36, heightPercent: 65 },
  { label: 'Sat', revenue: 6700, orders: 58, heightPercent: 85 },
  { label: 'Sun', revenue: 8400, orders: 72, heightPercent: 100 }
];

export const ORDERS_OVERVIEW_DATA = [
  { label: 'Q1', orders: 340, value: '$128k', heightPercent: 30, isCurrent: false },
  { label: 'Q2', orders: 580, value: '$210k', heightPercent: 50, isCurrent: false },
  { label: 'Q3', orders: 460, value: '$175k', heightPercent: 40, isCurrent: false },
  { label: 'Q4', orders: 920, value: '$340k', heightPercent: 80, isCurrent: false },
  { label: "Q1'24", orders: 710, value: '$290k', heightPercent: 60, isCurrent: true }
];
