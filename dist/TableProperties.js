import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/TableProperties.ts
const TableProperties = (props = {}) => {
	const { path, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M15 3v18" }), rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M21 9H3" }), path({ d: "M21 15H3" }));
};
export { TableProperties };

//# sourceMappingURL=TableProperties.js.map