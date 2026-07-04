/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Student } from "../types";
import { Mail, Phone, BookOpen, Award, CheckCircle2, Edit2, Trash2, Eye } from "lucide-react";

interface StudentCardProps {
  key?: string | number;
  student: Student;
  onEdit: (student: Student) => void;
  onDelete: (id: string) => void | Promise<void>;
  onView: (student: Student) => void;
}

export default function StudentCard({ student, onEdit, onDelete, onView }: StudentCardProps) {
  // Determine score color ranges for attendance and marks
  const getAttendanceColor = (val: number) => {
    if (val >= 90) return "text-emerald-600 bg-emerald-50 border-emerald-100";
    if (val >= 75) return "text-blue-600 bg-blue-50 border-blue-100";
    return "text-amber-600 bg-amber-50 border-amber-100";
  };

  const getMarksColor = (val: number) => {
    if (val >= 85) return "text-indigo-600 bg-indigo-50 border-indigo-100";
    if (val >= 60) return "text-blue-600 bg-blue-50 border-blue-100";
    return "text-rose-600 bg-rose-50 border-rose-100";
  };

  const getProgressBarColor = (val: number) => {
    if (val >= 85) return "bg-blue-600";
    if (val >= 70) return "bg-blue-500";
    return "bg-amber-500";
  };

  return (
    <div 
      id={`student-card-${student.id}`} 
      className="group bg-white rounded-2xl border border-slate-100 shadow-xs hover:shadow-xl hover:-translate-y-1 hover:border-blue-100 transition-all duration-300 flex flex-col justify-between overflow-hidden"
    >
      {/* Upper Accent Area */}
      <div className="h-2 bg-gradient-to-r from-blue-400 to-blue-600" />

      {/* Main Body */}
      <div className="p-6">
        <div className="flex items-start space-x-4">
          {/* Avatar with Ring */}
          <div className="relative flex-shrink-0">
            <img 
              src={student.profileImage} 
              alt={student.name}
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-xl object-cover border-2 border-slate-100 group-hover:border-blue-300 transition-all duration-300"
              onError={(e) => {
                // Fallback icon if image fails to load
                (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(student.name)}`;
              }}
            />
            <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[9px] font-bold text-white ring-2 ring-white" title="Active Enrollment">
              ✓
            </span>
          </div>

          {/* Student Identifiers */}
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-slate-800 truncate group-hover:text-blue-600 transition-colors duration-200" title={student.name}>
              {student.name}
            </h3>
            <span className="inline-flex items-center px-2.5 py-0.5 mt-1 rounded-md text-xs font-semibold bg-slate-50 text-slate-500 border border-slate-200">
              Roll: {student.rollNumber}
            </span>
            <div className="flex items-center text-slate-500 text-xs mt-2 font-medium">
              <BookOpen className="w-3.5 h-3.5 mr-1 text-blue-500" />
              <span className="truncate">{student.course}</span>
            </div>
          </div>
        </div>

        {/* Info Rows */}
        <div className="mt-5 space-y-2.5 border-t border-b border-slate-50 py-4">
          <div className="flex items-center text-xs text-slate-600">
            <Mail className="w-4 h-4 mr-2.5 text-slate-400 flex-shrink-0" />
            <a href={`mailto:${student.email}`} className="truncate hover:underline hover:text-blue-600">
              {student.email}
            </a>
          </div>
          <div className="flex items-center text-xs text-slate-600">
            <Phone className="w-4 h-4 mr-2.5 text-slate-400 flex-shrink-0" />
            <span className="truncate">{student.phone}</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          {/* Attendance Stat */}
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Attendance</span>
              <span className={`text-xs font-bold px-1.5 py-0.5 rounded border ${getAttendanceColor(student.attendance)}`}>
                {student.attendance}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className={`h-full ${getProgressBarColor(student.attendance)} transition-all duration-500`} 
                style={{ width: `${student.attendance}%` }}
              />
            </div>
          </div>

          {/* Marks Stat */}
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">GPA / Marks</span>
              <span className={`text-xs font-bold px-1.5 py-0.5 rounded border ${getMarksColor(student.marks)}`}>
                {student.marks}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className={`h-full ${getProgressBarColor(student.marks)} transition-all duration-500`} 
                style={{ width: `${student.marks}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Actions Bar */}
      <div className="px-6 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2">
        <button 
          id={`view-btn-${student.id}`}
          onClick={() => onView(student)}
          className="inline-flex items-center px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200/50 rounded-lg transition-colors cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5 mr-1" />
          View Profile
        </button>

        <div className="flex items-center space-x-1">
          <button 
            id={`edit-btn-${student.id}`}
            onClick={() => onEdit(student)}
            title="Edit Student Info"
            className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button 
            id={`delete-btn-${student.id}`}
            onClick={() => onDelete(student.id)}
            title="Delete Student Record"
            className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
