import { motion } from 'framer-motion';
import LayoutLandingPage from '../components/LayoutLandingPage';

const AboutUs = () => {
    return (
        <LayoutLandingPage>
            <motion.div
                className="min-h-screen bg-white flex flex-col items-center justify-center px-6 sm:px-10 lg:px-20 text-center"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                {/* Heading */}
                <motion.h1
                    className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6 leading-tight"
                    initial={{ y: -30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.7 }}
                >
                    About <span className="text-purple-600">Money Manager</span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    className="max-w-2xl text-gray-600 mb-10 text-lg sm:text-xl leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    Money Manager helps you gain control over your finances. Our
                    goal is to provide you with smart tools to manage income,
                    expenses, and savings with ease — so you can focus on what
                    truly matters.
                </motion.p>

                {/* Stats / Mission */}
                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl w-full"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8, duration: 0.7 }}
                >
                    <div className="p-6 bg-purple-50 rounded-xl shadow-sm hover:shadow-md transition">
                        <h3 className="text-2xl font-semibold text-purple-700 mb-2">
                            Our Mission
                        </h3>
                        <p className="text-gray-600">
                            Empower individuals to make informed financial
                            decisions and develop better spending habits.
                        </p>
                    </div>

                    <div className="p-6 bg-purple-50 rounded-xl shadow-sm hover:shadow-md transition">
                        <h3 className="text-2xl font-semibold text-purple-700 mb-2">
                            Our Vision
                        </h3>
                        <p className="text-gray-600">
                            To make personal finance simple, accessible, and
                            meaningful for everyone.
                        </p>
                    </div>

                    <div className="p-6 bg-purple-50 rounded-xl shadow-sm hover:shadow-md transition">
                        <h3 className="text-2xl font-semibold text-purple-700 mb-2">
                            Our Values
                        </h3>
                        <p className="text-gray-600">
                            Transparency, simplicity, and innovation drive
                            everything we do.
                        </p>
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.div
                    className="mt-12 flex flex-col sm:flex-row items-center gap-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                >
                    <a
                        href="/contact"
                        className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                    >
                        Contact Us
                    </a>
                    <a
                        href="/"
                        className="border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold py-3 px-6 rounded-lg transition-colors"
                    >
                        Back to Home
                    </a>
                </motion.div>
            </motion.div>
        </LayoutLandingPage>
    );
};

export default AboutUs;
