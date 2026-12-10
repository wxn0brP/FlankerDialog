import { getPromptDiv } from "../vars.js";
const stack = [];
let nextId = 0;
function updateStack() {
    stack.forEach((div, i) => {
        div.style.setProperty("--fdStack", String(i));
    });
}
export function openDialog(opts, build) {
    return new Promise(resolve => {
        const div = document.createElement("div");
        div.style.opacity = "0";
        div.classList.add("prompt");
        if (opts.className)
            div.classList.add(opts.className);
        const titleId = `fd-dialog-title-${nextId++}`;
        div.setAttribute("role", "dialog");
        div.setAttribute("aria-modal", "true");
        div.setAttribute("aria-labelledby", titleId);
        const title = document.createElement("p");
        title.id = titleId;
        title.innerHTML = opts.text;
        const body = document.createElement("div");
        body.classList.add("fd-prompt__body");
        const actions = document.createElement("div");
        actions.classList.add("fd-prompt__actions");
        div.append(title, body, actions);
        const previous = document.activeElement;
        let settled = false;
        function close(value) {
            if (settled)
                return;
            settled = true;
            resolve(value);
            document.removeEventListener("keydown", onKeyDown, true);
            const index = stack.indexOf(div);
            if (index >= 0)
                stack.splice(index, 1);
            updateStack();
            div.fadeOut();
            setTimeout(() => div.remove(), 2000);
            if (previous?.isConnected)
                previous.focus();
        }
        const focusTarget = build({
            body,
            actions,
            close,
        });
        function onKeyDown(e) {
            if (stack[stack.length - 1] !== div)
                return;
            if (e.key === "Escape") {
                e.preventDefault();
                close(opts.escapeValue);
            }
            else if (e.key === "Enter" && opts.onEnter) {
                e.preventDefault();
                opts.onEnter(close);
            }
            else if (e.key === "Tab") {
                const items = Array.from(div.querySelectorAll('button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])')).filter(el => !el.hasAttribute("disabled"));
                if (!items.length)
                    return;
                const first = items[0];
                const last = items[items.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                }
                else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        }
        stack.push(div);
        updateStack();
        document.addEventListener("keydown", onKeyDown, true);
        getPromptDiv().appendChild(div);
        div.fadeIn();
        setTimeout(() => {
            if (focusTarget?.isConnected)
                focusTarget.focus();
        }, 100);
    });
}
