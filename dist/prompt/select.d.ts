import { FD_selectPromptCategory } from "../types.js";
export declare function selectPrompt<T>(text: string, options?: string[], optionsValues?: string[], categories?: FD_selectPromptCategory<T>[]): Promise<string | T | null>;
