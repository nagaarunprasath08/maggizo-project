import React from 'react';
import { LayoutGrid, Store, Users, ClipboardCheck, LogOut, Utensils, Bell } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ activeTab, onTabChange }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        // Here you would clear auth tokens/state if applicable
        navigate('/');
    };

    const menuItems = [
        { name: 'Dashboard', icon: LayoutGrid },
        { name: 'Restaurant', icon: Store },
        { name: 'Customers', icon: Users },
        { name: 'Approval', icon: ClipboardCheck },
        { name: 'Notification', icon: Bell },
    ];

    const sidebarVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { x: -20, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 15
            }
        }
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={sidebarVariants}
            className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col p-4 fixed left-0 top-0 z-50"
        >
            {/* Header/Logo */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-8 px-2">
                <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center shrink-0">
                    <Utensils className="w-6 h-6 text-white" />
                </div>
                <div className="leading-tight">
                    <h1 className="font-bold text-gray-800 text-lg">RestoAdmin</h1>
                    <p className="text-xs text-orange-500 font-medium">Management Suite</p>
                </div>
            </motion.div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1">
                {menuItems.map((item) => (
                    <motion.button
                        key={item.name}
                        onClick={() => onTabChange(item.name)}
                        variants={itemVariants}
                        whileHover={{ scale: 1.02, x: 5 }}
                        whileTap={{ scale: 0.98 }}
                        className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === item.name
                            ? 'bg-orange-50 text-orange-500'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            }`}
                    >
                        <item.icon className={`w-5 h-5 ${activeTab === item.name ? 'text-orange-500' : 'text-gray-500'}`} />
                        {item.name}
                    </motion.button>
                ))}
            </nav>

            {/* Logout Button */}
            <motion.div variants={itemVariants} className="mt-auto pt-4 border-t border-gray-100">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 bg-gray-50 text-gray-600 px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
                >
                    <LogOut className="w-4 h-4" />
                    Logout
                </button>
            </motion.div>
        </motion.div>
    );
};

export default Sidebar;
