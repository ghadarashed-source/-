
import React, { useRef } from 'react';
import { UploadIcon } from './icons';

interface LogoUploaderProps {
  onLogoUploaded: (logoUrl: string) => void;
}

const LogoUploader: React.FC<LogoUploaderProps> = ({ onLogoUploaded }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onLogoUploaded(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 transition-opacity duration-300">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 text-center max-w-sm w-full mx-4 transform transition-all duration-300 scale-95 hover:scale-100">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">مرحباً بك</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          لبدء تجربتك مع وكيل السيرة النبوية، يرجى تحميل صورة لتكون شعارًا للوكيل.
        </p>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/*"
        />
        <button
          onClick={handleClick}
          className="w-full bg-teal-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-teal-500 focus:ring-opacity-50 transition-transform transform hover:scale-105 duration-300 flex items-center justify-center"
        >
          <UploadIcon className="w-6 h-6 ml-2" />
          <span>اختر صورة الشعار</span>
        </button>
      </div>
    </div>
  );
};

export default LogoUploader;
