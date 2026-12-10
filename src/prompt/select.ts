import { FD_selectPromptCategory } from "../types";
import { openDialog } from "./dialog";

export function selectPrompt<T>(
	text: string,
	options: string[] = [],
	optionsValues: string[] = [],
	categories: FD_selectPromptCategory<T>[] = [],
): Promise<string | T | null> {
	return openDialog<string | T | null>(
		{
			text,
			escapeValue: null,
		},
		({ body, actions, close }) => {
			const select = document.createElement("select");
			for (const category of categories) {
				const group = document.createElement("optgroup");
				group.label = category.name;
				for (const option of category.options) {
					const optionElement = document.createElement("option");
					optionElement.value = String(option);
					optionElement.innerHTML = String(option);
					group.appendChild(optionElement);
				}
				select.appendChild(group);
			}
			for (let i = 0; i < options.length; i++) {
				const optionElement = document.createElement("option");
				optionElement.value = optionsValues[i] ?? options[i];
				optionElement.innerHTML = options[i];
				select.appendChild(optionElement);
			}
			select.querySelector("option")?.setAttribute("selected", "");

			select.addEventListener("keydown", e => {
				if (e.key === "Enter") close(select.value);
			});
			body.appendChild(select);

			const btn = document.createElement("button");
			btn.innerHTML = "OK";
			btn.addEventListener("click", () => close(select.value));
			actions.appendChild(btn);

			return select;
		},
	);
}
