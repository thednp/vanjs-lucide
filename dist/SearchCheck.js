import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SearchCheck.ts
const SearchCheck = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "m8 11 2 2 4-4" }), circle({
		cx: "11",
		cy: "11",
		r: "8"
	}), path({ d: "m21 21-4.3-4.3" }));
};
export { SearchCheck };

//# sourceMappingURL=SearchCheck.js.map