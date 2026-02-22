import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChefHat, TrendingUp, Users, CheckCircle, Utensils, Smartphone, Store, MapPin, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RestaurantHomePage = () => {
    const navigate = useNavigate();

    return (
        <div className="font-sans text-gray-800 bg-gray-50 min-h-screen flex flex-col">
            {/* Navbar */}
            <nav className="flex justify-between items-center px-8 py-4 bg-transparent absolute top-0 left-0 right-0 z-20">
                <div className="flex items-center gap-2">
                    <div className="bg-white p-2 rounded-lg shadow-lg">
                        <Utensils className="h-6 w-6 text-orange-600" />
                    </div>
                    <span className="text-white font-bold text-xl tracking-tight">RestoPartner</span>
                </div>
                <div className="flex items-center gap-6">
                    <a href="#" className="hidden md:block text-white font-medium hover:text-orange-100 transition-colors">Corporate</a>
                    <button onClick={() => navigate('/register')} className="hidden md:block text-white font-medium hover:text-orange-100 transition-colors">Partner with us</button>
                    <button
                        onClick={() => navigate('/partner-login')}
                        className="px-6 py-2.5 bg-black/20 hover:bg-black/30 backdrop-blur-sm text-white font-semibold rounded-xl transition-all border border-white/10"
                    >
                        Sign in
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-orange-500 to-orange-600 min-h-[600px] flex items-center justify-center px-4 overflow-hidden pt-20">
                {/* Decorative Elements mimicking Swiggy's side images */}
                <div className="absolute left-0 bottom-0 w-64 h-64 md:w-96 md:h-96 opacity-20 pointer-events-none">
                    <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800" alt="Fresh Food" className="w-full h-full object-contain -translate-x-1/4 translate-y-1/4" />
                </div>
                <div className="absolute right-0 top-1/4 w-64 h-64 md:w-80 md:h-80 opacity-20 pointer-events-none">
                    <img src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800" alt="Dish" className="w-full h-full object-contain translate-x-1/4" />
                </div>

                <div className="relative z-10 max-w-5xl w-full flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1 text-center md:text-left space-y-8">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-extrabold text-white leading-tight"
                        >
                            Partner with RestoPartner to reach more diners.
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-lg md:text-xl text-orange-50 font-medium max-w-2xl mx-auto md:mx-0"
                        >
                            From delivery to table bookings, give your restaurant the digital edge it deserves. Join over 10,000+ restaurants growing today.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
                        >
                            <button
                                onClick={() => navigate('/register')}
                                className="px-8 py-4 bg-white text-orange-600 font-bold rounded-xl shadow-lg hover:shadow-xl hover:bg-orange-50 transition-all transform hover:-translate-y-1"
                            >
                                Register Your Restaurant
                            </button>

                        </motion.div>
                    </div>

                    <div className="flex-1 hidden md:block">
                        {/* Abstract Hero visual or generic Illustration */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="relative"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1000"
                                alt="Restaurant Interior"
                                className="rounded-2xl shadow-2xl border-4 border-white/20 rotate-2 hover:rotate-0 transition-transform duration-500"
                            />
                            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3">
                                <div className="bg-green-100 p-2 rounded-full">
                                    <TrendingUp className="w-6 h-6 text-green-600" />
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 font-bold uppercase">Revenue Growth</p>
                                    <p className="text-lg font-bold text-gray-900">+35% / mo</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Why Partner with Us Section - Modern Grid Layout */}
            <div className="max-w-7xl mx-auto px-4 py-24">
                <div className="text-center mb-16">
                    <span className="text-orange-500 font-bold tracking-widest uppercase text-sm">Unlock Potential</span>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mt-2">Why Partner with Us?</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 transform hover:-translate-y-2">
                        <div className="h-48 overflow-hidden relative">
                            <div className="absolute inset-0 bg-orange-600/10 group-hover:bg-transparent transition-colors z-10"></div>
                            <img
                                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800"
                                alt="Customers"
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                            />
                        </div>
                        <div className="p-8 relative">
                            <div className="absolute -top-8 right-8 w-16 h-16 bg-orange-500 rounded-2xl shadow-lg flex items-center justify-center text-white transform group-hover:rotate-12 transition-transform duration-300 z-20">
                                <Users className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Reach More Customers</h3>
                            <p className="text-gray-500 leading-relaxed mb-6">
                                Tap into our massive audience. Get placed in front of thousands of hungry diners actively looking for their next meal.
                            </p>
                            <a href="#" className="inline-flex items-center text-orange-600 font-bold hover:text-orange-700 transition-colors">
                                Learn more <ArrowRight className="w-4 h-4 ml-2" />
                            </a>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 transform hover:-translate-y-2">
                        <div className="h-48 overflow-hidden relative">
                            <div className="absolute inset-0 bg-blue-600/10 group-hover:bg-transparent transition-colors z-10"></div>
                            <img
                                src="https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=800"
                                alt="Management"
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                            />
                        </div>
                        <div className="p-8 relative">
                            <div className="absolute -top-8 right-8 w-16 h-16 bg-blue-500 rounded-2xl shadow-lg flex items-center justify-center text-white transform group-hover:rotate-12 transition-transform duration-300 z-20">
                                <Store className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Easy Management</h3>
                            <p className="text-gray-500 leading-relaxed mb-6">
                                A simple dashboard to track orders, update menus, and manage operating hours instantly from any device.
                            </p>
                            <a href="#" className="inline-flex items-center text-blue-600 font-bold hover:text-blue-700 transition-colors">
                                Explore features <ArrowRight className="w-4 h-4 ml-2" />
                            </a>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl border border-gray-100 overflow-hidden transition-all duration-300 transform hover:-translate-y-2">
                        <div className="h-48 overflow-hidden relative">
                            <div className="absolute inset-0 bg-green-600/10 group-hover:bg-transparent transition-colors z-10"></div>
                            <img
                                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
                                alt="Revenue"
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                            />
                        </div>
                        <div className="p-8 relative">
                            <div className="absolute -top-8 right-8 w-16 h-16 bg-green-500 rounded-2xl shadow-lg flex items-center justify-center text-white transform group-hover:rotate-12 transition-transform duration-300 z-20">
                                <TrendingUp className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Grow Revenue</h3>
                            <p className="text-gray-500 leading-relaxed mb-6">
                                Increase sales by up to 30% with integrated marketing tools, promotions, and customer loyalty insights.
                            </p>

                        </div>
                    </div>
                </div>
            </div>

            {/* Stats / Mission Section - New Addition */}
            <div className="bg-white py-24 relative overflow-hidden">
                {/* Decorative background lines (abstracted) */}
                <svg className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0,50 Q25,30 50,50 T100,50" stroke="orange" strokeWidth="0.5" fill="none" />
                    <path d="M0,70 Q25,50 50,70 T100,70" stroke="orange" strokeWidth="0.5" fill="none" />
                </svg>

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-12">
                        {/* Left Side: Text Content */}
                        <div className="flex-1 text-center md:text-left">
                            <h2 className="text-4xl md:text-5xl font-extrabold text-orange-500 mb-6 leading-tight">
                                Better business for <br /> <span className="text-gray-900">more restaurants</span>
                            </h2>
                            <p className="text-xl text-gray-500 mb-12 max-w-xl mx-auto md:mx-0 leading-relaxed">
                                For over a decade, we've enabled our partners to reach new customers, streamline operations, and grow their brand exponentially.
                            </p>

                            {/* Stats Cards */}
                            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 inline-flex flex-col md:flex-row gap-8 md:gap-16 items-center justify-center">
                                <div className="text-center group hover:transform hover:scale-105 transition-transform duration-300">
                                    <div className="flex items-center justify-center mb-2">
                                        <Store className="w-8 h-8 text-orange-500 mb-1" />
                                    </div>
                                    <h3 className="text-3xl font-bold text-gray-900">10,000+</h3>
                                    <p className="text-sm text-gray-500 font-bold uppercase tracking-wide mt-1">Partners</p>
                                </div>
                                <div className="w-full h-px md:w-px md:h-12 bg-gray-200"></div>
                                <div className="text-center group hover:transform hover:scale-105 transition-transform duration-300">
                                    <div className="flex items-center justify-center mb-2">
                                        <MapPin className="w-8 h-8 text-orange-500 mb-1" />
                                    </div>
                                    <h3 className="text-3xl font-bold text-gray-900">500+</h3>
                                    <p className="text-sm text-gray-500 font-bold uppercase tracking-wide mt-1">Cities</p>
                                </div>
                                <div className="w-full h-px md:w-px md:h-12 bg-gray-200"></div>
                                <div className="text-center group hover:transform hover:scale-105 transition-transform duration-300">
                                    <div className="flex items-center justify-center mb-2">
                                        <ShoppingBag className="w-8 h-8 text-orange-500 mb-1" />
                                    </div>
                                    <h3 className="text-3xl font-bold text-gray-900">10M+</h3>
                                    <p className="text-sm text-gray-500 font-bold uppercase tracking-wide mt-1">Happy Diners</p>
                                </div>
                            </div>
                        </div>

                        {/* Right Side: Floating Food Visuals */}
                        <div className="flex-1 relative w-full h-[400px] md:h-[500px]">
                            {/* Central Image or Illustration could go here, but we will use floating elements as per request */}

                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-10 right-10 md:right-20 w-32 h-32 md:w-48 md:h-48 z-10"
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400"
                                    alt="Pizza"
                                    className="w-full h-full object-cover rounded-full shadow-2xl border-4 border-white"
                                />
                            </motion.div>

                            <motion.div
                                animate={{ y: [0, 20, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                                className="absolute bottom-20 left-10 md:left-20 w-28 h-28 md:w-40 md:h-40 z-20"
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400"
                                    alt="Burger"
                                    className="w-full h-full object-cover rounded-full shadow-2xl border-4 border-white"
                                />
                            </motion.div>

                            <motion.div
                                animate={{ x: [0, 15, 0], rotate: [0, 10, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-32 md:h-32 z-0 opacity-80 blur-[1px]"
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=400"
                                    alt="Dumplings"
                                    className="w-full h-full object-cover rounded-full"
                                />
                            </motion.div>

                            {/* Small decorative floating particles */}
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="absolute top-20 left-20 w-4 h-4 rounded-full bg-orange-400"
                            />
                            <motion.div
                                animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] }}
                                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                                className="absolute bottom-40 right-10 w-6 h-6 rounded-full bg-red-400"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* How to get started Section - Split Layout */}
            <div className="bg-orange-50 py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-16 items-center">
                        {/* Left Side: Header & CTA */}
                        <div className="md:w-1/3">
                            <h2 className="text-4xl font-extrabold text-gray-900 mb-6 leading-tight">How to get <br /> started</h2>
                            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                                Ready to grow? Join the community in three simple steps.
                            </p>
                            <button
                                onClick={() => navigate('/register')}
                                className="px-8 py-4 bg-orange-500 text-white font-bold rounded-xl shadow-lg hover:bg-orange-600 transition-all"
                            >
                                Get Started Now
                            </button>
                        </div>

                        {/* Right Side: Vertical Steps */}
                        <div className="md:w-2/3 space-y-12 relative">
                            {/* Vertical Line */}
                            <div className="absolute left-8 top-4 bottom-4 w-0.5 bg-orange-200 hidden md:block"></div>

                            <div className="relative flex gap-8 items-start group">
                                <div className="w-16 h-16 bg-white rounded-full flex-shrink-0 flex items-center justify-center shadow-md border-2 border-orange-100 z-10 relative group-hover:scale-110 transition-transform duration-300">
                                    <span className="text-orange-500 font-bold text-xl">1</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Register Your Restaurant</h3>
                                    <p className="text-gray-600 leading-relaxed">Fill out the basic details about your business. Our team will review and approve your application within 24 hours.</p>
                                </div>
                            </div>

                            <div className="relative flex gap-8 items-start group">
                                <div className="w-16 h-16 bg-white rounded-full flex-shrink-0 flex items-center justify-center shadow-md border-2 border-orange-100 z-10 relative group-hover:scale-110 transition-transform duration-300">
                                    <span className="text-orange-500 font-bold text-xl">2</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Set Up Your Menu</h3>
                                    <p className="text-gray-600 leading-relaxed">Upload photos and set prices using our easy digital menu builder. Add categories, modifiers, and high-res images.</p>
                                </div>
                            </div>

                            <div className="relative flex gap-8 items-start group">
                                <div className="w-16 h-16 bg-white rounded-full flex-shrink-0 flex items-center justify-center shadow-md border-2 border-orange-100 z-10 relative group-hover:scale-110 transition-transform duration-300">
                                    <span className="text-orange-500 font-bold text-xl">3</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">Start Receiving Orders</h3>
                                    <p className="text-gray-600 leading-relaxed">Go live on our platform and watch the orders roll in. Manage everything from your unified partner dashboard.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



            {/* CTA Footer */}
            <div className="bg-gray-900 py-20 px-4 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-orange-600/10 pattern-dots"></div>
                <div className="relative z-10 max-w-3xl mx-auto space-y-8">
                    <h2 className="text-3xl md:text-5xl font-bold text-white">Ready to reach more diners?</h2>
                    <p className="text-gray-400 text-lg">Join thousands of restaurants who have grown their business by partnering with us. Setup takes less than 15 minutes.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => navigate('/register')}
                            className="px-8 py-4 bg-orange-500 text-white font-bold rounded-xl shadow-lg hover:bg-orange-600 transition-all flex items-center justify-center gap-2"
                        >
                            Get Started Now <ArrowRight className="w-5 h-5" />
                        </button>
                        <button className="px-8 py-4 bg-transparent border border-gray-600 text-white font-bold rounded-xl hover:bg-gray-800 transition-all">
                            Contact Sales
                        </button>
                    </div>
                </div>
            </div>

            {/* Swiggy-style Footer with RestoPartner Content - Light Theme */}
            <footer className="bg-white text-gray-800 pt-16 pb-8 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        {/* Brand Column */}
                        <div className="space-y-4">
                            <div className="flex items-center gap-2 mb-4">
                                <Utensils className="h-8 w-8 text-orange-500" />
                                <span className="text-2xl font-bold tracking-tight text-gray-900">RestoPartner</span>
                            </div>
                            <p className="text-gray-500 text-sm leading-relaxed">
                                © 2024 RestoPartner Limited
                            </p>
                        </div>

                        {/* Platform Column */}
                        <div>
                            <h4 className="text-lg font-bold text-gray-900 mb-6">Platform</h4>
                            <ul className="space-y-4 text-gray-500">
                                <li><a href="#" className="hover:text-orange-500 transition-colors">Deliveries</a></li>
                                <li><a href="#" className="hover:text-orange-500 transition-colors">Bookings</a></li>
                                <li><a href="#" className="hover:text-orange-500 transition-colors">POS Integration</a></li>
                            </ul>
                        </div>

                        {/* Resources Column */}
                        <div>
                            <h4 className="text-lg font-bold text-gray-900 mb-6">Resources</h4>
                            <ul className="space-y-4 text-gray-500">
                                <li><a href="#" className="hover:text-orange-500 transition-colors">Partner Blog</a></li>
                                <li><a href="#" className="hover:text-orange-500 transition-colors">Help Center</a></li>
                                <li><a href="#" className="hover:text-orange-500 transition-colors">Case Studies</a></li>
                            </ul>
                        </div>

                        {/* Company Column */}
                        <div>
                            <h4 className="text-lg font-bold text-gray-900 mb-6">Company</h4>
                            <ul className="space-y-4 text-gray-500">
                                <li><a href="#" className="hover:text-orange-500 transition-colors">About Us</a></li>
                                <li><a href="#" className="hover:text-orange-500 transition-colors">Careers</a></li>
                                <li><a href="#" className="hover:text-orange-500 transition-colors">Contact</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Bottom Bar: Copyright & Socials/Apps */}
                    <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="text-gray-500 text-base font-bold">
                            For better experience, download the RestoPartner app now
                        </div>
                        <div className="flex gap-4">
                            {/* Fake Store Buttons */}
                            <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Get it on Google Play" className="h-10 cursor-pointer hover:opacity-80 transition-opacity" />
                            <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="Download on the App Store" className="h-10 cursor-pointer hover:opacity-80 transition-opacity" />
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

const Step = ({ number, title, desc }) => (
    <div className="relative flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-white border-4 border-orange-50 rounded-full flex items-center justify-center text-2xl font-black text-orange-500 shadow-xl mb-6 z-10 relative">
            <div className="absolute inset-0 rounded-full bg-orange-500 opacity-20 animate-ping"></div>
            {number}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed px-4">{desc}</p>
    </div>
);

export default RestaurantHomePage;
