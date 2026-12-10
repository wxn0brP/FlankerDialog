import { delay } from "@wxn0brp/flanker-ui/utils";
import { getMessagesDiv } from "../vars.js";
const SWIPE_THRESHOLD = 30;
export async function uiMessage(message, opts = {}) {
    opts = {
        displayTime: 6000,
        swipeToDismiss: true,
        ...opts,
    };
    const div = document.createElement("div");
    div.innerHTML = message;
    div.setAttribute("role", "status");
    div.style.top = `-${div.offsetHeight + 20}px`;
    if (opts.className)
        div.classList.add(opts.className);
    if (opts.backgroundColor)
        div.style.backgroundColor = opts.backgroundColor;
    const padding = 10;
    div.dataset.fdTop = String(10 + calculateTopPosition());
    function calculateTopPosition() {
        let top = 0;
        for (const child of getMessagesDiv().children) {
            const childE = child;
            if (childE.classList.contains("fd-message-closing"))
                continue;
            top += childE.offsetHeight + padding;
        }
        return top;
    }
    let ended = false;
    let swiped = false;
    async function end() {
        if (ended)
            return;
        ended = true;
        div.classList.add("fd-message-closing");
        div.style.top = `-${div.offsetHeight + 20}px`;
        let below = false;
        for (const child of getMessagesDiv().children) {
            const childE = child;
            if (childE === div) {
                below = true;
                continue;
            }
            if (!below || childE.classList.contains("fd-message-closing"))
                continue;
            const stored = childE.dataset.fdTop;
            const currentTop = stored !== undefined
                ? parseInt(stored)
                : parseInt(childE.style.top.replace("px", ""));
            const nextTop = currentTop - padding - div.offsetHeight;
            childE.dataset.fdTop = String(nextTop);
            childE.style.top = `${nextTop}px`;
        }
        await delay(700);
        div.remove();
    }
    div.addEventListener("click", () => {
        if (!swiped)
            end();
    });
    if (opts.onClick)
        div.addEventListener("click", () => {
            if (!swiped)
                opts.onClick();
        });
    if (opts.swipeToDismiss) {
        let startX = 0;
        let startY = 0;
        let dx = 0;
        let dy = 0;
        let active = false;
        function reset() {
            div.style.transition = "";
            div.style.transform = "";
            div.style.opacity = "";
            dx = 0;
            dy = 0;
        }
        div.addEventListener("touchstart", e => {
            if (ended || e.touches.length !== 1)
                return;
            const touch = e.touches[0];
            startX = touch.clientX;
            startY = touch.clientY;
            dx = 0;
            dy = 0;
            active = true;
            div.style.transition = "none";
        }, {
            passive: true,
        });
        div.addEventListener("touchmove", e => {
            if (!active || ended || e.touches.length !== 1)
                return;
            const touch = e.touches[0];
            const rawX = touch.clientX - startX;
            const rawY = touch.clientY - startY;
            if (Math.abs(rawX) >= Math.abs(rawY)) {
                dx = rawX;
                dy = 0;
            }
            else {
                dx = 0;
                dy = Math.min(rawY, 0);
            }
            div.style.transform = `translate(${dx}px, ${dy}px)`;
            const distance = Math.max(Math.abs(dx), Math.abs(dy));
            div.style.opacity = `${Math.max(1 - distance / (SWIPE_THRESHOLD * 2), 0.25)}`;
            e.preventDefault();
        }, {
            passive: false,
        });
        function finishSwipe(commit) {
            if (!active)
                return;
            active = false;
            const distance = Math.max(Math.abs(dx), Math.abs(dy));
            if (commit && distance >= SWIPE_THRESHOLD) {
                swiped = true;
                div.style.transition = "";
                div.style.transform = `translate(${dx * 3}px, ${dy * 3}px)`;
                div.style.opacity = "0";
                end();
            }
            else {
                reset();
            }
        }
        div.addEventListener("touchend", () => finishSwipe(true));
        div.addEventListener("touchcancel", () => finishSwipe(false));
    }
    getMessagesDiv().appendChild(div);
    await delay(100);
    div.style.top = `${div.dataset.fdTop}px`;
    await delay(opts.displayTime - 700);
    if (ended)
        return;
    await end();
}
