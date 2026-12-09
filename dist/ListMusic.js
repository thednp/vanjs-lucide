import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/ListMusic.ts
const ListMusic = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M16 5H3" }), path({ d: "M11 12H3" }), path({ d: "M11 19H3" }), path({ d: "M21 16V5" }), circle({
		cx: "18",
		cy: "16",
		r: "3"
	}));
};
export { ListMusic };

//# sourceMappingURL=ListMusic.js.map