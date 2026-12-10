export const uiMessagesDiv =
	document.querySelector<HTMLDivElement>("#FD-message");
export const promptDiv = document.querySelector<HTMLDivElement>("#FD-prompt");

function ensureDiv(id: string, cached: HTMLDivElement | null) {
	const existing = cached ?? document.querySelector<HTMLDivElement>(`#${id}`);
	if (existing) return existing;

	const div = document.createElement("div");
	div.id = id;
	(document.body ?? document.documentElement).appendChild(div);
	return div;
}

export function getMessagesDiv() {
	return ensureDiv("FD-message", uiMessagesDiv);
}

export function getPromptDiv() {
	return ensureDiv("FD-prompt", promptDiv);
}
