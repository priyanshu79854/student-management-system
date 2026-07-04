/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Student } from "../types";
import { X, User, Hash, BookOpen, Mail, Phone, CheckSquare, Award, AlertCircle, Image as ImageIcon } from "lucide-react";

interface StudentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Omit<Student, "id"> & { id?: string }) => Promise<boolean>;
  student?: Student | null; // If present, we are in Edit mode
}

const COURSES = [
  "Computer Science",
  "Electrical Engineering",
  "Business Administration",
  "Data Science",
  "Mechanical Engineering",
  "Civil Engineering",
  "Information Technology",
];

export default function StudentDialog({ isOpen, onClose, onSave, student }: StudentDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    rollNumber: "",
    course: "",
    email: "",
    phone: "",
    attendance: 85,
    marks: 80,
    profileImage: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");

  // Sync with student prop when in edit mode
  useEffect(() => {
    if (student) {
      setFormData({
        name: student.name,
        rollNumber: student.rollNumber,
        course: student.course,
        email: student.email,
        phone: student.phone,
        attendance: student.attendance,
        marks: student.marks,
        profileImage: student.profileImage || "",
      });
      setErrors({});
      setApiError("");
    } else {
      setFormData({
        name: "",
        rollNumber: "",
        course: COURSES[0],
        email: "",
        phone: "",
        attendance: 90,
        marks: 85,
        profileImage: "",
      });
      setErrors({});
      setApiError("");
    }
  }, [student, isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.rollNumber.trim()) newErrors.rollNumber = "Roll number is required";
    if (!formData.course.trim()) newErrors.course = "Course selection is required";
    
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (formData.attendance < 0 || formData.attendance > 100) {
      newErrors.attendance = "Attendance must be between 0 and 100";
    }
    if (formData.marks < 0 || formData.marks > 100) {
      newErrors.marks = "Marks must be between 0 and 100";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "attendance" || name === "marks" ? Math.min(100, Math.max(0, Number(value) || 0)) : value,
    }));
    // Clear field-specific error
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setApiError("");

    try {
      const payload = {
        ...formData,
        id: student?.id, // include ID if editing
      };

      const success = await onSave(payload);
      if (success) {
        onClose();
      }
    } catch (err: any) {
      setApiError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity" 
        onClick={onClose} 
      />

      {/* Dialog Panel */}
      <div 
        id="student-dialog"
        className="relative bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-2xl w-full max-h-[90vh] overflow-y-auto flex flex-col z-10 transition-transform duration-300 scale-100"
      >
        {/* Header */}
        <div className="px-6 py-5 bg-slate-50 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {student ? "Edit Student Record" : "Add New Student"}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {student ? "Modify the fields below to update the student profile." : "Fill out the fields to register a new student to the platform."}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 flex-1">
          {apiError && (
            <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-start text-rose-700 text-sm">
              <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
              <span>{apiError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Student Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 flex items-center">
                <User className="w-3.5 h-3.5 mr-1.5 text-blue-500" /> Full Name <span className="text-rose-500 ml-0.5">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Priyanshu Yadav"
                className={`w-full px-3.5 py-2 border rounded-xl text-sm focus:outline-hidden focus:ring-2 transition-all ${
                  errors.name ? "border-rose-300 focus:ring-rose-100" : "border-slate-200 focus:ring-blue-100 focus:border-blue-500"
                }`}
              />
              {errors.name && <p className="text-xs text-rose-500 font-medium">{errors.name}</p>}
            </div>

            {/* Roll Number */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 flex items-center">
                <Hash className="w-3.5 h-3.5 mr-1.5 text-blue-500" /> Roll Number <span className="text-rose-500 ml-0.5">*</span>
              </label>
              <input
                type="text"
                name="rollNumber"
                value={formData.rollNumber}
                onChange={handleChange}
                placeholder="e.g. CS2026-045"
                disabled={!!student} // prevent roll number modification if editing, or let them edit but warn
                className={`w-full px-3.5 py-2 border rounded-xl text-sm focus:outline-hidden focus:ring-2 transition-all ${
                  student ? "bg-slate-50 text-slate-500 cursor-not-allowed border-slate-200" :
                  errors.rollNumber ? "border-rose-300 focus:ring-rose-100" : "border-slate-200 focus:ring-blue-100 focus:border-blue-500"
                }`}
              />
              {errors.rollNumber && <p className="text-xs text-rose-500 font-medium">{errors.rollNumber}</p>}
            </div>

            {/* Course Dropdown */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 flex items-center">
                <BookOpen className="w-3.5 h-3.5 mr-1.5 text-blue-500" /> Select Course <span className="text-rose-500 ml-0.5">*</span>
              </label>
              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:border-blue-500 bg-white transition-all"
              >
                {COURSES.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>
              {errors.course && <p className="text-xs text-rose-500 font-medium">{errors.course}</p>}
            </div>

            {/* Email Address */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 flex items-center">
                <Mail className="w-3.5 h-3.5 mr-1.5 text-blue-500" /> Email Address <span className="text-rose-500 ml-0.5">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. student@university.edu"
                className={`w-full px-3.5 py-2 border rounded-xl text-sm focus:outline-hidden focus:ring-2 transition-all ${
                  errors.email ? "border-rose-300 focus:ring-rose-100" : "border-slate-200 focus:ring-blue-100 focus:border-blue-500"
                }`}
              />
              {errors.email && <p className="text-xs text-rose-500 font-medium">{errors.email}</p>}
            </div>

            {/* Phone Number */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 flex items-center">
                <Phone className="w-3.5 h-3.5 mr-1.5 text-blue-500" /> Phone Number
              </label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. +1 (555) 123-4567"
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all"
              />
            </div>

            {/* Profile Image URL */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 flex items-center">
                <ImageIcon className="w-3.5 h-3.5 mr-1.5 text-blue-500" /> Profile Image URL
              </label>
              <input
                type="url"
                name="profileImage"
                value={formData.profileImage}
                onChange={handleChange}
                placeholder="Leave blank for automatic placeholder"
                className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-100 focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-slate-50">
            {/* Attendance Percentage */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-slate-600 flex items-center">
                  <CheckSquare className="w-3.5 h-3.5 mr-1.5 text-blue-500" /> Attendance (%)
                </label>
                <span className="text-xs font-bold text-slate-500">{formData.attendance}%</span>
              </div>
              <input
                type="range"
                name="attendance"
                min="0"
                max="100"
                value={formData.attendance}
                onChange={handleChange}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold px-0.5">
                <span>0% (Critical)</span>
                <span>75% (Min Req.)</span>
                <span>100%</span>
              </div>
              {errors.attendance && <p className="text-xs text-rose-500 font-medium">{errors.attendance}</p>}
            </div>

            {/* Marks Percentage */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-slate-600 flex items-center">
                  <Award className="w-3.5 h-3.5 mr-1.5 text-blue-500" /> Average Marks / GPA (%)
                </label>
                <span className="text-xs font-bold text-slate-500">{formData.marks}%</span>
              </div>
              <input
                type="range"
                name="marks"
                min="0"
                max="100"
                value={formData.marks}
                onChange={handleChange}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-semibold px-0.5">
                <span>0%</span>
                <span>50% (Passing)</span>
                <span>100%</span>
              </div>
              {errors.marks && <p className="text-xs text-rose-500 font-medium">{errors.marks}</p>}
            </div>
          </div>

          {/* Avatar Preview */}
          {formData.profileImage && (
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center space-x-3.5">
              <div className="flex-shrink-0">
                <img 
                  src={formData.profileImage} 
                  alt="Avatar preview" 
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-lg object-cover border border-slate-200"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80";
                  }}
                />
              </div>
              <div className="text-xs">
                <p className="font-semibold text-slate-700">Image Avatar Preview</p>
                <p className="text-slate-400 text-[10px] truncate max-w-sm">{formData.profileImage}</p>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end space-x-3 sticky bottom-0 bg-white">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 border border-slate-200 rounded-xl transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 rounded-xl transition-all shadow-sm flex items-center justify-center cursor-pointer"
            >
              {isSubmitting ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
              ) : null}
              {student ? "Save Changes" : "Register Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
