import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/GitMergeConflict.ts
const GitMergeConflict = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M12 6h4a2 2 0 0 1 2 2v7" }), path({ d: "M6 12v9" }), path({ d: "M9 3 3 9" }), path({ d: "M9 9 3 3" }), circle({
		cx: "18",
		cy: "18",
		r: "3"
	}));
};
export { GitMergeConflict };

//# sourceMappingURL=GitMergeConflict.js.map