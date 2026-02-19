import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SearchInput } from '@/components/SearchInput';
import { LvefFilter } from '@/components/LvefFilter';
import { StudyTable } from '@/components/StudyTable';
import { StudyTableSkeleton } from '@/components/StudyTableSkeleton';
import { Pagination } from '@/components/Pagination';
import { useFilteredStudies } from '@/hooks/useStudies';
import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCw, Activity } from 'lucide-react';
import type { LvefCategory } from '@/types/study';

const StudiesListPage = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [lvefFilter, setLvefFilter] = useState<LvefCategory>('all');
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 10;

    const { studies, totalStudies, totalPages, isLoading, isError, error } = useFilteredStudies(
        searchTerm,
        lvefFilter,
        currentPage,
        pageSize
    );

    const handleResetFilters = () => {
        setSearchTerm('');
        setLvefFilter('all');
        setCurrentPage(1);
    };

    const hasActiveFilters = searchTerm.trim() !== '' || lvefFilter !== 'all';

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
                        <Activity className="h-8 w-8 text-primary" />
                        Echo Studies
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Browse and review echocardiography study records
                    </p>
                </div>
                {hasActiveFilters && (
                    <Button variant="ghost" size="sm" onClick={handleResetFilters} className="gap-2">
                        <RefreshCw className="h-4 w-4" />
                        Reset Filters
                    </Button>
                )}
            </div>

            {/* Filters Panel */}
            <Card>
                <CardHeader className="pb-4">
                    <CardTitle className="text-lg">Search & Filter</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <SearchInput value={searchTerm} onChange={(value) => {
                        setSearchTerm(value);
                        setCurrentPage(1);
                    }} />
                    <LvefFilter value={lvefFilter} onChange={(filter) => {
                        setLvefFilter(filter);
                        setCurrentPage(1);
                    }} />
                </CardContent>
            </Card>

            {/* Studies Table */}
            <Card>
                <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">
                            {isLoading ? 'Loading studies...' : `${totalStudies} ${totalStudies === 1 ? 'study' : 'studies'} found`}
                        </CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    {isError ? (
                        <div className="flex flex-col items-center justify-center py-16 text-center">
                            <div className="rounded-full bg-destructive/10 p-4 mb-4">
                                <AlertCircle className="h-8 w-8 text-destructive" />
                            </div>
                            <h3 className="text-lg font-semibold">Failed to load studies</h3>
                            <p className="text-sm text-muted-foreground mt-1 max-w-md">
                                {error instanceof Error ? error.message : 'An unexpected error occurred. Please try again.'}
                            </p>
                            <Button
                                variant="outline"
                                size="sm"
                                className="mt-4"
                                onClick={() => window.location.reload()}
                            >
                                <RefreshCw className="h-4 w-4 mr-2" />
                                Retry
                            </Button>
                        </div>
                    ) : isLoading ? (
                        <StudyTableSkeleton />
                    ) : (
                        <>
                            <StudyTable studies={studies} />
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                totalStudies={totalStudies}
                                pageSize={pageSize}
                                onPageChange={setCurrentPage}
                            />
                        </>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default StudiesListPage;
