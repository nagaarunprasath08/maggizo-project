import React, { useState } from 'react';
import {
    ArrowRight, Utensils, MapPin, Clock, ArrowLeft, Zap, ChevronDown,
    FileText, ShieldCheck, User, UploadCloud, Trash2, AlertCircle, CheckCircle2,
    Store, Sparkles
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const RestaurantRegistration = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);

    // Form Data
    const [formData, setFormData] = useState({
        restaurantName: '',
        ownerName: '',
        email: '',
        phone: '',
        restaurantType: ''
    });

    const [locationData, setLocationData] = useState({
        address: '',
        city: '',
        zipCode: ''
    });

    const [operatingHours, setOperatingHours] = useState([
        { day: 'Monday', isOpen: true, open: '09:00 AM', close: '09:00 PM' },
        { day: 'Tuesday', isOpen: true, open: '09:00 AM', close: '10:00 PM' },
        { day: 'Wednesday', isOpen: true, open: '09:00 AM', close: '10:00 PM' },
        { day: 'Thursday', isOpen: true, open: '09:00 AM', close: '10:00 PM' },
        { day: 'Friday', isOpen: true, open: '09:00 AM', close: '11:00 PM' },
        { day: 'Saturday', isOpen: false, open: 'Closed', close: 'Closed' },
        { day: 'Sunday', isOpen: false, open: 'Closed', close: 'Closed' },
    ]);

    // Step 3: Documents State
    const [documents, setDocuments] = useState({
        businessLicense: null,
        fssaiLicense: null,
        ownerAadhar: null,
        ownerPhoto: null,
        restaurantPhoto: null
    });

    const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    const handleLocationChange = (e) => setLocationData(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const toggleDay = (index) => {
        const newHours = [...operatingHours];
        newHours[index].isOpen = !newHours[index].isOpen;
        setOperatingHours(newHours);
    };

    const nextStep = () => {
        if (step < 3) setStep(prev => prev + 1);
    };

    const prevStep = () => setStep(prev => prev - 1);

    const handleFileUpload = (e, docType) => {
        const file = e.target.files[0];
        if (file) {
            setDocuments(prev => ({
                ...prev,
                [docType]: {
                    name: file.name,
                    size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
                    file: file
                }
            }));
        }
    };

    const handleRemoveFile = (docType) => {
        setDocuments(prev => ({
            ...prev,
            [docType]: null
        }));
    };

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            console.log("Submitting Restaurant Registration to Backend");

            const registrationData = {
                name: formData.restaurantName,
                owner: formData.ownerName,
                email: formData.email,
                phone: formData.phone,
                type: formData.restaurantType,
                location: locationData.city || "Unknown Location",
                fssai: documents.fssaiLicense?.name || "",
                aadhar: documents.ownerAadhar?.name || "",
                ownerPhoto: documents.ownerPhoto?.name || "",
                restaurantPhoto: documents.restaurantPhoto?.name || ""
            };

            const response = await axios.post('http://localhost:5000/api/restaurants', registrationData);

            console.log("Registration successful (MySQL):", response.data);
            alert("Application Submitted Successfully! Your restaurant is currently pending admin approval.");

            // Navigate back to home after successful registration
            setTimeout(() => {
                navigate('/partner-login');
            }, 2000);
        } catch (error) {
            console.error("Registration failed:", error);
            alert("Registration failed: " + (error.response?.data?.message || error.message));
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex h-screen w-full bg-white overflow-hidden font-sans relative">

            {/* Splash Screen */}
            <AnimatePresence>
                {isSubmitting && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-[#FF5F00] flex flex-col items-center justify-center text-white"
                    >
                        <motion.div
                            initial={{ scale: 0.5, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: "spring", stiffness: 260, damping: 20 }}
                            className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center mb-6 shadow-2xl"
                        >
                            <Utensils className="w-12 h-12 text-[#FF5F00]" />
                        </motion.div>

                        <h2 className="text-3xl font-extrabold mb-2 tracking-tight">Setting up your kitchen...</h2>
                        <p className="text-white/80 font-medium">Please wait while we create your dashboard.</p>

                        <motion.div
                            className="mt-8 w-64 h-2 bg-black/10 rounded-full overflow-hidden"
                        >
                            <motion.div
                                className="h-full bg-white"
                                initial={{ width: "0%" }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 2.5, ease: "easeInOut" }}
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Left Side: Fixed Orange Panel */}
            <div className="w-1/3 bg-[#FF5F00] relative hidden lg:flex flex-col p-12 text-white justify-between shrink-0">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

                {/* Logo */}
                <div onClick={() => navigate('/')} className="flex items-center gap-3 cursor-pointer z-10 w-fit">
                    <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm border border-white/20">
                        <Utensils className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-2xl font-bold tracking-tight">FoodiePartner</span>
                </div>

                {/* Main Text Content */}
                <div className="z-10 space-y-6">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <h1 className="text-5xl font-extrabold leading-tight mb-4">
                                {step === 1 ? "Partner with us." : step === 2 ? "Put yourself on the map." : "Verify your business."}
                            </h1>
                            <p className="text-orange-100 text-lg font-medium leading-relaxed opacity-90">
                                {step === 1
                                    ? "Let's start with some basic information to get your business set up on FoodiePartner."
                                    : step === 2
                                        ? "Accurate location and hours ensure customers find you when they're hungry."
                                        : "Complete the verification process to ensure a secure and compliant partnership."}
                            </p>

                            {/* Minimal Restaurant Animation (Step 1 Only) */}
                            {step === 1 && (
                                <div className="mt-12">
                                    <motion.div
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="relative w-32 h-32"
                                    >
                                        <motion.div
                                            className="absolute inset-0 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg"
                                            animate={{ y: [0, -10, 0] }}
                                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                        >
                                            <Store className="w-14 h-14 text-white" strokeWidth={1.5} />
                                            <motion.div
                                                className="absolute -top-3 -right-3 bg-green-400 w-8 h-8 rounded-full flex items-center justify-center border-2 border-[#FF5F00] shadow-sm"
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ delay: 0.8, type: "spring" }}
                                            >
                                                <Sparkles className="w-4 h-4 text-white" />
                                            </motion.div>
                                        </motion.div>
                                    </motion.div>
                                </div>
                            )}

                            {/* Minimal Location Animation (Step 2 Only) */}
                            {step === 2 && (
                                <div className="mt-12">
                                    <motion.div
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="relative w-32 h-32"
                                    >
                                        <motion.div
                                            className="absolute inset-0 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg overflow-hidden"
                                            animate={{ y: [0, -10, 0] }}
                                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                        >
                                            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:8px_8px]"></div>
                                            <motion.div
                                                animate={{ y: [0, -8, 0] }}
                                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                            >
                                                <MapPin className="w-14 h-14 text-white fill-white/20" strokeWidth={1.5} />
                                            </motion.div>
                                        </motion.div>
                                    </motion.div>
                                </div>
                            )}

                            {/* Minimal Verification Animation (Step 3 Only) */}
                            {step === 3 && (
                                <div className="mt-12">
                                    <motion.div
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="relative w-32 h-32"
                                    >
                                        <motion.div
                                            className="absolute inset-0 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20 flex items-center justify-center shadow-lg"
                                            animate={{ y: [0, -10, 0] }}
                                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                        >
                                            <ShieldCheck className="w-14 h-14 text-white" strokeWidth={1.5} />
                                            <motion.div
                                                className="absolute -bottom-3 -right-3 bg-green-500 w-10 h-10 rounded-full flex items-center justify-center border-2 border-[#FF5F00] shadow-sm"
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ delay: 0.5, type: "spring" }}
                                            >
                                                <CheckCircle2 className="w-6 h-6 text-white" />
                                            </motion.div>
                                        </motion.div>
                                    </motion.div>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Progress Footer */}
                <div className="z-10 bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
                    <div className="flex justify-between items-end mb-3">
                        <span className="text-sm font-bold">Step {step} of 3</span>
                        <span className="text-sm font-bold">{step === 3 ? '100%' : step === 2 ? '66%' : '33%'} Complete</span>
                    </div>
                    <div className="flex gap-2 mb-6">
                        {[1, 2, 3].map((s) => (
                            <div
                                key={s}
                                className={`h-1.5 rounded-full flex-1 transition-all duration-500 ${s <= step ? 'bg-white' : 'bg-white/30'}`}
                            />
                        ))}
                    </div>
                    <div className="flex items-center gap-2 text-sm font-bold bg-[#FF7F30] w-fit px-4 py-2 rounded-lg shadow-sm">
                        <Zap className="w-4 h-4 text-white" fill="currentColor" />
                        <span>{step === 3 ? "Final Step: Verification" : "Next: Menu & Pricing"}</span>
                    </div>
                </div>
            </div>

            {/* Right Side: Scrollable Form Content */}
            <div className="flex-1 overflow-y-auto bg-white relative">
                <div className="absolute inset-0 pointer-events-none opacity-40"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                    }}
                ></div>
                {step > 1 && (
                    <button
                        onClick={prevStep}
                        className="absolute top-8 left-8 text-gray-400 hover:text-[#FF5F00] transition-colors flex items-center gap-2 font-bold z-20"
                    >
                        <ArrowLeft className="w-5 h-5" /> Back
                    </button>
                )}

                <div className="min-h-full flex flex-col items-center justify-center p-8 md:p-14">
                    <AnimatePresence mode='wait'>
                        {/* STEP 1 */}
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="w-full max-w-xl"
                            >
                                <div className="text-center mb-10">
                                    <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Restaurant Information</h2>
                                    <p className="text-gray-500">Enter your business details to get started.</p>
                                </div>

                                <div className="space-y-6 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                                    <div className="group">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Restaurant Name</label>
                                        <input
                                            type="text" name="restaurantName" value={formData.restaurantName} onChange={handleChange}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#FF5F00] outline-none transition-all font-medium text-gray-900"
                                            placeholder="e.g. Mario's Pizza"
                                        />
                                    </div>

                                    <div className="group">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Owner Full Name</label>
                                        <input
                                            type="text" name="ownerName" value={formData.ownerName} onChange={handleChange}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#FF5F00] outline-none transition-all font-medium text-gray-900"
                                            placeholder="e.g. John Doe"
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="group">
                                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Business Email</label>
                                            <input
                                                type="email" name="email" value={formData.email} onChange={handleChange}
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#FF5F00] outline-none transition-all font-medium text-gray-900"
                                                placeholder="contact@restaurant.com"
                                            />
                                        </div>
                                        <div className="group">
                                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Phone Number</label>
                                            <input
                                                type="tel" name="phone" value={formData.phone} onChange={handleChange}
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#FF5F00] outline-none transition-all font-medium text-gray-900"
                                                placeholder="+1 (555) 000-0000"
                                            />
                                        </div>
                                    </div>

                                    <div className="group">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Restaurant Type</label>
                                        <div className="relative">
                                            <select
                                                name="restaurantType"
                                                value={formData.restaurantType}
                                                onChange={handleChange}
                                                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#FF5F00] outline-none transition-all font-medium text-gray-900 appearance-none cursor-pointer"
                                            >
                                                <option value="" disabled>Select a type</option>
                                                <option value="fine_dining">Fine Dining</option>
                                                <option value="casual_dining">Casual Dining</option>
                                                <option value="cafe">Cafe / Bistro</option>
                                                <option value="fast_food">Fast Food</option>
                                                <option value="bakery">Bakery</option>
                                            </select>
                                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-8 flex justify-end">
                                    <button
                                        onClick={nextStep}
                                        className="px-10 py-4 bg-[#FF5F00] text-white font-bold text-lg rounded-2xl shadow-xl shadow-orange-200 hover:shadow-2xl hover:bg-[#E05200] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                                    >
                                        Next Step
                                        <ArrowRight className="w-5 h-5" />
                                    </button>
                                </div>
                            </motion.div>
                        )}


                        {/* STEP 2 */}
                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="w-full max-w-5xl"
                            >
                                <div className="text-center mb-10 pl-6 relative">
                                    <h2 className="text-4xl font-extrabold text-gray-900 mb-3">Location & Operating Hours</h2>
                                    <p className="text-gray-500 max-w-2xl mx-auto text-lg">Provide your restaurant's physical address and regular opening times.</p>
                                </div>

                                <div className="flex flex-col xl:flex-row gap-8 items-start">
                                    <div className="w-full xl:w-1/2 bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 flex flex-col gap-6">
                                        <div className="flex items-center gap-3 border-b border-gray-50 pb-4">
                                            <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center">
                                                <MapPin className="w-5 h-5 text-[#FF5F00]" />
                                            </div>
                                            <h4 className="font-bold text-gray-900 text-lg">Location Details</h4>
                                        </div>

                                        <div className="space-y-5">
                                            <div className="group">
                                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Full Street Address</label>
                                                <input
                                                    type="text" name="address" value={locationData.address} onChange={handleLocationChange}
                                                    className="w-full px-5 py-4 bg-gray-50/50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#FF5F00] outline-none transition-all font-medium text-gray-700 placeholder:text-gray-400"
                                                    placeholder="123 Gastronomy Blvd, Suite 100"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-5">
                                                <div className="group">
                                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">City</label>
                                                    <input
                                                        type="text" name="city" value={locationData.city} onChange={handleLocationChange}
                                                        className="w-full px-5 py-4 bg-gray-50/50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#FF5F00] outline-none transition-all font-medium text-gray-700 placeholder:text-gray-400"
                                                        placeholder="San Francisco"
                                                    />
                                                </div>
                                                <div className="group">
                                                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block">Zip Code</label>
                                                    <input
                                                        type="text" name="zipCode" value={locationData.zipCode} onChange={handleLocationChange}
                                                        className="w-full px-5 py-4 bg-gray-50/50 border border-gray-200 rounded-xl focus:bg-white focus:border-[#FF5F00] outline-none transition-all font-medium text-gray-700 placeholder:text-gray-400"
                                                        placeholder="94103"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Map Integration */}
                                        <div className="mt-2 group">
                                            <div className="flex items-center justify-between mb-3">
                                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Map Preview</label>
                                                <span className="text-[10px] font-bold text-[#FF5F00] bg-orange-50 px-2 py-0.5 rounded-full ring-1 ring-orange-100">Live View</span>
                                            </div>
                                            <div className="w-full h-48 bg-gray-100 rounded-2xl border border-gray-100 overflow-hidden shadow-inner relative group-hover:border-orange-200 transition-all">
                                                {/* Map Iframe - Placeholder using Google Maps Embed with city name */}
                                                <iframe
                                                    width="100%"
                                                    height="100%"
                                                    frameBorder="0"
                                                    style={{ border: 0 }}
                                                    src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyA_NOT_A_REAL_KEY&q=${encodeURIComponent(locationData.city || 'San Francisco')}+${encodeURIComponent(locationData.address || '')}`}
                                                    allowFullScreen
                                                    title="Restaurant Location Map"
                                                    className="opacity-90 group-hover:opacity-100 transition-opacity"
                                                ></iframe>

                                                {/* Overlay to make it look premium when no data is entered */}
                                                {(!locationData.address && !locationData.city) && (
                                                    <div className="absolute inset-0 bg-gray-50/20 backdrop-blur-[1px] flex items-center justify-center p-6 text-center">
                                                        <div className="bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-sm border border-white/50">
                                                            <MapPin className="w-6 h-6 text-[#FF5F00] mx-auto mb-2 opacity-50 uppercase tracking-tighter" />
                                                            <p className="text-[10px] font-bold text-gray-400 line-tight">Enter your address to<br />pin your location</p>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                            <p className="mt-2 text-[10px] text-gray-400 font-medium italic">* This is a generated preview of your location.</p>
                                        </div>
                                    </div>

                                    <div className="w-full xl:w-1/2 bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 flex flex-col gap-6">
                                        <div className="flex items-center justify-between border-b border-gray-50 pb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center">
                                                    <Clock className="w-5 h-5 text-[#FF5F00]" />
                                                </div>
                                                <h4 className="font-bold text-gray-900 text-lg">Operating Hours</h4>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            {operatingHours.map((slot, index) => (
                                                <div key={slot.day} className="flex items-center justify-between p-1">
                                                    <span className="text-sm font-bold text-gray-700 w-24">{slot.day}</span>
                                                    {slot.isOpen ? (
                                                        <div className="flex items-center gap-2">
                                                            <input type="text" defaultValue={slot.open} className="w-[88px] px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-center text-gray-700" />
                                                            <span className="text-gray-300 font-bold">-</span>
                                                            <input type="text" defaultValue={slot.close} className="w-[88px] px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-center text-gray-700" />
                                                        </div>
                                                    ) : (
                                                        <div className="w-[190px] text-center text-xs font-bold text-gray-400 bg-gray-50 py-2 rounded-lg">Closed</div>
                                                    )}
                                                    <div onClick={() => toggleDay(index)} className={`w-12 h-7 rounded-full relative cursor-pointer ${slot.isOpen ? 'bg-[#FF5F00]' : 'bg-gray-200'}`}>
                                                        <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${slot.isOpen ? 'left-[22px]' : 'left-1'}`} />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-10 flex justify-end">
                                    <button
                                        onClick={nextStep}
                                        className="px-8 py-4 bg-[#FF5F00] text-white font-bold text-lg rounded-2xl shadow-xl hover:bg-[#E05200] transition-all flex items-center justify-center gap-2"
                                    >
                                        Save & Continue
                                        <ArrowRight className="w-5 h-5" />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* STEP 3 */}
                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="w-full max-w-4xl"
                            >
                                <div className="text-center mb-10">
                                    <h2 className="text-4xl font-extrabold text-gray-900 mb-3">Verify Your Business</h2>
                                    <p className="text-gray-500">Upload required legal documents for onboarding.</p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Business License */}
                                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-2">
                                                <FileText className="w-4 h-4 text-[#FF5F00]" />
                                                <h4 className="font-bold text-gray-800 text-sm">Business License</h4>
                                            </div>
                                            {documents.businessLicense && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                                        </div>
                                        <label className={`border-2 border-dashed ${documents.businessLicense ? 'border-green-100 bg-green-50/20' : 'border-gray-100 bg-gray-50/50'} rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-[#FF5F00]/30 transition-all min-h-[140px]`}>
                                            <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => handleFileUpload(e, 'businessLicense')} />
                                            {!documents.businessLicense ? (
                                                <>
                                                    <UploadCloud className="w-6 h-6 text-gray-300 mb-2" />
                                                    <p className="text-[11px] font-bold text-gray-400">Click to upload <span className="text-[#FF5F00]">License</span></p>
                                                </>
                                            ) : (
                                                <div className="text-center">
                                                    <p className="text-[11px] font-bold text-gray-700 truncate max-w-[150px]">{documents.businessLicense.name}</p>
                                                    <p className="text-[9px] text-gray-400 mt-0.5">{documents.businessLicense.size}</p>
                                                    <button onClick={(e) => { e.preventDefault(); handleRemoveFile('businessLicense'); }} className="mt-2 text-[10px] font-bold text-red-400 hover:text-red-500 flex items-center gap-1 mx-auto">
                                                        <Trash2 className="w-3 h-3" /> Remove
                                                    </button>
                                                </div>
                                            )}
                                        </label>
                                    </div>

                                    {/* FSSAI License */}
                                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-2">
                                                <ShieldCheck className="w-4 h-4 text-[#FF5F00]" />
                                                <h4 className="font-bold text-gray-800 text-sm">FSSAI License</h4>
                                            </div>
                                            {documents.fssaiLicense && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                                        </div>
                                        <label className={`border-2 border-dashed ${documents.fssaiLicense ? 'border-green-100 bg-green-50/20' : 'border-gray-100 bg-gray-50/50'} rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-[#FF5F00]/30 transition-all min-h-[140px]`}>
                                            <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => handleFileUpload(e, 'fssaiLicense')} />
                                            {!documents.fssaiLicense ? (
                                                <>
                                                    <UploadCloud className="w-6 h-6 text-gray-300 mb-2" />
                                                    <p className="text-[11px] font-bold text-gray-400">Click to upload <span className="text-[#FF5F00]">FSSAI</span></p>
                                                </>
                                            ) : (
                                                <div className="text-center">
                                                    <p className="text-[11px] font-bold text-gray-700 truncate max-w-[150px]">{documents.fssaiLicense.name}</p>
                                                    <p className="text-[9px] text-gray-400 mt-0.5">{documents.fssaiLicense.size}</p>
                                                    <button onClick={(e) => { e.preventDefault(); handleRemoveFile('fssaiLicense'); }} className="mt-2 text-[10px] font-bold text-red-400 hover:text-red-500 flex items-center gap-1 mx-auto">
                                                        <Trash2 className="w-3 h-3" /> Remove
                                                    </button>
                                                </div>
                                            )}
                                        </label>
                                    </div>

                                    {/* Owner Aadhar */}
                                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-2">
                                                <User className="w-4 h-4 text-[#FF5F00]" />
                                                <h4 className="font-bold text-gray-800 text-sm">Owner Aadhar Card</h4>
                                            </div>
                                            {documents.ownerAadhar && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                                        </div>
                                        <label className={`border-2 border-dashed ${documents.ownerAadhar ? 'border-green-100 bg-green-50/20' : 'border-gray-100 bg-gray-50/50'} rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-[#FF5F00]/30 transition-all min-h-[140px]`}>
                                            <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => handleFileUpload(e, 'ownerAadhar')} />
                                            {!documents.ownerAadhar ? (
                                                <>
                                                    <UploadCloud className="w-6 h-6 text-gray-300 mb-2" />
                                                    <p className="text-[11px] font-bold text-gray-400">Click to upload <span className="text-[#FF5F00]">Aadhar</span></p>
                                                </>
                                            ) : (
                                                <div className="text-center">
                                                    <p className="text-[11px] font-bold text-gray-700 truncate max-w-[150px]">{documents.ownerAadhar.name}</p>
                                                    <p className="text-[9px] text-gray-400 mt-0.5">{documents.ownerAadhar.size}</p>
                                                    <button onClick={(e) => { e.preventDefault(); handleRemoveFile('ownerAadhar'); }} className="mt-2 text-[10px] font-bold text-red-400 hover:text-red-500 flex items-center gap-1 mx-auto">
                                                        <Trash2 className="w-3 h-3" /> Remove
                                                    </button>
                                                </div>
                                            )}
                                        </label>
                                    </div>

                                    {/* Owner Photo */}
                                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-2">
                                                <Sparkles className="w-4 h-4 text-[#FF5F00]" />
                                                <h4 className="font-bold text-gray-800 text-sm">Owner Passport Photo</h4>
                                            </div>
                                            {documents.ownerPhoto && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                                        </div>
                                        <label className={`border-2 border-dashed ${documents.ownerPhoto ? 'border-green-100 bg-green-50/20' : 'border-gray-100 bg-gray-50/50'} rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-[#FF5F00]/30 transition-all min-h-[140px]`}>
                                            <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'ownerPhoto')} />
                                            {!documents.ownerPhoto ? (
                                                <>
                                                    <UploadCloud className="w-6 h-6 text-gray-300 mb-2" />
                                                    <p className="text-[11px] font-bold text-gray-400">Click to upload <span className="text-[#FF5F00]">Photo</span></p>
                                                </>
                                            ) : (
                                                <div className="text-center">
                                                    <p className="text-[11px] font-bold text-gray-700 truncate max-w-[150px]">{documents.ownerPhoto.name}</p>
                                                    <p className="text-[9px] text-gray-400 mt-0.5">{documents.ownerPhoto.size}</p>
                                                    <button onClick={(e) => { e.preventDefault(); handleRemoveFile('ownerPhoto'); }} className="mt-2 text-[10px] font-bold text-red-400 hover:text-red-500 flex items-center gap-1 mx-auto">
                                                        <Trash2 className="w-3 h-3" /> Remove
                                                    </button>
                                                </div>
                                            )}
                                        </label>
                                    </div>

                                    {/* Restaurant Photo */}
                                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 md:col-span-2">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-2">
                                                <Store className="w-4 h-4 text-[#FF5F00]" />
                                                <h4 className="font-bold text-gray-800 text-sm">Restaurant Entrance Photo</h4>
                                            </div>
                                            {documents.restaurantPhoto && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                                        </div>
                                        <label className={`border-2 border-dashed ${documents.restaurantPhoto ? 'border-green-100 bg-green-50/20' : 'border-gray-100 bg-gray-50/50'} rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-[#FF5F00]/30 transition-all min-h-[160px]`}>
                                            <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileUpload(e, 'restaurantPhoto')} />
                                            {!documents.restaurantPhoto ? (
                                                <>
                                                    <UploadCloud className="w-8 h-8 text-gray-300 mb-2" />
                                                    <p className="text-[12px] font-bold text-gray-400">Upload a nice photo of your <span className="text-[#FF5F00]">Store Front</span></p>
                                                    <p className="text-[10px] text-gray-400 mt-1">This will be shown to customers</p>
                                                </>
                                            ) : (
                                                <div className="text-center">
                                                    <p className="text-[12px] font-bold text-gray-700 truncate max-w-[300px]">{documents.restaurantPhoto.name}</p>
                                                    <p className="text-[10px] text-gray-400 mt-0.5">{documents.restaurantPhoto.size}</p>
                                                    <button onClick={(e) => { e.preventDefault(); handleRemoveFile('restaurantPhoto'); }} className="mt-3 text-[11px] font-bold text-red-400 hover:text-red-500 flex items-center gap-1 mx-auto">
                                                        <Trash2 className="w-4 h-4" /> Remove
                                                    </button>
                                                </div>
                                            )}
                                        </label>
                                    </div>
                                </div>

                                <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-6 border-t pt-6">
                                    <button
                                        onClick={handleSubmit}
                                        className="px-10 py-4 bg-[#FF5F00] text-white font-bold text-lg rounded-2xl shadow-xl hover:bg-[#E05200] transition-all flex items-center justify-center gap-2"
                                    >
                                        Submit Application
                                        <ArrowRight className="w-5 h-5" />
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default RestaurantRegistration;
