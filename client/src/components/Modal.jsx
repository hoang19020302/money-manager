import { X } from "lucide-react";

const Modal = ({isOpen, onClose, children, title}) => {
    if (!isOpen) return null;
    return ( 
        <div>
            <div className="fix inset-0 z-50 flex items-center justify-center w-full h-full overflow-hidden bg-black/40 backdrop-blur-sm">
                <div className="relative w-full max-w-2xl max-h-[90vh] p-4">
                    <div className="relative bg-white rounded-xl shadow-2xl border border-gray-100">
                        <div className="flex items-center justify-between p-5 md:p6 border-b border-gray-100 rounded-t-xl">
                            <h3 className="text-xl font-semibold text-gray-800">
                                {title}
                            </h3>
                            <button className="text-gray-600 hover:text-gray-900">
                                <X className="w-6 h-6 text-gray-600" onClick={onClose} />
                            </button>
                        </div>
                    </div>
                    <div className="p-5 md:p-6">{children}</div>
                    <div className="flex items-center justify-end p-5 md:p-6 border-t border-gray-100 rounded-b-xl">
                        <button className="px-4 py-2 font-medium text-white bg-gray-800 rounded-md" onClick={onClose}>Close</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
 
export default Modal;