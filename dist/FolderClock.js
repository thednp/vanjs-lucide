import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/FolderClock.ts
const FolderClock = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M16 14v2.2l1.6 1" }), path({ d: "M7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2" }), circle({
		cx: "16",
		cy: "16",
		r: "6"
	}));
};
export { FolderClock };

//# sourceMappingURL=FolderClock.js.map