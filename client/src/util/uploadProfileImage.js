import { API_ENDPOINTS } from "./apiEndpoints";

const uploadProfileImage = async (image) => {
    const formData = new FormData();
    formData.append("file", image);
    formData.append("upload_preset", import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET);
    try {
        const response = await fetch(API_ENDPOINTS.UPLOAD_IMAGE, {
            method: "POST",
            body: formData,
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error("Cloudinary upload failed: " + errorData.error.message);
        }
    
        const data = await response.json();
        console.log("Cloudinary response:", data);
        return data.secure_url;
    } catch (error) {
        console.error("Error uploading profile image:", error);
        throw error;
    }
};

export default uploadProfileImage;