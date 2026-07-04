/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { GraduationCap, Plus, Search, HelpCircle, X } from "lucide-react";

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onAddClick: () => void;
}

export default function Header({ searchQuery, setSearchQuery, onAddClick }: HeaderProps) {
  return (
    <header className="bg-white border-b border-slate-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Logo and Brand Title */}
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 text-white p-2.5 rounded-xl shadow-xs flex items-center justify-center">
              <GraduationCap className="w-6 h-6 stroke-[2]" />
            </div>
            <div>
              <h1 id="brand-title" className="text-xl font-extrabold text-slate-800 tracking-tight leading-none">
                Aura Academy
              </h1>
              <p className="text-xs font-semibold text-blue-600 mt-1 uppercase tracking-wider">
                Student Management System
              </p>
            </div>
          </div>

          {/* Action and Search Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 md:max-w-xl w-full md:justify-end">
            {/* Search Input Box */}
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search students by name, roll, course..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-9 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all placeholder:text-slate-400 text-slate-700 bg-slate-50/50"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Registration CTA */}
            <button
              id="add-student-btn"
              onClick={onAddClick}
              className="inline-flex items-center justify-center px-4.5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-xl shadow-sm hover:shadow-md hover:scale-[1.01] active:scale-95 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 mr-2 stroke-[2.5]" />
              Add Student
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
