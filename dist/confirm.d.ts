import { FD_confirmDialog__opts } from "./types.js";
export declare function confirmDialog(text: string, opts?: FD_confirmDialog__opts): Promise<boolean>;
export declare function confirm(text: string, yesText?: string, noText?: string): Promise<boolean>;
