import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/NotebookTabs.ts
const NotebookTabs = (props = {}) => {
	const { path, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M2 6h4" }), path({ d: "M2 10h4" }), path({ d: "M2 14h4" }), path({ d: "M2 18h4" }), rect({
		width: "16",
		height: "20",
		x: "4",
		y: "2",
		rx: "2"
	}), path({ d: "M15 2v20" }), path({ d: "M15 7h5" }), path({ d: "M15 12h5" }), path({ d: "M15 17h5" }));
};
export { NotebookTabs };

//# sourceMappingURL=NotebookTabs.js.map