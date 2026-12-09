import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/Search.ts
const Search = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "m21 21-4.34-4.34" }), circle({
		cx: "11",
		cy: "11",
		r: "8"
	}));
};
export { Search };

//# sourceMappingURL=Search.js.map