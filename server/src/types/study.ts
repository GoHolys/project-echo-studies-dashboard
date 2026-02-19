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

export const StudiesArraySchema = z.array(StudySchema);
