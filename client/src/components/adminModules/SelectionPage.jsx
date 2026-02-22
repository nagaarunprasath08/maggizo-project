import React from 'react';
import { motion } from 'framer-motion';
import { Users, Store, Truck, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SelectionCard = ({ title, description, icon: Icon, color, buttonColor, onViewAll, onAddNew }) => {
    const bgColors = {
        blue: 'bg-blue-50',
        orange: 'bg-orange-50',
        green: 'bg-green-50'
    };

    const textColors = {
        blue: 'text-blue-600',
        orange: 'text-orange-600',
        green: 'text-green-600'
    };

    const buttonBgColors = {
        blue: 'bg-blue-600 hover:bg-blue-700',
        orange: 'bg-orange-500 hover:bg-orange-600',
        green: 'bg-green-600 hover:bg-green-700'
    };

    const backShapeColors = {
        blue: 'bg-blue-200',
        orange: 'bg-orange-200',
        green: 'bg-green-200'
    };

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="relative w-80 h-[450px] group"
        >
            {/* Tilted Background Shape */}
            <div className={`absolute inset-0 rounded-[2rem] transform -rotate-2 scale-105 opacity-50 ${backShapeColors[color]} transition-transform group-hover:rotate-0`} />

            {/* Main Card */}
            <div className={`relative h-full ${bgColors[color]} rounded-[2rem] p-8 flex flex-col shadow-xl`}>
                {/* Icon Box */}
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6">
                    <Icon className={`w-8 h-8 ${textColors[color]}`} />
                </div>

                <h3 className="text-2xl font-bold text-gray-800 mb-3">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-auto">
                    {description}
                </p>

                <div className="flex gap-3 mt-8">
                    <button
                        onClick={onViewAll}
                        className={`flex-1 ${buttonBgColors[color]} text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors shadow-lg shadow-black/5`}
                    >
                        View All {title}
                    </button>
                    <button
                        onClick={onAddNew}
                        className="flex-1 bg-white text-gray-700 border border-gray-200 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                        Add New
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

const SelectionPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
            <div className="w-full max-w-6xl relative">
                {/* Header Link */}
                <div className="absolute top-0 right-0 -mt-16">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="flex items-center gap-2 text-orange-600 font-bold hover:text-orange-700 transition-colors text-lg group"
                    >
                        Go Dashboard
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 justify-items-center">
                    <SelectionCard
                        title="Customers"
                        description="Manage profiles, Order History and loyalty Programs."
                        icon={Users}
                        color="blue"
                    />
                    <SelectionCard
                        title="Restaurants"
                        description="Onboard partners, Manage menus, and track Performance."
                        icon={Store}
                        color="orange"
                    />
                    <SelectionCard
                        title="Delivery Partners"
                        description="Oversee fleet, manage shifts, and Monitor earnings."
                        icon={Truck}
                        color="green"
                    />
                </div>
            </div>
        </div>
    );
};

export default SelectionPage;
