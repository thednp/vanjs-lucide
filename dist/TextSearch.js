import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/TextSearch.ts
const TextSearch = (props = {}) => {
	const { path, circle } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M21 5H3" }), path({ d: "M10 12H3" }), path({ d: "M10 19H3" }), circle({
		cx: "17",
		cy: "15",
		r: "3"
	}), path({ d: "m21 19-1.9-1.9" }));
};
export { TextSearch };

//# sourceMappingURL=TextSearch.js.map