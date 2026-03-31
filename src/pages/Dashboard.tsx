import { useAuth } from '../hooks/useAuth';
import { motion } from 'motion/react';
import { LayoutDashboard, Users, Landmark, FileText, Plus } from 'lucide-react';

export default function Dashboard() {
  const { role } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-3 bg-maroon text-gold rounded-2xl">
          <LayoutDashboard size={32} />
        </div>
        <div>
          <h1 className="text-4xl font-serif font-bold text-maroon">{role} <span className="text-saffron">Dashboard</span></h1>
          <p className="text-gray-600">Manage your content and community interactions.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="md:col-span-1 space-y-2">
          <button className="w-full text-left px-6 py-3 rounded-xl bg-maroon text-gold font-bold flex items-center gap-3">
            <LayoutDashboard size={20} /> Overview
          </button>
          {role === 'Admin' && (
            <button className="w-full text-left px-6 py-3 rounded-xl text-maroon hover:bg-maroon/5 font-bold flex items-center gap-3">
              <Users size={20} /> Manage Users
            </button>
          )}
          <button className="w-full text-left px-6 py-3 rounded-xl text-maroon hover:bg-maroon/5 font-bold flex items-center gap-3">
            <Landmark size={20} /> Monuments
          </button>
          <button className="w-full text-left px-6 py-3 rounded-xl text-maroon hover:bg-maroon/5 font-bold flex items-center gap-3">
            <FileText size={20} /> Articles
          </button>
        </div>

        {/* Main Content */}
        <div className="md:col-span-3 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl shadow-lg border border-gold/10">
              <h4 className="text-gray-500 font-bold mb-2">Total Visits</h4>
              <p className="text-3xl font-bold text-maroon">12,450</p>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-lg border border-gold/10">
              <h4 className="text-gray-500 font-bold mb-2">Active Users</h4>
              <p className="text-3xl font-bold text-maroon">1,280</p>
            </div>
            <div className="bg-white p-6 rounded-3xl shadow-lg border border-gold/10">
              <h4 className="text-gray-500 font-bold mb-2">New Content</h4>
              <p className="text-3xl font-bold text-maroon">15</p>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-gold/10 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-maroon">Recent Activities</h3>
              <button className="bg-saffron text-maroon px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2">
                <Plus size={16} /> Add New
              </button>
            </div>
            <div className="p-6">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-gray-400 text-sm">
                    <th className="pb-4">Title</th>
                    <th className="pb-4">Type</th>
                    <th className="pb-4">Status</th>
                    <th className="pb-4">Date</th>
                  </tr>
                </thead>
                <tbody className="text-maroon">
                  <tr className="border-b border-gray-50">
                    <td className="py-4 font-bold">Taj Mahal Virtual Tour</td>
                    <td className="py-4">Tour</td>
                    <td className="py-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold uppercase">Approved</span></td>
                    <td className="py-4 text-sm">Mar 28, 2026</td>
                  </tr>
                  <tr className="border-b border-gray-50">
                    <td className="py-4 font-bold">Yoga & Wellness Article</td>
                    <td className="py-4">Article</td>
                    <td className="py-4"><span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded text-xs font-bold uppercase">Pending</span></td>
                    <td className="py-4 text-sm">Mar 30, 2026</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
