import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Underline.ts
const Underline = (props = {}) => {
	const { path, line } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M6 4v6a6 6 0 0 0 12 0V4" }), line({
		x1: "4",
		x2: "20",
		y1: "20",
		y2: "20"
	}));
};
export { Underline };

//# sourceMappingURL=Underline.js.map