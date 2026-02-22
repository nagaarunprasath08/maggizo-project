import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardCheck, CheckCircle, XCircle, Search, Filter, Eye, Bell, ChevronDown, Clock, Calendar, Check, X, Download, CheckSquare, Timer, Bike, Car, Truck, RefreshCw, ChevronLeft, ChevronRight, User, MapPin, Star, TrendingUp } from 'lucide-react';
import axios from 'axios';

const Approval = () => {
    const [activeTab, setActiveTab] = useState('Pending Approvals');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [selectedDetailRestaurant, setSelectedDetailRestaurant] = useState(null);
    const [restaurants, setRestaurants] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [productStatusTab, setProductStatusTab] = useState('pending');

    const DetailModal = ({ restaurant, onClose }) => {
        if (!restaurant) return null;

        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X size={24} className="text-gray-400" />
                    </button>

                    <div className="p-10">
                        <div className="flex items-center gap-6 mb-10 pb-8 border-b border-gray-100">
                            <img
                                src={restaurant.image}
                                alt={restaurant.name}
                                className="w-24 h-24 rounded-2xl object-cover shadow-md"
                            />
                            <div>
                                <h2 className="text-3xl font-black text-gray-900">{restaurant.name}</h2>
                                <p className="text-orange-500 font-bold flex items-center gap-2 mt-1">
                                    <MapPin size={16} /> {restaurant.location} • {restaurant.type}
                                </p>
                                <div className="mt-3 flex gap-2">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${restaurant.approval_status === 'approved' ? 'bg-green-100 text-green-600' :
                                        restaurant.approval_status === 'rejected' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'
                                        }`}>
                                        {restaurant.approval_status || 'pending'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            {/* Left: Basic Details */}
                            <div className="space-y-8">
                                <div>
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">Contact Information</h4>
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                                                <User size={16} className="text-[#FF5F00]" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold text-gray-400">Owner Name</p>
                                                <p className="font-bold text-gray-800">{restaurant.owner}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                                                <Bell size={16} className="text-[#FF5F00]" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold text-gray-400">Email Address</p>
                                                <p className="font-bold text-gray-800">{restaurant.email}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center">
                                                <TrendingUp size={16} className="text-[#FF5F00]" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold text-gray-400">Phone</p>
                                                <p className="font-bold text-gray-800">{restaurant.phone}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">Document Details</h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                            <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">FSSAI License</p>
                                            <p className="text-xs font-bold text-gray-800 break-all">{restaurant.fssai || 'Not Provided'}</p>
                                        </div>
                                        <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                                            <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">Aadhar Proof</p>
                                            <p className="text-xs font-bold text-gray-800 break-all">{restaurant.aadhar || 'Not Provided'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right: Photos */}
                            <div>
                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">Uploaded Photos</h4>
                                <div className="space-y-6">
                                    <div className="group relative rounded-2xl overflow-hidden border border-gray-100 shadow-sm aspect-video bg-gray-50 flex items-center justify-center">
                                        {restaurant.owner_photo ? (
                                            <img
                                                src={restaurant.owner_photo.startsWith('http') ? restaurant.owner_photo : `https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&h=200&auto=format&fit=crop`}
                                                alt="Owner"
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex flex-col items-center gap-2 text-gray-400">
                                                <User size={32} />
                                                <span className="text-[10px] font-bold uppercase">No Owner Photo</span>
                                            </div>
                                        )}
                                        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold shadow-sm">Owner Photo</div>
                                    </div>
                                    <div className="group relative rounded-2xl overflow-hidden border border-gray-100 shadow-sm aspect-video bg-gray-50 flex items-center justify-center">
                                        {restaurant.restaurant_photo ? (
                                            <img
                                                src={restaurant.restaurant_photo.startsWith('http') ? restaurant.restaurant_photo : `https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=300&h=200&auto=format&fit=crop`}
                                                alt="Restaurant"
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <img
                                                src={restaurant.image || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=300&h=200&auto=format&fit=crop"}
                                                alt="Restaurant Fallback"
                                                className="w-full h-full object-cover opacity-50"
                                            />
                                        )}
                                        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold shadow-sm">Entrance Photo</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 pt-8 border-t border-gray-100 flex justify-end gap-4">
                            {restaurant.approval_status === 'pending' && (
                                <>
                                    <button
                                        onClick={() => { handleReject(restaurant.id); onClose(); }}
                                        className="px-8 py-3 bg-red-50 text-red-500 font-bold rounded-xl hover:bg-red-100 transition-all"
                                    >
                                        Reject Application
                                    </button>
                                    <button
                                        onClick={() => { handleApprove(restaurant.id); onClose(); }}
                                        className="px-8 py-3 bg-[#FF5F00] text-white font-bold rounded-xl shadow-lg shadow-orange-100 hover:bg-[#E05200] transition-all"
                                    >
                                        Approve Restaurant
                                    </button>
                                </>
                            )}
                            {restaurant.approval_status !== 'pending' && (
                                <button
                                    onClick={onClose}
                                    className="px-8 py-3 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-all"
                                >
                                    Close Details
                                </button>
                            )}
                        </div>
                    </div>
                </motion.div>
            </div>
        );
    };

    const fetchPendingData = async () => {
        setLoading(true);
        try {
            const [restoRes, productRes] = await Promise.all([
                axios.get('http://localhost:5000/api/restaurants'),
                axios.get(`http://localhost:5000/api/admin/products/status/${productStatusTab}`)
            ]);
            setRestaurants(restoRes.data);
            setProducts(productRes.data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching data:", err);
            setLoading(false);
        }
    };

    React.useEffect(() => {
        fetchPendingData();
    }, [productStatusTab]);

    const handleApproveProduct = async (id) => {
        try {
            await axios.put(`http://localhost:5000/api/admin/products/${id}/approve`);
            alert("Product Approved Successfully");
            fetchPendingData();
            setSelectedProduct(null);
        } catch (err) {
            alert("Failed to approve product");
        }
    };

    const handleRejectProduct = async (id) => {
        try {
            await axios.put(`http://localhost:5000/api/admin/products/${id}/reject`);
            alert("Product Rejected");
            fetchPendingData();
            setSelectedProduct(null);
        } catch (err) {
            alert("Failed to reject product");
        }
    };

    const pendingCount = restaurants.filter(r => r.approval_status === 'pending').length;
    const approvedCount = restaurants.filter(r => r.approval_status === 'approved').length;
    const rejectedCount = restaurants.filter(r => r.approval_status === 'rejected').length;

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

    return (
        <motion.div
            className="ml-64 flex-1 p-8 min-h-screen bg-gray-50"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Header */}
            <div className="px-8 pt-8 pb-1">
                <motion.div className="flex justify-between items-start mb-6" variants={itemVariants}>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Approvals</h1>
                        <p className="mt-1 text-sm text-gray-500">Review and manage pending requests.</p>
                    </div>
                </motion.div>

                <motion.header
                    className="mb-8 flex justify-end items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100"
                    variants={itemVariants}
                >
                    {/* Right Actions */}
                    <div className="flex items-center gap-6">
                        <button className="relative p-2 text-gray-400 hover:text-gray-600 transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-1.5 right-2 w-2 h-2 bg-orange-500 rounded-full border border-white"></span>
                        </button>
                        <div className="h-8 w-px bg-gray-200"></div>
                        <button className="flex items-center gap-3 text-gray-700 hover:text-gray-900 transition-colors">
                            <span className="font-medium text-sm">Global Network</span>
                            <ChevronDown size={16} className="text-gray-400" />
                        </button>
                    </div>
                </motion.header>
            </div>

            {/* Tabs */}
            <motion.div className="flex mb-6 border-b border-gray-200" variants={itemVariants}>
                {['Pending Approvals', 'Delivery Partner Approvals', 'Product Approval'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`pb-3 px-4 text-sm font-semibold transition-colors relative ${activeTab === tab ? 'text-orange-500' : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        {tab}
                        {activeTab === tab && (
                            <motion.div
                                layoutId="activeApprovalTab"
                                className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500"
                            />
                        )}
                    </button>
                ))}
            </motion.div>

            {/* Content */}
            {activeTab === 'Pending Approvals' ? (
                <motion.div
                    key="pending-approvals"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                >
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-gray-500 text-sm font-medium">Total Pending</h4>
                                <h2 className="text-3xl font-bold text-gray-800 mt-2">{pendingCount}</h2>
                                <p className="text-sm text-green-600 mt-1 font-medium">Awaiting Review</p>
                            </div>
                            <div className="p-3 bg-orange-50 rounded-lg text-orange-500">
                                <Clock size={24} />
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-gray-500 text-sm font-medium">Total Approved</h4>
                                <h2 className="text-3xl font-bold text-gray-800 mt-2">{approvedCount}</h2>
                                <p className="text-sm text-gray-400 mt-1">Active Partners</p>
                            </div>
                            <div className="p-3 bg-green-50 rounded-lg text-green-500">
                                <CheckCircle size={24} />
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-gray-500 text-sm font-medium">Total Rejected</h4>
                                <h2 className="text-3xl font-bold text-gray-800 mt-2">{rejectedCount}</h2>
                                <p className="text-sm text-gray-400 mt-1">Unsuccessful</p>
                            </div>
                            <div className="p-3 bg-red-50 rounded-lg text-red-500">
                                <XCircle size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Filter Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                        <div className="relative flex-1 max-w-lg">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search by restaurant name or location..."
                                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all placeholder-gray-400"
                            />
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={fetchPendingData}
                                className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                            >
                                <RefreshCw size={16} />
                                Refresh
                            </button>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-orange-50/30 border-b border-gray-100 text-left">
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Restaurant</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Location</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Applied Date</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {restaurants
                                        .filter(r => r.approval_status === 'pending')
                                        .map((item, i) => (
                                            <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-4">
                                                        <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover bg-gray-100" />
                                                        <div>
                                                            <h4 className="text-sm font-bold text-gray-800 group-hover:text-orange-600 transition-colors">{item.name}</h4>
                                                            <p className="text-xs text-gray-500 mt-0.5">{item.type}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm font-medium text-gray-600">{item.location}</td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {new Date(item.created_at).toLocaleDateString()}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-xs font-bold uppercase tracking-wide">
                                                        {item.approval_status}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <div className="flex justify-end items-center gap-2">
                                                        <button
                                                            onClick={() => setSelectedDetailRestaurant(item)}
                                                            className="text-xs font-bold text-orange-500 hover:text-orange-600 mr-2"
                                                        >
                                                            View Details
                                                        </button>
                                                        <button
                                                            onClick={() => handleApprove(item.id)}
                                                            className="p-1.5 bg-green-500 text-white rounded hover:bg-green-600 transition-colors shadow-sm"
                                                        >
                                                            <Check size={14} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleReject(item.id)}
                                                            className="p-1.5 bg-red-500 text-white rounded hover:bg-red-600 transition-colors shadow-sm"
                                                        >
                                                            <X size={14} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    {restaurants.filter(r => r.approval_status === 'pending').length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-10 text-center text-gray-500 font-medium">
                                                No pending applications found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
                            <p>Showing 1 to 5 of 24 applications</p>
                            <div className="flex items-center gap-2">
                                <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50">Previous</button>
                                <button className="w-8 h-8 flex items-center justify-center bg-orange-500 text-white rounded font-medium">1</button>
                                <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50">2</button>
                                <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50">3</button>
                                <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50">Next</button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            ) : activeTab === 'Delivery Partner Approvals' ? (
                <motion.div
                    key="delivery-approvals"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                >
                    {/* Header Actions */}
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800">Delivery Partner Approvals</h2>
                            <p className="text-gray-500 text-sm mt-1">Review and manage pending applications for new delivery drivers.</p>
                        </div>
                        <div className="flex gap-3">
                            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm">
                                <Download size={16} />
                                Export CSV
                            </button>
                            <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 rounded-lg text-sm font-medium text-white hover:bg-orange-600 shadow-sm">
                                <CheckSquare size={16} />
                                Bulk Approve
                            </button>
                        </div>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider">Total Pending</h4>
                                <div className="flex items-baseline gap-2 mt-2">
                                    <h2 className="text-3xl font-bold text-gray-800">42</h2>
                                    <span className="text-xs font-medium text-green-500 bg-green-50 px-1.5 py-0.5 rounded">+5.2%</span>
                                </div>
                            </div>
                            <div className="p-3 bg-orange-50 rounded-lg text-orange-500">
                                <ClipboardCheck size={20} />
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider">Approved Today</h4>
                                <div className="flex items-baseline gap-2 mt-2">
                                    <h2 className="text-3xl font-bold text-gray-800">12</h2>
                                    <span className="text-xs font-medium text-red-500 bg-red-50 px-1.5 py-0.5 rounded">-2.1%</span>
                                </div>
                            </div>
                            <div className="p-3 bg-green-50 rounded-lg text-green-500">
                                <CheckCircle size={20} />
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider">Avg. Time to Review</h4>
                                <div className="flex items-baseline gap-2 mt-2">
                                    <h2 className="text-3xl font-bold text-gray-800">4.5h</h2>
                                    <span className="text-xs font-medium text-green-500 bg-green-50 px-1.5 py-0.5 rounded">-12% faster</span>
                                </div>
                            </div>
                            <div className="p-3 bg-blue-50 rounded-lg text-blue-500">
                                <Timer size={20} />
                            </div>
                        </div>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex items-center gap-6 mb-6 border-b border-gray-200 pb-1">
                        {['All Applications', 'Bike', 'Car', 'Van'].map((type, index) => (
                            <button
                                key={type}
                                className={`pb-3 text-sm font-medium transition-colors border-b-2 ${index === 0 ? 'text-orange-500 border-orange-500' : 'text-gray-500 border-transparent hover:text-gray-700'}`}
                            >
                                <span className="flex items-center gap-2">
                                    {type === 'Bike' && <Bike size={16} />}
                                    {type === 'Car' && <Car size={16} />}
                                    {type === 'Van' && <Truck size={16} />}
                                    {type}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Table */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-gray-50 border-b border-gray-100 text-left">
                                        <th className="px-6 py-4 w-12">
                                            <input type="checkbox" className="rounded border-gray-300 text-orange-500 focus:ring-orange-500" />
                                        </th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Partner Name</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Vehicle Details</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Applied Date</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {[
                                        { name: "John Doe", email: "john.doe@email.com", vehicle: "Yamaha MT-03 (ABC-1234)", type: "Bike", date: "Oct 24, 2023 10:15 AM", status: "Pending Review", image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&q=80&w=100&h=100" },
                                        { name: "Sarah Smith", email: "sarah.s@domain.co", vehicle: "Toyota Prius (XYZ-9876)", type: "Car", date: "Oct 23, 2023 02:45 PM", status: "Pending Review", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100" },
                                        { name: "Michael Chen", email: "m.chen@logistics.net", vehicle: "Honda Super Cub (DEF-5678)", type: "Van", date: "Oct 23, 2023 09:12 AM", status: "Pending Review", image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=100&h=100" },
                                    ].map((item, i) => (
                                        <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <input type="checkbox" className="rounded border-gray-300 text-orange-500 focus:ring-orange-500" />
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <img src={item.image} alt={item.name} className="w-10 h-10 rounded-full object-cover border border-gray-100" />
                                                    <div>
                                                        <h4 className="text-sm font-bold text-gray-800">{item.name}</h4>
                                                        <p className="text-xs text-gray-500">{item.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                    {item.type === 'Bike' && <Bike size={16} className="text-orange-500" />}
                                                    {item.type === 'Car' && <Car size={16} className="text-blue-500" />}
                                                    {item.type === 'Van' && <Truck size={16} className="text-purple-500" />}
                                                    <span>{item.vehicle}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-500">{item.date}</td>
                                            <td className="px-6 py-4">
                                                <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold border border-yellow-200">
                                                    {item.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex justify-end items-center gap-3">
                                                    <button className="text-gray-400 hover:text-gray-600 transition-colors"><Eye size={18} /></button>
                                                    <button className="text-green-500 hover:text-green-600 transition-colors"><CheckCircle size={18} /></button>
                                                    <button className="text-red-400 hover:text-red-500 transition-colors"><XCircle size={18} /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
                            <p>Showing <span className="font-bold text-gray-900">1</span> to <span className="font-bold text-gray-900">3</span> of <span className="font-bold text-gray-900">42</span> results</p>
                            <div className="flex items-center gap-2">
                                <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50 text-xs font-medium">Previous</button>
                                <button className="w-8 h-8 flex items-center justify-center bg-orange-500 text-white rounded font-medium text-xs">1</button>
                                <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50 text-gray-600 font-medium text-xs">2</button>
                                <button className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded hover:bg-gray-50 text-gray-600 font-medium text-xs">3</button>
                                <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 text-xs font-medium">Next</button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            ) : (
                <motion.div
                    key="product-approval"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                >
                    {/* Header Actions */}
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800">Product Approval Management</h2>
                            <p className="text-orange-400 text-sm mt-1">Review and manage {productStatusTab} menu item submissions.</p>
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm">
                            <RefreshCw size={16} />
                            Refresh List
                        </button>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-orange-500 text-xs font-bold uppercase tracking-wider">Current View</h4>
                                <div className="flex items-baseline gap-2 mt-2">
                                    <h2 className="text-3xl font-bold text-gray-800">{products.length}</h2>
                                    <span className="text-xs font-medium text-orange-500 bg-orange-50 px-1.5 py-0.5 rounded uppercase">{productStatusTab} Items</span>
                                </div>
                            </div>
                            <div className="p-3 bg-orange-50 rounded-lg text-orange-500">
                                <ClipboardCheck size={20} />
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider">Review Rate</h4>
                                <div className="flex items-baseline gap-2 mt-2">
                                    <h2 className="text-3xl font-bold text-gray-800">94%</h2>
                                    <span className="text-xs font-medium text-green-500 bg-green-50 px-1.5 py-0.5 rounded">Efficiency</span>
                                </div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg text-gray-400">
                                <TrendingUp size={20} />
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex justify-between items-start">
                            <div>
                                <h4 className="text-gray-500 text-xs font-bold uppercase tracking-wider">Auto-Rejections</h4>
                                <div className="flex items-baseline gap-2 mt-2">
                                    <h2 className="text-3xl font-bold text-gray-800">02</h2>
                                    <span className="text-xs font-medium text-red-500 bg-red-50 px-1.5 py-0.5 rounded">Policy violations</span>
                                </div>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg text-gray-400">
                                <XCircle size={20} />
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-8 mb-6 border-b border-gray-200 pb-1">
                        {[
                            { label: 'Pending Review', status: 'pending' },
                            { label: 'Approved Items', status: 'approved' },
                            { label: 'Rejected Items', status: 'rejected' }
                        ].map((item) => (
                            <button
                                key={item.status}
                                onClick={() => setProductStatusTab(item.status)}
                                className={`pb-3 text-sm font-bold transition-colors border-b-2 flex items-center gap-2 ${productStatusTab === item.status ? 'text-orange-500 border-orange-500' : 'text-gray-400 border-transparent hover:text-gray-600'}`}
                            >
                                {item.status === 'pending' && <ClipboardCheck size={16} />}
                                {item.status === 'approved' && <CheckCircle size={16} />}
                                {item.status === 'rejected' && <XCircle size={16} />}
                                {item.label}
                            </button>
                        ))}
                    </div>

                    {/* Table */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-orange-50/30 border-b border-gray-100 text-left">
                                        <th className="px-6 py-4 text-xs font-bold text-gray-900 uppercase tracking-wider">Product</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-900 uppercase tracking-wider">Restaurant</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-900 uppercase tracking-wider">Category</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-900 uppercase tracking-wider">Status</th>
                                        <th className="px-6 py-4 text-xs font-bold text-gray-900 uppercase tracking-wider text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {products.map((item, i) => (
                                        <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover bg-gray-100" />
                                                    <span className="text-sm font-bold text-gray-900">{item.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600 font-medium">{item.restaurant_name}</td>
                                            <td className="px-6 py-4">
                                                <span className="px-3 py-1 bg-orange-100 text-orange-600 rounded-lg text-xs font-bold uppercase tracking-wide">
                                                    {item.category}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className={`flex items-center gap-1.5 px-3 py-1 w-fit rounded-full ${item.approval_status === 'approved' ? 'bg-green-100' :
                                                        item.approval_status === 'rejected' ? 'bg-red-100' : 'bg-yellow-100'
                                                    }`}>
                                                    <div className={`w-1.5 h-1.5 rounded-full ${item.approval_status === 'approved' ? 'bg-green-500' :
                                                            item.approval_status === 'rejected' ? 'bg-red-500' : 'bg-yellow-500'
                                                        }`}></div>
                                                    <span className={`text-xs font-bold uppercase tracking-wide ${item.approval_status === 'approved' ? 'text-green-700' :
                                                            item.approval_status === 'rejected' ? 'text-red-700' : 'text-yellow-700'
                                                        }`}>
                                                        {item.approval_status}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex justify-end items-center gap-2">
                                                    {productStatusTab !== 'approved' && (
                                                        <button
                                                            onClick={() => handleApproveProduct(item.id)}
                                                            className="flex items-center justify-center w-8 h-8 bg-green-500 rounded text-white hover:bg-green-600 transition-colors shadow-sm"
                                                            title="Approve"
                                                        >
                                                            <Check size={16} />
                                                        </button>
                                                    )}
                                                    {productStatusTab !== 'rejected' && (
                                                        <button
                                                            onClick={() => handleRejectProduct(item.id)}
                                                            className="flex items-center justify-center w-8 h-8 bg-white border border-gray-200 rounded text-gray-400 hover:text-red-500 hover:border-red-200 transition-colors"
                                                            title="Reject"
                                                        >
                                                            <X size={16} />
                                                        </button>
                                                    )}
                                                    <button
                                                        onClick={() => setSelectedProduct(item)}
                                                        className="flex items-center justify-center w-8 h-8 bg-gray-100 rounded text-gray-500 hover:bg-gray-200 transition-colors"
                                                        title="View Details"
                                                    >
                                                        <Eye size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {products.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-20 text-center text-gray-400 font-medium capitalize">
                                                No {productStatusTab} products found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
                            <p className="text-xs text-gray-500 font-medium">Showing <span className="text-orange-500 font-bold">1-4</span> of <span className="text-orange-500 font-bold">24</span> pending items</p>
                            <div className="flex items-center gap-2">
                                <button className="w-8 h-8 flex items-center justify-center bg-white rounded text-gray-400 hover:bg-gray-50">
                                    <ChevronLeft size={14} />
                                </button>
                                <button className="w-8 h-8 flex items-center justify-center bg-orange-500 text-white rounded text-xs font-bold shadow-sm">1</button>
                                <button className="w-8 h-8 flex items-center justify-center bg-white border border-gray-100 text-gray-600 rounded text-xs font-medium hover:bg-gray-50">2</button>
                                <button className="w-8 h-8 flex items-center justify-center bg-white border border-gray-100 text-gray-600 rounded text-xs font-medium hover:bg-gray-50">3</button>
                                <button className="w-8 h-8 flex items-center justify-center bg-white rounded text-gray-600 hover:bg-gray-50">
                                    <ChevronRight size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Product Details Modal */}
            {activeTab === 'Product Approval' && selectedProduct && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden"
                    >
                        {/* Modal Content - same as before but without the syntax error context */}
                        <div className="relative h-48 bg-gray-100">
                            <img
                                src={selectedProduct.image}
                                alt={selectedProduct.name}
                                className="w-full h-full object-cover"
                            />
                            <button
                                onClick={() => setSelectedProduct(null)}
                                className="absolute top-4 right-4 p-2 bg-white/90 rounded-full text-gray-600 hover:text-gray-900 transition-colors shadow-sm"
                            >
                                <X size={20} />
                            </button>
                            <div className="absolute bottom-4 left-4">
                                <span className="px-3 py-1 bg-white/90 backdrop-blur text-orange-600 rounded-lg text-xs font-bold uppercase tracking-wide shadow-sm">
                                    {selectedProduct.category}
                                </span>
                            </div>
                        </div>

                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900">{selectedProduct.name}</h3>
                                    <p className="text-gray-500 font-medium">{selectedProduct.restaurant_name}</p>
                                </div>
                                <div className="text-right">
                                    <span className="block text-2xl font-bold text-orange-600">₹{selectedProduct.price}</span>
                                    <span className="text-xs text-gray-400">Price</span>
                                </div>
                            </div>

                            <div className="space-y-4 mb-8">
                                <div>
                                    <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">Description</h4>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        {selectedProduct.description || "No description provided for this product."}
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-3 pt-6 border-t border-gray-100">
                                <button
                                    onClick={() => setSelectedProduct(null)}
                                    className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => handleRejectProduct(selectedProduct.id)}
                                    className="flex-1 py-2.5 bg-red-50 text-red-600 rounded-lg font-bold hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
                                >
                                    <XCircle size={18} />
                                    Reject Item
                                </button>
                                <button
                                    onClick={() => handleApproveProduct(selectedProduct.id)}
                                    className="flex-[2] py-2.5 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-green-500/30"
                                >
                                    <CheckCircle size={18} />
                                    Approve Item
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
            {/* Detail Modal Component */}
            {selectedDetailRestaurant && (
                <DetailModal
                    restaurant={selectedDetailRestaurant}
                    onClose={() => setSelectedDetailRestaurant(null)}
                />
            )}
        </motion.div>

    );
};

export default Approval;
