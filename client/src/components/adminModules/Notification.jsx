import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, FileText, Calendar, Users, Paperclip, Eye, Trash2, ChevronLeft, ChevronRight, Edit2 } from 'lucide-react';

const Notification = () => {
    const [activeTab, setActiveTab] = useState('All Notifications');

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

    const notifications = [
        { id: 1, title: "Daily Special Update", date: "Oct 24, 2023, 10:30 AM", status: "Unread", unread: true },
        { id: 2, title: "Kitchen Staff Meeting", date: "Oct 23, 2023, 02:15 PM", status: "Read", unread: false },
        { id: 3, title: "Holiday Hours Change", date: "Oct 22, 2023, 09:00 AM", status: "Read", unread: false },
        { id: 4, title: "New Safety Protocols", date: "Oct 21, 2023, 04:45 PM", status: "Unread", unread: true },
    ];

    return (
        <motion.div
            className="ml-64 flex-1 p-8 bg-gray-50 min-h-screen"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Header */}
            <motion.div className="flex justify-between items-center mb-8" variants={itemVariants}>
                <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Notification Center</h1>
                <button className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm">
                    <Send size={18} />
                    Send New Notification
                </button>
            </motion.div>

            {/* Compose Card */}
            <motion.div
                className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-10"
                variants={itemVariants}
            >
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center text-orange-500">
                        <Edit2 size={20} />
                    </div>
                    <h2 className="text-lg font-bold text-gray-800">Compose Notification</h2>
                </div>

                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder="Notification Title"
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all placeholder-gray-400"
                    />
                    <textarea
                        rows="4"
                        placeholder="Write your message to the staff..."
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all placeholder-gray-400 resize-none"
                    ></textarea>
                </div>

                <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-50">
                    <div className="flex items-center gap-4 text-gray-400">
                        <button className="hover:text-gray-600 transition-colors"><Paperclip size={18} /></button>
                        <button className="hover:text-gray-600 transition-colors"><Users size={18} /></button>
                        <button className="hover:text-gray-600 transition-colors"><Calendar size={18} /></button>
                    </div>
                    <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
                        Broadcast
                    </button>
                </div>
            </motion.div>

            {/* Notifications List */}
            <motion.div variants={itemVariants}>
                {/* Tabs */}
                <div className="flex mb-4 border-b border-gray-200">
                    {['All Notifications', 'Unread', 'Read'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`pb-3 px-1 mr-8 text-sm font-semibold transition-colors relative ${activeTab === tab ? 'text-gray-900 border-b-2 border-orange-500' : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Table Component */}
                <div className="bg-white rounded-xl shadow-sm border border-orange-100 overflow-hidden">
                    <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-orange-50/30 border-b border-orange-100 text-xs font-bold text-gray-700 uppercase tracking-wider">
                        <div className="col-span-5">Title</div>
                        <div className="col-span-3">Date Sent</div>
                        <div className="col-span-2">Status</div>
                        <div className="col-span-2 text-right">Actions</div>
                    </div>

                    <div className="divide-y divide-gray-50">
                        {notifications.map((notification) => (
                            <div key={notification.id} className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-gray-50/50 transition-colors">
                                <div className="col-span-5 flex items-center gap-3">
                                    {notification.unread && (
                                        <div className="w-2 h-2 rounded-full bg-orange-500 shrink-0"></div>
                                    )}
                                    <span className={`text-sm ${notification.unread ? 'font-bold text-gray-900' : 'font-medium text-gray-600'}`}>
                                        {notification.title}
                                    </span>
                                </div>
                                <div className="col-span-3 text-sm text-gray-500">
                                    {notification.date}
                                </div>
                                <div className="col-span-2">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${notification.status === 'Unread'
                                        ? 'bg-orange-100 text-orange-600'
                                        : 'bg-gray-100 text-gray-600'
                                        }`}>
                                        {notification.status}
                                    </span>
                                </div>
                                <div className="col-span-2 flex justify-end gap-3">
                                    <button className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors">
                                        <Eye size={16} /> VIEW
                                    </button>
                                    <div className="w-px h-4 bg-gray-200"></div>
                                    <button className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-orange-500 transition-colors">
                                        <Trash2 size={16} /> DELETE
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Footer/Pagination */}
                    <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-sm text-orange-500/80">Showing 1 to 4 of 28 notifications</span>
                        <div className="flex items-center gap-2">
                            <button className="w-8 h-8 flex items-center justify-center rounded bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">
                                <ChevronLeft size={16} />
                            </button>
                            <button className="w-8 h-8 flex items-center justify-center rounded bg-orange-500 text-white font-medium shadow-sm">1</button>
                            <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium transition-colors">2</button>
                            <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium transition-colors">3</button>
                            <button className="w-8 h-8 flex items-center justify-center rounded bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors">
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default Notification;
