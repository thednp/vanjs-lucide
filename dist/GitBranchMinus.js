import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/GitBranchMinus.ts
const GitBranchMinus = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M15 6a9 9 0 0 0-9 9V3" }), path({ d: "M21 18h-6" }), circle({
		cx: "18",
		cy: "6",
		r: "3"
	}), circle({
		cx: "6",
		cy: "18",
		r: "3"
	}));
};
export { GitBranchMinus };

//# sourceMappingURL=GitBranchMinus.js.map