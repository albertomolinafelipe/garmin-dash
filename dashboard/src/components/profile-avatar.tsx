import { createAvatar } from "@dicebear/core";
import * as identicon from "@dicebear/identicon";
import { useMemo } from "react";
import { kanagawa } from "@/theme/kanagawa";

// Keep the seed local. The same account has the same 5x5 pattern on every device.
export function ProfileAvatar({
	userId,
	className,
}: {
	userId: string;
	className: string;
}) {
	const src = useMemo(
		() =>
			createAvatar(identicon, {
				seed: userId,
				rowColor: [
					kanagawa.springBlue,
					kanagawa.oniViolet2,
					kanagawa.springGreen,
					kanagawa.sakuraPink,
					kanagawa.carpYellow,
				].map((color) => color.slice(1)),
			}).toDataUri(),
		[userId],
	);
	return <img alt="" src={src} className={className} />;
}
