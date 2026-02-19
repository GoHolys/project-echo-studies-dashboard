import type { Study } from '@/types/study';

const API_BASE = '/api';

interface StudiesResponse {
    success: boolean;
    data: Study[];
    count: number;
}

export const fetchStudies = async (): Promise<Study[]> => {
    const response = await fetch(`${API_BASE}/studies`);

    if (!response.ok) {
        throw new Error(`Failed to fetch studies: ${response.status} ${response.statusText}`);
    }

    const json: StudiesResponse = await response.json();

    if (!json.success) {
        throw new Error('API returned unsuccessful response');
    }

    return json.data;
};
