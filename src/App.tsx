/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Student, DashboardStats, ApiResponse } from "./types";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import StudentCard from "./components/StudentCard";
import StudentDialog from "./components/StudentDialog";
import StudentDetailsModal from "./components/StudentDetailsModal";
import { Users, CheckCircle2, Award, ArrowUpDown, Filter, HelpCircle, Loader2, Sparkles } from "lucide-react";

export default function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    totalStudents: 0,
    averageAttendance: 0,
    averageMarks: 0,
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("All");
  const [sortBy, setSortBy] = useState<"name" | "attendance" | "marks" | "rollNumber">("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Modals state
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentEditStudent, setCurrentEditStudent] = useState<Student | null>(null);

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [currentViewStudent, setCurrentViewStudent] = useState<Student | null>(null);

  // Sync / fetch students and statistics
  const fetchData = async (search: string = "") => {
    setLoading(true);
    setError("");
    try {
      const searchParam = search ? `?search=${encodeURIComponent(search)}` : "";
      
      // Parallel fetch for stats and student records
      const [studentsRes, statsRes] = await Promise.all([
        fetch(`/api/students${searchParam}`),
        fetch("/api/stats")
      ]);

      if (!studentsRes.ok || !statsRes.ok) {
        throw new Error("Failed to fetch data from server");
      }

      const studentsData: ApiResponse<Student[]> = await studentsRes.json();
      const statsData: ApiResponse<DashboardStats> = await statsRes.json();

      if (studentsData.success && studentsData.data) {
        setStudents(studentsData.data);
      } else {
        throw new Error(studentsData.error || "Failed to load student list");
      }

      if (statsData.success && statsData.data) {
        setStats(statsData.data);
      }
    } catch (err: any) {
      setError(err.message || "An error occurred while connecting to the backend service.");
    } finally {
      setLoading(false);
    }
  };

  // Debounced/Triggered search fetching
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchData(searchQuery);
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  // Handle Create or Update Student
  const handleSaveStudent = async (data: Omit<Student, "id"> & { id?: string }): Promise<boolean> => {
    try {
      const isEdit = !!data.id;
      const url = isEdit ? `/api/students/${data.id}` : "/api/students";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result: ApiResponse<Student> = await res.json();
      
      if (!res.ok || !result.success) {
        throw new Error(result.error || `Failed to ${isEdit ? "update" : "register"} student.`);
      }

      // Re-fetch entire set and stats to keep totals synchronized
      await fetchData(searchQuery);
      return true;
    } catch (err: any) {
      throw err; // Propagate up to dialog form handler
    }
  };

  // Handle Delete Student
  const handleDeleteStudent = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this student record? This action cannot be undone.")) {
      return;
    }

    try {
      const res = await fetch(`/api/students/${id}`, {
        method: "DELETE",
      });

      const result: ApiResponse<Student> = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.error || "Failed to delete student record");
      }

      // Refresh data
      await fetchData(searchQuery);
    } catch (err: any) {
      alert(err.message || "Could not delete student. Please try again.");
    }
  };

  const handleEditClick = (student: Student) => {
    setCurrentEditStudent(student);
    setIsDialogOpen(true);
  };

  const handleViewClick = (student: Student) => {
    setCurrentViewStudent(student);
    setIsDetailsOpen(true);
  };

  const handleAddClick = () => {
    setCurrentEditStudent(null);
    setIsDialogOpen(true);
  };

  // Course distinct filtering list
  const allCourses = ["All", ...Array.from(new Set(students.map((s) => s.course)))];

  // Client-side filtering and sorting for rich user control
  const processedStudents = students
    .filter((s) => selectedCourse === "All" || s.course === selectedCourse)
    .sort((a, b) => {
      let comparison = 0;
      if (sortBy === "name") {
        comparison = a.name.localeCompare(b.name);
      } else if (sortBy === "rollNumber") {
        comparison = a.rollNumber.localeCompare(b.rollNumber);
      } else if (sortBy === "attendance") {
        comparison = a.attendance - b.attendance;
      } else if (sortBy === "marks") {
        comparison = a.marks - b.marks;
      }
      return sortOrder === "asc" ? comparison : -comparison;
    });

  const toggleSort = (field: typeof sortBy) => {
    if (sortBy === field) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col text-slate-600">
      
      {/* Navigation and Top Bar */}
      <Header 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        onAddClick={handleAddClick} 
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Statistics Dashboard Panel */}
        <section id="stats-dashboard" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            title="Total Enrolled"
            value={stats.totalStudents}
            icon={Users}
            description="Active registered students"
            color="blue"
          />
          <StatCard
            title="Avg Attendance"
            value={`${stats.averageAttendance}%`}
            icon={CheckCircle2}
            description="Overall compliance standard"
            color="green"
          />
          <StatCard
            title="Academic Average"
            value={`${stats.averageMarks}%`}
            icon={Award}
            description="Overall performance average"
            color="indigo"
          />
        </section>

        {/* Filters and Controls Area */}
        <section id="filters-area" className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Course filter badges */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-thin">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center whitespace-nowrap mr-1">
              <Filter className="w-3.5 h-3.5 mr-1" /> Class:
            </span>
            {allCourses.map((course) => (
              <button
                key={course}
                onClick={() => setSelectedCourse(course)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                  selectedCourse === course
                    ? "bg-blue-600 text-white border-blue-600 shadow-xs"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {course}
              </button>
            ))}
          </div>

          {/* Sorting controls */}
          <div className="flex items-center space-x-3 self-end md:self-auto">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center">
              <ArrowUpDown className="w-3.5 h-3.5 mr-1" /> Sort By:
            </span>
            
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              {(["name", "attendance", "marks"] as const).map((field) => (
                <button
                  key={field}
                  onClick={() => toggleSort(field)}
                  className={`px-2.5 py-1 rounded-md text-xs font-bold capitalize transition-all cursor-pointer ${
                    sortBy === field
                      ? "bg-white text-blue-600 shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {field === "marks" ? "GPA" : field}
                  {sortBy === field && (
                    <span className="ml-1 text-[10px]">
                      {sortOrder === "asc" ? "▲" : "▼"}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Students Cards Grid / Empty States */}
        <section id="students-grid" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800 tracking-tight flex items-center">
              <Sparkles className="w-4 h-4 text-blue-500 mr-2" />
              Student Profiles 
              <span className="ml-2 text-xs font-semibold bg-blue-50 text-blue-600 border border-blue-100 px-2 py-0.5 rounded-full">
                Showing {processedStudents.length} of {students.length}
              </span>
            </h2>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 space-y-4">
              <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
              <p className="text-sm font-semibold text-slate-400">Loading student directory...</p>
            </div>
          ) : error ? (
            <div className="bg-rose-50 border border-rose-100 rounded-2xl p-6 text-center text-rose-700 max-w-md mx-auto">
              <p className="font-bold mb-2">Error Connecting To System</p>
              <p className="text-sm">{error}</p>
              <button 
                onClick={() => fetchData(searchQuery)}
                className="mt-4 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs rounded-lg transition-all"
              >
                Retry Request
              </button>
            </div>
          ) : processedStudents.length === 0 ? (
            <div className="bg-white border border-slate-150 rounded-2xl p-12 text-center max-w-lg mx-auto shadow-xs">
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">No Student Records Found</h3>
              <p className="text-sm text-slate-400 mt-2">
                {searchQuery 
                  ? "We couldn't find any results matching your search terms. Try adjusting your query or filters."
                  : "Start populating Aura Academy by registering your first student."}
              </p>
              {searchQuery ? (
                <button
                  onClick={() => setSearchQuery("")}
                  className="mt-5 px-4.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-all cursor-pointer"
                >
                  Clear Search Filter
                </button>
              ) : (
                <button
                  onClick={handleAddClick}
                  className="mt-5 px-4.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl transition-all shadow-xs cursor-pointer"
                >
                  Register First Student
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {processedStudents.map((student) => (
                <StudentCard
                  key={student.id}
                  student={student}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteStudent}
                  onView={handleViewClick}
                />
              ))}
            </div>
          )}
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-1.5">
          <p className="text-xs font-semibold text-slate-400">
            Aura Academy © 2026. Designed with professional aesthetics and pixel perfection.
          </p>
          <p className="text-[10px] text-slate-400">
            Secure offline-first persistence with complete backend endpoints.
          </p>
        </div>
      </footer>

      {/* Add / Edit Form Dialog */}
      <StudentDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onSave={handleSaveStudent}
        student={currentEditStudent}
      />

      {/* View Details Profile Card */}
      <StudentDetailsModal
        isOpen={isDetailsOpen}
        student={currentViewStudent}
        onClose={() => {
          setIsDetailsOpen(false);
          setCurrentViewStudent(null);
        }}
      />

    </div>
  );
}
