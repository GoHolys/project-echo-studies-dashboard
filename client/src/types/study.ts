import { z } from 'zod';

export const StudySchema = z.object({
    studyId: z.string(),
    patientName: z.string(),
    patientId: z.string(),
    studyDate: z.string(),
    indication: z.string(),
    lvef: z.number().min(0).max(100),
});

export type Study = z.infer<typeof StudySchema>;

export type LvefCategory = 'all' | 'normal' | 'mildly-reduced' | 'severely-reduced';

export const getLvefCategory = (lvef: number): Exclude<LvefCategory, 'all'> => {
    if (lvef >= 55) return 'normal';
    if (lvef >= 40) return 'mildly-reduced';
    return 'severely-reduced';
};

export const getLvefLabel = (category: Exclude<LvefCategory, 'all'>): string => {
    switch (category) {
        case 'normal': return 'Normal (≥55%)';
        case 'mildly-reduced': return 'Mildly Reduced (40–54%)';
        case 'severely-reduced': return 'Severely Reduced (<40%)';
    }
};
