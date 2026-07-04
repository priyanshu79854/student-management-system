/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Student } from "../types";
import { X, Mail, Phone, BookOpen, Award, CheckSquare, Hash, UserCheck, Calendar, ShieldCheck } from "lucide-react";

interface StudentDetailsModalProps {
  isOpen: boolean;
  student: Student | null;
  onClose: () => void;
}

export default function StudentDetailsModal({ isOpen, student, onClose }: StudentDetailsModalProps) {
  if (!isOpen || !student) return null;

  // Determine attendance evaluation
  const getAttendanceStatus = (val: number) => {
    if (val >= 90) return { label: "Excellent Attendance", color: "text-emerald-700 bg-emerald-50 border-emerald-100" };
    if (val >= 75) return { label: "Good Attendance", color: "text-blue-700 bg-blue-50 border-blue-100" };
    return { label: "Low Attendance (Warning)", color: "text-amber-700 bg-amber-50 border-amber-100" };
  };

  // Determine grade evaluation
  const getGradeStatus = (val: number) => {
    if (val >= 90) return { label: "A+ / Outstanding", color: "text-indigo-700 bg-indigo-50 border-indigo-100" };
    if (val >= 80) return { label: "A / Excellent", color: "text-blue-700 bg-blue-50 border-blue-100" };
    if (val >= 70) return { label: "B / Above Average", color: "text-sky-700 bg-sky-50 border-sky-100" };
    if (val >= 50) return { label: "C / Satisfactory", color: "text-yellow-700 bg-yellow-50 border-yellow-100" };
    return { label: "Needs Improvement", color: "text-rose-700 bg-rose-50 border-rose-100" };
  };

  const attStatus = getAttendanceStatus(student.attendance);
  const gradeStatus = getGradeStatus(student.marks);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/45 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      {/* Modal Card */}
      <div 
        id="student-details-modal"
        className="relative bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-xl w-full overflow-hidden z-10 transition-all duration-300"
      >
        {/* Banner with Accent Gradient */}
        <div className="h-32 bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Info Overlay Frame */}
        <div className="px-6 pb-6 relative">
          {/* Centered Avatar */}
          <div className="flex justify-between items-end -mt-16 mb-5">
            <img 
              src={student.profileImage} 
              alt={student.name}
              referrerPolicy="no-referrer"
              className="w-28 h-28 rounded-2xl object-cover border-4 border-white shadow-md bg-white"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(student.name)}`;
              }}
            />
            <div className="space-y-1 text-right">
              <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${attStatus.color}`}>
                <UserCheck className="w-3 h-3 mr-1" />
                {student.attendance >= 75 ? "Active & Compliant" : "Attendance Shortage"}
              </span>
            </div>
          </div>

          {/* Student Header */}
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">{student.name}</h2>
            <p className="text-sm font-semibold text-blue-600 flex items-center">
              <BookOpen className="w-4 h-4 mr-1.5" />
              {student.course}
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mt-6">
            {/* Attendance Overview */}
            <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
                <span className="flex items-center">
                  <CheckSquare className="w-4 h-4 mr-1.5 text-blue-500" /> Attendance
                </span>
                <span className="text-slate-700 font-bold">{student.attendance}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-blue-600 rounded-full`} 
                  style={{ width: `${student.attendance}%` }}
                />
              </div>
              <p className={`text-[10px] font-bold uppercase tracking-wider text-center ${attStatus.color.split(" ")[0]}`}>
                {attStatus.label}
              </p>
            </div>

            {/* Academic Evaluation */}
            <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
                <span className="flex items-center">
                  <Award className="w-4 h-4 mr-1.5 text-indigo-500" /> Academic Performance
                </span>
                <span className="text-slate-700 font-bold">{student.marks}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-indigo-600 rounded-full`} 
                  style={{ width: `${student.marks}%` }}
                />
              </div>
              <p className={`text-[10px] font-bold uppercase tracking-wider text-center ${gradeStatus.color.split(" ")[0]}`}>
                {gradeStatus.label}
              </p>
            </div>
          </div>

          {/* Contact & Administration Details */}
          <div className="mt-6 border-t border-slate-100 pt-5 space-y-3.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Student Information & Record Details
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {/* Roll Number Card */}
              <div className="flex items-center space-x-3 p-3 bg-slate-50/50 rounded-xl border border-slate-100">
                <Hash className="w-5 h-5 text-slate-400 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Roll Number</p>
                  <p className="text-sm font-semibold text-slate-700 truncate">{student.rollNumber}</p>
                </div>
              </div>

              {/* Email Card */}
              <div className="flex items-center space-x-3 p-3 bg-slate-50/50 rounded-xl border border-slate-100">
                <Mail className="w-5 h-5 text-slate-400 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Email Address</p>
                  <a href={`mailto:${student.email}`} className="text-sm font-semibold text-slate-700 hover:text-blue-600 hover:underline truncate block">
                    {student.email}
                  </a>
                </div>
              </div>

              {/* Phone Card */}
              <div className="flex items-center space-x-3 p-3 bg-slate-50/50 rounded-xl border border-slate-100">
                <Phone className="w-5 h-5 text-slate-400 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Phone Number</p>
                  <p className="text-sm font-semibold text-slate-700 truncate">{student.phone}</p>
                </div>
              </div>

              {/* Academic Year/Enrollment */}
              <div className="flex items-center space-x-3 p-3 bg-slate-50/50 rounded-xl border border-slate-100">
                <Calendar className="w-5 h-5 text-slate-400 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Term / Enrollment</p>
                  <p className="text-sm font-semibold text-slate-700 truncate">Fall Semester 2026</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer controls */}
          <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm rounded-xl transition-all cursor-pointer"
            >
              Close Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
