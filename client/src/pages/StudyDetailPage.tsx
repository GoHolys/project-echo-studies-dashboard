import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { LvefBadge } from '@/components/LvefBadge';
import { useStudies } from '@/hooks/useStudies';
import { ArrowLeft, User, Calendar, Stethoscope, Heart, FileText } from 'lucide-react';

const StudyDetailPage = () => {
    const { studyId } = useParams<{ studyId: string }>();
    const navigate = useNavigate();
    const { data: studies, isLoading, isError } = useStudies();

    const study = studies?.find((s) => s.studyId === studyId);

    if (isLoading) {
        return (
            <div className="space-y-6">
                <Skeleton className="h-10 w-40" />
                <div className="grid gap-6 md:grid-cols-2">
                    <Skeleton className="h-72" />
                    <Skeleton className="h-72" />
                </div>
            </div>
        );
    }

    if (isError || !study) {
        return (
            <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="rounded-full bg-muted p-4 mb-4">
                    <FileText className="h-8 w-8 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-semibold">Study not found</h2>
                <p className="text-muted-foreground mt-2">
                    The study <span className="font-mono">{studyId}</span> could not be found.
                </p>
                <Button variant="outline" className="mt-6" onClick={() => navigate('/')}>
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Studies
                </Button>
            </div>
        );
    }

    const formattedDate = new Date(study.studyDate).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <div className="space-y-6">
            {/* Back button */}
            <Button
                id="back-to-list"
                variant="ghost"
                onClick={() => navigate('/')}
                className="gap-2 -ml-2"
            >
                <ArrowLeft className="h-4 w-4" />
                Back to Studies
            </Button>

            {/* Study header */}
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">{study.patientName}</h1>
                    <div className="flex items-center gap-3 mt-2">
                        <Badge variant="outline" className="font-mono">{study.studyId}</Badge>
                        <Badge variant="secondary">{study.patientId}</Badge>
                    </div>
                </div>
                <LvefBadge lvef={study.lvef} />
            </div>

            {/* Detail cards */}
            <div className="grid gap-6 md:grid-cols-2">
                {/* Patient Information */}
                <Card className="transition-shadow hover:shadow-md">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <User className="h-5 w-5 text-primary" />
                            Patient Information
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <DetailRow label="Full Name" value={study.patientName} />
                        <DetailRow label="Patient ID" value={study.patientId} />
                        <DetailRow label="Study ID" value={study.studyId} />
                    </CardContent>
                </Card>

                {/* Study Details */}
                <Card className="transition-shadow hover:shadow-md">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <Stethoscope className="h-5 w-5 text-primary" />
                            Study Details
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <DetailRow
                            label="Study Date"
                            value={formattedDate}
                            icon={<Calendar className="h-4 w-4 text-muted-foreground" />}
                        />
                        <DetailRow label="Indication" value={study.indication} />
                    </CardContent>
                </Card>

                {/* LVEF Assessment */}
                <Card className="md:col-span-2 transition-shadow hover:shadow-md">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <Heart className="h-5 w-5 text-red-500" />
                            Left Ventricular Ejection Fraction (LVEF)
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-6">
                            <div className="text-center">
                                <div className="text-5xl font-bold tracking-tight">{study.lvef}%</div>
                                <p className="text-sm text-muted-foreground mt-1">Ejection Fraction</p>
                            </div>
                            <div className="h-16 w-px bg-border" />
                            <div>
                                <LvefBadge lvef={study.lvef} showValue={false} />
                                <p className="text-sm text-muted-foreground mt-2">
                                    {study.lvef >= 55
                                        ? 'The LVEF is within the normal range, indicating healthy cardiac function.'
                                        : study.lvef >= 40
                                            ? 'The LVEF is mildly reduced, suggesting some impairment in cardiac function.'
                                            : 'The LVEF is severely reduced, indicating significant impairment in cardiac function.'}
                                </p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

const DetailRow = ({
    label,
    value,
    icon,
}: {
    label: string;
    value: string;
    icon?: React.ReactNode;
}) => (
    <div className="flex items-start justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="text-sm font-medium flex items-center gap-2">
            {icon}
            {value}
        </span>
    </div>
);

export default StudyDetailPage;
