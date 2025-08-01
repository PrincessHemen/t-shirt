// src/app/page.jsx
'use client';

import TShirtViewer from '../app/components/TShirtViewer'
import CustomizerPanel from '../app/components/CustomizerPanel'
import useCustomizerStore from '@/store/useCustomizerStore';

export default function HomePage() {

  const { logo, name, number } = useCustomizerStore();

  return (
    <main className="flex flex-col md:flex-row min-h-screen p-6 bg-gray-100 gap-6">
      {/* 3D Viewer */}
      <div className="flex-1 h-[600px] bg-white rounded-lg shadow-md">
        <TShirtViewer logo={logo} name={name} number={number} />
      </div>

      {/* Control Panel */}
      <div className="w-full md:w-[300px]">
        <CustomizerPanel/>
      </div>
    </main>
  );
}
