import { promptDiv } from "../vars";

export function timePrompt(
	text: string,
	inputType: "time" | "date" | "datetime" | "datetime-local" = "datetime-local",
	min?: number,
	max?: number,
): Promise<string> {
	return new Promise(resolve => {
		function end() {
			resolve(input.value);
			div.fadeOut();
			setTimeout(() => {
				div.remove();
			}, 2000);
		}

		const div = document.createElement("div");
		div.style.opacity = "0";
		div.classList.add("prompt");
		div.innerHTML = "<p>" + text + "</p>";

		const input = document.createElement("input");
		input.type = inputType;
		input.value = "00:00";
		if (min) input.min = new Date(min).toISOString();
		if (max) input.max = new Date(max).toISOString();

		input.addEventListener("keydown", e => {
			if (e.key === "Enter") end();
		});
		div.appendChild(input);
		setTimeout(() => {
			input.focus();
		}, 100);

		const actions = document.createElement("div");
		actions.classList.add("fd-prompt__actions");
		const btn = document.createElement("button");
		btn.innerHTML = "OK";
		actions.appendChild(btn);
		div.appendChild(actions);
		btn.addEventListener("click", end);

		promptDiv.appendChild(div);
		div.fadeIn();
	});
}
