import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/GitMerge.ts
const GitMerge = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "18",
		cy: "18",
		r: "3"
	}), circle({
		cx: "6",
		cy: "6",
		r: "3"
	}), path({ d: "M6 21V9a9 9 0 0 0 9 9" }));
};
export { GitMerge };

//# sourceMappingURL=GitMerge.js.map