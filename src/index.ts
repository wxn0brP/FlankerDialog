import "@wxn0brp/flanker-ui/html";

import { confirm, confirmDialog } from "./confirm";
import { setLangFunc, uiMsgT } from "./lang";
import { uiMsg } from "./msg";
import { uiMessage } from "./msg/message";
import { prompt } from "./prompt";
import { selectPrompt } from "./prompt/select";
import { timePrompt } from "./prompt/time";

(window as any).FD = {
	uiMessage,
	uiMsg,
	uiMsgT,
	setLangFunc,
	confirm,
	confirmDialog,
	prompt,
	selectPrompt,
	promptTime: timePrompt,
};

export * from "./confirm";
export * from "./lang";
export * from "./msg/index";
export * from "./msg/message";
export * from "./prompt/index";
export * from "./prompt/select";
export * from "./prompt/time";
export { timePrompt as promptTime } from "./prompt/time";
export * from "./types";
export * from "./vars";
