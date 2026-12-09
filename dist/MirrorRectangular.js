import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/MirrorRectangular.ts
const MirrorRectangular = (props = {}) => {
	const { path, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M11 6 8 9" }), path({ d: "m16 7-8 8" }), rect({
		x: "4",
		y: "2",
		width: "16",
		height: "20",
		rx: "2"
	}));
};
export { MirrorRectangular };

//# sourceMappingURL=MirrorRectangular.js.map