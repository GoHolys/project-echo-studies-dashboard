import { Skeleton } from '@/components/ui/skeleton';

export const StudyTableSkeleton = () => {
    return (
        <div className="space-y-3">
            {/* Header skeleton */}
            <div className="flex gap-4 px-4 py-3">
                {[180, 100, 120, 160, 120].map((w, i) => (
                    <Skeleton key={i} className="h-4" style={{ width: w }} />
                ))}
            </div>
            {/* Row skeletons */}
            {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="flex gap-4 px-4 py-4 border-b border-border/50">
                    <Skeleton className="h-4 w-[180px]" />
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-4 w-[120px]" />
                    <Skeleton className="h-4 w-[160px]" />
                    <Skeleton className="h-6 w-[120px] rounded-full" />
                </div>
            ))}
        </div>
    );
};
