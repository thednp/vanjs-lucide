import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/FolderGit2.ts
const FolderGit2 = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M18 19a5 5 0 0 1-5-5v8" }), path({ d: "M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5" }), circle({
		cx: "13",
		cy: "12",
		r: "2"
	}), circle({
		cx: "20",
		cy: "19",
		r: "2"
	}));
};
export { FolderGit2 };

//# sourceMappingURL=FolderGit2.js.map