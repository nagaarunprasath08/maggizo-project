import React, { useState, useEffect } from 'react';
// import API from '../../services/api';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Search, Bell, ChevronDown, Plus, Store, MapPin, Star, TrendingUp, Eye, Edit2, Trash2, ChevronLeft, ChevronRight, X, Filter, Printer, Download, User } from 'lucide-react';

const Restaurant = () => {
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

    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedRestaurant, setSelectedRestaurant] = useState(null);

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

    const fetchRestaurants = async () => {
        try {
            setLoading(true);
            const response = await axios.get('http://localhost:5000/api/restaurants');
            setRestaurants(response.data);
            setLoading(false);
        } catch (err) {
            console.error("Error loading restaurants:", err);
            setError("Failed to load data from server");
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRestaurants();
    }, []);

    const handleApprove = async (id) => {
        try {
            await axios.put(`http://localhost:5000/api/restaurants/${id}/approve`);
            fetchRestaurants();
            alert("Restaurant approved successfully!");
        } catch (err) {
            console.error("Approval error:", err);
            alert("Failed to approve restaurant.");
        }
    };

    const handleReject = async (id) => {
        try {
            await axios.put(`http://localhost:5000/api/restaurants/${id}/reject`);
            fetchRestaurants();
            alert("Restaurant rejected successfully!");
        } catch (err) {
            console.error("Rejection error:", err);
            alert("Failed to reject restaurant.");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this restaurant? This action cannot be undone.")) return;
        try {
            await axios.delete(`http://localhost:5000/api/restaurants/${id}`);
            fetchRestaurants();
            alert("Restaurant deleted successfully.");
        } catch (err) {
            console.error("Delete error:", err);
            alert("Failed to delete restaurant.");
        }
    };

    const toggleStatus = async (id, currentStatus) => {
        try {
            const newStatus = !currentStatus;
            await axios.put(`http://localhost:5000/api/restaurants/${id}/toggle-status`, { status: newStatus });
            fetchRestaurants();
        } catch (err) {
            console.error("Status toggle error:", err);
            alert("Failed to update status.");
        }
    };

    const [searchTerm, setSearchTerm] = useState("");

    // Calculate stats from data
    const totalVenues = restaurants.length;
    const uniqueLocations = new Set(restaurants.map(r => r.location).filter(Boolean)).size;
    const avgRating = restaurants.length > 0
        ? (restaurants.reduce((acc, r) => acc + (Number(r.rating) || 0), 0) / restaurants.length).toFixed(1)
        : "0.0";

    const filteredRestaurants = restaurants.filter(r =>
        r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (r.resId && r.resId.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const stats = [
        { label: "Total Venues", value: totalVenues.toString(), icon: Store, color: "bg-green-100 text-green-600" },
        { label: "Locations", value: `${uniqueLocations} Cities`, icon: MapPin, color: "bg-blue-100 text-blue-600" },
        { label: "Avg Rating", value: `${avgRating} / 5.0`, icon: Star, color: "bg-yellow-100 text-yellow-600" },
        { label: "MoM Growth", value: "+12.5%", icon: TrendingUp, color: "bg-emerald-100 text-emerald-600" },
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
                        <h1 className={`text-2xl font-bold transition-colors ${isScrolled ? 'text-white' : 'text-gray-800'}`}>Restaurant Management</h1>
                        <p className={`mt-1 text-sm transition-colors ${isScrolled ? 'text-orange-100' : 'text-gray-500'}`}>Manage your restaurant network across {uniqueLocations} different cities.</p>
                    </div>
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
                            placeholder="Search restaurants, locations, or IDs..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/20 transition-all placeholder-gray-400"
                        />
                    </div>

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

            {/* Stats Cards */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
                variants={itemVariants}
            >
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-orange-500 uppercase tracking-wide mb-1">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
                        </div>
                        <div className={`p-3 rounded-lg ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                    </div>
                ))}
            </motion.div>

            {/* Main Content Card */}
            <motion.div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden" variants={itemVariants}>

                {/* Filters Header */}
                <div className="p-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Filter By:</span>
                        <div className="flex items-center gap-3">
                            <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 font-medium">
                                All Cities <ChevronDown size={14} />
                            </button>
                            <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 font-medium">
                                All Status <ChevronDown size={14} />
                            </button>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="text-xs font-medium text-gray-500 hover:text-gray-700 flex items-center gap-1">
                            <Download size={14} /> Export CSV
                        </button>
                        <button className="text-xs font-medium text-gray-500 hover:text-gray-700 flex items-center gap-1">
                            <Printer size={14} /> Print
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-100 text-left">
                                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Restaurant</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Location</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Rating</th>
                                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-4 text-gray-500">Loading...</td>
                                </tr>
                            ) : error ? (
                                <tr>
                                    <td colSpan="5" className="text-center py-4 text-red-500">{error}</td>
                                </tr>
                            ) : (
                                filteredRestaurants.length > 0 ? (
                                    filteredRestaurants.map((restaurant) => (
                                        <tr key={restaurant.id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <img
                                                        src={restaurant.image}
                                                        alt={restaurant.name}
                                                        className="w-12 h-12 rounded-lg object-cover shadow-sm bg-gray-200"
                                                    />
                                                    <div>
                                                        <h4 className="text-sm font-bold text-gray-800">{restaurant.name}</h4>
                                                        <p className="text-xs text-orange-500 font-medium mt-0.5">ID: {restaurant.resId || restaurant.id}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-sm text-gray-600">{restaurant.location}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col gap-1.5">
                                                    <button
                                                        onClick={() => toggleStatus(restaurant.id, restaurant.status)}
                                                        className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${restaurant.status ? 'bg-green-500' : 'bg-gray-200'}`}
                                                    >
                                                        <div className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-300 ease-in-out ${restaurant.status ? 'translate-x-5' : 'translate-x-0'}`}></div>
                                                    </button>
                                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full w-fit uppercase tracking-tighter ${restaurant.approval_status === 'approved' ? 'bg-green-100 text-green-600' :
                                                        restaurant.approval_status === 'rejected' ? 'bg-red-100 text-red-600' :
                                                            'bg-orange-100 text-orange-600'
                                                        }`}>
                                                        {restaurant.approval_status || 'pending'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col">
                                                    <div className="flex items-center gap-1.5">
                                                        <Star size={14} className="fill-orange-400 text-orange-400" />
                                                        <span className="text-sm font-bold text-gray-800">{restaurant.rating || '0.0'}</span>
                                                    </div>
                                                    <span className="text-xs text-orange-500 mt-0.5">{restaurant.reviews || '0'} Reviews</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex justify-end items-center gap-2">
                                                    {restaurant.approval_status === 'pending' && (
                                                        <div className="flex gap-1">
                                                            <button
                                                                onClick={() => handleApprove(restaurant.id)}
                                                                className="bg-green-500 hover:bg-green-600 text-white px-2 py-1.5 rounded text-[10px] font-bold transition-colors"
                                                            >
                                                                Approve
                                                            </button>
                                                            <button
                                                                onClick={() => handleReject(restaurant.id)}
                                                                className="bg-red-500 hover:bg-red-600 text-white px-2 py-1.5 rounded text-[10px] font-bold transition-colors"
                                                            >
                                                                Reject
                                                            </button>
                                                        </div>
                                                    )}
                                                    <button
                                                        onClick={() => setSelectedRestaurant(restaurant)}
                                                        className="text-gray-400 hover:text-orange-500 transition-colors p-1.5 bg-gray-50 rounded-lg"
                                                    >
                                                        <Eye size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(restaurant.id)}
                                                        className="text-gray-400 hover:text-red-500 transition-colors p-1.5 bg-gray-50 rounded-lg"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-10 text-center text-gray-500 font-medium bg-gray-50/50">
                                            No restaurants found matching your search.
                                        </td>
                                    </tr>
                                )
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-gray-50/30">
                    <p className="text-xs text-orange-500 font-medium">Showing {restaurants.length} results</p>
                    <div className="flex items-center gap-2">
                        <button className="p-1.5 border border-gray-200 rounded text-gray-400 hover:bg-gray-50 bg-white">
                            <ChevronLeft size={14} />
                        </button>
                        <button className="w-7 h-7 flex items-center justify-center bg-orange-500 text-white rounded text-xs font-bold">1</button>
                        <button className="p-1.5 border border-gray-200 rounded text-gray-400 hover:bg-gray-50 bg-white">
                            <ChevronRight size={14} />
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* Detail Modal Component */}
            {selectedRestaurant && (
                <DetailModal
                    restaurant={selectedRestaurant}
                    onClose={() => setSelectedRestaurant(null)}
                />
            )}
        </motion.div>
    );
};

export default Restaurant;
