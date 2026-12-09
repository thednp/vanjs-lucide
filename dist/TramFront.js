import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/TramFront.ts
const TramFront = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "16",
		height: "16",
		x: "4",
		y: "3",
		rx: "2"
	}), path({ d: "M4 11h16" }), path({ d: "M12 3v8" }), path({ d: "m8 19-2 3" }), path({ d: "m18 22-2-3" }), path({ d: "M8 15h.01" }), path({ d: "M16 15h.01" }));
};
export { TramFront };

//# sourceMappingURL=TramFront.js.map