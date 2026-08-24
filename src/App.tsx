import React, { useState, useEffect } from 'react';
import { Page, Product, User, Order, AppNotification, SettingsState, ToastMessage } from './types';
import { 
  INITIAL_PRODUCTS, 
  INITIAL_USERS, 
  INITIAL_ORDERS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_SETTINGS 
} from './data/mockData';
import { Sidebar } from './components/Sidebar';
import { TopNavbar } from './components/TopNavbar';
import { DashboardPage } from './components/DashboardPage';
import { ProductsPage } from './components/ProductsPage';
import { UsersPage } from './components/UsersPage';
import { OrdersPage } from './components/OrdersPage';
import { SettingsPage } from './components/SettingsPage';
import { ProductModal } from './components/modals/ProductModal';
import { UserModal } from './components/modals/UserModal';
import { OrderModal } from './components/modals/OrderModal';
import { LogoutConfirmModal } from './components/modals/LogoutConfirmModal';
import { ToastNotification } from './components/ToastNotification';
import { LoginPage } from './components/LoginPage';

export function App() {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const savedAuth = localStorage.getItem('nexora_auth');
    return savedAuth !== null ? savedAuth === 'true' : true;
  });

  // Navigation
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Domain State with LocalStorage Persistence
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('saas_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('saas_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('saas_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('saas_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [settings, setSettings] = useState<SettingsState>(() => {
    const saved = localStorage.getItem('saas_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  // Modal States
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [userModalOpen, setUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [viewingOrder, setViewingOrder] = useState<Order | null>(null);
  const [orderModalMode, setOrderModalMode] = useState<'create' | 'view'>('create');

  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('saas_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('saas_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('saas_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('saas_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('saas_settings', JSON.stringify(settings));
  }, [settings]);

  // Toast Trigger Helper
  const showToast = (text: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Product Operations
  const handleSaveProduct = (productData: Partial<Product>) => {
    if (productData.id) {
      // Edit
      setProducts((prev) =>
        prev.map((p) => (p.id === productData.id ? ({ ...p, ...productData } as Product) : p))
      );
      showToast(`Updated product "${productData.name}"`);
    } else {
      // Create
      const newProduct: Product = {
        id: `prod-${Date.now()}`,
        name: productData.name || 'Untitled Product',
        sku: productData.sku || `SKU-${Math.floor(100 + Math.random() * 900)}`,
        category: productData.category || 'Audio',
        price: productData.price || 0,
        stock: productData.stock || 0,
        status: productData.status || 'In Stock',
        image: productData.image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&auto=format&fit=crop&q=80',
        description: productData.description
      };
      setProducts((prev) => [newProduct, ...prev]);
      showToast(`Created product "${newProduct.name}"`);
    }
  };

  const handleDeleteProduct = (id: string) => {
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast(`Removed product "${target?.name || 'Item'}"`, 'info');
  };

  // User Operations
  const handleSaveUser = (userData: Partial<User>) => {
    if (userData.id) {
      setUsers((prev) =>
        prev.map((u) => (u.id === userData.id ? ({ ...u, ...userData } as User) : u))
      );
      showToast(`Updated user permissions for "${userData.name}"`);
    } else {
      const newUser: User = {
        id: `usr-${Date.now()}`,
        name: userData.name || 'New Member',
        email: userData.email || 'user@example.com',
        avatar: userData.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(userData.name || 'user')}`,
        role: userData.role || 'Viewer',
        status: userData.status || 'Active',
        dateJoined: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
      };
      setUsers((prev) => [newUser, ...prev]);
      showToast(`Invited "${newUser.name}" as ${newUser.role}`);
    }
  };

  const handleDeleteUser = (id: string) => {
    const target = users.find((u) => u.id === id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    showToast(`Removed "${target?.name || 'User'}"`, 'info');
  };

  const handleToggleUserStatus = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const nextStatus = u.status === 'Active' ? 'Inactive' : 'Active';
          showToast(`Marked ${u.name} as ${nextStatus}`);
          return { ...u, status: nextStatus };
        }
        return u;
      })
    );
  };

  // Order Operations
  const handleSaveOrder = (orderData: Partial<Order>) => {
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: orderData.orderNumber || `#ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: orderData.customerName || 'Customer',
      customerEmail: orderData.customerEmail,
      product: orderData.product || 'Standard License',
      amount: orderData.amount || 0,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      payment: orderData.payment || 'Success',
      status: orderData.status || 'Processing',
      shippingAddress: orderData.shippingAddress
    };
    setOrders((prev) => [newOrder, ...prev]);
    showToast(`Created order ${newOrder.orderNumber}`);
  };

  const handleDownloadReport = () => {
    showToast('Enterprise Performance Report downloaded (PDF)');
  };

  const handleLogin = (userEmail: string) => {
    setIsAuthenticated(true);
    localStorage.setItem('nexora_auth', 'true');
    showToast(`Ku soo dhawaaw NEXORA Admin Panel (${userEmail})`, 'success');
  };

  const handleLogoutConfirm = () => {
    setLogoutModalOpen(false);
    setIsAuthenticated(false);
    localStorage.setItem('nexora_auth', 'false');
    showToast('Waad ka baxday NEXORA Admin Panel (Signed out)', 'info');
  };

  if (!isAuthenticated) {
    return (
      <>
        <LoginPage onLogin={handleLogin} defaultEmail={settings.email} />
        <ToastNotification toasts={toasts} onDismiss={handleDismissToast} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans antialiased flex flex-col selection:bg-indigo-100 selection:text-indigo-700">
      {/* Fixed Sidebar */}
      <Sidebar
        currentPage={currentPage}
        onNavigate={(p) => {
          setCurrentPage(p);
          setSearchQuery('');
        }}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onLogoutClick={() => setLogoutModalOpen(true)}
      />

      {/* Top Navbar */}
      <TopNavbar
        currentPage={currentPage}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenMobileMenu={() => setMobileSidebarOpen(true)}
        onNavigate={(p) => {
          setCurrentPage(p);
          setSearchQuery('');
        }}
        settings={settings}
        notifications={notifications}
        onMarkNotificationRead={(id) => {
          setNotifications((prev) =>
            prev.map((n) => (n.id === id ? { ...n, read: true } : n))
          );
        }}
        onClearNotifications={() => {
          setNotifications([]);
          showToast('Notifications cleared');
        }}
        onLogoutClick={() => setLogoutModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 md:ml-[240px] pt-20 pb-16 px-4 sm:px-6 md:px-8 max-w-[1600px] transition-all duration-300">
        {currentPage === 'dashboard' && (
          <DashboardPage
            orders={orders}
            users={users}
            onNavigate={(p) => {
              setCurrentPage(p);
              setSearchQuery('');
            }}
            onDownloadReport={handleDownloadReport}
            onSelectOrder={(ord) => {
              setViewingOrder(ord);
              setOrderModalMode('view');
              setOrderModalOpen(true);
            }}
          />
        )}

        {currentPage === 'products' && (
          <ProductsPage
            products={products}
            searchQuery={searchQuery}
            onAddProduct={() => {
              setEditingProduct(null);
              setProductModalOpen(true);
            }}
            onEditProduct={(p) => {
              setEditingProduct(p);
              setProductModalOpen(true);
            }}
            onDeleteProduct={handleDeleteProduct}
          />
        )}

        {currentPage === 'users' && (
          <UsersPage
            users={users}
            searchQuery={searchQuery}
            onAddUser={() => {
              setEditingUser(null);
              setUserModalOpen(true);
            }}
            onEditUser={(u) => {
              setEditingUser(u);
              setUserModalOpen(true);
            }}
            onDeleteUser={handleDeleteUser}
            onToggleUserStatus={handleToggleUserStatus}
          />
        )}

        {currentPage === 'orders' && (
          <OrdersPage
            orders={orders}
            searchQuery={searchQuery}
            onNewOrder={() => {
              setViewingOrder(null);
              setOrderModalMode('create');
              setOrderModalOpen(true);
            }}
            onViewOrderDetails={(ord) => {
              setViewingOrder(ord);
              setOrderModalMode('view');
              setOrderModalOpen(true);
            }}
          />
        )}

        {currentPage === 'settings' && (
          <SettingsPage
            settings={settings}
            onUpdateSettings={setSettings}
            onShowToast={showToast}
          />
        )}
      </main>

      {/* Global Modals */}
      <ProductModal
        isOpen={productModalOpen}
        onClose={() => setProductModalOpen(false)}
        onSave={handleSaveProduct}
        initialProduct={editingProduct}
      />

      <UserModal
        isOpen={userModalOpen}
        onClose={() => setUserModalOpen(false)}
        onSave={handleSaveUser}
        initialUser={editingUser}
      />

      <OrderModal
        isOpen={orderModalOpen}
        onClose={() => setOrderModalOpen(false)}
        onSave={handleSaveOrder}
        viewingOrder={viewingOrder}
        mode={orderModalMode}
      />

      <LogoutConfirmModal
        isOpen={logoutModalOpen}
        onClose={() => setLogoutModalOpen(false)}
        onConfirm={handleLogoutConfirm}
      />

      {/* Floating Toast Notification Bar */}
      <ToastNotification toasts={toasts} onDismiss={handleDismissToast} />
    </div>
  );
}

export default App;
