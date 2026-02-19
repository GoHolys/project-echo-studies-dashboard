import { Button } from '@/components/ui/button';
import type { LvefCategory } from '@/types/study';

const filters: { value: LvefCategory; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'normal', label: 'Normal (≥55%)' },
    { value: 'mildly-reduced', label: 'Mildly Reduced (40–54%)' },
    { value: 'severely-reduced', label: 'Severely Reduced (<40%)' },
];

interface LvefFilterProps {
    value: LvefCategory;
    onChange: (filter: LvefCategory) => void;
}

export const LvefFilter = ({ value, onChange }: LvefFilterProps) => {

    return (
        <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">LVEF Category</label>
            <div className="flex flex-wrap gap-2">
                {filters.map((f) => (
                    <Button
                        key={f.value}
                        id={`lvef-filter-${f.value}`}
                        variant={value === f.value ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => onChange(f.value)}
                        className="transition-all duration-200 font-medium"
                    >
                        {f.label}
                    </Button>
                ))}
            </div>
        </div>
    );
};
