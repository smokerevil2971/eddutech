import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockAttendance, mockClasses } from '@/lib/data';
import { Users } from 'lucide-react';

interface RealTimeAttendanceProps {
    classId: string;
}

export function RealTimeAttendance({ classId }: RealTimeAttendanceProps) {
    const attendanceData = mockAttendance.filter(att => att.classId === classId);
    const selectedClass = mockClasses.find(c => c.classId === classId);

    if (!selectedClass) {
        return null; // Or a placeholder
    }
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Users />Real-Time Attendance</CardTitle>
        <CardDescription>Showing attendance for {selectedClass.subject}.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Time</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {attendanceData.map((att) => (
                <TableRow key={att.studentId}>
                    <TableCell>
                        <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9" data-ai-hint="student avatar">
                                <AvatarImage src={att.avatarUrl} alt={att.studentName} />
                                <AvatarFallback>{att.studentName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="font-medium">{att.studentName}</div>
                        </div>
                    </TableCell>
                    <TableCell>
                        <Badge variant={att.status === 'present' ? 'default' : 'destructive'} className={att.status === 'present' ? 'bg-green-500/20 text-green-700 border-green-500/30 hover:bg-green-500/30' : ''}>
                            {att.status}
                        </Badge>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">{att.timestamp.toLocaleTimeString()}</TableCell>
                </TableRow>
                ))}
            </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
