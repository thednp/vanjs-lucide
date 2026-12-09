import van from "vanjs-core";
import { n as svgNamespace, t as LucideIcon } from "./LucideIcon-CVuPrl55.js";
// src/icons/HardDriveDownload.ts
const HardDriveDownload = (props = {}) => {
	const { path, rect } = van.tags(svgNamespace);
	return LucideIcon(props, path({ d: "M12 2v8" }), path({ d: "m16 6-4 4-4-4" }), rect({
		width: "20",
		height: "8",
		x: "2",
		y: "14",
		rx: "2"
	}), path({ d: "M6 18h.01" }), path({ d: "M10 18h.01" }));
};
export { HardDriveDownload };

//# sourceMappingURL=HardDriveDownload.js.map