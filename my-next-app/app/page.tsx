"use client"
import { useState,useEffect} from 'react';
import {
  addLeadAction,
  getLeadsAction,
  updateLeadAction,
  deleteLeadAction,
} from "@/app/lib/actions";

interface Lead {
  _id?: string;
  name: string;
  phone: string;
  email: string;
  interestedCourse: string;
  leadSource: string;
  status: 'New' | 'Contacted' | 'Enrolled' | 'Lost';
  counselorAssigned: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

const leadSources = ['Website', 'Referral', 'Walk-in', 'Social Media', 'Ads', 'Other'];
const counselors = ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson'];
const courses = ['Web Development', 'Data Science', 'Digital Marketing', 'Graphic Design', 'Mobile Development'];

export default function LeadManagementPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    status: '',
    leadSource: '',
    counselorAssigned: ''
  });

  const [newLead, setNewLead] = useState({
    name: '',
    phone: '',
    email: '',
    interestedCourse: '',
    leadSource: '',
    status: 'New' as const,
    counselorAssigned: '',
    notes: ''
  });

  useEffect(() => {
    fetchLeads();
  }, [searchTerm, filters]);

  const fetchLeads = async () => {
    try {
      const leadsData = await getLeadsAction(searchTerm, filters);
      // Convert dates to strings for display
      const serializedLeads = leadsData.map(lead => ({
        ...lead,
        _id: lead._id?.toString(),
        createdAt: lead.createdAt ? new Date(lead.createdAt).toISOString() : '',
        updatedAt: lead.updatedAt ? new Date(lead.updatedAt).toISOString() : ''

      }));
      setLeads(serializedLeads as any);
    } catch (error) {
      console.error('Error fetching leads:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddLead = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addLeadAction(newLead);
      setNewLead({
        name: '',
        phone: '',
        email: '',
        interestedCourse: '',
        leadSource: '',
        status: 'New',
        counselorAssigned: '',
        notes: ''
      });
      setShowAddForm(false);
      fetchLeads();
    } catch (error) {
      console.error('Error adding lead:', error);
      alert('Error adding lead. Please try again.');
    }
  };

  const handleUpdateStatus = async (id: string, newStatus: Lead['status']) => {
    try {
      await updateLeadAction(id, { status: newStatus });
      fetchLeads();
    } catch (error) {
      console.error('Error updating lead:', error);
      alert('Error updating lead status. Please try again.');
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (confirm('Are you sure you want to delete this lead?')) {
      try {
        await deleteLeadAction(id);
        fetchLeads();
      } catch (error) {
        console.error('Error deleting lead:', error);
        alert('Error deleting lead. Please try again.');
      }
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'New': return 'bg-blue-500 text-white';
      case 'Contacted': return 'bg-yellow-500 text-white';
      case 'Enrolled': return 'bg-green-500 text-white';
      case 'Lost': return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getStatusGradient = (status: string) => {
    switch (status) {
      case 'New': return 'from-blue-400 to-blue-600';
      case 'Contacted': return 'from-yellow-400 to-yellow-600';
      case 'Enrolled': return 'from-green-400 to-green-600';
      case 'Lost': return 'from-red-400 to-red-600';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white text-xl">Loading Leads...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4 sm:p-6 relative overflow-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/10 animate-pulse"
            style={{
              width: Math.random() * 100 + 50 + 'px',
              height: Math.random() * 100 + 50 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDelay: Math.random() * 5 + 's',
              animationDuration: Math.random() * 10 + 10 + 's'
            }}
          />
        ))}
      </div>

      {/* Glowing Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4 drop-shadow-2xl bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            Lead Management
          </h1>
          <p className="text-blue-200 text-lg sm:text-xl max-w-2xl mx-auto">
            Track, manage, and convert student enquiries with powerful analytics
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {['New', 'Contacted', 'Enrolled', 'Lost'].map((status) => {
            const count = leads.filter(lead => lead.status === status).length;
            return (
              <div 
                key={status}
                className={`bg-gradient-to-br ${getStatusGradient(status)} rounded-2xl p-4 text-center border border-white/20 shadow-2xl backdrop-blur-sm transform hover:scale-105 transition-all duration-300`}
              >
                <div className="text-3xl font-bold text-white mb-2">{count}</div>
                <div className="text-white/90 text-sm font-medium">{status} Leads</div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-white/20 shadow-2xl">
          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-1 min-w-[200px]">
              <label className="block text-white text-sm font-medium mb-2">Search Leads</label>
              <input
                type="text"
                placeholder="Search by name, email, phone, or course..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/30 transition-all duration-300"
              />
            </div>

            <div className="flex gap-4 flex-wrap">
              <div>
                <label className="block text-white text-sm font-medium mb-2">Status</label>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-black focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/30 transition-all duration-300"
                >
                  <option value="">All Status</option>
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Enrolled">Enrolled</option>
                  <option value="Lost">Lost</option>
                </select>
              </div>

              <div>
                <label className="block text-white text-sm font-medium mb-2">Source</label>
                <select
                  value={filters.leadSource}
                  onChange={(e) => setFilters({ ...filters, leadSource: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-black focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/30 transition-all duration-300"
                >
                  <option value="">All Sources</option>
                  {leadSources.map(source => (
                    <option key={source} value={source}>{source}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => setShowAddForm(true)}
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 font-medium shadow-2xl hover:shadow-3xl transform hover:scale-105 border border-white/20"
              >
                <span className="flex items-center gap-2">
                  <span className="text-lg">+</span>
                  Add New Lead
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Add Lead Form */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 w-full max-w-2xl border border-white/20 shadow-2xl">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">Add New Lead</h2>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="text-white/70 hover:text-white transition-colors text-2xl"
                >
                  ×
                </button>
              </div>
              <form onSubmit={handleAddLead} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Full Name *"
                    value={newLead.name}
                    onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                    className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number *"
                    value={newLead.phone}
                    onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                    className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email Address *"
                    value={newLead.email}
                    onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                    className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                    required
                  />
                  <select
                    value={newLead.interestedCourse}
                    onChange={(e) => setNewLead({ ...newLead, interestedCourse: e.target.value })}
                    className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                    required
                  >
                    <option value="">Select Course *</option>
                    {courses.map(course => (
                      <option key={course} value={course}>{course}</option>
                    ))}
                  </select>
                  <select
                    value={newLead.leadSource}
                    onChange={(e) => setNewLead({ ...newLead, leadSource: e.target.value })}
                    className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                    required
                  >
                    <option value="">Lead Source *</option>
                    {leadSources.map(source => (
                      <option key={source} value={source}>{source}</option>
                    ))}
                  </select>
                  <select
                    value={newLead.counselorAssigned}
                    onChange={(e) => setNewLead({ ...newLead, counselorAssigned: e.target.value })}
                    className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                    required
                  >
                    <option value="">Assign Counselor *</option>
                    {counselors.map(counselor => (
                      <option key={counselor} value={counselor}>{counselor}</option>
                    ))}
                  </select>
                </div>
                <textarea
                  placeholder="Additional Notes"
                  value={newLead.notes}
                  onChange={(e) => setNewLead({ ...newLead, notes: e.target.value })}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 h-20"
                />
                <div className="flex gap-3 justify-end pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-6 py-3 border border-white/20 text-white rounded-xl hover:bg-white/10 transition-all duration-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-medium shadow-lg"
                  >
                    Add Lead
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Leads Table */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-2xl">
          {leads.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📋</div>
              <p className="text-white/80 text-lg">No leads found. Add your first lead to get started!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-white">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="text-left py-4 px-4 font-semibold text-white/80">Name & Email</th>
                    <th className="text-left py-4 px-4 font-semibold text-white/80">Contact</th>
                    <th className="text-left py-4 px-4 font-semibold text-white/80">Course</th>
                    <th className="text-left py-4 px-4 font-semibold text-white/80">Source</th>
                    <th className="text-left py-4 px-4 font-semibold text-white/80">Status</th>
                    <th className="text-left py-4 px-4 font-semibold text-white/80">Counselor</th>
                    <th className="text-left py-4 px-4 font-semibold text-white/80">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead._id} className="border-b border-white/10 hover:bg-white/5 transition-all duration-300">
                      <td className="py-4 px-4">
                        <div>
                          <div className="font-medium text-white">{lead.name}</div>
                          <div className="text-sm text-white/60">{lead.email}</div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-white/80">{lead.phone}</td>
                      <td className="py-4 px-4 text-white/80">{lead.interestedCourse}</td>
                      <td className="py-4 px-4 text-white/80">{lead.leadSource}</td>
                      <td className="py-4 px-4">
                        <select
                          value={lead.status}
                          onChange={(e) => handleUpdateStatus(lead._id!, e.target.value as Lead['status'])}
                          className={`px-4 py-2 rounded-full text-sm font-medium border-0 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300 ${getStatusColor(lead.status)}`}
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Enrolled">Enrolled</option>
                          <option value="Lost">Lost</option>
                        </select>
                      </td>
                      <td className="py-4 px-4 text-white/80">{lead.counselorAssigned}</td>
                      <td className="py-4 px-4">
                        <button
                          onClick={() => handleDeleteLead(lead._id!)}
                          className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-xl hover:from-red-600 hover:to-pink-700 transition-all duration-300 text-sm shadow-lg"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}