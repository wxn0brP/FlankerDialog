import { FD_confirmDialog__opts } from "./types";
import { promptDiv } from "./vars";

export function confirmDialog(
	text: string,
	opts: FD_confirmDialog__opts = {},
): Promise<boolean> {
	opts = {
		...opts,
	};
	opts.yesText ??= "OK";
	opts.noText ??= "Cancel";
	opts.danger ??= false;
	opts.yesSelected ??= !opts.danger;

	return new Promise(resolve => {
		function end(accept: boolean) {
			return () => {
				resolve(accept);
				div.fadeOut();
				setTimeout(() => {
					div.remove();
				}, 2000);
			};
		}

		const div = document.createElement("div");
		div.style.opacity = "0";
		div.classList.add("prompt");
		if (opts.className) div.classList.add(opts.className);
		div.innerHTML = "<p>" + text + "</p>";

		const flex = document.createElement("div");
		flex.classList.add("fd-prompt__actions");

		const reject = document.createElement("button");
		if (!opts.yesSelected) reject.classList.add("fd-prompt__primary");
		reject.innerHTML = opts.noText;
		reject.addEventListener("click", end(false));
		flex.appendChild(reject);

		const accept = document.createElement("button");
		if (opts.danger) accept.classList.add("fd-prompt__danger");
		if (opts.yesSelected) accept.classList.add("fd-prompt__primary");
		accept.innerHTML = opts.yesText;
		accept.addEventListener("click", end(true));
		flex.appendChild(accept);

		function btn(e: KeyboardEvent) {
			if (e.key === "Enter") end(opts.yesSelected)();
			else if (e.key === "Escape") end(false)();
			document.removeEventListener("keydown", btn);
		}
		document.addEventListener("keydown", btn);
		setTimeout(() => {
			(opts.yesSelected ? accept : reject).focus();
		}, 100);

		div.appendChild(flex);
		promptDiv.appendChild(div);
		div.fadeIn();
	});
}

export function confirm(
	text: string,
	yesText: string = "OK",
	noText: string = "Cancel",
): Promise<boolean> {
	return confirmDialog(text, {
		yesText,
		noText,
	});
}
