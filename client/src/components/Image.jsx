import { IKImage } from 'imagekitio-react';
const Image = ({ path, alt, className, w, h }) => {
    return (
        <IKImage
            urlEndpoint={import.meta.env.VITE_IMAGEKIT_URL_ENDPOINT}
            transformation={[{ width: w, height: h, quality: 80 }]}
            path={path || '/default-image.png'}
            alt={alt}
            className={className}
            loading="lazy"
            lqip={{ active: true, quality: 20 }}
            sizes="(max-width: 768px) 100vw, 50vw"
            onError={(e) => (e.target.src = '/fallback-image.png')}
        />
    );
};

export default Image;
