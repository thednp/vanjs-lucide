import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/GalleryHorizontal.ts
const GalleryHorizontal = (props = {}) => {
	const { path, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M2 3v18" }), rect({
		width: "12",
		height: "18",
		x: "6",
		y: "3",
		rx: "2"
	}), path({ d: "M22 3v18" }));
};
export { GalleryHorizontal };

//# sourceMappingURL=GalleryHorizontal.js.map