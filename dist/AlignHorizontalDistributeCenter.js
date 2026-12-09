import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/AlignHorizontalDistributeCenter.ts
const AlignHorizontalDistributeCenter = (props = {}) => {
	const { rect, path } = van.tags(svgNamespace);
	return LucideIcon(props, rect({
		width: "6",
		height: "14",
		x: "4",
		y: "5",
		rx: "2"
	}), rect({
		width: "6",
		height: "10",
		x: "14",
		y: "7",
		rx: "2"
	}), path({ d: "M17 22v-5" }), path({ d: "M17 7V2" }), path({ d: "M7 22v-3" }), path({ d: "M7 5V2" }));
};
export { AlignHorizontalDistributeCenter };

//# sourceMappingURL=AlignHorizontalDistributeCenter.js.map