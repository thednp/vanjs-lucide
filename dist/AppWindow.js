import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/AppWindow.ts
const AppWindow = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		x: "2",
		y: "4",
		width: "20",
		height: "16",
		rx: "2"
	}), path({ d: "M10 4v4" }), path({ d: "M2 8h20" }), path({ d: "M6 4v4" }));
};
export { AppWindow };

//# sourceMappingURL=AppWindow.js.map