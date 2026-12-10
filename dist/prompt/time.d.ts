export type TimeInputType = "time" | "date" | "datetime" | "datetime-local";
export type ResolvedTimeType = Exclude<TimeInputType, "datetime">;
export declare function timePrompt(text: string, inputType?: TimeInputType, min?: number, max?: number): Promise<string | null>;
