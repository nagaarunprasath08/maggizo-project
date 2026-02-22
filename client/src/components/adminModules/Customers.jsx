import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronDown, Plus, Filter, Eye, Edit2, Ban, ChevronLeft, ChevronRight, Download, X, Bell } from 'lucide-react';

const Customers = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 100 }
        }
    };

    const customers = [
        { id: 1, name: "Sarah Miller", email: "sarah.miller@email.com", phone: "(555) 123-4567", orders: 24, status: "Active", initials: "SM", color: "bg-orange-100 text-orange-600" },
        { id: 2, name: "James Davis", email: "j.davis@web.net", phone: "(555) 987-6543", orders: 12, status: "Active", initials: "JD", color: "bg-blue-100 text-blue-600" },
        { id: 3, name: "Elena Thompson", email: "elena.t@service.com", phone: "(555) 234-5678", orders: 42, status: "Active", initials: "ET", color: "bg-orange-100 text-orange-600" },
        { id: 4, name: "Robert King", email: "king.rob@email.com", phone: "(555) 345-6789", orders: 8, status: "Active", initials: "RK", color: "bg-gray-100 text-gray-600" },
        { id: 5, name: "Maria Lopez (Disabled)", email: "m.lopez@cloud.com", phone: "(555) 456-7890", orders: 15, status: "Disabled", initials: "ML", color: "bg-gray-100 text-gray-400" },
    ];

    return (
        <motion.div
            className="ml-64 flex-1 p-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Sticky Header Wrapper */}
            <div className={`sticky top-0 z-20 px-8 -mx-8 pt-8 -mt-8 pb-1 transition-all duration-300 ${isScrolled ? 'bg-orange-500 shadow-md' : 'bg-gray-50'}`}>
                <motion.div className="flex justify-between items-start mb-6" variants={itemVariants}>
                    <div>
                        <h1 className={`text-2xl font-bold transition-colors ${isScrolled ? 'text-white' : 'text-gray-800'}`}>Customer Management</h1>
                        <p className={`mt-1 text-sm transition-colors ${isScrolled ? 'text-orange-100' : 'text-gray-500'}`}>Manage and monitor your restaurant's customer base.</p>
                    </div>
                    <button className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm">
                        <Plus size={18} />
                        Add New Customer
                    </button>
                </motion.div>

                <motion.header
                    className="mb-8 flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100"
                    variants={itemVariants}
                >
                    {/* Search Bar */}
                    <div className="relative w-96">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search customer, email, or phone..."
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/20 transition-all placeholder-gray-400"
                        />
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-6">
                        {/* Notification */}
                        <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-1.5 right-2 w-2 h-2 bg-orange-500 rounded-full border border-white"></span>
                        </button>

                        {/* Divider */}
                        <div className="h-8 w-px bg-gray-200"></div>

                        {/* global network */}
                        <button className="flex items-center gap-3 text-gray-700 hover:text-gray-900 transition-colors">
                            <span className="font-medium text-sm">Global Network</span>
                            <ChevronDown size={16} className="text-gray-400" />
                        </button>
                    </div>
                </motion.header>
            </div>

            <motion.div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden" variants={itemVariants}>
                {/* Tabs */}
                <div className="flex border-b border-gray-100 px-6 pt-4">
                    {['All Customers', 'Join Date', 'Order Count', 'VIP Members'].map((tab, index) => (
                        <button
                            key={tab}
                            className={`pb-4 px-4 text-sm font-medium transition-colors relative ${index === 0 ? 'text-orange-500' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            {tab}
                            {index === 0 && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500"
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Filters */}
                <div className="p-4 flex flex-wrap items-center justify-between gap-4 border-b border-gray-50">
                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
                            Status: Active
                            <ChevronDown size={14} className="text-gray-400" />
                        </button>
                        <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
                            Joined: Last 30 Days
                            <ChevronDown size={14} className="text-gray-400" />
                        </button>
                        <div className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 border border-orange-100 rounded-lg text-sm text-orange-600">
                            <span>Orders: &gt; 10</span>
                            <button className="hover:text-orange-800"><X size={14} /></button>
                        </div>
                    </div>
                    <button className="text-sm text-orange-500 font-medium hover:text-orange-600">
                        Clear Filters
                    </button>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-100 text-left">
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Email</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Phone</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Orders Placed</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {customers.map((customer) => (
                                <tr key={customer.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold ${customer.color}`}>
                                                {customer.initials}
                                            </div>
                                            <span className={`text-sm font-medium ${customer.status === 'Disabled' ? 'text-gray-400 italic' : 'text-gray-800'}`}>
                                                {customer.name}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{customer.email}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{customer.phone}</td>
                                    <td className="px-6 py-4">
                                        <span className="px-2.5 py-1 bg-orange-50 text-orange-600 rounded-md text-xs font-medium">
                                            {customer.orders} Orders
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button className="p-1.5 text-gray-400 hover:text-orange-500 transition-colors">
                                                <Eye size={18} />
                                            </button>
                                            <button className="p-1.5 text-gray-400 hover:text-blue-500 transition-colors">
                                                <Edit2 size={18} />
                                            </button>
                                            <button className="p-1.5 text-gray-400 hover:text-red-500 transition-colors">
                                                <Ban size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-gray-50/30">
                    <p className="text-sm text-gray-500">Showing <span className="font-medium">1-5</span> of <span className="font-medium">1,248</span> customers</p>
                    <div className="flex items-center gap-2">
                        <button className="p-2 border border-gray-200 rounded-lg bg-white disabled:opacity-50 text-gray-500 hover:bg-gray-50">
                            <ChevronLeft size={16} />
                        </button>
                        <button className="w-8 h-8 flex items-center justify-center bg-orange-500 text-white rounded-lg text-sm font-medium shadow-sm">1</button>
                        <button className="w-8 h-8 flex items-center justify-center border border-gray-200 bg-white text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50">2</button>
                        <button className="w-8 h-8 flex items-center justify-center border border-gray-200 bg-white text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50">3</button>
                        <span className="text-gray-400">...</span>
                        <button className="w-8 h-8 flex items-center justify-center border border-gray-200 bg-white text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-50">120</button>
                        <button className="p-2 border border-gray-200 rounded-lg bg-white disabled:opacity-50 text-gray-500 hover:bg-gray-50">
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default Customers;
