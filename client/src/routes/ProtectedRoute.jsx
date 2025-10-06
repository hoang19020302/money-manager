import { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { Loader } from "lucide-react";

const ProtectedRoute = ({ children }) => {
  const { user, loadingUser } = useContext(AppContext);
  const location = useLocation();

  // 🔹 Nếu vẫn đang fetch user → hiển thị loader
  if (loadingUser) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-600">
        <Loader className="animate-spin text-3xl" />
      </div>
    );
  }

  // 🔹 Nếu không có user → chuyển hướng về login (giữ lại location để redirect sau)
  // if (!user) {
  //   return <Navigate to="/login" replace state={{ from: location }} />;
  // }

  // 🔹 Nếu user hợp lệ → render nội dung con
  return children;
};

export default ProtectedRoute;
