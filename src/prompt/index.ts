import { openDialog } from "./dialog";

export function prompt(
	text: string,
	defaultValue = "",
): Promise<string | null> {
	return openDialog<string | null>(
		{
			text,
			escapeValue: null,
		},
		({ body, actions, close }) => {
			const input = document.createElement("input");
			input.type = "text";
			input.value = defaultValue;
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
