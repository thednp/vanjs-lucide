import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/InspectionPanel.ts
const InspectionPanel = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M7 7h.01" }), path({ d: "M17 7h.01" }), path({ d: "M7 17h.01" }), path({ d: "M17 17h.01" }));
};
export { InspectionPanel };

//# sourceMappingURL=InspectionPanel.js.map