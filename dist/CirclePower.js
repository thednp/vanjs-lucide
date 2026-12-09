import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CirclePower.ts
const CirclePower = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "M12 7v4" }), path({ d: "M7.998 9.003a5 5 0 1 0 8-.005" }));
};
export { CirclePower };

//# sourceMappingURL=CirclePower.js.map