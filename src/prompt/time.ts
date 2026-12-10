import { openDialog } from "./dialog";

export type TimeInputType = "time" | "date" | "datetime" | "datetime-local";
export type ResolvedTimeType = Exclude<TimeInputType, "datetime">;

function resolveType(type: TimeInputType): ResolvedTimeType {
	return type === "datetime" ? "datetime-local" : type;
}

function formatValue(ms: number, type: ResolvedTimeType) {
	const date = new Date(ms);
	if (type === "date") return date.toISOString().slice(0, 10);
	if (type === "time") return date.toISOString().slice(11, 16);
	const offset = date.getTimezoneOffset() * 60_000;
	return new Date(ms - offset).toISOString().slice(0, 16);
}

export function timePrompt(
	text: string,
	inputType: TimeInputType = "datetime-local",
	min?: number,
	max?: number,
): Promise<string | null> {
	const type = resolveType(inputType);

	return openDialog<string | null>(
		{
			text,
			escapeValue: null,
		},
		({ body, actions, close }) => {
			const input = document.createElement("input");
			input.type = type;
			if (type === "time") input.value = "00:00";
			if (min !== undefined) input.min = formatValue(min, type);
			if (max !== undefined) input.max = formatValue(max, type);

			input.addEventListener("keydown", e => {
				if (e.key === "Enter") close(input.value);
			});
			body.appendChild(input);

			const btn = document.createElement("button");
			btn.innerHTML = "OK";
			btn.addEventListener("click", () => close(input.value));
			actions.appendChild(btn);

			return input;
		},
	);
}
