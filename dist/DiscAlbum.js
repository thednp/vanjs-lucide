import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/DiscAlbum.ts
const DiscAlbum = (props = {}) => {
	const { rect, circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2"
	}), circle({
		cx: "12",
		cy: "12",
		r: "5"
	}), path({ d: "M12 12h.01" }));
};
export { DiscAlbum };

//# sourceMappingURL=DiscAlbum.js.map