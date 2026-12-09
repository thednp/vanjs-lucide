import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/PcCase.ts
const PcCase = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "14",
		height: "20",
		x: "5",
		y: "2",
		rx: "2"
	}), path({ d: "M15 14h.01" }), path({ d: "M9 6h6" }), path({ d: "M9 10h6" }));
};
export { PcCase };

//# sourceMappingURL=PcCase.js.map