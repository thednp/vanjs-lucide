import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/GitPullRequest.ts
const GitPullRequest = (props = {}) => {
	const { circle, path, line } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "18",
		cy: "18",
		r: "3"
	}), circle({
		cx: "6",
		cy: "6",
		r: "3"
	}), path({ d: "M13 6h3a2 2 0 0 1 2 2v7" }), line({
		x1: "6",
		x2: "6",
		y1: "9",
		y2: "21"
	}));
};
export { GitPullRequest };

//# sourceMappingURL=GitPullRequest.js.map