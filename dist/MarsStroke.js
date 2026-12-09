import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/MarsStroke.ts
const MarsStroke = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "m14 6 4 4" }), path({ d: "M17 3h4v4" }), path({ d: "m21 3-7.75 7.75" }), circle({
		cx: "9",
		cy: "15",
		r: "6"
	}));
};
export { MarsStroke };

//# sourceMappingURL=MarsStroke.js.map