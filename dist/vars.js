export const uiMessagesDiv = document.querySelector("#FD-message");
export const promptDiv = document.querySelector("#FD-prompt");
function ensureDiv(id, cached) {
    const existing = cached ?? document.querySelector(`#${id}`);
    if (existing)
        return existing;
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
