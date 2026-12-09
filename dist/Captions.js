import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Captions.ts
const Captions = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "14",
		x: "3",
		y: "5",
		rx: "2",
		ry: "2"
	}), path({ d: "M7 15h4M15 15h2M7 11h2M13 11h4" }));
};
export { Captions };

//# sourceMappingURL=Captions.js.map