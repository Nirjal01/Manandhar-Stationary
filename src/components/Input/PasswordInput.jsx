import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react'; // Importing eye icons (install lucide-react if needed)

const PasswordInput = ({ value, setChange, placeholder }) => {
  const [isShowPassword, setIsShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setIsShowPassword(!isShowPassword);
  };

  return (
    <div className="flex items-center bg-transparent border-[1.5px] px-5 rounded mb-3 relative">
      <input
        type={isShowPassword ? 'text' : 'password'}
        value={value}
        onChange={(e) => setChange(e.target.value)}
        placeholder={placeholder || 'Password'}
        className="py-2 px-3 w-full bg-transparent outline-none"
      />
      <button
        type="button"
        onClick={toggleShowPassword}
        className="absolute right-3 text-gray-500"
      >
        {isShowPassword ? <EyeOff size={20} /> : <Eye size={20} />}
      </button>
    </div>
  );
};

export default PasswordInput;
