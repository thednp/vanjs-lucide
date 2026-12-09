import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Lock.ts
const Lock = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "11",
		x: "3",
		y: "11",
		rx: "2",
		ry: "2"
	}), path({ d: "M7 11V7a5 5 0 0 1 10 0v4" }));
};
export { Lock };

//# sourceMappingURL=Lock.js.map