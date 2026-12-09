import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Banknote.ts
const Banknote = (props = {}) => {
	const { rect, circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "20",
		height: "12",
		x: "2",
		y: "6",
		rx: "2"
	}), circle({
		cx: "12",
		cy: "12",
		r: "2"
	}), path({ d: "M6 12h.01M18 12h.01" }));
};
export { Banknote };

//# sourceMappingURL=Banknote.js.map