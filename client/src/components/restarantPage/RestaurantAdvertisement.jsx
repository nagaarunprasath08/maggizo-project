import React, { useState } from 'react';
import {
    LayoutDashboard, Package, Tag, Percent, Settings, LogOut,
    Megaphone, Plus, TrendingUp, Users, Target, BarChart3, MoreHorizontal
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RestaurantAdvertisement = () => {
    const navigate = useNavigate();

    const restaurantData = JSON.parse(localStorage.getItem('restoPartner_current') || '{}');

    return (
        <div className="flex h-screen bg-[#F8F9FA] dark:bg-gray-950 font-sans text-gray-800 dark:text-gray-200 transition-colors duration-300">
            {/* Sidebar */}
            <div className="w-64 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 flex flex-col fixed h-full z-10 hidden md:flex transition-colors">
                <div className="p-6 mb-4">
                    <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/restaurant-dashboard')}>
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
                    <NavItem icon={LayoutDashboard} label="Overview" onClick={() => navigate('/restaurant-dashboard')} />
                    <NavItem icon={Package} label="Product Management" onClick={() => navigate('/add-new-product')} />
                    <NavItem icon={Tag} label="Categories" onClick={() => navigate('/restaurant-categories')} />
                    <NavItem icon={Percent} label="Promotions" onClick={() => navigate('/restaurant-promotions')} />
                    <NavItem icon={Megaphone} label="Advertisement" active />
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
                                {(restaurantData.owner || "R").charAt(0)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate leading-tight">{restaurantData.owner || "Restaurant Owner"}</h4>
                                <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate mt-0.5">{restaurantData.email || "owner@example.com"}</p>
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
            <div className="flex-1 md:ml-64 p-8 overflow-y-auto">
                {/* Header */}
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <div className="text-sm font-bold text-gray-400 dark:text-gray-500 mb-1 flex items-center gap-2">
                            <span className="hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer" onClick={() => navigate('/restaurant-dashboard')}>Dashboard</span>
                            <span>›</span>
                            <span className="text-gray-600 dark:text-gray-400">Advertisement</span>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Ad Campaigns</h1>
                    </div>
                    <button className="flex items-center gap-2 bg-[#FF5F00] text-white px-5 py-2.5 rounded-lg font-bold shadow-lg shadow-orange-200 hover:shadow-xl hover:scale-[1.02] transition-all text-sm">
                        <Plus className="w-4 h-4" />
                        Create New Ad
                    </button>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <StatCard icon={Target} title="Total Reach" value="24.5k" subtext="+12% from last week" color="bg-blue-50 text-blue-600" />
                    <StatCard icon={Users} title="Clicks" value="1,840" subtext="7.5% CTR" color="bg-purple-50 text-purple-600" />
                    <StatCard icon={BarChart3} title="Ad Spend" value="$420.00" subtext="Avg. $0.23 CPC" color="bg-orange-50 text-orange-600" />
                </div>

                {/* Active Ads List */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors overflow-hidden">
                    <div className="p-6 border-b border-gray-50 dark:border-gray-800 flex justify-between items-center">
                        <h3 className="font-bold text-gray-900 dark:text-white text-lg">Active Campaigns</h3>
                        <button className="text-sm font-bold text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">View All</button>
                    </div>
                    <div className="divide-y divide-gray-50 dark:divide-gray-800">
                        <AdItem
                            title="Summer Festival Special"
                            status="Active"
                            reach="12k"
                            clicks="850"
                            spend="$150"
                            image="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=100&auto=format&fit=crop"
                        />
                        <AdItem
                            title="Weekend Brunch Promo"
                            status="Active"
                            reach="8.5k"
                            clicks="620"
                            spend="$120"
                            image="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=100&auto=format&fit=crop"
                        />
                        <AdItem
                            title="Late Night Snacks"
                            status="Paused"
                            reach="4k"
                            clicks="370"
                            spend="$150"
                            image="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=100&auto=format&fit=crop"
                        />
                    </div>
                </div>

            </div>
        </div>
    );
};

const StatCard = ({ icon: Icon, title, value, subtext, color }) => (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 group hover:shadow-md transition-all">
        <div className="flex items-center gap-4">
            <div className={`p-3 rounded-xl transition-transform group-hover:scale-110 ${color.includes('bg-') ? color : ''}`}>
                <Icon className="w-6 h-6" />
            </div>
            <div>
                <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">{title}</p>
                <h3 className="text-2xl font-black text-gray-900 dark:text-white leading-tight">{value}</h3>
                <p className="text-[10px] font-bold text-green-500 mt-1">{subtext}</p>
            </div>
        </div>
    </div>
);

const AdItem = ({ title, status, reach, clicks, ctr, image }) => (
    <div className="p-6 flex items-center gap-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
        <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-50 dark:bg-gray-800 flex-shrink-0 border border-gray-100 dark:border-gray-700">
            <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        </div>
        <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
                <h4 className="font-bold text-gray-900 dark:text-white truncate">{title}</h4>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${status === 'Running' ? 'bg-green-100 text-green-600 dark:bg-green-900/30' : 'bg-gray-100 text-gray-500 dark:bg-gray-800'}`}>
                    {status}
                </span>
            </div>
            <div className="flex items-center gap-4">
                <div className="text-[11px] font-bold text-gray-400 dark:text-gray-500 flex items-center gap-1">
                    <Users className="w-3 h-3" /> {reach} Reach
                </div>
                <div className="text-[11px] font-bold text-gray-400 dark:text-gray-500 flex items-center gap-1">
                    <Target className="w-3 h-3" /> {clicks} Clicks
                </div>
            </div>
        </div>
        <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-gray-900 dark:text-white">{ctr} CTR</p>
            <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 mt-0.5">Performance</p>
        </div>
        <button className="p-2 hover:bg-white dark:hover:bg-gray-900 rounded-lg text-gray-400 hover:text-gray-600 transition-colors">
            <MoreHorizontal className="w-5 h-5" />
        </button>
    </div>
);

const NavItem = ({ icon: Icon, label, active, onClick }) => (
    <div onClick={onClick} className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${active
        ? 'bg-orange-50 dark:bg-orange-900/20 text-[#FF5F00] shadow-sm font-bold'
        : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium hover:text-gray-900 dark:hover:text-white'
        }`}>
        <Icon className={`w-5 h-5 ${active ? 'fill-current' : ''}`} strokeWidth={active ? 2.5 : 2} />
        <span className="text-sm">{label}</span>
    </div>
);

export default RestaurantAdvertisement;
