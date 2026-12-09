import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/ArrowDownToDot.ts
const ArrowDownToDot = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M12 2v14" }), path({ d: "m19 9-7 7-7-7" }), circle({
		cx: "12",
		cy: "21",
		r: "1"
	}));
};
export { ArrowDownToDot };

//# sourceMappingURL=ArrowDownToDot.js.map