import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/SearchX.ts
const SearchX = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "m13.5 8.5-5 5" }), path({ d: "m8.5 8.5 5 5" }), circle({
		cx: "11",
		cy: "11",
		r: "8"
	}), path({ d: "m21 21-4.3-4.3" }));
};
export { SearchX };

//# sourceMappingURL=SearchX.js.map