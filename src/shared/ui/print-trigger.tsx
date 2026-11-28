'use client';

type PrintTriggerProps = {
    label?: string;
};

export function PrintTrigger({
    label = 'Print / Save A4 PDF',
}: PrintTriggerProps) {
    return (
        <button
            type="button"
            onClick={() => window.print()}
            className="font-technical border-ink-primary bg-ink-primary text-elevated hover:bg-signal hover:border-signal rounded-[2px] border px-4 py-2 text-xs font-medium tracking-[0.06em] uppercase transition-colors"
        >
            {label}
        </button>
    );
}
