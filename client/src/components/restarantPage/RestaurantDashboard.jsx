import React from 'react';
import {
    LayoutDashboard, Package, Tag, Percent, Settings, LogOut,
    Plus, Search, Filter, MoreVertical, CreditCard, Banknote, Smartphone, Megaphone, TrendingUp
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const RestaurantDashboard = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Support persistence on refresh
    const [restaurantData, setRestaurantData] = React.useState(() => {
        if (location.state?.restaurantData) return location.state.restaurantData;
        const saved = localStorage.getItem('restoPartner_current');
        return saved ? JSON.parse(saved) : null;
    });

    const ownerName = restaurantData?.owner || "Restaurant Owner";
    const ownerEmail = restaurantData?.email || "owner@example.com";
    const restaurantName = restaurantData?.name || "My Restaurant";

    console.log("Restaurant Data in Dashboard:", restaurantData);

    // 30-day Revenue & Orders data
    const trendData = [
        { day: 'Jan 1', revenue: 12400, orders: 28 },
        { day: 'Jan 2', revenue: 15600, orders: 35 },
        { day: 'Jan 3', revenue: 11200, orders: 22 },
        { day: 'Jan 4', revenue: 18900, orders: 42 },
        { day: 'Jan 5', revenue: 22100, orders: 48 },
        { day: 'Jan 6', revenue: 25800, orders: 55 },
        { day: 'Jan 7', revenue: 19500, orders: 40 },
        { day: 'Jan 8', revenue: 21300, orders: 45 },
        { day: 'Jan 9', revenue: 17800, orders: 38 },
        { day: 'Jan 10', revenue: 23400, orders: 50 },
        { day: 'Jan 11', revenue: 28600, orders: 62 },
        { day: 'Jan 12', revenue: 31200, orders: 68 },
        { day: 'Jan 13', revenue: 27500, orders: 58 },
        { day: 'Jan 14', revenue: 24100, orders: 52 },
        { day: 'Jan 15', revenue: 19900, orders: 41 },
        { day: 'Jan 16', revenue: 26700, orders: 56 },
        { day: 'Jan 17', revenue: 29800, orders: 64 },
        { day: 'Jan 18', revenue: 33500, orders: 72 },
        { day: 'Jan 19', revenue: 35200, orders: 76 },
        { day: 'Jan 20', revenue: 30100, orders: 65 },
        { day: 'Jan 21', revenue: 28400, orders: 60 },
        { day: 'Jan 22', revenue: 32600, orders: 70 },
        { day: 'Jan 23', revenue: 36800, orders: 80 },
        { day: 'Jan 24', revenue: 38500, orders: 84 },
        { day: 'Jan 25', revenue: 41200, orders: 90 },
        { day: 'Jan 26', revenue: 37400, orders: 82 },
        { day: 'Jan 27', revenue: 34900, orders: 75 },
        { day: 'Jan 28', revenue: 39100, orders: 86 },
        { day: 'Jan 29', revenue: 42500, orders: 92 },
        { day: 'Jan 30', revenue: 45200, orders: 98 },
    ];

    const topSellingItems = [
        { name: 'Butter Chicken', price: '₹ 42,500', progress: 85, color: 'bg-orange-500' },
        { name: 'Paneer Tikka', price: '₹ 38,200', progress: 65, color: 'bg-orange-400' },
        { name: 'Garlic Naan', price: '₹ 18,900', progress: 45, color: 'bg-orange-500' },
        { name: 'Lamb Biryani', price: '₹ 24,100', progress: 55, color: 'bg-orange-400' },
    ];

    const orders = [
        { id: '#ORD-9021', items: 'Chicken Dum Biryani (x2), Paneer Tikka', type: 'PRE-ORDER', amount: '₹1,240.00', status: 'Completed', payment: 'UPI (PhonePe)', paymentIcon: Smartphone },
        { id: '#ORD-9020', items: 'Butter Chicken, Garlic Naan (x4), Lassi', type: 'TAKEAWAY', amount: '₹850.50', status: 'Completed', payment: 'Card (Visa)', paymentIcon: CreditCard },
        { id: '#ORD-9019', items: 'Dal Makhani, Jeera Rice, Gulab Jamun', type: 'DELIVERY', amount: '₹540.00', status: 'Cancelled', payment: 'Cash', paymentIcon: Banknote },
        { id: '#ORD-9018', items: 'Lamb Rogan Josh, Tandoori Roti (x2)', type: 'DINE-IN', amount: '₹720.00', status: 'Completed', payment: 'UPI (Google Pay)', paymentIcon: Smartphone },
    ];

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700">
                    <p className="text-xs font-bold text-gray-400 mb-2">{label}</p>
                    <p className="text-sm font-bold text-[#FF5F00]">₹{payload[0].value.toLocaleString()}</p>
                    <p className="text-sm font-bold text-blue-500">{payload[1].value} Orders</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="flex h-screen bg-[#F8F9FA] dark:bg-gray-950 font-sans text-gray-800 dark:text-gray-200 transition-colors duration-300">
            {/* Sidebar */}
            <div className="w-64 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 flex flex-col fixed h-full z-10 transition-colors">
                <div className="p-6 mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center text-[#FF5F00]">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-utensils"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" /></svg>
                        </div>
                        <div>
                            <h2 className="font-bold text-gray-900 dark:text-white leading-tight">RestoAdmin</h2>
                            <p className="text-[10px] text-gray-400 dark:text-gray-500 font-bold uppercase tracking-wider">Management Suite</p>
                        </div>
                    </div>
                </div>


                <nav className="flex-1 px-4 space-y-1">
                    <NavItem icon={LayoutDashboard} label="Overview" active onClick={() => navigate('/restaurant-dashboard')} />
                    <NavItem icon={Package} label="Product Management" onClick={() => navigate('/add-new-product')} />
                    <NavItem icon={Tag} label="Categories" onClick={() => navigate('/restaurant-categories')} />
                    <NavItem icon={Percent} label="Promotions" onClick={() => navigate('/restaurant-promotions')} />
                    <NavItem icon={Megaphone} label="Advertisement" onClick={() => navigate('/restaurant-advertisement')} />
                </nav>

                <div className="p-4 mt-auto border-t border-gray-50 dark:border-gray-800 bg-white dark:bg-gray-900">
                    <nav className="space-y-1 mb-3">
                        <NavItem icon={Settings} label="Settings" onClick={() => navigate('/restaurant-settings')} />
                    </nav>

                    {/* Account Section */}
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 border border-gray-100 dark:border-gray-800 transition-colors mb-3">
                        <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">Your Account</p>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                                {ownerName.charAt(0)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate leading-tight">{ownerName}</h4>
                                <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate mt-0.5">{ownerEmail}</p>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={() => {
                            localStorage.removeItem('restoPartner_current');
                            navigate('/');
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-500 dark:text-gray-400 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        <span>Logout</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 ml-64 p-8 overflow-y-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Business Overview</h1>
                        <p className="text-xs font-bold text-gray-400 dark:text-gray-500 flex items-center gap-1 uppercase tracking-widest mt-1">
                            <span className="w-2 h-2 rounded-full bg-green-500"></span> Live Dashboard
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 transition-colors group-focus-within:text-[#FF5F00]" />
                            <input
                                type="text"
                                placeholder="Universal search..."
                                className="pl-10 pr-4 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm font-medium focus:border-[#FF5F00] dark:focus:border-orange-500 outline-none w-64 shadow-sm transition-all text-gray-700 dark:text-gray-200"
                            />
                        </div>
                        <button className="bg-[#FF5F00] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-orange-100 dark:shadow-orange-900/20 hover:shadow-xl transition-all hover:scale-[1.02] flex items-center gap-2">
                            <Plus className="w-4 h-4" />
                            Create New
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {/* Revenue Card */}
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 relative overflow-hidden group hover:border-orange-100 dark:hover:border-orange-900/30 transition-colors">
                        <div className="flex justify-between items-start mb-4">
                            <p className="text-sm font-bold text-gray-500 dark:text-gray-400">Today's Revenue</p>
                            <span className="bg-green-50 dark:bg-green-900/20 text-green-600 text-xs font-bold px-2 py-1 rounded">+12.5%</span>
                        </div>
                        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">₹ 45,200 <span className="text-sm font-medium text-gray-400">INR</span></h2>
                        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-orange-50 dark:bg-orange-900/10 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
                    </div>

                    {/* Live Orders Card */}
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 relative overflow-hidden group hover:border-blue-100 dark:hover:border-blue-900/30 transition-colors">
                        <div className="flex justify-between items-start mb-4">
                            <p className="text-sm font-bold text-gray-500 dark:text-gray-400">Live Orders</p>
                        </div>
                        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">12 <span className="text-sm font-medium text-gray-400">Orders</span></h2>
                        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-50 dark:bg-blue-900/10 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
                    </div>

                    {/* Pending Orders Card */}
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 relative overflow-hidden group hover:border-red-100 dark:hover:border-red-900/30 transition-colors">
                        <div className="flex justify-between items-start mb-4">
                            <p className="text-sm font-bold text-gray-500 dark:text-gray-400">Pending Orders</p>
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                        </div>
                        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">08 <span className="text-sm font-medium text-gray-400">In Kitchen</span></h2>
                        <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-red-50 dark:bg-red-900/10 rounded-full opacity-50 group-hover:scale-110 transition-transform"></div>
                    </div>
                </div>

                {/* Charts Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    {/* Order Trends & Revenue Chart */}
                    <div className="lg:col-span-2 bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white text-lg">Order Trends & Revenue</h3>
                                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Revenue growth and order volume over the last 30 days</p>
                            </div>
                            <div className="flex items-center gap-4 text-xs font-bold">
                                <span className="flex items-center gap-1.5 text-[#FF5F00]"><span className="w-2.5 h-2.5 rounded-full bg-[#FF5F00]"></span> Revenue</span>
                                <span className="flex items-center gap-1.5 text-blue-500"><span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span> Orders</span>
                            </div>
                        </div>

                        <div className="h-72">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={trendData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#FF5F00" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#FF5F00" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="ordersGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2} />
                                            <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                                    <XAxis
                                        dataKey="day"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#9CA3AF', fontSize: 11, fontWeight: 600 }}
                                        interval={4}
                                    />
                                    <YAxis
                                        yAxisId="revenue"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#9CA3AF', fontSize: 11, fontWeight: 600 }}
                                        tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                                    />
                                    <YAxis
                                        yAxisId="orders"
                                        orientation="right"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#9CA3AF', fontSize: 11, fontWeight: 600 }}
                                    />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Area
                                        yAxisId="revenue"
                                        type="monotone"
                                        dataKey="revenue"
                                        stroke="#FF5F00"
                                        strokeWidth={2.5}
                                        fill="url(#revenueGradient)"
                                        dot={false}
                                        activeDot={{ r: 5, fill: '#FF5F00', stroke: '#fff', strokeWidth: 2 }}
                                    />
                                    <Area
                                        yAxisId="orders"
                                        type="monotone"
                                        dataKey="orders"
                                        stroke="#3B82F6"
                                        strokeWidth={2}
                                        fill="url(#ordersGradient)"
                                        dot={false}
                                        activeDot={{ r: 4, fill: '#3B82F6', stroke: '#fff', strokeWidth: 2 }}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Top Selling Items */}
                    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col">
                        <h3 className="font-bold text-gray-900 dark:text-white text-lg mb-6">Top Selling Items</h3>
                        <div className="flex-1 flex flex-col justify-between gap-4">
                            {topSellingItems.map((item, idx) => (
                                <div key={idx} className="group">
                                    <div className="flex justify-between items-center mb-2">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-800 overflow-hidden relative">
                                                <div className="absolute inset-0 bg-gradient-to-br from-orange-200 to-orange-400 dark:from-orange-800 dark:to-orange-600 flex items-center justify-center text-white text-xs font-bold">{idx + 1}</div>
                                            </div>
                                            <span className="font-bold text-sm text-gray-800 dark:text-gray-200">{item.name}</span>
                                        </div>
                                        <span className="font-bold text-sm text-gray-900 dark:text-white">{item.price}</span>
                                    </div>
                                    <div className="h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full ${item.color} rounded-full transition-all duration-1000 ease-out`}
                                            style={{ width: `${item.progress}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="mt-4 w-full py-3 text-[#FF5F00] font-bold text-sm border border-orange-100 dark:border-gray-700 rounded-xl hover:bg-orange-50 dark:hover:bg-orange-900/10 transition-colors">Download Full Report</button>
                    </div>
                </div>

                {/* Filters & Table Section */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                    <div className="p-6 border-b border-gray-50 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex gap-4 w-full md:w-auto">
                            <div className="relative flex-1 md:flex-initial">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input type="text" placeholder="Search Order ID..." className="pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-lg text-sm font-medium focus:border-orange-200 outline-none w-full md:w-64 text-gray-800 dark:text-gray-200" />
                            </div>
                            <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700">All Order Types <Filter className="w-3 h-3" /></button>
                            <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-100 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700">
                                Oct 01 - Oct 31, 2023
                            </button>
                        </div>
                        <div className="flex items-center gap-2 text-sm font-bold text-gray-400 cursor-pointer hover:text-gray-600 dark:hover:text-gray-300">
                            <Filter className="w-3 h-3" /> More Filters
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="text-xs text-gray-400 uppercase tracking-wider bg-gray-50/50 dark:bg-gray-800/50">
                                    <th className="px-6 py-4 font-bold border-b border-gray-50 dark:border-gray-800">Order ID</th>
                                    <th className="px-6 py-4 font-bold border-b border-gray-50 dark:border-gray-800 w-1/3">Items</th>
                                    <th className="px-6 py-4 font-bold border-b border-gray-50 dark:border-gray-800">Type</th>
                                    <th className="px-6 py-4 font-bold border-b border-gray-50 dark:border-gray-800 text-right">Amount</th>
                                    <th className="px-6 py-4 font-bold border-b border-gray-50 dark:border-gray-800">Status</th>
                                    <th className="px-6 py-4 font-bold border-b border-gray-50 dark:border-gray-800">Payment</th>
                                    <th className="px-6 py-4 font-bold border-b border-gray-50 dark:border-gray-800"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((order, index) => (
                                    <tr key={index} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50 transition-colors group">
                                        <td className="px-6 py-4 text-sm font-bold text-gray-900 dark:text-white">{order.id}</td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm font-medium text-gray-800 dark:text-gray-200 line-clamp-1">{order.items}</p>
                                            <p className="text-[10px] text-gray-400 font-bold mt-1">3 items total</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-block px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide border ${order.type === 'PRE-ORDER' ? 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800' :
                                                order.type === 'TAKEAWAY' ? 'bg-yellow-50 text-yellow-600 border-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-800' :
                                                    order.type === 'DELIVERY' ? 'bg-purple-50 text-purple-600 border-purple-100 dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-800' :
                                                        'bg-indigo-50 text-indigo-600 border-indigo-100 dark:bg-indigo-900/20 dark:text-indigo-400 dark:border-indigo-800'
                                                }`}>
                                                {order.type}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm font-bold text-gray-900 dark:text-white text-right">{order.amount}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className={`w-1.5 h-1.5 rounded-full ${order.status === 'Completed' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                                <span className={`text-xs font-bold ${order.status === 'Completed' ? 'text-green-600' : 'text-gray-400'}`}>{order.status}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                                                <order.paymentIcon className="w-3 h-3" />
                                                {order.payment}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 cursor-pointer">
                                            <MoreVertical className="w-4 h-4" />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="p-4 border-t border-gray-50 dark:border-gray-800 flex items-center justify-between text-xs font-medium text-gray-400">
                        <span>Showing 1 to 10 of 1,356 entries</span>
                        <div className="flex gap-1">
                            <button className="w-6 h-6 flex items-center justify-center border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 shadow-sm">‹</button>
                            <button className="w-6 h-6 flex items-center justify-center bg-[#FF5F00] text-white rounded shadow-md">1</button>
                            <button className="w-6 h-6 flex items-center justify-center border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 shadow-sm">2</button>
                            <button className="w-6 h-6 flex items-center justify-center border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 shadow-sm">3</button>
                            <span className="w-6 h-6 flex items-center justify-center">...</span>
                            <button className="w-8 h-6 flex items-center justify-center border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 shadow-sm">128</button>
                            <button className="w-6 h-6 flex items-center justify-center border border-gray-200 dark:border-gray-700 rounded hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 shadow-sm">›</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const NavItem = ({ icon: Icon, label, active, onClick }) => (
    <div onClick={onClick} className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${active
        ? 'bg-orange-50 dark:bg-orange-900/20 text-[#FF5F00] shadow-sm font-bold'
        : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium hover:text-gray-900 dark:hover:text-white'
        }`}>
        <Icon className={`w-5 h-5 ${active ? 'fill-current' : ''}`} strokeWidth={active ? 2.5 : 2} />
        <span className="text-sm">{label}</span>
        {label === 'Pending Orders' && (
            <div className="ml-auto w-1.5 h-1.5 bg-red-500 rounded-full"></div>
        )}
    </div>
);

export default RestaurantDashboard;
