import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/GitBranch.ts
const GitBranch = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M15 6a9 9 0 0 0-9 9V3" }), circle({
		cx: "18",
		cy: "6",
		r: "3"
	}), circle({
		cx: "6",
		cy: "18",
		r: "3"
	}));
};
export { GitBranch };

//# sourceMappingURL=GitBranch.js.map