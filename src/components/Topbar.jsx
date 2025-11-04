import React from 'react';
import { SearchIcon, BellIcon, UserCircleIcon } from './Icons';

export default function Topbar() {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-4 md:px-8">
      <div className="text-lg font-medium hidden md:block">Dashboard</div>
      <div className="flex-1 flex justify-center">
        <div className="relative w-full max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-100 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Rechercher..."
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 hover:bg-gray-200 transition-colors" aria-label="notifications">
          <BellIcon className="w-4 h-4 text-gray-600" />
        </button>
        <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
          <UserCircleIcon className="w-5 h-5 text-gray-600" />
        </div>
      </div>
    </header>
  )
}
