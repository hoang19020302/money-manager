import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { assets } from "../assets/assets.js";
import LayoutLandingPage from "../components/LayoutLandingPage.jsx";

const LandingPage = () => {
  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem("token");

  const handleStart = () => {
    if (isAuthenticated) {
      navigate("/dashboard");
    } else {
      navigate("/signup");
    }
  };

  return (
    <LayoutLandingPage>
      {/* Hero Section */}
      <motion.section
        className="flex flex-col items-center justify-center text-center py-24 px-4 bg-white flex-grow overflow-hidden"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Title */}
        <motion.h1
          className="text-5xl font-extrabold text-gray-900 mb-6 leading-tight"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Take Control of Your{" "}
          <motion.span
            className="text-purple-600 inline-block"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "loop",
            }}
          >
            Finances
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg text-gray-600 mb-8 max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Your foundation for secure, intelligent financial management.
          Effortlessly track your income and expenses to achieve your financial
          goals.
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex flex-wrap gap-4 justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <motion.button
            onClick={handleStart}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-md text-lg font-semibold transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Tracking for Free
          </motion.button>

          <motion.button
            onClick={() => navigate("/about")}
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-3 rounded-md text-lg font-semibold flex items-center gap-2 transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Learn More <ArrowRight size={18} />
          </motion.button>
        </motion.div>

        {/* Hero Images */}
        <motion.img
          src={assets.heroIllustrationOne}
          alt="Finance control"
          className="mt-10 w-full max-w-3xl mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        />

        <motion.img
          src={assets.heroIllustrationTwo}
          alt="Finance control"
          className="mt-10 w-full max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        />
      </motion.section>
    </LayoutLandingPage>
  );
};

export default LandingPage;
