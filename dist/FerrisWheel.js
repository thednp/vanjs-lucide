import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/FerrisWheel.ts
const FerrisWheel = (props = {}) => {
	const { circle, path } = van.tags(svgNamespace);
	return LucideIcon(props, circle({
		cx: "12",
		cy: "12",
		r: "2"
	}), path({ d: "M12 2v4" }), path({ d: "m6.8 15-3.5 2" }), path({ d: "m20.7 7-3.5 2" }), path({ d: "M6.8 9 3.3 7" }), path({ d: "m20.7 17-3.5-2" }), path({ d: "m9 22 3-8 3 8" }), path({ d: "M8 22h8" }), path({ d: "M18 18.7a9 9 0 1 0-12 0" }));
};
export { FerrisWheel };

//# sourceMappingURL=FerrisWheel.js.map