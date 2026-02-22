import React, { useState } from 'react';
import {
    LayoutDashboard, Package, Tag, Percent, Settings, LogOut,
    MoreVertical, Plus, Edit2, Trash2, Search, Filter, Megaphone,
    Soup, Cookie, Pizza, Coffee, UtensilsCrossed, X, Check
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const RestaurantCategories = () => {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newCatName, setNewCatName] = useState("");
    const [selectedColor, setSelectedColor] = useState('bg-orange-100 text-orange-600');
    const [isSaving, setIsSaving] = useState(false);

    const availableColors = [
        { id: 1, color: 'bg-orange-100 text-orange-600', label: 'Orange' },
        { id: 2, color: 'bg-blue-100 text-blue-600', label: 'Blue' },
        { id: 3, color: 'bg-pink-100 text-pink-600', label: 'Pink' },
        { id: 4, color: 'bg-purple-100 text-purple-600', label: 'Purple' },
        { id: 5, color: 'bg-red-100 text-red-600', label: 'Red' },
        { id: 6, color: 'bg-green-100 text-green-600', label: 'Green' },
        { id: 7, color: 'bg-yellow-100 text-yellow-600', label: 'Yellow' },
        { id: 8, color: 'bg-teal-100 text-teal-600', label: 'Teal' }
    ];

    const restaurantData = JSON.parse(localStorage.getItem('restoPartner_current') || '{}');
    const restaurantId = restaurantData.id || restaurantData.restaurantId;

    const fetchCategories = async () => {
        if (!restaurantId) return;
        try {
            const response = await fetch(`http://localhost:5000/api/categories/${restaurantId}`);
            const data = await response.json();

            if (data.length === 0) {
                // If no categories exist, seed defaults
                const defaults = [
                    { name: 'Starters', color: 'bg-orange-100 text-orange-600' },
                    { name: 'Desserts', color: 'bg-pink-100 text-pink-600' },
                    { name: 'Fast Food', color: 'bg-red-100 text-red-600' },
                    { name: 'Main Course', color: 'bg-blue-100 text-blue-600' },
                    { name: 'Beverages', color: 'bg-purple-100 text-purple-600' }
                ];

                for (const def of defaults) {
                    await fetch('http://localhost:5000/api/categories', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            restaurant_id: restaurantId,
                            name: def.name,
                            color: def.color
                        })
                    });
                }
                // Fetch again after seeding
                const finalResponse = await fetch(`http://localhost:5000/api/categories/${restaurantId}`);
                const finalData = await finalResponse.json();
                setCategories(finalData);
            } else {
                setCategories(data);
            }
        } catch (err) {
            console.error('Error fetching categories:', err);
        } finally {
            setLoading(false);
        }
    };

    React.useEffect(() => {
        console.log("Current Restaurant Data:", restaurantData);
        console.log("Derived Restaurant ID:", restaurantId);
        fetchCategories();
    }, [restaurantId]);

    const handleAddCategory = () => {
        setNewCatName("");
        setSelectedColor('bg-orange-100 text-orange-600');
        setIsModalOpen(true);
    };

    const handleSaveCategory = async (e) => {
        if (e) e.preventDefault();

        if (!newCatName.trim()) {
            alert("Please enter a category name");
            return;
        }

        if (!restaurantId) {
            alert("Restaurant session not found. Please log in again.");
            return;
        }

        console.log("Attempting to save category with ID:", restaurantId);
        setIsSaving(true);
        try {
            const payload = {
                restaurant_id: restaurantId,
                name: newCatName,
                color: selectedColor
            };
            console.log("Category Save Payload:", payload);

            const response = await fetch('http://localhost:5000/api/categories', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                await fetchCategories();
                setIsModalOpen(false);
                setNewCatName("");
            } else {
                const errorData = await response.json();
                alert(`Failed to create category: ${errorData.message}`);
            }
        } catch (err) {
            console.error('Error adding category:', err);
            alert("An error occurred while creating the category. Please check your connection.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleDeleteCategory = async (id) => {
        if (!window.confirm("Are you sure you want to delete this category?")) return;

        try {
            const response = await fetch(`http://localhost:5000/api/categories/${id}`, {
                method: 'DELETE'
            });

            if (response.ok) {
                fetchCategories();
            }
        } catch (err) {
            console.error('Error deleting category:', err);
        }
    };

    const filteredCategories = categories.filter(cat =>
        cat.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getCategoryIcon = (name) => {
        const lowerName = name.toLowerCase();
        if (lowerName.includes('starter') || lowerName.includes('soup')) return Soup;
        if (lowerName.includes('dessert') || lowerName.includes('sweet') || lowerName.includes('cake')) return Cookie;
        if (lowerName.includes('fast') || lowerName.includes('burger') || lowerName.includes('pizza')) return Pizza;
        if (lowerName.includes('beverage') || lowerName.includes('drink') || lowerName.includes('coffee')) return Coffee;
        return UtensilsCrossed;
    };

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
                    <NavItem icon={Tag} label="Categories" active onClick={() => navigate('/restaurant-categories')} />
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
                            <span className="text-gray-600 dark:text-gray-400">Categories</span>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Category Management</h1>
                    </div>
                    <button
                        onClick={handleAddCategory}
                        className="flex items-center gap-2 bg-[#FF5F00] text-white px-5 py-2.5 rounded-lg font-bold shadow-lg shadow-orange-200 hover:shadow-xl hover:scale-[1.02] transition-all text-sm"
                    >
                        <Plus className="w-4 h-4" />
                        Add New Category
                    </button>
                </div>

                {/* Filters Row */}
                <div className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 flex justify-between items-center mb-6 transition-colors">
                    <div className="flex items-center gap-4 flex-1">
                        <div className="relative w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search categories..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium focus:border-[#FF5F00] outline-none text-gray-700 dark:text-gray-200"
                            />
                        </div>
                        <div className="h-6 w-px bg-gray-200 dark:bg-gray-800"></div>
                        <div className="flex items-center gap-2 text-sm font-bold text-gray-500 dark:text-gray-400 cursor-pointer hover:text-gray-700 dark:hover:text-gray-200">
                            <Filter className="w-4 h-4" /> Filter
                        </div>
                    </div>
                    <span className="text-xs font-bold text-gray-400 dark:text-gray-500">Total {filteredCategories.length} Categories</span>
                </div>

                {/* Categories Grid */}
                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FF5F00]"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredCategories.map((category) => {
                            const CategoryIcon = getCategoryIcon(category.name);
                            return (
                                <div key={category.id} className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-all group relative overflow-hidden">
                                    <div className="flex justify-between items-start mb-4">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${category.color || 'bg-orange-100 text-orange-600 dark:bg-orange-900/30'}`}>
                                            <CategoryIcon className="w-6 h-6" />
                                        </div>
                                        <div className="relative">
                                            <button className="p-1 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                                <MoreVertical className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>

                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{category.name}</h3>
                                    <p className="text-sm font-medium text-gray-400 dark:text-gray-500 mb-6">{category.items || 0} Items</p>

                                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                                        <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${category.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                                            {category.status}
                                        </span>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-gray-400 hover:text-[#FF5F00] hover:bg-orange-50 rounded-lg transition-colors">
                                                <Edit2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteCategory(category.id)}
                                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        {/* Add New Card (Empty State) */}
                        <div
                            onClick={handleAddCategory}
                            className="border-2 border-dashed border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-[#FF5F00] hover:bg-orange-50/10 transition-colors min-h-[200px] group"
                        >
                            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 group-hover:bg-[#FF5F00] group-hover:text-white transition-colors mb-4">
                                <Plus className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-gray-500 group-hover:text-[#FF5F00] transition-colors">Create New Category</h3>
                        </div>
                    </div>
                )}
            </div>

            {/* Create Category Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden z-10 border dark:border-gray-800"
                        >
                            <div className="p-8">
                                <div className="flex justify-between items-center mb-6">
                                    <h2 className="text-2xl font-black text-gray-900 dark:text-white">Add Category</h2>
                                    <button
                                        onClick={() => setIsModalOpen(false)}
                                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                                    >
                                        <X className="w-6 h-6 text-gray-400" />
                                    </button>
                                </div>

                                <form onSubmit={handleSaveCategory}>
                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-2">Category Name</label>
                                            <input
                                                autoFocus
                                                type="text"
                                                value={newCatName}
                                                onChange={(e) => setNewCatName(e.target.value)}
                                                placeholder="e.g. Italian Pizza"
                                                className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl text-lg font-bold focus:border-[#FF5F00] focus:ring-4 focus:ring-orange-50 dark:focus:ring-orange-900/20 outline-none transition-all text-gray-900 dark:text-white"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Accent Color</label>
                                            <div className="grid grid-cols-4 gap-3">
                                                {availableColors.map((color) => (
                                                    <div
                                                        key={color.id}
                                                        onClick={() => setSelectedColor(color.color)}
                                                        className={`h-12 rounded-xl flex items-center justify-center cursor-pointer transition-all border-2 ${selectedColor === color.color
                                                            ? 'border-[#FF5F00] scale-110 shadow-lg shadow-orange-100'
                                                            : 'border-transparent hover:scale-105'
                                                            } ${color.color}`}
                                                    >
                                                        {selectedColor === color.color && <Check className="w-5 h-5" />}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="pt-4 flex gap-3">
                                            <button
                                                type="button"
                                                onClick={() => setIsModalOpen(false)}
                                                className="flex-1 py-4 bg-gray-50 text-gray-600 font-bold rounded-2xl hover:bg-gray-100 transition-all text-sm"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="submit"
                                                disabled={isSaving || !newCatName.trim()}
                                                className={`flex-[2] py-4 bg-[#FF5F00] text-white font-bold rounded-2xl shadow-xl shadow-orange-100 hover:bg-[#E05200] hover:-translate-y-0.5 transition-all text-sm flex items-center justify-center gap-2 ${(isSaving || !newCatName.trim()) ? 'opacity-50 cursor-not-allowed translate-y-0 shadow-none' : ''
                                                    }`}
                                            >
                                                {isSaving ? (
                                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                ) : (
                                                    <Plus className="w-5 h-5" />
                                                )}
                                                <span>{isSaving ? 'Creating...' : 'Create Category'}</span>
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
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

export default RestaurantCategories;
