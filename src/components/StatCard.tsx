/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description: string;
  color: "blue" | "green" | "indigo";
}

export default function StatCard({ title, value, icon: Icon, description, color }: StatCardProps) {
  const colorMap = {
    blue: {
      bg: "bg-blue-50",
      text: "text-blue-600",
      border: "border-blue-100",
      accent: "bg-blue-600",
    },
    green: {
      bg: "bg-emerald-50",
      text: "text-emerald-600",
      border: "border-emerald-100",
      accent: "bg-emerald-600",
    },
    indigo: {
      bg: "bg-indigo-50",
      text: "text-indigo-600",
      border: "border-indigo-100",
      accent: "bg-indigo-600",
    },
  };

  const selectedColor = colorMap[color] || colorMap.blue;

  return (
    <div id={`stat-card-${title.toLowerCase().replace(/\s+/g, "-")}`} className="bg-white rounded-xl border border-slate-100 p-6 shadow-xs hover:shadow-md transition-all duration-300 flex items-center justify-between">
      <div className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </span>
        <div className="flex items-baseline space-x-2">
          <span className="text-3xl font-bold text-slate-800 tracking-tight">
            {value}
          </span>
        </div>
        <p className="text-xs text-slate-500 font-medium">
          {description}
        </p>
      </div>
      <div className={`p-4 rounded-xl ${selectedColor.bg} ${selectedColor.text} border ${selectedColor.border} flex items-center justify-center`}>
        <Icon className="w-6 h-6 stroke-[2]" />
      </div>
    </div>
  );
}
