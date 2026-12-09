import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/GitCommitHorizontal.ts
const GitCommitHorizontal = (props = {}) => {
	const { circle, line } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "3"
	}), line({
		x1: "3",
		x2: "9",
		y1: "12",
		y2: "12"
	}), line({
		x1: "15",
		x2: "21",
		y1: "12",
		y2: "12"
	}));
};
export { GitCommitHorizontal };

//# sourceMappingURL=GitCommitHorizontal.js.map