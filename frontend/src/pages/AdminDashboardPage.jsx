import { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Building2,
  MessageSquare,
  LogOut,
  Search,
  RefreshCw,
  Download,
  Trash2,
  X,
  Database,
  IndianRupee,
  Eye,
  Save,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { apiRequest, assetUrl } from '../lib/api';
import { formatINR, formatDate, downloadCSV } from '../lib/format';
import { usePageMeta } from '../hooks/usePageMeta';

const GUARD_STATUSES = ['New', 'Under Review', 'Shortlisted', 'Selected', 'Rejected'];
const CLIENT_STATUSES = ['New', 'Contacted', 'Site Visit Scheduled', 'Proposal Sent', 'Confirmed', 'Closed'];
const CONTACT_STATUSES = ['Open', 'In Progress', 'Resolved'];

const STATUS_BADGE = {
  New: 'bg-blue-50 text-blue-700 border-blue-200',
  Open: 'bg-blue-50 text-blue-700 border-blue-200',
  'Under Review': 'bg-amber-50 text-amber-800 border-amber-200',
  Contacted: 'bg-amber-50 text-amber-800 border-amber-200',
  'In Progress': 'bg-amber-50 text-amber-800 border-amber-200',
  'Site Visit Scheduled': 'bg-purple-50 text-purple-700 border-purple-200',
  Shortlisted: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Proposal Sent': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  Selected: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Resolved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Rejected: 'bg-rose-50 text-rose-700 border-rose-200',
  Closed: 'bg-charcoal-100 text-charcoal-600 border-charcoal-200',
};

export function AdminDashboardPage() {
  usePageMeta('Admin Dashboard', 'GreenBadge management console for guards, clients, and enquiries.');
  const navigate = useNavigate();

  const [adminUser, setAdminUser] = useState(null);
  const [tab, setTab] = useState('overview'); // overview | guards | clients | contacts
  const [dbMode, setDbMode] = useState('local');
  const [stats, setStats] = useState(null);
  const [guards, setGuards] = useState([]);
  const [clients, setClients] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Detail modal
  const [detail, setDetail] = useState(null); // { type, item }
  const [detailNotes, setDetailNotes] = useState('');
  const [detailStatus, setDetailStatus] = useState('');
  const [savingDetail, setSavingDetail] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleLogout = useCallback(() => {
    localStorage.removeItem('gb_admin_token');
    localStorage.removeItem('gb_admin_user');
    navigate('/admin/login', { replace: true });
  }, [navigate]);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [meRes, statsRes, guardsRes, clientsRes, contactsRes] = await Promise.all([
        apiRequest('/api/auth/me'),
        apiRequest('/api/admin/stats'),
        apiRequest('/api/admin/guards'),
        apiRequest('/api/admin/clients'),
        apiRequest('/api/admin/contacts'),
      ]);
      setAdminUser(meRes.admin);
      setDbMode(statsRes.dbMode);
      setStats(statsRes);
      setGuards(guardsRes.items || []);
      setClients(clientsRes.items || []);
      setContacts(contactsRes.items || []);
    } catch (err) {
      if (err.status === 401) {
        handleLogout();
        return;
      }
      setError(err.message || 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, [handleLogout]);

  useEffect(() => {
    const token = localStorage.getItem('gb_admin_token');
    if (!token) {
      navigate('/admin/login', { replace: true });
      return;
    }
    fetchAll();
  }, [fetchAll, navigate]);

  const switchTab = (nextTab) => {
    setTab(nextTab);
    setSearch('');
    setStatusFilter('All');
  };

  const openDetail = (type, item) => {
    setDetail({ type, item });
    setDetailStatus(item.status || '');
    setDetailNotes(item.notes || '');
  };

  const handleQuickStatus = async (type, id, status) => {
    try {
      const res = await apiRequest(`/api/admin/${type}/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      if (type === 'guards') setGuards((prev) => prev.map((x) => (x._id === id ? res.item : x)));
      if (type === 'clients') setClients((prev) => prev.map((x) => (x._id === id ? res.item : x)));
      if (type === 'contacts') setContacts((prev) => prev.map((x) => (x._id === id ? res.item : x)));
      showToast(`Status updated to "${status}"`);
      const s = await apiRequest('/api/admin/stats');
      setStats(s);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleSaveDetail = async () => {
    if (!detail) return;
    setSavingDetail(true);
    try {
      const { type, item } = detail;
      const res = await apiRequest(`/api/admin/${type}/${item._id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: detailStatus, notes: detailNotes }),
      });
      if (type === 'guards') setGuards((prev) => prev.map((x) => (x._id === item._id ? res.item : x)));
      if (type === 'clients') setClients((prev) => prev.map((x) => (x._id === item._id ? res.item : x)));
      if (type === 'contacts') setContacts((prev) => prev.map((x) => (x._id === item._id ? res.item : x)));
      setDetail({ type, item: res.item });
      const s = await apiRequest('/api/admin/stats');
      setStats(s);
      showToast('Record updated successfully');
    } catch (err) {
      setError(err.message);
    } finally {
      setSavingDetail(false);
    }
  };

  const handleDelete = async (type, id, label) => {
    if (!window.confirm(`Delete ${label}? This cannot be undone.`)) return;
    try {
      await apiRequest(`/api/admin/${type}/${id}`, { method: 'DELETE' });
      if (type === 'guards') setGuards((prev) => prev.filter((x) => x._id !== id));
      if (type === 'clients') setClients((prev) => prev.filter((x) => x._id !== id));
      if (type === 'contacts') setContacts((prev) => prev.filter((x) => x._id !== id));
      if (detail?.item?._id === id) setDetail(null);
      const s = await apiRequest('/api/admin/stats');
      setStats(s);
      showToast('Record deleted');
    } catch (err) {
      setError(err.message);
    }
  };

  const filterList = (items, fields) => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const okStatus = statusFilter === 'All' || item.status === statusFilter;
      const okSearch = !q || fields.some((f) => String(item[f] || '').toLowerCase().includes(q));
      return okStatus && okSearch;
    });
  };

  const visibleGuards = filterList(guards, ['applicationId', 'fullName', 'mobile', 'email', 'preferredLocation', 'city', 'education']);
  const visibleClients = filterList(clients, ['requestId', 'companyName', 'contactPerson', 'mobile', 'email', 'location', 'serviceType', 'requestType']);
  const visibleContacts = filterList(contacts, ['ticketId', 'name', 'mobile', 'email', 'subject', 'channel', 'message']);

  const exportCurrentCSV = () => {
    if (tab === 'guards') {
      downloadCSV(
        'greenbadge-guard-applications.csv',
        ['App ID', 'Full Name', 'Mobile', 'Email', 'Age', 'City', 'Education', 'Experience', 'Preferred Location', 'Status', 'Date'],
        visibleGuards.map((g) => [g.applicationId, g.fullName, g.mobile, g.email, g.age, g.city, g.education, g.experience, g.preferredLocation, g.status, formatDate(g.createdAt)])
      );
    } else if (tab === 'clients') {
      downloadCSV(
        'greenbadge-client-requests.csv',
        ['Req ID', 'Company', 'Contact', 'Mobile', 'Email', 'Location', 'Service', 'Guards', 'Request Type', 'Est. Monthly INR', 'Status', 'Date'],
        visibleClients.map((c) => [c.requestId, c.companyName, c.contactPerson, c.mobile, c.email, c.location, c.serviceType, c.guardsRequired, c.requestType, c.estimatedMonthlyINR, c.status, formatDate(c.createdAt)])
      );
    } else if (tab === 'contacts') {
      downloadCSV(
        'greenbadge-enquiries.csv',
        ['Ticket ID', 'Name', 'Mobile', 'Email', 'Channel', 'Subject', 'Status', 'Date'],
        visibleContacts.map((m) => [m.ticketId, m.name, m.mobile, m.email, m.channel, m.subject, m.status, formatDate(m.createdAt)])
      );
    }
  };

  return (
    <div className="min-h-screen bg-charcoal-100/70 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-forest-950 text-white shrink-0 flex flex-col">
        <div className="p-5 border-b border-white/10 flex items-center justify-between lg:block">
          <Link to="/">
            <BrandLogo variant="light" size="sm" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="lg:hidden inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" /> Logout
          </button>
        </div>

        <nav className="flex lg:flex-col gap-1 p-3 overflow-x-auto">
          {[
            { key: 'overview', label: 'Overview', icon: LayoutDashboard },
            { key: 'guards', label: `Guards (${guards.length})`, icon: Users },
            { key: 'clients', label: `Clients (${clients.length})`, icon: Building2 },
            { key: 'contacts', label: `Enquiries (${contacts.length})`, icon: MessageSquare },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => switchTab(item.key)}
                className={`flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  tab === item.key
                    ? 'bg-forest-800 text-white shadow-sm'
                    : 'text-forest-100/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 text-[#5cd19e]" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="mt-auto hidden lg:block p-4 border-t border-white/10 space-y-3">
          <div className="rounded-xl bg-white/5 px-3 py-2.5 text-xs">
            <div className="flex items-center gap-1.5 text-brass-500 font-semibold">
              <Database className="h-3.5 w-3.5" />
              {dbMode === 'mongo' ? 'MongoDB Connected' : 'Local JSON Store'}
            </div>
            <p className="mt-1 text-forest-100/65 truncate">{adminUser?.email || 'admin@greenbadge.in'}</p>
          </div>
          <Link
            to="/"
            className="block rounded-xl border border-white/15 px-3 py-2 text-center text-xs font-semibold text-forest-100 hover:bg-white/10"
          >
            View Live Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500/20 px-3 py-2 text-xs font-bold text-rose-200 hover:bg-rose-500/30 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-charcoal-950 capitalize">
              {tab === 'overview' ? 'Management Overview' : tab === 'guards' ? 'Security Guard Applications' : tab === 'clients' ? 'Client Registrations & Quotes' : 'Customer Enquiries & Support'}
            </h1>
            <p className="text-xs text-charcoal-500 mt-0.5">
              Welcome back, {adminUser?.name || 'Admin'} • Hyderabad Operations Console
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            {tab !== 'overview' && (
              <button
                type="button"
                onClick={exportCurrentCSV}
                className="inline-flex items-center gap-1.5 rounded-xl border border-charcoal-200 bg-white px-3.5 py-2 text-xs font-bold text-charcoal-800 hover:bg-forest-50 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" /> Export CSV
              </button>
            )}
            <button
              type="button"
              onClick={fetchAll}
              className="inline-flex items-center gap-1.5 rounded-xl bg-forest-800 px-3.5 py-2 text-xs font-bold text-white hover:bg-forest-700 cursor-pointer"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {toast && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-[#16A34A]" /> {toast}
          </div>
        )}

        {error && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
            <AlertCircle className="h-4 w-4 shrink-0" /> {error}
          </div>
        )}

        {/* OVERVIEW TAB */}
        {tab === 'overview' && stats && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl border border-charcoal-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">Guard Applications</p>
                <p className="mt-2 font-display text-3xl font-extrabold text-forest-800">{stats.totals.guardApplications}</p>
                <p className="mt-1 text-xs text-charcoal-500">
                  <span className="font-bold text-blue-700">{stats.totals.newGuards} new</span> • {stats.totals.shortlistedOrSelected} shortlisted/selected
                </p>
              </div>
              <div className="rounded-2xl border border-charcoal-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">Client Requests</p>
                <p className="mt-2 font-display text-3xl font-extrabold text-charcoal-950">{stats.totals.clientRequests}</p>
                <p className="mt-1 text-xs text-charcoal-500">
                  <span className="font-bold text-blue-700">{stats.totals.newClients} new</span> • {stats.totals.totalGuardsRequested} guards requested
                </p>
              </div>
              <div className="rounded-2xl border border-charcoal-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">Est. Monthly Pipeline</p>
                <p className="mt-2 flex items-center gap-0.5 font-display text-3xl font-extrabold text-[#16A34A]">
                  <IndianRupee className="h-6 w-6" />
                  {stats.totals.pipelineValueINR.toLocaleString('en-IN')}
                </p>
                <p className="mt-1 text-xs text-charcoal-500">Active client proposals & requests</p>
              </div>
              <div className="rounded-2xl border border-charcoal-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-500">Open Enquiries</p>
                <p className="mt-2 font-display text-3xl font-extrabold text-amber-700">{stats.totals.openEnquiries}</p>
                <p className="mt-1 text-xs text-charcoal-500">Out of {stats.totals.contactEnquiries} total tickets</p>
              </div>
            </div>

            {/* Status Breakdown Bars */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-charcoal-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-bold text-charcoal-950">Guard Application Pipeline</h2>
                  <button type="button" onClick={() => switchTab('guards')} className="text-xs font-bold text-forest-800 hover:underline cursor-pointer">
                    Manage →
                  </button>
                </div>
                <div className="space-y-3">
                  {GUARD_STATUSES.map((st) => {
                    const count = stats.breakdowns.guards[st] || 0;
                    const pct = stats.totals.guardApplications ? Math.round((count / stats.totals.guardApplications) * 100) : 0;
                    return (
                      <div key={st}>
                        <div className="flex justify-between text-xs font-medium mb-1">
                          <span className="text-charcoal-700">{st}</span>
                          <span className="text-charcoal-500">{count} ({pct}%)</span>
                        </div>
                        <div className="h-2 rounded-full bg-charcoal-100 overflow-hidden">
                          <div className="h-full rounded-full bg-forest-800" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-charcoal-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-bold text-charcoal-950">Client Request Pipeline</h2>
                  <button type="button" onClick={() => switchTab('clients')} className="text-xs font-bold text-forest-800 hover:underline cursor-pointer">
                    Manage →
                  </button>
                </div>
                <div className="space-y-3">
                  {CLIENT_STATUSES.map((st) => {
                    const count = stats.breakdowns.clients[st] || 0;
                    const pct = stats.totals.clientRequests ? Math.round((count / stats.totals.clientRequests) * 100) : 0;
                    return (
                      <div key={st}>
                        <div className="flex justify-between text-xs font-medium mb-1">
                          <span className="text-charcoal-700">{st}</span>
                          <span className="text-charcoal-500">{count} ({pct}%)</span>
                        </div>
                        <div className="h-2 rounded-full bg-charcoal-100 overflow-hidden">
                          <div className="h-full rounded-full bg-brass-500" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Recent Activity Lists */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-charcoal-200 bg-white p-6 shadow-sm">
                <h2 className="text-base font-bold text-charcoal-950 mb-4">Recent Guard Applications</h2>
                <div className="divide-y divide-charcoal-100">
                  {(stats.recent.guards || []).map((g) => (
                    <div key={g._id} className="flex items-center justify-between py-3 gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-charcoal-900 truncate">{g.fullName}</p>
                        <p className="text-xs text-charcoal-500 truncate">{g.preferredLocation} • {g.experience}</p>
                      </div>
                      <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${STATUS_BADGE[g.status] || 'bg-charcoal-100'}`}>
                        {g.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-charcoal-200 bg-white p-6 shadow-sm">
                <h2 className="text-base font-bold text-charcoal-950 mb-4">Recent Client Quote Requests</h2>
                <div className="divide-y divide-charcoal-100">
                  {(stats.recent.clients || []).map((c) => (
                    <div key={c._id} className="flex items-center justify-between py-3 gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-charcoal-900 truncate">{c.companyName}</p>
                        <p className="text-xs text-charcoal-500 truncate">{c.guardsRequired} guards • {c.location}</p>
                      </div>
                      <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${STATUS_BADGE[c.status] || 'bg-charcoal-100'}`}>
                        {c.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FILTER TOOLBAR FOR TABLE TABS */}
        {tab !== 'overview' && (
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="h-4 w-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, ID, mobile, location..."
                className="w-full rounded-xl border border-charcoal-200 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-forest-700 focus:outline-none"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-charcoal-200 bg-white px-4 py-2.5 text-sm font-medium focus:border-forest-700 focus:outline-none"
            >
              <option value="All">All Statuses</option>
              {(tab === 'guards' ? GUARD_STATUSES : tab === 'clients' ? CLIENT_STATUSES : CONTACT_STATUSES).map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        )}

        {/* GUARDS TABLE */}
        {tab === 'guards' && (
          <div className="overflow-hidden rounded-2xl border border-charcoal-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-forest-900 text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3.5">Candidate</th>
                    <th className="px-4 py-3.5">Contact</th>
                    <th className="px-4 py-3.5">Experience / Location</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal-100">
                  {visibleGuards.length === 0 ? (
                    <tr><td colSpan={5} className="px-4 py-10 text-center text-charcoal-500">No guard applications match your filters.</td></tr>
                  ) : visibleGuards.map((g) => (
                    <tr key={g._id} className="hover:bg-forest-50/40">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          {g.photoUrl ? (
                            <img src={assetUrl(g.photoUrl)} alt={g.fullName} className="h-10 w-10 rounded-full object-cover border border-charcoal-200" />
                          ) : (
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-100 text-xs font-bold text-forest-800 shrink-0">
                              {g.fullName?.slice(0, 2).toUpperCase()}
                            </div>
                          )}
                          <div>
                            <p className="font-bold text-charcoal-950">{g.fullName}</p>
                            <p className="text-[11px] font-mono text-charcoal-500">{g.applicationId} • Age {g.age}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-xs">
                        <p className="font-semibold text-charcoal-800">{g.mobile}</p>
                        <p className="text-charcoal-500">{g.email}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs">
                        <p className="font-semibold text-charcoal-800">{g.experience}</p>
                        <p className="text-charcoal-500">{g.preferredLocation}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          value={g.status}
                          onChange={(e) => handleQuickStatus('guards', g._id, e.target.value)}
                          className={`rounded-lg border px-2.5 py-1 text-xs font-bold cursor-pointer ${STATUS_BADGE[g.status] || 'bg-charcoal-100'}`}
                        >
                          {GUARD_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <button type="button" onClick={() => openDetail('guards', g)} className="rounded-lg p-1.5 text-forest-800 hover:bg-forest-100 cursor-pointer" title="View & Notes">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button type="button" onClick={() => handleDelete('guards', g._id, g.fullName)} className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer" title="Delete">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CLIENTS TABLE */}
        {tab === 'clients' && (
          <div className="overflow-hidden rounded-2xl border border-charcoal-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-forest-900 text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3.5">Organization</th>
                    <th className="px-4 py-3.5">Contact</th>
                    <th className="px-4 py-3.5">Service & Size</th>
                    <th className="px-4 py-3.5">Est. Value</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal-100">
                  {visibleClients.length === 0 ? (
                    <tr><td colSpan={6} className="px-4 py-10 text-center text-charcoal-500">No client requests match your filters.</td></tr>
                  ) : visibleClients.map((c) => (
                    <tr key={c._id} className="hover:bg-forest-50/40">
                      <td className="px-4 py-3.5">
                        <p className="font-bold text-charcoal-950">{c.companyName}</p>
                        <p className="text-[11px] font-mono text-charcoal-500">{c.requestId} • {c.location}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs">
                        <p className="font-semibold text-charcoal-800">{c.contactPerson}</p>
                        <p className="text-charcoal-500">{c.mobile}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs">
                        <p className="font-semibold text-charcoal-800">{c.serviceType}</p>
                        <p className="text-forest-700 font-medium">{c.guardsRequired} Guards • {c.requestType}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs font-bold text-charcoal-900">
                        {formatINR(c.estimatedMonthlyINR)}/mo
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          value={c.status}
                          onChange={(e) => handleQuickStatus('clients', c._id, e.target.value)}
                          className={`rounded-lg border px-2.5 py-1 text-xs font-bold cursor-pointer ${STATUS_BADGE[c.status] || 'bg-charcoal-100'}`}
                        >
                          {CLIENT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <button type="button" onClick={() => openDetail('clients', c)} className="rounded-lg p-1.5 text-forest-800 hover:bg-forest-100 cursor-pointer" title="View & Notes">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button type="button" onClick={() => handleDelete('clients', c._id, c.companyName)} className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer" title="Delete">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CONTACTS TABLE */}
        {tab === 'contacts' && (
          <div className="overflow-hidden rounded-2xl border border-charcoal-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-forest-900 text-white text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3.5">Ticket / Sender</th>
                    <th className="px-4 py-3.5">Contact</th>
                    <th className="px-4 py-3.5">Subject & Channel</th>
                    <th className="px-4 py-3.5">Date</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-charcoal-100">
                  {visibleContacts.length === 0 ? (
                    <tr><td colSpan={6} className="px-4 py-10 text-center text-charcoal-500">No enquiries match your filters.</td></tr>
                  ) : visibleContacts.map((m) => (
                    <tr key={m._id} className="hover:bg-forest-50/40">
                      <td className="px-4 py-3.5">
                        <p className="font-bold text-charcoal-950">{m.name}</p>
                        <p className="text-[11px] font-mono text-charcoal-500">{m.ticketId}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs">
                        <p className="font-semibold text-charcoal-800">{m.mobile}</p>
                        <p className="text-charcoal-500">{m.email}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs">
                        <p className="font-semibold text-charcoal-900">{m.subject}</p>
                        <p className="text-forest-700">{m.channel}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-charcoal-500">{formatDate(m.createdAt)}</td>
                      <td className="px-4 py-3.5">
                        <select
                          value={m.status}
                          onChange={(e) => handleQuickStatus('contacts', m._id, e.target.value)}
                          className={`rounded-lg border px-2.5 py-1 text-xs font-bold cursor-pointer ${STATUS_BADGE[m.status] || 'bg-charcoal-100'}`}
                        >
                          {CONTACT_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <button type="button" onClick={() => openDetail('contacts', m)} className="rounded-lg p-1.5 text-forest-800 hover:bg-forest-100 cursor-pointer" title="View & Notes">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button type="button" onClick={() => handleDelete('contacts', m._id, m.ticketId)} className="rounded-lg p-1.5 text-rose-600 hover:bg-rose-50 cursor-pointer" title="Delete">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Detail & Notes Drawer Modal */}
      {detail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-end bg-charcoal-950/60 backdrop-blur-sm"
          onClick={() => setDetail(null)}
        >
          <div
            className="h-full w-full max-w-lg overflow-y-auto bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-charcoal-200 pb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-forest-700">
                  {detail.type === 'guards' ? 'Guard Application' : detail.type === 'clients' ? 'Client Request' : 'Customer Enquiry'}
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-charcoal-950">
                  {detail.item.fullName || detail.item.companyName || detail.item.name}
                </h2>
                <p className="text-xs font-mono text-charcoal-500">
                  {detail.item.applicationId || detail.item.requestId || detail.item.ticketId} • {formatDate(detail.item.createdAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetail(null)}
                className="rounded-lg p-2 hover:bg-charcoal-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              {detail.type === 'guards' && (
                <>
                  {detail.item.photoUrl && (
                    <img
                      src={assetUrl(detail.item.photoUrl)}
                      alt={detail.item.fullName}
                      className="h-32 w-32 rounded-2xl object-cover border border-charcoal-200"
                    />
                  )}
                  <div className="grid grid-cols-2 gap-3 rounded-xl bg-forest-50 p-4 text-xs">
                    <div><span className="text-charcoal-500">Mobile:</span> <p className="font-bold">{detail.item.mobile}</p></div>
                    <div><span className="text-charcoal-500">Age:</span> <p className="font-bold">{detail.item.age} yrs</p></div>
                    <div className="col-span-2"><span className="text-charcoal-500">Email:</span> <p className="font-bold">{detail.item.email}</p></div>
                    <div className="col-span-2"><span className="text-charcoal-500">Address:</span> <p className="font-bold">{detail.item.address}, {detail.item.city}</p></div>
                    <div><span className="text-charcoal-500">Education:</span> <p className="font-bold">{detail.item.education}</p></div>
                    <div><span className="text-charcoal-500">Experience:</span> <p className="font-bold">{detail.item.experience}</p></div>
                    <div className="col-span-2"><span className="text-charcoal-500">Preferred Location:</span> <p className="font-bold">{detail.item.preferredLocation}</p></div>
                  </div>
                </>
              )}

              {detail.type === 'clients' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3 rounded-xl bg-forest-50 p-4 text-xs">
                    <div><span className="text-charcoal-500">Contact Person:</span> <p className="font-bold">{detail.item.contactPerson}</p></div>
                    <div><span className="text-charcoal-500">Mobile:</span> <p className="font-bold">{detail.item.mobile}</p></div>
                    <div className="col-span-2"><span className="text-charcoal-500">Email:</span> <p className="font-bold">{detail.item.email}</p></div>
                    <div><span className="text-charcoal-500">Location:</span> <p className="font-bold">{detail.item.location}</p></div>
                    <div><span className="text-charcoal-500">Request Type:</span> <p className="font-bold">{detail.item.requestType}</p></div>
                    <div className="col-span-2"><span className="text-charcoal-500">Service:</span> <p className="font-bold">{detail.item.serviceType}</p></div>
                    <div><span className="text-charcoal-500">Guards Needed:</span> <p className="font-bold">{detail.item.guardsRequired}</p></div>
                    <div><span className="text-charcoal-500">Est. Monthly INR:</span> <p className="font-bold text-forest-800">{formatINR(detail.item.estimatedMonthlyINR)}</p></div>
                  </div>
                  {detail.item.requirements && (
                    <div className="rounded-xl border border-charcoal-200 p-4 text-xs">
                      <p className="font-bold text-charcoal-700 mb-1">Additional Requirements</p>
                      <p className="text-charcoal-600 leading-relaxed">{detail.item.requirements}</p>
                    </div>
                  )}
                </div>
              )}

              {detail.type === 'contacts' && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3 rounded-xl bg-forest-50 p-4 text-xs">
                    <div><span className="text-charcoal-500">Mobile:</span> <p className="font-bold">{detail.item.mobile}</p></div>
                    <div><span className="text-charcoal-500">Channel:</span> <p className="font-bold">{detail.item.channel}</p></div>
                    <div className="col-span-2"><span className="text-charcoal-500">Email:</span> <p className="font-bold">{detail.item.email}</p></div>
                    <div className="col-span-2"><span className="text-charcoal-500">Subject:</span> <p className="font-bold">{detail.item.subject}</p></div>
                  </div>
                  <div className="rounded-xl border border-charcoal-200 p-4 text-xs">
                    <p className="font-bold text-charcoal-700 mb-1">Message</p>
                    <p className="text-charcoal-600 leading-relaxed whitespace-pre-line">{detail.item.message}</p>
                  </div>
                </div>
              )}

              {/* Status & Notes Editor */}
              <div className="border-t border-charcoal-200 pt-5 space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                    Update Status
                  </label>
                  <select
                    value={detailStatus}
                    onChange={(e) => setDetailStatus(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-3.5 py-2.5 text-sm font-semibold focus:border-forest-700 focus:outline-none"
                  >
                    {(detail.type === 'guards' ? GUARD_STATUSES : detail.type === 'clients' ? CLIENT_STATUSES : CONTACT_STATUSES).map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal-700">
                    Internal Management Notes
                  </label>
                  <textarea
                    rows={4}
                    value={detailNotes}
                    onChange={(e) => setDetailNotes(e.target.value)}
                    placeholder="Add interview feedback, site visit time, call logs..."
                    className="mt-1.5 w-full rounded-xl border border-charcoal-200 px-3.5 py-2.5 text-sm focus:border-forest-700 focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleSaveDetail}
                  disabled={savingDetail}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest-800 px-5 py-3 text-sm font-bold text-white hover:bg-forest-700 disabled:opacity-60 cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  {savingDetail ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
