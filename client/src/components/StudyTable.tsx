import { useNavigate } from 'react-router-dom';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { LvefBadge } from '@/components/LvefBadge';
import type { Study } from '@/types/study';

interface StudyTableProps {
    studies: Study[];
}

export const StudyTable = ({ studies }: StudyTableProps) => {
    const navigate = useNavigate();

    if (studies.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="rounded-full bg-muted p-4 mb-4">
                    <svg className="h-8 w-8 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <h3 className="text-lg font-semibold">No studies found</h3>
                <p className="text-sm text-muted-foreground mt-1">Try adjusting your search or filter criteria.</p>
            </div>
        );
    }

    return (
        <Table>
            <TableHeader>
                <TableRow className="border-border/50 hover:bg-transparent">
                    <TableHead className="text-accent font-bold">Patient Name</TableHead>
                    <TableHead className="text-accent font-bold">Patient ID</TableHead>
                    <TableHead className="text-accent font-bold">Study Date</TableHead>
                    <TableHead className="text-accent font-bold">Indication</TableHead>
                    <TableHead className="text-accent font-bold">LVEF</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {studies.map((study) => (
                    <TableRow
                        key={study.studyId}
                        className="cursor-pointer transition-all border-border/30 hover:bg-secondary/40 hover:border-accent/50"
                        onClick={() => navigate(`/study/${study.studyId}`)}
                    >
                        <TableCell className="font-medium">{study.patientName}</TableCell>
                        <TableCell className="text-muted-foreground">{study.patientId}</TableCell>
                        <TableCell>{new Date(study.studyDate).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                        })}</TableCell>
                        <TableCell>{study.indication}</TableCell>
                        <TableCell>
                            <LvefBadge lvef={study.lvef} />
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
};
