import { openDialog } from "./prompt/dialog.js";
export function confirmDialog(text, opts = {}) {
    opts = {
        ...opts,
    };
    opts.yesText ??= "OK";
    opts.noText ??= "Cancel";
    opts.danger ??= false;
    opts.yesSelected ??= !opts.danger;
    return openDialog({
        text,
        className: opts.className,
        escapeValue: false,
        onEnter: close => close(opts.yesSelected),
    }, ({ actions, close }) => {
        const reject = document.createElement("button");
        if (!opts.yesSelected)
            reject.classList.add("fd-prompt__primary");
        reject.innerHTML = opts.noText;
        reject.addEventListener("click", () => close(false));
        actions.appendChild(reject);
        const accept = document.createElement("button");
        if (opts.danger)
            accept.classList.add("fd-prompt__danger");
        if (opts.yesSelected)
            accept.classList.add("fd-prompt__primary");
        accept.innerHTML = opts.yesText;
        accept.addEventListener("click", () => close(true));
        actions.appendChild(accept);
        return opts.yesSelected ? accept : reject;
    });
}
export function confirm(text, yesText = "OK", noText = "Cancel") {
    return confirmDialog(text, {
        yesText,
        noText,
    });
}
