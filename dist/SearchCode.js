import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SearchCode.ts
const SearchCode = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "m13 13.5 2-2.5-2-2.5" }), path({ d: "m21 21-4.3-4.3" }), path({ d: "M9 8.5 7 11l2 2.5" }), circle({
		cx: "11",
		cy: "11",
		r: "8"
	}));
};
export { SearchCode };

//# sourceMappingURL=SearchCode.js.map