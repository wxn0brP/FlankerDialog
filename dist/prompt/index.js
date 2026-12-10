import { openDialog } from "./dialog.js";
export function prompt(text, defaultValue = "") {
    return openDialog({
        text,
        escapeValue: null,
    }, ({ body, actions, close }) => {
        const input = document.createElement("input");
        input.type = "text";
        input.value = defaultValue;
        input.addEventListener("keydown", e => {
            if (e.key === "Enter")
                close(input.value);
        });
        body.appendChild(input);
        const btn = document.createElement("button");
        btn.innerHTML = "OK";
        btn.addEventListener("click", () => close(input.value));
        actions.appendChild(btn);
        return input;
    });
}
