import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, ArrowRight, Mail, ShieldCheck, Timer, AlertCircle, LogIn, Store } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const PartnerLogin = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState(null); // 'pending', 'approved', 'rejected', null
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [restaurant, setRestaurant] = useState(null);
    const navigate = useNavigate();

    const checkStatus = async (e) => {
        e.preventDefault();
        if (!email) return;

        setLoading(true);
        setError('');
        setStatus(null);

        try {
            const response = await axios.get(`http://localhost:5000/api/restaurants/status/${email}`);
            setRestaurant(response.data);
            setStatus(response.data.approval_status);
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    const enterDashboard = () => {
        if (status === 'approved') {
            // Save to localStorage for persistence on refresh
            localStorage.setItem('restoPartner_current', JSON.stringify(restaurant));
            navigate('/restaurant-dashboard', { state: { restaurantData: restaurant } });
        }
    };

    return (
        <div className="min-h-screen bg-[#FDFCFB] flex items-center justify-center p-6 font-sans">
            <div className="max-w-md w-full">
                {/* Logo Area */}
                <div className="text-center mb-10">
                    <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl shadow-orange-100">
                        <Store className="text-white w-8 h-8" />
                    </div>
                    <h1 className="text-3xl font-extrabold text-gray-900">Partner Portal</h1>
                    <p className="text-gray-500 mt-2 font-medium">Check your application status & access dashboard</p>
                </div>

                <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-8 md:p-10 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-full -mr-16 -mt-16 opacity-50"></div>

                    {!status ? (
                        <form onSubmit={checkStatus} className="space-y-6 relative z-10">
                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 block">Registered Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="owner@restaurant.com"
                                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:border-orange-500 outline-none transition-all font-medium text-gray-800"
                                        required
                                    />
                                </div>
                            </div>

                            {error && (
                                <div className="flex items-center gap-2 text-red-500 text-sm font-bold bg-red-50 p-3 rounded-xl border border-red-100">
                                    <AlertCircle className="w-4 h-4" />
                                    <span>{error}</span>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 bg-[#FF5F00] text-white font-bold rounded-2xl shadow-xl shadow-orange-100 hover:shadow-2xl hover:bg-[#E05200] transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                            >
                                {loading ? 'Checking...' : 'Check Status'}
                                {!loading && <ArrowRight className="w-5 h-5" />}
                            </button>

                            <p className="text-center text-xs font-medium text-gray-400">
                                Haven't registered yet? <span className="text-orange-500 font-bold cursor-pointer hover:underline" onClick={() => navigate('/restaurant-registration')}>Join Now</span>
                            </p>
                        </form>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center space-y-8 relative z-10"
                        >
                            <div className="flex flex-col items-center">
                                {status === 'pending' && (
                                    <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center text-orange-500 mb-4 animate-pulse">
                                        <Timer className="w-10 h-10" />
                                    </div>
                                )}
                                {status === 'approved' && (
                                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-4 scale-110">
                                        <ShieldCheck className="w-10 h-10" />
                                    </div>
                                )}
                                {status === 'rejected' && (
                                    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center text-red-500 mb-4">
                                        <AlertCircle className="w-10 h-10" />
                                    </div>
                                )}

                                <h2 className="text-2xl font-black text-gray-900 uppercase">
                                    Status: <span className={
                                        status === 'approved' ? 'text-green-500' :
                                            status === 'rejected' ? 'text-red-500' :
                                                'text-orange-500'
                                    }>{status}</span>
                                </h2>
                                <p className="text-gray-500 mt-2 font-medium max-w-[240px] mx-auto">
                                    {status === 'pending' && "Your application is being reviewed by our team. Please check back later."}
                                    {status === 'approved' && "Congratulations! Your restaurant is now part of the FoodiePartner network."}
                                    {status === 'rejected' && "Unfortunately, your application was not accepted at this time."}
                                </p>
                            </div>

                            <div className="pt-4 border-t border-gray-50 flex flex-col gap-3">
                                {status === 'approved' ? (
                                    <button
                                        onClick={enterDashboard}
                                        className="w-full py-4 bg-[#FF5F00] text-white font-bold rounded-2xl shadow-xl shadow-orange-100 hover:shadow-2xl hover:bg-[#E05200] transition-all flex items-center justify-center gap-2"
                                    >
                                        Enter Dashboard
                                        <LayoutDashboard className="w-5 h-5" />
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => setStatus(null)}
                                        className="w-full py-4 bg-gray-50 text-gray-600 font-bold rounded-2xl hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
                                    >
                                        Try another email
                                    </button>
                                )}
                                <button
                                    onClick={() => navigate('/restaurant-home')}
                                    className="text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors py-2"
                                >
                                    Back to Home
                                </button>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PartnerLogin;
