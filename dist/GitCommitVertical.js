import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/GitCommitVertical.ts
const GitCommitVertical = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M12 3v6" }), circle({
		cx: "12",
		cy: "12",
		r: "3"
	}), path({ d: "M12 15v6" }));
};
export { GitCommitVertical };

//# sourceMappingURL=GitCommitVertical.js.map