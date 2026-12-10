import { openDialog } from "./prompt/dialog";
import { FD_confirmDialog__opts } from "./types";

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

	return openDialog<boolean>(
		{
			text,
			className: opts.className,
			escapeValue: false,
			onEnter: close => close(opts.yesSelected),
		},
		({ actions, close }) => {
			const reject = document.createElement("button");
			if (!opts.yesSelected) reject.classList.add("fd-prompt__primary");
			reject.innerHTML = opts.noText;
			reject.addEventListener("click", () => close(false));
			actions.appendChild(reject);

			const accept = document.createElement("button");
			if (opts.danger) accept.classList.add("fd-prompt__danger");
			if (opts.yesSelected) accept.classList.add("fd-prompt__primary");
			accept.innerHTML = opts.yesText;
			accept.addEventListener("click", () => close(true));
			actions.appendChild(accept);

			return opts.yesSelected ? accept : reject;
		},
	);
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
