import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import LayoutLandingPage from '../components/LayoutLandingPage';

const ContactUs = () => {
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);
    const text = 'Say Hello';

    const form = useRef();

    const sendEmail = async (e) => {
        e.preventDefault();
        setError(false);
        setSuccess(false);
        setLoading(true);
        form.current.date.value = new Date().toLocaleString();
        try {
            await emailjs.sendForm(
                import.meta.env.VITE_PUBLIC_SERVICE_ID,
                import.meta.env.VITE_PUBLIC_TEMPLATE_ID,
                form.current,
                import.meta.env.VITE_PUBLIC_PUBLIC_KEY,
            );
            setSuccess(true);
            form.current.reset();
        } catch {
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <LayoutLandingPage>
            <motion.div
                className="h-full"
                initial={{ y: '-200vh' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1 }}
            >
                <div className="h-full flex flex-col lg:flex-row px-4 sm:px-8 md:px-12 lg:px-20 xl:px-48">
                    {/* TEXT CONTAINER */}
                    <div className="h-1/2 lg:h-full lg:w-1/2 flex items-center justify-center text-6xl">
                        <div>
                            {text.split('').map((letter, index) => (
                                <motion.span
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{
                                        opacity: [0, 1, 0],
                                        y: [10, 0, 10],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        delay: index * 0.1,
                                    }}
                                >
                                    {letter}
                                </motion.span>
                            ))}
                            😊
                        </div>
                    </div>
                    {/* FORM CONTAINER */}
                    <form
                        onSubmit={sendEmail}
                        ref={form}
                        className="h-1/2 lg:h-full lg:w-1/2 bg-white shadow-lg rounded-2xl text-lg flex flex-col gap-6 justify-center px-10 py-12 border border-gray-100"
                    >
                        <span>Dear You Dev,</span>
                        <textarea
                            rows={6}
                            className="bg-transparent border-b-2 border-b-black outline-none resize-none"
                            name="user_message"
                        />
                        <span>My mail address is:</span>
                        <input
                            name="user_email"
                            type="text"
                            className="bg-transparent border-b-2 border-b-black outline-none"
                        />
                        <input type="hidden" name="date" />
                        <span>Regards</span>
                        <button
                            type="submit"
                            disabled={loading}
                            className={`bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold py-3 transition-colors duration-300 ${
                                loading ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                        >
                            {loading ? 'Sending...' : 'Send'}
                        </button>
                        {success && (
                            <span className="text-green-600 font-semibold">
                                Your message has been sent successfully!
                            </span>
                        )}
                        {error && (
                            <span className="text-red-600 font-semibold">
                                Something went wrong!
                            </span>
                        )}
                    </form>
                </div>
            </motion.div>
        </LayoutLandingPage>
    );
};

export default ContactUs;
