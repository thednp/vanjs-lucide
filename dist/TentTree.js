import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/TentTree.ts
const TentTree = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "4",
		cy: "4",
		r: "2"
	}), path({ d: "m14 5 3-3 3 3" }), path({ d: "m14 10 3-3 3 3" }), path({ d: "M17 14V2" }), path({ d: "M17 14H7l-5 8h20Z" }), path({ d: "M8 14v8" }), path({ d: "m9 14 5 8" }));
};
export { TentTree };

//# sourceMappingURL=TentTree.js.map