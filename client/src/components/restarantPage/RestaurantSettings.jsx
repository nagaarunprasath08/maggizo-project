import React, { useState, useEffect } from 'react';
import {
    LayoutDashboard, Package, Tag, Percent, Settings, LogOut,
    Moon, Sun, Bell, Shield, Palette, Smartphone, Globe, ChevronRight, Check
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const RestaurantSettings = () => {
    const navigate = useNavigate();
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    const restaurantData = JSON.parse(localStorage.getItem('restoPartner_current') || '{}');

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const sections = [
        {
            title: "Appearance",
            icon: Palette,
            description: "Customize how RestoAdmin looks on your device.",
            items: [
                { id: 'theme', label: 'Display Mode', type: 'theme-toggle' }
            ]
        },
        {
            title: "Notifications",
            icon: Bell,
            description: "Manage your alerts and order notifications.",
            items: [
                { id: 'orders', label: 'New Order Alerts', type: 'toggle', value: true },
                { id: 'marketing', label: 'Marketing Updates', type: 'toggle', value: false }
            ]
        },
        {
            title: "Account Security",
            icon: Shield,
            description: "Update your password and secure your account.",
            items: [
                { id: 'password', label: 'Change Password', type: 'link' },
                { id: '2fa', label: 'Two-Factor Authentication', type: 'toggle', value: true }
            ]
        }
    ];

    return (
        <div className="flex h-screen bg-[#F8F9FA] dark:bg-gray-950 font-sans text-gray-800 dark:text-gray-200 transition-colors duration-300">
            {/* Sidebar */}
            <div className="w-64 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 flex flex-col fixed h-full z-10 hidden md:flex">
                <div className="p-6 mb-4">
                    <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/restaurant-dashboard')}>
                        <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center text-[#FF5F00]">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-utensils"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" /></svg>
                        </div>
                        <div>
                            <h2 className="font-bold text-gray-900 dark:text-white leading-tight">RestoAdmin</h2>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Management Suite</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 px-4 space-y-1">
                    <NavItem icon={LayoutDashboard} label="Overview" onClick={() => navigate('/restaurant-dashboard')} />
                    <NavItem icon={Package} label="Product Management" onClick={() => navigate('/add-new-product')} />
                    <NavItem icon={Tag} label="Categories" onClick={() => navigate('/restaurant-categories')} />
                    <NavItem icon={Percent} label="Promotions" onClick={() => navigate('/restaurant-promotions')} />
                    <NavItem icon={Megaphone} label="Advertisement" onClick={() => navigate('/restaurant-advertisement')} />
                </nav>

                <div className="p-4 mt-auto border-t border-gray-50 dark:border-gray-800 bg-white dark:bg-gray-900">
                    <nav className="space-y-1 mb-3">
                        <NavItem icon={Settings} label="Settings" active onClick={() => navigate('/restaurant-settings')} />
                    </nav>

                    {/* Account Section */}
                    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-4 border border-gray-100 dark:border-gray-800 mb-3">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Your Account</p>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                                {(restaurantData.owner || "R").charAt(0)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate leading-tight">{restaurantData.owner || "Restaurant Owner"}</h4>
                                <p className="text-[11px] text-gray-500 truncate mt-0.5">{restaurantData.email || "owner@example.com"}</p>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={() => {
                            localStorage.removeItem('restoPartner_current');
                            navigate('/');
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-gray-500 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500 transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        <span>Logout</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 md:ml-64 p-8 overflow-y-auto">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="mb-10">
                        <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2">Settings</h1>
                        <p className="text-gray-500 dark:text-gray-400">Manage your account preferences and application look.</p>
                    </div>

                    <div className="space-y-8">
                        {sections.map((section, idx) => (
                            <motion.section
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white dark:bg-gray-900 rounded-3xl p-8 border border-gray-100 dark:border-gray-800 shadow-sm"
                            >
                                <div className="flex items-start gap-4 mb-8">
                                    <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-2xl text-[#FF5F00]">
                                        <section.icon size={24} />
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">{section.title}</h2>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">{section.description}</p>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    {section.items.map((item) => (
                                        <div key={item.id} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-800 transition-all hover:border-orange-100 dark:hover:border-orange-900/30">
                                            <span className="font-bold text-gray-700 dark:text-gray-300">{item.label}</span>

                                            {item.type === 'theme-toggle' && (
                                                <div className="flex bg-white dark:bg-gray-800 p-1 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
                                                    <button
                                                        onClick={() => setTheme('light')}
                                                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${theme === 'light' ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' : 'text-gray-400 hover:text-gray-600'}`}
                                                    >
                                                        <Sun size={16} />
                                                        Light
                                                    </button>
                                                    <button
                                                        onClick={() => setTheme('dark')}
                                                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${theme === 'dark' ? 'bg-orange-500 text-white shadow-lg shadow-orange-900/20' : 'text-gray-400 hover:text-gray-600'}`}
                                                    >
                                                        <Moon size={16} />
                                                        Dark
                                                    </button>
                                                </div>
                                            )}

                                            {item.type === 'toggle' && (
                                                <button className={`w-12 h-6 rounded-full relative transition-colors ${item.value ? 'bg-[#FF5F00]' : 'bg-gray-200 dark:bg-gray-700'}`}>
                                                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${item.value ? 'left-7' : 'left-1'}`} />
                                                </button>
                                            )}

                                            {item.type === 'link' && (
                                                <button className="p-2 text-gray-400 hover:text-[#FF5F00] transition-colors">
                                                    <ChevronRight size={20} />
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </motion.section>
                        ))}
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
    </div>
);

const Megaphone = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-megaphone"><path d="m3 11 18-5v12L3 14v-3z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" /></svg>
);

export default RestaurantSettings;
