import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/GalleryThumbnails.ts
const GalleryThumbnails = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "14",
		x: "3",
		y: "3",
		rx: "2"
	}), path({ d: "M4 21h1" }), path({ d: "M9 21h1" }), path({ d: "M14 21h1" }), path({ d: "M19 21h1" }));
};
export { GalleryThumbnails };

//# sourceMappingURL=GalleryThumbnails.js.map