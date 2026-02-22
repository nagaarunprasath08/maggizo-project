import React, { useState } from 'react';
import {
    LayoutDashboard, Package, Tag, Percent, Settings, LogOut,
    UploadCloud, Plus, ChevronDown, Edit2, X, Megaphone
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AddNewProduct = () => {
    const navigate = useNavigate();

    const restaurantData = JSON.parse(localStorage.getItem('restoPartner_current') || '{}');
    const restaurantId = restaurantData.id;

    // Form States
    const [images, setImages] = useState([]);
    const [productName, setProductName] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [cuisine, setCuisine] = useState("Italian");
    const [mealTime, setMealTime] = useState("Lunch");
    const [category, setCategory] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Categories list from backend
    const [dynamicCategories, setDynamicCategories] = useState([]);

    const [tags, setTags] = useState(['Vegetarian', 'Gluten Free']);
    const [modifiers, setModifiers] = useState([
        { name: 'Extra Cheese', price: '1.50' },
        { name: 'Bacon Strips', price: '2.00' },
        { name: 'Avocado', price: '1.75' }
    ]);

    React.useEffect(() => {
        const fetchCategories = async () => {
            if (!restaurantId) return;
            try {
                const response = await fetch(`http://localhost:5000/api/categories/${restaurantId}`);
                const data = await response.json();
                setDynamicCategories(data);
                if (data.length > 0) setCategory(data[0].name);
            } catch (err) {
                console.error('Error fetching categories:', err);
            }
        };
        fetchCategories();
    }, [restaurantId]);

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        if (images.length + files.length > 5) {
            alert("Maximum 5 images allowed.");
            return;
        }

        const newImages = files.map(file => ({
            file,
            preview: URL.createObjectURL(file)
        }));

        setImages([...images, ...newImages]);
    };

    const handleRemoveImage = (index) => {
        const updatedImages = [...images];
        if (updatedImages[index].preview) {
            URL.revokeObjectURL(updatedImages[index].preview);
        }
        updatedImages.splice(index, 1);
        setImages(updatedImages);
    };

    const handleRemoveTag = (tagToRemove) => {
        setTags(tags.filter(tag => tag !== tagToRemove));
    };

    const handleAddTag = () => {
        const tag = prompt("Enter new tag (e.g. Spicy, Vegan):");
        if (tag && !tags.includes(tag)) {
            setTags([...tags, tag]);
        }
    };

    const handleAddModifier = () => {
        const name = prompt("Enter modifier name (e.g. Extra Cheese):");
        const priceVal = prompt("Enter additional price:");
        if (name && priceVal) {
            setModifiers([...modifiers, { name, price: priceVal }]);
        }
    };

    const handleSubmit = async (e) => {
        if (e) e.preventDefault();

        if (!productName || !price) {
            alert("Please fill in the product name and price.");
            return;
        }

        if (!restaurantId) {
            alert("Restaurant session not found. Please log in again.");
            return;
        }

        setIsSubmitting(true);

        try {
            // In a real app, we'd upload images to cloud storage first and get URLs
            const imageUrl = images.length > 0 ? images[0].preview : "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080&auto=format&fit=crop";

            const response = await fetch('http://localhost:5000/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    restaurant_id: restaurantId,
                    name: productName,
                    description,
                    price,
                    category,
                    image: imageUrl
                })
            });

            if (response.ok) {
                setIsSubmitting(false);
                alert("Product submitted successfully! It will be visible once approved by the admin.");
                navigate('/restaurant-dashboard');
            } else {
                throw new Error("Failed to publish product");
            }
        } catch (err) {
            console.error('Submit error:', err);
            setIsSubmitting(false);
            alert("Failed to publish product. Please try again.");
        }
    };

    return (
        <div className="flex h-screen bg-[#F8F9FA] dark:bg-gray-950 font-sans text-gray-800 dark:text-gray-200 transition-colors duration-300">
            {/* Sidebar (Consistent with Dashboard) */}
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
                    <NavItem icon={Package} label="Product Management" active onClick={() => navigate('/add-new-product')} />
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
                <div className="mb-8">
                    <div className="text-sm font-bold text-gray-400 dark:text-gray-500 mb-2 flex items-center gap-2">
                        <span className="hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer" onClick={() => navigate('/restaurant-dashboard')}>Inventory</span>
                        <span>›</span>
                        <span className="text-gray-600 dark:text-gray-400">Add New Product</span>
                    </div>
                    <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">Add New Product</h1>
                    <p className="text-gray-500 dark:text-gray-400">Create and customize a new dish for your digital menu.</p>
                </div>

                <form onSubmit={handleSubmit} className="max-w-4xl space-y-6">

                    {/* Media Assets Card */}
                    <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <span className="w-1 h-5 bg-[#FF5F00] rounded-full"></span> Media Assets
                        </h3>

                        <div
                            className={`border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl p-8 bg-gray-50/50 dark:bg-gray-800/30 flex flex-col items-center justify-center transition-all group ${images.length > 0 ? 'min-h-[160px]' : 'h-64 cursor-pointer hover:bg-orange-50/10 dark:hover:bg-orange-900/10 hover:border-[#FF5F00]/30'}`}
                            onClick={() => images.length === 0 && document.getElementById('food-photos').click()}
                        >
                            <input
                                type="file"
                                id="food-photos"
                                hidden
                                multiple
                                accept="image/*"
                                onChange={handleImageUpload}
                            />

                            {images.length === 0 ? (
                                <>
                                    <div className="w-16 h-16 bg-white dark:bg-gray-900 rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                        <UploadCloud className="w-8 h-8 text-[#FF5F00]" />
                                    </div>
                                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Drag & drop food photos</h4>
                                    <p className="text-sm text-gray-400 dark:text-gray-500 text-center max-w-xs mb-6">Upload up to 5 high-resolution images. Recommended size 1080x1080px (Square).</p>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); document.getElementById('food-photos').click(); }}
                                        className="px-6 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-bold text-gray-700 dark:text-gray-300 shadow-sm hover:border-gray-300 dark:hover:border-gray-600"
                                    >
                                        Browse Files
                                    </button>
                                </>
                            ) : (
                                <div className="w-full grid grid-cols-2 md:grid-cols-5 gap-4">
                                    {images.map((img, idx) => (
                                        <div key={idx} className="relative aspect-square rounded-xl overflow-hidden group shadow-sm ring-1 ring-gray-200 dark:ring-gray-700">
                                            <img src={img.preview} alt={`Product ${idx}`} className="w-full h-full object-cover" />
                                            <button
                                                onClick={() => handleRemoveImage(idx)}
                                                className="absolute top-2 right-2 p-1.5 bg-white/90 dark:bg-gray-800/90 backdrop-blur rounded-full text-red-500 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-red-50 dark:hover:bg-red-900/20"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ))}
                                    {images.length < 5 && (
                                        <div
                                            onClick={() => document.getElementById('food-photos').click()}
                                            className="aspect-square rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex flex-col items-center justify-center cursor-pointer hover:border-[#FF5F00] hover:text-[#FF5F00] transition-all"
                                        >
                                            <Plus className="w-6 h-6 mb-1" />
                                            <span className="text-[10px] font-bold uppercase">Add</span>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Basic Information Card */}
                    <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                            <span className="w-1 h-5 bg-[#FF5F00] rounded-full"></span> Basic Information
                        </h3>

                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="group">
                                    <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block">Product Name</label>
                                    <input
                                        type="text"
                                        value={productName}
                                        onChange={(e) => setProductName(e.target.value)}
                                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:bg-white dark:focus:bg-gray-900 focus:border-[#FF5F00] outline-none transition-all font-medium text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
                                        placeholder="e.g. Signature Truffle Burger"
                                    />
                                </div>
                                <div className="group">
                                    <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block">Base Price ($)</label>
                                    <input
                                        type="number"
                                        value={price}
                                        onChange={(e) => setPrice(e.target.value)}
                                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:bg-white dark:focus:bg-gray-900 focus:border-[#FF5F00] outline-none transition-all font-medium text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>

                            <div className="group">
                                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block">Description</label>
                                <textarea
                                    rows="3"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:bg-white dark:focus:bg-gray-900 focus:border-[#FF5F00] outline-none transition-all font-medium text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 resize-none"
                                    placeholder="Describe ingredients, taste, and preparation..."
                                ></textarea>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="group">
                                    <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block">Category</label>
                                    <div className="relative">
                                        <select
                                            value={category}
                                            onChange={(e) => setCategory(e.target.value)}
                                            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:bg-white dark:focus:bg-gray-900 focus:border-[#FF5F00] outline-none transition-all font-medium text-gray-900 dark:text-white appearance-none cursor-pointer"
                                        >
                                            {dynamicCategories.length > 0 ? (
                                                dynamicCategories.map(cat => (
                                                    <option key={cat.id} value={cat.name}>{cat.name}</option>
                                                ))
                                            ) : (
                                                <option value="">No categories found</option>
                                            )}
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500 pointer-events-none" />
                                    </div>
                                </div>
                                <div className="group">
                                    <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block">Cuisine</label>
                                    <div className="relative">
                                        <select
                                            value={cuisine}
                                            onChange={(e) => setCuisine(e.target.value)}
                                            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:bg-white dark:focus:bg-gray-900 focus:border-[#FF5F00] outline-none transition-all font-medium text-gray-900 dark:text-white appearance-none cursor-pointer"
                                        >
                                            <option>Italian</option>
                                            <option>Indian</option>
                                            <option>Chinese</option>
                                            <option>American</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500 pointer-events-none" />
                                    </div>
                                </div>
                                <div className="group">
                                    <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 block">Meal Time</label>
                                    <div className="relative">
                                        <select
                                            value={mealTime}
                                            onChange={(e) => setMealTime(e.target.value)}
                                            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:bg-white dark:focus:bg-gray-900 focus:border-[#FF5F00] outline-none transition-all font-medium text-gray-900 dark:text-white appearance-none cursor-pointer"
                                        >
                                            <option>Breakfast</option>
                                            <option>Lunch</option>
                                            <option>Dinner</option>
                                            <option>Snacks</option>
                                        </select>
                                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500 pointer-events-none" />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 block">Dietary Tags</label>
                                <div className="flex flex-wrap gap-2">
                                    {tags.map(tag => (
                                        <span key={tag} className="px-4 py-2 bg-orange-50 dark:bg-orange-900/20 text-[#FF5F00] rounded-lg text-sm font-bold flex items-center gap-2 border border-orange-100 dark:border-orange-900">
                                            {tag}
                                            <X className="w-3 h-3 cursor-pointer hover:text-red-500" onClick={() => handleRemoveTag(tag)} />
                                        </span>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={handleAddTag}
                                        className="px-4 py-2 bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 rounded-lg text-sm font-bold border border-gray-200 dark:border-gray-700 border-dashed hover:border-[#FF5F00] hover:text-[#FF5F00] transition-colors flex items-center gap-1"
                                    >
                                        <Plus className="w-3 h-3" /> Add Tag
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Dynamic Variations Card */}
                    <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 transition-colors">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                                <span className="w-1 h-5 bg-[#FF5F00] rounded-full"></span> Dynamic Variations
                            </h3>
                            <button
                                type="button"
                                onClick={handleAddModifier}
                                className="text-[#FF5F00] text-xs font-bold flex items-center gap-1 hover:underline"
                            >
                                <Plus className="w-3 h-3" /> Add Modifier Group
                            </button>
                        </div>

                        <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h4 className="text-sm font-bold text-gray-900 dark:text-white">Toppings & Add-ons</h4>
                                    <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wide mt-1">Optional • Multiple Select</p>
                                </div>
                                <Edit2 className="w-4 h-4 text-gray-400 dark:text-gray-500 cursor-pointer hover:text-[#FF5F00]" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {modifiers.map((mod, idx) => (
                                    <div key={idx} className="bg-white dark:bg-gray-900 px-4 py-3 rounded-lg border border-gray-100 dark:border-gray-700 shadow-sm flex justify-between items-center group hover:border-orange-200 dark:hover:border-orange-700 transition-colors">
                                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{mod.name}</span>
                                        <span className="text-sm font-bold text-[#FF5F00]">+{mod.price}</span>
                                    </div>
                                ))}
                                <button
                                    type="button"
                                    onClick={handleAddModifier}
                                    className="border border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center p-3 text-sm font-medium text-gray-400 dark:text-gray-500 hover:text-[#FF5F00] hover:border-[#FF5F00] hover:bg-white dark:hover:bg-gray-800 transition-all"
                                >
                                    + Add Item
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="h-24"></div> {/* Spacer for sticky footer */}
                </form>
            </div>

            {/* Sticky Actions Footer */}
            <div className="fixed bottom-0 right-0 left-64 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 p-4 px-8 flex justify-end items-center gap-4 z-20 shadow-[0_-4px_20px_rgba(0,0,0,0.03)] dark:shadow-[0_-4px_20px_rgba(0,0,0,0.2)]">
                <button
                    onClick={() => navigate('/restaurant-dashboard')}
                    className="px-6 py-3 text-gray-500 dark:text-gray-400 font-bold hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
                >
                    Discard Changes
                </button>
                <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className={`px-10 py-3 bg-[#FF5F00] text-white font-bold rounded-xl shadow-lg shadow-orange-100 hover:bg-[#E05200] transition-all flex items-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                    {isSubmitting ? (
                        <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            <span>Publishing...</span>
                        </>
                    ) : (
                        <span>Publish Product</span>
                    )}
                </button>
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

export default AddNewProduct;
