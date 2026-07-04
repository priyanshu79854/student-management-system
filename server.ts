/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { Student } from "./src/types";

// In-memory data store with realistic, premium-looking mock data
let students: Student[] = [
  {
    id: "1",
    name: "Priyanshu Yadav",
    rollNumber: "CS2026-001",
    course: "Computer Science",
    email: "aarav.sharma@university.edu",
    phone: "+1 (555) 234-5678",
    attendance: 94,
    marks: 88,
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "2",
    name: "Sophia Chen",
    rollNumber: "CS2026-042",
    course: "Computer Science",
    email: "sophia.chen@university.edu",
    phone: "+1 (555) 345-6789",
    attendance: 98,
    marks: 95,
    profileImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "3",
    name: "Liam O'Connor",
    rollNumber: "EE2026-015",
    course: "Electrical Engineering",
    email: "liam.oconnor@university.edu",
    phone: "+1 (555) 456-7890",
    attendance: 87,
    marks: 79,
    profileImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "4",
    name: "Elena Rostova",
    rollNumber: "BA2026-089",
    course: "Business Administration",
    email: "elena.rostova@university.edu",
    phone: "+1 (555) 567-8901",
    attendance: 92,
    marks: 84,
    profileImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "5",
    name: "Marcus Vance",
    rollNumber: "DS2026-024",
    course: "Data Science",
    email: "marcus.vance@university.edu",
    phone: "+1 (555) 678-9012",
    attendance: 85,
    marks: 72,
    profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "6",
    name: "Amara Adebayo",
    rollNumber: "ME2026-112",
    course: "Mechanical Engineering",
    email: "amara.adebayo@university.edu",
    phone: "+1 (555) 789-0123",
    attendance: 91,
    marks: 81,
    profileImage: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "7",
    name: "Yuki Tanaka",
    rollNumber: "DS2026-003",
    course: "Data Science",
    email: "yuki.tanaka@university.edu",
    phone: "+1 (555) 890-1234",
    attendance: 96,
    marks: 90,
    profileImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: "8",
    name: "Gabriel Silva",
    rollNumber: "EE2026-008",
    course: "Electrical Engineering",
    email: "gabriel.silva@university.edu",
    phone: "+1 (555) 901-2345",
    attendance: 89,
    marks: 76,
    profileImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80"
  }
];

// Fallback images for generated students who don't have custom ones
const PLACEHOLDER_AVATARS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80"
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parsing middleware
  app.use(express.json());

  // API 1: Get dynamic dashboard statistics
  app.get("/api/stats", (req, res) => {
    try {
      const totalStudents = students.length;
      if (totalStudents === 0) {
        return res.json({
          success: true,
          data: { totalStudents: 0, averageAttendance: 0, averageMarks: 0 }
        });
      }

      const totalAttendance = students.reduce((sum, s) => sum + s.attendance, 0);
      const totalMarks = students.reduce((sum, s) => sum + s.marks, 0);

      const averageAttendance = Math.round((totalAttendance / totalStudents) * 10) / 10;
      const averageMarks = Math.round((totalMarks / totalStudents) * 10) / 10;

      res.json({
        success: true,
        data: {
          totalStudents,
          averageAttendance,
          averageMarks
        }
      });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // API 2: Get all students (with optional search filter)
  app.get("/api/students", (req, res) => {
    try {
      const search = req.query.search ? String(req.query.search).toLowerCase().trim() : "";
      
      let filtered = [...students];
      if (search) {
        filtered = filtered.filter(s => 
          s.name.toLowerCase().includes(search) || 
          s.rollNumber.toLowerCase().includes(search) ||
          s.course.toLowerCase().includes(search)
        );
      }

      res.json({ success: true, data: filtered });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // API 3: Get a single student by ID
  app.get("/api/students/:id", (req, res) => {
    try {
      const student = students.find(s => s.id === req.params.id);
      if (!student) {
        return res.status(404).json({ success: false, error: "Student not found" });
      }
      res.json({ success: true, data: student });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // API 4: Add a student
  app.post("/api/students", (req, res) => {
    try {
      const { name, rollNumber, course, email, phone, attendance, marks, profileImage } = req.body;

      if (!name || !rollNumber || !course || !email) {
        return res.status(400).json({ success: false, error: "Name, Roll Number, Course, and Email are required fields." });
      }

      // Roll number uniqueness check
      if (students.some(s => s.rollNumber.toLowerCase() === rollNumber.toLowerCase())) {
        return res.status(400).json({ success: false, error: `Roll Number '${rollNumber}' is already registered.` });
      }

      const randomAvatar = PLACEHOLDER_AVATARS[Math.floor(Math.random() * PLACEHOLDER_AVATARS.length)];

      const newStudent: Student = {
        id: Date.now().toString(),
        name,
        rollNumber,
        course,
        email,
        phone: phone || "+1 (555) 000-0000",
        attendance: Math.min(100, Math.max(0, Number(attendance) || 0)),
        marks: Math.min(100, Math.max(0, Number(marks) || 0)),
        profileImage: profileImage || randomAvatar
      };

      students.unshift(newStudent); // add to beginning
      res.status(201).json({ success: true, data: newStudent });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // API 5: Edit a student
  app.put("/api/students/:id", (req, res) => {
    try {
      const { id } = req.params;
      const index = students.findIndex(s => s.id === id);

      if (index === -1) {
        return res.status(404).json({ success: false, error: "Student not found" });
      }

      const { name, rollNumber, course, email, phone, attendance, marks, profileImage } = req.body;

      if (!name || !rollNumber || !course || !email) {
        return res.status(400).json({ success: false, error: "Name, Roll Number, Course, and Email are required fields." });
      }

      // Roll number uniqueness check (excluding self)
      if (students.some(s => s.id !== id && s.rollNumber.toLowerCase() === rollNumber.toLowerCase())) {
        return res.status(400).json({ success: false, error: `Roll Number '${rollNumber}' is already registered to another student.` });
      }

      const updatedStudent: Student = {
        ...students[index],
        name,
        rollNumber,
        course,
        email,
        phone: phone || students[index].phone,
        attendance: Math.min(100, Math.max(0, Number(attendance) || 0)),
        marks: Math.min(100, Math.max(0, Number(marks) || 0)),
        profileImage: profileImage || students[index].profileImage
      };

      students[index] = updatedStudent;
      res.json({ success: true, data: updatedStudent });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // API 6: Delete a student
  app.delete("/api/students/:id", (req, res) => {
    try {
      const { id } = req.params;
      const index = students.findIndex(s => s.id === id);

      if (index === -1) {
        return res.status(404).json({ success: false, error: "Student not found" });
      }

      const deleted = students.splice(index, 1)[0];
      res.json({ success: true, data: deleted });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Vite integration middleware
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite dev middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start full-stack server:", err);
});
