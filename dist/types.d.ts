export interface FD_uiMessage__opts {
    displayTime?: number;
    className?: string;
    backgroundColor?: string;
    onClick?: () => void;
    swipeToDismiss?: boolean;
}
export interface FD_uiMsg__opts {
    extraTime?: number;
    onClick?: () => void;
    swipeToDismiss?: boolean;
}
export interface FD_confirmDialog__opts {
    yesText?: string;
    noText?: string;
    yesSelected?: boolean;
    danger?: boolean;
    className?: string;
}
export interface FD_selectPromptCategory<T> {
    name: string;
    options: T[];
    value?: T;
}
