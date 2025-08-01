'use client';

import useCustomizerStore from '@/store/useCustomizerStore';
import { useRef } from 'react';

export default function CustomizerPanel() {
  const { setLogo, setName, setNumber, logo, name, number } = useCustomizerStore();
  const fileInputRef = useRef();

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setLogo(reader.result); // base64 string
      console.log('Logo uploaded successfully!');
      alert('Logo uploaded successfully!');
    };
    reader.readAsDataURL(file);
  };

  const handleSelectBuiltIn = (src) => {
    setLogo(src);
    console.log('Logo selected successfully!');
    alert('Logo selected successfully!');
  };

  return (
    <div className="h-full flex flex-col p-4 bg-white rounded-lg shadow-md justify-between text-gray-700 space-y-4">
      <h2 className="text-lg font-semibold text-center">Customize Your Shirt</h2>

      {/* Logo Selection */}
      <div className="flex flex-col justify-between gap-2">
        <label className="block text-sm font-bold mb-1">Pick a Logo</label>
        <div className="flex gap-2 mb-2">
          <img
            src="/assets/CUlogo_noBG.png"
            alt="Logo 1"
            onClick={() => handleSelectBuiltIn('/assets/CUlogo_noBG.png')}
            className={`w-12 h-12 object-contain cursor-pointer border-2 rounded ${
              logo === '/assets/CUlogo_noBG.png' ? 'border-indigo-500' : 'border-gray-300'
            }`}
          />
          <img
            src="/assets/nacos_noBG.png"
            alt="Logo 2"
            onClick={() => handleSelectBuiltIn('/assets/nacos_noBG.png')}
            className={`w-12 h-12 object-contain cursor-pointer border-2 rounded ${
              logo === '/assets/nacos_noBG.png' ? 'border-indigo-500' : 'border-gray-300'
            }`}
          />
        </div>

        <label className="block text-sm font-bold mb-1">Upload a Logo</label>
        <div>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 cursor-pointer"
          >
          Upload Logo
          </button>
          <input 
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleLogoUpload}
            className="hidden"
          />
        </div>
      </div>

      {/* Name Input */}
      <div>
        <label className="block text-sm font-bold">Name</label>
        <input 
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full border rounded px-2 py-1"
          placeholder="Enter name"
        />
      </div>

      {/* Number Input */}
      <div>
        <label className="block text-sm font-bold">Number</label>
        <input 
          type="text"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          className="mt-1 w-full border rounded px-2 py-1"
          placeholder="Enter number"
        />
      </div>
    </div>
  );
}
