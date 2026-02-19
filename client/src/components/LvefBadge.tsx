import { Badge } from '@/components/ui/badge';
import { getLvefCategory, getLvefLabel } from '@/types/study';

interface LvefBadgeProps {
    lvef: number;
    showValue?: boolean;
}

export const LvefBadge = ({ lvef, showValue = true }: LvefBadgeProps) => {
    const category = getLvefCategory(lvef);

    const variantMap = {
        'normal': 'success',
        'mildly-reduced': 'warning',
        'severely-reduced': 'danger',
    } as const;

    return (
        <Badge variant={variantMap[category]}>
            {showValue ? `${lvef}% — ` : ''}{getLvefLabel(category)}
        </Badge>
    );
};
