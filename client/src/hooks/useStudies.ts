import { useQuery } from '@tanstack/react-query';
import { fetchStudies } from '@/lib/api';
import { getLvefCategory } from '@/types/study';
import type { Study, LvefCategory } from '@/types/study';
import { useMemo } from 'react';

export const useStudies = () => {
    return useQuery({
        queryKey: ['studies'],
        queryFn: fetchStudies,
        staleTime: 5 * 60 * 1000, // 5 minutes — data is static
        retry: 2,
    });
};

export const useFilteredStudies = (
    searchTerm: string,
    lvefFilter: LvefCategory,
    currentPage: number,
    pageSize: number
) => {
    const { data: allStudies = [], isLoading, error, isError } = useStudies();

    const { studies, totalStudies, totalPages } = useMemo(() => {
        let result: Study[] = allStudies;

        // Search by patient name
        if (searchTerm.trim()) {
            const term = searchTerm.toLowerCase().trim();
            result = result.filter((s) =>
                s.patientName.toLowerCase().includes(term)
            );
        }

        // Filter by LVEF category
        if (lvefFilter !== 'all') {
            result = result.filter((s) => getLvefCategory(s.lvef) === lvefFilter);
        }

        const total = result.length;
        const totalPagesCount = Math.ceil(total / pageSize);
        const paginatedStudies = result.slice(
            (currentPage - 1) * pageSize,
            currentPage * pageSize
        );

        return {
            studies: paginatedStudies,
            totalStudies: total,
            totalPages: totalPagesCount,
        };
    }, [allStudies, searchTerm, lvefFilter, currentPage, pageSize]);

    return { studies, totalStudies, totalPages, isLoading, error, isError };
};

