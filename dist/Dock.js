import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Dock.ts
const Dock = (props = {}) => {
	const { path, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M2 8h20" }), rect({
		width: "20",
		height: "16",
		x: "2",
		y: "4",
		rx: "2"
	}), path({ d: "M6 16h12" }));
};
export { Dock };

//# sourceMappingURL=Dock.js.map