import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/GitPullRequestArrow.ts
const GitPullRequestArrow = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "5",
		cy: "6",
		r: "3"
	}), path({ d: "M5 9v12" }), circle({
		cx: "19",
		cy: "18",
		r: "3"
	}), path({ d: "m15 9-3-3 3-3" }), path({ d: "M12 6h5a2 2 0 0 1 2 2v7" }));
};
export { GitPullRequestArrow };

//# sourceMappingURL=GitPullRequestArrow.js.map