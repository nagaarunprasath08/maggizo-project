import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Customers from './Customers';
import Restaurant from './Restaurant';
import Notification from './Notification';
import Approval from './Approval';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Search, Bell, ChevronDown, Store, Users, ShoppingBag, FileClock, Eye, CheckCircle, UserPlus, Utensils } from 'lucide-react';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('Dashboard');
    const [isScrolled, setIsScrolled] = useState(false);
    const [counts, setCounts] = useState({ total: 0, pending: 0, approved: 0 });

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);

        const fetchCounts = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/restaurants');
                const data = response.data;
                setCounts({
                    total: data.length,
                    pending: data.filter(r => r.approval_status === 'pending').length,
                    approved: data.filter(r => r.approval_status === 'approved').length
                });
            } catch (err) {
                console.error("Error fetching counts:", err);
            }
        };
        fetchCounts();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100
            }
        }
    };

    const stats = [
        {
            title: "Total Restaurants",
            value: counts.total.toString(),
            icon: Store,
            color: "orange",
            badge: `${counts.approved} Approved`,
            badgeColor: "green"
        },
        {
            title: "Total Customers",
            value: "1,240",
            icon: Users,
            color: "blue",
            badge: "+12.5%",
            badgeColor: "orange"
        },
        {
            title: "Total Orders",
            value: "856",
            icon: ShoppingBag,
            color: "purple",
            badge: "+8.2%",
            badgeColor: "orange"
        },
        {
            title: "Pending Approvals",
            value: counts.pending.toString(),
            icon: FileClock,
            color: "yellow",
            badge: "High Priority",
            badgeColor: "orange"
        }
    ];

    const getColorClasses = (color) => {
        const colors = {
            orange: "bg-orange-100 text-orange-600",
            blue: "bg-blue-100 text-blue-600",
            purple: "bg-purple-100 text-purple-600",
            yellow: "bg-yellow-100 text-yellow-600",
            green: "bg-green-100 text-green-600",
        };
        return colors[color] || colors.orange;
    };

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
            {activeTab === 'Dashboard' && (
                <motion.div
                    className="ml-64 flex-1 p-8"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Sticky Header Wrapper */}
                    <div className={`sticky top-0 z-20 px-8 -mx-8 pt-8 -mt-8 pb-1 transition-all duration-300 ${isScrolled ? 'bg-orange-500 shadow-md' : 'bg-gray-50'}`}>
                        <motion.div className="mb-6 flex justify-between items-end" variants={itemVariants}>
                            <div>
                                <h1 className={`text-2xl font-bold transition-colors ${isScrolled ? 'text-white' : 'text-gray-800'}`}>Dashboard</h1>
                                <p className={`mt-1 text-sm transition-colors ${isScrolled ? 'text-orange-100' : 'text-gray-500'}`}>HOME &gt; DASHBOARD</p>
                            </div>
                            <h2 className={`text-xl font-semibold transition-colors ${isScrolled ? 'text-white' : 'text-gray-800'}`}>Welcome Admin</h2>
                        </motion.div>

                        <motion.header
                            className="mb-6 flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100"
                            variants={itemVariants}
                        >
                            {/* Search Bar */}
                            <div className="relative w-96">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Search orders, restaurants, or users..."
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

                    {/* Content Placeholder */}
                    <motion.div variants={itemVariants}>
                        <div className="mb-8">
                            <h3 className='text-xl font-semibold text-gray-800 mb-1'>Admin Dashboard Home</h3>
                            <p className='text-gray-500 text-sm'>Overview of your restaurant ecosystem and latest activities.</p>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    variants={itemVariants}
                                    className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div className={`p-3 rounded-lg ${getColorClasses(stat.color)}`}>
                                            <stat.icon size={24} />
                                        </div>
                                        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getColorClasses(stat.badgeColor)}`}>
                                            {stat.badge}
                                        </span>
                                    </div>
                                    <h4 className="text-gray-500 text-sm font-medium mb-1">{stat.title}</h4>
                                    <h3 className="text-3xl font-bold text-gray-800">{stat.value}</h3>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Charts and Activity Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
                        {/* Simple SVG Chart */}
                        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800">Order Trends & Revenue</h3>
                                    <p className="text-gray-500 text-sm">Revenue growth and order volume over the last 30 days</p>
                                </div>
                                <div className="bg-gray-100 p-1 rounded-lg flex text-sm">
                                    <button className="px-3 py-1 bg-white shadow-sm rounded-md text-gray-800 font-medium">Week</button>
                                    <button className="px-3 py-1 text-gray-500 hover:text-gray-700">Month</button>
                                </div>
                            </div>

                            {/* Custom SVG Line Chart */}
                            <div className="relative h-64 w-full flex items-end justify-between px-4 pb-6 overflow-hidden">
                                {/* Grid Lines */}
                                <div className="absolute inset-0 flex flex-col justify-between py-6 px-4 pointer-events-none">
                                    <div className="border-t border-gray-50 border-dashed w-full h-full"></div>
                                    <div className="border-t border-gray-50 border-dashed w-full"></div>
                                    <div className="border-t border-gray-50 border-dashed w-full"></div>
                                    <div className="border-t border-gray-50 border-dashed w-full"></div>
                                </div>

                                {/* The Curve */}
                                <svg className="absolute inset-x-0 bottom-0 h-48 w-full" preserveAspectRatio="none" viewBox="0 0 800 200">
                                    <defs>
                                        <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                            <stop offset="0%" stopColor="#FB923C" stopOpacity="0.2" />
                                            <stop offset="100%" stopColor="#FB923C" stopOpacity="0" />
                                        </linearGradient>
                                    </defs>
                                    <path
                                        d="M0,200 L800,200"
                                        fill="url(#chartGradient)"
                                    />
                                    <motion.path
                                        d="M0,200 L800,200"
                                        fill="none"
                                        stroke="#F97316"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: 1 }}
                                        transition={{ duration: 1.5, ease: "easeInOut" }}
                                    />
                                </svg>

                                {/* X Axis Labels */}
                                <span className="text-xs text-gray-400 z-10">WEEK 1</span>
                                <span className="text-xs text-gray-400 z-10">WEEK 2</span>
                                <span className="text-xs text-gray-400 z-10">WEEK 3</span>
                                <span className="text-xs text-gray-400 z-10">WEEK 4</span>
                            </div>
                        </div>

                        {/* Activity Feed */}
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-800 mb-6">Recent Activity Feed</h3>
                            <div className="space-y-6">
                                {[
                                    { title: "New Order #ORD-9921", subtitle: "Table 4, Downtown Bistro • $0.00", time: "2 minutes ago", icon: ShoppingBag, color: "bg-orange-100 text-orange-600" },
                                    { title: "New Customer Registered", subtitle: "Sarah Jenkins joined the platform", time: "15 minutes ago", icon: UserPlus, color: "bg-blue-100 text-blue-600" },
                                    { title: "New Order #ORD-9920", subtitle: "Takeaway, Lakeside Grill • $0.00", time: "24 minutes ago", icon: ShoppingBag, color: "bg-orange-100 text-orange-600" },
                                    { title: "New Customer Registered", subtitle: "Marcus Chen joined the platform", time: "45 minutes ago", icon: UserPlus, color: "bg-blue-100 text-blue-600" },
                                    { title: "Restaurant Approved", subtitle: "'The Spice Garden' is now live", time: "1 hour ago", icon: CheckCircle, color: "bg-green-100 text-green-600" },
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${item.color}`}>
                                            <item.icon size={18} />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-semibold text-gray-800">{item.title}</h4>
                                            <p className="text-xs text-gray-500 mt-0.5">{item.subtitle}</p>
                                            <p className="text-xs text-gray-400 mt-1">{item.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <button className="w-full mt-6 py-2.5 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                                View All Activity
                            </button>
                        </div>
                    </div>

                    {/* Latest Orders Summary */}
                    <div className="mt-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-800">Latest Orders Summary</h3>
                            <button className="text-orange-500 hover:text-orange-600 text-sm font-medium flex items-center gap-2">
                                Download Report
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="text-left border-b border-gray-100">
                                        <th className="pb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Order ID</th>
                                        <th className="pb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Restaurant</th>
                                        <th className="pb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Customer</th>
                                        <th className="pb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                                        <th className="pb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Amount</th>
                                        <th className="pb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {[
                                        { id: "#ORD-7241", restaurant: "Downtown Bistro", customer: "Sarah Jenkins", status: "Completed", amount: "$0.00", statusColor: "bg-green-100 text-green-700" },
                                        { id: "#ORD-7240", restaurant: "Lakeside Grill", customer: "Mark Thompson", status: "Preparing", amount: "$0.00", statusColor: "bg-orange-100 text-orange-700" },
                                        { id: "#ORD-7239", restaurant: "The Corner Cafe", customer: "Jessica Lee", status: "Delivery", amount: "$0.00", statusColor: "bg-blue-100 text-blue-700" },
                                        { id: "#ORD-7238", restaurant: "Burger House HQ", customer: "David Miller", status: "Completed", amount: "$0.00", statusColor: "bg-green-100 text-green-700" },
                                    ].map((row, i) => (
                                        <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="py-4 text-sm font-medium text-gray-800">{row.id}</td>
                                            <td className="py-4 text-sm text-gray-600">{row.restaurant}</td>
                                            <td className="py-4 text-sm text-gray-600">{row.customer}</td>
                                            <td className="py-4">
                                                <span className={`px-2.5 py-1 rounded-md text-xs font-medium ${row.statusColor}`}>
                                                    {row.status}
                                                </span>
                                            </td>
                                            <td className="py-4 text-sm font-semibold text-gray-800">{row.amount}</td>
                                            <td className="py-4 text-right">
                                                <button className="text-gray-400 hover:text-gray-600 transition-colors">
                                                    <Eye size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </motion.div>
            )}

            {activeTab === 'Customers' && <Customers />}

            {activeTab === 'Restaurant' && <Restaurant />}

            {activeTab === 'Notification' && <Notification />}

            {activeTab === 'Approval' && <Approval />}
        </div>
    )
}

export default Dashboard;
