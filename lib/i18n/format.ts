/**
 * Tiny placeholder formatter, kept in its own module so client components can
 * use it without pulling the dictionaries (or the guide content) into the
 * browser bundle.
 */
export function format(template: string, values: Record<string, string | number>): string {
    return template.replace(/\{(\w+)\}/g, (match, key: string) =>
        key in values ? String(values[key]) : match
    );
}
