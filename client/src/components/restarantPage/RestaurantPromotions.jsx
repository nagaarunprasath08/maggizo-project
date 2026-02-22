import React, { useState } from 'react';
import {
    LayoutDashboard, Package, Tag, Percent, Settings, LogOut,
    Gift, Truck, Calendar, Clock, Info, CheckCircle2, AlertCircle, Megaphone, ChevronRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const RestaurantPromotions = () => {
    const navigate = useNavigate();
    const [selectedTemplate, setSelectedTemplate] = useState('bogo');
    const [dateEnabled, setDateEnabled] = useState(true);
    const [happyHourEnabled, setHappyHourEnabled] = useState(true);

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
                    <NavItem icon={Percent} label="Promotions" active onClick={() => navigate('/restaurant-promotions')} />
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
                            <span className="hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer" onClick={() => navigate('/restaurant-dashboard')}>Marketing</span>
                            <span>›</span>
                            <span className="text-gray-600 dark:text-gray-400">Add New Offer</span>
                        </div>
                        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">Create New Promotion</h1>
                        <p className="text-gray-500 dark:text-gray-400">Configure your campaign templates, audience, and scheduling rules.</p>
                    </div>
                    <button className="bg-[#FF5F00] text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-orange-200 dark:shadow-orange-900/20 hover:shadow-xl hover:scale-[1.02] transition-all text-sm">
                        Launch Promotion
                    </button>
                </div>

                <div className="max-w-6xl space-y-8">
                    {/* 1. Select Campaign Template */}
                    <section>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">1. Select Campaign Template</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <TemplateCard
                                icon={Gift}
                                title="Buy 1 Get 1 (BOGO)"
                                desc="Best for driving high volume on specific menu items."
                                active={selectedTemplate === 'bogo'}
                                onClick={() => setSelectedTemplate('bogo')}
                            />
                            <TemplateCard
                                icon={Percent}
                                title="Percentage Discount"
                                desc="Universal appeal. Applied to entire cart or categories."
                                active={selectedTemplate === 'percent'}
                                onClick={() => setSelectedTemplate('percent')}
                            />
                            <TemplateCard
                                icon={Truck}
                                title="Free Delivery"
                                desc="Reduces friction for new customers and high order values."
                                active={selectedTemplate === 'delivery'}
                                onClick={() => setSelectedTemplate('delivery')}
                            />
                        </div>
                    </section>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* 2. Configure Offer Details */}
                        <section className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">2. Configure Offer</h3>
                                <button className="text-xs font-bold text-[#FF5F00] flex items-center gap-1 hover:underline">
                                    <Info className="w-3 h-3" /> Guidelines
                                </button>
                            </div>

                            <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm space-y-6">
                                <div>
                                    <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3 block">Offer Headline</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. Free Dessert Weekend"
                                        className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl text-lg font-bold focus:border-[#FF5F00] focus:ring-4 focus:ring-orange-50 dark:focus:ring-orange-900/20 outline-none transition-all text-gray-900 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3 block">Promo Code</label>
                                    <div className="relative group">
                                        <input
                                            type="text"
                                            placeholder="SUMMER2023"
                                            className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl text-lg font-bold focus:border-[#FF5F00] outline-none transition-all text-gray-900 dark:text-white uppercase tracking-widest"
                                        />
                                        <button className="absolute right-3 top-1/2 -translate-y-1/2 px-4 py-2 bg-white dark:bg-gray-700 text-xs font-bold text-gray-500 dark:text-gray-300 rounded-lg shadow-sm border border-gray-100 dark:border-gray-600 hover:text-[#FF5F00]">Generate</button>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3 block">Min Order</label>
                                        <input type="text" placeholder="$0.00" className="w-full px-5 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl font-bold text-gray-900 dark:text-white outline-none" />
                                    </div>
                                    <div>
                                        <label className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3 block">Usage Limit</label>
                                        <input type="text" placeholder="No limit" className="w-full px-5 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl font-bold text-gray-900 dark:text-white outline-none" />
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* 3. Scheduler */}
                        <section className="space-y-4">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white">3. Scheduler</h3>

                            <div className="bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-6">
                                {/* Date Toggle */}
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h4 className="font-bold text-gray-900 dark:text-white">Active Period</h4>
                                        <p className="text-xs text-gray-500">Enable specific dates for this offer.</p>
                                    </div>
                                    <button
                                        onClick={() => setDateEnabled(!dateEnabled)}
                                        className={`w-12 h-6 rounded-full relative transition-colors ${dateEnabled ? 'bg-[#FF5F00]' : 'bg-gray-200 dark:bg-gray-700'}`}
                                    >
                                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${dateEnabled ? 'left-7' : 'left-1'}`} />
                                    </button>
                                </div>

                                <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 transition-opacity ${!dateEnabled ? 'opacity-30 pointer-events-none' : ''}`}>
                                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 flex items-center gap-3">
                                        <Calendar className="w-5 h-5 text-gray-400" />
                                        <div>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase">Starts</p>
                                            <p className="text-sm font-bold text-gray-700 dark:text-gray-300">Oct 24, 2023</p>
                                        </div>
                                    </div>
                                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 flex items-center gap-3">
                                        <Calendar className="w-5 h-5 text-gray-400" />
                                        <div>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase">Ends</p>
                                            <p className="text-sm font-bold text-gray-700 dark:text-gray-300">Nov 24, 2023</p>
                                        </div>
                                    </div>
                                </div>

                                <hr className="border-gray-50 dark:border-gray-800" />

                                {/* Happy Hour */}
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h4 className="font-bold text-gray-900 dark:text-white">Dynamic Hours</h4>
                                        <p className="text-xs text-gray-500">Set daily recurring 'Happy Hour' times.</p>
                                    </div>
                                    <button
                                        onClick={() => setHappyHourEnabled(!happyHourEnabled)}
                                        className={`w-12 h-6 rounded-full relative transition-colors ${happyHourEnabled ? 'bg-[#FF5F00]' : 'bg-gray-200 dark:bg-gray-700'}`}
                                    >
                                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${happyHourEnabled ? 'left-7' : 'left-1'}`} />
                                    </button>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Preview Section */}
                    <div className="bg-[#FFF5EB] dark:bg-orange-950/20 rounded-3xl p-8 border-l-4 border-[#FF5F00] flex flex-col md:flex-row gap-6 items-start">
                        <div className="p-3 bg-white dark:bg-gray-900 rounded-2xl shadow-sm text-[#FF5F00] shrink-0">
                            <AlertCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Promotion Strategy Preview</h3>
                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl mb-4">
                                "Buy 1 Get 1 Free on all Pasta dishes for first-time customers. Available daily from 4 PM to 7 PM, starting Oct 1st."
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <span className="flex items-center gap-2 text-xs font-bold text-gray-500 dark:text-gray-400"><CheckCircle2 className="w-3 h-3 text-[#FF5F00]" /> 1.2k eligible users</span>
                                <span className="flex items-center gap-2 text-xs font-bold text-gray-500 dark:text-gray-400"><CheckCircle2 className="w-3 h-3 text-[#FF5F00]" /> +12% ROI Forecast</span>
                            </div>
                        </div>
                        <button className="md:ml-auto px-6 py-3 bg-white dark:bg-gray-800 rounded-xl text-sm font-bold text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
                            Advanced Analytics <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const TemplateCard = ({ icon: Icon, title, desc, active, onClick }) => (
    <div
        onClick={onClick}
        className={`p-6 rounded-3xl border-2 transition-all cursor-pointer group flex flex-col items-start ${active
            ? 'border-[#FF5F00] bg-orange-50 dark:bg-orange-900/10 shadow-xl shadow-orange-100 dark:shadow-none'
            : 'border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-orange-200'
            }`}
    >
        <div className={`p-4 rounded-2xl mb-6 transition-colors ${active ? 'bg-[#FF5F00] text-white shadow-lg shadow-orange-200' : 'bg-gray-50 dark:bg-gray-800 text-gray-400 group-hover:bg-orange-50 group-hover:text-[#FF5F00]'}`}>
            <Icon className="w-8 h-8" strokeWidth={1.5} />
        </div>
        <h4 className={`text-lg font-bold mb-2 transition-colors ${active ? 'text-gray-900 dark:text-white' : 'text-gray-900 dark:text-gray-100'}`}>{title}</h4>
        <p className={`text-sm leading-relaxed transition-colors ${active ? 'text-gray-600 dark:text-gray-400' : 'text-gray-500 dark:text-gray-500'}`}>{desc}</p>

        <div className="mt-8 flex items-center justify-between w-full">
            <span className={`text-[10px] font-bold uppercase tracking-widest ${active ? 'text-[#FF5F00]' : 'text-gray-400'}`}>Target Mode</span>
            {active && <CheckCircle2 className="w-5 h-5 text-[#FF5F00]" />}
        </div>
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

export default RestaurantPromotions;
