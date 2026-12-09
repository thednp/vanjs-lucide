import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Frame.ts
const Frame = (props = {}) => {
	const { line } = van.tags(svgNamespace);
	return LucideIcon(props, line({
		x1: "22",
		x2: "2",
		y1: "6",
		y2: "6"
	}), line({
		x1: "22",
		x2: "2",
		y1: "18",
		y2: "18"
	}), line({
		x1: "6",
		x2: "6",
		y1: "2",
		y2: "22"
	}), line({
		x1: "18",
		x2: "18",
		y1: "2",
		y2: "22"
	}));
};
export { Frame };

//# sourceMappingURL=Frame.js.map