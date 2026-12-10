export interface FD_openDialog__opts<T> {
    text: string;
    className?: string;
    escapeValue: T;
    onEnter?: (close: (value: T) => void) => void;
}
export interface FD_openDialog__ctx<T> {
    body: HTMLDivElement;
    actions: HTMLDivElement;
    close: (value: T) => void;
}
export declare function openDialog<T>(opts: FD_openDialog__opts<T>, build: (ctx: FD_openDialog__ctx<T>) => HTMLElement | undefined): Promise<T>;
