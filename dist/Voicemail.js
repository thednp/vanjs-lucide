import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Voicemail.ts
const Voicemail = (props = {}) => {
	const { circle, line } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "6",
		cy: "12",
		r: "4"
	}), circle({
		cx: "18",
		cy: "12",
		r: "4"
	}), line({
		x1: "6",
		x2: "18",
		y1: "16",
		y2: "16"
	}));
};
export { Voicemail };

//# sourceMappingURL=Voicemail.js.map