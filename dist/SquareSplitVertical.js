import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SquareSplitVertical.ts
const SquareSplitVertical = (props = {}) => {
	const { path, line } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M5 8V5c0-1 1-2 2-2h10c1 0 2 1 2 2v3" }), path({ d: "M19 16v3c0 1-1 2-2 2H7c-1 0-2-1-2-2v-3" }), line({
		x1: "4",
		x2: "20",
		y1: "12",
		y2: "12"
	}));
};
export { SquareSplitVertical };

//# sourceMappingURL=SquareSplitVertical.js.map