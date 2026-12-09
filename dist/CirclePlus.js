import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CirclePlus.ts
const CirclePlus = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "M8 12h8" }), path({ d: "M12 8v8" }));
};
export { CirclePlus };

//# sourceMappingURL=CirclePlus.js.map