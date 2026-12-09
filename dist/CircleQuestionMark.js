import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/CircleQuestionMark.ts
const CircleQuestionMark = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "10"
	}), path({ d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" }), path({ d: "M12 17h.01" }));
};
export { CircleQuestionMark };

//# sourceMappingURL=CircleQuestionMark.js.map