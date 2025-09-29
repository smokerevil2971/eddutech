'use client';

import { useState } from 'react';
import { ClassSelector } from '@/components/dashboard/teacher/class-selector';
import { QrCodeDisplay } from '@/components/dashboard/teacher/qr-code-display';
import { RealTimeAttendance } from '@/components/dashboard/teacher/real-time-attendance';
import { mockClasses } from '@/lib/data';

export default function TeacherDashboardPage() {
    const [selectedClassId, setSelectedClassId] = useState(mockClasses[0].classId);
  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Teacher Dashboard</h1>
        <ClassSelector selectedClassId={selectedClassId} setSelectedClassId={setSelectedClassId} />
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2">
        <QrCodeDisplay classId={selectedClassId} />
        <RealTimeAttendance classId={selectedClassId} />
      </div>
    </>
  );
}
