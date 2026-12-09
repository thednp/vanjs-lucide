import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Proportions.ts
const Proportions = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "20",
		height: "16",
		x: "2",
		y: "4",
		rx: "2"
	}), path({ d: "M12 9v11" }), path({ d: "M2 9h13a2 2 0 0 1 2 2v9" }));
};
export { Proportions };

//# sourceMappingURL=Proportions.js.map